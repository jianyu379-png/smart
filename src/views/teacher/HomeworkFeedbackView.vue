<template>
  <div class="page-container">
    <div class="page-header">
      <h2>作业反馈</h2>
      <p>查看学生作业提交情况与智能批改反馈</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label"><div class="stat-val" :style="{color:s.color}">{{s.value}}</div><div class="stat-label">{{s.label}}</div></div>
    </div>
    <div class="chart-card">
      <div class="chart-title"><span class="dot"></span>最近作业</div>
      <el-table :data="homeworks" stripe>
        <el-table-column prop="title" label="作业名称" min-width="200" />
        <el-table-column prop="deadline" label="截止时间" width="140" />
        <el-table-column label="提交率" width="120" align="center">
          <template #default="{row}"><span :style="{color:row.submitRate>=80?'#00c48c':'#ff8c00'}">{{row.submitRate}}%</span></template>
        </el-table-column>
        <el-table-column label="平均分" width="100" align="center">
          <template #default="{row}"><span :style="{color:row.avgScore>=80?'#00c48c':row.avgScore>=60?'#ffc107':'#ff4757',fontWeight:700}">{{row.avgScore}}</span></template>
        </el-table-column>
        <el-table-column label="批改状态" width="120" align="center">
          <template #default="{row}"><el-tag :type="row.graded?'success':'warning'" size="small">{{row.graded?'已批改':'批改中'}}</el-tag></template>
        </el-table-column>
        <el-table-column label="操作" width="120" align="center">
          <template #default><el-button link type="primary" size="small">查看详情</el-button></template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
const stats=[{label:'布置作业',value:12,color:'#4f46e5'},{label:'已批改',value:10,color:'#00c48c'},{label:'平均提交率',value:'86%',color:'#00e5ff'},{label:'平均分',value:76,color:'#a855f7'}]
const homeworks=[
  {title:'第4章-二叉树练习',deadline:'2026-03-28',submitRate:82,avgScore:74,graded:false},
  {title:'第3章-栈与队列练习',deadline:'2026-03-25',submitRate:90,avgScore:81,graded:true},
  {title:'第2章-线性表练习',deadline:'2026-03-20',submitRate:88,avgScore:78,graded:true},
  {title:'第1章-算法分析练习',deadline:'2026-03-15',submitRate:95,avgScore:85,graded:true},
]
</script>

<style lang="scss" scoped>
.stats-row{display:flex;gap:16px;margin-bottom:20px}
.stat-card.mini{flex:1;text-align:center;padding:16px;.stat-val{font-size:28px;font-weight:700}.stat-label{font-size:12px;color:$text-muted;margin-top:4px}}
</style>
