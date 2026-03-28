<template>
  <div class="page-container">
    <div class="page-header">
      <h2>教学报告</h2>
      <p>自动生成的教学质量分析报告，支持导出与分享</p>
    </div>
    <div class="report-header chart-card">
      <div class="report-info">
        <h3>数据结构与算法 - 教学分析报告</h3>
        <p>报告周期：2026年春季学期 | 生成时间：2026-03-28</p>
      </div>
      <div><el-button type="primary"><el-icon><Download /></el-icon>导出PDF</el-button></div>
    </div>
    <div class="report-grid">
      <div class="chart-card"><div class="chart-title"><span class="dot"></span>教学概览</div>
        <div class="overview-items">
          <div class="ov-item" v-for="o in overview" :key="o.label"><div class="ov-val" :style="{color:o.color}">{{o.value}}</div><div class="ov-label">{{o.label}}</div></div>
        </div>
      </div>
      <div class="chart-card"><div class="chart-title"><span class="dot"></span>教学效果趋势</div>
        <div class="trend-list">
          <div class="trend-item" v-for="t in trends" :key="t.label">
            <span class="trend-label">{{t.label}}</span>
            <el-progress :percentage="t.value" :stroke-width="8" :color="t.color" />
            <span class="trend-change" :style="{color:t.up?'#00c48c':'#ff4757'}">{{t.up?'↑':'↓'}}{{t.change}}%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const overview = [
  {label:'累计授课',value:'32课时',color:'#4f46e5'},{label:'班级人数',value:'42人',color:'#00e5ff'},
  {label:'平均出勤',value:'94%',color:'#00c48c'},{label:'综合评分',value:'A-',color:'#a855f7'},
]
const trends = [
  {label:'知识覆盖度',value:88,color:'#00c48c',up:true,change:5},
  {label:'学生满意度',value:82,color:'#4f46e5',up:true,change:3},
  {label:'作业完成率',value:76,color:'#ff8c00',up:false,change:2},
  {label:'互动参与度',value:71,color:'#a855f7',up:true,change:8},
]
</script>

<style lang="scss" scoped>
.report-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;h3{font-size:18px;color:$text-primary}p{font-size:13px;color:$text-muted;margin-top:4px}}
.report-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.overview-items{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.ov-item{text-align:center;padding:16px;background:rgba(0,0,0,0.4);border-radius:$radius-md}
.ov-val{font-size:28px;font-weight:700}
.ov-label{font-size:12px;color:$text-muted;margin-top:4px}
.trend-item{padding:12px 0;border-bottom:1px solid rgba(0,0,0,0.2);display:flex;align-items:center;gap:12px}
.trend-label{width:90px;font-size:13px;color:$text-secondary;flex-shrink:0}
.trend-change{font-size:13px;font-weight:600;width:50px;text-align:right}
</style>
