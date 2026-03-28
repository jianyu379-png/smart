<template>
  <div class="page-container qa-page">
    <div class="page-header">
      <h2>智能问答</h2>
      <p>基于知识图谱的智能问答系统，精准回答课程知识问题</p>
    </div>
    <div class="chat-container chart-card">
      <div class="chat-messages" ref="chatRef">
        <div v-for="msg in messages" :key="msg.id" :class="['message', msg.role]">
          <div class="msg-avatar">
            <el-icon v-if="msg.role === 'ai'" :size="20"><Service /></el-icon>
            <span v-else>我</span>
          </div>
          <div class="msg-bubble">
            <div class="msg-text" v-html="msg.content"></div>
            <div class="msg-time">{{ msg.time }}</div>
          </div>
        </div>
      </div>
      <div class="chat-input">
        <el-input v-model="inputText" placeholder="输入你的问题..." @keyup.enter="sendMessage" clearable>
          <template #append><el-button type="primary" @click="sendMessage"><el-icon><Position /></el-icon></el-button></template>
        </el-input>
        <div class="quick-questions">
          <span class="qq-label">快捷提问：</span>
          <el-tag v-for="q in quickQuestions" :key="q" size="small" effect="plain" class="qq-tag" @click="inputText = q">{{ q }}</el-tag>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
const inputText = ref('')
const chatRef = ref<HTMLElement>()
const quickQuestions = ['什么是时间复杂度？', '递归和迭代的区别？', '快速排序的平均复杂度？']
const messages = reactive([
  { id: 1, role: 'ai', content: '你好！我是智教先锋的智能问答助手。我可以基于课程知识图谱回答你的问题，请问有什么想了解的吗？', time: '09:00' },
  { id: 2, role: 'user', content: '什么是时间复杂度？', time: '09:01' },
  { id: 3, role: 'ai', content: '<b>时间复杂度</b>是衡量算法运行时间随输入规模增长的变化趋势，常用<b>大O记号</b>表示。<br><br>📌 <b>关联知识点：</b>大O记号、空间复杂度、递归<br>📖 <b>首次出现：</b>第1讲 03:20<br>⭐ <b>重要度：</b>95分（核心概念）', time: '09:01' },
  { id: 4, role: 'user', content: '快速排序的时间复杂度是多少？', time: '09:02' },
  { id: 5, role: 'ai', content: '<b>快速排序</b>的时间复杂度分析：<br><br>• 平均情况：<b>O(n log n)</b><br>• 最坏情况：<b>O(n²)</b>（当每次选取的基准元素为最大或最小值）<br>• 最好情况：<b>O(n log n)</b><br><br>📌 快排是基于分治策略的排序算法，被标记为<span style="color:#ff4757">考试重点</span>。<br>📖 详见第6讲 10:00-25:00', time: '09:02' },
])
let msgId = 6
const sendMessage = () => {
  if (!inputText.value.trim()) return
  messages.push({ id: msgId++, role: 'user', content: inputText.value, time: new Date().toLocaleTimeString().slice(0, 5) })
  const q = inputText.value
  inputText.value = ''
  setTimeout(() => {
    messages.push({ id: msgId++, role: 'ai', content: `关于"${q}"，根据知识图谱分析，这是一个涉及多个关联概念的问题。建议结合课程第4讲和第5讲的内容进行复习。<br><br>📌 相关知识点已在图谱中标记。`, time: new Date().toLocaleTimeString().slice(0, 5) })
  }, 800)
}
</script>

<style lang="scss" scoped>
.qa-page { display: flex; flex-direction: column; }
.chat-container { flex: 1; display: flex; flex-direction: column; min-height: 0; }
.chat-messages { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
.message {
  display: flex; gap: 12px; max-width: 80%;
  &.user { align-self: flex-end; flex-direction: row-reverse; }
  &.ai { align-self: flex-start; }
}
.msg-avatar {
  width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; font-size: 13px; font-weight: 600;
  .user & { background: $gradient-primary; color: #fff; }
  .ai & { background: rgba(168, 85, 247, 0.2); color: $accent-purple; }
}
.msg-bubble {
  padding: 12px 16px; border-radius: 12px; font-size: 13px; line-height: 1.7;
  .user & { background: rgba(79, 70, 229, 0.15); border: 1px solid rgba(79, 70, 229, 0.3); color: $text-primary; }
  .ai & { background: rgba(0, 0, 0, 0.6); border: 1px solid $border-color; color: $text-primary; }
}
.msg-time { font-size: 11px; color: $text-muted; margin-top: 6px; }
.chat-input {
  padding: 16px 20px; border-top: 1px solid $border-color;
  :deep(.el-input-group__append) { background: $primary-color; border-color: $primary-color; }
}
.quick-questions { margin-top: 8px; }
.qq-label { font-size: 12px; color: $text-muted; }
.qq-tag { cursor: pointer; margin: 0 4px; &:hover { color: $accent-cyan; border-color: $accent-cyan; } }
</style>
