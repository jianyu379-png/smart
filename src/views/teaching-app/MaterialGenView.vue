<template>
  <div class="page-container">
    <div class="page-header">
      <h2>辅导资料生成</h2>
      <p>基于知识图谱自动生成个性化辅导资料、复习提纲与练习题</p>
    </div>
    <div class="gen-grid">
      <div class="chart-card gen-type" v-for="g in genTypes" :key="g.title">
        <div class="gen-icon" :style="{background: g.color}"><el-icon :size="28"><component :is="g.icon" /></el-icon></div>
        <div class="gen-title">{{ g.title }}</div>
        <div class="gen-desc">{{ g.desc }}</div>
        <el-button type="primary" size="small" style="margin-top: 12px">开始生成</el-button>
      </div>
    </div>
    <div class="chart-card" style="margin-top: 20px">
      <div class="chart-title"><span class="dot"></span>已生成资料</div>
      <el-table :data="materials" stripe>
        <el-table-column prop="title" label="资料名称" min-width="220" />
        <el-table-column prop="type" label="类型" width="120"><template #default="{row}"><el-tag effect="plain" size="small">{{row.type}}</el-tag></template></el-table-column>
        <el-table-column prop="target" label="目标对象" width="120" />
        <el-table-column prop="pages" label="页数" width="80" align="center" />
        <el-table-column prop="time" label="生成时间" width="140" />
        <el-table-column label="操作" width="140" align="center">
          <template #default><el-button link type="primary" size="small">预览</el-button><el-button link type="success" size="small">下载</el-button></template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
const genTypes = [
  {title:'复习提纲',desc:'根据知识图谱结构自动生成章节复习大纲',icon:'Document',color:'#4f46e5'},
  {title:'练习题生成',desc:'基于知识点和难度分层自动出题',icon:'EditPen',color:'#a855f7'},
  {title:'错题集整理',desc:'根据学生画像数据整理个性化错题集',icon:'Warning',color:'#ff8c00'},
  {title:'知识卡片',desc:'生成精美知识要点卡片便于快速记忆',icon:'Postcard',color:'#00c48c'},
]
const materials = [
  {title:'数据结构-第4章复习提纲',type:'复习提纲',target:'全班',pages:8,time:'2026-03-27 16:00'},
  {title:'树形结构专项练习(中等难度)',type:'练习题',target:'张伟',pages:4,time:'2026-03-27 14:30'},
  {title:'递归与分治错题集',type:'错题集',target:'李小明',pages:6,time:'2026-03-26 20:00'},
  {title:'排序算法知识卡片',type:'知识卡片',target:'全班',pages:12,time:'2026-03-25 10:00'},
]
</script>

<style lang="scss" scoped>
.gen-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.gen-type{text-align:center;cursor:pointer;transition:all .3s;&:hover{transform:translateY(-3px);border-color:rgba(79,70,229,0.4)}}
.gen-icon{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;color:#fff;margin:0 auto 12px}
.gen-title{font-size:15px;font-weight:600;color:$text-primary}
.gen-desc{font-size:12px;color:$text-muted;margin-top:6px;line-height:1.5}
</style>
