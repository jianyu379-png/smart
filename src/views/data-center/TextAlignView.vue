<template>
  <div class="page-container">
    <div class="page-header">
      <h2>文本对齐中心</h2>
      <p>多模态文本源的时间轴对齐与内容匹配校准</p>
    </div>
    <div class="align-toolbar chart-card">
      <el-select v-model="selectedCourse" placeholder="选择课程" style="width: 200px">
        <el-option label="数据结构与算法" value="c001" />
        <el-option label="高等数学（上）" value="c002" />
      </el-select>
      <el-select v-model="selectedVideo" placeholder="选择视频" style="width: 240px">
        <el-option label="第1讲：绪论与时间复杂度" value="v001" />
        <el-option label="第2讲：线性表" value="v002" />
      </el-select>
      <el-button type="primary">执行对齐</el-button>
      <el-tag type="success" effect="plain" style="margin-left: auto">对齐率: 94.2%</el-tag>
    </div>
    <div class="align-panels">
      <div class="chart-card panel">
        <div class="chart-title"><span class="dot"></span>字幕文本</div>
        <div class="text-block" v-for="item in subtitleLines" :key="item.time">
          <span class="time-badge">{{ item.time }}</span>
          <span class="text-content">{{ item.text }}</span>
        </div>
      </div>
      <div class="chart-card panel">
        <div class="chart-title"><span class="dot"></span>PPT 提取文本</div>
        <div class="text-block" v-for="item in pptLines" :key="item.page">
          <span class="page-badge">P{{ item.page }}</span>
          <span class="text-content">{{ item.text }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selectedCourse = ref('c001')
const selectedVideo = ref('v001')
const subtitleLines = [
  { time: '00:15', text: '今天我们来讲时间复杂度的基本概念' },
  { time: '03:20', text: '时间复杂度T(n)等于O(f(n))' },
  { time: '07:00', text: '大O记号是描述算法复杂度最重要的工具' },
  { time: '11:20', text: '空间复杂度的分析方法类似' },
  { time: '15:00', text: '常见的时间复杂度有O(1)、O(logn)、O(n)' },
  { time: '20:00', text: '时间和空间的权衡策略' },
]
const pptLines = [
  { page: 3, text: '第一章 绪论 - 时间复杂度分析' },
  { page: 5, text: '定义：T(n) = O(f(n))' },
  { page: 8, text: '大O记号（Big-O Notation）' },
  { page: 12, text: '空间复杂度 S(n)' },
  { page: 15, text: '常见时间复杂度比较表' },
  { page: 18, text: '时空权衡（Time-Space Trade-off）' },
]
</script>

<style lang="scss" scoped>
.align-toolbar { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
.align-panels { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.panel { max-height: 500px; overflow-y: auto; }
.text-block {
  display: flex; align-items: flex-start; gap: 10px; padding: 10px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.2);
}
.time-badge {
  background: rgba(79, 70, 229, 0.15); color: $accent-cyan; padding: 2px 8px;
  border-radius: 4px; font-size: 12px; flex-shrink: 0; font-family: monospace;
}
.page-badge {
  background: rgba(168, 85, 247, 0.15); color: $accent-purple; padding: 2px 8px;
  border-radius: 4px; font-size: 12px; flex-shrink: 0;
}
.text-content { font-size: 13px; color: $text-primary; line-height: 1.6; }
</style>
