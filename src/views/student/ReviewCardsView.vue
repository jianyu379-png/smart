<template>
  <div class="page-container">
    <div class="page-header">
      <h2>我的复习卡片</h2>
      <p>基于知识图谱自动生成的知识要点复习卡片</p>
    </div>
    <div class="cards-grid">
      <div class="review-card chart-card" v-for="(card,idx) in cards" :key="idx" :class="{flipped: card.flipped}" @click="card.flipped=!card.flipped">
        <div class="card-front">
          <div class="card-category" :style="{color: card.color}">{{ card.category }}</div>
          <div class="card-question">{{ card.question }}</div>
          <div class="card-hint">点击翻转查看答案</div>
        </div>
        <div class="card-back">
          <div class="card-answer">{{ card.answer }}</div>
          <div class="card-difficulty">
            难度：<el-rate v-model="card.difficulty" :max="5" disabled size="small" />
          </div>
        </div>
      </div>
    </div>
    <div style="text-align: center; margin-top: 20px">
      <el-button type="primary" size="large">生成更多卡片</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
const cards = reactive([
  {category:'算法基础',question:'什么是时间复杂度？如何用大O记号表示？',answer:'时间复杂度衡量算法运行时间随输入规模增长的变化趋势。T(n)=O(f(n))表示存在常数C和n₀，当n>n₀时T(n)≤C·f(n)。',difficulty:2,color:'#4f46e5',flipped:false},
  {category:'线性结构',question:'栈和队列的主要区别是什么？',answer:'栈是后进先出(LIFO)，只在栈顶操作；队列是先进先出(FIFO)，一端入队另一端出队。',difficulty:1,color:'#00e5ff',flipped:false},
  {category:'树形结构',question:'二叉树的前序、中序、后序遍历顺序分别是？',answer:'前序：根-左-右；中序：左-根-右；后序：左-右-根。已知前序+中序（或后序+中序）可唯一确定二叉树。',difficulty:3,color:'#a855f7',flipped:false},
  {category:'排序算法',question:'快速排序的核心思想是什么？',answer:'基于分治策略：选择基准元素，将数组分为小于和大于基准的两部分，递归排序。平均O(nlogn)，最坏O(n²)。',difficulty:3,color:'#00c48c',flipped:false},
  {category:'图结构',question:'DFS和BFS分别使用什么数据结构实现？',answer:'DFS使用栈（或递归调用栈）；BFS使用队列。两者时间复杂度均为O(V+E)。',difficulty:2,color:'#ff8c00',flipped:false},
  {category:'算法基础',question:'什么是递归？递归需要满足什么条件？',answer:'递归是函数直接或间接调用自身。需要满足：1)基准条件(终止条件)；2)递推关系(逐步趋向基准条件)。',difficulty:2,color:'#4f46e5',flipped:false},
])
</script>

<style lang="scss" scoped>
.cards-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}
.review-card{min-height:200px;cursor:pointer;perspective:1000px;position:relative;transition:transform .3s;
  &:hover{transform:translateY(-4px)}
}
.card-front,.card-back{padding:20px}
.card-back{display:none}
.flipped .card-front{display:none}
.flipped .card-back{display:block}
.card-category{font-size:12px;font-weight:600;margin-bottom:12px}
.card-question{font-size:16px;font-weight:600;color:$text-primary;line-height:1.6;margin-bottom:16px}
.card-hint{font-size:12px;color:$text-muted;text-align:center}
.card-answer{font-size:14px;color:$text-secondary;line-height:1.7;margin-bottom:16px}
.card-difficulty{font-size:12px;color:$text-muted;display:flex;align-items:center;gap:8px}
</style>
