<template>
  <header class="topbar">
    <div class="topbar-left">
      <el-icon
        class="collapse-btn"
        :size="20"
        @click="appStore.toggleSidebar"
      >
        <Fold v-if="!appStore.sidebarCollapsed" />
        <Expand v-else />
      </el-icon>
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item v-if="route.meta.title">
          {{ route.meta.title }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="topbar-right">
      <div class="search-box">
        <el-input
          v-model="searchText"
          placeholder="搜索知识点、课程、功能..."
          prefix-icon="Search"
          size="small"
          clearable
          style="width: 240px"
        />
      </div>
      <el-badge :value="3" :max="99" class="notify-badge">
        <el-icon :size="18" class="topbar-icon"><Bell /></el-icon>
      </el-badge>
      <el-icon :size="18" class="topbar-icon"><Setting /></el-icon>
      <el-dropdown trigger="click">
        <div class="user-area">
          <el-avatar :size="30" class="user-avatar">
            {{ appStore.userName.charAt(0) }}
          </el-avatar>
          <span class="user-name">{{ appStore.userName }}</span>
          <el-icon :size="12"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>个人中心</el-dropdown-item>
            <el-dropdown-item>系统设置</el-dropdown-item>
            <el-dropdown-item divided>退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const appStore = useAppStore()
const searchText = ref('')
</script>

<style lang="scss" scoped>
.topbar {
  height: $topbar-height;
  min-height: $topbar-height;
  background: $topbar-bg;
  border-bottom: 1px solid $border-color;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  backdrop-filter: blur(12px);
}

.topbar-left {
  display: flex;
  align-items: center;
  gap: 16px;

  .collapse-btn {
    cursor: pointer;
    color: $text-secondary;
    transition: color 0.3s;
    &:hover {
      color: $accent-cyan;
    }
  }

  :deep(.el-breadcrumb__inner) {
    color: $text-secondary !important;
    &.is-link:hover {
      color: $accent-cyan !important;
    }
  }

  :deep(.el-breadcrumb__separator) {
    color: $text-muted !important;
  }
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.topbar-icon {
  color: $text-secondary;
  cursor: pointer;
  transition: color 0.3s;
  &:hover {
    color: $accent-cyan;
  }
}

.notify-badge {
  :deep(.el-badge__content) {
    background: $accent-red;
    border: none;
  }
}

.user-area {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: background 0.3s;

  &:hover {
    background: #f3f4f6;
  }

  .user-avatar {
    background: $gradient-primary;
    color: #fff;
    font-size: 14px;
  }

  .user-name {
    color: $text-primary;
    font-size: 13px;
  }

  .el-icon {
    color: $text-muted;
  }
}
</style>
