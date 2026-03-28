<template>
  <div class="page-container build-overview">
    <header class="page-header">
      <h2>图谱构建流水线</h2>
      <p>智教先锋 · 多模态知识图谱全链路构建总览</p>
    </header>

    <!-- Build Statistics -->
    <section class="stat-grid">
      <div
        v-for="(card, idx) in statCards"
        :key="card.label"
        class="stat-card stat-card--overview"
        :style="{ animationDelay: `${idx * 80}ms` }"
      >
        <div class="stat-card__icon" :style="{ background: card.iconBg }">
          <el-icon :size="22"><component :is="card.icon" /></el-icon>
        </div>
        <div class="stat-card__body">
          <span class="stat-card__value glow-text">{{ card.value }}</span>
          <span class="stat-card__label">{{ card.label }}</span>
        </div>
      </div>
    </section>

    <!-- Pipeline -->
    <section class="chart-card pipeline-section">
      <div class="chart-title">
        <span><i class="dot" />构建流水线</span>
        <el-tag size="small" effect="dark" round :type="pipelineStatusTag.type">
          {{ pipelineStatusTag.label }}
        </el-tag>
      </div>

      <div class="pipeline-track">
        <template v-for="(stage, idx) in stages" :key="stage.name">
          <div
            class="stage-card"
            :class="[`stage--${stage.status}`]"
          >
            <div class="stage-card__header">
              <div class="stage-card__icon-wrap" :class="`icon--${stage.status}`">
                <el-icon :size="20"><component :is="stage.icon" /></el-icon>
              </div>
              <span class="stage-card__step">{{ String(idx + 1).padStart(2, '0') }}</span>
            </div>
            <div class="stage-card__name">{{ stage.name }}</div>
            <div class="stage-card__desc">{{ stage.description }}</div>
            <div class="stage-card__progress-track">
              <div
                class="stage-card__progress-fill"
                :class="`fill--${stage.status}`"
                :style="{ width: `${stage.progress}%` }"
              />
            </div>
            <div class="stage-card__footer">
              <span class="stage-card__status-badge" :class="`badge--${stage.status}`">
                {{ statusLabels[stage.status] }}
              </span>
              <span class="stage-card__percent">{{ stage.progress }}%</span>
            </div>
          </div>

          <div
            v-if="idx < stages.length - 1"
            class="pipeline-connector"
            :class="{
              'connector--active': stage.status === 'completed' || stage.status === 'running',
              'connector--completed': stage.status === 'completed' && stages[idx + 1].status !== 'idle',
            }"
          >
            <div class="connector-line" />
            <div class="connector-arrow" />
          </div>
        </template>
      </div>
    </section>

    <!-- Recent Activity -->
    <section class="chart-card activity-section">
      <div class="chart-title">
        <span><i class="dot" style="background: #a855f7; box-shadow: 0 0 8px #a855f7;" />最近构建活动</span>
        <el-tag size="small" effect="dark" round>近 24h</el-tag>
      </div>
      <ul class="activity-list">
        <li
          v-for="item in activityLog"
          :key="item.id"
          class="activity-item"
        >
          <span class="activity-item__dot" :class="`dot--${item.type}`" />
          <div class="activity-item__body">
            <p class="activity-item__msg">{{ item.message }}</p>
            <span class="activity-item__time">{{ item.time }}</span>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'
import {
  Upload,
  Monitor,
  MagicStick,
  Connection,
  View,
  Mic,
  Timer,
  Share,
  Coin,
  DataLine,
  SetUp,
  TrendCharts,
} from '@element-plus/icons-vue'

type StageStatus = 'idle' | 'running' | 'completed' | 'error'

interface PipelineStage {
  name: string
  status: StageStatus
  progress: number
  description: string
  icon: typeof Upload
}

const statusLabels: Record<StageStatus, string> = {
  idle: '等待中',
  running: '运行中',
  completed: '已完成',
  error: '异常',
}

const stages = reactive<PipelineStage[]>([
  { name: '数据接入',     status: 'completed', progress: 100, description: '多模态教学数据统一接入',     icon: Upload },
  { name: '多模态预处理', status: 'completed', progress: 100, description: '视频转码、PPT解析、文本清洗', icon: Monitor },
  { name: '知识提取',     status: 'running',   progress: 82,  description: 'NLP实体识别与概念抽取',       icon: MagicStick },
  { name: '关系抽取',     status: 'running',   progress: 65,  description: '知识点关系与层次构建',        icon: Connection },
  { name: '视觉线索识别', status: 'running',   progress: 71,  description: 'PPT/板书重点标注检测',        icon: View },
  { name: '情感识别',     status: 'idle',      progress: 0,   description: '语音语调与表情分析',          icon: Mic },
  { name: '时间戳对齐',   status: 'idle',      progress: 0,   description: '多模态时间轴精准对齐',        icon: Timer },
  { name: '图谱生成',     status: 'idle',      progress: 0,   description: '多模态知识图谱融合生成',      icon: Share },
  { name: '存储发布',     status: 'idle',      progress: 0,   description: '图谱版本管理与发布',          icon: Upload },
])

const statCards = [
  { label: '知识节点总数', value: '1,240',  icon: Coin,        iconBg: 'linear-gradient(135deg, #4f46e5 0%, #00e5ff 100%)' },
  { label: '关系边数',     value: '3,860',  icon: DataLine,    iconBg: 'linear-gradient(135deg, #a855f7 0%, #4f46e5 100%)' },
  { label: '已处理课程',   value: '89',     icon: SetUp,       iconBg: 'linear-gradient(135deg, #00c48c 0%, #00e5a0 100%)' },
  { label: '完成率',       value: '87.5%',  icon: TrendCharts, iconBg: 'linear-gradient(135deg, #ff8c00 0%, #ffb347 100%)' },
]

const pipelineStatusTag = computed(() => {
  const hasRunning = stages.some(s => s.status === 'running')
  const hasError = stages.some(s => s.status === 'error')
  if (hasError) return { label: '存在异常', type: 'danger' as const }
  if (hasRunning) return { label: '构建中', type: 'warning' as const }
  return { label: '就绪', type: 'success' as const }
})

const activityLog = [
  { id: 1, type: 'success', message: '数据接入阶段完成 — 已导入 326 个教学资源文件',        time: '2 分钟前' },
  { id: 2, type: 'success', message: '多模态预处理完成 — 视频转码 48 个，PPT 解析 112 份',   time: '18 分钟前' },
  { id: 3, type: 'info',    message: '知识提取进行中 — 已识别 1,240 个实体节点',              time: '35 分钟前' },
  { id: 4, type: 'warning', message: '关系抽取模型推理延迟升高 (avg 420ms → 680ms)',          time: '1 小时前' },
  { id: 5, type: 'info',    message: '视觉线索识别启动 — 正在处理第 3 批课堂录像帧',          time: '1.5 小时前' },
]
</script>

<style scoped lang="scss">
.build-overview {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

// ---- Stat Grid ----
.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.stat-card--overview {
  display: flex;
  align-items: center;
  gap: 14px;
  animation: fadeInUp 0.5s ease both;

  .stat-card__icon {
    flex-shrink: 0;
    width: 44px;
    height: 44px;
    border-radius: $radius-md;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  }

  .stat-card__body {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .stat-card__value {
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.5px;
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
  }

  .stat-card__label {
    font-size: 12px;
    color: $text-secondary;
    white-space: nowrap;
  }
}

// ---- Pipeline Section ----
.pipeline-section {
  overflow: hidden;
}

.pipeline-track {
  display: flex;
  flex-wrap: wrap;
  gap: 0;
  align-items: center;
  padding: 8px 0 4px;
}

// ---- Stage Card ----
.stage-card {
  position: relative;
  width: 152px;
  flex-shrink: 0;
  background: $gradient-card;
  border: 1px solid $border-color;
  border-radius: $radius-md;
  padding: 16px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
  }

  &.stage--completed {
    border-color: rgba($accent-green, 0.5);

    &:hover {
      box-shadow: 0 8px 28px rgba($accent-green, 0.12);
    }
  }

  &.stage--running {
    border-color: rgba($accent-cyan, 0.5);
    animation: pulse-border 2.4s ease-in-out infinite;

    &:hover {
      box-shadow: 0 8px 28px rgba($accent-cyan, 0.15);
    }
  }

  &.stage--error {
    border-color: rgba($accent-red, 0.5);

    &:hover {
      box-shadow: 0 8px 28px rgba($accent-red, 0.12);
    }
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__icon-wrap {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: $text-secondary;
    background: rgba(255, 255, 255, 0.04);
    transition: all 0.3s;

    &.icon--completed {
      background: rgba($accent-green, 0.15);
      color: $accent-green;
      box-shadow: 0 0 10px rgba($accent-green, 0.2);
    }

    &.icon--running {
      background: rgba($accent-cyan, 0.15);
      color: $accent-cyan;
      box-shadow: 0 0 10px rgba($accent-cyan, 0.25);
      animation: icon-glow-cyan 2s ease-in-out infinite;
    }

    &.icon--error {
      background: rgba($accent-red, 0.15);
      color: $accent-red;
      box-shadow: 0 0 10px rgba($accent-red, 0.2);
    }
  }

  &__step {
    font-size: 11px;
    color: $text-muted;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  &__name {
    font-size: 14px;
    font-weight: 600;
    color: $text-primary;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__desc {
    font-size: 11px;
    color: $text-secondary;
    line-height: 1.5;
    min-height: 34px;
  }

  &__progress-track {
    height: 4px;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 2px;
    overflow: hidden;
  }

  &__progress-fill {
    height: 100%;
    border-radius: 2px;
    transition: width 1s cubic-bezier(0.22, 1, 0.36, 1);

    &.fill--completed {
      background: $accent-green;
      box-shadow: 0 0 6px rgba($accent-green, 0.4);
    }

    &.fill--running {
      background: $gradient-primary;
      box-shadow: 0 0 8px rgba($accent-cyan, 0.35);
      animation: shimmer 2s linear infinite;
      background-size: 200% 100%;
    }

    &.fill--error {
      background: $accent-red;
      box-shadow: 0 0 6px rgba($accent-red, 0.4);
    }

    &.fill--idle {
      background: rgba(255, 255, 255, 0.08);
    }
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__status-badge {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 10px;

    &.badge--completed {
      background: rgba($accent-green, 0.15);
      color: $accent-green;
    }

    &.badge--running {
      background: rgba($accent-cyan, 0.15);
      color: $accent-cyan;
    }

    &.badge--idle {
      background: rgba(255, 255, 255, 0.05);
      color: $text-muted;
    }

    &.badge--error {
      background: rgba($accent-red, 0.15);
      color: $accent-red;
    }
  }

  &__percent {
    font-size: 12px;
    font-weight: 700;
    color: $text-secondary;
    font-variant-numeric: tabular-nums;
  }
}

// ---- Pipeline Connectors ----
.pipeline-connector {
  display: flex;
  align-items: center;
  width: 36px;
  flex-shrink: 0;
  position: relative;

  .connector-line {
    flex: 1;
    height: 2px;
    background: rgba(0, 0, 0, 0.35);
    border-radius: 1px;
    transition: all 0.4s;
  }

  .connector-arrow {
    width: 0;
    height: 0;
    border-top: 5px solid transparent;
    border-bottom: 5px solid transparent;
    border-left: 7px solid rgba(0, 0, 0, 0.35);
    flex-shrink: 0;
    transition: all 0.4s;
  }

  &.connector--active {
    .connector-line {
      background: rgba($accent-cyan, 0.4);
      box-shadow: 0 0 8px rgba($accent-cyan, 0.2);
    }

    .connector-arrow {
      border-left-color: rgba($accent-cyan, 0.5);
      filter: drop-shadow(0 0 4px rgba($accent-cyan, 0.3));
    }
  }

  &.connector--completed {
    .connector-line {
      background: $accent-green;
      box-shadow: 0 0 10px rgba($accent-green, 0.3);
    }

    .connector-arrow {
      border-left-color: $accent-green;
      filter: drop-shadow(0 0 6px rgba($accent-green, 0.4));
    }
  }
}

// ---- Activity Section ----
.activity-section {
  flex-shrink: 0;
}

.activity-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 14px;
  border-radius: $radius-sm;
  background: rgba(0, 0, 0, 0.45);
  border: 1px solid transparent;
  transition: all 0.25s;

  &:hover {
    border-color: $border-color;
    background: rgba(22, 48, 88, 0.45);
  }

  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
    margin-top: 6px;

    &.dot--success {
      background: $accent-green;
      box-shadow: 0 0 8px rgba($accent-green, 0.5);
    }

    &.dot--info {
      background: $accent-cyan;
      box-shadow: 0 0 8px rgba($accent-cyan, 0.5);
    }

    &.dot--warning {
      background: $accent-orange;
      box-shadow: 0 0 8px rgba($accent-orange, 0.5);
    }

    &.dot--error {
      background: $accent-red;
      box-shadow: 0 0 8px rgba($accent-red, 0.5);
    }
  }

  &__body {
    flex: 1;
    min-width: 0;
  }

  &__msg {
    font-size: 13px;
    color: $text-primary;
    line-height: 1.6;
    margin-bottom: 2px;
  }

  &__time {
    font-size: 11px;
    color: $text-muted;
  }
}

// ---- Animations ----
@keyframes pulse-border {
  0%, 100% {
    border-color: rgba($accent-cyan, 0.3);
    box-shadow: 0 0 0 0 rgba($accent-cyan, 0);
  }
  50% {
    border-color: rgba($accent-cyan, 0.6);
    box-shadow: 0 0 16px rgba($accent-cyan, 0.08);
  }
}

@keyframes icon-glow-cyan {
  0%, 100% { box-shadow: 0 0 6px rgba($accent-cyan, 0.15); }
  50% { box-shadow: 0 0 16px rgba($accent-cyan, 0.4); }
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
