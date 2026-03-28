<template>
  <div class="page-container">
    <div class="page-header">
      <h2>课堂复盘</h2>
      <p>基于多模态数据的课堂教学过程复盘与关键节点分析</p>
    </div>
    <div class="toolbar chart-card">
      <el-select v-model="selectedCourse" placeholder="选择课程" style="width: 200px"><el-option label="数据结构与算法" value="c001" /></el-select>
      <el-select v-model="selectedLecture" placeholder="选择课次" style="width: 240px"><el-option label="第1讲：绪论与时间复杂度" value="v001" /><el-option label="第2讲：线性表" value="v002" /></el-select>
      <el-button type="primary">开始复盘</el-button>
    </div>
    <div class="review-grid">
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>课堂关键节点</div>
        <div class="key-moment" v-for="m in moments" :key="m.time">
          <span class="moment-time">{{ m.time }}</span>
          <el-tag :type="m.type" size="small">{{ m.label }}</el-tag>
          <span class="moment-desc">{{ m.desc }}</span>
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>教学效果摘要</div>
        <div class="summary-item" v-for="s in summaryItems" :key="s.label">
          <span class="s-label">{{ s.label }}</span>
          <el-progress :percentage="s.value" :stroke-width="8" :color="s.color" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selectedCourse = ref('c001'); const selectedLecture = ref('v001')
const moments = [
  {time:'07:00',label:'重点强调',type:'danger' as const,desc:'大O记号定义 - 教师语气加重、PPT红字标注'},
  {time:'15:00',label:'知识联动',type:'warning' as const,desc:'时间复杂度与空间复杂度的权衡关系'},
  {time:'35:00',label:'高互动',type:'success' as const,desc:'递归概念引入 - 学生提问活跃'},
  {time:'42:00',label:'考点提醒',type:'danger' as const,desc:'主定理 - 反复强调"考试必考"'},
]
const summaryItems = [
  {label:'知识覆盖度',value:88,color:'#00c48c'},{label:'重点突出度',value:92,color:'#4f46e5'},
  {label:'节奏合理性',value:75,color:'#ff8c00'},{label:'互动有效性',value:68,color:'#a855f7'},
]
</script>

<style lang="scss" scoped>
.toolbar{display:flex;gap:12px;align-items:center;margin-bottom:20px}
.review-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.key-moment{display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid rgba(0,0,0,0.2)}
.moment-time{font-family:monospace;color:$accent-cyan;font-size:13px;flex-shrink:0}
.moment-desc{font-size:13px;color:$text-secondary}
.summary-item{padding:14px 0;border-bottom:1px solid rgba(0,0,0,0.15)}
.s-label{font-size:13px;color:$text-secondary;margin-bottom:8px;display:block}
</style>
