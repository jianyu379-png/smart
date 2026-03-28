<template>
  <div class="page-container">
    <div class="page-header">
      <h2>学习进度报告</h2>
      <p>查看您的学习情况统计与进度追踪</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label"><div class="stat-val" :style="{color:s.color}">{{s.value}}</div><div class="stat-label">{{s.label}}</div></div>
    </div>
    <div class="progress-grid">
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>章节完成进度</div>
        <div class="chapter-list">
          <div class="chapter-item" v-for="ch in chapters" :key="ch.name">
            <span class="ch-name">{{ ch.name }}</span>
            <el-progress :percentage="ch.progress" :stroke-width="8" :color="ch.progress===100?'#00c48c':'#4f46e5'" />
          </div>
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>本周学习时间</div>
        <div ref="chartRef" style="height: 250px"></div>
      </div>
    </div>
    <div class="chart-card" style="margin-top: 20px">
      <div class="chart-title"><span class="dot"></span>学习里程碑</div>
      <el-timeline>
        <el-timeline-item v-for="m in milestones" :key="m.text" :timestamp="m.date" placement="top" :type="m.type">
          {{ m.text }}
        </el-timeline-item>
      </el-timeline>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
const stats = [{label:'学习总时长',value:'45h',color:'#4f46e5'},{label:'完成进度',value:'72%',color:'#00e5ff'},{label:'掌握知识点',value:'68个',color:'#00c48c'},{label:'本周学习',value:'8.5h',color:'#a855f7'}]
const chapters = [
  {name:'第一章 绪论',progress:100},{name:'第二章 线性表',progress:100},{name:'第三章 栈与队列',progress:85},
  {name:'第四章 树与二叉树',progress:60},{name:'第五章 图',progress:30},{name:'第六章 排序',progress:15},
]
const milestones = [
  {date:'2026-03-25',text:'完成树与二叉树章节60%的学习',type:'primary' as const},
  {date:'2026-03-20',text:'栈与队列练习获得满分',type:'success' as const},
  {date:'2026-03-15',text:'累计学习时长突破40小时',type:'warning' as const},
  {date:'2026-03-10',text:'完成线性表全部学习内容',type:'success' as const},
]
const chartRef = ref<HTMLElement>(); let chart: echarts.ECharts|null=null
onMounted(() => {
  if(!chartRef.value) return
  chart = echarts.init(chartRef.value)
  chart.setOption({
    tooltip:{},
    grid:{left:40,right:20,top:10,bottom:30},
    xAxis:{type:'category',data:['周一','周二','周三','周四','周五','周六','周日'],axisLabel:{color:'#6b7280'},axisLine:{lineStyle:{color:'rgba(0,0,0,0.4)'}}},
    yAxis:{type:'value',name:'小时',axisLabel:{color:'#6b7280'},axisLine:{lineStyle:{color:'rgba(0,0,0,0.4)'}},splitLine:{lineStyle:{color:'rgba(0,0,0,0.2)'}}},
    series:[{type:'bar',data:[1.5,2,1,0.5,1.5,3,2],itemStyle:{color:{type:'linear',x:0,y:0,x2:0,y2:1,colorStops:[{offset:0,color:'#4f46e5'},{offset:1,color:'#00e5ff'}]},borderRadius:[4,4,0,0]}}]
  })
  window.addEventListener('resize',()=>chart?.resize())
})
onUnmounted(()=>{chart?.dispose()})
</script>

<style lang="scss" scoped>
.stats-row{display:flex;gap:16px;margin-bottom:20px}
.stat-card.mini{flex:1;text-align:center;padding:16px;.stat-val{font-size:28px;font-weight:700}.stat-label{font-size:12px;color:$text-muted;margin-top:4px}}
.progress-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.chapter-item{padding:10px 0;border-bottom:1px solid rgba(0,0,0,0.15)}
.ch-name{font-size:13px;color:$text-secondary;display:block;margin-bottom:6px}
:deep(.el-timeline-item__timestamp){color:$text-muted !important}
</style>
