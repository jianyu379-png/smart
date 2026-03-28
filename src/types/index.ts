export interface Course {
  id: string
  name: string
  subject: string
  teacher: string
  videoCount: number
  totalDuration: number
  status: 'processing' | 'completed' | 'pending'
  createdAt: string
  coverUrl?: string
}

export interface VideoResource {
  id: string
  courseId: string
  title: string
  duration: number
  status: 'uploaded' | 'processing' | 'completed' | 'failed'
  progress: number
  thumbnailUrl?: string
  createdAt: string
}

export interface KnowledgeNode {
  id: string
  name: string
  type: 'concept' | 'principle' | 'method' | 'example' | 'formula'
  category: string
  importance: number
  emphasisScore: number
  emotionScore: number
  firstAppearTime: number
  frequency: number
  chapter: string
  description: string
  relatedNodes: string[]
  sources: SourceEvidence[]
}

export interface SourceEvidence {
  type: 'video' | 'subtitle' | 'ppt'
  content: string
  timestamp?: number
  pageNumber?: number
}

export interface GraphEdge {
  source: string
  target: string
  relation: string
  weight: number
}

export interface TimelineSegment {
  id: string
  startTime: number
  endTime: number
  knowledgePoints: string[]
  emphasisLevel: number
  emotionLabel: string
  transcript: string
}

export interface VisualClue {
  id: string
  frameTime: number
  type: 'underline' | 'circle' | 'highlight' | 'redText' | 'pointer'
  content: string
  ocrText: string
  relatedKnowledge: string[]
  confidence: number
  status: 'confirmed' | 'pending' | 'rejected'
}

export interface EmotionSegment {
  id: string
  startTime: number
  endTime: number
  emotionType: 'neutral' | 'emphasis' | 'excited' | 'calm' | 'questioning'
  intensity: number
  transcript: string
  relatedKnowledge: string[]
}

export interface StudentProfile {
  id: string
  name: string
  avatar?: string
  masteryLevel: number
  weakPoints: string[]
  strongPoints: string[]
  studyHours: number
  completionRate: number
  scores: Record<string, number>
}

export interface LearningPath {
  id: string
  title: string
  description: string
  nodes: LearningPathNode[]
  estimatedTime: number
  difficulty: 'easy' | 'medium' | 'hard'
}

export interface LearningPathNode {
  id: string
  knowledgeId: string
  name: string
  type: 'video' | 'reading' | 'exercise' | 'review'
  duration: number
  completed: boolean
  order: number
}

export interface MenuItem {
  id: string
  label: string
  icon?: string
  path?: string
  children?: MenuItem[]
}

export interface PipelineStage {
  id: string
  name: string
  status: 'idle' | 'running' | 'completed' | 'error'
  progress: number
  description: string
  icon: string
}
