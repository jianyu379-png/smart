<template>
  <div class="side-menu-wrapper">
    <el-scrollbar>
      <el-menu
        :default-active="activeMenu"
        :collapse="appStore.sidebarCollapsed"
        :collapse-transition="false"
        router
      >
        <template v-for="group in menuConfig" :key="group.id">
          <el-sub-menu :index="group.id">
            <template #title>
              <el-icon><component :is="group.icon" /></el-icon>
              <span>{{ group.label }}</span>
            </template>
            <el-menu-item
              v-for="item in group.children"
              :key="item.id"
              :index="item.path!"
            >
              <el-icon><component :is="item.icon" /></el-icon>
              <span>{{ item.label }}</span>
            </el-menu-item>
          </el-sub-menu>
        </template>
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { menuConfig } from '@/config/menu'

const route = useRoute()
const appStore = useAppStore()

const activeMenu = computed(() => route.path)
</script>

<style lang="scss" scoped>
.side-menu-wrapper {
  flex: 1;
  overflow: hidden;

  :deep(.el-scrollbar__view) {
    padding: 8px 0;
  }

  :deep(.el-sub-menu__title) {
    height: 44px;
    line-height: 44px;
    font-size: 14px;
    padding-left: 16px !important;
  }

  :deep(.el-menu-item) {
    height: 40px;
    line-height: 40px;
    font-size: 13px;
    min-width: unset !important;
  }

  :deep(.el-sub-menu .el-menu-item) {
    padding-left: 48px !important;
  }

  :deep(.el-menu--collapse) {
    .el-sub-menu__title {
      padding-left: 20px !important;
      span {
        display: none;
      }
    }
  }

  :deep(.el-sub-menu__icon-arrow) {
    color: $text-muted;
  }
}
</style>
