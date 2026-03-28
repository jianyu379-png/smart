<template>
  <div class="page-container">
    <div class="page-header">
      <h2>视频上传</h2>
      <p>上传课程视频资源，支持批量上传与自动转码处理</p>
    </div>
    <div class="upload-area chart-card">
      <el-upload drag multiple action="#" :auto-upload="false" accept="video/*">
        <el-icon :size="48" style="color: #4f46e5"><UploadFilled /></el-icon>
        <div class="el-upload__text" style="color: #6b7280">将视频文件拖到此处，或 <em style="color: #00e5ff">点击上传</em></div>
        <div class="el-upload__tip" style="color: #9ca3af">支持 MP4 / AVI / MOV 格式，单文件最大 2GB</div>
      </el-upload>
    </div>
    <div class="chart-card" style="margin-top: 20px">
      <div class="chart-title"><span class="dot"></span>已上传视频</div>
      <el-table :data="videos" stripe>
        <el-table-column prop="title" label="视频标题" min-width="220" />
        <el-table-column label="时长" width="90" align="center">
          <template #default="{ row }">{{ row.duration }}min</template>
        </el-table-column>
        <el-table-column label="状态" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 'completed' ? 'success' : row.status === 'processing' ? 'warning' : row.status === 'failed' ? 'danger' : 'info'" size="small">
              {{ { uploaded: '已上传', processing: '转码中', completed: '已完成', failed: '失败' }[row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="进度" width="160">
          <template #default="{ row }">
            <el-progress :percentage="row.progress" :stroke-width="6" :color="row.progress === 100 ? '#00c48c' : '#4f46e5'" />
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="上传时间" width="120" />
        <el-table-column label="操作" width="120" align="center">
          <template #default>
            <el-button link type="primary" size="small">查看</el-button>
            <el-button link type="danger" size="small">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { mockVideos } from '@/mock/courses'
const videos = mockVideos
</script>

<style lang="scss" scoped>
.upload-area {
  :deep(.el-upload-dragger) {
    background: rgba(0, 0, 0, 0.4);
    border-color: $border-color;
    border-radius: $radius-md;
    &:hover { border-color: $primary-color; }
  }
}
</style>
