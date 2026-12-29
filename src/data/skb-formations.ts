import { skbExam, skbTopics } from './skb.ts'
import { pengadaanExam, pengadaanTitle, pengadaanTopics } from './skb-pengadaan.ts'
import type { SkbFormation } from './skb-pack.ts'
import { polhutPack } from './skb-polhut.ts'
import { peradilanPack } from './skb-peradilan.ts'
import { tahananPack } from './skb-tahanan.ts'
import { imigrasiPack } from './skb-imigrasi.ts'
import { auditorPack } from './skb-auditor.ts'
import { perawatPack } from './skb-perawat.ts'

export const skbPacks = [polhutPack, peradilanPack, tahananPack, imigrasiPack, auditorPack, perawatPack]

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
  ...skbPacks.map(pack => pack.formation),
]

export function formationForTopic(topicId: string) {
  return skbFormations.find(formation => formation.topics.some(topic => topic.id === topicId))
}

export type { SkbFormation }
