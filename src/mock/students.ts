import type { StudentProfile, LearningPath } from '@/types'

export const mockStudents: StudentProfile[] = [
  {
    id: 's001', name: '李小明', masteryLevel: 78,
    weakPoints: ['递归', '平衡二叉树', '图的遍历'],
    strongPoints: ['时间复杂度', '线性表', '栈与队列'],
    studyHours: 45, completionRate: 82,
    scores: { '算法基础': 88, '线性结构': 92, '树形结构': 72, '图结构': 65, '排序算法': 80, '查找': 75 },
  },
  {
    id: 's002', name: '王芳芳', masteryLevel: 85,
    weakPoints: ['哈希表', '图结构'],
    strongPoints: ['二叉树', '排序算法', '递归', '时间复杂度'],
    studyHours: 62, completionRate: 91,
    scores: { '算法基础': 92, '线性结构': 88, '树形结构': 95, '图结构': 70, '排序算法': 90, '查找': 72 },
  },
  {
    id: 's003', name: '张伟', masteryLevel: 65,
    weakPoints: ['树的遍历', '递归', '快速排序', '深度优先搜索'],
    strongPoints: ['线性表', '栈'],
    studyHours: 28, completionRate: 55,
    scores: { '算法基础': 68, '线性结构': 80, '树形结构': 55, '图结构': 50, '排序算法': 62, '查找': 60 },
  },
  {
    id: 's004', name: '赵敏', masteryLevel: 92,
    weakPoints: ['平衡二叉树'],
    strongPoints: ['所有排序算法', '图的遍历', '递归', '树的遍历'],
    studyHours: 80, completionRate: 96,
    scores: { '算法基础': 95, '线性结构': 94, '树形结构': 90, '图结构': 88, '排序算法': 96, '查找': 92 },
  },
  {
    id: 's005', name: '刘磊', masteryLevel: 72,
    weakPoints: ['空间复杂度', '归并排序', '广度优先搜索'],
    strongPoints: ['大O记号', '二叉搜索树'],
    studyHours: 38, completionRate: 70,
    scores: { '算法基础': 82, '线性结构': 75, '树形结构': 78, '图结构': 60, '排序算法': 68, '查找': 70 },
  },
]

export const mockLearningPaths: LearningPath[] = [
  {
    id: 'lp001',
    title: '递归与分治强化路径',
    description: '针对递归理解薄弱的同学，从基础递归到分治策略逐步提升',
    estimatedTime: 180,
    difficulty: 'medium',
    nodes: [
      { id: 'lpn001', knowledgeId: 'k008', name: '复习：栈的概念', type: 'review', duration: 15, completed: true, order: 1 },
      { id: 'lpn002', knowledgeId: 'k010', name: '理解递归调用栈', type: 'video', duration: 30, completed: true, order: 2 },
      { id: 'lpn003', knowledgeId: 'k010', name: '递归练习题', type: 'exercise', duration: 25, completed: false, order: 3 },
      { id: 'lpn004', knowledgeId: 'k013', name: '树的递归遍历', type: 'video', duration: 35, completed: false, order: 4 },
      { id: 'lpn005', knowledgeId: 'k018', name: '快速排序分治思想', type: 'video', duration: 30, completed: false, order: 5 },
      { id: 'lpn006', knowledgeId: 'k018', name: '快排代码实现练习', type: 'exercise', duration: 25, completed: false, order: 6 },
      { id: 'lpn007', knowledgeId: 'k019', name: '归并排序', type: 'reading', duration: 20, completed: false, order: 7 },
    ],
  },
  {
    id: 'lp002',
    title: '图论基础突破路径',
    description: '系统学习图的基本概念、存储方式和遍历算法',
    estimatedTime: 150,
    difficulty: 'hard',
    nodes: [
      { id: 'lpn008', knowledgeId: 'k015', name: '图的基本概念', type: 'video', duration: 25, completed: true, order: 1 },
      { id: 'lpn009', knowledgeId: 'k015', name: '图的存储方式', type: 'reading', duration: 20, completed: true, order: 2 },
      { id: 'lpn010', knowledgeId: 'k016', name: 'DFS深度优先搜索', type: 'video', duration: 30, completed: false, order: 3 },
      { id: 'lpn011', knowledgeId: 'k017', name: 'BFS广度优先搜索', type: 'video', duration: 30, completed: false, order: 4 },
      { id: 'lpn012', knowledgeId: 'k016', name: 'DFS/BFS练习', type: 'exercise', duration: 25, completed: false, order: 5 },
      { id: 'lpn013', knowledgeId: 'k015', name: '综合测试', type: 'exercise', duration: 20, completed: false, order: 6 },
    ],
  },
  {
    id: 'lp003',
    title: '树结构全面掌握路径',
    description: '从二叉树到平衡树全面掌握树形数据结构',
    estimatedTime: 200,
    difficulty: 'medium',
    nodes: [
      { id: 'lpn014', knowledgeId: 'k011', name: '二叉树定义与性质', type: 'video', duration: 25, completed: true, order: 1 },
      { id: 'lpn015', knowledgeId: 'k013', name: '前中后序遍历', type: 'video', duration: 35, completed: true, order: 2 },
      { id: 'lpn016', knowledgeId: 'k013', name: '遍历练习', type: 'exercise', duration: 30, completed: true, order: 3 },
      { id: 'lpn017', knowledgeId: 'k012', name: '二叉搜索树', type: 'video', duration: 30, completed: false, order: 4 },
      { id: 'lpn018', knowledgeId: 'k014', name: '平衡二叉树(AVL)', type: 'video', duration: 40, completed: false, order: 5 },
      { id: 'lpn019', knowledgeId: 'k014', name: '旋转操作练习', type: 'exercise', duration: 20, completed: false, order: 6 },
      { id: 'lpn020', knowledgeId: 'k011', name: '树结构综合测试', type: 'exercise', duration: 20, completed: false, order: 7 },
    ],
  },
]

export const mockClassStudents = [
  { id: 's001', name: '李小明', avgScore: 78, attendance: 95, activeIndex: 72 },
  { id: 's002', name: '王芳芳', avgScore: 85, attendance: 98, activeIndex: 88 },
  { id: 's003', name: '张伟', avgScore: 65, attendance: 78, activeIndex: 45 },
  { id: 's004', name: '赵敏', avgScore: 92, attendance: 100, activeIndex: 95 },
  { id: 's005', name: '刘磊', avgScore: 72, attendance: 88, activeIndex: 60 },
  { id: 's006', name: '孙丽', avgScore: 80, attendance: 92, activeIndex: 75 },
  { id: 's007', name: '周杰', avgScore: 68, attendance: 82, activeIndex: 50 },
  { id: 's008', name: '吴倩', avgScore: 88, attendance: 96, activeIndex: 82 },
  { id: 's009', name: '郑浩', avgScore: 75, attendance: 90, activeIndex: 65 },
  { id: 's010', name: '钱静', avgScore: 82, attendance: 94, activeIndex: 78 },
]
