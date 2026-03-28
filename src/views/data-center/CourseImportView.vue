<template>
  <div class="page-container">
    <div class="page-header">
      <h2>课程数据接入</h2>
      <p>管理已接入课程的数据源，支持批量导入与状态追踪</p>
    </div>
    <div class="toolbar">
      <div class="toolbar-left">
        <el-input v-model="search" placeholder="搜索课程名称..." prefix-icon="Search" clearable style="width: 260px" />
        <el-select v-model="statusFilter" placeholder="状态筛选" clearable style="width: 140px">
          <el-option label="已完成" value="completed" />
          <el-option label="处理中" value="processing" />
          <el-option label="待处理" value="pending" />
        </el-select>
      </div>
      <el-button type="primary"><el-icon><Plus /></el-icon>接入新课程</el-button>
    </div>
    <div class="table-wrap">
      <el-table :data="filteredCourses" stripe>
        <el-table-column prop="name" label="课程名称" min-width="180" />
        <el-table-column prop="subject" label="学科" width="120" />
        <el-table-column prop="teacher" label="授课教师" width="120" />
        <el-table-column prop="videoCount" label="视频数" width="90" align="center" />
        <el-table-column label="总时长" width="100" align="center">
          <template #default="{ row }">{{ Math.round(row.totalDuration / 60) }}h</template>
        </el-table-column>
        <el-table-column label="状态" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" size="small">{{ statusLabel(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="接入时间" width="120" />
        <el-table-column label="操作" width="160" align="center">
          <template #default>
            <el-button link type="primary" size="small">详情</el-button>
            <el-button link type="primary" size="small">重新处理</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { mockCourses } from '@/mock/courses'

const search = ref('')
const statusFilter = ref('')
const filteredCourses = computed(() => mockCourses.filter(c =>
  (!search.value || c.name.includes(search.value)) &&
  (!statusFilter.value || c.status === statusFilter.value)
))
const statusType = (s: string) => s === 'completed' ? 'success' : s === 'processing' ? 'warning' : 'info'
const statusLabel = (s: string) => s === 'completed' ? '已完成' : s === 'processing' ? '处理中' : '待处理'
</script>

<style lang="scss" scoped>
.toolbar {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 16px;
  .toolbar-left { display: flex; gap: 12px; }
}
.table-wrap {
  background: $gradient-card; border: 1px solid $border-color;
  border-radius: $radius-md; padding: 16px;
}
</style>
