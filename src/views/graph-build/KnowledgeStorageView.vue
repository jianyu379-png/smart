<template>
  <div class="page-container">
    <div class="page-header">
      <h2>知识存储</h2>
      <p>知识图谱的底层存储引擎状态、容量监控与索引管理</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label">
        <div class="stat-val" :style="{ color: s.color }">{{ s.value }}</div>
        <div class="stat-label">{{ s.label }}</div>
      </div>
    </div>
    <div class="storage-grid">
      <div class="chart-card" v-for="db in databases" :key="db.name">
        <div class="chart-title"><span class="dot" :style="{ background: db.color }"></span>{{ db.name }}</div>
        <div class="db-info">
          <div class="db-row"><span>类型</span><span>{{ db.type }}</span></div>
          <div class="db-row"><span>版本</span><span>{{ db.version }}</span></div>
          <div class="db-row"><span>状态</span><el-tag :type="db.status === '运行中' ? 'success' : 'warning'" size="small">{{ db.status }}</el-tag></div>
          <div class="db-row"><span>已用空间</span><span>{{ db.used }}</span></div>
          <div class="db-row"><span>总容量</span><span>{{ db.total }}</span></div>
        </div>
        <el-progress :percentage="db.usedPercent" :stroke-width="8" :color="db.color" style="margin-top: 12px" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const stats = [
  { label: '知识节点', value: '1,240', color: '#4f46e5' },
  { label: '关系边', value: '3,860', color: '#00e5ff' },
  { label: '总存储', value: '2.4GB', color: '#a855f7' },
  { label: '索引数', value: 18, color: '#00c48c' },
]
const databases = [
  { name: '图数据库 (Neo4j)', type: 'Graph DB', version: '5.12', status: '运行中', used: '1.2GB', total: '10GB', usedPercent: 12, color: '#4f46e5' },
  { name: '向量数据库 (Milvus)', type: 'Vector DB', version: '2.3', status: '运行中', used: '0.8GB', total: '8GB', usedPercent: 10, color: '#00e5ff' },
  { name: '文档数据库 (MongoDB)', type: 'Document DB', version: '7.0', status: '运行中', used: '0.4GB', total: '5GB', usedPercent: 8, color: '#a855f7' },
]
</script>

<style lang="scss" scoped>
.stats-row { display: flex; gap: 16px; margin-bottom: 20px; }
.stat-card.mini { flex: 1; text-align: center; padding: 16px;
  .stat-val { font-size: 28px; font-weight: 700; }
  .stat-label { font-size: 12px; color: $text-muted; margin-top: 4px; }
}
.storage-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.db-info { margin-top: 12px; }
.db-row {
  display: flex; justify-content: space-between; padding: 8px 0; font-size: 13px;
  border-bottom: 1px solid rgba(0,0,0,0.15);
  span:first-child { color: $text-muted; }
  span:last-child { color: $text-primary; }
}
</style>
