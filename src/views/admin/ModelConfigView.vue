<template>
  <div class="page-container">
    <div class="page-header">
      <h2>模型配置</h2>
      <p>配置平台使用的AI模型、参数与服务端点</p>
    </div>
    <div class="model-grid">
      <div class="model-card chart-card" v-for="m in models" :key="m.name">
        <div class="model-header">
          <div class="model-icon" :style="{background:m.color}"><el-icon :size="22"><component :is="m.icon" /></el-icon></div>
          <div class="model-info">
            <div class="model-name">{{ m.name }}</div>
            <div class="model-version">{{ m.version }}</div>
          </div>
          <el-switch v-model="m.enabled" />
        </div>
        <div class="model-desc">{{ m.desc }}</div>
        <div class="model-stats">
          <div class="ms-item"><span class="ms-label">精度</span><el-progress :percentage="m.accuracy" :stroke-width="6" :color="m.color" /></div>
          <div class="ms-item"><span class="ms-label">延迟</span><span class="ms-val">{{ m.latency }}ms</span></div>
          <div class="ms-item"><span class="ms-label">状态</span><el-tag :type="m.enabled?'success':'info'" size="small">{{ m.enabled?'运行中':'已停用' }}</el-tag></div>
        </div>
        <el-button size="small" style="width:100%;margin-top:12px">配置参数</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
const models = reactive([
  {name:'NER实体识别模型',version:'v3.2.1',desc:'基于BERT的命名实体识别模型，用于知识点提取',icon:'MagicStick',color:'#4f46e5',accuracy:94,latency:120,enabled:true},
  {name:'关系抽取模型',version:'v2.1.0',desc:'基于Transformer的关系三元组抽取模型',icon:'Connection',color:'#a855f7',accuracy:88,latency:180,enabled:true},
  {name:'OCR识别引擎',version:'v4.0.2',desc:'PPT/板书文字识别与布局分析引擎',icon:'View',color:'#00e5ff',accuracy:96,latency:85,enabled:true},
  {name:'语音情感分析',version:'v1.5.0',desc:'语音语调强调程度与情绪类型分析模型',icon:'Mic',color:'#ff8c00',accuracy:82,latency:250,enabled:false},
  {name:'向量嵌入模型',version:'v2.0.0',desc:'知识点语义向量化模型，用于语义搜索',icon:'DataAnalysis',color:'#00c48c',accuracy:91,latency:60,enabled:true},
  {name:'智能问答模型',version:'v1.2.0',desc:'基于图谱的知识问答与推理模型',icon:'ChatDotRound',color:'#ffc107',accuracy:85,latency:320,enabled:true},
])
</script>

<style lang="scss" scoped>
.model-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:20px}
.model-header{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.model-icon{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0}
.model-name{font-size:15px;font-weight:600;color:$text-primary}
.model-version{font-size:12px;color:$text-muted}
.model-info{flex:1}
.model-desc{font-size:12px;color:$text-secondary;line-height:1.5;margin-bottom:12px}
.ms-item{display:flex;align-items:center;gap:8px;padding:6px 0}
.ms-label{width:40px;font-size:12px;color:$text-muted;flex-shrink:0}
.ms-val{font-size:13px;color:$text-primary}
</style>
