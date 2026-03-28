<template>
  <div class="page-container">
    <div class="page-header">
      <h2>数据清洗结果</h2>
      <p>查看各数据源的清洗质量、去重统计与异常标记</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label">
        <div class="stat-val" :style="{ color: s.color }">{{ s.value }}</div>
        <div class="stat-label">{{ s.label }}</div>
      </div>
    </div>
    <div class="chart-card">
      <div class="chart-title"><span class="dot"></span>清洗记录</div>
      <el-table :data="records" stripe>
        <el-table-column prop="source" label="数据源" min-width="180" />
        <el-table-column prop="type" label="类型" width="100" />
        <el-table-column prop="totalRecords" label="原始记录" width="100" align="center" />
        <el-table-column prop="cleaned" label="清洗后" width="100" align="center" />
        <el-table-column prop="duplicates" label="去重" width="80" align="center" />
        <el-table-column label="质量分" width="100" align="center">
          <template #default="{ row }">
            <span :style="{ color: row.quality >= 90 ? '#00c48c' : row.quality >= 70 ? '#ffc107' : '#ff4757' }">{{ row.quality }}%</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.quality >= 90 ? 'success' : 'warning'" size="small">{{ row.quality >= 90 ? '优质' : '需审核' }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
const stats = [
  { label: '总数据源', value: 18, color: '#4f46e5' },
  { label: '清洗完成', value: 15, color: '#00c48c' },
  { label: '平均质量分', value: '92.4%', color: '#00e5ff' },
  { label: '异常标记', value: 7, color: '#ff8c00' },
]
const records = [
  { source: '数据结构-视频字幕', type: '字幕', totalRecords: 1250, cleaned: 1180, duplicates: 45, quality: 96 },
  { source: '数据结构-PPT文本', type: 'PPT', totalRecords: 420, cleaned: 398, duplicates: 12, quality: 94 },
  { source: '高等数学-讲稿', type: '讲稿', totalRecords: 860, cleaned: 832, duplicates: 18, quality: 91 },
  { source: '操作系统-OCR文本', type: 'OCR', totalRecords: 530, cleaned: 456, duplicates: 32, quality: 78 },
  { source: '计算机网络-字幕', type: '字幕', totalRecords: 680, cleaned: 612, duplicates: 28, quality: 85 },
]
</script>

<style lang="scss" scoped>
.stats-row { display: flex; gap: 16px; margin-bottom: 20px; }
.stat-card.mini {
  flex: 1; text-align: center; padding: 16px;
  .stat-val { font-size: 28px; font-weight: 700; }
  .stat-label { font-size: 12px; color: $text-muted; margin-top: 4px; }
}
</style>
