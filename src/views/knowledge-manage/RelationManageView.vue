<template>
  <div class="page-container">
    <div class="page-header">
      <h2>关系管理</h2>
      <p>维护知识图谱中实体间的语义关系</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label"><div class="stat-val" :style="{color:s.color}">{{s.value}}</div><div class="stat-label">{{s.label}}</div></div>
    </div>
    <div class="chart-card">
      <div class="chart-title"><span class="dot"></span>关系列表 <el-button size="small" type="primary" style="margin-left:auto"><el-icon><Plus /></el-icon>新增关系</el-button></div>
      <el-table :data="relations" stripe>
        <el-table-column prop="source" label="源实体" min-width="140" />
        <el-table-column prop="relation" label="关系类型" width="120" align="center">
          <template #default="{row}"><el-tag effect="plain" size="small">{{row.relation}}</el-tag></template>
        </el-table-column>
        <el-table-column prop="target" label="目标实体" min-width="140" />
        <el-table-column label="权重" width="100" align="center">
          <template #default="{row}">{{(row.weight*100).toFixed(0)}}%</template>
        </el-table-column>
        <el-table-column label="操作" width="120" align="center">
          <template #default><el-button link type="primary" size="small">编辑</el-button><el-button link type="danger" size="small">删除</el-button></template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { mockGraphEdges, mockKnowledgeNodes } from '@/mock/knowledge'
const stats = [{label:'关系总数',value:'3,860',color:'#4f46e5'},{label:'关系类型',value:8,color:'#00e5ff'},{label:'平均权重',value:'86%',color:'#a855f7'},{label:'今日新增',value:12,color:'#00c48c'}]
const getName = (id:string) => mockKnowledgeNodes.find(n=>n.id===id)?.name||id
const relations = mockGraphEdges.map(e=>({source:getName(e.source),target:getName(e.target),relation:e.relation,weight:e.weight}))
</script>

<style lang="scss" scoped>
.stats-row{display:flex;gap:16px;margin-bottom:20px}
.stat-card.mini{flex:1;text-align:center;padding:16px;.stat-val{font-size:28px;font-weight:700}.stat-label{font-size:12px;color:$text-muted;margin-top:4px}}
</style>
