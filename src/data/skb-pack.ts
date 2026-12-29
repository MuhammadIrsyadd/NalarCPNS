import type { ExamConfig } from '../types.ts'
import type { SkbTopic } from './skb.ts'

export type SkbFormation = {
  id: string
  title: string
  description: string
  exam: ExamConfig
  topics: SkbTopic[]
  additional?: {title: string; components: {name: string; weight: number}[]}
}

type Options = [string, string, string, string, string]
type Case = [prompt: string, answer: 1 | 2 | 3 | 4 | 5, explanation: string]
export type CaseSet = [options: Options, ...cases: Case[]]
export type Item = [prompt: string, answer: string, alternatives: [string, string, string, string], explanation: string]
export type TopicQuestions = {examples: Item[]; tryout: Item[]}

type Lesson = {
  id: string
  title: string
  summary: string
  sections: [title: string, body: string][]
  tips: string[]
  examples: CaseSet
  tryout: CaseSet[]
}

function expandCases([options, ...cases]: CaseSet): Item[] {
  return cases.map(([prompt, answer, explanation]) => {
    const alternatives = options.filter((_, index) => index !== answer - 1) as Item[2]
    return [prompt, options[answer - 1], alternatives, explanation]
  })
}

export function defineSkbPack(id: string, title: string, description: string, lessons: Lesson[]) {
  const topics = lessons.map<SkbTopic>(lesson => ({
    id: id + '-' + lesson.id,
    title: lesson.title,
    summary: lesson.summary,
    sections: lesson.sections.map(([title, body]) => ({title, body})),
    tips: lesson.tips,
    tryoutCount: lesson.tryout.reduce((count, [, ...cases]) => count + cases.length, 0),
  }))
  const bank: Record<string, TopicQuestions> = Object.fromEntries(lessons.map((lesson, index) => [
    topics[index].id,
    {examples: expandCases(lesson.examples), tryout: lesson.tryout.flatMap(expandCases)},
  ]))
  const exam: ExamConfig = {
    id: 'skb-' + id,
    name: 'SKB ' + title,
    description,
    minutes: 90,
    quotas: {twk: 0, tiu: 0, tkp: 0, psiko: 0, skb: topics.reduce((count, topic) => count + topic.tryoutCount, 0)},
  }
  const formation: SkbFormation = {id, title, description, topics, exam}
  return {formation, bank}
}
