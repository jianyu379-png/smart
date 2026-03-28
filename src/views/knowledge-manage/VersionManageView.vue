<template>
  <div class="page-container">
    <div class="page-header">
      <h2>版本管理</h2>
      <p>知识图谱的版本迭代记录与变更追踪</p>
    </div>
    <div class="chart-card">
      <div class="chart-title"><span class="dot"></span>版本历史</div>
      <el-timeline>
        <el-timeline-item v-for="v in versions" :key="v.version" :timestamp="v.date" placement="top" :type="v.current ? 'primary' : ''" :hollow="!v.current">
          <div class="version-card" :class="{current: v.current}">
            <div class="version-header">
              <span class="version-tag">{{ v.version }}</span>
              <el-tag v-if="v.current" type="success" size="small">当前版本</el-tag>
              <el-tag v-else-if="v.status === 'archived'" type="info" size="small">已归档</el-tag>
            </div>
            <div class="version-desc">{{ v.desc }}</div>
            <div class="version-stats">
              <span>节点: {{ v.nodes }}</span>
              <span>关系: {{ v.edges }}</span>
              <span>变更: +{{ v.added }} / -{{ v.removed }}</span>
            </div>
            <div class="version-actions">
              <el-button link type="primary" size="small">查看详情</el-button>
              <el-button v-if="!v.current" link type="warning" size="small">回滚</el-button>
              <el-button link size="small">对比</el-button>
            </div>
          </div>
        </el-timeline-item>
      </el-timeline>
    </div>
  </div>
</template>

<script setup lang="ts">
const versions = [
  {version:'v2.3.1',date:'2026-03-27',desc:'新增情感强度标注，修复时间戳对齐偏移问题',nodes:1240,edges:3860,added:62,removed:8,current:true,status:'active'},
  {version:'v2.3.0',date:'2026-03-20',desc:'引入视觉线索识别数据，扩展知识点属性',nodes:1180,edges:3620,added:120,removed:15,current:false,status:'archived'},
  {version:'v2.2.0',date:'2026-03-10',desc:'完成排序算法章节图谱构建',nodes:1060,edges:3200,added:85,removed:5,current:false,status:'archived'},
  {version:'v2.1.0',date:'2026-02-28',desc:'新增图论章节知识提取与关系抽取',nodes:975,edges:2800,added:150,removed:20,current:false,status:'archived'},
  {version:'v2.0.0',date:'2026-02-15',desc:'重构知识本体结构，升级融合策略',nodes:825,edges:2200,added:200,removed:80,current:false,status:'archived'},
]
</script>

<style lang="scss" scoped>
:deep(.el-timeline-item__timestamp) { color: $text-muted !important; }
.version-card {
  padding: 16px; background: $gradient-card; border: 1px solid $border-color;
  border-radius: $radius-md; transition: all 0.3s;
  &.current { border-color: rgba(79,70,229,0.4); box-shadow: 0 0 12px rgba(79,70,229,0.1); }
  &:hover { border-color: rgba(79,70,229,0.3); }
}
.version-header { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.version-tag { font-size: 16px; font-weight: 700; color: $accent-cyan; }
.version-desc { font-size: 13px; color: $text-secondary; margin-bottom: 8px; line-height: 1.5; }
.version-stats { font-size: 12px; color: $text-muted; display: flex; gap: 16px; margin-bottom: 10px; }
</style>
