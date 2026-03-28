<template>
  <div class="page-container">
    <div class="page-header">
      <h2>我的重点难点</h2>
      <p>系统根据学习数据自动识别的个人重点与难点知识</p>
    </div>
    <div class="section chart-card">
      <div class="chart-title"><span class="dot" style="background:#ff4757"></span>薄弱知识点</div>
      <div class="point-grid">
        <div class="point-card weak" v-for="p in weakPoints" :key="p.name">
          <div class="point-name">{{ p.name }}</div>
          <div class="point-mastery">掌握度 <strong>{{ p.mastery }}%</strong></div>
          <el-progress :percentage="p.mastery" :stroke-width="6" color="#ff4757" />
          <el-button size="small" type="primary" style="margin-top: 10px; width: 100%">去学习</el-button>
        </div>
      </div>
    </div>
    <div class="section chart-card">
      <div class="chart-title"><span class="dot" style="background:#00c48c"></span>已掌握知识点</div>
      <div class="point-grid">
        <div class="point-card strong" v-for="p in strongPoints" :key="p.name">
          <div class="point-name">{{ p.name }}</div>
          <div class="point-mastery">掌握度 <strong>{{ p.mastery }}%</strong></div>
          <el-progress :percentage="p.mastery" :stroke-width="6" color="#00c48c" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const weakPoints = [
  {name:'递归',mastery:45},{name:'平衡二叉树',mastery:40},{name:'深度优先搜索',mastery:48},{name:'广度优先搜索',mastery:50},
]
const strongPoints = [
  {name:'时间复杂度',mastery:92},{name:'线性表',mastery:88},{name:'栈与队列',mastery:85},{name:'大O记号',mastery:90},
]
</script>

<style lang="scss" scoped>
.section{margin-bottom:20px}
.point-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px;margin-top:12px}
.point-card{padding:16px;background:rgba(0,0,0,0.4);border:1px solid rgba(0,0,0,0.25);border-radius:$radius-md;transition:all .3s;
  &:hover{transform:translateY(-2px);border-color:rgba(79,70,229,0.3)}
  &.weak{border-left:3px solid #ff4757}
  &.strong{border-left:3px solid #00c48c}
}
.point-name{font-size:15px;font-weight:600;color:$text-primary;margin-bottom:8px}
.point-mastery{font-size:12px;color:$text-muted;margin-bottom:6px;strong{color:$text-primary}}
</style>
