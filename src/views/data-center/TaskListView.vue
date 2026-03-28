<template>
  <div class="page-container">
    <div class="page-header">
      <h2>数据任务列表</h2>
      <p>查看和管理所有数据处理任务的执行状态与进度</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label">
        <div class="stat-val" :style="{ color: s.color }">{{ s.value }}</div>
        <div class="stat-label">{{ s.label }}</div>
      </div>
    </div>
    <div class="table-wrap chart-card">
      <el-table :data="tasks" stripe>
        <el-table-column prop="id" label="任务ID" width="100" />
        <el-table-column prop="name" label="任务名称" min-width="200" />
        <el-table-column prop="type" label="类型" width="120">
          <template #default="{ row }"><el-tag effect="plain" size="small">{{ row.type }}</el-tag></template>
        </el-table-column>
        <el-table-column label="状态" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="taskStatusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="进度" width="150">
          <template #default="{ row }">
            <el-progress :percentage="row.progress" :stroke-width="6" :color="row.progress === 100 ? '#00c48c' : '#4f46e5'" />
          </template>
        </el-table-column>
        <el-table-column prop="startTime" label="开始时间" width="150" />
        <el-table-column label="操作" width="140" align="center">
          <template #default="{ row }">
            <el-button link type="primary" size="small">详情</el-button>
            <el-button v-if="row.status === '运行中'" link type="warning" size="small">暂停</el-button>
            <el-button v-if="row.status === '失败'" link type="danger" size="small">重试</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
const stats = [
  { label: '总任务数', value: 48, color: '#4f46e5' },
  { label: '运行中', value: 12, color: '#00e5ff' },
  { label: '已完成', value: 28, color: '#00c48c' },
  { label: '失败', value: 3, color: '#ff4757' },
  { label: '排队中', value: 5, color: '#ff8c00' },
]
const tasks = [
  { id: 'T-001', name: '数据结构-视频转码', type: '视频处理', status: '已完成', progress: 100, startTime: '2025-09-02 08:30' },
  { id: 'T-002', name: '数据结构-PPT解析', type: '文档处理', status: '已完成', progress: 100, startTime: '2025-09-02 09:15' },
  { id: 'T-003', name: '数据结构-字幕对齐', type: '文本对齐', status: '已完成', progress: 100, startTime: '2025-09-02 10:00' },
  { id: 'T-004', name: '高等数学-视频转码', type: '视频处理', status: '运行中', progress: 72, startTime: '2025-09-03 14:20' },
  { id: 'T-005', name: '操作系统-知识抽取', type: '知识提取', status: '运行中', progress: 45, startTime: '2025-10-20 16:00' },
  { id: 'T-006', name: '计算机网络-OCR识别', type: '视觉识别', status: '失败', progress: 23, startTime: '2025-11-05 11:30' },
  { id: 'T-007', name: '线性代数-视频切片', type: '视频处理', status: '排队中', progress: 0, startTime: '-' },
]
const taskStatusType = (s: string) => {
  const m: Record<string, string> = { '已完成': 'success', '运行中': 'warning', '失败': 'danger', '排队中': 'info' }
  return (m[s] || 'info') as any
}
</script>

<style lang="scss" scoped>
.stats-row { display: flex; gap: 16px; margin-bottom: 20px; }
.stat-card.mini {
  flex: 1; text-align: center; padding: 16px;
  .stat-val { font-size: 28px; font-weight: 700; }
  .stat-label { font-size: 12px; color: $text-muted; margin-top: 4px; }
}
</style>
