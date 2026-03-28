<template>
  <div class="page-container node-detail">
    <header class="page-header">
      <div class="page-header__back">
        <el-button text @click="router.back()">
          <el-icon><ArrowLeft /></el-icon>
          返回
        </el-button>
      </div>
      <h2>知识节点详情</h2>
      <p>知识图谱 · 节点深度分析</p>
    </header>

    <template v-if="node">
      <!-- Basic Info Card -->
      <section class="info-card stat-card">
        <div class="info-card__top">
          <div class="info-card__title-row">
            <h1 class="info-card__name">{{ node.name }}</h1>
            <span class="info-card__type-badge" :class="`type--${node.type}`">
              {{ typeLabels[node.type] }}
            </span>
          </div>
          <div class="info-card__meta">
            <span class="meta-tag">
              <el-icon><FolderOpened /></el-icon>
              {{ node.category }}
            </span>
            <span class="meta-tag">
              <el-icon><Reading /></el-icon>
              {{ node.chapter }}
            </span>
          </div>
        </div>
      </section>

      <!-- Metrics Row -->
      <section class="metrics-row">
        <div
          v-for="metric in metrics"
          :key="metric.key"
          class="stat-card metric-gauge"
        >
          <div class="metric-gauge__chart" :ref="(el) => setGaugeRef(metric.key, el as HTMLElement)" />
          <div class="metric-gauge__label">{{ metric.label }}</div>
        </div>
      </section>

      <!-- Description -->
      <section class="chart-card detail-block">
        <div class="detail-block__header">
          <span class="detail-block__icon">📖</span>
          <h3>知识描述</h3>
        </div>
        <p class="detail-block__text">{{ node.description }}</p>
      </section>

      <!-- Time Info -->
      <section class="time-row">
        <div class="stat-card time-card">
          <div class="time-card__icon first-appear-icon">
            <el-icon :size="22"><Clock /></el-icon>
          </div>
          <div class="time-card__body">
            <span class="time-card__value">{{ formatTime(node.firstAppearTime) }}</span>
            <span class="time-card__label">首次出现时间</span>
          </div>
        </div>
        <div class="stat-card time-card">
          <div class="time-card__icon frequency-icon">
            <el-icon :size="22"><TrendCharts /></el-icon>
          </div>
          <div class="time-card__body">
            <span class="time-card__value">{{ node.frequency }} 次</span>
            <span class="time-card__label">出现频次（高频时段）</span>
          </div>
        </div>
        <div class="stat-card time-card">
          <div class="time-card__icon review-icon">
            <el-icon :size="22"><Aim /></el-icon>
          </div>
          <div class="time-card__body">
            <span class="time-card__value glow-text">{{ reviewIndex.toFixed(1) }}</span>
            <span class="time-card__label">推荐复习指数</span>
          </div>
        </div>
      </section>

      <!-- Review Index Ring -->
      <section class="chart-card review-section">
        <div class="detail-block__header">
          <span class="detail-block__icon">🎯</span>
          <h3>推荐复习指数</h3>
        </div>
        <div class="review-section__content">
          <div class="review-ring" ref="reviewRingRef" />
          <div class="review-breakdown">
            <div class="breakdown-item" v-for="b in reviewBreakdown" :key="b.label">
              <span class="breakdown-dot" :style="{ background: b.color }" />
              <span class="breakdown-label">{{ b.label }}</span>
              <span class="breakdown-value">{{ b.value }}</span>
              <div class="breakdown-bar">
                <div class="breakdown-fill" :style="{ width: `${b.value}%`, background: b.color }" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Related Nodes -->
      <section class="chart-card detail-block" v-if="relatedNodeDetails.length">
        <div class="detail-block__header">
          <span class="detail-block__icon">🔗</span>
          <h3>关联知识节点</h3>
          <span class="detail-block__count">{{ relatedNodeDetails.length }}</span>
        </div>
        <div class="related-chips">
          <button
            v-for="rn in relatedNodeDetails"
            :key="rn.id"
            class="related-chip"
            :style="{
              '--chip-color': categoryColors[rn.category] || '#4f46e5',
            }"
            @click="navigateToNode(rn.id)"
          >
            <span class="related-chip__dot" />
            <span class="related-chip__name">{{ rn.name }}</span>
            <span class="related-chip__type">{{ typeLabels[rn.type] }}</span>
          </button>
        </div>
      </section>

      <!-- Source Evidence -->
      <section class="chart-card detail-block" v-if="node.sources?.length">
        <div class="detail-block__header">
          <span class="detail-block__icon">📑</span>
          <h3>来源证据</h3>
          <span class="detail-block__count">{{ node.sources.length }}</span>
        </div>

        <div v-for="group in groupedSources" :key="group.type" class="source-group">
          <div class="source-group__header">
            <span class="source-group__icon" :class="`source--${group.type}`">
              <el-icon v-if="group.type === 'video'"><VideoCamera /></el-icon>
              <el-icon v-else-if="group.type === 'subtitle'"><ChatDotSquare /></el-icon>
              <el-icon v-else><Document /></el-icon>
            </span>
            <span class="source-group__title">{{ sourceTypeLabels[group.type] }}</span>
            <span class="source-group__badge">{{ group.items.length }}</span>
          </div>
          <div class="source-group__list">
            <div
              v-for="(src, idx) in group.items"
              :key="idx"
              class="source-evidence-item"
            >
              <span class="source-evidence-item__content">{{ src.content }}</span>
              <span v-if="src.timestamp != null" class="source-evidence-item__meta">
                ⏱ {{ formatTime(src.timestamp) }}
              </span>
              <span v-if="src.pageNumber != null" class="source-evidence-item__meta">
                📄 第{{ src.pageNumber }}页
              </span>
            </div>
          </div>
        </div>
      </section>
    </template>

    <div v-else class="empty-state">
      <div class="empty-state__icon">🔍</div>
      <p>未找到该知识节点</p>
      <el-button type="primary" @click="router.back()">返回上一页</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import * as echarts from 'echarts'
import {
  ArrowLeft,
  FolderOpened,
  Reading,
  Clock,
  TrendCharts,
  Aim,
  VideoCamera,
  ChatDotSquare,
  Document,
} from '@element-plus/icons-vue'
import { mockKnowledgeNodes } from '@/mock/knowledge'
import { categoryColors } from '@/mock/knowledge'
import type { KnowledgeNode, SourceEvidence } from '@/types'

const route = useRoute()
const router = useRouter()

const typeLabels: Record<string, string> = {
  concept: '概念',
  principle: '原理',
  method: '方法',
  example: '示例',
  formula: '公式',
}

const sourceTypeLabels: Record<string, string> = {
  video: '视频片段',
  subtitle: '字幕引用',
  ppt: 'PPT 页面',
}

const nodeId = computed(() => (route.params.id as string) || 'k001')

const node = computed<KnowledgeNode | undefined>(() =>
  mockKnowledgeNodes.find((n) => n.id === nodeId.value),
)

const relatedNodeDetails = computed(() => {
  if (!node.value) return []
  return node.value.relatedNodes
    .map((id) => mockKnowledgeNodes.find((n) => n.id === id))
    .filter(Boolean) as KnowledgeNode[]
})

const reviewIndex = computed(() => {
  if (!node.value) return 0
  const n = node.value
  return (
    n.importance * 0.3 +
    n.emphasisScore * 0.25 +
    n.emotionScore * 0.15 +
    Math.min(n.frequency * 2, 100) * 0.3
  )
})

const reviewBreakdown = computed(() => {
  if (!node.value) return []
  const n = node.value
  return [
    { label: '重要度贡献', value: n.importance, color: '#4f46e5' },
    { label: '强调度贡献', value: n.emphasisScore, color: '#a855f7' },
    { label: '情感分贡献', value: n.emotionScore, color: '#00e5ff' },
    { label: '频次贡献', value: Math.min(n.frequency * 2, 100), color: '#00c48c' },
  ]
})

interface SourceGroup {
  type: 'video' | 'subtitle' | 'ppt'
  items: SourceEvidence[]
}

const groupedSources = computed<SourceGroup[]>(() => {
  if (!node.value?.sources) return []
  const map = new Map<string, SourceEvidence[]>()
  const order: string[] = ['video', 'subtitle', 'ppt']
  for (const src of node.value.sources) {
    if (!map.has(src.type)) map.set(src.type, [])
    map.get(src.type)!.push(src)
  }
  return order
    .filter((t) => map.has(t))
    .map((t) => ({ type: t as SourceGroup['type'], items: map.get(t)! }))
})

const metrics = computed(() => {
  if (!node.value) return []
  return [
    { key: 'importance', label: '重要度', value: node.value.importance, color: '#4f46e5', max: 100 },
    { key: 'emphasis', label: '强调度', value: node.value.emphasisScore, color: '#a855f7', max: 100 },
    { key: 'emotion', label: '情感分', value: node.value.emotionScore, color: '#00e5ff', max: 100 },
    { key: 'frequency', label: '出现频次', value: node.value.frequency, color: '#00c48c', max: 50 },
  ]
})

function formatTime(seconds: number): string {
  if (seconds === 0) return '00:00'
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function navigateToNode(id: string) {
  router.push({ params: { id } })
}

// ---- ECharts Gauges ----
const gaugeRefs = new Map<string, HTMLElement>()
const gaugeInstances = new Map<string, echarts.ECharts>()
const reviewRingRef = ref<HTMLElement>()
let reviewRingInstance: echarts.ECharts | null = null

function setGaugeRef(key: string, el: HTMLElement | null) {
  if (el) gaugeRefs.set(key, el)
}

function buildGaugeOption(value: number, max: number, color: string) {
  const percent = (value / max) * 100
  return {
    series: [
      {
        type: 'gauge',
        startAngle: 225,
        endAngle: -45,
        radius: '90%',
        center: ['50%', '55%'],
        min: 0,
        max,
        progress: {
          show: true,
          width: 10,
          roundCap: true,
          itemStyle: {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 1, y2: 0,
              colorStops: [
                { offset: 0, color },
                { offset: 1, color: adjustAlpha(color, 0.6) },
              ],
            },
          },
        },
        axisLine: {
          lineStyle: {
            width: 10,
            color: [[1, 'rgba(0,0,0,0.25)']],
          },
          roundCap: true,
        },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        pointer: { show: false },
        anchor: { show: false },
        title: { show: false },
        detail: {
          valueAnimation: true,
          fontSize: 22,
          fontWeight: 700,
          color: '#1f2937',
          offsetCenter: [0, '10%'],
          formatter: `{value}`,
        },
        data: [{ value }],
        animationDuration: 1500,
        animationEasing: 'cubicOut',
      },
    ],
  }
}

function buildReviewRingOption(value: number) {
  return {
    series: [
      {
        type: 'gauge',
        startAngle: 90,
        endAngle: -270,
        radius: '85%',
        center: ['50%', '50%'],
        min: 0,
        max: 100,
        progress: {
          show: true,
          width: 14,
          roundCap: true,
          itemStyle: {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 1, y2: 1,
              colorStops: [
                { offset: 0, color: '#4f46e5' },
                { offset: 0.5, color: '#a855f7' },
                { offset: 1, color: '#00e5ff' },
              ],
            },
          },
        },
        axisLine: {
          lineStyle: {
            width: 14,
            color: [[1, 'rgba(0,0,0,0.2)']],
          },
          roundCap: true,
        },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        pointer: { show: false },
        anchor: { show: false },
        title: {
          show: true,
          offsetCenter: [0, '30%'],
          fontSize: 13,
          color: '#6b7280',
        },
        detail: {
          valueAnimation: true,
          fontSize: 36,
          fontWeight: 700,
          color: '#1f2937',
          offsetCenter: [0, '-5%'],
          formatter: '{value}',
        },
        data: [{ value: Math.round(value), name: '复习指数' }],
        animationDuration: 2000,
        animationEasing: 'cubicOut',
      },
    ],
  }
}

function adjustAlpha(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

function initGauges() {
  for (const m of metrics.value) {
    const el = gaugeRefs.get(m.key)
    if (!el) continue
    const existing = gaugeInstances.get(m.key)
    if (existing) existing.dispose()
    const instance = echarts.init(el, undefined, { renderer: 'canvas' })
    instance.setOption(buildGaugeOption(m.value, m.max, m.color))
    gaugeInstances.set(m.key, instance)
  }
}

function initReviewRing() {
  if (!reviewRingRef.value) return
  if (reviewRingInstance) reviewRingInstance.dispose()
  reviewRingInstance = echarts.init(reviewRingRef.value, undefined, { renderer: 'canvas' })
  reviewRingInstance.setOption(buildReviewRingOption(reviewIndex.value))
}

function handleResize() {
  gaugeInstances.forEach((inst) => inst.resize())
  reviewRingInstance?.resize()
}

watch(nodeId, async () => {
  await nextTick()
  initGauges()
  initReviewRing()
})

onMounted(async () => {
  await nextTick()
  initGauges()
  initReviewRing()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  gaugeInstances.forEach((inst) => inst.dispose())
  gaugeInstances.clear()
  reviewRingInstance?.dispose()
  reviewRingInstance = null
})
</script>

<style scoped lang="scss">
.node-detail {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.page-header {
  position: relative;

  &__back {
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);

    .el-button {
      color: $text-secondary;
      font-size: 14px;

      &:hover {
        color: $accent-cyan;
      }
    }
  }
}

/* ── Info Card ── */
.info-card {
  padding: 28px 32px !important;

  &__top {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  &__title-row {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  &__name {
    font-size: 28px;
    font-weight: 700;
    color: $text-primary;
    margin: 0;
    letter-spacing: 0.5px;
  }

  &__type-badge {
    display: inline-flex;
    align-items: center;
    padding: 4px 14px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.5px;

    &.type--concept {
      background: rgba(79, 70, 229, 0.15);
      color: #5b9aff;
      border: 1px solid rgba(79, 70, 229, 0.3);
    }

    &.type--principle {
      background: rgba(168, 85, 247, 0.15);
      color: #c084fc;
      border: 1px solid rgba(168, 85, 247, 0.3);
    }

    &.type--method {
      background: rgba(0, 196, 140, 0.15);
      color: #34d399;
      border: 1px solid rgba(0, 196, 140, 0.3);
    }

    &.type--example {
      background: rgba(255, 140, 0, 0.15);
      color: #fbbf24;
      border: 1px solid rgba(255, 140, 0, 0.3);
    }

    &.type--formula {
      background: rgba(0, 229, 255, 0.15);
      color: #67e8f9;
      border: 1px solid rgba(0, 229, 255, 0.3);
    }
  }

  &__meta {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
  }
}

.meta-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: $text-secondary;

  .el-icon {
    color: $primary-color;
  }
}

/* ── Metrics Row ── */
.metrics-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.metric-gauge {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 12px 16px !important;

  &__chart {
    width: 100%;
    height: 140px;
  }

  &__label {
    font-size: 13px;
    font-weight: 600;
    color: $text-secondary;
    letter-spacing: 1px;
    margin-top: 4px;
  }
}

/* ── Detail Block ── */
.detail-block {
  padding: 24px 28px !important;

  &__header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;

    h3 {
      font-size: 16px;
      font-weight: 600;
      color: $text-primary;
      margin: 0;
    }
  }

  &__icon {
    font-size: 18px;
    flex-shrink: 0;
  }

  &__count {
    margin-left: auto;
    background: rgba(79, 70, 229, 0.15);
    color: $accent-cyan;
    font-size: 12px;
    font-weight: 600;
    padding: 2px 10px;
    border-radius: 12px;
  }

  &__text {
    font-size: 15px;
    color: $text-primary;
    line-height: 1.8;
    margin: 0;
    padding-left: 28px;
  }
}

/* ── Time Row ── */
.time-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
}

.time-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px !important;

  &__icon {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    border-radius: $radius-md;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;

    &.first-appear-icon {
      background: linear-gradient(135deg, #4f46e5, #00e5ff);
      box-shadow: 0 4px 14px rgba(79, 70, 229, 0.3);
    }

    &.frequency-icon {
      background: linear-gradient(135deg, #a855f7, #4f46e5);
      box-shadow: 0 4px 14px rgba(168, 85, 247, 0.3);
    }

    &.review-icon {
      background: linear-gradient(135deg, #00c48c, #00e5a0);
      box-shadow: 0 4px 14px rgba(0, 196, 140, 0.3);
    }
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__value {
    font-size: 22px;
    font-weight: 700;
    color: $text-primary;
    line-height: 1.2;
  }

  &__label {
    font-size: 12px;
    color: $text-secondary;
  }
}

/* ── Review Section ── */
.review-section {
  padding: 24px 28px !important;

  .review-section__content {
    display: flex;
    align-items: center;
    gap: 40px;

    @media (max-width: 800px) {
      flex-direction: column;
    }
  }
}

.review-ring {
  width: 200px;
  height: 200px;
  flex-shrink: 0;
}

.review-breakdown {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.breakdown-item {
  display: grid;
  grid-template-columns: 10px 100px 40px 1fr;
  align-items: center;
  gap: 10px;
}

.breakdown-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.breakdown-label {
  font-size: 13px;
  color: $text-secondary;
}

.breakdown-value {
  font-size: 14px;
  font-weight: 600;
  color: $text-primary;
  text-align: right;
}

.breakdown-bar {
  height: 6px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 3px;
  overflow: hidden;
}

.breakdown-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 1.2s cubic-bezier(0.22, 1, 0.36, 1);
}

/* ── Related Chips ── */
.related-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding-left: 28px;
}

.related-chip {
  --chip-color: #{$primary-color};
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border: 1px solid var(--chip-color);
  border-radius: 24px;
  background: transparent;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: $text-primary;

  &:hover {
    background: color-mix(in srgb, var(--chip-color) 15%, transparent);
    transform: translateY(-2px);
    box-shadow: 0 4px 16px color-mix(in srgb, var(--chip-color) 25%, transparent);
  }

  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--chip-color);
    box-shadow: 0 0 6px var(--chip-color);
  }

  &__name {
    font-size: 13px;
    font-weight: 500;
  }

  &__type {
    font-size: 11px;
    color: $text-muted;
    padding: 1px 6px;
    border-radius: 8px;
    background: rgba(0, 0, 0, 0.25);
  }
}

/* ── Source Groups ── */
.source-group {
  padding-left: 28px;

  & + & {
    margin-top: 20px;
  }

  &__header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
  }

  &__icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    color: #fff;

    &.source--video {
      background: linear-gradient(135deg, #4f46e5, #00e5ff);
    }

    &.source--subtitle {
      background: linear-gradient(135deg, #a855f7, #4f46e5);
    }

    &.source--ppt {
      background: linear-gradient(135deg, #ff8c00, #ffb347);
    }
  }

  &__title {
    font-size: 14px;
    font-weight: 600;
    color: $text-primary;
  }

  &__badge {
    font-size: 11px;
    background: rgba(79, 70, 229, 0.12);
    color: $accent-cyan;
    padding: 2px 8px;
    border-radius: 10px;
    font-weight: 600;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
}

.source-evidence-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-radius: $radius-sm;
  transition: all 0.25s;

  &:hover {
    background: rgba(22, 48, 88, 0.5);
    border-color: $border-color;
  }

  &__content {
    flex: 1;
    font-size: 14px;
    color: $text-primary;
    line-height: 1.5;
  }

  &__meta {
    flex-shrink: 0;
    font-size: 12px;
    color: $text-muted;
    white-space: nowrap;
  }
}

/* ── Empty State ── */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  color: $text-muted;

  &__icon {
    font-size: 48px;
    margin-bottom: 16px;
    opacity: 0.6;
  }

  p {
    font-size: 16px;
    margin: 0 0 24px;
  }
}

/* ── Glow text helper ── */
.glow-text {
  background: $gradient-primary;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
