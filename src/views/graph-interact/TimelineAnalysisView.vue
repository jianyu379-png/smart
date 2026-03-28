<template>
  <div class="page-container timeline-analysis">
    <div class="page-header">
      <h1 class="page-title">时间轴联动分析</h1>
      <p class="page-subtitle">拖动时间游标，联动查看知识点、情感强度与课堂文字记录</p>
    </div>

    <!-- ─── Timeline + Heatstrip ─── -->
    <div class="chart-card timeline-card">
      <div class="timeline-header">
        <span class="chart-title">课堂时间轴</span>
        <div class="time-display">
          <span class="time-display__current">{{ formatTime(currentTime) }}</span>
          <span class="time-display__sep">/</span>
          <span class="time-display__total">{{ formatTime(totalDuration) }}</span>
        </div>
      </div>

      <div class="timeline-wrapper" ref="timelineRef" @mousedown="onTimelineMouseDown">
        <div class="timeline-track">
          <div
            v-for="mk in timeMarkers"
            :key="mk.time"
            class="time-marker"
            :class="{ 'time-marker--major': mk.major }"
            :style="{ left: `${(mk.time / totalDuration) * 100}%` }"
          >
            <div class="marker-tick" />
            <span v-if="mk.major" class="marker-label">{{ mk.label }}</span>
          </div>

          <div class="timeline-fill" :style="{ width: `${cursorPercent}%` }" />

          <div class="time-cursor" :style="{ left: `${cursorPercent}%` }">
            <div class="cursor-tooltip">{{ formatTime(currentTime) }}</div>
            <div class="cursor-head" />
            <div class="cursor-line" />
          </div>
        </div>
      </div>

      <div class="heatstrip-row">
        <span class="heatstrip-label">强调热力</span>
        <div class="heatstrip-wrap">
          <canvas ref="heatstripRef" class="heatstrip-canvas" />
          <div class="heatstrip-needle" :style="{ left: `${cursorPercent}%` }" />
        </div>
        <div class="heatstrip-legend">
          <span>低</span>
          <div class="legend-bar" />
          <span>高</span>
        </div>
      </div>

      <div class="segment-strip" v-if="currentSegment">
        <div class="segment-strip__item">
          <span class="segment-strip__label">当前情感</span>
          <span
            class="segment-strip__value"
            :style="{ color: getEmotionColor(currentSegment.emotionLabel) }"
          >
            {{ getEmotionChinese(currentSegment.emotionLabel) }}
          </span>
        </div>
        <div class="segment-strip__item">
          <span class="segment-strip__label">强调程度</span>
          <span class="segment-strip__value">{{ currentSegment.emphasisLevel }}%</span>
        </div>
        <div class="segment-strip__item">
          <span class="segment-strip__label">知识点</span>
          <span class="segment-strip__value">
            {{ knowledgeNamesOf(currentSegment.knowledgePoints).join('、') }}
          </span>
        </div>
      </div>
    </div>

    <!-- ─── Main Body ─── -->
    <div class="analysis-body">
      <!-- Left column -->
      <div class="analysis-left">
        <div class="chart-card emotion-card">
          <div class="chart-title">情感趋势曲线</div>
          <div ref="emotionChartRef" class="emotion-chart" />
        </div>

        <div class="chart-card knowledge-card">
          <div class="knowledge-bar">
            <span class="chart-title">当前知识点关联</span>
            <span class="node-badge">{{ activeNodes.length }}&nbsp;个节点</span>
          </div>
          <div ref="knowledgeGraphRef" class="knowledge-graph" />
        </div>
      </div>

      <!-- Right column: transcript -->
      <div class="chart-card transcript-card">
        <div class="chart-title">课堂文字记录</div>
        <div class="transcript-scroll" ref="transcriptScrollRef">
          <div
            v-for="seg in mockTimelineSegments"
            :key="seg.id"
            :ref="(el) => registerTranscriptEl(el as HTMLElement | null, seg.id)"
            class="transcript-item"
            :class="{ 'transcript-item--active': isActive(seg) }"
            @click="jumpTo(seg)"
          >
            <span class="ts-time">{{ formatTime(seg.startTime) }}</span>
            <div class="ts-body">
              <p class="ts-text">{{ seg.transcript }}</p>
              <div class="ts-meta">
                <span
                  class="ts-emotion"
                  :style="{ color: getEmotionColor(seg.emotionLabel) }"
                >
                  <i class="ts-dot" :style="{ background: getEmotionColor(seg.emotionLabel) }" />
                  {{ getEmotionChinese(seg.emotionLabel) }}
                </span>
                <span class="ts-emphasis">强调&nbsp;{{ seg.emphasisLevel }}%</span>
              </div>
              <div class="ts-tags">
                <span
                  v-for="name in knowledgeNamesOf(seg.knowledgePoints)"
                  :key="name"
                  class="kp-chip"
                >{{ name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import * as echarts from 'echarts'
import { mockTimelineSegments, mockEmotionSegments } from '@/mock/timeline'
import { mockKnowledgeNodes, mockGraphEdges, categoryColors } from '@/mock/knowledge'
import type { TimelineSegment } from '@/types'

/* ── DOM refs ── */
const timelineRef = ref<HTMLElement>()
const heatstripRef = ref<HTMLCanvasElement>()
const emotionChartRef = ref<HTMLElement>()
const knowledgeGraphRef = ref<HTMLElement>()
const transcriptScrollRef = ref<HTMLElement>()
const transcriptEls = new Map<string, HTMLElement>()

let emotionChart: echarts.ECharts | null = null
let knowledgeChart: echarts.ECharts | null = null

/* ── State ── */
const currentTime = ref(0)
const isDragging = ref(false)
const totalDuration = 2700

/* ── Computed ── */
const cursorPercent = computed(() => (currentTime.value / totalDuration) * 100)

const timeMarkers = computed(() => {
  const list: { time: number; label: string; major: boolean }[] = []
  for (let t = 0; t <= totalDuration; t += 60) {
    list.push({ time: t, label: formatTime(t), major: t % 300 === 0 })
  }
  return list
})

const currentSegment = computed(() =>
  mockTimelineSegments.find(s => currentTime.value >= s.startTime && currentTime.value < s.endTime)
  ?? mockTimelineSegments[0],
)

const activeNodes = computed(() => {
  const seg = currentSegment.value
  if (!seg) return []
  const primary = new Set(seg.knowledgePoints)
  const direct = mockKnowledgeNodes.filter(n => primary.has(n.id))
  const related = new Set<string>()
  direct.forEach(n => n.relatedNodes.forEach(r => related.add(r)))
  const all = new Set([...primary, ...related])
  return mockKnowledgeNodes.filter(n => all.has(n.id))
})

/* ── Helpers ── */
function formatTime(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const emotionColors: Record<string, string> = {
  calm: '#4f46e5',
  neutral: '#6b7280',
  emphasis: '#ff8c00',
  excited: '#ff4757',
  questioning: '#a855f7',
}
const emotionChinese: Record<string, string> = {
  calm: '平静',
  neutral: '中性',
  emphasis: '强调',
  excited: '激动',
  questioning: '提问',
}

function getEmotionColor(t: string) { return emotionColors[t] ?? '#6b7280' }
function getEmotionChinese(t: string) { return emotionChinese[t] ?? t }

function knowledgeNamesOf(ids: string[]): string[] {
  return ids.map(id => mockKnowledgeNodes.find(n => n.id === id)?.name).filter(Boolean) as string[]
}

function isActive(seg: TimelineSegment) {
  return currentTime.value >= seg.startTime && currentTime.value < seg.endTime
}

function jumpTo(seg: TimelineSegment) { currentTime.value = seg.startTime }

function registerTranscriptEl(el: HTMLElement | null, id: string) {
  if (el) transcriptEls.set(id, el)
}

/* ── Emphasis → color (smooth interpolation) ── */
function emphasisColor(level: number): string {
  const stops = [
    { v: 0, r: 26, g: 111, b: 255 },
    { v: 40, r: 0, g: 229, b: 255 },
    { v: 55, r: 0, g: 196, b: 140 },
    { v: 70, r: 255, g: 193, b: 7 },
    { v: 85, r: 255, g: 140, b: 0 },
    { v: 100, r: 255, g: 71, b: 87 },
  ]
  level = Math.max(0, Math.min(100, level))
  let lo = stops[0]
  let hi = stops[stops.length - 1]
  for (let i = 0; i < stops.length - 1; i++) {
    if (level >= stops[i].v && level <= stops[i + 1].v) { lo = stops[i]; hi = stops[i + 1]; break }
  }
  const t = (level - lo.v) / (hi.v - lo.v || 1)
  return `rgb(${Math.round(lo.r + (hi.r - lo.r) * t)},${Math.round(lo.g + (hi.g - lo.g) * t)},${Math.round(lo.b + (hi.b - lo.b) * t)})`
}

/* ── Timeline drag ── */
function onTimelineMouseDown(e: MouseEvent) {
  isDragging.value = true
  syncTimeFromPointer(e)
  document.addEventListener('mousemove', onDocMove)
  document.addEventListener('mouseup', onDocUp)
}
function onDocMove(e: MouseEvent) { if (isDragging.value) syncTimeFromPointer(e) }
function onDocUp() {
  isDragging.value = false
  document.removeEventListener('mousemove', onDocMove)
  document.removeEventListener('mouseup', onDocUp)
}
function syncTimeFromPointer(e: MouseEvent) {
  const el = timelineRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width))
  currentTime.value = Math.round((x / rect.width) * totalDuration)
}

/* ── Heatstrip canvas ── */
function drawHeatstrip() {
  const canvas = heatstripRef.value
  if (!canvas) return
  const parent = canvas.parentElement
  if (!parent) return

  const dpr = window.devicePixelRatio || 1
  const w = parent.clientWidth
  const h = 36
  canvas.width = w * dpr
  canvas.height = h * dpr
  canvas.style.width = `${w}px`
  canvas.style.height = `${h}px`

  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(dpr, dpr)

  const grad = ctx.createLinearGradient(0, 0, w, 0)
  grad.addColorStop(0, emphasisColor(mockTimelineSegments[0].emphasisLevel))
  mockTimelineSegments.forEach(seg => {
    const mid = ((seg.startTime + seg.endTime) / 2) / totalDuration
    grad.addColorStop(Math.max(0, Math.min(1, mid)), emphasisColor(seg.emphasisLevel))
  })
  grad.addColorStop(1, emphasisColor(mockTimelineSegments[mockTimelineSegments.length - 1].emphasisLevel))

  const r = 6
  ctx.beginPath()
  ctx.moveTo(r, 0)
  ctx.lineTo(w - r, 0)
  ctx.quadraticCurveTo(w, 0, w, r)
  ctx.lineTo(w, h - r)
  ctx.quadraticCurveTo(w, h, w - r, h)
  ctx.lineTo(r, h)
  ctx.quadraticCurveTo(0, h, 0, h - r)
  ctx.lineTo(0, r)
  ctx.quadraticCurveTo(0, 0, r, 0)
  ctx.closePath()
  ctx.fillStyle = grad
  ctx.fill()

  const glass = ctx.createLinearGradient(0, 0, 0, h)
  glass.addColorStop(0, 'rgba(255,255,255,0.18)')
  glass.addColorStop(0.35, 'rgba(255,255,255,0.04)')
  glass.addColorStop(0.65, 'rgba(0,0,0,0)')
  glass.addColorStop(1, 'rgba(0,0,0,0.15)')
  ctx.fillStyle = glass
  ctx.fill()
}

/* ── Emotion chart ── */
function emotionOption() {
  const line = mockEmotionSegments.map(s => [(s.startTime + s.endTime) / 2, s.intensity] as [number, number])
  line.unshift([0, mockEmotionSegments[0].intensity])
  line.push([totalDuration, mockEmotionSegments[mockEmotionSegments.length - 1].intensity])

  const dots = mockEmotionSegments.map(s => ({
    value: [(s.startTime + s.endTime) / 2, s.intensity],
    itemStyle: { color: getEmotionColor(s.emotionType), borderColor: 'rgba(0,0,0,0.4)', borderWidth: 1 },
  }))

  return {
    backgroundColor: 'transparent',
    grid: { top: 30, right: 20, bottom: 36, left: 52, containLabel: false },
    tooltip: {
      trigger: 'axis' as const,
      backgroundColor: 'rgba(12,26,46,0.95)',
      borderColor: 'rgba(79,70,229,0.4)',
      borderWidth: 1,
      textStyle: { color: '#1f2937', fontSize: 12 },
      formatter(params: any) {
        const p = params[0]
        if (!p) return ''
        const t = p.value[0] as number
        const seg = mockEmotionSegments.find(s => t >= s.startTime && t < s.endTime)
        return `<div style="font-weight:600">${formatTime(t)}</div>
          <div>情感强度: ${((p.value[1] as number) * 100).toFixed(0)}%</div>
          ${seg ? `<div style="color:${getEmotionColor(seg.emotionType)}">● ${getEmotionChinese(seg.emotionType)}</div>` : ''}`
      },
    },
    xAxis: {
      type: 'value' as const,
      min: 0,
      max: totalDuration,
      axisLabel: { formatter: (v: number) => formatTime(v), color: '#6b7280', fontSize: 11 },
      axisLine: { lineStyle: { color: 'rgba(0,0,0,0.4)' } },
      splitLine: { show: false },
    },
    yAxis: {
      type: 'value' as const,
      min: 0,
      max: 1,
      axisLabel: { formatter: (v: number) => `${(v * 100).toFixed(0)}%`, color: '#6b7280', fontSize: 11 },
      axisLine: { lineStyle: { color: 'rgba(0,0,0,0.4)' } },
      splitLine: { lineStyle: { color: 'rgba(0,0,0,0.1)', type: 'dashed' as const } },
    },
    series: [
      {
        type: 'line' as const,
        data: line,
        smooth: 0.45,
        symbol: 'none',
        lineStyle: {
          width: 2.5,
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: '#4f46e5' },
            { offset: 0.35, color: '#00e5ff' },
            { offset: 0.65, color: '#ff8c00' },
            { offset: 1, color: '#ff4757' },
          ]),
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0,229,255,0.22)' },
            { offset: 0.6, color: 'rgba(79,70,229,0.06)' },
            { offset: 1, color: 'rgba(79,70,229,0.01)' },
          ]),
        },
        markLine: {
          silent: true,
          symbol: ['none', 'none'],
          animation: false,
          lineStyle: { color: '#ff8c00', width: 1.5, type: 'dashed' as const },
          data: [{ xAxis: currentTime.value }],
          label: { show: false },
        },
      },
      {
        type: 'scatter' as const,
        data: dots,
        symbolSize: 10,
        z: 10,
      },
    ],
  }
}

function initEmotionChart() {
  if (!emotionChartRef.value) return
  emotionChart = echarts.init(emotionChartRef.value, undefined, { renderer: 'canvas' })
  emotionChart.setOption(emotionOption())
}

function refreshEmotionMarker() {
  emotionChart?.setOption({ series: [{ markLine: { data: [{ xAxis: currentTime.value }] } }] })
}

/* ── Knowledge mini-graph ── */
function knowledgeOption(): echarts.EChartsOption {
  const nodes = activeNodes.value
  if (!nodes.length) {
    return {
      backgroundColor: 'transparent',
      graphic: {
        type: 'text',
        left: 'center',
        top: 'center',
        style: { text: '当前时间段暂无关联知识点', fill: '#6b7280', fontSize: 14 },
      },
      series: [],
    }
  }

  const ids = new Set(nodes.map(n => n.id))
  const primary = new Set(currentSegment.value?.knowledgePoints ?? [])
  const edges = mockGraphEdges.filter(e => ids.has(e.source) && ids.has(e.target))

  return {
    backgroundColor: 'transparent',
    tooltip: {
      backgroundColor: 'rgba(12,26,46,0.95)',
      borderColor: 'rgba(79,70,229,0.4)',
      borderWidth: 1,
      textStyle: { color: '#1f2937', fontSize: 12 },
      formatter(p: any) {
        if (p.dataType === 'node') {
          const nd = mockKnowledgeNodes.find(n => n.id === p.data.id)
          return nd ? `<b>${nd.name}</b><br/><span style="color:#6b7280">${nd.category}</span>` : p.name
        }
        return ''
      },
    },
    series: [
      {
        type: 'graph',
        layout: 'force',
        animation: true,
        animationDuration: 600,
        animationEasingUpdate: 'cubicOut',
        roam: true,
        draggable: true,
        data: nodes.map(n => ({
          id: n.id,
          name: n.name,
          symbolSize: primary.has(n.id) ? 48 : 28,
          itemStyle: {
            color: categoryColors[n.category] || '#4f46e5',
            borderWidth: primary.has(n.id) ? 3 : 1.5,
            borderColor: primary.has(n.id) ? '#fff' : 'rgba(255,255,255,0.15)',
            shadowBlur: primary.has(n.id) ? 24 : 8,
            shadowColor: categoryColors[n.category] || '#4f46e5',
          },
          label: {
            show: true,
            formatter: '{b}',
            fontSize: primary.has(n.id) ? 13 : 10,
            color: '#1f2937',
            fontWeight: primary.has(n.id) ? 'bold' as const : 'normal' as const,
            textBorderColor: 'rgba(0,0,0,0.55)',
            textBorderWidth: 2,
          },
        })),
        links: edges.map(e => ({
          source: e.source,
          target: e.target,
          lineStyle: {
            width: 1 + e.weight * 1.5,
            opacity: 0.35,
            curveness: 0.18,
            color: 'rgba(0,229,255,0.35)',
          },
        })),
        force: { repulsion: 260, gravity: 0.18, edgeLength: [50, 130], layoutAnimation: true },
        emphasis: { focus: 'adjacency' as const, blurScope: 'coordinateSystem' as const },
      },
    ],
  }
}

function initKnowledgeGraph() {
  if (!knowledgeGraphRef.value) return
  knowledgeChart = echarts.init(knowledgeGraphRef.value, undefined, { renderer: 'canvas' })
  knowledgeChart.setOption(knowledgeOption())
}

function refreshKnowledgeGraph() {
  knowledgeChart?.setOption(knowledgeOption(), { replaceMerge: ['series', 'graphic'] })
}

/* ── Auto-scroll transcript ── */
function scrollTranscript() {
  const seg = currentSegment.value
  if (!seg) return
  const el = transcriptEls.get(seg.id)
  el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
}

/* ── Resize ── */
function onResize() {
  emotionChart?.resize()
  knowledgeChart?.resize()
  drawHeatstrip()
}

/* ── Watchers ── */
let lastSegId = ''
watch(currentTime, () => {
  refreshEmotionMarker()
  const id = currentSegment.value?.id ?? ''
  if (id !== lastSegId) {
    lastSegId = id
    refreshKnowledgeGraph()
    scrollTranscript()
  }
})

/* ── Lifecycle ── */
onMounted(() => {
  nextTick(() => {
    drawHeatstrip()
    initEmotionChart()
    initKnowledgeGraph()
    lastSegId = currentSegment.value?.id ?? ''
  })
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', onResize)
  document.removeEventListener('mousemove', onDocMove)
  document.removeEventListener('mouseup', onDocUp)
  emotionChart?.dispose()
  knowledgeChart?.dispose()
  emotionChart = null
  knowledgeChart = null
})
</script>

<style scoped lang="scss">
/* ════════════════════════════════════════════
   Timeline Analysis — layout
   ════════════════════════════════════════════ */
.timeline-analysis {
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
}

.page-title {
  font-size: 22px;
  font-weight: 700;
  color: $text-primary;
  margin: 0;
}

.page-subtitle {
  font-size: 13px;
  color: $text-secondary;
  margin: 4px 0 0;
}

/* ════════════════════════════════════════════
   Timeline card
   ════════════════════════════════════════════ */
.timeline-card {
  padding: 20px 24px 16px;
  flex-shrink: 0;
}

.timeline-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.time-display {
  display: flex;
  align-items: baseline;
  gap: 3px;
  font-family: 'Consolas', 'JetBrains Mono', monospace;

  &__current {
    font-size: 22px;
    font-weight: 700;
    color: $accent-cyan;
    text-shadow: 0 0 18px rgba(79, 70, 229, 0.45);
  }

  &__sep {
    font-size: 14px;
    color: $text-secondary;
    margin: 0 2px;
  }

  &__total {
    font-size: 14px;
    color: $text-secondary;
  }
}

/* ── track ── */
.timeline-wrapper {
  position: relative;
  padding: 22px 0 12px;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
}

.timeline-track {
  position: relative;
  height: 6px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 3px;
}

.timeline-fill {
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: 3px;
  background: linear-gradient(90deg, $primary-color, $accent-cyan);
  pointer-events: none;
}

/* markers */
.time-marker {
  position: absolute;
  top: -20px;
  transform: translateX(-50%);

  .marker-tick {
    width: 1px;
    height: 8px;
    background: rgba(0, 0, 0, 0.45);
    margin: 0 auto;
  }

  &--major .marker-tick {
    height: 14px;
    background: rgba(0, 0, 0, 0.8);
  }

  .marker-label {
    display: block;
    font-size: 10px;
    color: $text-secondary;
    text-align: center;
    margin-top: 3px;
    font-family: 'Consolas', monospace;
    white-space: nowrap;
  }
}

/* cursor */
.time-cursor {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
  pointer-events: none;

  .cursor-head {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: $accent-cyan;
    border: 3px solid #fff;
    box-shadow:
      0 0 14px rgba(79, 70, 229, 0.65),
      0 0 28px rgba(79, 70, 229, 0.3);
    position: relative;
    z-index: 2;
  }

  .cursor-line {
    position: absolute;
    top: 18px;
    left: 50%;
    transform: translateX(-50%);
    width: 1px;
    height: 56px;
    background: linear-gradient(180deg, rgba(79, 70, 229, 0.75), rgba(79, 70, 229, 0));
  }

  .cursor-tooltip {
    position: absolute;
    bottom: calc(100% + 4px);
    left: 50%;
    transform: translateX(-50%);
    background: rgba(79, 70, 229, 0.12);
    border: 1px solid rgba(79, 70, 229, 0.35);
    border-radius: 4px;
    padding: 2px 8px;
    font-size: 11px;
    color: $accent-cyan;
    white-space: nowrap;
    font-family: 'Consolas', monospace;
    backdrop-filter: blur(6px);
  }
}

/* ── heatstrip ── */
.heatstrip-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
}

.heatstrip-label {
  font-size: 12px;
  color: $text-secondary;
  white-space: nowrap;
  flex-shrink: 0;
  width: 56px;
}

.heatstrip-wrap {
  flex: 1;
  position: relative;
  height: 36px;
  border-radius: 6px;
  overflow: hidden;
}

.heatstrip-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.heatstrip-needle {
  position: absolute;
  top: 0;
  width: 2px;
  height: 100%;
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
  transform: translateX(-50%);
  pointer-events: none;
}

.heatstrip-legend {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
  font-size: 10px;
  color: $text-secondary;

  .legend-bar {
    width: 56px;
    height: 8px;
    border-radius: 4px;
    background: linear-gradient(90deg, #4f46e5, #00e5ff, #00c48c, #ffc107, #ff8c00, #ff4757);
  }
}

/* ── segment info strip ── */
.segment-strip {
  display: flex;
  gap: 36px;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid $border-color;

  &__item {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  &__label {
    font-size: 11px;
    color: $text-secondary;
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  &__value {
    font-size: 14px;
    color: $text-primary;
    font-weight: 500;
  }
}

/* ════════════════════════════════════════════
   Analysis body
   ════════════════════════════════════════════ */
.analysis-body {
  display: flex;
  gap: 16px;
  flex: 1;
  min-height: 0;
}

.analysis-left {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

/* emotion chart */
.emotion-card {
  flex: 1;
  min-height: 220px;
  display: flex;
  flex-direction: column;

  .emotion-chart {
    flex: 1;
    min-height: 180px;
  }
}

/* knowledge graph */
.knowledge-card {
  flex: 1;
  min-height: 250px;
  display: flex;
  flex-direction: column;
}

.knowledge-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.node-badge {
  font-size: 12px;
  color: $accent-cyan;
  background: rgba(79, 70, 229, 0.1);
  padding: 2px 12px;
  border-radius: 12px;
  border: 1px solid rgba(79, 70, 229, 0.2);
}

.knowledge-graph {
  flex: 1;
  min-height: 200px;
}

/* ════════════════════════════════════════════
   Transcript panel
   ════════════════════════════════════════════ */
.transcript-card {
  width: 370px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
}

.transcript-scroll {
  flex: 1;
  overflow-y: auto;
  padding-right: 4px;

  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-thumb {
    background: rgba(79, 70, 229, 0.3);
    border-radius: 2px;
  }
}

.transcript-item {
  display: flex;
  gap: 12px;
  padding: 12px;
  margin-bottom: 6px;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.25s;

  &:hover {
    background: rgba(79, 70, 229, 0.06);
    border-color: rgba(79, 70, 229, 0.15);
  }

  &--active {
    background: rgba(79, 70, 229, 0.07);
    border-color: rgba(79, 70, 229, 0.3);
    box-shadow: 0 0 18px rgba(79, 70, 229, 0.08);

    .ts-time {
      background: rgba(79, 70, 229, 0.18);
      color: $accent-cyan;
      border-color: rgba(79, 70, 229, 0.4);
    }
  }
}

.ts-time {
  font-size: 11px;
  font-family: 'Consolas', monospace;
  color: $text-secondary;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  padding: 2px 8px;
  white-space: nowrap;
  height: fit-content;
  flex-shrink: 0;
  transition: all 0.25s;
}

.ts-body {
  flex: 1;
  min-width: 0;
}

.ts-text {
  font-size: 13px;
  color: $text-primary;
  line-height: 1.65;
  margin: 0 0 6px;
}

.ts-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 5px;
}

.ts-emotion {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
}

.ts-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.ts-emphasis {
  font-size: 11px;
  color: $text-secondary;
  background: rgba(0, 0, 0, 0.2);
  padding: 1px 8px;
  border-radius: 10px;
}

.ts-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.kp-chip {
  font-size: 11px;
  color: $accent-cyan;
  background: rgba(79, 70, 229, 0.08);
  border: 1px solid rgba(79, 70, 229, 0.2);
  border-radius: 4px;
  padding: 1px 7px;
}
</style>
