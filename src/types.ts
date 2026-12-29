export const categories = ['twk', 'tiu', 'tkp', 'psiko'] as const
export const assessmentCategories = [...categories, 'skb'] as const
export type Category = typeof assessmentCategories[number]
export type Difficulty = 'dasar' | 'sedang' | 'sulit'
export type QuestionImage = { path: string; alt: string }
export type Option = { id: string; text: string; points: number; reason?: string; image?: QuestionImage }
export type Question = {
  id: string; category: Category; topic: string; difficulty: Difficulty
  prompt: string; options: Option[]; explanation: string; tip?: string; source?: string; version: number
  format?: 'preference' | 'digit'
  columnPair?: [number, number]
  image?: QuestionImage
  explanationImage?: QuestionImage
  scoring?: 'answer-key' | 'ungraded'
}
export type Topic = { id: string; title: string; summary: string; sections: { title: string; body: string }[]; tips: string[]; source?: string }
export type CategoryInfo = { name: string; fullName: string; description: string; icon: string; tone: string }
export type ExamConfig = {
  id: string; name: string; description: string; minutes: number
  quotas: Record<typeof categories[number], number> & {skb?: number}
  official?: boolean
}
export type Session = {
  id: string; config: ExamConfig; questions: Question[]; answers: Record<string, string>; marked: string[]
  index: number; startedAt: number; deadline: number | null; mode: 'exam' | 'practice'; version: string
}
export type Result = { session: Session; finishedAt: number }
