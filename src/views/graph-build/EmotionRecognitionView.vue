<template>
  <div class="page-container emotion-recognition">
    <div class="page-header">
      <h2>语气与情感识别分析</h2>
      <p>基于语音信号分析教师授课过程中的情感变化与重点强调片段</p>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="16" class="stat-row">
      <el-col :span="6" v-for="stat in statCards" :key="stat.label">
        <div class="stat-card fade-in-up">
          <div class="stat-icon" :style="{ background: stat.iconBg }">
            <el-icon :size="22"><component :is="stat.icon" /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value" :style="{ color: stat.color }">{{ stat.value }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 趋势图 + 分布图 -->
    <el-row :gutter="16" class="chart-row">
      <el-col :span="16">
        <div class="chart-card fade-in-up">
          <div class="chart-title">
            <span><i class="dot"></i>语音强调强度趋势</span>
            <el-tag size="small" effect="dark" type="info">实时分析</el-tag>
          </div>
          <div ref="trendChartRef" class="chart-container"></div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="chart-card fade-in-up">
          <div class="chart-title">
            <span><i class="dot"></i>情感片段分布</span>
          </div>
          <div ref="barChartRef" class="chart-container"></div>
        </div>
      </el-col>
    </el-row>

    <!-- 高关注时段 + 标签 -->
    <el-row :gutter="16" class="detail-row">
      <el-col :span="12">
        <div class="chart-card fade-in-up">
          <div class="chart-title">
            <span><i class="dot" style="background: #ff8c00; box-shadow: 0 0 8px #ff8c00"></i>高关注时段 TOP 3</span>
          </div>
          <div class="peak-list">
            <div
              v-for="(peak, idx) in peakMoments"
              :key="peak.id"
              class="peak-item"
              :class="{ 'peak-gold': idx === 0, 'peak-silver': idx === 1, 'peak-bronze': idx === 2 }"
            >
              <div class="peak-rank">{{ idx + 1 }}</div>
              <div class="peak-body">
                <div class="peak-meta">
                  <span class="peak-time">{{ formatTime(peak.startTime) }} - {{ formatTime(peak.endTime) }}</span>
                  <el-tag
                    :type="emotionTagType(peak.emotionType)"
                    size="small"
                    effect="dark"
                    round
                  >{{ emotionLabel(peak.emotionType) }}</el-tag>
                </div>
                <div class="peak-transcript">"{{ peak.transcript }}"</div>
                <el-progress
                  :percentage="Math.round(peak.intensity * 100)"
                  :stroke-width="6"
                  :color="intensityColor(peak.intensity)"
                  :show-text="true"
                />
              </div>
            </div>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="chart-card fade-in-up">
          <div class="chart-title">
            <span><i class="dot" style="background: #a855f7; box-shadow: 0 0 8px #a855f7"></i>教师表达/语气标签</span>
          </div>
          <div class="tag-cloud">
            <span
              v-for="tag in voiceTags"
              :key="tag.text"
              class="voice-tag"
              :style="{ borderColor: tag.color, color: tag.color, background: tag.bg }"
            >
              {{ tag.text }}
              <span class="tag-count">×{{ tag.count }}</span>
            </span>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 知识点关联强度 -->
    <el-row :gutter="16" class="correlation-row">
      <el-col :span="24">
        <div class="chart-card fade-in-up">
          <div class="chart-title">
            <span><i class="dot" style="background: #00c48c; box-shadow: 0 0 8px #00c48c"></i>知识点-情感关联强度</span>
            <el-tag size="small" effect="dark" type="success">关联分析</el-tag>
          </div>
          <div ref="correlationChartRef" class="chart-container chart-container--wide"></div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, nextTick, markRaw, type Component } from 'vue'
import * as echarts from 'echarts'
import { Microphone, TrendCharts, Star, Timer } from '@element-plus/icons-vue'
import { mockEmotionSegments } from '@/mock/timeline'
import { mockKnowledgeNodes } from '@/mock/knowledge'

interface EmotionSegment {
  id: string
  startTime: number
  endTime: number
  emotionType: 'neutral' | 'emphasis' | 'excited' | 'calm' | 'questioning'
  intensity: number
  transcript: string
  relatedKnowledge: string[]
}

const segments = mockEmotionSegments as EmotionSegment[]

const trendChartRef = ref<HTMLElement>()
const barChartRef = ref<HTMLElement>()
const correlationChartRef = ref<HTMLElement>()

let trendChart: echarts.ECharts | null = null
let barChart: echarts.ECharts | null = null
let correlationChart: echarts.ECharts | null = null

const emotionColors: Record<string, string> = {
  neutral: '#6b7280',
  calm: '#4f46e5',
  emphasis: '#ff8c00',
  excited: '#ff4757',
  questioning: '#a855f7',
}

const emotionLabels: Record<string, string> = {
  neutral: '平稳',
  calm: '舒缓',
  emphasis: '强调',
  excited: '激动',
  questioning: '提问',
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function emotionLabel(type: string): string {
  return emotionLabels[type] || type
}

function emotionTagType(type: string): '' | 'success' | 'warning' | 'danger' | 'info' {
  const map: Record<string, '' | 'success' | 'warning' | 'danger' | 'info'> = {
    neutral: 'info',
    calm: '',
    emphasis: 'warning',
    excited: 'danger',
    questioning: 'success',
  }
  return map[type] ?? 'info'
}

function intensityColor(intensity: number): string {
  if (intensity >= 0.85) return '#ff4757'
  if (intensity >= 0.6) return '#ff8c00'
  if (intensity >= 0.4) return '#4f46e5'
  return '#00c48c'
}

const peakMoments = computed(() =>
  [...segments].sort((a, b) => b.intensity - a.intensity).slice(0, 3)
)

const statCards = computed(() => {
  const avgIntensity = segments.reduce((s, e) => s + e.intensity, 0) / segments.length
  const emphasisCount = segments.filter(e => e.emotionType === 'emphasis' || e.emotionType === 'excited').length
  const totalDuration = Math.max(...segments.map(e => e.endTime)) - Math.min(...segments.map(e => e.startTime))

  return [
    {
      label: '平均强调强度',
      value: (avgIntensity * 100).toFixed(1) + '%',
      color: '#00e5ff',
      icon: markRaw(Microphone) as Component,
      iconBg: 'linear-gradient(135deg, rgba(0,229,255,0.2), rgba(0,229,255,0.05))',
    },
    {
      label: '强调/激动片段',
      value: `${emphasisCount} 段`,
      color: '#ff8c00',
      icon: markRaw(TrendCharts) as Component,
      iconBg: 'linear-gradient(135deg, rgba(255,140,0,0.2), rgba(255,140,0,0.05))',
    },
    {
      label: '峰值强度',
      value: (Math.max(...segments.map(e => e.intensity)) * 100).toFixed(0) + '%',
      color: '#ff4757',
      icon: markRaw(Star) as Component,
      iconBg: 'linear-gradient(135deg, rgba(255,71,87,0.2), rgba(255,71,87,0.05))',
    },
    {
      label: '分析时长',
      value: formatTime(totalDuration),
      color: '#00c48c',
      icon: markRaw(Timer) as Component,
      iconBg: 'linear-gradient(135deg, rgba(0,196,140,0.2), rgba(0,196,140,0.05))',
    },
  ]
})

const voiceTags = computed(() => {
  const tags = [
    { text: '语气加重', count: 5, color: '#ff8c00', bg: 'rgba(255,140,0,0.12)' },
    { text: '反复强调', count: 3, color: '#ff4757', bg: 'rgba(255,71,87,0.12)' },
    { text: '提问互动', count: 4, color: '#a855f7', bg: 'rgba(168,85,247,0.12)' },
    { text: '语速加快', count: 2, color: '#00e5ff', bg: 'rgba(0,229,255,0.12)' },
    { text: '停顿思考', count: 1, color: '#ffc107', bg: 'rgba(255,193,7,0.12)' },
    { text: '声调升高', count: 3, color: '#4f46e5', bg: 'rgba(79,70,229,0.12)' },
    { text: '举例说明', count: 4, color: '#00c48c', bg: 'rgba(0,196,140,0.12)' },
    { text: '总结归纳', count: 2, color: '#1f2937', bg: 'rgba(232,237,243,0.08)' },
    { text: '考试重点', count: 3, color: '#ff4757', bg: 'rgba(255,71,87,0.12)' },
    { text: '类比教学', count: 1, color: '#a855f7', bg: 'rgba(168,85,247,0.12)' },
  ]
  return tags
})

function buildKnowledgeCorrelation() {
  const knowledgeMap = new Map<string, { name: string; totalIntensity: number; count: number }>()

  for (const seg of segments) {
    for (const kId of seg.relatedKnowledge) {
      const node = mockKnowledgeNodes.find(n => n.id === kId)
      if (!node) continue
      const entry = knowledgeMap.get(kId) || { name: node.name, totalIntensity: 0, count: 0 }
      entry.totalIntensity += seg.intensity
      entry.count++
      knowledgeMap.set(kId, entry)
    }
  }

  return Array.from(knowledgeMap.entries())
    .map(([, v]) => ({ name: v.name, avgIntensity: v.totalIntensity / v.count, count: v.count }))
    .sort((a, b) => b.avgIntensity - a.avgIntensity)
}

function initTrendChart() {
  if (!trendChartRef.value) return
  trendChart = echarts.init(trendChartRef.value)

  const xData = segments.map(s => formatTime(Math.floor((s.startTime + s.endTime) / 2)))
  const yData = segments.map(s => s.intensity)
  const emotionTypes = segments.map(s => s.emotionType)

  trendChart.setOption({
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: 'rgba(0,0,0,0.4)',
      textStyle: { color: '#1f2937', fontSize: 12 },
      formatter(params: any) {
        const idx = params[0].dataIndex
        const seg = segments[idx]
        return `
          <div style="font-weight:600;margin-bottom:4px">${formatTime(seg.startTime)} - ${formatTime(seg.endTime)}</div>
          <div>强度: <span style="color:#00e5ff;font-weight:600">${(seg.intensity * 100).toFixed(0)}%</span></div>
          <div>情感: <span style="color:${emotionColors[seg.emotionType]}">${emotionLabel(seg.emotionType)}</span></div>
          <div style="color:#6b7280;font-size:11px;margin-top:4px">"${seg.transcript}"</div>
        `
      },
    },
    grid: { left: 50, right: 20, top: 30, bottom: 35 },
    xAxis: {
      type: 'category',
      data: xData,
      axisLine: { lineStyle: { color: 'rgba(0,0,0,0.4)' } },
      axisLabel: { color: '#6b7280', fontSize: 11 },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 1,
      splitNumber: 5,
      axisLine: { show: false },
      axisLabel: { color: '#6b7280', fontSize: 11, formatter: (v: number) => `${(v * 100).toFixed(0)}%` },
      splitLine: { lineStyle: { color: 'rgba(0,0,0,0.15)' } },
    },
    series: [
      {
        type: 'line',
        data: yData,
        smooth: true,
        symbol: 'circle',
        symbolSize: (value: number) => value > 0.8 ? 10 : 6,
        itemStyle: {
          color(params: any) {
            return emotionColors[emotionTypes[params.dataIndex]] || '#4f46e5'
          },
          borderWidth: 2,
          borderColor: '#f5f7fa',
        },
        lineStyle: {
          width: 3,
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: '#4f46e5' },
            { offset: 0.5, color: '#00e5ff' },
            { offset: 1, color: '#ff8c00' },
          ]),
          shadowColor: 'rgba(0,229,255,0.4)',
          shadowBlur: 12,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0,229,255,0.35)' },
            { offset: 0.5, color: 'rgba(79,70,229,0.15)' },
            { offset: 1, color: 'rgba(79,70,229,0)' },
          ]),
        },
        markLine: {
          silent: true,
          symbol: 'none',
          lineStyle: { type: 'dashed', color: 'rgba(255,71,87,0.4)', width: 1 },
          data: [{ yAxis: 0.8, label: { show: true, formatter: '高强度', color: '#ff4757', fontSize: 10, position: 'insideEndTop' } }],
        },
      },
    ],
  })
}

function initBarChart() {
  if (!barChartRef.value) return
  barChart = echarts.init(barChartRef.value)

  const emotionCounts: Record<string, number> = { neutral: 0, calm: 0, emphasis: 0, excited: 0, questioning: 0 }
  for (const seg of segments) {
    emotionCounts[seg.emotionType] = (emotionCounts[seg.emotionType] || 0) + 1
  }

  const types = Object.keys(emotionCounts)
  const labels = types.map(t => emotionLabel(t))
  const data = types.map(t => emotionCounts[t])
  const colors = types.map(t => emotionColors[t])

  barChart.setOption({
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: 'rgba(0,0,0,0.4)',
      textStyle: { color: '#1f2937', fontSize: 12 },
      axisPointer: { type: 'shadow' },
    },
    grid: { left: 50, right: 15, top: 20, bottom: 35 },
    xAxis: {
      type: 'category',
      data: labels,
      axisLine: { lineStyle: { color: 'rgba(0,0,0,0.4)' } },
      axisLabel: { color: '#6b7280', fontSize: 11 },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      minInterval: 1,
      axisLine: { show: false },
      axisLabel: { color: '#6b7280', fontSize: 11 },
      splitLine: { lineStyle: { color: 'rgba(0,0,0,0.15)' } },
    },
    series: [
      {
        type: 'bar',
        data: data.map((val, i) => ({
          value: val,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: colors[i] },
              { offset: 1, color: colors[i] + '33' },
            ]),
            borderRadius: [4, 4, 0, 0],
          },
        })),
        barWidth: '45%',
        label: {
          show: true,
          position: 'top',
          color: '#1f2937',
          fontSize: 13,
          fontWeight: 600,
        },
      },
    ],
  })
}

function initCorrelationChart() {
  if (!correlationChartRef.value) return
  correlationChart = echarts.init(correlationChartRef.value)

  const data = buildKnowledgeCorrelation()
  const names = data.map(d => d.name)
  const intensities = data.map(d => +(d.avgIntensity * 100).toFixed(1))
  const counts = data.map(d => d.count)

  const barColors = ['#ff4757', '#ff8c00', '#ffc107', '#4f46e5', '#00e5ff', '#00c48c', '#a855f7', '#6b7280']

  correlationChart.setOption({
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: 'rgba(0,0,0,0.4)',
      textStyle: { color: '#1f2937', fontSize: 12 },
      axisPointer: { type: 'shadow' },
      formatter(params: any) {
        const idx = params[0].dataIndex
        return `
          <div style="font-weight:600;margin-bottom:4px">${names[idx]}</div>
          <div>平均情感强度: <span style="color:#00e5ff">${intensities[idx]}%</span></div>
          <div>关联片段数: <span style="color:#ff8c00">${counts[idx]}</span></div>
        `
      },
    },
    grid: { left: 90, right: 40, top: 20, bottom: 35 },
    xAxis: {
      type: 'value',
      max: 100,
      axisLine: { show: false },
      axisLabel: { color: '#6b7280', fontSize: 11, formatter: '{value}%' },
      splitLine: { lineStyle: { color: 'rgba(0,0,0,0.15)' } },
    },
    yAxis: {
      type: 'category',
      data: names,
      inverse: true,
      axisLine: { lineStyle: { color: 'rgba(0,0,0,0.4)' } },
      axisLabel: { color: '#1f2937', fontSize: 12 },
      axisTick: { show: false },
    },
    series: [
      {
        type: 'bar',
        data: intensities.map((val, i) => ({
          value: val,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: barColors[i % barColors.length] + '33' },
              { offset: 1, color: barColors[i % barColors.length] },
            ]),
            borderRadius: [0, 4, 4, 0],
          },
        })),
        barWidth: 18,
        label: {
          show: true,
          position: 'right',
          color: '#1f2937',
          fontSize: 11,
          formatter: '{c}%',
        },
      },
    ],
  })
}

function handleResize() {
  trendChart?.resize()
  barChart?.resize()
  correlationChart?.resize()
}

onMounted(async () => {
  await nextTick()
  initTrendChart()
  initBarChart()
  initCorrelationChart()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  trendChart?.dispose()
  barChart?.dispose()
  correlationChart?.dispose()
})
</script>

<style scoped lang="scss">
.emotion-recognition {
  .stat-row {
    margin-bottom: 16px;
  }

  .stat-card {
    display: flex;
    align-items: center;
    gap: 16px;
    min-height: 90px;

    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: $text-primary;
    }

    .stat-info {
      .stat-value {
        font-size: 24px;
        font-weight: 700;
        line-height: 1.2;
        letter-spacing: 0.5px;
      }

      .stat-label {
        font-size: 12px;
        color: $text-secondary;
        margin-top: 4px;
      }
    }
  }

  .chart-row,
  .detail-row,
  .correlation-row {
    margin-bottom: 16px;
  }

  .chart-container {
    width: 100%;
    height: 300px;
  }

  .chart-container--wide {
    height: 280px;
  }

  .peak-list {
    display: flex;
    flex-direction: column;
    gap: 14px;

    .peak-item {
      display: flex;
      gap: 14px;
      padding: 14px;
      border-radius: $radius-md;
      border: 1px solid $border-color;
      background: rgba(0, 0, 0, 0.5);
      transition: all 0.3s ease;

      &:hover {
        border-color: rgba(79, 70, 229, 0.3);
        box-shadow: 0 0 16px rgba(79, 70, 229, 0.1);
      }

      &.peak-gold .peak-rank {
        background: linear-gradient(135deg, #ff8c00, #ffc107);
        box-shadow: 0 0 12px rgba(255, 140, 0, 0.4);
      }

      &.peak-silver .peak-rank {
        background: linear-gradient(135deg, #6b7280, #c0d0e0);
        box-shadow: 0 0 12px rgba(143, 164, 191, 0.3);
      }

      &.peak-bronze .peak-rank {
        background: linear-gradient(135deg, #a855f7, #d97eff);
        box-shadow: 0 0 12px rgba(168, 85, 247, 0.3);
      }
    }

    .peak-rank {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 16px;
      color: #fff;
      flex-shrink: 0;
    }

    .peak-body {
      flex: 1;
      min-width: 0;
    }

    .peak-meta {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 6px;
    }

    .peak-time {
      font-size: 13px;
      font-weight: 600;
      color: $accent-cyan;
      font-family: 'Consolas', 'Monaco', monospace;
    }

    .peak-transcript {
      font-size: 12px;
      color: $text-secondary;
      margin-bottom: 8px;
      line-height: 1.5;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .tag-cloud {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    padding: 4px 0;

    .voice-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border: 1px solid;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 500;
      transition: all 0.3s ease;
      cursor: default;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      }

      .tag-count {
        font-size: 11px;
        opacity: 0.7;
        font-weight: 400;
      }
    }
  }
}
</style>
