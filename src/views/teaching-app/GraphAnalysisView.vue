<template>
  <div class="page-container">
    <div class="page-header">
      <h2>智能图分析</h2>
      <p>基于知识图谱结构的智能分析，发现知识间的隐含关系与教学规律</p>
    </div>
    <div class="stats-row">
      <div class="stat-card mini" v-for="s in stats" :key="s.label"><div class="stat-val" :style="{color:s.color}">{{s.value}}</div><div class="stat-label">{{s.label}}</div></div>
    </div>
    <div class="analysis-grid">
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>知识密度分析</div>
        <div class="density-list">
          <div class="density-item" v-for="d in densityData" :key="d.category">
            <span class="d-name">{{ d.category }}</span>
            <div class="d-bar-wrap"><div class="d-bar" :style="{width: d.density+'%', background: d.color}"></div></div>
            <span class="d-val">{{ d.density }}%</span>
          </div>
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>核心知识点排行</div>
        <div class="rank-list">
          <div class="rank-item" v-for="(item, idx) in topNodes" :key="item.name">
            <span class="rank-num" :class="'r'+idx">{{ idx+1 }}</span>
            <span class="rank-name">{{ item.name }}</span>
            <el-progress :percentage="item.importance" :stroke-width="6" :color="item.importance > 90 ? '#00e5ff' : '#4f46e5'" style="width: 120px" />
          </div>
        </div>
      </div>
      <div class="chart-card" style="grid-column: 1/-1">
        <div class="chart-title"><span class="dot"></span>分析建议</div>
        <div class="suggestion-list">
          <div class="sug-item" v-for="s in suggestions" :key="s.text">
            <el-icon :size="16" style="color: #00e5ff; flex-shrink: 0"><InfoFilled /></el-icon>
            <span>{{ s.text }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { mockKnowledgeNodes } from '@/mock/knowledge'
const stats = [{label:'图谱节点',value:1240,color:'#4f46e5'},{label:'关系密度',value:'3.12',color:'#00e5ff'},{label:'核心节点',value:28,color:'#a855f7'},{label:'孤立节点',value:5,color:'#ff8c00'}]
const densityData = [
  {category:'算法基础',density:92,color:'#4f46e5'},{category:'线性结构',density:85,color:'#00e5ff'},
  {category:'树形结构',density:78,color:'#a855f7'},{category:'图结构',density:65,color:'#ff8c00'},
  {category:'排序算法',density:88,color:'#00c48c'},{category:'查找',density:60,color:'#ffc107'},
]
const topNodes = mockKnowledgeNodes.sort((a,b)=>b.importance-a.importance).slice(0,8)
const suggestions = [
  {text:'图结构章节知识密度较低，建议补充更多关系抽取规则'},
  {text:'查找章节存在5个孤立节点，建议人工审核关联关系'},
  {text:'"递归"节点的PageRank值最高，是整个图谱的核心枢纽'},
]
</script>

<style lang="scss" scoped>
.stats-row{display:flex;gap:16px;margin-bottom:20px}
.stat-card.mini{flex:1;text-align:center;padding:16px;.stat-val{font-size:28px;font-weight:700}.stat-label{font-size:12px;color:$text-muted;margin-top:4px}}
.analysis-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.density-item{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid rgba(0,0,0,0.2)}
.d-name{width:80px;font-size:13px;color:$text-secondary;flex-shrink:0}
.d-bar-wrap{flex:1;height:8px;background:rgba(0,0,0,0.06);border-radius:4px;overflow:hidden}
.d-bar{height:100%;border-radius:4px;transition:width 1s}
.d-val{width:40px;text-align:right;font-size:13px;color:$text-primary}
.rank-item{display:flex;align-items:center;gap:12px;padding:8px 0}
.rank-num{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;background:rgba(0,0,0,0.06);color:$text-muted;flex-shrink:0;&.r0{background:linear-gradient(135deg,#ff8c00,#ffc107);color:#fff}&.r1{background:linear-gradient(135deg,#6b7280,#9ca3af);color:#fff}&.r2{background:linear-gradient(135deg,#ff8c00,#a855f7);color:#fff}}
.rank-name{flex:1;font-size:13px;color:$text-primary}
.sug-item{display:flex;align-items:flex-start;gap:8px;padding:10px 0;font-size:13px;color:$text-secondary;border-bottom:1px solid rgba(0,0,0,0.15)}
</style>
