import type { TimelineSegment, VisualClue, EmotionSegment } from '@/types'

export const mockTimelineSegments: TimelineSegment[] = [
  { id: 't001', startTime: 0, endTime: 180, knowledgePoints: ['k001'], emphasisLevel: 60, emotionLabel: 'calm', transcript: '今天我们来讲时间复杂度的基本概念……' },
  { id: 't002', startTime: 180, endTime: 420, knowledgePoints: ['k001', 'k003'], emphasisLevel: 85, emotionLabel: 'emphasis', transcript: '大O记号是描述算法复杂度最重要的工具，大家一定要记住……' },
  { id: 't003', startTime: 420, endTime: 600, knowledgePoints: ['k003'], emphasisLevel: 92, emotionLabel: 'excited', transcript: '我再强调一遍，这里考试必考！大O的定义是……' },
  { id: 't004', startTime: 600, endTime: 900, knowledgePoints: ['k001', 'k003'], emphasisLevel: 70, emotionLabel: 'neutral', transcript: '我们来看几个例子，分析一下这些代码的时间复杂度……' },
  { id: 't005', startTime: 900, endTime: 1200, knowledgePoints: ['k001'], emphasisLevel: 78, emotionLabel: 'emphasis', transcript: '常见的时间复杂度排序：O(1) < O(logn) < O(n) < O(nlogn) < O(n²)……' },
  { id: 't006', startTime: 1200, endTime: 1500, knowledgePoints: ['k002'], emphasisLevel: 55, emotionLabel: 'calm', transcript: '接下来我们看空间复杂度，它的分析方法类似……' },
  { id: 't007', startTime: 1500, endTime: 1800, knowledgePoints: ['k002', 'k001'], emphasisLevel: 65, emotionLabel: 'neutral', transcript: '时间和空间往往是需要权衡的，以空间换时间是常见策略……' },
  { id: 't008', startTime: 1800, endTime: 2100, knowledgePoints: ['k010'], emphasisLevel: 88, emotionLabel: 'emphasis', transcript: '递归的时间复杂度分析，大家要用递推公式来求……' },
  { id: 't009', startTime: 2100, endTime: 2400, knowledgePoints: ['k010', 'k001'], emphasisLevel: 95, emotionLabel: 'excited', transcript: '主定理！这个一定要背下来，非常重要！' },
  { id: 't010', startTime: 2400, endTime: 2700, knowledgePoints: ['k001'], emphasisLevel: 50, emotionLabel: 'calm', transcript: '我们做一下课后总结，今天主要讲了……' },
]

export const mockVisualClues: VisualClue[] = [
  { id: 'vc001', frameTime: 200, type: 'redText', content: '时间复杂度 T(n)', ocrText: '时间复杂度 T(n) = O(f(n))', relatedKnowledge: ['k001', 'k003'], confidence: 0.96, status: 'confirmed' },
  { id: 'vc002', frameTime: 350, type: 'underline', content: '大O记号定义', ocrText: 'T(n) = O(f(n)) 当且仅当存在常数C和n₀', relatedKnowledge: ['k003'], confidence: 0.92, status: 'confirmed' },
  { id: 'vc003', frameTime: 480, type: 'circle', content: '考试重点标记', ocrText: '★考试必考', relatedKnowledge: ['k003'], confidence: 0.88, status: 'confirmed' },
  { id: 'vc004', frameTime: 720, type: 'highlight', content: '复杂度比较表', ocrText: 'O(1) < O(logn) < O(n) < O(nlogn) < O(n²) < O(2ⁿ)', relatedKnowledge: ['k001'], confidence: 0.94, status: 'confirmed' },
  { id: 'vc005', frameTime: 950, type: 'pointer', content: '教师手势指向', ocrText: '注意这里的循环嵌套', relatedKnowledge: ['k001'], confidence: 0.78, status: 'pending' },
  { id: 'vc006', frameTime: 1100, type: 'redText', content: '空间复杂度公式', ocrText: 'S(n) = O(f(n))', relatedKnowledge: ['k002'], confidence: 0.91, status: 'confirmed' },
  { id: 'vc007', frameTime: 1500, type: 'underline', content: '权衡策略', ocrText: '以空间换时间', relatedKnowledge: ['k001', 'k002'], confidence: 0.85, status: 'pending' },
  { id: 'vc008', frameTime: 1900, type: 'circle', content: '递归公式', ocrText: 'T(n) = 2T(n/2) + O(n)', relatedKnowledge: ['k010', 'k001'], confidence: 0.93, status: 'confirmed' },
  { id: 'vc009', frameTime: 2200, type: 'redText', content: '主定理', ocrText: 'Master Theorem', relatedKnowledge: ['k010', 'k001'], confidence: 0.97, status: 'confirmed' },
  { id: 'vc010', frameTime: 2500, type: 'highlight', content: '总结重点', ocrText: '本节重点：大O记号、主定理、常见复杂度', relatedKnowledge: ['k001', 'k003', 'k010'], confidence: 0.90, status: 'rejected' },
]

export const mockEmotionSegments: EmotionSegment[] = [
  { id: 'e001', startTime: 0, endTime: 180, emotionType: 'calm', intensity: 0.3, transcript: '今天我们来讲时间复杂度的基本概念', relatedKnowledge: ['k001'] },
  { id: 'e002', startTime: 180, endTime: 420, emotionType: 'emphasis', intensity: 0.7, transcript: '大O记号是描述算法复杂度最重要的工具', relatedKnowledge: ['k003'] },
  { id: 'e003', startTime: 420, endTime: 600, emotionType: 'excited', intensity: 0.92, transcript: '这里考试必考！大O的定义是...', relatedKnowledge: ['k003'] },
  { id: 'e004', startTime: 600, endTime: 900, emotionType: 'neutral', intensity: 0.35, transcript: '我们来看几个例子', relatedKnowledge: ['k001'] },
  { id: 'e005', startTime: 900, endTime: 1200, emotionType: 'emphasis', intensity: 0.75, transcript: '常见的时间复杂度排序', relatedKnowledge: ['k001'] },
  { id: 'e006', startTime: 1200, endTime: 1500, emotionType: 'calm', intensity: 0.25, transcript: '空间复杂度的分析方法类似', relatedKnowledge: ['k002'] },
  { id: 'e007', startTime: 1500, endTime: 1800, emotionType: 'neutral', intensity: 0.4, transcript: '时间和空间的权衡', relatedKnowledge: ['k001', 'k002'] },
  { id: 'e008', startTime: 1800, endTime: 2100, emotionType: 'emphasis', intensity: 0.82, transcript: '递归的时间复杂度分析', relatedKnowledge: ['k010'] },
  { id: 'e009', startTime: 2100, endTime: 2400, emotionType: 'excited', intensity: 0.95, transcript: '主定理！这个一定要背下来！', relatedKnowledge: ['k010', 'k001'] },
  { id: 'e010', startTime: 2400, endTime: 2700, emotionType: 'calm', intensity: 0.2, transcript: '课后总结', relatedKnowledge: ['k001'] },
]
