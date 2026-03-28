export const dashboardStats = {
  totalCourses: 156,
  totalVideoDuration: 12480,
  processedResources: 1832,
  generatedGraphs: 89,
  highQualityRate: 94.6,
  todayAlerts: 3,
  runningTasks: 12,
  pendingTasks: 28,
}

export const taskTrend = [
  { date: '03-22', completed: 12, failed: 1, pending: 5 },
  { date: '03-23', completed: 18, failed: 2, pending: 3 },
  { date: '03-24', completed: 15, failed: 0, pending: 8 },
  { date: '03-25', completed: 22, failed: 1, pending: 4 },
  { date: '03-26', completed: 28, failed: 3, pending: 6 },
  { date: '03-27', completed: 20, failed: 1, pending: 2 },
  { date: '03-28', completed: 16, failed: 0, pending: 7 },
]

export const dataTypeDistribution = [
  { name: '课程视频', value: 456 },
  { name: 'PPT课件', value: 312 },
  { name: '字幕文件', value: 428 },
  { name: '教师讲稿', value: 189 },
  { name: '练习文档', value: 247 },
  { name: '其他资源', value: 200 },
]

export const moduleStatus = [
  { name: '数据接入', status: 'running', load: 78 },
  { name: '多模态预处理', status: 'running', load: 65 },
  { name: '知识提取', status: 'running', load: 82 },
  { name: '视觉线索识别', status: 'running', load: 71 },
  { name: '情感识别', status: 'idle', load: 12 },
  { name: '时间戳对齐', status: 'running', load: 55 },
  { name: '图谱生成', status: 'running', load: 90 },
  { name: '知识存储', status: 'running', load: 45 },
]

export const recentAlerts = [
  { id: 1, type: 'warning', message: '课程"操作系统原理"视频转码任务超时', time: '10分钟前' },
  { id: 2, type: 'success', message: '课程"数据结构与算法"图谱生成完毕', time: '25分钟前' },
  { id: 3, type: 'info', message: '系统模型配置已更新，新模型将在下次任务中生效', time: '1小时前' },
  { id: 4, type: 'warning', message: 'OCR识别服务负载较高，排队任务12个', time: '2小时前' },
  { id: 5, type: 'success', message: '知识图谱版本v2.3.1发布成功', time: '3小时前' },
]
