<template>
  <div class="page-container">
    <div class="page-header">
      <h2>PPT/文档上传</h2>
      <p>上传课件PPT、教案文档等教学资料，自动解析提取内容</p>
    </div>
    <div class="upload-area chart-card">
      <el-upload drag multiple action="#" :auto-upload="false" accept=".ppt,.pptx,.pdf,.doc,.docx">
        <el-icon :size="48" style="color: #a855f7"><Document /></el-icon>
        <div class="el-upload__text" style="color: #6b7280">将文档拖到此处，或 <em style="color: #00e5ff">点击上传</em></div>
        <div class="el-upload__tip" style="color: #9ca3af">支持 PPT / PPTX / PDF / DOC / DOCX 格式</div>
      </el-upload>
    </div>
    <div class="chart-card" style="margin-top: 20px">
      <div class="chart-title"><span class="dot"></span>已上传文档</div>
      <el-table :data="docs" stripe>
        <el-table-column prop="name" label="文件名称" min-width="220" />
        <el-table-column prop="type" label="类型" width="100" align="center">
          <template #default="{ row }"><el-tag size="small" effect="plain">{{ row.type }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="pages" label="页数" width="80" align="center" />
        <el-table-column prop="course" label="关联课程" width="160" />
        <el-table-column label="状态" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="row.parsed ? 'success' : 'warning'" size="small">{{ row.parsed ? '已解析' : '解析中' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="uploadTime" label="上传时间" width="120" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
const docs = [
  { name: '数据结构-第1章.pptx', type: 'PPTX', pages: 42, course: '数据结构与算法', parsed: true, uploadTime: '2025-09-02' },
  { name: '数据结构-第2章.pptx', type: 'PPTX', pages: 56, course: '数据结构与算法', parsed: true, uploadTime: '2025-09-05' },
  { name: '数据结构-第3章.pptx', type: 'PPTX', pages: 38, course: '数据结构与算法', parsed: true, uploadTime: '2025-09-09' },
  { name: '高等数学讲义.pdf', type: 'PDF', pages: 120, course: '高等数学（上）', parsed: true, uploadTime: '2025-09-03' },
  { name: '操作系统-进程管理.pptx', type: 'PPTX', pages: 65, course: '操作系统原理', parsed: false, uploadTime: '2025-10-20' },
  { name: '计算机网络教案.docx', type: 'DOCX', pages: 30, course: '计算机网络', parsed: false, uploadTime: '2025-11-05' },
]
</script>

<style lang="scss" scoped>
.upload-area {
  :deep(.el-upload-dragger) {
    background: rgba(0, 0, 0, 0.4); border-color: $border-color; border-radius: $radius-md;
    &:hover { border-color: $accent-purple; }
  }
}
</style>
