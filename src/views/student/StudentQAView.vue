<template>
  <div class="page-container qa-page">
    <div class="page-header">
      <h2>智能问答助手</h2>
      <p>有任何课程疑问，都可以向AI助手提问</p>
    </div>
    <div class="chat-container chart-card">
      <div class="chat-messages">
        <div v-for="msg in messages" :key="msg.id" :class="['message', msg.role]">
          <div class="msg-avatar">
            <el-icon v-if="msg.role==='ai'" :size="18"><Service /></el-icon>
            <span v-else>我</span>
          </div>
          <div class="msg-bubble">{{ msg.content }}</div>
        </div>
      </div>
      <div class="chat-input">
        <el-input v-model="inputText" placeholder="输入你的问题..." @keyup.enter="send">
          <template #append><el-button type="primary" @click="send"><el-icon><Position /></el-icon></el-button></template>
        </el-input>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
const inputText = ref('')
const messages = reactive([
  {id:1,role:'ai',content:'你好！我是你的学习助手。关于数据结构课程有什么问题都可以问我哦~'},
  {id:2,role:'user',content:'二叉树的中序遍历是什么顺序？'},
  {id:3,role:'ai',content:'中序遍历的访问顺序是：左子树 → 根节点 → 右子树。对于二叉搜索树，中序遍历会得到一个有序序列。建议回看第4讲 15:00-30:00 的内容，老师讲得很详细。'},
])
let mid=4
const send = () => {
  if(!inputText.value.trim()) return
  messages.push({id:mid++,role:'user',content:inputText.value})
  const q=inputText.value; inputText.value=''
  setTimeout(()=>messages.push({id:mid++,role:'ai',content:`关于"${q}"，这是一个很好的问题。根据知识图谱分析，建议你先复习相关前置知识点，然后观看对应视频片段。`}),600)
}
</script>

<style lang="scss" scoped>
.qa-page{display:flex;flex-direction:column}
.chat-container{flex:1;display:flex;flex-direction:column;min-height:0}
.chat-messages{flex:1;overflow-y:auto;padding:20px;display:flex;flex-direction:column;gap:14px}
.message{display:flex;gap:10px;max-width:75%;&.user{align-self:flex-end;flex-direction:row-reverse}&.ai{align-self:flex-start}}
.msg-avatar{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;
  .user &{background:$gradient-primary;color:#fff}
  .ai &{background:rgba(168,85,247,0.2);color:$accent-purple}
}
.msg-bubble{padding:10px 14px;border-radius:10px;font-size:13px;line-height:1.6;
  .user &{background:rgba(79,70,229,0.15);color:$text-primary;border:1px solid rgba(79,70,229,0.3)}
  .ai &{background:rgba(0,0,0,0.6);color:$text-primary;border:1px solid $border-color}
}
.chat-input{padding:14px;border-top:1px solid $border-color;
  :deep(.el-input-group__append){background:$primary-color;border-color:$primary-color}
}
</style>
