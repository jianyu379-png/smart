<template>
  <div class="page-container">
    <div class="page-header">
      <h2>智能检索</h2>
      <p>跨模态教学资源智能检索，快速定位视频片段、PPT页面与知识点</p>
    </div>
    <div class="chart-card search-panel">
      <el-input v-model="query" placeholder="搜索教学资源..." prefix-icon="Search" size="large" style="max-width: 600px" />
      <div class="filter-tags">
        <el-check-tag v-for="t in filterTypes" :key="t.value" :checked="t.checked" @change="t.checked=!t.checked">{{ t.label }}</el-check-tag>
      </div>
    </div>
    <div class="results-grid">
      <div class="result-item chart-card" v-for="r in results" :key="r.title">
        <div class="result-type-icon" :style="{background: r.color}"><el-icon><component :is="r.icon" /></el-icon></div>
        <div class="result-body">
          <div class="result-title">{{ r.title }}</div>
          <div class="result-snippet">{{ r.snippet }}</div>
          <div class="result-meta"><el-tag size="small" effect="plain">{{ r.type }}</el-tag><span>{{ r.source }}</span></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
const query = ref('递归')
const filterTypes = reactive([
  {label:'视频',value:'video',checked:true},{label:'PPT',value:'ppt',checked:true},
  {label:'字幕',value:'subtitle',checked:true},{label:'知识点',value:'knowledge',checked:true},
])
const results = [
  {title:'递归调用栈工作原理',type:'视频片段',source:'第3讲 40:00-55:00',snippet:'递归是函数直接或间接调用自身的编程技巧...',icon:'VideoCamera',color:'rgba(79,70,229,0.3)'},
  {title:'递归与分治策略',type:'PPT',source:'第3章 P28-P32',snippet:'递归的核心：基准条件 + 递推关系...',icon:'Document',color:'rgba(168,85,247,0.3)'},
  {title:'递归时间复杂度分析',type:'知识点',source:'关联节点: 主定理、大O记号',snippet:'T(n) = aT(n/b) + O(n^d)，使用主定理求解...',icon:'Share',color:'rgba(0,229,255,0.3)'},
  {title:'"递归是非常重要的概念"',type:'字幕',source:'第3讲 40:12',snippet:'递归是非常重要的概念，一定要理解递归栈的工作原理',icon:'ChatLineSquare',color:'rgba(0,196,140,0.3)'},
]
</script>

<style lang="scss" scoped>
.search-panel{display:flex;flex-direction:column;gap:12px;align-items:flex-start;margin-bottom:20px}
.filter-tags{display:flex;gap:8px;:deep(.el-check-tag){background:rgba(0,0,0,0.6);border:1px solid $border-color;color:$text-secondary;&.is-checked{background:rgba(79,70,229,0.2);border-color:$primary-color;color:$accent-cyan}}}
.results-grid{display:flex;flex-direction:column;gap:12px}
.result-item{display:flex;gap:14px;align-items:flex-start;cursor:pointer;transition:all .3s;&:hover{border-color:rgba(79,70,229,0.3)}}
.result-type-icon{width:42px;height:42px;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0}
.result-title{font-size:15px;font-weight:600;color:$accent-cyan;margin-bottom:4px}
.result-snippet{font-size:13px;color:$text-secondary;line-height:1.5;margin-bottom:6px}
.result-meta{display:flex;align-items:center;gap:10px;font-size:12px;color:$text-muted}
</style>
