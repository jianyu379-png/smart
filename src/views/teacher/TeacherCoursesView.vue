<template>
  <div class="page-container">
    <div class="page-header">
      <h2>我的课程</h2>
      <p>管理您负责的所有课程及其教学资源</p>
    </div>
    <div class="course-grid">
      <div class="course-card chart-card" v-for="c in courses" :key="c.id">
        <div class="course-cover" :style="{background: c.gradient}">
          <div class="course-subject">{{ c.subject }}</div>
        </div>
        <div class="course-body">
          <div class="course-name">{{ c.name }}</div>
          <div class="course-meta">
            <span><el-icon><VideoCamera /></el-icon> {{ c.videoCount }} 个视频</span>
            <span><el-icon><Clock /></el-icon> {{ Math.round(c.totalDuration/60) }}小时</span>
          </div>
          <div class="course-status">
            <el-tag :type="c.status==='completed'?'success':c.status==='processing'?'warning':'info'" size="small">
              {{ {completed:'已完成',processing:'处理中',pending:'待处理'}[c.status] }}
            </el-tag>
            <el-progress :percentage="c.status==='completed'?100:c.status==='processing'?65:0" :stroke-width="4" style="width: 80px" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { mockCourses } from '@/mock/courses'
const gradients = ['linear-gradient(135deg,#4f46e5,#00e5ff)','linear-gradient(135deg,#a855f7,#4f46e5)','linear-gradient(135deg,#ff8c00,#ffc107)','linear-gradient(135deg,#00c48c,#00e5ff)','linear-gradient(135deg,#ff4757,#ff8c00)']
const courses = mockCourses.map((c,i) => ({...c, gradient: gradients[i%gradients.length]}))
</script>

<style lang="scss" scoped>
.course-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px}
.course-card{padding:0;overflow:hidden;cursor:pointer;transition:all .3s;&:hover{transform:translateY(-4px);box-shadow:0 8px 30px rgba(0,0,0,0.4)}}
.course-cover{height:120px;display:flex;align-items:flex-end;padding:14px;position:relative}
.course-subject{font-size:12px;color:rgba(255,255,255,0.8);background:rgba(0,0,0,0.2);padding:2px 10px;border-radius:4px}
.course-body{padding:16px}
.course-name{font-size:16px;font-weight:600;color:$text-primary;margin-bottom:10px}
.course-meta{display:flex;gap:16px;font-size:12px;color:$text-muted;margin-bottom:10px;span{display:flex;align-items:center;gap:4px}}
.course-status{display:flex;align-items:center;justify-content:space-between}
</style>
