<template>
  <div class="page-container">
    <div class="page-header">
      <h2>关系探索</h2>
      <p>探索知识实体之间的各类语义关系与关联路径</p>
    </div>
    <div class="search-bar chart-card">
      <el-input v-model="searchEntity" placeholder="输入知识实体名称..." prefix-icon="Search" clearable style="width: 300px" />
      <el-select v-model="relationType" placeholder="关系类型" clearable style="width: 160px">
        <el-option v-for="r in relationTypes" :key="r" :label="r" :value="r" />
      </el-select>
      <el-button type="primary">探索</el-button>
    </div>
    <div class="chart-card" style="margin-top: 20px">
      <div class="chart-title"><span class="dot"></span>关系结果</div>
      <div class="relation-list">
        <div class="relation-item" v-for="rel in relations" :key="rel.id">
          <el-tag effect="dark" class="entity-tag source">{{ rel.source }}</el-tag>
          <div class="relation-arrow">
            <div class="arrow-line"></div>
            <span class="relation-label">{{ rel.relation }}</span>
            <div class="arrow-head"></div>
          </div>
          <el-tag effect="dark" class="entity-tag target">{{ rel.target }}</el-tag>
          <span class="rel-weight">权重: {{ (rel.weight * 100).toFixed(0) }}%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { mockGraphEdges, mockKnowledgeNodes } from '@/mock/knowledge'

const searchEntity = ref('')
const relationType = ref('')
const relationTypes = ['相关概念', '表示方法', '实现方式', '特殊形式', '应用场景', '核心操作', '遍历方法', '同类算法']

const getNodeName = (id: string) => mockKnowledgeNodes.find(n => n.id === id)?.name || id
const relations = mockGraphEdges.slice(0, 10).map((e, i) => ({
  id: i, source: getNodeName(e.source), target: getNodeName(e.target), relation: e.relation, weight: e.weight
}))
</script>

<style lang="scss" scoped>
.search-bar { display: flex; align-items: center; gap: 12px; }
.relation-list { display: flex; flex-direction: column; gap: 12px; }
.relation-item {
  display: flex; align-items: center; gap: 16px; padding: 14px 16px;
  background: rgba(0, 0, 0, 0.4); border-radius: $radius-md; border: 1px solid rgba(0,0,0,0.2);
  transition: all 0.3s; &:hover { border-color: rgba(79,70,229,0.3); }
}
.entity-tag {
  &.source { --el-tag-bg-color: rgba(79,70,229,0.2); --el-tag-border-color: rgba(79,70,229,0.4); --el-tag-text-color: #00e5ff; }
  &.target { --el-tag-bg-color: rgba(168,85,247,0.2); --el-tag-border-color: rgba(168,85,247,0.4); --el-tag-text-color: #a855f7; }
}
.relation-arrow {
  display: flex; align-items: center; gap: 6px; flex: 1;
  .arrow-line { flex: 1; height: 2px; background: linear-gradient(90deg, #4f46e5, #a855f7); }
  .relation-label { font-size: 12px; color: $accent-cyan; white-space: nowrap; padding: 2px 8px; background: rgba(79,70,229,0.1); border-radius: 4px; }
  .arrow-head { width: 0; height: 0; border-left: 8px solid $accent-purple; border-top: 5px solid transparent; border-bottom: 5px solid transparent; }
}
.rel-weight { font-size: 12px; color: $text-muted; white-space: nowrap; }
</style>
