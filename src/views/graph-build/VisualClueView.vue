<template>
  <div class="page-container visual-clue-page">
    <!-- Header -->
    <div class="page-header">
      <h2>视觉线索识别</h2>
      <p>自动识别视频中的板书标注、红字重点、圈画等视觉线索，关联知识点</p>
    </div>

    <!-- Stat cards -->
    <el-row :gutter="16" class="stat-row">
      <el-col :span="6" v-for="stat in statCards" :key="stat.label">
        <div class="stat-card fade-in-up" :style="{ animationDelay: stat.delay }">
          <div class="stat-icon" :style="{ background: stat.iconBg }">
            <el-icon :size="22"><component :is="stat.icon" /></el-icon>
          </div>
          <div class="stat-info">
            <span class="stat-value" :style="{ color: stat.color }">{{ stat.value }}</span>
            <span class="stat-label">{{ stat.label }}</span>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- Main split panels -->
    <div class="main-panels">
      <!-- Left: Video frame preview -->
      <div class="panel-left chart-card">
        <div class="chart-title">
          <span><span class="dot" />视频帧预览</span>
          <span class="frame-counter">帧 {{ currentFrameIndex + 1 }} / {{ totalFrames }}</span>
        </div>
        <div class="video-preview">
          <div class="video-placeholder">
            <el-icon :size="48" color="rgba(0,229,255,0.3)"><VideoPlay /></el-icon>
            <span class="preview-label">视频帧预览</span>
            <span class="preview-time">{{ formatTime(currentClue?.frameTime ?? 0) }}</span>
          </div>
          <div v-if="currentClue" class="clue-overlay">
            <div class="overlay-badge" :style="{ background: clueTypeConfig[currentClue.type].color }">
              {{ clueTypeConfig[currentClue.type].label }}
            </div>
            <div class="overlay-text">{{ currentClue.ocrText }}</div>
          </div>
        </div>
        <div class="frame-controls">
          <el-button :icon="DArrowLeft" circle size="small" @click="jumpFrames(-5)" :disabled="currentFrameIndex <= 0" />
          <el-button :icon="ArrowLeft" circle size="small" @click="jumpFrames(-1)" :disabled="currentFrameIndex <= 0" />
          <el-slider
            v-model="currentFrameIndex"
            :min="0"
            :max="totalFrames - 1"
            :show-tooltip="false"
            class="frame-slider"
          />
          <el-button :icon="ArrowRight" circle size="small" @click="jumpFrames(1)" :disabled="currentFrameIndex >= totalFrames - 1" />
          <el-button :icon="DArrowRight" circle size="small" @click="jumpFrames(5)" :disabled="currentFrameIndex >= totalFrames - 1" />
        </div>

        <!-- Knowledge association panel -->
        <div class="knowledge-section" v-if="currentClue">
          <div class="section-title">关联知识点</div>
          <div class="knowledge-tags">
            <el-tag
              v-for="kId in currentClue.relatedKnowledge"
              :key="kId"
              class="knowledge-tag"
              effect="dark"
              round
            >
              <el-icon :size="12" style="margin-right: 4px"><Connection /></el-icon>
              {{ getKnowledgeName(kId) }}
            </el-tag>
          </div>
        </div>
      </div>

      <!-- Right: Clue list -->
      <div class="panel-right">
        <div class="chart-card clue-list-card">
          <div class="chart-title">
            <span><span class="dot" style="background: #a855f7; box-shadow: 0 0 8px #a855f7;" />识别线索列表</span>
            <span class="list-count">{{ filteredClues.length }} 条线索</span>
          </div>
          <div class="clue-list">
            <div
              v-for="clue in filteredClues"
              :key="clue.id"
              class="clue-item"
              :class="{ active: currentClue?.id === clue.id }"
              @click="selectClue(clue)"
            >
              <div class="clue-header">
                <el-tag
                  :color="clueTypeConfig[clue.type].color"
                  effect="dark"
                  size="small"
                  class="type-tag"
                  disable-transitions
                >
                  {{ clueTypeConfig[clue.type].label }}
                </el-tag>
                <span class="clue-time">{{ formatTime(clue.frameTime) }}</span>
                <el-tag
                  :type="statusConfig[clue.status].type"
                  size="small"
                  effect="plain"
                  round
                  class="status-tag"
                >
                  {{ statusConfig[clue.status].label }}
                </el-tag>
              </div>
              <div class="clue-body">
                <div class="ocr-text">{{ clue.ocrText }}</div>
                <div class="confidence-row">
                  <span class="confidence-label">置信度</span>
                  <div class="confidence-bar-track">
                    <div
                      class="confidence-bar-fill"
                      :style="{
                        width: (clue.confidence * 100) + '%',
                        background: getConfidenceColor(clue.confidence),
                      }"
                    />
                  </div>
                  <span class="confidence-value" :style="{ color: getConfidenceColor(clue.confidence) }">
                    {{ (clue.confidence * 100).toFixed(0) }}%
                  </span>
                </div>
                <div class="clue-knowledge">
                  <el-tag
                    v-for="kId in clue.relatedKnowledge"
                    :key="kId"
                    size="small"
                    effect="plain"
                    class="mini-knowledge-tag"
                  >
                    {{ getKnowledgeName(kId) }}
                  </el-tag>
                </div>
              </div>
              <div class="clue-actions" v-if="clue.status === 'pending'">
                <el-button type="success" size="small" plain @click.stop="updateStatus(clue, 'confirmed')">
                  <el-icon><Check /></el-icon> 确认
                </el-button>
                <el-button type="danger" size="small" plain @click.stop="updateStatus(clue, 'rejected')">
                  <el-icon><Close /></el-icon> 拒绝
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom: Filters -->
    <div class="filter-bar chart-card">
      <div class="filter-section">
        <span class="filter-title">线索类型筛选</span>
        <div class="type-toggles">
          <div
            v-for="(cfg, key) in clueTypeConfig"
            :key="key"
            class="type-toggle"
            :class="{ active: activeTypes.has(key as ClueType) }"
            @click="toggleType(key as ClueType)"
          >
            <span class="toggle-dot" :style="{ background: cfg.color }" />
            <span class="toggle-label">{{ cfg.label }}</span>
          </div>
        </div>
      </div>
      <div class="filter-section threshold-section">
        <span class="filter-title">置信度阈值</span>
        <el-slider
          v-model="confidenceThreshold"
          :min="0"
          :max="100"
          :step="5"
          :format-tooltip="(v: number) => v + '%'"
          class="threshold-slider"
        />
        <span class="threshold-value">≥ {{ confidenceThreshold }}%</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { VideoPlay, ArrowLeft, ArrowRight, DArrowLeft, DArrowRight, Check, Close, Connection, Clock } from '@element-plus/icons-vue'
import { mockVisualClues } from '@/mock/timeline'
import { mockKnowledgeNodes } from '@/mock/knowledge'
import type { VisualClue } from '@/types'

type ClueType = VisualClue['type']
type ClueStatus = VisualClue['status']

const clueTypeConfig: Record<ClueType, { label: string; color: string }> = {
  redText: { label: '红字', color: '#ff4757' },
  underline: { label: '下划线', color: '#4f46e5' },
  circle: { label: '圈画', color: '#a855f7' },
  highlight: { label: '高亮', color: '#ffc107' },
  pointer: { label: '指向', color: '#00c48c' },
}

const statusConfig: Record<ClueStatus, { label: string; type: 'success' | 'warning' | 'danger' }> = {
  confirmed: { label: '已确认', type: 'success' },
  pending: { label: '待审核', type: 'warning' },
  rejected: { label: '已拒绝', type: 'danger' },
}

const clues = ref<VisualClue[]>(JSON.parse(JSON.stringify(mockVisualClues)))
const activeTypes = reactive(new Set<ClueType>(['redText', 'underline', 'circle', 'highlight', 'pointer']))
const confidenceThreshold = ref(0)
const currentFrameIndex = ref(0)
const totalFrames = 120

const filteredClues = computed(() =>
  clues.value.filter(
    c => activeTypes.has(c.type) && c.confidence * 100 >= confidenceThreshold.value,
  ),
)

const currentClue = computed(() => filteredClues.value[currentFrameIndex.value] ?? filteredClues.value[0] ?? null)

const statCards = computed(() => {
  const total = clues.value.length
  const confirmed = clues.value.filter(c => c.status === 'confirmed').length
  const pending = clues.value.filter(c => c.status === 'pending').length
  const rejected = clues.value.filter(c => c.status === 'rejected').length
  return [
    { label: '线索总数', value: total, color: '#00e5ff', icon: VideoPlay, iconBg: 'rgba(0,229,255,0.15)', delay: '0s' },
    { label: '已确认', value: confirmed, color: '#00c48c', icon: Check, iconBg: 'rgba(0,196,140,0.15)', delay: '0.1s' },
    { label: '待审核', value: pending, color: '#ffc107', icon: Clock, iconBg: 'rgba(255,193,7,0.15)', delay: '0.2s' },
    { label: '已拒绝', value: rejected, color: '#ff4757', icon: Close, iconBg: 'rgba(255,71,87,0.15)', delay: '0.3s' },
  ]
})

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function getKnowledgeName(id: string): string {
  return mockKnowledgeNodes.find(n => n.id === id)?.name ?? id
}

function getConfidenceColor(confidence: number): string {
  if (confidence >= 0.9) return '#00c48c'
  if (confidence >= 0.8) return '#4f46e5'
  if (confidence >= 0.7) return '#ffc107'
  return '#ff4757'
}

function selectClue(clue: VisualClue) {
  const idx = filteredClues.value.findIndex(c => c.id === clue.id)
  if (idx >= 0) currentFrameIndex.value = idx
}

function jumpFrames(delta: number) {
  const next = currentFrameIndex.value + delta
  currentFrameIndex.value = Math.max(0, Math.min(next, totalFrames - 1))
}

function toggleType(type: ClueType) {
  if (activeTypes.has(type)) activeTypes.delete(type)
  else activeTypes.add(type)
}

function updateStatus(clue: VisualClue, status: ClueStatus) {
  const target = clues.value.find(c => c.id === clue.id)
  if (target) target.status = status
}
</script>

<style scoped lang="scss">
.visual-clue-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stat-row {
  flex-shrink: 0;

  .stat-card {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 18px;
  }

  .stat-icon {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: $text-primary;
  }

  .stat-info {
    display: flex;
    flex-direction: column;
  }

  .stat-value {
    font-size: 26px;
    font-weight: 700;
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
  }

  .stat-label {
    font-size: 12px;
    color: $text-secondary;
    margin-top: 2px;
  }
}

.main-panels {
  display: flex;
  gap: 16px;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.panel-left {
  width: 420px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
}

.panel-right {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

// Video preview
.video-preview {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 12px;
}

.video-placeholder {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: radial-gradient(ellipse at center, rgba(79, 70, 229, 0.08) 0%, rgba(6, 18, 37, 0.95) 70%);
  border: 1px dashed $border-color;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;

  .preview-label {
    font-size: 16px;
    color: $text-secondary;
    letter-spacing: 4px;
  }

  .preview-time {
    font-size: 28px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    background: $gradient-primary;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.clue-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 10px 14px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  display: flex;
  align-items: center;
  gap: 10px;

  .overlay-badge {
    padding: 2px 10px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 600;
    color: #fff;
    flex-shrink: 0;
  }

  .overlay-text {
    font-size: 13px;
    color: $text-primary;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

.frame-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 4px;
  margin-bottom: 14px;

  .frame-slider {
    flex: 1;
    --el-slider-main-bg-color: #{$accent-cyan};
    --el-slider-runway-bg-color: #{$border-color};
    --el-slider-button-size: 14px;
  }
}

.frame-counter {
  font-size: 12px;
  color: $text-secondary;
  font-variant-numeric: tabular-nums;
}

.knowledge-section {
  border-top: 1px solid $border-color;
  padding-top: 12px;

  .section-title {
    font-size: 13px;
    color: $text-secondary;
    margin-bottom: 8px;
  }

  .knowledge-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .knowledge-tag {
    --el-tag-bg-color: rgba(79, 70, 229, 0.15);
    --el-tag-border-color: rgba(79, 70, 229, 0.3);
    --el-tag-text-color: #{$accent-cyan};
  }
}

// Clue list
.clue-list-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;

  .list-count {
    font-size: 12px;
    color: $text-secondary;
  }
}

.clue-list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-right: 4px;
}

.clue-item {
  background: rgba(12, 26, 46, 0.6);
  border: 1px solid $border-color;
  border-radius: 8px;
  padding: 14px 16px;
  cursor: pointer;
  transition: all 0.25s ease;

  &:hover {
    border-color: rgba(79, 70, 229, 0.4);
    background: rgba(0, 0, 0, 0.8);
  }

  &.active {
    border-color: $accent-cyan;
    box-shadow: 0 0 12px rgba(79, 70, 229, 0.12), inset 0 0 0 1px rgba(79, 70, 229, 0.08);
    background: rgba(0, 0, 0, 0.95);
  }
}

.clue-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;

  .type-tag {
    border: none;
    font-weight: 600;
    letter-spacing: 1px;
  }

  .clue-time {
    font-size: 13px;
    color: $text-secondary;
    font-variant-numeric: tabular-nums;
    margin-left: auto;
  }

  .status-tag {
    font-size: 11px;
  }
}

.clue-body {
  .ocr-text {
    font-size: 13px;
    color: $text-primary;
    line-height: 1.6;
    margin-bottom: 8px;
    padding: 6px 10px;
    background: rgba(0, 0, 0, 0.2);
    border-radius: 4px;
    border-left: 3px solid rgba(79, 70, 229, 0.4);
  }
}

.confidence-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;

  .confidence-label {
    font-size: 11px;
    color: $text-secondary;
    flex-shrink: 0;
  }

  .confidence-bar-track {
    flex: 1;
    height: 6px;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 3px;
    overflow: hidden;
  }

  .confidence-bar-fill {
    height: 100%;
    border-radius: 3px;
    transition: width 0.4s ease;
    box-shadow: 0 0 6px rgba(79, 70, 229, 0.3);
  }

  .confidence-value {
    font-size: 12px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    min-width: 36px;
    text-align: right;
  }
}

.clue-knowledge {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;

  .mini-knowledge-tag {
    --el-tag-bg-color: rgba(168, 85, 247, 0.12);
    --el-tag-border-color: rgba(168, 85, 247, 0.25);
    --el-tag-text-color: #{$accent-purple};
    font-size: 11px;
  }
}

.clue-actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid rgba(0, 0, 0, 0.2);
}

// Bottom filter bar
.filter-bar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 32px;
  padding: 14px 20px !important;
}

.filter-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.filter-title {
  font-size: 13px;
  color: $text-secondary;
  white-space: nowrap;
  font-weight: 500;
}

.type-toggles {
  display: flex;
  gap: 6px;
}

.type-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 20px;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid $border-color;
  transition: all 0.2s ease;
  user-select: none;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
  }

  &.active {
    background: rgba(79, 70, 229, 0.12);
    border-color: rgba(79, 70, 229, 0.4);

    .toggle-label {
      color: $text-primary;
    }
  }

  .toggle-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .toggle-label {
    font-size: 12px;
    color: $text-secondary;
    transition: color 0.2s;
  }
}

.threshold-section {
  flex: 1;
  min-width: 200px;

  .threshold-slider {
    flex: 1;
    --el-slider-main-bg-color: #{$accent-purple};
    --el-slider-runway-bg-color: #{$border-color};
  }

  .threshold-value {
    font-size: 13px;
    font-weight: 600;
    color: $accent-purple;
    font-variant-numeric: tabular-nums;
    min-width: 52px;
    text-align: right;
  }
}
</style>
