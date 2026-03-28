<template>
  <div class="page-container learning-path-page">
    <header class="page-header">
      <h2>学习路径推荐</h2>
      <p>基于知识图谱与学情分析，为学生智能规划个性化学习路径</p>
    </header>

    <!-- Path Selector Cards -->
    <section class="path-selector">
      <div
        v-for="path in learningPaths"
        :key="path.id"
        class="path-card"
        :class="{ 'path-card--active': selectedPathId === path.id }"
        @click="selectedPathId = path.id"
      >
        <div class="path-card__header">
          <span class="path-card__title">{{ path.title }}</span>
          <el-tag
            size="small"
            effect="dark"
            round
            :type="difficultyTagType(path.difficulty)"
          >
            {{ difficultyLabel(path.difficulty) }}
          </el-tag>
        </div>
        <p class="path-card__desc">{{ path.description }}</p>
        <div class="path-card__meta">
          <span class="meta-item">
            <el-icon><Clock /></el-icon>
            {{ path.estimatedTime }} 分钟
          </span>
          <span class="meta-item">
            <el-icon><List /></el-icon>
            {{ path.nodes.length }} 个步骤
          </span>
        </div>
        <div class="path-card__progress">
          <div class="progress-bar">
            <div
              class="progress-bar__fill"
              :style="{ width: `${getProgress(path)}%` }"
            />
          </div>
          <span class="progress-label">{{ getProgress(path) }}% 已完成</span>
        </div>
        <div v-if="selectedPathId === path.id" class="path-card__indicator" />
      </div>
    </section>

    <!-- Path Detail Flow -->
    <section v-if="selectedPath" class="chart-card flow-section">
      <div class="chart-title">
        <span><i class="dot" />学习路径流程 · {{ selectedPath.title }}</span>
        <el-tag size="small" effect="dark" round>
          {{ completedCount }} / {{ selectedPath.nodes.length }} 已完成
        </el-tag>
      </div>

      <div class="flow-timeline">
        <div
          v-for="(node, idx) in selectedPath.nodes"
          :key="node.id"
          class="flow-node"
          :class="{
            'flow-node--completed': node.completed,
            'flow-node--current': isCurrentNode(node, idx),
            'flow-node--upcoming': !node.completed && !isCurrentNode(node, idx),
          }"
        >
          <div class="flow-node__connector">
            <div class="connector-line connector-line--top" v-if="idx > 0" />
            <div class="connector-dot">
              <el-icon v-if="node.completed" :size="16"><CircleCheckFilled /></el-icon>
              <span v-else-if="isCurrentNode(node, idx)" class="dot-pulse" />
              <span v-else class="dot-empty" />
            </div>
            <div
              class="connector-line connector-line--bottom"
              v-if="idx < selectedPath.nodes.length - 1"
            />
          </div>

          <div class="flow-node__card">
            <div class="flow-node__order">
              步骤 {{ node.order }}
            </div>
            <div class="flow-node__body">
              <div class="flow-node__icon" :class="`type--${node.type}`">
                <el-icon :size="18">
                  <component :is="typeIcon(node.type)" />
                </el-icon>
              </div>
              <div class="flow-node__info">
                <span class="flow-node__name">{{ node.name }}</span>
                <div class="flow-node__tags">
                  <el-tag size="small" effect="plain" round>
                    {{ typeLabel(node.type) }}
                  </el-tag>
                  <span class="flow-node__duration">
                    <el-icon :size="12"><Clock /></el-icon>
                    {{ node.duration }} min
                  </span>
                </div>
              </div>
              <div class="flow-node__status">
                <el-tag
                  v-if="node.completed"
                  size="small"
                  effect="dark"
                  type="success"
                  round
                >
                  已完成
                </el-tag>
                <el-tag
                  v-else-if="isCurrentNode(node, idx)"
                  size="small"
                  effect="dark"
                  type="warning"
                  round
                >
                  进行中
                </el-tag>
                <el-tag
                  v-else
                  size="small"
                  effect="plain"
                  round
                >
                  待学习
                </el-tag>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom Recommendation Sections -->
    <section class="recommend-row">
      <!-- Knowledge Points -->
      <div class="chart-card recommend-panel">
        <div class="chart-title">
          <span><i class="dot" />推荐知识点</span>
          <el-tag size="small" effect="dark" round>关联图谱</el-tag>
        </div>
        <div class="knowledge-list">
          <div
            v-for="kn in relatedKnowledge"
            :key="kn.id"
            class="knowledge-item"
          >
            <div class="knowledge-item__icon">
              <el-icon :size="16"><Connection /></el-icon>
            </div>
            <div class="knowledge-item__body">
              <span class="knowledge-item__name">{{ kn.name }}</span>
              <span class="knowledge-item__category">{{ kn.category }}</span>
            </div>
            <div class="knowledge-item__score">
              <span class="score-value">{{ kn.importance }}</span>
              <span class="score-label">重要度</span>
            </div>
          </div>
          <el-empty v-if="!relatedKnowledge.length" description="请选择学习路径" :image-size="60" />
        </div>
      </div>

      <!-- Video Clips -->
      <div class="chart-card recommend-panel">
        <div class="chart-title">
          <span><i class="dot" />推荐视频片段</span>
          <el-tag size="small" effect="dark" round>精选</el-tag>
        </div>
        <div class="video-grid">
          <div
            v-for="video in recommendedVideos"
            :key="video.id"
            class="video-card"
          >
            <div class="video-card__thumb">
              <div class="video-card__play">
                <el-icon :size="24"><VideoPlay /></el-icon>
              </div>
              <span class="video-card__duration">{{ video.duration }}</span>
            </div>
            <div class="video-card__info">
              <span class="video-card__title">{{ video.title }}</span>
              <span class="video-card__source">{{ video.source }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Exercises -->
      <div class="chart-card recommend-panel">
        <div class="chart-title">
          <span><i class="dot" />推荐练习</span>
          <el-tag size="small" effect="dark" round>强化</el-tag>
        </div>
        <div class="exercise-list">
          <div
            v-for="ex in recommendedExercises"
            :key="ex.id"
            class="exercise-item"
          >
            <div class="exercise-item__icon" :class="`diff--${ex.difficulty}`">
              <el-icon :size="16"><EditPen /></el-icon>
            </div>
            <div class="exercise-item__body">
              <span class="exercise-item__title">{{ ex.title }}</span>
              <span class="exercise-item__type">{{ ex.type }}</span>
            </div>
            <el-tag
              size="small"
              effect="dark"
              round
              :type="difficultyTagType(ex.difficulty)"
            >
              {{ difficultyLabel(ex.difficulty) }}
            </el-tag>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Clock,
  List,
  CircleCheckFilled,
  VideoPlay,
  Connection,
  EditPen,
  Reading,
  VideoCamera,
  Edit,
  RefreshRight,
} from '@element-plus/icons-vue'
import { mockLearningPaths } from '@/mock/students'
import { mockKnowledgeNodes } from '@/mock/knowledge'
import type { LearningPath, LearningPathNode } from '@/types'

const learningPaths = ref<LearningPath[]>(mockLearningPaths)
const selectedPathId = ref<string>(mockLearningPaths[0]?.id ?? '')

const selectedPath = computed(() =>
  learningPaths.value.find(p => p.id === selectedPathId.value) ?? null,
)

const completedCount = computed(() =>
  selectedPath.value?.nodes.filter(n => n.completed).length ?? 0,
)

function getProgress(path: LearningPath): number {
  if (!path.nodes.length) return 0
  const done = path.nodes.filter(n => n.completed).length
  return Math.round((done / path.nodes.length) * 100)
}

function isCurrentNode(node: LearningPathNode, idx: number): boolean {
  if (node.completed) return false
  const path = selectedPath.value
  if (!path) return false
  const firstIncomplete = path.nodes.findIndex(n => !n.completed)
  return firstIncomplete === idx
}

function difficultyLabel(d: string) {
  return { easy: '基础', medium: '中等', hard: '进阶' }[d] ?? d
}

function difficultyTagType(d: string) {
  return ({ easy: 'success', medium: 'warning', hard: 'danger' } as Record<string, string>)[d] ?? ''
}

function typeIcon(t: string) {
  return {
    video: VideoCamera,
    reading: Reading,
    exercise: Edit,
    review: RefreshRight,
  }[t] ?? Edit
}

function typeLabel(t: string) {
  return { video: '视频', reading: '阅读', exercise: '练习', review: '复习' }[t] ?? t
}

// Collect unique knowledge IDs from the selected path and look them up
const relatedKnowledge = computed(() => {
  if (!selectedPath.value) return []
  const ids = [...new Set(selectedPath.value.nodes.map(n => n.knowledgeId))]
  return ids
    .map(id => mockKnowledgeNodes.find(k => k.id === id))
    .filter(Boolean) as typeof mockKnowledgeNodes
})

// Mock recommended videos derived from the path's knowledge nodes
const recommendedVideos = computed(() => {
  if (!selectedPath.value) return []
  const knowledgeNames = relatedKnowledge.value.map(k => k.name)
  return [
    {
      id: 'v1',
      title: `${knowledgeNames[0] ?? '核心概念'}精讲`,
      duration: '12:30',
      source: '第四章 精选片段',
    },
    {
      id: 'v2',
      title: `${knowledgeNames[1] ?? '重点知识'}详解`,
      duration: '08:45',
      source: '第三章 重难点',
    },
    {
      id: 'v3',
      title: `${knowledgeNames[2] ?? '拓展内容'}实战演示`,
      duration: '15:20',
      source: '第五章 实战演练',
    },
    {
      id: 'v4',
      title: `${knowledgeNames[0] ?? '基础回顾'}易错总结`,
      duration: '06:10',
      source: '考前冲刺系列',
    },
  ]
})

// Mock recommended exercises
const recommendedExercises = computed(() => {
  if (!selectedPath.value) return []
  const knowledgeNames = relatedKnowledge.value.map(k => k.name)
  return [
    { id: 'e1', title: `${knowledgeNames[0] ?? '基础'}概念判断题`, type: '选择题', difficulty: 'easy' },
    { id: 'e2', title: `${knowledgeNames[1] ?? '进阶'}代码填空`, type: '填空题', difficulty: 'medium' },
    { id: 'e3', title: `${knowledgeNames[2] ?? '综合'}算法设计题`, type: '编程题', difficulty: 'hard' },
    { id: 'e4', title: `${knowledgeNames[0] ?? '综合'}应用分析`, type: '简答题', difficulty: 'medium' },
  ]
})
</script>

<style scoped lang="scss">
.learning-path-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

// ---- Path Selector ----
.path-selector {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
  }
}

.path-card {
  position: relative;
  padding: 20px;
  border-radius: $radius-md;
  background: $bg-card;
  border: 1.5px solid $border-color;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  overflow: hidden;

  &:hover {
    border-color: rgba($primary-color, 0.5);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  }

  &--active {
    border-color: $accent-cyan;
    background: linear-gradient(
      135deg,
      rgba($primary-color, 0.12) 0%,
      rgba($accent-cyan, 0.06) 100%
    );
    box-shadow: 0 0 20px rgba($accent-cyan, 0.15), 0 8px 24px rgba(0, 0, 0, 0.2);

    &:hover {
      border-color: $accent-cyan;
    }
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }

  &__title {
    font-size: 15px;
    font-weight: 600;
    color: $text-primary;
  }

  &__desc {
    font-size: 13px;
    color: $text-secondary;
    line-height: 1.6;
    margin-bottom: 14px;
  }

  &__meta {
    display: flex;
    gap: 16px;
    margin-bottom: 14px;
  }

  &__progress {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  &__indicator {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, $primary-color, $accent-cyan);
    border-radius: 0 0 $radius-md $radius-md;
  }
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: $text-secondary;

  .el-icon {
    color: $accent-cyan;
  }
}

.progress-bar {
  flex: 1;
  height: 6px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 3px;
  overflow: hidden;

  &__fill {
    height: 100%;
    border-radius: 3px;
    background: linear-gradient(90deg, $primary-color, $accent-cyan);
    transition: width 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  }
}

.progress-label {
  font-size: 12px;
  font-weight: 600;
  color: $accent-cyan;
  white-space: nowrap;
}

// ---- Flow Timeline ----
.flow-section {
  overflow: visible;
}

.flow-timeline {
  display: flex;
  flex-direction: column;
  padding: 8px 0;
}

.flow-node {
  display: flex;
  gap: 0;
  min-height: 80px;

  &__connector {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 40px;
    flex-shrink: 0;
    position: relative;
  }

  &__card {
    flex: 1;
    margin-left: 8px;
    margin-bottom: 4px;
    padding: 14px 18px;
    border-radius: $radius-md;
    background: rgba(0, 0, 0, 0.5);
    border: 1px solid transparent;
    transition: all 0.3s;
  }

  &__order {
    font-size: 11px;
    color: $text-secondary;
    margin-bottom: 8px;
    font-weight: 600;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  &__body {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  &__icon {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: #fff;

    &.type--video {
      background: linear-gradient(135deg, $primary-color, $accent-cyan);
    }
    &.type--reading {
      background: linear-gradient(135deg, $accent-purple, #4f46e5);
    }
    &.type--exercise {
      background: linear-gradient(135deg, $accent-orange, #ffb347);
    }
    &.type--review {
      background: linear-gradient(135deg, $accent-green, #00e5a0);
    }
  }

  &__info {
    flex: 1;
    min-width: 0;
  }

  &__name {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 6px;
  }

  &__tags {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  &__duration {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-size: 12px;
    color: $text-secondary;
  }

  &__status {
    flex-shrink: 0;
  }

  // ---- States ----
  &--completed {
    .flow-node__card {
      border-color: rgba($accent-green, 0.25);
      background: rgba($accent-green, 0.06);
    }
    .connector-dot {
      background: $accent-green;
      color: #fff;
      box-shadow: 0 0 10px rgba($accent-green, 0.5);
    }
    .connector-line {
      background: $accent-green;
    }
  }

  &--current {
    .flow-node__card {
      border-color: rgba($accent-cyan, 0.5);
      background: linear-gradient(
        135deg,
        rgba($primary-color, 0.1) 0%,
        rgba($accent-cyan, 0.06) 100%
      );
      box-shadow: 0 4px 16px rgba($accent-cyan, 0.12);
    }
    .connector-dot {
      background: rgba($accent-cyan, 0.15);
      border: 2px solid $accent-cyan;
      box-shadow: 0 0 14px rgba($accent-cyan, 0.5);
    }
    .connector-line--top {
      background: $accent-green;
    }
    .connector-line--bottom {
      background: rgba(0, 0, 0, 0.3);
    }
  }

  &--upcoming {
    .flow-node__card {
      border-color: transparent;
      opacity: 0.7;
    }
    .connector-dot {
      background: rgba(0, 0, 0, 0.4);
      border: 2px solid rgba(0, 0, 0, 0.5);
    }
    .connector-line {
      background: rgba(0, 0, 0, 0.3);
    }
  }
}

.connector-line {
  width: 2px;
  flex: 1;
  transition: background 0.3s;

  &--top {
    min-height: 12px;
  }

  &--bottom {
    min-height: 12px;
  }
}

.connector-dot {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  z-index: 1;
  transition: all 0.3s;
}

.dot-pulse {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: $accent-cyan;
  animation: pulse-dot 1.8s infinite;
}

.dot-empty {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.5);
}

@keyframes pulse-dot {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.4);
    opacity: 0.6;
  }
}

// ---- Recommend Row ----
.recommend-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
}

.recommend-panel {
  min-height: 200px;
}

// ---- Knowledge List ----
.knowledge-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.knowledge-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid transparent;
  transition: all 0.25s;

  &:hover {
    border-color: $border-color;
    background: rgba(22, 48, 88, 0.5);
  }

  &__icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: linear-gradient(135deg, rgba($accent-purple, 0.2), rgba($primary-color, 0.15));
    display: flex;
    align-items: center;
    justify-content: center;
    color: $accent-purple;
    flex-shrink: 0;
  }

  &__body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  &__name {
    font-size: 13px;
    font-weight: 600;
    color: $text-primary;
  }

  &__category {
    font-size: 11px;
    color: $text-secondary;
  }

  &__score {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex-shrink: 0;

    .score-value {
      font-size: 16px;
      font-weight: 700;
      color: $accent-cyan;
      line-height: 1.2;
    }

    .score-label {
      font-size: 10px;
      color: $text-secondary;
    }
  }
}

// ---- Video Grid ----
.video-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
}

.video-card {
  border-radius: 8px;
  overflow: hidden;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.25s;

  &:hover {
    border-color: $border-color;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);

    .video-card__play {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
  }

  &__thumb {
    position: relative;
    height: 80px;
    background: linear-gradient(
      135deg,
      rgba($primary-color, 0.3) 0%,
      rgba($accent-purple, 0.2) 50%,
      rgba($accent-cyan, 0.15) 100%
    );
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__play {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.8);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba($primary-color, 0.85);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    opacity: 0.7;
    transition: all 0.3s;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }

  &__duration {
    position: absolute;
    bottom: 6px;
    right: 8px;
    font-size: 11px;
    font-weight: 600;
    color: #fff;
    background: rgba(0, 0, 0, 0.55);
    padding: 2px 6px;
    border-radius: 4px;
  }

  &__info {
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__title {
    font-size: 12px;
    font-weight: 600;
    color: $text-primary;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__source {
    font-size: 11px;
    color: $text-secondary;
  }
}

// ---- Exercise List ----
.exercise-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.exercise-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.25s;

  &:hover {
    border-color: $border-color;
    background: rgba(22, 48, 88, 0.5);
  }

  &__icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: #fff;

    &.diff--easy {
      background: linear-gradient(135deg, $accent-green, #00e5a0);
    }
    &.diff--medium {
      background: linear-gradient(135deg, $accent-orange, #ffb347);
    }
    &.diff--hard {
      background: linear-gradient(135deg, $accent-red, #ff6b81);
    }
  }

  &__body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  &__title {
    font-size: 13px;
    font-weight: 600;
    color: $text-primary;
  }

  &__type {
    font-size: 11px;
    color: $text-secondary;
  }
}
</style>
