<template>
  <div class="page-container">
    <div class="page-header">
      <h2>机构管理</h2>
      <p>管理平台下属的学院、系所与班级组织架构</p>
    </div>
    <div class="org-layout">
      <div class="chart-card tree-panel">
        <div class="chart-title"><span class="dot"></span>组织架构 <el-button size="small" type="primary" style="margin-left:auto"><el-icon><Plus /></el-icon>新增</el-button></div>
        <el-tree :data="orgTree" default-expand-all :props="{children:'children',label:'label'}">
          <template #default="{data}"><div style="display:flex;align-items:center;gap:6px;font-size:13px"><el-icon style="color:#4f46e5"><OfficeBuilding /></el-icon>{{data.label}}<el-tag size="small" effect="plain" style="margin-left:4px">{{data.count}}人</el-tag></div></template>
        </el-tree>
      </div>
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>机构信息</div>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="机构名称">智慧教育示范大学</el-descriptions-item>
          <el-descriptions-item label="创建时间">2025-06-01</el-descriptions-item>
          <el-descriptions-item label="教师数量">42</el-descriptions-item>
          <el-descriptions-item label="学生数量">1280</el-descriptions-item>
          <el-descriptions-item label="课程数量">156</el-descriptions-item>
          <el-descriptions-item label="许可证状态"><el-tag type="success" size="small">有效</el-tag></el-descriptions-item>
        </el-descriptions>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const orgTree = [
  {label:'智慧教育示范大学',count:1322,children:[
    {label:'计算机学院',count:520,children:[
      {label:'计算机科学系',count:280,children:[{label:'2024级1班',count:42,children:[]},{label:'2024级2班',count:45,children:[]}]},
      {label:'软件工程系',count:240,children:[]},
    ]},
    {label:'数学学院',count:380,children:[{label:'应用数学系',count:200,children:[]},{label:'统计学系',count:180,children:[]}]},
    {label:'电子信息学院',count:422,children:[]},
  ]}
]
</script>

<style lang="scss" scoped>
.org-layout{display:grid;grid-template-columns:400px 1fr;gap:20px}
.tree-panel{max-height:500px;overflow-y:auto}
:deep(.el-tree){background:transparent;color:$text-primary;--el-tree-node-hover-bg-color:rgba(79,70,229,0.1)}
:deep(.el-descriptions__label){background:rgba(0,0,0,0.6) !important;color:$text-secondary !important}
:deep(.el-descriptions__content){background:rgba(0,0,0,0.3) !important;color:$text-primary !important}
</style>
