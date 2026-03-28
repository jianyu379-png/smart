import axios from 'axios'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
})

request.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export default request

export const dataApi = {
  getDashboardStats: () => import('@/mock/dashboard').then(m => m.dashboardStats),
  getTaskTrend: () => import('@/mock/dashboard').then(m => m.taskTrend),
  getCourses: () => import('@/mock/courses').then(m => m.mockCourses),
  getVideos: () => import('@/mock/courses').then(m => m.mockVideos),
}

export const graphApi = {
  getKnowledgeNodes: () => import('@/mock/knowledge').then(m => m.mockKnowledgeNodes),
  getGraphEdges: () => import('@/mock/knowledge').then(m => m.mockGraphEdges),
  getTimelineSegments: () => import('@/mock/timeline').then(m => m.mockTimelineSegments),
  getVisualClues: () => import('@/mock/timeline').then(m => m.mockVisualClues),
  getEmotionSegments: () => import('@/mock/timeline').then(m => m.mockEmotionSegments),
}

export const teachApi = {
  getStudents: () => import('@/mock/students').then(m => m.mockStudents),
  getLearningPaths: () => import('@/mock/students').then(m => m.mockLearningPaths),
  getClassStudents: () => import('@/mock/students').then(m => m.mockClassStudents),
}
