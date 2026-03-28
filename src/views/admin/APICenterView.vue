<template>
  <div class="page-container">
    <div class="page-header">
      <h2>API接口中心</h2>
      <p>平台开放API接口管理与文档</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label"><div class="stat-val" :style="{color:s.color}">{{s.value}}</div><div class="stat-label">{{s.label}}</div></div>
    </div>
    <div class="chart-card">
      <div class="chart-title"><span class="dot"></span>接口列表</div>
      <el-table :data="apis" stripe>
        <el-table-column label="方法" width="80" align="center">
          <template #default="{row}"><el-tag :type="row.method==='GET'?'success':row.method==='POST'?'':'warning'" size="small" effect="dark">{{row.method}}</el-tag></template>
        </el-table-column>
        <el-table-column prop="path" label="路径" min-width="240">
          <template #default="{row}"><code style="color:#00e5ff;font-size:13px">{{row.path}}</code></template>
        </el-table-column>
        <el-table-column prop="desc" label="描述" min-width="200" />
        <el-table-column label="状态" width="80" align="center">
          <template #default="{row}"><el-tag :type="row.active?'success':'info'" size="small">{{row.active?'启用':'禁用'}}</el-tag></template>
        </el-table-column>
        <el-table-column prop="calls" label="今日调用" width="100" align="center" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
const stats=[{label:'API总数',value:36,color:'#4f46e5'},{label:'今日调用',value:'12.4K',color:'#00e5ff'},{label:'平均延迟',value:'45ms',color:'#00c48c'},{label:'错误率',value:'0.2%',color:'#ff4757'}]
const apis=[
  {method:'GET',path:'/api/v1/courses',desc:'获取课程列表',active:true,calls:1240},
  {method:'GET',path:'/api/v1/knowledge/nodes',desc:'获取知识节点列表',active:true,calls:3580},
  {method:'GET',path:'/api/v1/knowledge/graph',desc:'获取知识图谱数据',active:true,calls:890},
  {method:'POST',path:'/api/v1/data/upload',desc:'上传教学资源文件',active:true,calls:156},
  {method:'GET',path:'/api/v1/emotion/segments',desc:'获取情感分析结果',active:true,calls:620},
  {method:'POST',path:'/api/v1/graph/generate',desc:'触发图谱生成任务',active:true,calls:28},
  {method:'GET',path:'/api/v1/student/profile',desc:'获取学生画像数据',active:true,calls:450},
  {method:'PUT',path:'/api/v1/knowledge/nodes/:id',desc:'更新知识节点',active:false,calls:0},
]
</script>

<style lang="scss" scoped>
.stats-row{display:flex;gap:16px;margin-bottom:20px}
.stat-card.mini{flex:1;text-align:center;padding:16px;.stat-val{font-size:28px;font-weight:700}.stat-label{font-size:12px;color:$text-muted;margin-top:4px}}
</style>
