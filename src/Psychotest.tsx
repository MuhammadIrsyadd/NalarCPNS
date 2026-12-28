import { Fragment } from 'react'
import { ArrowRight, Brain, Clock3, ListChecks, ScanLine, UsersRound, type LucideIcon } from 'lucide-react'
import { Breadcrumb, DigitInput, PageHeading } from './components.tsx'
import { kraepelinColumnLength, psychotestHref, psychotestModes, type PsychotestMode } from './data/psychotest.ts'
import type { Session } from './types.ts'

const subtestIcons: Record<PsychotestMode['subtest'], LucideIcon> = {
  kognitif: Brain, 'sikap-kerja': UsersRound, 'ketelitian-cepat': ScanLine,
}

export function PsychotestCards() {
  return <section aria-labelledby="psychotest-subtests">
    <div className="section-heading"><h2 id="psychotest-subtests">Subtes Psikotes</h2></div>
    <div className="psychotest-grid">
      {psychotestModes.filter(mode => mode.id === mode.subtest).map(mode => {
        const Icon = subtestIcons[mode.subtest]
        return <article key={mode.id} className="card exam-card">
          <div className="exam-card-top"><div className="exam-icon"><Icon size={23}/></div></div>
          <h3>{mode.name}</h3>
          <p>{mode.subtest === 'ketelitian-cepat' ? 'Latih logika cepat, Hitung Berantai, dan Kraepelin.' : mode.description}</p>
          <div className="exam-meta">
            <span><ListChecks size={16}/>{mode.count} {mode.id === 'sikap-kerja' ? 'pasangan' : 'soal'}</span>
            <span><Clock3 size={16}/>{mode.minutes} menit</span>
          </div>
          <a className="button primary full" href={psychotestHref(mode.id)} aria-label={'Buka ' + mode.name}>Buka subtes <ArrowRight size={17}/></a>
        </article>
      })}
    </div>
  </section>
}

export function PsychotestSetup({subtest, active, onStart}: {
  subtest: PsychotestMode['subtest']; active: Session|null; onStart: (mode: PsychotestMode) => void
}) {
  const modes = psychotestModes.filter(mode => mode.subtest === subtest)
  return <>
    <Breadcrumb items={[{name:'Materi',href:'#/materi'},{name:'Psikotes',href:'#/materi/psiko'},{name:modes[0].name}]}/>
    <PageHeading title={modes[0].name} actions={active&&modes.some(mode=>mode.id===active.config.id)
      ?<a className="button secondary" href="#/ujian">Lanjutkan sesi <ArrowRight size={17}/></a>:undefined}/>
    <div className={modes.length > 1 ? 'psychotest-grid' : 'psychotest-single'}>
      {modes.map(mode => <article key={mode.id} className="card exam-card">
        {modes.length > 1 && <h2>{mode.name}</h2>}
        <p>{mode.instructions}</p>
        <div className="exam-meta">
          <span><ListChecks size={16}/>{mode.count} {mode.id === 'sikap-kerja' ? 'pasangan' : mode.id === 'kraepelin' ? 'isian' : 'soal'}</span>
          <span><Clock3 size={16}/>{mode.minutes} menit</span>
        </div>
        <button className="button primary full" onClick={() => onStart(mode)}>Mulai {mode.name} <ArrowRight size={17}/></button>
      </article>)}
    </div>
  </>
}

export function KraepelinSheet({session, onAnswer}: {session: Session; onAnswer: (id: string, answer: string) => void}) {
  const questions = session.questions
  const length = kraepelinColumnLength
  return <section className="card kraepelin-sheet" aria-label="Lembar Kraepelin">
    <h2>Lembar angka</h2>
    <p>Mulai dari bawah. Jumlahkan dua angka di samping tiap isian dan tulis angka satuannya.</p>
    <div className="kraepelin-columns">
      {Array.from({length: Math.ceil(questions.length / length)}, (_, index) => {
        const column = questions.slice(index * length, (index + 1) * length)
        return <div className="kraepelin-column" key={index} role="group" aria-label={'Kolom ' + (index + 1)}>
          <h3>Kolom {index + 1}</h3>
          <div className="kraepelin-rows">
            <span className="kraepelin-number">{column[0].columnPair?.[0]}</span>
            {column.map((question, step) => <Fragment key={question.id}>
              <div className="kraepelin-answer">
                <DigitInput label={`Kolom ${index+1}, isian ${step+1} dari bawah`}
                  value={session.answers[question.id]} onChange={value => onAnswer(question.id, value)}/>
              </div>
              <span className="kraepelin-number">{question.columnPair?.[1]}</span>
            </Fragment>)}
          </div>
        </div>
      })}
    </div>
  </section>
}
