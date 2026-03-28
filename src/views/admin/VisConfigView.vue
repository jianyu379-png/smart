<template>
  <div class="page-container">
    <div class="page-header">
      <h2>可视化配置</h2>
      <p>配置知识图谱可视化的默认样式、颜色方案与交互行为</p>
    </div>
    <div class="config-grid">
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>图谱样式配置</div>
        <el-form label-width="110px" label-position="left">
          <el-form-item label="布局算法"><el-select v-model="config.layout" style="width:100%"><el-option label="力导向布局" value="force" /><el-option label="环形布局" value="circular" /><el-option label="树形布局" value="tree" /></el-select></el-form-item>
          <el-form-item label="节点大小范围"><el-slider v-model="config.sizeRange" range :max="100" /></el-form-item>
          <el-form-item label="边线弧度"><el-slider v-model="config.curveness" :max="100" show-input /></el-form-item>
          <el-form-item label="斥力系数"><el-slider v-model="config.repulsion" :max="2000" :step="100" show-input /></el-form-item>
          <el-form-item label="显示标签"><el-switch v-model="config.showLabel" /></el-form-item>
          <el-form-item label="显示关系名"><el-switch v-model="config.showEdgeLabel" /></el-form-item>
        </el-form>
      </div>
      <div class="chart-card">
        <div class="chart-title"><span class="dot"></span>颜色方案</div>
        <div class="color-list">
          <div class="color-item" v-for="c in colorConfig" :key="c.label">
            <span class="color-label">{{ c.label }}</span>
            <el-color-picker v-model="c.value" />
            <span class="color-hex">{{ c.value }}</span>
          </div>
        </div>
        <el-divider />
        <el-button type="primary" style="width:100%">保存配置</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
const config = reactive({ layout:'force', sizeRange:[20,60], curveness:20, repulsion:800, showLabel:true, showEdgeLabel:false })
const colorConfig = reactive([
  {label:'算法基础',value:'#4f46e5'},{label:'线性结构',value:'#00e5ff'},{label:'树形结构',value:'#a855f7'},
  {label:'图结构',value:'#ff8c00'},{label:'排序算法',value:'#00c48c'},{label:'查找',value:'#ffc107'},
])
</script>

<style lang="scss" scoped>
.config-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
:deep(.el-form-item__label){color:$text-secondary !important}
.color-list{display:flex;flex-direction:column;gap:14px}
.color-item{display:flex;align-items:center;gap:12px}
.color-label{width:80px;font-size:13px;color:$text-secondary}
.color-hex{font-size:12px;color:$text-muted;font-family:monospace}
:deep(.el-divider){border-color:rgba(0,0,0,0.3)}
</style>
