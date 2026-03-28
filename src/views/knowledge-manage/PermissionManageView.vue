<template>
  <div class="page-container">
    <div class="page-header">
      <h2>权限管理</h2>
      <p>管理知识图谱的访问权限与角色授权策略</p>
    </div>
    <div class="chart-card">
      <div class="chart-title"><span class="dot"></span>角色权限矩阵</div>
      <el-table :data="permissions" stripe border>
        <el-table-column prop="module" label="功能模块" width="160" fixed />
        <el-table-column v-for="role in roles" :key="role" :label="role" width="120" align="center">
          <template #default="{ row }">
            <el-checkbox v-model="row[role]" />
          </template>
        </el-table-column>
      </el-table>
      <div style="margin-top: 16px; text-align: right">
        <el-button type="primary">保存配置</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
const roles = ['超级管理员', '教师', '助教', '学生', '访客']
const permissions = reactive([
  { module: '数据上传', '超级管理员': true, '教师': true, '助教': true, '学生': false, '访客': false },
  { module: '知识提取', '超级管理员': true, '教师': true, '助教': false, '学生': false, '访客': false },
  { module: '图谱编辑', '超级管理员': true, '教师': true, '助教': true, '学生': false, '访客': false },
  { module: '图谱浏览', '超级管理员': true, '教师': true, '助教': true, '学生': true, '访客': true },
  { module: '学生画像', '超级管理员': true, '教师': true, '助教': true, '学生': false, '访客': false },
  { module: '系统配置', '超级管理员': true, '教师': false, '助教': false, '学生': false, '访客': false },
  { module: '用户管理', '超级管理员': true, '教师': false, '助教': false, '学生': false, '访客': false },
  { module: '模型配置', '超级管理员': true, '教师': true, '助教': false, '学生': false, '访客': false },
])
</script>

<style lang="scss" scoped>
:deep(.el-checkbox__inner) { background: rgba(0,0,0,0.6); border-color: $border-color; }
</style>
