import type { ExamConfig } from '../types.ts'
import { skbExam, skbTopics, type SkbTopic } from './skb.ts'
import { pengadaanExam, pengadaanTitle, pengadaanTopics } from './skb-pengadaan.ts'

type SkbFormation = {
  id: string
  title: string
  description: string
  exam: ExamConfig
  topics: SkbTopic[]
  additional?: {title: string; components: {name: string; weight: number}[]}
}

export const skbFormations: SkbFormation[] = [
  {
    id: 'komputer',
    title: 'Pranata Komputer Ahli Pertama',
    description: skbExam.description,
    exam: skbExam,
    topics: skbTopics,
  },
  {
    id: 'pengadaan',
    title: pengadaanTitle,
    description: 'Persiapan kompetensi teknis pengadaan untuk formasi KKP.',
    exam: pengadaanExam,
    topics: pengadaanTopics,
    additional: {
      title: 'Komponen SKB KKP TA 2026',
      components: [
        {name: 'CAT BKN', weight: 50},
        {name: 'Potensi dan Kepribadian Karakter', weight: 10},
        {name: 'Situational Judgement Test (SJT)', weight: 20},
        {name: 'Tes IQ', weight: 20},
      ],
    },
  },
]

export function formationForTopic(topicId: string) {
  return skbFormations.find(formation => formation.topics.some(topic => topic.id === topicId))
}

export type { SkbFormation }
