<template>
  <div class="page-container">
    <div class="page-header">
      <h2>智能批改</h2>
      <p>基于知识图谱的智能作业批改与反馈生成</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label"><div class="stat-val" :style="{color:s.color}">{{s.value}}</div><div class="stat-label">{{s.label}}</div></div>
    </div>
    <div class="chart-card">
      <div class="chart-title"><span class="dot"></span>待批改作业</div>
      <el-table :data="assignments" stripe>
        <el-table-column prop="student" label="学生" width="100" />
        <el-table-column prop="assignment" label="作业名称" min-width="200" />
        <el-table-column prop="submitTime" label="提交时间" width="140" />
        <el-table-column label="AI评分" width="100" align="center">
          <template #default="{row}"><span :style="{color: row.score>=80?'#00c48c':row.score>=60?'#ffc107':'#ff4757', fontWeight:700}">{{row.score}}</span></template>
        </el-table-column>
        <el-table-column label="状态" width="110" align="center">
          <template #default="{row}"><el-tag :type="row.status==='已批改'?'success':'warning'" size="small">{{row.status}}</el-tag></template>
        </el-table-column>
        <el-table-column label="操作" width="160" align="center">
          <template #default><el-button link type="primary" size="small">查看详情</el-button><el-button link type="success" size="small">确认批改</el-button></template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
const stats=[{label:'待批改',value:18,color:'#ff8c00'},{label:'已批改',value:124,color:'#00c48c'},{label:'平均分',value:76.5,color:'#4f46e5'},{label:'批改效率',value:'95%',color:'#00e5ff'}]
const assignments=[
  {student:'李小明',assignment:'第4章-二叉树练习',submitTime:'2026-03-28 08:30',score:72,status:'待审核'},
  {student:'王芳芳',assignment:'第4章-二叉树练习',submitTime:'2026-03-28 08:15',score:91,status:'已批改'},
  {student:'张伟',assignment:'第4章-二叉树练习',submitTime:'2026-03-28 09:00',score:58,status:'待审核'},
  {student:'赵敏',assignment:'第3章-栈与队列练习',submitTime:'2026-03-27 22:00',score:95,status:'已批改'},
  {student:'刘磊',assignment:'第4章-二叉树练习',submitTime:'2026-03-28 07:45',score:68,status:'待审核'},
]
</script>

<style lang="scss" scoped>
.stats-row{display:flex;gap:16px;margin-bottom:20px}
.stat-card.mini{flex:1;text-align:center;padding:16px;.stat-val{font-size:28px;font-weight:700}.stat-label{font-size:12px;color:$text-muted;margin-top:4px}}
</style>
