<template>
  <div class="page-container">
    <div class="page-header">
      <h2>多模态图谱生成</h2>
      <p>融合多源知识生成统一的多模态知识图谱</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label">
        <div class="stat-val" :style="{ color: s.color }">{{ s.value }}</div>
        <div class="stat-label">{{ s.label }}</div>
      </div>
    </div>
    <div class="gen-grid">
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>生成配置</div>
        <el-form label-width="100px" label-position="left" class="config-form">
          <el-form-item label="融合策略">
            <el-select v-model="config.strategy" style="width: 100%">
              <el-option label="全量融合" value="full" /><el-option label="增量更新" value="incremental" />
            </el-select>
          </el-form-item>
          <el-form-item label="最小置信度">
            <el-slider v-model="config.minConfidence" :max="100" show-input />
          </el-form-item>
          <el-form-item label="关系阈值">
            <el-slider v-model="config.relationThreshold" :max="100" show-input />
          </el-form-item>
          <el-form-item label="包含维度">
            <el-checkbox-group v-model="config.dimensions">
              <el-checkbox label="视觉线索" /><el-checkbox label="情感标注" /><el-checkbox label="时间对齐" />
            </el-checkbox-group>
          </el-form-item>
          <el-button type="primary" style="width: 100%">开始生成</el-button>
        </el-form>
      </div>
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>生成任务历史</div>
        <el-table :data="history" stripe>
          <el-table-column prop="version" label="版本" width="100" />
          <el-table-column prop="course" label="课程" min-width="160" />
          <el-table-column prop="nodes" label="节点数" width="80" align="center" />
          <el-table-column prop="edges" label="边数" width="80" align="center" />
          <el-table-column label="状态" width="100" align="center">
            <template #default="{ row }">
              <el-tag :type="row.status === '已发布' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="time" label="生成时间" width="140" />
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
const stats = [
  { label: '已生成图谱', value: 89, color: '#4f46e5' },
  { label: '总节点', value: '12.4K', color: '#00e5ff' },
  { label: '总关系', value: '38.6K', color: '#a855f7' },
  { label: '最新版本', value: 'v2.3', color: '#00c48c' },
]
const config = reactive({ strategy: 'full', minConfidence: 75, relationThreshold: 60, dimensions: ['视觉线索', '情感标注', '时间对齐'] })
const history = [
  { version: 'v2.3.1', course: '数据结构与算法', nodes: 1240, edges: 3860, status: '已发布', time: '2026-03-27 14:00' },
  { version: 'v2.3.0', course: '数据结构与算法', nodes: 1180, edges: 3620, status: '已归档', time: '2026-03-20 10:00' },
  { version: 'v1.2.0', course: '高等数学（上）', nodes: 980, edges: 2840, status: '已发布', time: '2026-03-15 16:00' },
  { version: 'v1.0.0', course: '操作系统原理', nodes: 620, edges: 1560, status: '生成中', time: '2026-03-28 08:30' },
]
</script>

<style lang="scss" scoped>
.stats-row { display: flex; gap: 16px; margin-bottom: 20px; }
.stat-card.mini { flex: 1; text-align: center; padding: 16px;
  .stat-val { font-size: 28px; font-weight: 700; }
  .stat-label { font-size: 12px; color: $text-muted; margin-top: 4px; }
}
.gen-grid { display: grid; grid-template-columns: 380px 1fr; gap: 20px; }
.config-form {
  :deep(.el-form-item__label) { color: $text-secondary !important; }
  :deep(.el-checkbox__label) { color: $text-secondary; }
}
</style>
