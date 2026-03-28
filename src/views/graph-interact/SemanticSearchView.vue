<template>
  <div class="page-container">
    <div class="page-header">
      <h2>语义搜索</h2>
      <p>基于向量语义的智能知识搜索，理解自然语言查询意图</p>
    </div>
    <div class="search-area">
      <div class="search-box-large">
        <el-input v-model="query" placeholder="输入你想了解的知识，例如：什么是快速排序的核心思想？" size="large" clearable @keyup.enter="doSearch">
          <template #append><el-button type="primary" @click="doSearch"><el-icon><Search /></el-icon>语义搜索</el-button></template>
        </el-input>
      </div>
      <div class="hot-tags">
        <span class="tag-label">热门搜索：</span>
        <el-tag v-for="t in hotTags" :key="t" size="small" effect="plain" class="hot-tag" @click="query = t">{{ t }}</el-tag>
      </div>
    </div>
    <div class="results" v-if="searched">
      <div class="result-count">找到 {{ results.length }} 个相关结果</div>
      <div class="result-card chart-card" v-for="r in results" :key="r.name">
        <div class="result-header">
          <span class="result-name">{{ r.name }}</span>
          <el-tag size="small" effect="plain">{{ r.type }}</el-tag>
          <span class="relevance">相关度 {{ r.relevance }}%</span>
        </div>
        <div class="result-desc">{{ r.description }}</div>
        <div class="result-meta">
          <span>所属章节: {{ r.chapter }}</span>
          <span>出现频次: {{ r.frequency }}次</span>
          <span>重要度: {{ r.importance }}分</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { mockKnowledgeNodes } from '@/mock/knowledge'

const query = ref('')
const searched = ref(true)
const hotTags = ['时间复杂度', '递归', '二叉树遍历', '快速排序', '图的遍历']
const results = mockKnowledgeNodes.slice(0, 8).map(n => ({
  ...n, relevance: Math.floor(70 + Math.random() * 28),
  type: { concept: '概念', method: '方法', principle: '原理', example: '示例', formula: '公式' }[n.type] || n.type,
})).sort((a, b) => b.relevance - a.relevance)
const doSearch = () => { searched.value = true }
</script>

<style lang="scss" scoped>
.search-area { margin-bottom: 24px; }
.search-box-large {
  max-width: 700px; margin: 0 auto;
  :deep(.el-input-group__append) { background: $primary-color; border-color: $primary-color; }
}
.hot-tags { text-align: center; margin-top: 12px; .tag-label { font-size: 12px; color: $text-muted; } }
.hot-tag { cursor: pointer; margin: 0 4px; &:hover { color: $accent-cyan; border-color: $accent-cyan; } }
.result-count { font-size: 13px; color: $text-muted; margin-bottom: 16px; }
.result-card { margin-bottom: 12px; cursor: pointer; transition: all 0.3s; &:hover { border-color: rgba(79,70,229,0.4); } }
.result-header { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.result-name { font-size: 16px; font-weight: 600; color: $accent-cyan; }
.relevance { margin-left: auto; font-size: 13px; color: $accent-green; }
.result-desc { font-size: 13px; color: $text-secondary; line-height: 1.6; margin-bottom: 8px; }
.result-meta { display: flex; gap: 20px; font-size: 12px; color: $text-muted; }
</style>
