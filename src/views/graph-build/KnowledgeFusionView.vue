<template>
  <div class="page-container">
    <div class="page-header">
      <h2>知识融合</h2>
      <p>跨模态知识实体的消歧、合并与冲突解决</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label">
        <div class="stat-val" :style="{ color: s.color }">{{ s.value }}</div>
        <div class="stat-label">{{ s.label }}</div>
      </div>
    </div>
    <div class="fusion-grid">
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>融合规则配置</div>
        <div class="rule-list">
          <div class="rule-item" v-for="r in rules" :key="r.name">
            <div class="rule-info">
              <div class="rule-name">{{ r.name }}</div>
              <div class="rule-desc">{{ r.desc }}</div>
            </div>
            <el-switch v-model="r.enabled" />
          </div>
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>冲突待处理</div>
        <div class="conflict-list">
          <div class="conflict-item" v-for="c in conflicts" :key="c.id">
            <div class="conflict-pair">
              <el-tag size="small" effect="plain">{{ c.entityA }}</el-tag>
              <span class="vs">≈</span>
              <el-tag size="small" effect="plain">{{ c.entityB }}</el-tag>
            </div>
            <div class="conflict-meta">来源: {{ c.source }} | 相似度: {{ c.similarity }}%</div>
            <div class="conflict-actions">
              <el-button size="small" type="primary">合并</el-button>
              <el-button size="small">保留两者</el-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
const stats = [
  { label: '待融合实体', value: 156, color: '#ff8c00' },
  { label: '已合并', value: 89, color: '#00c48c' },
  { label: '冲突项', value: 12, color: '#ff4757' },
  { label: '融合率', value: '82%', color: '#00e5ff' },
]
const rules = reactive([
  { name: '名称相似度匹配', desc: '编辑距离 < 2 的实体自动标记为候选合并', enabled: true },
  { name: '跨模态实体对齐', desc: '视频/PPT/字幕中指向同一概念的实体自动关联', enabled: true },
  { name: '同义词扩展', desc: '使用预置同义词库进行实体归一化', enabled: true },
  { name: '上下文消歧', desc: '利用上下文语境区分同名不同义实体', enabled: false },
])
const conflicts = [
  { id: 1, entityA: '时间复杂度', entityB: '算法时间复杂性', source: '视频 vs PPT', similarity: 92 },
  { id: 2, entityA: 'DFS', entityB: '深度优先搜索', source: '字幕 vs PPT', similarity: 98 },
  { id: 3, entityA: '链表', entityB: '链式存储', source: '字幕 vs 视频', similarity: 78 },
]
</script>

<style lang="scss" scoped>
.stats-row { display: flex; gap: 16px; margin-bottom: 20px; }
.stat-card.mini { flex: 1; text-align: center; padding: 16px;
  .stat-val { font-size: 28px; font-weight: 700; }
  .stat-label { font-size: 12px; color: $text-muted; margin-top: 4px; }
}
.fusion-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.rule-item {
  display: flex; justify-content: space-between; align-items: center; padding: 14px 0;
  border-bottom: 1px solid rgba(0,0,0,0.2); &:last-child { border: none; }
  .rule-name { font-size: 14px; color: $text-primary; }
  .rule-desc { font-size: 12px; color: $text-muted; margin-top: 4px; }
}
.conflict-item {
  padding: 14px 0; border-bottom: 1px solid rgba(0,0,0,0.2); &:last-child { border: none; }
  .conflict-pair { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
  .vs { color: $accent-orange; font-weight: 700; }
  .conflict-meta { font-size: 12px; color: $text-muted; margin-bottom: 8px; }
}
</style>
