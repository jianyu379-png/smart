<template>
  <div class="page-container">
    <div class="page-header">
      <h2>我的课程图谱</h2>
      <p>浏览个人学习进度映射的知识图谱，绿色为已掌握，红色为薄弱点</p>
    </div>
    <div class="toolbar chart-card">
      <el-select v-model="selectedCourse" placeholder="选择课程" style="width: 200px">
        <el-option label="数据结构与算法" value="c001" /><el-option label="高等数学（上）" value="c002" />
      </el-select>
      <div class="legend">
        <span class="lg"><span class="lg-dot" style="background:#00c48c"></span>已掌握</span>
        <span class="lg"><span class="lg-dot" style="background:#ffc107"></span>学习中</span>
        <span class="lg"><span class="lg-dot" style="background:#ff4757"></span>薄弱点</span>
      </div>
    </div>
    <div class="chart-card" style="margin-top: 16px">
      <div ref="graphRef" style="height: 500px"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { mockKnowledgeNodes, mockGraphEdges } from '@/mock/knowledge'

const selectedCourse = ref('c001')
const graphRef = ref<HTMLElement>()
let chart: echarts.ECharts | null = null

const masteryMap: Record<string,number> = {k001:92,k002:85,k003:90,k004:88,k005:78,k006:82,k007:75,k008:88,k009:80,k010:45,k011:70,k012:72,k013:65,k014:40,k015:55,k016:48,k017:50,k018:68,k019:58,k020:62}
const getColor = (m:number) => m>=80?'#00c48c':m>=60?'#ffc107':'#ff4757'

onMounted(() => {
  if (!graphRef.value) return
  chart = echarts.init(graphRef.value)
  chart.setOption({
    tooltip: { formatter: (p:any) => p.dataType==='node'?`${p.data.name}<br/>掌握度: ${masteryMap[p.data.id]||50}%`:'' },
    series: [{
      type: 'graph', layout: 'force', roam: true, draggable: true,
      force: { repulsion: 600, gravity: 0.06, edgeLength: [80, 200] },
      data: mockKnowledgeNodes.map(n => {
        const m = masteryMap[n.id]||50
        return { id: n.id, name: n.name, symbolSize: 20+n.importance*0.3, itemStyle: { color: getColor(m), shadowBlur: 8, shadowColor: getColor(m) }, label: { show: true, color: '#1f2937', fontSize: 11 } }
      }),
      edges: mockGraphEdges.map(e => ({ source: e.source, target: e.target, lineStyle: { color: 'rgba(0,0,0,0.4)', curveness: 0.2 } })),
      emphasis: { focus: 'adjacency', itemStyle: { shadowBlur: 20 } },
    }]
  })
  window.addEventListener('resize', () => chart?.resize())
})
onUnmounted(() => { chart?.dispose(); window.removeEventListener('resize', () => chart?.resize()) })
</script>

<style lang="scss" scoped>
.toolbar{display:flex;align-items:center;justify-content:space-between}
.legend{display:flex;gap:16px}
.lg{display:flex;align-items:center;gap:6px;font-size:13px;color:$text-secondary}
.lg-dot{width:10px;height:10px;border-radius:50%}
</style>
