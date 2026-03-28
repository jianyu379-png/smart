<template>
  <div class="page-container student-profile">
    <header class="page-header">
      <h2>学生画像</h2>
      <p>全方位了解学生学习状态 · 精准教学辅助</p>
    </header>

    <!-- Student Selector -->
    <section class="selector-bar">
      <el-select
        v-model="selectedStudentId"
        placeholder="选择学生"
        size="large"
        class="student-select"
      >
        <el-option
          v-for="s in mockStudents"
          :key="s.id"
          :label="s.name"
          :value="s.id"
        />
      </el-select>
      <div class="selector-bar__hint">
        当前选中：<span class="glow-text">{{ currentStudent.name }}</span>
      </div>
    </section>

    <!-- Basic Info + Radar -->
    <section class="top-row">
      <!-- Basic Info Card -->
      <div class="stat-card info-card">
        <div class="info-card__header">
          <div class="info-card__avatar">{{ currentStudent.name.charAt(0) }}</div>
          <div class="info-card__meta">
            <h3>{{ currentStudent.name }}</h3>
            <span class="info-card__id">{{ currentStudent.id }}</span>
          </div>
        </div>
        <div class="info-card__ring-row">
          <div ref="masteryRingRef" class="ring-chart" />
          <div class="info-card__stats">
            <div class="mini-stat">
              <span class="mini-stat__value glow-text">{{ currentStudent.studyHours }}<small>h</small></span>
              <span class="mini-stat__label">累计学时</span>
            </div>
            <div class="mini-stat">
              <span class="mini-stat__value glow-text">{{ currentStudent.completionRate }}<small>%</small></span>
              <span class="mini-stat__label">完成率</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Radar Chart -->
      <div class="chart-card chart-card--radar">
        <div class="chart-title">
          <span><i class="dot" />能力维度雷达图</span>
          <el-tag size="small" effect="dark" round>综合</el-tag>
        </div>
        <div ref="radarChartRef" class="chart-container" />
      </div>
    </section>

    <!-- Tags Row -->
    <section class="tags-row">
      <div class="stat-card tags-card">
        <div class="chart-title">
          <span><i class="dot" />薄弱知识点</span>
        </div>
        <div class="tags-list">
          <el-tag
            v-for="wp in currentStudent.weakPoints"
            :key="wp"
            class="tag--weak"
            effect="dark"
            round
          >{{ wp }}</el-tag>
          <span v-if="!currentStudent.weakPoints.length" class="tags-empty">无薄弱项 🎉</span>
        </div>
      </div>
      <div class="stat-card tags-card">
        <div class="chart-title">
          <span><i class="dot dot--green" />擅长知识点</span>
        </div>
        <div class="tags-list">
          <el-tag
            v-for="sp in currentStudent.strongPoints"
            :key="sp"
            class="tag--strong"
            effect="dark"
            round
          >{{ sp }}</el-tag>
          <span v-if="!currentStudent.strongPoints.length" class="tags-empty">暂无记录</span>
        </div>
      </div>
    </section>

    <!-- Knowledge Mastery + Study Time -->
    <section class="charts-row">
      <div class="chart-card chart-card--mastery">
        <div class="chart-title">
          <span><i class="dot" />知识掌握度</span>
          <el-tag size="small" effect="dark" round>详细</el-tag>
        </div>
        <div ref="masteryBarRef" class="chart-container" />
      </div>
      <div class="chart-card chart-card--weekly">
        <div class="chart-title">
          <span><i class="dot" />本周学习时间分布</span>
          <el-tag size="small" effect="dark" round>周报</el-tag>
        </div>
        <div ref="weeklyBarRef" class="chart-container" />
      </div>
    </section>

    <!-- Timeline -->
    <section class="timeline-section">
      <div class="chart-card timeline-card">
        <div class="chart-title">
          <span><i class="dot" />学习进度里程碑</span>
          <el-tag size="small" effect="dark" round>时间线</el-tag>
        </div>
        <el-timeline class="profile-timeline">
          <el-timeline-item
            v-for="(ms, idx) in milestones"
            :key="idx"
            :timestamp="ms.date"
            :type="ms.type"
            :hollow="idx === 0"
            placement="top"
          >
            <div class="timeline-node">
              <span class="timeline-node__title">{{ ms.title }}</span>
              <span class="timeline-node__desc">{{ ms.desc }}</span>
            </div>
          </el-timeline-item>
        </el-timeline>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import * as echarts from 'echarts'
import { mockStudents } from '@/mock/students'

const selectedStudentId = ref(mockStudents[0].id)

const currentStudent = computed(() =>
  mockStudents.find(s => s.id === selectedStudentId.value) ?? mockStudents[0],
)

// ---- Mock weekly study data ----
const weeklyStudyData = computed(() => {
  const base = currentStudent.value.studyHours / 7
  return ['周一', '周二', '周三', '周四', '周五', '周六', '周日'].map((day, i) => ({
    day,
    hours: +(base * (0.6 + Math.sin(i * 1.2 + currentStudent.value.masteryLevel * 0.05) * 0.8)).toFixed(1),
  }))
})

// ---- Mock milestones ----
const milestones = computed(() => [
  { date: '2026-03-25', title: '完成「排序算法」章节测验', desc: `得分 ${currentStudent.value.scores['排序算法']}，${currentStudent.value.scores['排序算法'] >= 80 ? '表现优秀' : '仍需加强'}`, type: 'primary' as const },
  { date: '2026-03-20', title: '学习时长突破里程碑', desc: `累计学习 ${currentStudent.value.studyHours} 小时`, type: 'success' as const },
  { date: '2026-03-14', title: '「树形结构」单元完成', desc: `掌握度 ${currentStudent.value.scores['树形结构']}%`, type: currentStudent.value.scores['树形结构'] >= 80 ? 'success' as const : 'warning' as const },
  { date: '2026-03-08', title: '开始学习「图结构」', desc: '进入新章节，开启图论之旅', type: 'primary' as const },
  { date: '2026-02-28', title: '首次登录平台', desc: '欢迎加入智教先锋学习平台', type: 'info' as const },
])

// ---- ECharts refs ----
const masteryRingRef = ref<HTMLElement | null>(null)
const radarChartRef = ref<HTMLElement | null>(null)
const masteryBarRef = ref<HTMLElement | null>(null)
const weeklyBarRef = ref<HTMLElement | null>(null)

let masteryRing: echarts.ECharts | null = null
let radarChart: echarts.ECharts | null = null
let masteryBar: echarts.ECharts | null = null
let weeklyBar: echarts.ECharts | null = null

const tooltipStyle = {
  backgroundColor: 'rgba(12,26,46,0.95)',
  borderColor: 'rgba(0,0,0,0.6)',
  textStyle: { color: '#1f2937', fontSize: 12 },
}

function getMasteryColor(val: number) {
  if (val >= 85) return '#00c48c'
  if (val >= 70) return '#4f46e5'
  if (val >= 55) return '#ff8c00'
  return '#ff4757'
}

function initMasteryRing() {
  if (!masteryRingRef.value) return
  masteryRing = echarts.init(masteryRingRef.value)
  updateMasteryRing()
}

function updateMasteryRing() {
  if (!masteryRing) return
  const val = currentStudent.value.masteryLevel
  const color = getMasteryColor(val)

  masteryRing.setOption({
    series: [{
      type: 'gauge',
      startAngle: 90,
      endAngle: -270,
      pointer: { show: false },
      progress: {
        show: true,
        overlap: false,
        roundCap: true,
        clip: false,
        itemStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color },
              { offset: 1, color: color + '99' },
            ],
          },
          shadowBlur: 12,
          shadowColor: color + '66',
        },
      },
      axisLine: {
        lineStyle: { width: 10, color: [[1, 'rgba(0,0,0,0.25)']] },
      },
      splitLine: { show: false },
      axisTick: { show: false },
      axisLabel: { show: false },
      data: [{ value: val }],
      title: { show: false },
      detail: {
        valueAnimation: true,
        fontSize: 22,
        fontWeight: 700,
        color: '#1f2937',
        formatter: '{value}%',
        offsetCenter: [0, 0],
      },
    }],
  }, true)
}

function initRadarChart() {
  if (!radarChartRef.value) return
  radarChart = echarts.init(radarChartRef.value)
  updateRadarChart()
}

function updateRadarChart() {
  if (!radarChart) return
  const scores = currentStudent.value.scores
  const dims = Object.keys(scores)
  const vals = Object.values(scores)

  radarChart.setOption({
    tooltip: { ...tooltipStyle },
    radar: {
      indicator: dims.map(d => ({ name: d, max: 100 })),
      shape: 'polygon',
      splitNumber: 4,
      axisName: {
        color: '#6b7280',
        fontSize: 12,
        padding: [2, 4],
      },
      splitArea: {
        areaStyle: {
          color: [
            'rgba(79,70,229,0.04)',
            'rgba(79,70,229,0.08)',
            'rgba(79,70,229,0.04)',
            'rgba(79,70,229,0.08)',
          ],
        },
      },
      axisLine: { lineStyle: { color: 'rgba(0,0,0,0.3)' } },
      splitLine: { lineStyle: { color: 'rgba(0,0,0,0.3)' } },
    },
    series: [{
      type: 'radar',
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: {
        width: 2,
        color: '#00e5ff',
        shadowColor: 'rgba(0,229,255,0.6)',
        shadowBlur: 10,
      },
      itemStyle: {
        color: '#00e5ff',
        shadowColor: 'rgba(0,229,255,0.8)',
        shadowBlur: 8,
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(0,229,255,0.35)' },
          { offset: 1, color: 'rgba(79,70,229,0.08)' },
        ]),
      },
      emphasis: {
        lineStyle: {
          width: 3,
          shadowBlur: 20,
          shadowColor: 'rgba(0,229,255,0.9)',
        },
      },
      data: [{ value: vals, name: currentStudent.value.name }],
    }],
    animationDuration: 1000,
    animationEasing: 'cubicOut',
  }, true)
}

function initMasteryBar() {
  if (!masteryBarRef.value) return
  masteryBar = echarts.init(masteryBarRef.value)
  updateMasteryBar()
}

function updateMasteryBar() {
  if (!masteryBar) return
  const scores = currentStudent.value.scores
  const topics = Object.keys(scores)
  const vals = Object.values(scores)

  masteryBar.setOption({
    tooltip: {
      ...tooltipStyle,
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any) => {
        const p = params[0]
        return `${p.name}<br/>掌握度：<b>${p.value}%</b>`
      },
    },
    grid: { top: 12, right: 40, bottom: 28, left: 90 },
    xAxis: {
      type: 'value',
      max: 100,
      splitLine: { lineStyle: { color: 'rgba(0,0,0,0.2)', type: 'dashed' } },
      axisLabel: { color: '#9ca3af', fontSize: 11, formatter: '{value}%' },
    },
    yAxis: {
      type: 'category',
      data: topics,
      axisLine: { lineStyle: { color: 'rgba(0,0,0,0.4)' } },
      axisLabel: { color: '#6b7280', fontSize: 12 },
      axisTick: { show: false },
    },
    series: [{
      type: 'bar',
      barWidth: 16,
      data: vals.map(v => ({
        value: v,
        itemStyle: {
          borderRadius: [0, 4, 4, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: getMasteryColor(v) + 'cc' },
            { offset: 1, color: getMasteryColor(v) },
          ]),
          shadowColor: getMasteryColor(v) + '44',
          shadowBlur: 8,
        },
      })),
      label: {
        show: true,
        position: 'right',
        color: '#6b7280',
        fontSize: 12,
        fontWeight: 600,
        formatter: '{c}%',
      },
    }],
    animationDuration: 1200,
    animationEasing: 'cubicOut',
  }, true)
}

function initWeeklyBar() {
  if (!weeklyBarRef.value) return
  weeklyBar = echarts.init(weeklyBarRef.value)
  updateWeeklyBar()
}

function updateWeeklyBar() {
  if (!weeklyBar) return
  const data = weeklyStudyData.value

  weeklyBar.setOption({
    tooltip: {
      ...tooltipStyle,
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any) => `${params[0].name}<br/>学习：<b>${params[0].value}h</b>`,
    },
    grid: { top: 16, right: 16, bottom: 28, left: 42 },
    xAxis: {
      type: 'category',
      data: data.map(d => d.day),
      axisLine: { lineStyle: { color: 'rgba(0,0,0,0.4)' } },
      axisLabel: { color: '#9ca3af', fontSize: 11 },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(0,0,0,0.2)', type: 'dashed' } },
      axisLabel: { color: '#9ca3af', fontSize: 11, formatter: '{value}h' },
    },
    series: [{
      type: 'bar',
      barWidth: 20,
      data: data.map(d => ({
        value: d.hours,
        itemStyle: {
          borderRadius: [4, 4, 0, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#a855f7' },
            { offset: 1, color: '#4f46e5' },
          ]),
        },
      })),
      emphasis: {
        itemStyle: {
          shadowBlur: 14,
          shadowColor: 'rgba(168,85,247,0.5)',
        },
      },
    }],
    animationDuration: 1000,
    animationEasing: 'cubicOut',
  }, true)
}

function handleResize() {
  masteryRing?.resize()
  radarChart?.resize()
  masteryBar?.resize()
  weeklyBar?.resize()
}

function refreshAllCharts() {
  updateMasteryRing()
  updateRadarChart()
  updateMasteryBar()
  updateWeeklyBar()
}

watch(selectedStudentId, () => {
  nextTick(refreshAllCharts)
})

onMounted(async () => {
  await nextTick()
  initMasteryRing()
  initRadarChart()
  initMasteryBar()
  initWeeklyBar()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  masteryRing?.dispose()
  radarChart?.dispose()
  masteryBar?.dispose()
  weeklyBar?.dispose()
})
</script>

<style scoped lang="scss">
$primary-color: #4f46e5;
$bg-card: rgba(0, 0, 0, 0.85);
$accent-cyan: #00e5ff;
$accent-purple: #a855f7;
$accent-green: #00c48c;
$accent-orange: #ff8c00;
$accent-red: #ff4757;
$text-primary: #1f2937;
$text-secondary: #6b7280;
$border-color: rgba(0, 0, 0, 0.4);
$radius-md: 10px;

.student-profile {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

// ---- Selector Bar ----
.selector-bar {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;

  .student-select {
    width: 220px;

    :deep(.el-input__wrapper) {
      background: $bg-card;
      border: 1px solid $border-color;
      border-radius: $radius-md;
      box-shadow: none;
      color: $text-primary;

      &:hover,
      &.is-focus {
        border-color: $primary-color;
        box-shadow: 0 0 12px rgba($primary-color, 0.25);
      }
    }

    :deep(.el-input__inner) {
      color: $text-primary;
    }
  }

  &__hint {
    font-size: 13px;
    color: $text-secondary;
  }
}

// ---- Top Row ----
.top-row {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 16px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
}

// ---- Info Card ----
.info-card {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 24px !important;

  &__header {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  &__avatar {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: linear-gradient(135deg, $primary-color, $accent-cyan);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    font-weight: 700;
    color: #fff;
    box-shadow: 0 4px 18px rgba($primary-color, 0.35);
    flex-shrink: 0;
  }

  &__meta {
    h3 {
      font-size: 18px;
      font-weight: 700;
      color: $text-primary;
      margin: 0 0 4px;
    }
  }

  &__id {
    font-size: 12px;
    color: $text-secondary;
    letter-spacing: 0.5px;
  }

  &__ring-row {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  &__stats {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
}

.ring-chart {
  width: 120px;
  height: 120px;
  flex-shrink: 0;
}

.mini-stat {
  display: flex;
  flex-direction: column;
  gap: 2px;

  &__value {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.5px;

    small {
      font-size: 13px;
      font-weight: 500;
      opacity: 0.7;
      margin-left: 1px;
    }
  }

  &__label {
    font-size: 12px;
    color: $text-secondary;
  }
}

// ---- Radar Card ----
.chart-card--radar {
  .chart-container {
    height: 320px;
  }
}

.chart-container {
  width: 100%;
  height: 280px;
}

// ---- Tags Row ----
.tags-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.tags-card {
  padding: 20px 24px !important;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.tag--weak {
  --el-tag-bg-color: rgba($accent-red, 0.15) !important;
  --el-tag-border-color: rgba($accent-red, 0.3) !important;
  --el-tag-text-color: $accent-red !important;
  font-weight: 600;
  letter-spacing: 0.3px;
  box-shadow: 0 0 8px rgba($accent-red, 0.15);
  transition: all 0.25s;

  &:hover {
    box-shadow: 0 0 14px rgba($accent-red, 0.35);
    transform: translateY(-1px);
  }
}

.tag--strong {
  --el-tag-bg-color: rgba($accent-green, 0.15) !important;
  --el-tag-border-color: rgba($accent-green, 0.3) !important;
  --el-tag-text-color: $accent-green !important;
  font-weight: 600;
  letter-spacing: 0.3px;
  box-shadow: 0 0 8px rgba($accent-green, 0.15);
  transition: all 0.25s;

  &:hover {
    box-shadow: 0 0 14px rgba($accent-green, 0.35);
    transform: translateY(-1px);
  }
}

.tags-empty {
  font-size: 13px;
  color: $text-secondary;
  padding: 4px 0;
}

// ---- Charts Row ----
.charts-row {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 16px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
}

// ---- Dot indicator ----
.dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: $accent-cyan;
  margin-right: 8px;
  vertical-align: middle;
  box-shadow: 0 0 8px rgba($accent-cyan, 0.5);

  &--green {
    background: $accent-green;
    box-shadow: 0 0 8px rgba($accent-green, 0.5);
  }
}

// ---- Timeline ----
.timeline-section {
  .timeline-card {
    padding-bottom: 8px;
  }
}

.profile-timeline {
  margin-top: 16px;
  padding-left: 4px;

  :deep(.el-timeline-item__wrapper) {
    padding-left: 20px;
  }

  :deep(.el-timeline-item__timestamp) {
    color: $text-secondary !important;
    font-size: 12px;
  }

  :deep(.el-timeline-item__node) {
    box-shadow: 0 0 10px rgba($primary-color, 0.4);
  }

  :deep(.el-timeline-item__tail) {
    border-left-color: $border-color;
  }
}

.timeline-node {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 14px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid $border-color;
  border-radius: $radius-md;
  transition: all 0.25s;

  &:hover {
    border-color: rgba($primary-color, 0.5);
    background: rgba(22, 48, 88, 0.5);
  }

  &__title {
    font-size: 14px;
    font-weight: 600;
    color: $text-primary;
  }

  &__desc {
    font-size: 12px;
    color: $text-secondary;
    line-height: 1.5;
  }
}

// ---- Glow text ----
.glow-text {
  background: linear-gradient(90deg, $accent-cyan, $primary-color);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

// ---- Animations ----
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stat-card,
.chart-card {
  animation: fadeInUp 0.5s ease both;
}
</style>
