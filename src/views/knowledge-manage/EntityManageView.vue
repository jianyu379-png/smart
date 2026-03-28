<template>
  <div class="page-container">
    <div class="page-header">
      <h2>实体管理</h2>
      <p>管理知识图谱中的所有实体，支持增删改查与批量操作</p>
    </div>
    <div class="toolbar">
      <div style="display: flex; gap: 12px">
        <el-input v-model="search" placeholder="搜索实体..." prefix-icon="Search" clearable style="width: 240px" />
        <el-select v-model="typeFilter" placeholder="类型" clearable style="width: 120px">
          <el-option label="概念" value="concept" /><el-option label="方法" value="method" /><el-option label="原理" value="principle" />
        </el-select>
        <el-select v-model="catFilter" placeholder="分类" clearable style="width: 140px">
          <el-option label="算法基础" value="算法基础" /><el-option label="线性结构" value="线性结构" /><el-option label="树形结构" value="树形结构" />
        </el-select>
      </div>
      <el-button type="primary"><el-icon><Plus /></el-icon>新增实体</el-button>
    </div>
    <div class="chart-card">
      <el-table :data="entities" stripe>
        <el-table-column prop="name" label="实体名称" min-width="160" />
        <el-table-column label="类型" width="100" align="center">
          <template #default="{ row }"><el-tag size="small">{{ row.typeLabel }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="category" label="分类" width="120" />
        <el-table-column prop="importance" label="重要度" width="90" align="center" />
        <el-table-column prop="frequency" label="频次" width="80" align="center" />
        <el-table-column label="操作" width="180" align="center">
          <template #default>
            <el-button link type="primary" size="small">编辑</el-button>
            <el-button link type="primary" size="small">查看</el-button>
            <el-button link type="danger" size="small">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div style="text-align: right; margin-top: 16px">
        <el-pagination layout="total, prev, pager, next" :total="20" :page-size="10" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { mockKnowledgeNodes } from '@/mock/knowledge'
const search = ref(''); const typeFilter = ref(''); const catFilter = ref('')
const typeLabels: Record<string, string> = { concept: '概念', method: '方法', principle: '原理', example: '示例', formula: '公式' }
const entities = mockKnowledgeNodes.map(n => ({ ...n, typeLabel: typeLabels[n.type] || n.type }))
</script>

<style lang="scss" scoped>
.toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
</style>
