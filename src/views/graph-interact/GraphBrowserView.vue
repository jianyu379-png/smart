<template>
  <div class="graph-browser">
    <!-- Top Filter Bar -->
    <div class="filter-bar">
      <div class="filter-bar__left">
        <el-select
          v-model="selectedCategory"
          placeholder="全部分类"
          clearable
          class="filter-select"
        >
          <el-option label="全部分类" value="" />
          <el-option
            v-for="(color, cat) in categoryColors"
            :key="cat"
            :label="cat"
            :value="cat"
          >
            <span class="cat-dot" :style="{ background: color }" />
            {{ cat }}
          </el-option>
        </el-select>

        <div class="importance-filter">
          <span class="importance-label">重要度 ≥ {{ importanceThreshold }}</span>
          <el-slider
            v-model="importanceThreshold"
            :min="0"
            :max="100"
            :step="5"
            :show-tooltip="false"
            class="importance-slider"
          />
        </div>
      </div>

      <div class="filter-bar__right">
        <el-input
          v-model="searchQuery"
          placeholder="搜索知识点..."
          prefix-icon="Search"
          clearable
          class="search-input"
        />
      </div>
    </div>

    <!-- Main Content -->
    <div class="graph-main">
      <!-- Graph Canvas -->
      <div class="graph-canvas" ref="chartRef" />

      <!-- Right Detail Panel -->
      <transition name="panel-slide">
        <div v-if="selectedNode" class="detail-panel">
          <div class="detail-panel__header">
            <div class="detail-panel__title-row">
              <span
                class="detail-panel__badge"
                :style="{ background: categoryColors[selectedNode.category] || '#4f46e5' }"
              >
                {{ selectedNode.category }}
              </span>
              <el-tag size="small" effect="plain" class="type-tag">{{ selectedNode.type }}</el-tag>
            </div>
            <button class="detail-panel__close" @click="selectedNode = null">&times;</button>
          </div>

          <h2 class="detail-panel__name">{{ selectedNode.name }}</h2>

          <div class="detail-panel__metrics">
            <div class="metric-item">
              <span class="metric-value">{{ selectedNode.importance }}</span>
              <span class="metric-label">重要度</span>
            </div>
            <div class="metric-item">
              <span class="metric-value">{{ selectedNode.emphasisScore }}</span>
              <span class="metric-label">强调度</span>
            </div>
            <div class="metric-item">
              <span class="metric-value">{{ selectedNode.emotionScore }}</span>
              <span class="metric-label">情感分</span>
            </div>
          </div>

          <div class="detail-section">
            <h4 class="detail-section__title">描述</h4>
            <p class="detail-section__text">{{ selectedNode.description }}</p>
          </div>

          <div class="detail-section">
            <h4 class="detail-section__title">所属章节</h4>
            <p class="detail-section__text">{{ selectedNode.chapter }}</p>
          </div>

          <div class="detail-section" v-if="relatedNodeDetails.length">
            <h4 class="detail-section__title">关联知识点</h4>
            <div class="related-nodes">
              <button
                v-for="rn in relatedNodeDetails"
                :key="rn.id"
                class="related-node-chip"
                :style="{
                  borderColor: categoryColors[rn.category] || '#4f46e5',
                  color: categoryColors[rn.category] || '#4f46e5',
                }"
                @click="focusNode(rn.id)"
              >
                {{ rn.name }}
              </button>
            </div>
          </div>

          <div class="detail-section" v-if="selectedNode.sources?.length">
            <h4 class="detail-section__title">来源证据</h4>
            <div class="source-list">
              <div
                v-for="(src, idx) in selectedNode.sources"
                :key="idx"
                class="source-item"
              >
                <span class="source-type-icon">
                  <template v-if="src.type === 'video'">🎬</template>
                  <template v-else-if="src.type === 'ppt'">📊</template>
                  <template v-else>📝</template>
                </span>
                <span class="source-content">{{ src.content }}</span>
              </div>
            </div>
          </div>
        </div>
      </transition>

      <!-- Empty state hint -->
      <div v-if="!selectedNode" class="detail-hint">
        <div class="detail-hint__inner">
          <div class="detail-hint__icon">🔍</div>
          <p>点击节点查看详情</p>
        </div>
      </div>
    </div>

    <!-- Bottom Legend -->
    <div class="graph-legend">
      <div class="graph-legend__title">分类图例</div>
      <div class="graph-legend__items">
        <div
          v-for="(color, cat) in categoryColors"
          :key="cat"
          class="legend-item"
          :class="{ 'legend-item--active': !selectedCategory || selectedCategory === cat }"
          @click="selectedCategory = selectedCategory === cat ? '' : cat"
        >
          <span class="legend-dot" :style="{ background: color, boxShadow: `0 0 8px ${color}` }" />
          <span class="legend-label">{{ cat }}</span>
        </div>
      </div>
      <div class="graph-legend__stats">
        <span>节点: {{ filteredNodes.length }}</span>
        <span>连线: {{ filteredEdges.length }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import * as echarts from 'echarts'
import { mockKnowledgeNodes, mockGraphEdges, categoryColors } from '@/mock/knowledge'
import type { KnowledgeNode } from '@/types'

const chartRef = ref<HTMLElement>()
let chartInstance: echarts.ECharts | null = null

const selectedCategory = ref('')
const importanceThreshold = ref(0)
const searchQuery = ref('')
const selectedNode = ref<KnowledgeNode | null>(null)

const filteredNodes = computed(() => {
  return mockKnowledgeNodes.filter((n) => {
    if (selectedCategory.value && n.category !== selectedCategory.value) return false
    if (n.importance < importanceThreshold.value) return false
    if (searchQuery.value && !n.name.includes(searchQuery.value)) return false
    return true
  })
})

const filteredEdges = computed(() => {
  const nodeIds = new Set(filteredNodes.value.map((n) => n.id))
  return mockGraphEdges.filter((e) => nodeIds.has(e.source) && nodeIds.has(e.target))
})

const relatedNodeDetails = computed(() => {
  if (!selectedNode.value) return []
  return selectedNode.value.relatedNodes
    .map((id) => mockKnowledgeNodes.find((n) => n.id === id))
    .filter(Boolean) as KnowledgeNode[]
})

function scaleImportance(val: number): number {
  const min = 60
  const max = 100
  return 20 + ((val - min) / (max - min)) * 40
}

function buildChartOption() {
  const nodes = filteredNodes.value.map((n) => {
    const baseColor = categoryColors[n.category] || '#4f46e5'
    const glowIntensity = (n.emphasisScore + n.emotionScore) / 200
    return {
      id: n.id,
      name: n.name,
      symbolSize: scaleImportance(n.importance),
      category: n.category,
      itemStyle: {
        color: baseColor,
        borderColor: baseColor,
        borderWidth: 2,
        shadowBlur: 15 + glowIntensity * 25,
        shadowColor: baseColor,
      },
      label: {
        show: true,
        formatter: '{b}',
        fontSize: 11,
        color: '#1f2937',
        textBorderColor: 'rgba(0,0,0,0.6)',
        textBorderWidth: 2,
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 40,
          shadowColor: baseColor,
          borderWidth: 3,
        },
        label: {
          fontSize: 14,
          fontWeight: 'bold',
        },
      },
    }
  })

  const edges = filteredEdges.value.map((e) => ({
    source: e.source,
    target: e.target,
    value: e.weight,
    lineStyle: {
      width: 1 + e.weight * 2,
      curveness: 0.2,
      opacity: 0.25 + e.weight * 0.35,
      color: {
        type: 'linear',
        x: 0, y: 0, x2: 1, y2: 0,
        colorStops: [
          { offset: 0, color: 'rgba(79,70,229,0.6)' },
          { offset: 1, color: 'rgba(0,229,255,0.6)' },
        ],
      },
    },
    emphasis: {
      lineStyle: {
        width: 3,
        opacity: 0.9,
      },
    },
    label: {
      show: false,
      formatter: e.relation,
      fontSize: 10,
      color: '#6b7280',
    },
  }))

  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(12,26,46,0.95)',
      borderColor: 'rgba(79,70,229,0.4)',
      borderWidth: 1,
      textStyle: { color: '#1f2937', fontSize: 13 },
      formatter: (params: any) => {
        if (params.dataType === 'node') {
          const node = mockKnowledgeNodes.find((n) => n.id === params.data.id)
          if (!node) return params.name
          return `
            <div style="font-weight:600;font-size:14px;margin-bottom:6px">${node.name}</div>
            <div style="color:#6b7280;font-size:12px">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${categoryColors[node.category]};margin-right:6px"></span>${node.category}
            </div>
            <div style="margin-top:6px;font-size:12px;color:#6b7280">重要度: ${node.importance} | 强调: ${node.emphasisScore}</div>
          `
        }
        if (params.dataType === 'edge') {
          return `<div style="font-size:12px">${params.data.source} → ${params.data.target}<br/>关系: ${mockGraphEdges.find((e) => e.source === params.data.source && e.target === params.data.target)?.relation || ''}</div>`
        }
        return ''
      },
    },
    series: [
      {
        type: 'graph',
        layout: 'force',
        animation: true,
        animationDuration: 1500,
        animationEasingUpdate: 'quinticInOut',
        data: nodes,
        links: edges,
        roam: true,
        draggable: true,
        force: {
          repulsion: 800,
          gravity: 0.05,
          edgeLength: [80, 200],
          layoutAnimation: true,
        },
        emphasis: {
          focus: 'adjacency',
          blurScope: 'coordinateSystem',
        },
        lineStyle: {
          curveness: 0.2,
        },
        scaleLimit: {
          min: 0.3,
          max: 3,
        },
      },
    ],
  }
}

function initChart() {
  if (!chartRef.value) return
  chartInstance = echarts.init(chartRef.value, undefined, { renderer: 'canvas' })
  chartInstance.setOption(buildChartOption())

  chartInstance.on('click', (params: any) => {
    if (params.dataType === 'node') {
      const node = mockKnowledgeNodes.find((n) => n.id === params.data.id)
      if (node) selectedNode.value = node
    }
  })
}

function focusNode(nodeId: string) {
  const node = mockKnowledgeNodes.find((n) => n.id === nodeId)
  if (node) {
    selectedNode.value = node
    if (chartInstance) {
      chartInstance.dispatchAction({
        type: 'highlight',
        seriesIndex: 0,
        name: node.name,
      })
    }
  }
}

function handleResize() {
  chartInstance?.resize()
}

watch([selectedCategory, importanceThreshold, searchQuery], () => {
  nextTick(() => {
    if (chartInstance) {
      chartInstance.setOption(buildChartOption(), { replaceMerge: ['series'] })
    }
  })
})

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  chartInstance?.dispose()
  chartInstance = null
})
</script>

<style scoped lang="scss">
.graph-browser {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 0;
  background: transparent;
  position: relative;
}

/* ──────── Filter Bar ──────── */
.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  background: $gradient-card;
  border: 1px solid $border-color;
  border-radius: $radius-md;
  margin-bottom: 12px;
  backdrop-filter: blur(12px);
  flex-shrink: 0;

  &__left {
    display: flex;
    align-items: center;
    gap: 24px;
  }

  &__right {
    display: flex;
    align-items: center;
  }
}

.filter-select {
  width: 160px;
}

.cat-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 8px;
  vertical-align: middle;
}

.importance-filter {
  display: flex;
  align-items: center;
  gap: 12px;
}

.importance-label {
  font-size: 13px;
  color: $text-secondary;
  white-space: nowrap;
  min-width: 90px;
}

.importance-slider {
  width: 180px;

  :deep(.el-slider__runway) {
    background: rgba(0, 0, 0, 0.4);
    height: 4px;
  }

  :deep(.el-slider__bar) {
    background: $gradient-primary;
    height: 4px;
  }

  :deep(.el-slider__button) {
    width: 14px;
    height: 14px;
    border: 2px solid $primary-color;
    background: $bg-card;
  }
}

.search-input {
  width: 220px;

  :deep(.el-input__wrapper) {
    background: rgba(12, 26, 46, 0.6);
    border: 1px solid $border-color;
    border-radius: $radius-md;
    box-shadow: none;

    &:hover,
    &.is-focus {
      border-color: $primary-color;
      box-shadow: 0 0 12px rgba(79, 70, 229, 0.15);
    }
  }

  :deep(.el-input__inner) {
    color: $text-primary;

    &::placeholder {
      color: $text-muted;
    }
  }

  :deep(.el-input__prefix .el-icon) {
    color: $text-secondary;
  }
}

/* ──────── Main Content ──────── */
.graph-main {
  flex: 1;
  display: flex;
  gap: 0;
  position: relative;
  min-height: 0;
  border-radius: $radius-md;
  overflow: hidden;
  border: 1px solid $border-color;
  background: radial-gradient(ellipse at 30% 40%, rgba(79, 70, 229, 0.06) 0%, transparent 60%),
    radial-gradient(ellipse at 70% 60%, rgba(79, 70, 229, 0.04) 0%, transparent 50%),
    rgba(8, 18, 36, 0.95);
}

.graph-canvas {
  flex: 1;
  min-width: 0;
  height: 100%;
}

/* ──────── Detail Panel ──────── */
.detail-panel {
  width: 340px;
  flex-shrink: 0;
  padding: 24px 20px;
  background: linear-gradient(180deg, rgba(12, 26, 50, 0.97) 0%, rgba(8, 18, 36, 0.97) 100%);
  border-left: 1px solid $border-color;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(79, 70, 229, 0.3);
    border-radius: 2px;
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__title-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__badge {
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 12px;
    color: #fff;
    font-weight: 500;
  }

  &__close {
    background: none;
    border: none;
    color: $text-secondary;
    font-size: 24px;
    cursor: pointer;
    line-height: 1;
    padding: 0 4px;
    transition: color 0.2s;

    &:hover {
      color: $accent-red;
    }
  }

  &__name {
    font-size: 22px;
    font-weight: 700;
    color: $text-primary;
    margin: 0;
    letter-spacing: 0.5px;
  }

  &__metrics {
    display: flex;
    gap: 12px;
  }
}

.type-tag {
  background: transparent !important;
  border-color: $border-color !important;
  color: $text-secondary !important;
  font-size: 11px;
}

.metric-item {
  flex: 1;
  text-align: center;
  padding: 12px 8px;
  background: rgba(79, 70, 229, 0.08);
  border: 1px solid rgba(79, 70, 229, 0.15);
  border-radius: $radius-sm;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.metric-value {
  font-size: 22px;
  font-weight: 700;
  color: $accent-cyan;
  line-height: 1;
}

.metric-label {
  font-size: 11px;
  color: $text-secondary;
}

.detail-section {
  &__title {
    font-size: 13px;
    font-weight: 600;
    color: $text-secondary;
    margin: 0 0 8px;
    text-transform: uppercase;
    letter-spacing: 1px;

    &::before {
      content: '';
      display: inline-block;
      width: 3px;
      height: 12px;
      background: $primary-color;
      border-radius: 2px;
      margin-right: 8px;
      vertical-align: middle;
    }
  }

  &__text {
    font-size: 14px;
    color: $text-primary;
    line-height: 1.7;
    margin: 0;
  }
}

.related-nodes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.related-node-chip {
  padding: 4px 12px;
  border: 1px solid;
  border-radius: 20px;
  background: transparent;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.25s;

  &:hover {
    background: rgba(79, 70, 229, 0.12);
    transform: translateY(-1px);
  }
}

.source-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.source-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 12px;
  background: rgba(0, 0, 0, 0.6);
  border-radius: $radius-sm;
  border: 1px solid rgba(0, 0, 0, 0.2);
}

.source-type-icon {
  font-size: 16px;
  flex-shrink: 0;
  line-height: 1.4;
}

.source-content {
  font-size: 13px;
  color: $text-secondary;
  line-height: 1.5;
}

/* ──────── Empty Hint ──────── */
.detail-hint {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 340px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, rgba(12, 26, 50, 0.5) 0%, rgba(8, 18, 36, 0.5) 100%);
  border-left: 1px solid rgba(0, 0, 0, 0.2);
  pointer-events: none;

  &__inner {
    text-align: center;
    color: $text-muted;
  }

  &__icon {
    font-size: 36px;
    margin-bottom: 12px;
    opacity: 0.6;
  }

  p {
    font-size: 14px;
    margin: 0;
  }
}

/* ──────── Legend ──────── */
.graph-legend {
  display: flex;
  align-items: center;
  padding: 10px 20px;
  background: $gradient-card;
  border: 1px solid $border-color;
  border-radius: $radius-md;
  margin-top: 12px;
  gap: 16px;
  flex-shrink: 0;
  backdrop-filter: blur(12px);

  &__title {
    font-size: 12px;
    color: $text-secondary;
    font-weight: 600;
    white-space: nowrap;
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  &__items {
    display: flex;
    gap: 20px;
    flex: 1;
  }

  &__stats {
    display: flex;
    gap: 16px;
    font-size: 12px;
    color: $text-muted;
    white-space: nowrap;
    margin-left: auto;
  }
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  opacity: 0.5;
  transition: opacity 0.25s;

  &--active {
    opacity: 1;
  }

  &:hover {
    opacity: 1;
  }
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.legend-label {
  font-size: 12px;
  color: $text-secondary;
}

/* ──────── Transitions ──────── */
.panel-slide-enter-active,
.panel-slide-leave-active {
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.panel-slide-enter-from {
  opacity: 0;
  transform: translateX(40px);
}

.panel-slide-leave-to {
  opacity: 0;
  transform: translateX(40px);
}
</style>
