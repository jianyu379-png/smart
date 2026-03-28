<template>
  <div class="page-container">
    <div class="page-header">
      <h2>个性化学习路径</h2>
      <p>系统根据您的学习数据定制的专属学习路径</p>
    </div>
    <div class="path-selector">
      <div class="path-card chart-card" v-for="path in paths" :key="path.id" :class="{active: selectedPath===path.id}" @click="selectedPath=path.id">
        <div class="path-title">{{ path.title }}</div>
        <div class="path-desc">{{ path.description }}</div>
        <div class="path-meta">
          <el-tag size="small" :type="path.difficulty==='easy'?'success':path.difficulty==='medium'?'warning':'danger'">
            {{ {easy:'基础',medium:'中等',hard:'进阶'}[path.difficulty] }}
          </el-tag>
          <span>{{ path.estimatedTime }}分钟</span>
        </div>
        <el-progress :percentage="getProgress(path)" :stroke-width="6" :color="'#00e5ff'" style="margin-top: 10px" />
      </div>
    </div>
    <div class="chart-card" style="margin-top: 20px" v-if="currentPath">
      <div class="chart-title"><span class="dot"></span>{{ currentPath.title }} - 学习步骤</div>
      <div class="steps-list">
        <div class="step-item" v-for="node in currentPath.nodes" :key="node.id" :class="{completed: node.completed}">
          <div class="step-status">
            <el-icon v-if="node.completed" :size="18" style="color:#00c48c"><CircleCheck /></el-icon>
            <div v-else class="step-dot"></div>
          </div>
          <div class="step-info">
            <div class="step-name">{{ node.name }}</div>
            <div class="step-meta">
              <el-tag size="small" effect="plain">{{ {video:'视频',reading:'阅读',exercise:'练习',review:'复习'}[node.type] }}</el-tag>
              <span>{{ node.duration }}分钟</span>
            </div>
          </div>
          <el-button v-if="!node.completed" size="small" type="primary">开始学习</el-button>
          <el-tag v-else type="success" size="small">已完成</el-tag>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { mockLearningPaths } from '@/mock/students'
const paths = mockLearningPaths
const selectedPath = ref(paths[0].id)
const currentPath = computed(() => paths.find(p => p.id === selectedPath.value))
const getProgress = (p: typeof paths[0]) => Math.round(p.nodes.filter(n => n.completed).length / p.nodes.length * 100)
</script>

<style lang="scss" scoped>
.path-selector{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.path-card{cursor:pointer;transition:all .3s;&:hover{border-color:rgba(79,70,229,0.3)}&.active{border-color:$accent-cyan;box-shadow:0 0 12px rgba(0,229,255,0.15)}}
.path-title{font-size:15px;font-weight:600;color:$text-primary;margin-bottom:6px}
.path-desc{font-size:12px;color:$text-muted;line-height:1.5;margin-bottom:10px}
.path-meta{display:flex;align-items:center;gap:10px;font-size:12px;color:$text-secondary}
.steps-list{display:flex;flex-direction:column;gap:2px}
.step-item{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:8px;transition:all .3s;
  &:hover{background:rgba(79,70,229,0.05)}
  &.completed{opacity:0.7}
}
.step-dot{width:12px;height:12px;border-radius:50%;border:2px solid $accent-cyan;background:transparent}
.step-info{flex:1}
.step-name{font-size:14px;color:$text-primary;margin-bottom:4px}
.step-meta{display:flex;align-items:center;gap:8px;font-size:12px;color:$text-muted}
</style>
