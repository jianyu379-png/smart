<template>
  <div class="page-container">
    <div class="page-header">
      <h2>班级画像</h2>
      <p>班级整体学情画像与学生表现分析</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label"><div class="stat-val" :style="{color:s.color}">{{s.value}}</div><div class="stat-label">{{s.label}}</div></div>
    </div>
    <div class="chart-card">
      <div class="chart-title"><span class="dot"></span>学生表现列表</div>
      <el-table :data="students" stripe>
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column label="平均分" width="100" align="center">
          <template #default="{row}"><span :style="{color:row.avgScore>=80?'#00c48c':row.avgScore>=60?'#ffc107':'#ff4757',fontWeight:700}">{{row.avgScore}}</span></template>
        </el-table-column>
        <el-table-column label="出勤率" width="100" align="center">
          <template #default="{row}">{{row.attendance}}%</template>
        </el-table-column>
        <el-table-column label="活跃度" width="120">
          <template #default="{row}"><el-progress :percentage="row.activeIndex" :stroke-width="6" :color="row.activeIndex>70?'#00c48c':row.activeIndex>40?'#ff8c00':'#ff4757'" /></template>
        </el-table-column>
        <el-table-column label="综合评级" width="100" align="center">
          <template #default="{row}"><el-tag :type="row.avgScore>=85?'success':row.avgScore>=70?'':row.avgScore>=60?'warning':'danger'" size="small">{{row.avgScore>=85?'优秀':row.avgScore>=70?'良好':row.avgScore>=60?'及格':'需关注'}}</el-tag></template>
        </el-table-column>
        <el-table-column label="操作" width="120" align="center">
          <template #default><el-button link type="primary" size="small">详情</el-button></template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { mockClassStudents } from '@/mock/students'
const stats=[{label:'班级人数',value:mockClassStudents.length,color:'#4f46e5'},{label:'平均分',value:78.5,color:'#00e5ff'},{label:'出勤率',value:'91.5%',color:'#00c48c'},{label:'需关注学生',value:2,color:'#ff4757'}]
const students = mockClassStudents
</script>

<style lang="scss" scoped>
.stats-row{display:flex;gap:16px;margin-bottom:20px}
.stat-card.mini{flex:1;text-align:center;padding:16px;.stat-val{font-size:28px;font-weight:700}.stat-label{font-size:12px;color:$text-muted;margin-top:4px}}
</style>
