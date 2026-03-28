import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/dashboard',
    children: [
      // ===== 数据中心 =====
      { path: 'dashboard', name: 'Dashboard', component: () => import('@/views/data-center/DashboardView.vue'), meta: { title: '数据总览' } },
      { path: 'data/course-import', name: 'CourseImport', component: () => import('@/views/data-center/CourseImportView.vue'), meta: { title: '课程数据接入' } },
      { path: 'data/video-upload', name: 'VideoUpload', component: () => import('@/views/data-center/VideoUploadView.vue'), meta: { title: '视频上传' } },
      { path: 'data/doc-upload', name: 'DocUpload', component: () => import('@/views/data-center/DocUploadView.vue'), meta: { title: 'PPT/文档上传' } },
      { path: 'data/subtitle-import', name: 'SubtitleImport', component: () => import('@/views/data-center/SubtitleImportView.vue'), meta: { title: '字幕/讲稿导入' } },
      { path: 'data/task-list', name: 'TaskList', component: () => import('@/views/data-center/TaskListView.vue'), meta: { title: '数据任务列表' } },
      { path: 'data/clean-result', name: 'CleanResult', component: () => import('@/views/data-center/CleanResultView.vue'), meta: { title: '数据清洗结果' } },
      { path: 'data/text-align', name: 'TextAlign', component: () => import('@/views/data-center/TextAlignView.vue'), meta: { title: '文本对齐中心' } },

      // ===== 图谱构建 =====
      { path: 'build/overview', name: 'BuildOverview', component: () => import('@/views/graph-build/BuildOverviewView.vue'), meta: { title: '构建总览' } },
      { path: 'build/extraction', name: 'KnowledgeExtraction', component: () => import('@/views/graph-build/KnowledgeExtractionView.vue'), meta: { title: '知识提取' } },
      { path: 'build/fusion', name: 'KnowledgeFusion', component: () => import('@/views/graph-build/KnowledgeFusionView.vue'), meta: { title: '知识融合' } },
      { path: 'build/storage', name: 'KnowledgeStorage', component: () => import('@/views/graph-build/KnowledgeStorageView.vue'), meta: { title: '知识存储' } },
      { path: 'build/visual-clue', name: 'VisualClue', component: () => import('@/views/graph-build/VisualClueView.vue'), meta: { title: '视觉线索识别' } },
      { path: 'build/emotion', name: 'EmotionRecognition', component: () => import('@/views/graph-build/EmotionRecognitionView.vue'), meta: { title: '情感识别' } },
      { path: 'build/timestamp', name: 'TimestampAlign', component: () => import('@/views/graph-build/TimestampAlignView.vue'), meta: { title: '时间戳对齐' } },
      { path: 'build/graph-gen', name: 'GraphGeneration', component: () => import('@/views/graph-build/GraphGenerationView.vue'), meta: { title: '多模态图谱生成' } },

      // ===== 图谱交互 =====
      { path: 'graph/browser', name: 'GraphBrowser', component: () => import('@/views/graph-interact/GraphBrowserView.vue'), meta: { title: '图谱浏览器' } },
      { path: 'graph/timeline', name: 'TimelineAnalysis', component: () => import('@/views/graph-interact/TimelineAnalysisView.vue'), meta: { title: '时间轴联动分析' } },
      { path: 'graph/node/:id?', name: 'NodeDetail', component: () => import('@/views/graph-interact/NodeDetailView.vue'), meta: { title: '节点详情' } },
      { path: 'graph/relation', name: 'RelationExplore', component: () => import('@/views/graph-interact/RelationExploreView.vue'), meta: { title: '关系探索' } },
      { path: 'graph/search', name: 'SemanticSearch', component: () => import('@/views/graph-interact/SemanticSearchView.vue'), meta: { title: '语义搜索' } },
      { path: 'graph/qa', name: 'SmartQA', component: () => import('@/views/graph-interact/SmartQAView.vue'), meta: { title: '智能问答' } },

      // ===== 知识管理 =====
      { path: 'km/ontology', name: 'OntologyManage', component: () => import('@/views/knowledge-manage/OntologyManageView.vue'), meta: { title: '本体管理' } },
      { path: 'km/entity', name: 'EntityManage', component: () => import('@/views/knowledge-manage/EntityManageView.vue'), meta: { title: '实体管理' } },
      { path: 'km/relation', name: 'RelationManage', component: () => import('@/views/knowledge-manage/RelationManageView.vue'), meta: { title: '关系管理' } },
      { path: 'km/attribute', name: 'AttributeManage', component: () => import('@/views/knowledge-manage/AttributeManageView.vue'), meta: { title: '属性管理' } },
      { path: 'km/version', name: 'VersionManage', component: () => import('@/views/knowledge-manage/VersionManageView.vue'), meta: { title: '版本管理' } },
      { path: 'km/trace', name: 'KnowledgeTrace', component: () => import('@/views/knowledge-manage/KnowledgeTraceView.vue'), meta: { title: '知识溯源' } },
      { path: 'km/permission', name: 'PermissionManage', component: () => import('@/views/knowledge-manage/PermissionManageView.vue'), meta: { title: '权限管理' } },

      // ===== 教学应用 =====
      { path: 'teach/graph-analysis', name: 'GraphAnalysis', component: () => import('@/views/teaching-app/GraphAnalysisView.vue'), meta: { title: '智能图分析' } },
      { path: 'teach/ai-assistant', name: 'AIAssistant', component: () => import('@/views/teaching-app/AIAssistantView.vue'), meta: { title: 'AI教学助手' } },
      { path: 'teach/auto-grade', name: 'AutoGrade', component: () => import('@/views/teaching-app/AutoGradeView.vue'), meta: { title: '智能批改' } },
      { path: 'teach/smart-search', name: 'SmartSearch', component: () => import('@/views/teaching-app/SmartSearchView.vue'), meta: { title: '智能检索' } },
      { path: 'teach/student-profile', name: 'StudentProfile', component: () => import('@/views/teaching-app/StudentProfileView.vue'), meta: { title: '学生画像' } },
      { path: 'teach/learning-path', name: 'LearningPath', component: () => import('@/views/teaching-app/LearningPathView.vue'), meta: { title: '学习路径推荐' } },
      { path: 'teach/material-gen', name: 'MaterialGen', component: () => import('@/views/teaching-app/MaterialGenView.vue'), meta: { title: '辅导资料生成' } },
      { path: 'teach/feedback', name: 'TeachingFeedback', component: () => import('@/views/teaching-app/TeachingFeedbackView.vue'), meta: { title: '智能教学反馈' } },

      // ===== 教师工作台 =====
      { path: 'teacher/courses', name: 'TeacherCourses', component: () => import('@/views/teacher/TeacherCoursesView.vue'), meta: { title: '我的课程' } },
      { path: 'teacher/review', name: 'ClassReview', component: () => import('@/views/teacher/ClassReviewView.vue'), meta: { title: '课堂复盘' } },
      { path: 'teacher/blind-spot', name: 'BlindSpot', component: () => import('@/views/teacher/BlindSpotView.vue'), meta: { title: '知识盲点分析' } },
      { path: 'teacher/report', name: 'TeachReport', component: () => import('@/views/teacher/TeachReportView.vue'), meta: { title: '教学报告' } },
      { path: 'teacher/homework', name: 'HomeworkFeedback', component: () => import('@/views/teacher/HomeworkFeedbackView.vue'), meta: { title: '作业反馈' } },
      { path: 'teacher/class-profile', name: 'ClassProfile', component: () => import('@/views/teacher/ClassProfileView.vue'), meta: { title: '班级画像' } },

      // ===== 学生学习端 =====
      { path: 'student/graph', name: 'StudentGraph', component: () => import('@/views/student/StudentGraphView.vue'), meta: { title: '我的课程图谱' } },
      { path: 'student/key-points', name: 'KeyPoints', component: () => import('@/views/student/KeyPointsView.vue'), meta: { title: '我的重点难点' } },
      { path: 'student/review-cards', name: 'ReviewCards', component: () => import('@/views/student/ReviewCardsView.vue'), meta: { title: '我的复习卡片' } },
      { path: 'student/my-path', name: 'MyLearningPath', component: () => import('@/views/student/MyLearningPathView.vue'), meta: { title: '个性化学习路径' } },
      { path: 'student/qa', name: 'StudentQA', component: () => import('@/views/student/StudentQAView.vue'), meta: { title: '智能问答助手' } },
      { path: 'student/progress', name: 'StudyProgress', component: () => import('@/views/student/StudyProgressView.vue'), meta: { title: '学习进度报告' } },

      // ===== 平台管理 =====
      { path: 'admin/users', name: 'UserManage', component: () => import('@/views/admin/UserManageView.vue'), meta: { title: '用户与角色' } },
      { path: 'admin/org', name: 'OrgManage', component: () => import('@/views/admin/OrgManageView.vue'), meta: { title: '机构管理' } },
      { path: 'admin/api', name: 'APICenter', component: () => import('@/views/admin/APICenterView.vue'), meta: { title: 'API接口中心' } },
      { path: 'admin/log', name: 'SystemLog', component: () => import('@/views/admin/SystemLogView.vue'), meta: { title: '系统日志' } },
      { path: 'admin/vis-config', name: 'VisConfig', component: () => import('@/views/admin/VisConfigView.vue'), meta: { title: '可视化配置' } },
      { path: 'admin/model-config', name: 'ModelConfig', component: () => import('@/views/admin/ModelConfigView.vue'), meta: { title: '模型配置' } },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
