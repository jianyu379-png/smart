<template>
  <div class="page-container">
    <div class="page-header">
      <h2>用户与角色</h2>
      <p>管理平台用户账号、角色分配与权限配置</p>
    </div>
    <div class="toolbar">
      <div style="display:flex;gap:12px">
        <el-input v-model="search" placeholder="搜索用户..." prefix-icon="Search" clearable style="width:220px" />
        <el-select v-model="roleFilter" placeholder="角色" clearable style="width:120px">
          <el-option label="管理员" value="admin" /><el-option label="教师" value="teacher" /><el-option label="学生" value="student" />
        </el-select>
      </div>
      <el-button type="primary"><el-icon><Plus /></el-icon>添加用户</el-button>
    </div>
    <div class="chart-card">
      <el-table :data="users" stripe>
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="username" label="账号" width="140" />
        <el-table-column label="角色" width="100" align="center">
          <template #default="{row}"><el-tag :type="row.role==='admin'?'danger':row.role==='teacher'?'':row.role==='student'?'success':'info'" size="small">{{row.roleLabel}}</el-tag></template>
        </el-table-column>
        <el-table-column prop="department" label="所属单位" min-width="160" />
        <el-table-column label="状态" width="80" align="center">
          <template #default="{row}"><el-tag :type="row.active?'success':'danger'" size="small" effect="plain">{{row.active?'启用':'禁用'}}</el-tag></template>
        </el-table-column>
        <el-table-column prop="lastLogin" label="最后登录" width="140" />
        <el-table-column label="操作" width="160" align="center">
          <template #default><el-button link type="primary" size="small">编辑</el-button><el-button link type="warning" size="small">重置密码</el-button><el-button link type="danger" size="small">禁用</el-button></template>
        </el-table-column>
      </el-table>
      <div style="text-align:right;margin-top:16px"><el-pagination layout="total, prev, pager, next" :total="50" :page-size="10" /></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const search=ref('');const roleFilter=ref('')
const users=[
  {name:'张明',username:'admin001',role:'admin',roleLabel:'管理员',department:'计算机学院',active:true,lastLogin:'2026-03-28 09:30'},
  {name:'李华',username:'teacher001',role:'teacher',roleLabel:'教师',department:'数学学院',active:true,lastLogin:'2026-03-28 08:15'},
  {name:'王强',username:'teacher002',role:'teacher',roleLabel:'教师',department:'计算机学院',active:true,lastLogin:'2026-03-27 16:00'},
  {name:'李小明',username:'student001',role:'student',roleLabel:'学生',department:'计算机2024级1班',active:true,lastLogin:'2026-03-28 10:00'},
  {name:'王芳芳',username:'student002',role:'student',roleLabel:'学生',department:'计算机2024级1班',active:true,lastLogin:'2026-03-28 09:45'},
  {name:'张伟',username:'student003',role:'student',roleLabel:'学生',department:'计算机2024级2班',active:false,lastLogin:'2026-03-15 12:00'},
]
</script>

<style lang="scss" scoped>
.toolbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
</style>
