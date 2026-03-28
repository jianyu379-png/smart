<template>
  <div class="page-container">
    <div class="page-header">
      <h2>AI教学助手</h2>
      <p>AI驱动的教学辅助工具，自动生成教学建议、备课参考与课堂分析</p>
    </div>
    <div class="assistant-grid">
      <div class="chart-card tool-card" v-for="tool in tools" :key="tool.title" @click="tool.active = !tool.active">
        <div class="tool-icon" :style="{background: tool.color}"><el-icon :size="24"><component :is="tool.icon" /></el-icon></div>
        <div class="tool-info">
          <div class="tool-title">{{ tool.title }}</div>
          <div class="tool-desc">{{ tool.desc }}</div>
        </div>
        <el-tag :type="tool.active ? 'success' : 'info'" size="small">{{ tool.active ? '已启用' : '未启用' }}</el-tag>
      </div>
    </div>
    <div class="chart-card" style="margin-top: 20px">
      <div class="chart-title"><span class="dot"></span>最近生成记录</div>
      <el-table :data="recentTasks" stripe>
        <el-table-column prop="title" label="任务" min-width="200" />
        <el-table-column prop="type" label="类型" width="120"><template #default="{row}"><el-tag size="small" effect="plain">{{row.type}}</el-tag></template></el-table-column>
        <el-table-column prop="course" label="课程" width="160" />
        <el-table-column label="状态" width="100" align="center"><template #default="{row}"><el-tag :type="row.done?'success':'warning'" size="small">{{row.done?'已完成':'生成中'}}</el-tag></template></el-table-column>
        <el-table-column prop="time" label="时间" width="140" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
const tools = reactive([
  {title:'智能备课建议',desc:'根据知识图谱自动生成课程备课提纲与重点建议',icon:'Notebook',color:'#4f46e5',active:true},
  {title:'课堂互动生成',desc:'自动生成课堂讨论问题与小测验题目',icon:'ChatDotRound',color:'#a855f7',active:true},
  {title:'知识点关联推荐',desc:'推荐当前知识点的前置/后继关联知识',icon:'Connection',color:'#00c48c',active:false},
  {title:'学情预警',desc:'根据学生画像数据预判学习困难点',icon:'Warning',color:'#ff8c00',active:true},
  {title:'自动摘要生成',desc:'自动生成课程要点摘要与复习提纲',icon:'Document',color:'#00e5ff',active:false},
  {title:'教学风格分析',desc:'分析教师的教学风格特征与改进空间',icon:'DataAnalysis',color:'#ff4757',active:false},
])
const recentTasks = [
  {title:'数据结构第4讲备课建议',type:'备课建议',course:'数据结构与算法',done:true,time:'2026-03-28 09:00'},
  {title:'树与二叉树章节测验题',type:'互动生成',course:'数据结构与算法',done:true,time:'2026-03-27 15:30'},
  {title:'第3讲学情预警报告',type:'学情预警',course:'数据结构与算法',done:false,time:'2026-03-28 10:00'},
]
</script>

<style lang="scss" scoped>
.assistant-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.tool-card{display:flex;align-items:center;gap:14px;cursor:pointer;transition:all .3s;&:hover{transform:translateY(-2px);border-color:rgba(79,70,229,0.4)}}
.tool-icon{width:48px;height:48px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0}
.tool-title{font-size:14px;font-weight:600;color:$text-primary;margin-bottom:4px}
.tool-desc{font-size:12px;color:$text-muted;line-height:1.4}
</style>
