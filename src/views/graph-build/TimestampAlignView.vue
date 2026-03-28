<template>
  <div class="page-container">
    <div class="page-header">
      <h2>时间戳对齐</h2>
      <p>将视频、字幕、PPT等多模态内容在时间维度上进行精准对齐</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label">
        <div class="stat-val" :style="{ color: s.color }">{{ s.value }}</div>
        <div class="stat-label">{{ s.label }}</div>
      </div>
    </div>
    <div class="chart-card">
      <div class="chart-title"><span class="dot"></span>对齐任务列表</div>
      <el-table :data="tasks" stripe>
        <el-table-column prop="video" label="视频" min-width="200" />
        <el-table-column label="字幕对齐" width="120" align="center">
          <template #default="{ row }"><el-tag :type="row.subtitleAligned ? 'success' : 'warning'" size="small">{{ row.subtitleAligned ? '已对齐' : '处理中' }}</el-tag></template>
        </el-table-column>
        <el-table-column label="PPT对齐" width="120" align="center">
          <template #default="{ row }"><el-tag :type="row.pptAligned ? 'success' : 'info'" size="small">{{ row.pptAligned ? '已对齐' : '待处理' }}</el-tag></template>
        </el-table-column>
        <el-table-column label="对齐精度" width="120" align="center">
          <template #default="{ row }"><span :style="{ color: row.accuracy > 90 ? '#00c48c' : '#ff8c00' }">{{ row.accuracy }}%</span></template>
        </el-table-column>
        <el-table-column label="操作" width="140" align="center">
          <template #default>
            <el-button link type="primary" size="small">查看</el-button>
            <el-button link type="warning" size="small">手动校准</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
const stats = [
  { label: '总对齐任务', value: 32, color: '#4f46e5' },
  { label: '已完成', value: 24, color: '#00c48c' },
  { label: '平均精度', value: '93.5%', color: '#00e5ff' },
  { label: '异常段', value: 5, color: '#ff8c00' },
]
const tasks = [
  { video: '第1讲：绪论与时间复杂度', subtitleAligned: true, pptAligned: true, accuracy: 96 },
  { video: '第2讲：线性表', subtitleAligned: true, pptAligned: true, accuracy: 94 },
  { video: '第3讲：栈与队列', subtitleAligned: true, pptAligned: true, accuracy: 92 },
  { video: '第4讲：树与二叉树', subtitleAligned: true, pptAligned: false, accuracy: 88 },
  { video: '第5讲：图的基本概念', subtitleAligned: false, pptAligned: false, accuracy: 72 },
]
</script>

<style lang="scss" scoped>
.stats-row { display: flex; gap: 16px; margin-bottom: 20px; }
.stat-card.mini { flex: 1; text-align: center; padding: 16px;
  .stat-val { font-size: 28px; font-weight: 700; }
  .stat-label { font-size: 12px; color: $text-muted; margin-top: 4px; }
}
</style>
