import type { Question } from '../types.ts'
import { accuracyQuestions, cognitiveQuestions } from './psychotest-questions.ts'
import { workPreferencePairs } from './work-preferences.ts'

export const kraepelinColumnLength = 5
export const psychotestModes = [
  {
    id: 'kognitif', subtest: 'kognitif', name: 'Kemampuan Kognitif', count: 50, minutes: 20,
    description: 'Latihan penalaran verbal, numerik, logika, pola, dan visual-spasial.',
    instructions: 'Pilih satu jawaban per soal. Kunci dan pembahasan tersedia setelah sesi selesai.',
  },
  {
    id: 'sikap-kerja', subtest: 'sikap-kerja', name: 'Inventori Sikap Kerja', count: 225, minutes: 45,
    description: 'Pilih satu dari dua pernyataan yang paling menggambarkan cara kerjamu.',
    instructions: 'Pilih A atau B pada setiap pasangan untuk lanjut. Hasil latihan menampilkan jumlah pasangan yang diisi dan waktu pengerjaan.',
  },
  {
    id: 'ketelitian-cepat', subtest: 'ketelitian-cepat', name: 'Ketelitian & Logika Cepat', count: 20, minutes: 10,
    description: 'Cocokkan kode dan simbol, lalu tarik kesimpulan dari soal logika singkat.',
    instructions: 'Pilih satu jawaban per soal. Hasil menunjukkan nilai, akurasi, dan kecepatan.',
  },
  {
    id: 'hitung-berantai', subtest: 'ketelitian-cepat', name: 'Hitung Berantai', count: 20, minutes: 10,
    description: 'Gunakan angka satuan hasil sebelumnya untuk melanjutkan hitungan.',
    instructions: 'Misalnya, 13 + 8 menghasilkan 1 sebagai angka satuan. Langkah berikutnya dimulai dari 1, sehingga 1 + 7 menghasilkan 8.',
  },
  {
    id: 'kraepelin', subtest: 'ketelitian-cepat', name: 'Kraepelin', count: 20, minutes: 10,
    description: 'Jumlahkan dua angka yang bersebelahan dalam kolom.',
    instructions: 'Kerjakan dari bawah ke atas. Jika angka yang bersebelahan adalah 8 dan 7, tulis 5 karena 8 + 7 = 15. Untuk isian berikutnya, jumlahkan 7 dengan angka di atasnya.',
  },
] as const

export type PsychotestMode = typeof psychotestModes[number]

export function psychotestHref(id: string) {
  const mode = psychotestModes.find(mode => mode.id === id)
  return mode ? '#/materi/psiko/' + mode.subtest : undefined
}

const preferenceQuestions: Question[] = workPreferencePairs.map(([first, second], index) => ({
  id: 'psiko-sikap-kerja-' + (index + 1),
  category: 'psiko', topic: 'sikap-kerja', difficulty: 'dasar', format: 'preference',
  prompt: 'Pernyataan mana yang lebih menggambarkan cara kerjamu?',
  options: [
    {id: 'a', text: first, points: 0},
    {id: 'b', text: second, points: 0},
  ],
  explanation: '', version: 1,
}))

function digitQuestion(topic: string, index: number, left: number, right: number, prompt: string): Question {
  const sum = left + right
  return {
    id: 'psiko-' + topic + '-' + (index + 1),
    category: 'psiko', topic, difficulty: 'dasar', format: 'digit',
    prompt,
    options: Array.from({length: 10}, (_, digit) => ({id: String(digit), text: String(digit), points: digit === sum % 10 ? 1 : 0})),
    explanation: `${left} + ${right} = ${sum}. Angka satuannya ${sum % 10}.`,
    version: 1,
  }
}

export function psychotestQuestions(mode: PsychotestMode, random = Math.random): Question[] {
  if (mode.id === 'kognitif') return cognitiveQuestions
  if (mode.id === 'ketelitian-cepat') return accuracyQuestions
  if (mode.id === 'sikap-kerja') return preferenceQuestions

  const length = kraepelinColumnLength
  const digit = () => 1 + Math.floor(random() * 9)
  const items: Question[] = []
  for (let group = 0; group < mode.count / length; group++) {
    if (mode.id === 'kraepelin') {
      const digits = Array.from({length: length + 1}, digit)
      for (let step = 0; step < length; step++) {
        const left = digits[step], right = digits[step + 1]
        items.push({
          ...digitQuestion(mode.id, items.length, left, right, `Kolom ${group + 1} · ${left} + ${right}`),
          columnPair: [left, right],
        })
      }
    } else {
      const start = 10 + digit()
      const addends = Array.from({length}, digit)
      let previous = start
      for (let step = 0; step < length; step++) {
        const next = addends[step]
        const sequence = addends.slice(0, step + 1).join(' → ')
        items.push(digitQuestion(mode.id, items.length, previous, next,
          `Rangkaian ${group + 1} · Langkah ${step + 1}/${length}\nMulai dari ${start}. Tambahkan berurutan: ${sequence}.\nIsi angka satuan pada langkah ini.`))
        previous = (previous + next) % 10
      }
    }
  }
  return items
}
