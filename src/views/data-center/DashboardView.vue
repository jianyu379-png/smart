<template>
  <div class="page-container dashboard">
    <header class="page-header">
      <h2>数据总览</h2>
      <p>智教先锋平台运行状态一览 · 实时数据监控</p>
    </header>

    <!-- Stat Cards -->
    <section class="stat-grid">
      <div
        v-for="(card, idx) in statCards"
        :key="card.label"
        class="stat-card stat-card--enhanced"
        :style="{ animationDelay: `${idx * 80}ms` }"
      >
        <div class="stat-card__icon" :style="{ background: card.iconBg }">
          <el-icon :size="22"><component :is="card.icon" /></el-icon>
        </div>
        <div class="stat-card__body">
          <span class="stat-card__value glow-text">
            <CountUp :end="card.value" :decimals="card.decimals ?? 0" :suffix="card.suffix ?? ''" />
          </span>
          <span class="stat-card__label">{{ card.label }}</span>
        </div>
        <div class="stat-card__sparkline" :style="{ background: card.sparkBg }" />
      </div>
    </section>

    <!-- Charts Row -->
    <section class="charts-row">
      <div class="chart-card chart-card--trend">
        <div class="chart-title">
          <span><i class="dot" />任务趋势（近7天）</span>
          <el-tag size="small" effect="dark" round>实时</el-tag>
        </div>
        <div ref="trendChartRef" class="chart-container" />
      </div>

      <div class="chart-card chart-card--pie">
        <div class="chart-title">
          <span><i class="dot" />数据类型分布</span>
          <el-tag size="small" effect="dark" round>总览</el-tag>
        </div>
        <div ref="pieChartRef" class="chart-container" />
      </div>
    </section>

    <!-- Bottom Row -->
    <section class="bottom-row">
      <div class="chart-card module-panel">
        <div class="chart-title">
          <span><i class="dot" />模块运行状态</span>
          <el-tag size="small" :type="allRunning ? 'success' : 'warning'" effect="dark" round>
            {{ allRunning ? '全部正常' : '部分空闲' }}
          </el-tag>
        </div>
        <div class="module-list">
          <div
            v-for="mod in moduleStatus"
            :key="mod.name"
            class="module-item"
          >
            <div class="module-item__header">
              <span class="module-item__dot" :class="`status--${mod.status}`" />
              <span class="module-item__name">{{ mod.name }}</span>
              <span class="module-item__load">{{ mod.load }}%</span>
            </div>
            <div class="module-item__bar">
              <div
                class="module-item__fill"
                :class="{ 'fill--high': mod.load >= 80, 'fill--mid': mod.load >= 50 && mod.load < 80 }"
                :style="{ width: `${mod.load}%` }"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="chart-card alert-panel">
        <div class="chart-title">
          <span><i class="dot" />最近告警</span>
          <el-badge :value="dashboardStats.todayAlerts" :max="99" type="warning">
            <el-tag size="small" effect="dark" round>今日</el-tag>
          </el-badge>
        </div>
        <ul class="alert-list">
          <li
            v-for="alert in recentAlerts"
            :key="alert.id"
            class="alert-item"
          >
            <span class="alert-item__icon" :class="`alert--${alert.type}`">
              <el-icon v-if="alert.type === 'warning'"><WarningFilled /></el-icon>
              <el-icon v-else-if="alert.type === 'success'"><CircleCheckFilled /></el-icon>
              <el-icon v-else><InfoFilled /></el-icon>
            </span>
            <div class="alert-item__body">
              <p class="alert-item__msg">{{ alert.message }}</p>
              <span class="alert-item__time">{{ alert.time }}</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, nextTick, defineComponent, h } from 'vue'
import * as echarts from 'echarts'
import {
  WarningFilled,
  CircleCheckFilled,
  InfoFilled,
  DataBoard,
  VideoCamera,
  FolderOpened,
  Share,
  TrophyBase,
  Loading,
} from '@element-plus/icons-vue'
import {
  dashboardStats,
  taskTrend,
  dataTypeDistribution,
  moduleStatus,
  recentAlerts,
} from '@/mock/dashboard'

// ---- Animated CountUp component (inline) ----
const CountUp = defineComponent({
  props: {
    end: { type: Number, required: true },
    decimals: { type: Number, default: 0 },
    duration: { type: Number, default: 1800 },
    suffix: { type: String, default: '' },
  },
  setup(props) {
    const display = ref('0')
    onMounted(() => {
      const start = 0
      const startTime = performance.now()
      const tick = (now: number) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / props.duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = start + (props.end - start) * eased
        display.value = current.toFixed(props.decimals)
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    return () => h('span', null, display.value + props.suffix)
  },
})

// ---- Stat cards config ----
const statCards = [
  {
    label: '总课程数',
    value: dashboardStats.totalCourses,
    icon: DataBoard,
    iconBg: 'linear-gradient(135deg, #4f46e5 0%, #00e5ff 100%)',
    sparkBg: 'linear-gradient(90deg, rgba(79,70,229,0.12) 0%, rgba(0,229,255,0.06) 100%)',
  },
  {
    label: '总视频时长',
    value: dashboardStats.totalVideoDuration,
    suffix: 'min',
    icon: VideoCamera,
    iconBg: 'linear-gradient(135deg, #a855f7 0%, #4f46e5 100%)',
    sparkBg: 'linear-gradient(90deg, rgba(168,85,247,0.12) 0%, rgba(79,70,229,0.06) 100%)',
  },
  {
    label: '已处理资源数',
    value: dashboardStats.processedResources,
    icon: FolderOpened,
    iconBg: 'linear-gradient(135deg, #00c48c 0%, #00e5a0 100%)',
    sparkBg: 'linear-gradient(90deg, rgba(0,196,140,0.12) 0%, rgba(0,229,160,0.06) 100%)',
  },
  {
    label: '已生成图谱数',
    value: dashboardStats.generatedGraphs,
    icon: Share,
    iconBg: 'linear-gradient(135deg, #ff8c00 0%, #ffb347 100%)',
    sparkBg: 'linear-gradient(90deg, rgba(255,140,0,0.12) 0%, rgba(255,179,71,0.06) 100%)',
  },
  {
    label: '高质量数据占比',
    value: dashboardStats.highQualityRate,
    decimals: 1,
    suffix: '%',
    icon: TrophyBase,
    iconBg: 'linear-gradient(135deg, #00e5ff 0%, #4f46e5 100%)',
    sparkBg: 'linear-gradient(90deg, rgba(0,229,255,0.12) 0%, rgba(79,70,229,0.06) 100%)',
  },
  {
    label: '运行中任务',
    value: dashboardStats.runningTasks,
    icon: Loading,
    iconBg: 'linear-gradient(135deg, #ff4757 0%, #ff6b81 100%)',
    sparkBg: 'linear-gradient(90deg, rgba(255,71,87,0.12) 0%, rgba(255,107,129,0.06) 100%)',
  },
]

const allRunning = computed(() => moduleStatus.every(m => m.status === 'running'))

// ---- ECharts ----
const trendChartRef = ref<HTMLElement | null>(null)
const pieChartRef = ref<HTMLElement | null>(null)
let trendChart: echarts.ECharts | null = null
let pieChart: echarts.ECharts | null = null

function initTrendChart() {
  if (!trendChartRef.value) return
  trendChart = echarts.init(trendChartRef.value)

  const dates = taskTrend.map(d => d.date)
  const completed = taskTrend.map(d => d.completed)
  const failed = taskTrend.map(d => d.failed)
  const pending = taskTrend.map(d => d.pending)

  trendChart.setOption({
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(12,26,46,0.95)',
      borderColor: 'rgba(0,0,0,0.6)',
      textStyle: { color: '#1f2937', fontSize: 12 },
    },
    legend: {
      data: ['已完成', '失败', '等待中'],
      textStyle: { color: '#6b7280', fontSize: 12 },
      top: 0,
      right: 0,
      icon: 'roundRect',
      itemWidth: 12,
      itemHeight: 4,
    },
    grid: { top: 36, right: 16, bottom: 28, left: 42 },
    xAxis: {
      type: 'category',
      data: dates,
      axisLine: { lineStyle: { color: 'rgba(0,0,0,0.4)' } },
      axisLabel: { color: '#9ca3af', fontSize: 11 },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(0,0,0,0.2)', type: 'dashed' } },
      axisLabel: { color: '#9ca3af', fontSize: 11 },
    },
    series: [
      {
        name: '已完成',
        type: 'bar',
        barWidth: 14,
        itemStyle: {
          borderRadius: [4, 4, 0, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#00e5ff' },
            { offset: 1, color: '#4f46e5' },
          ]),
        },
        data: completed,
      },
      {
        name: '失败',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { width: 2, color: '#ff4757' },
        itemStyle: { color: '#ff4757' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(255,71,87,0.25)' },
            { offset: 1, color: 'rgba(255,71,87,0)' },
          ]),
        },
        data: failed,
      },
      {
        name: '等待中',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { width: 2, color: '#a855f7' },
        itemStyle: { color: '#a855f7' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(168,85,247,0.2)' },
            { offset: 1, color: 'rgba(168,85,247,0)' },
          ]),
        },
        data: pending,
      },
    ],
    animationDuration: 1200,
    animationEasing: 'cubicOut',
  })
}

function initPieChart() {
  if (!pieChartRef.value) return
  pieChart = echarts.init(pieChartRef.value)

  const palette = ['#4f46e5', '#00e5ff', '#a855f7', '#ff8c00', '#00c48c', '#ff4757']

  pieChart.setOption({
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(12,26,46,0.95)',
      borderColor: 'rgba(0,0,0,0.6)',
      textStyle: { color: '#1f2937', fontSize: 12 },
      formatter: '{b}: {c} ({d}%)',
    },
    legend: {
      orient: 'vertical',
      right: 12,
      top: 'center',
      textStyle: { color: '#6b7280', fontSize: 12 },
      icon: 'circle',
      itemWidth: 8,
      itemHeight: 8,
      itemGap: 14,
    },
    series: [
      {
        type: 'pie',
        radius: ['35%', '65%'],
        center: ['38%', '50%'],
        roseType: 'area',
        label: { show: false },
        emphasis: {
          label: {
            show: true,
            fontSize: 13,
            fontWeight: 600,
            color: '#1f2937',
            formatter: '{b}\n{d}%',
          },
          itemStyle: {
            shadowBlur: 20,
            shadowColor: 'rgba(0,229,255,0.4)',
          },
        },
        itemStyle: {
          borderRadius: 6,
          borderColor: 'rgba(12,26,46,0.6)',
          borderWidth: 2,
        },
        data: dataTypeDistribution.map((d, i) => ({
          ...d,
          itemStyle: { color: palette[i % palette.length] },
        })),
        animationType: 'scale',
        animationDuration: 1400,
        animationEasing: 'elasticOut',
      },
    ],
  })
}

function handleResize() {
  trendChart?.resize()
  pieChart?.resize()
}

onMounted(async () => {
  await nextTick()
  initTrendChart()
  initPieChart()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  trendChart?.dispose()
  pieChart?.dispose()
})
</script>

<style scoped lang="scss">
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

// ---- Stat Grid ----
.stat-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;

  @media (max-width: 1400px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.stat-card--enhanced {
  display: flex;
  align-items: center;
  gap: 14px;
  animation: fadeInUp 0.5s ease both;

  .stat-card__icon {
    flex-shrink: 0;
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  }

  .stat-card__body {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  .stat-card__value {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.5px;
    line-height: 1.2;
  }

  .stat-card__label {
    font-size: 12px;
    color: $text-secondary;
    white-space: nowrap;
  }

  .stat-card__sparkline {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 40%;
    opacity: 0.6;
    pointer-events: none;
    border-radius: 0 0 $radius-md $radius-md;
  }
}

// ---- Charts Row ----
.charts-row {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 16px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
}

.chart-container {
  width: 100%;
  height: 280px;
}

// ---- Bottom Row ----
.bottom-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
}

// ---- Module Panel ----
.module-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.module-item {
  &__header {
    display: flex;
    align-items: center;
    margin-bottom: 6px;
  }

  &__dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    margin-right: 8px;
    flex-shrink: 0;

    &.status--running {
      background: $accent-green;
      box-shadow: 0 0 8px rgba($accent-green, 0.6);
      animation: pulse-glow-green 2s infinite;
    }
    &.status--idle {
      background: $text-muted;
      box-shadow: none;
    }
  }

  &__name {
    flex: 1;
    font-size: 13px;
    color: $text-primary;
  }

  &__load {
    font-size: 12px;
    font-weight: 600;
    color: $text-secondary;
    min-width: 36px;
    text-align: right;
  }

  &__bar {
    height: 4px;
    background: rgba(0, 0, 0, 0.25);
    border-radius: 2px;
    overflow: hidden;
  }

  &__fill {
    height: 100%;
    border-radius: 2px;
    background: $gradient-primary;
    transition: width 1.2s cubic-bezier(0.22, 1, 0.36, 1);

    &.fill--high {
      background: linear-gradient(90deg, #ff8c00, #ff4757);
    }
    &.fill--mid {
      background: linear-gradient(90deg, #4f46e5, #a855f7);
    }
  }
}

@keyframes pulse-glow-green {
  0%, 100% { box-shadow: 0 0 4px rgba(0, 196, 140, 0.4); }
  50% { box-shadow: 0 0 12px rgba(0, 196, 140, 0.8); }
}

// ---- Alert Panel ----
.alert-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 290px;
  overflow-y: auto;
}

.alert-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  border-radius: $radius-sm;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid transparent;
  transition: all 0.25s;

  &:hover {
    border-color: $border-color;
    background: rgba(22, 48, 88, 0.5);
  }

  &__icon {
    flex-shrink: 0;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;

    &.alert--warning {
      background: rgba(255, 140, 0, 0.15);
      color: $accent-orange;
    }
    &.alert--success {
      background: rgba(0, 196, 140, 0.15);
      color: $accent-green;
    }
    &.alert--info {
      background: rgba(79, 70, 229, 0.15);
      color: $primary-color;
    }
  }

  &__body {
    min-width: 0;
    flex: 1;
  }

  &__msg {
    font-size: 13px;
    color: $text-primary;
    line-height: 1.5;
    margin-bottom: 2px;
  }

  &__time {
    font-size: 11px;
    color: $text-muted;
  }
}
</style>
