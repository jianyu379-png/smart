<template>
  <div class="page-container">
    <div class="page-header">
      <h2>系统日志</h2>
      <p>平台操作日志、错误日志与审计追踪</p>
    </div>
    <div class="toolbar">
      <div style="display:flex;gap:12px">
        <el-select v-model="logLevel" placeholder="日志级别" clearable style="width:120px">
          <el-option label="INFO" value="info" /><el-option label="WARN" value="warn" /><el-option label="ERROR" value="error" />
        </el-select>
        <el-date-picker v-model="dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" style="width:280px" />
        <el-input v-model="searchLog" placeholder="搜索日志..." prefix-icon="Search" clearable style="width:220px" />
      </div>
      <el-button><el-icon><Download /></el-icon>导出日志</el-button>
    </div>
    <div class="chart-card">
      <el-table :data="logs" stripe>
        <el-table-column prop="time" label="时间" width="180" />
        <el-table-column label="级别" width="80" align="center">
          <template #default="{row}"><el-tag :type="row.level==='ERROR'?'danger':row.level==='WARN'?'warning':'info'" size="small" effect="dark">{{row.level}}</el-tag></template>
        </el-table-column>
        <el-table-column prop="module" label="模块" width="140" />
        <el-table-column prop="message" label="日志内容" min-width="300" />
        <el-table-column prop="user" label="操作人" width="100" />
      </el-table>
      <div style="text-align:right;margin-top:16px"><el-pagination layout="total, prev, pager, next" :total="500" :page-size="10" /></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const logLevel=ref('');const dateRange=ref('');const searchLog=ref('')
const logs=[
  {time:'2026-03-28 10:30:15',level:'INFO',module:'数据接入',message:'课程"操作系统原理"数据接入任务启动',user:'admin'},
  {time:'2026-03-28 10:28:42',level:'WARN',module:'视觉识别',message:'OCR识别服务响应时间超过阈值(>5s)',user:'system'},
  {time:'2026-03-28 10:25:00',level:'INFO',module:'图谱生成',message:'知识图谱v2.3.1生成完毕，节点1240，边3860',user:'system'},
  {time:'2026-03-28 10:20:33',level:'ERROR',module:'视频处理',message:'视频转码失败: 不支持的编码格式 (H.265)',user:'system'},
  {time:'2026-03-28 10:15:21',level:'INFO',module:'用户管理',message:'用户 teacher002 登录成功',user:'teacher002'},
  {time:'2026-03-28 10:10:05',level:'INFO',module:'知识提取',message:'实体提取任务完成，新增实体62个',user:'system'},
  {time:'2026-03-28 10:05:18',level:'WARN',module:'知识融合',message:'发现12个实体冲突待人工审核',user:'system'},
]
</script>

<style lang="scss" scoped>
.toolbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
</style>
