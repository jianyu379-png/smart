<template>
  <div class="page-container">
    <div class="page-header">
      <h2>知识盲点分析</h2>
      <p>基于学生画像数据分析班级整体与个体的知识薄弱环节</p>
    </div>
    <div class="chart-card">
      <div class="chart-title"><span class="dot"></span>班级知识盲点排行</div>
      <div class="blind-list">
        <div class="blind-item" v-for="(b,idx) in blindSpots" :key="b.name">
          <div class="blind-rank" :class="'r'+idx">{{ idx+1 }}</div>
          <div class="blind-info">
            <div class="blind-name">{{ b.name }}</div>
            <div class="blind-meta">{{ b.affectedCount }}/{{ b.totalStudents }} 学生掌握困难</div>
          </div>
          <div class="blind-bar-wrap">
            <div class="blind-bar" :style="{width: (100-b.mastery)+'%', background: b.mastery<50?'linear-gradient(90deg,#ff4757,#ff8c00)':b.mastery<70?'linear-gradient(90deg,#ff8c00,#ffc107)':'linear-gradient(90deg,#ffc107,#00c48c)'}"></div>
          </div>
          <span class="blind-pct">{{ b.mastery }}%</span>
        </div>
      </div>
    </div>
    <div class="chart-card" style="margin-top: 20px">
      <div class="chart-title"><span class="dot"></span>改进建议</div>
      <div class="advice-list">
        <div class="advice-item" v-for="a in advices" :key="a"><el-icon style="color:#00e5ff;flex-shrink:0"><InfoFilled /></el-icon><span>{{ a }}</span></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const blindSpots = [
  {name:'递归',mastery:42,affectedCount:7,totalStudents:10},
  {name:'平衡二叉树',mastery:48,affectedCount:6,totalStudents:10},
  {name:'深度优先搜索',mastery:55,affectedCount:5,totalStudents:10},
  {name:'归并排序',mastery:58,affectedCount:5,totalStudents:10},
  {name:'广度优先搜索',mastery:62,affectedCount:4,totalStudents:10},
  {name:'哈希表',mastery:68,affectedCount:3,totalStudents:10},
]
const advices = [
  '递归概念的教学建议增加可视化动画演示，帮助学生理解调用栈',
  '平衡二叉树建议拆分为两次课时，增加旋转操作的练习量',
  '图的遍历算法建议结合实际应用场景（如社交网络分析）进行讲解',
]
</script>

<style lang="scss" scoped>
.blind-item{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid rgba(0,0,0,0.2)}
.blind-rank{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;background:rgba(0,0,0,0.3);color:$text-muted;flex-shrink:0;&.r0{background:linear-gradient(135deg,#ff4757,#ff8c00);color:#fff}&.r1{background:linear-gradient(135deg,#ff8c00,#ffc107);color:#fff}&.r2{background:linear-gradient(135deg,#ffc107,#00c48c);color:#fff}}
.blind-info{flex:1;min-width:0}
.blind-name{font-size:14px;color:$text-primary}
.blind-meta{font-size:12px;color:$text-muted;margin-top:2px}
.blind-bar-wrap{width:120px;height:6px;background:rgba(0,0,0,0.3);border-radius:3px;overflow:hidden}
.blind-bar{height:100%;border-radius:3px}
.blind-pct{font-size:13px;color:$text-primary;width:40px;text-align:right}
.advice-item{display:flex;align-items:flex-start;gap:8px;padding:10px 0;font-size:13px;color:$text-secondary;border-bottom:1px solid rgba(0,0,0,0.15)}
</style>
