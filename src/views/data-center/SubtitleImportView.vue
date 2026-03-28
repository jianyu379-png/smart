<template>
  <div class="page-container">
    <div class="page-header">
      <h2>字幕/讲稿导入</h2>
      <p>导入字幕文件或手动粘贴教师讲稿文本，用于多模态对齐分析</p>
    </div>
    <div class="import-grid">
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>文件导入</div>
        <el-upload drag action="#" :auto-upload="false" accept=".srt,.vtt,.txt,.ass">
          <el-icon :size="40" style="color: #00e5ff"><ChatLineSquare /></el-icon>
          <div style="color: #6b7280; margin-top: 8px">拖入字幕文件 (.srt / .vtt / .txt)</div>
        </el-upload>
      </div>
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>文本粘贴</div>
        <el-input v-model="pasteText" type="textarea" :rows="6" placeholder="在此粘贴教师讲稿或字幕文本..." />
        <el-button type="primary" style="margin-top: 12px">导入文本</el-button>
      </div>
    </div>
    <div class="chart-card" style="margin-top: 20px">
      <div class="chart-title"><span class="dot"></span>已导入记录</div>
      <el-table :data="records" stripe>
        <el-table-column prop="fileName" label="文件名" min-width="200" />
        <el-table-column prop="type" label="类型" width="100" align="center" />
        <el-table-column prop="course" label="关联课程" width="160" />
        <el-table-column prop="lines" label="行数" width="80" align="center" />
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.aligned ? 'success' : 'info'" size="small">{{ row.aligned ? '已对齐' : '待对齐' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="importTime" label="导入时间" width="120" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const pasteText = ref('')
const records = [
  { fileName: '第1讲-字幕.srt', type: 'SRT', course: '数据结构与算法', lines: 245, aligned: true, importTime: '2025-09-02' },
  { fileName: '第2讲-字幕.srt', type: 'SRT', course: '数据结构与算法', lines: 312, aligned: true, importTime: '2025-09-05' },
  { fileName: '第3讲-讲稿.txt', type: 'TXT', course: '数据结构与算法', lines: 180, aligned: true, importTime: '2025-09-09' },
  { fileName: '高数-第1讲.vtt', type: 'VTT', course: '高等数学（上）', lines: 280, aligned: false, importTime: '2025-09-03' },
  { fileName: '操作系统-讲稿.txt', type: 'TXT', course: '操作系统原理', lines: 156, aligned: false, importTime: '2025-10-22' },
]
</script>

<style lang="scss" scoped>
.import-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
:deep(.el-upload-dragger) {
  background: rgba(0, 0, 0, 0.4); border-color: $border-color; border-radius: $radius-md;
}
:deep(.el-textarea__inner) {
  background: rgba(0, 0, 0, 0.6) !important; color: $text-primary !important;
  border: 1px solid $border-color !important; border-radius: $radius-md;
}
</style>
