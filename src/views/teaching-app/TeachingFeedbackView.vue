<template>
  <div class="page-container">
    <div class="page-header">
      <h2>智能教学反馈</h2>
      <p>基于多模态分析的课堂教学效果评估与改进建议</p>
    </div>

    <div class="feedback-grid">
      <!-- 课堂效果评分 -->
      <div class="chart-card score-card">
        <div class="chart-title"><span class="dot"></span>课堂效果评分</div>
        <div ref="gaugeRef" class="gauge-chart"></div>
        <div class="score-dims">
          <div v-for="dim in scoreDimensions" :key="dim.label" class="dim-item">
            <span class="dim-label">{{ dim.label }}</span>
            <div class="dim-bar-wrap">
              <div class="dim-bar" :style="{ width: dim.value + '%', background: dim.color }"></div>
            </div>
            <span class="dim-val">{{ dim.value }}</span>
          </div>
        </div>
      </div>

      <!-- 学生停留热区 -->
      <div class="chart-card heat-card">
        <div class="chart-title"><span class="dot"></span>学生停留热区分析</div>
        <div ref="heatRef" class="heat-chart"></div>
        <div class="heat-legend">
          <span class="legend-low">低停留</span>
          <div class="legend-bar"></div>
          <span class="legend-high">高停留</span>
        </div>
      </div>
    </div>

    <div class="feedback-row">
      <!-- 最难知识点 -->
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>最难知识点 TOP 5</div>
        <div class="hard-list">
          <div v-for="(item, idx) in hardestPoints" :key="item.name" class="hard-item">
            <div class="hard-rank" :class="'rank-' + idx">{{ idx + 1 }}</div>
            <div class="hard-info">
              <div class="hard-name">{{ item.name }}</div>
              <div class="hard-meta">平均掌握率 {{ item.mastery }}%</div>
            </div>
            <div class="hard-bar-wrap">
              <div class="hard-bar" :style="{ width: item.mastery + '%', background: getMasteryColor(item.mastery) }"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 最该回讲片段 -->
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>建议回讲片段</div>
        <div class="reteach-list">
          <div v-for="seg in reteachSegments" :key="seg.time" class="reteach-item">
            <div class="reteach-time">
              <el-icon><VideoCamera /></el-icon>
              {{ seg.time }}
            </div>
            <div class="reteach-body">
              <div class="reteach-topic">{{ seg.topic }}</div>
              <div class="reteach-reason">{{ seg.reason }}</div>
            </div>
            <el-tag size="small" :type="seg.urgency === '高' ? 'danger' : 'warning'">
              {{ seg.urgency }}优先
            </el-tag>
          </div>
        </div>
      </div>
    </div>

    <!-- 教学改进建议 -->
    <div class="chart-card suggestions-card">
      <div class="chart-title"><span class="dot"></span>AI 教学改进建议</div>
      <div class="suggestions-grid">
        <div v-for="sug in suggestions" :key="sug.title" class="suggestion-item">
          <div class="sug-icon" :style="{ background: sug.color }">
            <el-icon :size="22"><component :is="sug.icon" /></el-icon>
          </div>
          <div class="sug-content">
            <div class="sug-title">{{ sug.title }}</div>
            <div class="sug-desc">{{ sug.desc }}</div>
          </div>
          <el-tag size="small" effect="plain" :color="sug.color + '22'" :style="{ color: sug.color, borderColor: sug.color + '44' }">
            {{ sug.tag }}
          </el-tag>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const gaugeRef = ref<HTMLElement>()
const heatRef = ref<HTMLElement>()
let gaugeChart: echarts.ECharts | null = null
let heatChart: echarts.ECharts | null = null

const scoreDimensions = [
  { label: '知识覆盖度', value: 85, color: '#00c48c' },
  { label: '重点突出度', value: 72, color: '#4f46e5' },
  { label: '互动有效性', value: 68, color: '#a855f7' },
  { label: '节奏合理性', value: 82, color: '#00e5ff' },
  { label: '学生接受度', value: 76, color: '#ff8c00' },
]

const hardestPoints = [
  { name: '递归', mastery: 42 },
  { name: '平衡二叉树', mastery: 48 },
  { name: '深度优先搜索', mastery: 55 },
  { name: '归并排序', mastery: 58 },
  { name: '广度优先搜索', mastery: 62 },
]

const reteachSegments = [
  { time: '40:00 - 55:00', topic: '递归调用栈与终止条件', reason: '72%学生在此段反复回看，平均停留3.2次', urgency: '高' },
  { time: '60:00 - 72:00', topic: 'AVL树旋转操作', reason: '课后练习正确率仅38%，需增加示例', urgency: '高' },
  { time: '25:00 - 38:00', topic: 'DFS与BFS对比', reason: '学生提问集中，概念混淆率较高', urgency: '中' },
]

const suggestions = [
  { title: '增加递归可视化演示', desc: '建议使用递归树动画帮助学生理解调用栈展开与回收过程，提升抽象概念的具象理解。', icon: 'Monitor', color: '#4f46e5', tag: '教学方法' },
  { title: '补充图论实际案例', desc: '当前图论教学偏理论，建议加入社交网络、地图导航等真实场景加深理解。', icon: 'MapLocation', color: '#00c48c', tag: '内容优化' },
  { title: '调整排序章节教学节奏', desc: '快速排序讲解偏快，部分学生跟不上。建议拆分为两次课，增加练习环节。', icon: 'Timer', color: '#ff8c00', tag: '节奏调整' },
  { title: '增设课堂即时反馈环节', desc: '在重点知识讲解后插入2-3分钟即时测验，及时了解学生掌握程度。', icon: 'ChatLineRound', color: '#a855f7', tag: '互动增强' },
  { title: '优化PPT视觉线索', desc: '部分PPT重点标识不够明显，建议使用对比色、动画强调等方式突出核心公式。', icon: 'View', color: '#00e5ff', tag: '材料改进' },
]

function getMasteryColor(v: number) {
  if (v < 50) return 'linear-gradient(90deg, #ff4757, #ff8c00)'
  if (v < 70) return 'linear-gradient(90deg, #ff8c00, #ffc107)'
  return 'linear-gradient(90deg, #00c48c, #00e5ff)'
}

function initGauge() {
  if (!gaugeRef.value) return
  gaugeChart = echarts.init(gaugeRef.value)
  gaugeChart.setOption({
    series: [{
      type: 'gauge',
      startAngle: 220,
      endAngle: -40,
      radius: '90%',
      center: ['50%', '55%'],
      min: 0,
      max: 100,
      progress: { show: true, width: 16, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 1, y2: 0, colorStops: [{ offset: 0, color: '#4f46e5' }, { offset: 1, color: '#00e5ff' }] } } },
      axisLine: { lineStyle: { width: 16, color: [[1, 'rgba(0,0,0,0.3)']] } },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { show: false },
      pointer: { show: false },
      title: { offsetCenter: [0, '20%'], fontSize: 14, color: '#6b7280' },
      detail: { valueAnimation: true, offsetCenter: [0, '-10%'], fontSize: 36, fontWeight: 700, color: '#1f2937', formatter: '{value}' },
      data: [{ value: 78, name: '综合评分' }]
    }]
  })
}

function initHeat() {
  if (!heatRef.value) return
  heatChart = echarts.init(heatRef.value)
  const segments = ['00-05min', '05-10min', '10-15min', '15-20min', '20-25min', '25-30min', '30-35min', '35-40min', '40-45min']
  const students = ['李小明', '王芳芳', '张伟', '赵敏', '刘磊', '孙丽', '周杰', '吴倩']
  const data: number[][] = []
  students.forEach((_, si) => {
    segments.forEach((_, ti) => {
      const base = [3, 2, 4, 1, 5, 8, 6, 9, 3]
      data.push([ti, si, Math.max(1, base[ti] + Math.floor(Math.random() * 3))])
    })
  })
  heatChart.setOption({
    tooltip: { formatter: (p: any) => `${students[p.value[1]]} ${segments[p.value[0]]}<br/>停留 ${p.value[2]} 次` },
    grid: { left: 70, right: 20, top: 10, bottom: 40 },
    xAxis: { type: 'category', data: segments, axisLabel: { color: '#6b7280', fontSize: 11 }, axisLine: { lineStyle: { color: 'rgba(0,0,0,0.4)' } }, splitLine: { show: false } },
    yAxis: { type: 'category', data: students, axisLabel: { color: '#6b7280', fontSize: 11 }, axisLine: { lineStyle: { color: 'rgba(0,0,0,0.4)' } }, splitLine: { show: false } },
    visualMap: { show: false, min: 1, max: 10, inRange: { color: ['#eef2ff', '#4f46e5', '#00e5ff', '#ffc107', '#ff4757'] } },
    series: [{ type: 'heatmap', data, label: { show: true, color: '#1f2937', fontSize: 11 }, itemStyle: { borderColor: '#f5f7fa', borderWidth: 2, borderRadius: 3 } }]
  })
}

onMounted(() => {
  initGauge()
  initHeat()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  gaugeChart?.dispose()
  heatChart?.dispose()
  window.removeEventListener('resize', handleResize)
})

function handleResize() {
  gaugeChart?.resize()
  heatChart?.resize()
}
</script>

<style lang="scss" scoped>
.feedback-grid {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.score-card {
  display: flex;
  flex-direction: column;
}

.gauge-chart {
  height: 200px;
}

.score-dims {
  margin-top: 8px;
  .dim-item {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
  }
  .dim-label {
    font-size: 12px;
    color: $text-secondary;
    width: 80px;
    flex-shrink: 0;
  }
  .dim-bar-wrap {
    flex: 1;
    height: 6px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 3px;
    overflow: hidden;
  }
  .dim-bar {
    height: 100%;
    border-radius: 3px;
    transition: width 1s ease;
  }
  .dim-val {
    font-size: 13px;
    color: $text-primary;
    width: 30px;
    text-align: right;
  }
}

.heat-card {
  .heat-chart { height: 280px; }
  .heat-legend {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 8px;
    font-size: 12px;
    color: $text-muted;
    .legend-bar {
      width: 120px;
      height: 8px;
      border-radius: 4px;
      background: linear-gradient(90deg, #eef2ff, #4f46e5, #00e5ff, #ffc107, #ff4757);
    }
  }
}

.feedback-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.hard-list {
  .hard-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.2);
    &:last-child { border-bottom: none; }
  }
  .hard-rank {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 700;
    flex-shrink: 0;
    background: rgba(0, 0, 0, 0.3);
    color: $text-secondary;
    &.rank-0 { background: linear-gradient(135deg, #ff4757, #ff8c00); color: #fff; }
    &.rank-1 { background: linear-gradient(135deg, #ff8c00, #ffc107); color: #fff; }
    &.rank-2 { background: linear-gradient(135deg, #ffc107, #00c48c); color: #fff; }
  }
  .hard-info { flex: 1; min-width: 0; }
  .hard-name { font-size: 14px; color: $text-primary; }
  .hard-meta { font-size: 12px; color: $text-muted; margin-top: 2px; }
  .hard-bar-wrap {
    width: 100px;
    height: 6px;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 3px;
    overflow: hidden;
  }
  .hard-bar {
    height: 100%;
    border-radius: 3px;
  }
}

.reteach-list {
  .reteach-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 14px 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.2);
    &:last-child { border-bottom: none; }
  }
  .reteach-time {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: $accent-cyan;
    white-space: nowrap;
    flex-shrink: 0;
    padding-top: 2px;
  }
  .reteach-body { flex: 1; min-width: 0; }
  .reteach-topic { font-size: 14px; color: $text-primary; margin-bottom: 4px; }
  .reteach-reason { font-size: 12px; color: $text-muted; line-height: 1.5; }
}

.suggestions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 16px;
}

.suggestion-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid $border-color;
  border-radius: $radius-md;
  transition: all 0.3s;
  &:hover {
    border-color: rgba(79, 70, 229, 0.3);
    transform: translateY(-2px);
  }
  .sug-icon {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    flex-shrink: 0;
  }
  .sug-content { flex: 1; min-width: 0; }
  .sug-title { font-size: 14px; font-weight: 600; color: $text-primary; margin-bottom: 6px; }
  .sug-desc { font-size: 12px; color: $text-secondary; line-height: 1.6; }
}
</style>
