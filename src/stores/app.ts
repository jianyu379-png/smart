import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)
  const currentRole = ref<'admin' | 'teacher' | 'student'>('admin')
  const userName = ref('张教授')
  const userAvatar = ref('')

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function setRole(role: 'admin' | 'teacher' | 'student') {
    currentRole.value = role
  }

  return {
    sidebarCollapsed,
    currentRole,
    userName,
    userAvatar,
    toggleSidebar,
    setRole,
  }
})
