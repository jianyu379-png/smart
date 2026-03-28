<template>
  <div class="page-container">
    <div class="page-header">
      <h2>知识提取</h2>
      <p>基于NLP模型从多模态数据中自动识别和提取知识实体与概念</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label">
        <div class="stat-val" :style="{ color: s.color }">{{ s.value }}</div>
        <div class="stat-label">{{ s.label }}</div>
      </div>
    </div>
    <div class="chart-card">
      <div class="chart-title">
        <span><span class="dot"></span>提取结果列表</span>
        <div>
          <el-select v-model="typeFilter" placeholder="实体类型" clearable size="small" style="width: 130px; margin-right: 10px">
            <el-option label="概念" value="concept" /><el-option label="方法" value="method" /><el-option label="原理" value="principle" />
          </el-select>
          <el-input v-model="search" placeholder="搜索..." prefix-icon="Search" clearable size="small" style="width: 200px" />
        </div>
      </div>
      <el-table :data="filteredEntities" stripe>
        <el-table-column prop="name" label="实体名称" min-width="160" />
        <el-table-column label="类型" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="typeTag(row.type)" size="small">{{ typeLabel(row.type) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="source" label="来源" width="140" />
        <el-table-column label="置信度" width="120" align="center">
          <template #default="{ row }">
            <el-progress :percentage="row.confidence" :stroke-width="6" :color="row.confidence > 85 ? '#00c48c' : '#ff8c00'" style="width: 80px; display: inline-flex" />
          </template>
        </el-table-column>
        <el-table-column prop="count" label="出现次数" width="100" align="center" />
        <el-table-column label="操作" width="140" align="center">
          <template #default>
            <el-button link type="primary" size="small">确认</el-button>
            <el-button link type="warning" size="small">编辑</el-button>
            <el-button link type="danger" size="small">移除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
const search = ref('')
const typeFilter = ref('')
const entities = [
  { name: '时间复杂度', type: 'concept', source: '视频+PPT', confidence: 96, count: 18 },
  { name: '大O记号', type: 'method', source: '视频+字幕', confidence: 94, count: 25 },
  { name: '空间复杂度', type: 'concept', source: 'PPT', confidence: 91, count: 12 },
  { name: '递归', type: 'method', source: '视频+PPT+字幕', confidence: 97, count: 35 },
  { name: '二叉树', type: 'concept', source: '视频+PPT', confidence: 95, count: 40 },
  { name: '快速排序', type: 'method', source: '视频+字幕', confidence: 93, count: 28 },
  { name: '深度优先搜索', type: 'method', source: '视频', confidence: 88, count: 20 },
  { name: '哈希表', type: 'concept', source: 'PPT', confidence: 85, count: 16 },
]
const filteredEntities = computed(() => entities.filter(e =>
  (!search.value || e.name.includes(search.value)) && (!typeFilter.value || e.type === typeFilter.value)
))
const typeTag = (t: string) => t === 'concept' ? '' as any : t === 'method' ? 'success' : 'warning'
const typeLabel = (t: string) => ({ concept: '概念', method: '方法', principle: '原理' })[t] || t
</script>

<style lang="scss" scoped>
.stats-row { display: flex; gap: 16px; margin-bottom: 20px; }
.stat-card.mini { flex: 1; text-align: center; padding: 16px;
  .stat-val { font-size: 28px; font-weight: 700; }
  .stat-label { font-size: 12px; color: $text-muted; margin-top: 4px; }
}
</style>
