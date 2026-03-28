<template>
  <div class="page-container">
    <div class="page-header">
      <h2>属性管理</h2>
      <p>定义和管理知识实体的属性模式与数据类型约束</p>
    </div>
    <div class="chart-card">
      <div class="chart-title"><span class="dot"></span>属性定义列表 <el-button size="small" type="primary" style="margin-left:auto"><el-icon><Plus /></el-icon>新增属性</el-button></div>
      <el-table :data="attributes" stripe>
        <el-table-column prop="name" label="属性名" min-width="140" />
        <el-table-column prop="dataType" label="数据类型" width="120" align="center">
          <template #default="{row}"><el-tag effect="plain" size="small" :type="row.color">{{row.dataType}}</el-tag></template>
        </el-table-column>
        <el-table-column label="必填" width="80" align="center">
          <template #default="{row}"><el-tag :type="row.required?'danger':'info'" size="small">{{row.required?'是':'否'}}</el-tag></template>
        </el-table-column>
        <el-table-column prop="appliesTo" label="适用类型" width="160" />
        <el-table-column prop="desc" label="说明" min-width="200" />
        <el-table-column label="操作" width="120" align="center">
          <template #default><el-button link type="primary" size="small">编辑</el-button><el-button link type="danger" size="small">删除</el-button></template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
const attributes = [
  {name:'importance',dataType:'Number',required:true,appliesTo:'所有实体',desc:'知识点重要度评分(0-100)',color:''},
  {name:'emphasisScore',dataType:'Number',required:false,appliesTo:'所有实体',desc:'教师强调程度评分',color:''},
  {name:'emotionScore',dataType:'Number',required:false,appliesTo:'所有实体',desc:'情感关联强度',color:'warning'},
  {name:'category',dataType:'String',required:true,appliesTo:'所有实体',desc:'知识分类标签',color:'success'},
  {name:'chapter',dataType:'String',required:true,appliesTo:'所有实体',desc:'所属章节',color:'success'},
  {name:'description',dataType:'Text',required:false,appliesTo:'所有实体',desc:'知识点详细描述',color:'info'},
  {name:'firstAppearTime',dataType:'Timestamp',required:false,appliesTo:'时间相关实体',desc:'首次出现时间戳',color:'warning'},
  {name:'frequency',dataType:'Number',required:false,appliesTo:'所有实体',desc:'出现频次统计',color:''},
]
</script>

<style lang="scss" scoped></style>
