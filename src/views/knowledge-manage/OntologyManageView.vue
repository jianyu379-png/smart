<template>
  <div class="page-container">
    <div class="page-header">
      <h2>本体管理</h2>
      <p>定义和维护知识图谱的本体结构，包括类层次、关系类型与约束规则</p>
    </div>
    <div class="ontology-layout">
      <div class="chart-card tree-panel">
        <div class="chart-title">
          <span><span class="dot"></span>本体类层次</span>
          <el-button size="small" type="primary"><el-icon><Plus /></el-icon>新增类</el-button>
        </div>
        <el-tree :data="treeData" :props="{ children: 'children', label: 'label' }" default-expand-all highlight-current node-key="id" @node-click="handleNodeClick">
          <template #default="{ data }">
            <div class="tree-node">
              <el-icon :style="{ color: data.color }"><Folder /></el-icon>
              <span>{{ data.label }}</span>
              <el-tag size="small" effect="plain" style="margin-left: 8px">{{ data.count }}</el-tag>
            </div>
          </template>
        </el-tree>
      </div>
      <div class="chart-card detail-panel">
        <div class="chart-title"><span class="dot"></span>类详情 - {{ selectedNode }}</div>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="类名称">{{ selectedNode }}</el-descriptions-item>
          <el-descriptions-item label="实体数量">{{ selectedCount }}</el-descriptions-item>
          <el-descriptions-item label="父类">知识实体</el-descriptions-item>
          <el-descriptions-item label="创建时间">2025-09-01</el-descriptions-item>
          <el-descriptions-item label="描述" :span="2">该类别包含课程中涉及的核心知识概念与原理定义</el-descriptions-item>
        </el-descriptions>
        <div style="margin-top: 16px">
          <el-button type="primary" size="small">编辑</el-button>
          <el-button size="small">添加子类</el-button>
          <el-button type="danger" size="small" plain>删除</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selectedNode = ref('概念')
const selectedCount = ref(86)
const treeData = [
  { id: '1', label: '知识实体', color: '#4f46e5', count: 240, children: [
    { id: '1-1', label: '概念', color: '#00e5ff', count: 86, children: [] },
    { id: '1-2', label: '原理', color: '#a855f7', count: 32, children: [] },
    { id: '1-3', label: '方法', color: '#00c48c', count: 58, children: [] },
    { id: '1-4', label: '公式', color: '#ffc107', count: 24, children: [] },
    { id: '1-5', label: '示例', color: '#ff8c00', count: 40, children: [] },
  ]},
  { id: '2', label: '教学资源', color: '#ff8c00', count: 156, children: [
    { id: '2-1', label: '视频片段', color: '#ff4757', count: 89, children: [] },
    { id: '2-2', label: 'PPT页面', color: '#a855f7', count: 42, children: [] },
    { id: '2-3', label: '字幕文本', color: '#00e5ff', count: 25, children: [] },
  ]},
]
const handleNodeClick = (data: any) => { selectedNode.value = data.label; selectedCount.value = data.count }
</script>

<style lang="scss" scoped>
.ontology-layout { display: grid; grid-template-columns: 360px 1fr; gap: 20px; }
.tree-panel { max-height: 600px; overflow-y: auto; }
.tree-node { display: flex; align-items: center; gap: 6px; font-size: 13px; }
:deep(.el-tree) {
  background: transparent; color: $text-primary;
  --el-tree-node-hover-bg-color: rgba(79, 70, 229, 0.1);
}
:deep(.el-descriptions) {
  --el-descriptions-table-border: rgba(0, 0, 0, 0.3);
}
:deep(.el-descriptions__label) { background: rgba(0, 0, 0, 0.6) !important; color: $text-secondary !important; }
:deep(.el-descriptions__content) { background: rgba(0, 0, 0, 0.3) !important; color: $text-primary !important; }
</style>
