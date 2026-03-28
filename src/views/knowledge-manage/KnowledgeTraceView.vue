<template>
  <div class="page-container">
    <div class="page-header">
      <h2>知识溯源</h2>
      <p>追踪知识实体的来源证据链，确保图谱数据可解释、可追溯</p>
    </div>
    <div class="search-bar chart-card">
      <el-input v-model="searchQuery" placeholder="输入知识点名称进行溯源..." prefix-icon="Search" style="width: 360px" />
      <el-button type="primary">溯源查询</el-button>
    </div>
    <div class="trace-results">
      <div class="trace-item chart-card" v-for="item in traceResults" :key="item.name">
        <div class="trace-header">
          <span class="trace-name">{{ item.name }}</span>
          <el-tag size="small">{{ item.type }}</el-tag>
        </div>
        <div class="trace-chain">
          <div class="chain-node" v-for="(s, idx) in item.sources" :key="idx">
            <div class="chain-icon" :class="s.type">
              <el-icon><VideoCamera v-if="s.type==='video'" /><Document v-else-if="s.type==='ppt'" /><ChatLineSquare v-else /></el-icon>
            </div>
            <div class="chain-info">
              <div class="chain-type">{{ {video:'视频',ppt:'PPT',subtitle:'字幕'}[s.type] }}</div>
              <div class="chain-content">{{ s.content }}</div>
            </div>
            <div class="chain-arrow" v-if="idx < item.sources.length - 1">→</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { mockKnowledgeNodes } from '@/mock/knowledge'
const searchQuery = ref('')
const traceResults = mockKnowledgeNodes.filter(n => n.sources.length > 1).slice(0, 5).map(n => ({
  name: n.name, type: n.category, sources: n.sources
}))
</script>

<style lang="scss" scoped>
.search-bar { display: flex; gap: 12px; align-items: center; margin-bottom: 20px; }
.trace-results { display: flex; flex-direction: column; gap: 16px; }
.trace-header { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.trace-name { font-size: 16px; font-weight: 600; color: $accent-cyan; }
.trace-chain { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.chain-node { display: flex; align-items: center; gap: 8px; padding: 10px 14px; background: rgba(0,0,0,0.5); border-radius: 8px; border: 1px solid rgba(0,0,0,0.25); }
.chain-icon {
  width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #fff;
  &.video { background: rgba(79,70,229,0.3); color: $primary-color; }
  &.ppt { background: rgba(168,85,247,0.3); color: $accent-purple; }
  &.subtitle { background: rgba(0,229,255,0.3); color: $accent-cyan; }
}
.chain-type { font-size: 11px; color: $text-muted; }
.chain-content { font-size: 12px; color: $text-primary; max-width: 200px; }
.chain-arrow { font-size: 18px; color: $accent-cyan; }
</style>
