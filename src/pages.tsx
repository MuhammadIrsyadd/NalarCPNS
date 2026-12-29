import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, BookOpen, Bookmark, Check, CheckCircle2, ChevronLeft, ChevronRight, CircleHelp, Clock3, GraduationCap, History, Layers3, ListChecks, LockKeyhole, Play, RotateCcw, ShieldCheck, Sparkles, Target, Trash2, Trophy, X } from 'lucide-react'
import { assessmentCategories, categories, type Category, type Difficulty, type ExamConfig, type Question, type Result, type Session } from './types.ts'
import { exams, info, RULE_SOURCE, RULE_YEAR, sourceExams, topics } from './data/catalog.ts'
import { questions } from './data/questions.ts'
import { psychotestHref, psychotestModes } from './data/psychotest.ts'
import { formationForTopic, skbFormations, type SkbFormation } from './data/skb-formations.ts'
import { KraepelinSheet, PsychotestCards } from './Psychotest.tsx'
import { durationText, Breadcrumb, CategoryIcon, CategoryTag, Empty, ExamCard, Explanation, PageHeading, ProgressBar, QuestionView, timeText, topicName } from './components.tsx'
import { eligible, elapsed, maximum, remainingSeconds, scoreQuestion, summarize, totalQuestions } from './lib/engine.ts'
import type { AppState } from './lib/storage.ts'
import type { ReactNode } from 'react'

const fmtDate=(n:number)=>new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(n)
const topicTotal=assessmentCategories.reduce((sum,c)=>sum+topics[c].length,0)
function materialHref(category:Category,topic?:string){
  const base=category==='skb'?'#/skb':'#/materi/'+category
  return topic?base+'/'+topic:base
}
function formationHref(formation?: SkbFormation){return formation?'#/skb/'+formation.id:'#/skb'}
function categoryProgress(state:AppState,c:Category,topicList=topics[c]){return Math.round(topicList.filter(t=>state.learned.includes(c+'/'+t.id)).length/topicList.length*100)}
function CategoryCard({category,state}:{category:Category;state:AppState}){
  const c=info[category],progress=categoryProgress(state,category)
  return <a href={'#/materi/'+category} className="category-card card">
    <div className="category-card-top"><CategoryIcon category={category}/><span className="card-arrow"><ArrowRight size={19}/></span></div>
    <h3>{c.name}</h3><div className="category-subtitle">{c.fullName}</div><p>{c.description}</p>
    <div className="category-stats"><span><BookOpen size={15}/>{topics[category].length} topik</span><span><ListChecks size={15}/>{category==='psiko'?'3 subtes':eligible(category).length+' soal'}</span></div>
    <div className="progress-caption"><span>Materi dipelajari</span><b>{progress}%</b></div><ProgressBar value={progress} category={category}/>
  </a>
}
export function Home({state}:{state:AppState}){
  const latest=state.results[0],latestStats=latest?summarize(latest.session):null
  const latestInventory=latest?.session.questions[0].format==='preference'
  const latestAssessment=latestStats?.skb??latestStats?.psiko
  return <>
    <PageHeading title="Belajar lebih siap." description="Latihan CPNS yang terarah, mulai dari pemahaman hingga simulasi ujian."/>
    <section className="hero">
      <div className="hero-main"><div className="hero-kicker"><Sparkles size={15}/> Persiapan CPNS</div><h2>Setiap latihan,<br/>satu langkah lebih siap.</h2><p>Pelajari SKD, Psikotes, dan materi SKB sesuai formasi. Berlatih dengan pembahasan, lalu ukur kesiapanmu melalui tryout.</p><div className="hero-actions"><a className="button light" href="#/materi">Mulai belajar <ArrowRight size={18}/></a><a className="button hero-outline" href="#/tryout"><Play size={17}/> Pilih tryout</a></div></div>
      <div className="hero-visual" aria-label="Ringkasan materi dan latihan">
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <div className="hero-study"><div className="study-head"><span className="study-icon"><GraduationCap size={26}/></span><div><strong>Ruang belajarmu</strong><small>Belajar sesuai ritmemu</small></div></div>
          <div className="hero-stat-grid"><div><b>{questions.length+eligible('skb').length}</b><small>Soal latihan</small></div><div><b>{topicTotal}</b><small>Topik materi</small></div></div>
          <div className="study-progress"><span><CheckCircle2 size={16}/> Materi selesai</span><b>{state.learned.length}/{topicTotal}</b></div><div className="study-track"><div style={{width:state.learned.length/topicTotal*100+'%'}}/></div>
        </div>
        <div className="hero-float"><ShieldCheck size={19}/><span>Tanpa biaya &amp; login</span></div>
      </div>
    </section>
    {state.active&&<div className="resume-banner"><div className="resume-icon"><Clock3 size={25}/></div><div><h3>Sesi latihan masih aktif</h3><p>{state.active.config.name} · {Object.keys(state.active.answers).length}/{state.active.questions.length} dijawab</p></div><a className="button primary" href="#/ujian">Lanjutkan <ArrowRight size={17}/></a></div>}
    <div className="section-heading"><div><h2>Pilih materi belajar</h2><p>Pelajari konsep, kerjakan contoh, dan latih kemampuanmu.</p></div><a href="#/materi" className="text-link">Semua materi <ArrowRight size={16}/></a></div>
    <div className="category-grid">{categories.map(c=><CategoryCard key={c} category={c} state={state}/>)}</div>
    <div className="dashboard-bottom"><section className="card dashboard-tryout"><div className="section-heading compact"><h2>Siap untuk simulasi?</h2><span className="section-icon"><Target size={22}/></span></div><p>Rasakan latihan dengan timer, navigasi soal, skor dan pembahasan setelah selesai.</p><div className="mini-exam-preview"><div><strong>Simulasi SKD penuh</strong><span>30 TWK · 35 TIU · 45 TKP</span></div><span className="preview-time"><Clock3 size={16}/>100 menit</span></div><a href="#/tryout" className="button primary">Lihat paket tryout <ArrowRight size={17}/></a></section>
      <section className="card recent-card"><div className="section-heading compact"><h2>Aktivitas terakhir</h2><span className="section-icon"><History size={22}/></span></div>{latest&&latestStats?<><div className="recent-entry"><div><b>{latest.session.config.name}</b><small>{fmtDate(latest.finishedAt)}</small></div><strong className="recent-score">{latestInventory?latestStats.answered+'/'+latest.session.questions.length+' terisi':latestStats.skdMax?latestStats.skdScore+'/'+latestStats.skdMax:latestAssessment&&latestAssessment.score+'/'+latestAssessment.max}</strong></div><a className="text-link" href={'#/hasil/'+latest.session.id}>{latestInventory?'Lihat hasil':'Lihat pembahasan'} <ArrowRight size={16}/></a></>:<div className="quiet-empty"><History size={25}/><b>Belum ada riwayat</b><p>Hasil latihan pertamamu akan muncul di sini.</p></div>}</section></div>
  </>
}
export function Materials({state,category}:{state:AppState;category?:Category}){
  if(!category)return <><PageHeading title="Materi pembelajaran" description="Pilih kategori dan pelajari topik secara bertahap." actions={<a href="#/skb" className="button secondary">Materi SKB <ArrowRight size={17}/></a>}/><div className="category-grid material-grid">{categories.map(c=><CategoryCard key={c} category={c} state={state}/>)}</div><div className="info-notice"><BookOpen size={20}/><div><strong>Belajar dengan pemahaman</strong><p>Setiap topik memiliki teori, contoh soal, kunci dan pembahasan. Psikotes adalah latihan tambahan, bukan bagian SKD resmi.</p></div></div></>
  const c=info[category]
  return <><Breadcrumb items={[{name:'Materi',href:'#/materi'},{name:c.name}]}/><div className="category-header card"><CategoryIcon category={category}/><div><h1>{category==='psiko'?c.name:c.fullName}</h1><p>{c.description}</p><div className="category-header-stats"><span>{topics[category].length} topik</span><span>{eligible(category).length} soal</span></div></div><a className="button primary" href={'#/latihan/'+category}>Latihan soal <ArrowRight size={17}/></a></div>
    {category==='psiko'&&<PsychotestCards/>}
    <div className="section-heading"><div><h2>Daftar topik</h2><p>{state.learned.filter(k=>k.startsWith(category+'/')).length} dari {topics[category].length} topik dipelajari</p></div><span className="muted">{categoryProgress(state,category)}%</span></div>
    <ProgressBar value={categoryProgress(state,category)} category={category}/>
    <div className="topic-list">{topics[category].map((t,i)=><a className="topic-row card" key={t.id} href={'#/materi/'+category+'/'+t.id}><span className={'topic-number '+(state.learned.includes(category+'/'+t.id)?'done':'')}>{state.learned.includes(category+'/'+t.id)?<Check size={19}/>:String(i+1).padStart(2,'0')}</span><div className="topic-text"><h3>{t.title}</h3><p>{t.summary}</p><span>{eligible(category,t.id).length} soal latihan</span></div><ChevronRight size={21} className="muted"/></a>)}</div></>
}
export function SkbChoices(){
  return <>
    <PageHeading title="Materi SKB" description="Pilih formasi untuk membuka materi, contoh soal, dan tryout CAT."/>
    <div className="tryout-grid">{skbFormations.map(formation=><article className="exam-card card" key={formation.id}>
      <div className="exam-card-top"><CategoryIcon category="skb"/></div>
      <h2>{formation.title}</h2>
      <p>{formation.description}</p>
      <div className="exam-meta">
        <span><BookOpen size={16}/>{formation.topics.length} topik</span>
        <span><ListChecks size={16}/>{totalQuestions(formation.exam)} soal tryout</span>
        <span><Clock3 size={16}/>{formation.exam.minutes} menit</span>
      </div>
      <a className="button primary full" href={formationHref(formation)} aria-label={'Buka materi '+formation.title}>Buka materi <ArrowRight size={17}/></a>
    </article>)}</div>
  </>
}
export function SkbPage({formation,state,onSelect}:{formation:SkbFormation;state:AppState;onSelect:(config:ExamConfig)=>void}){
  const {exam, topics: formationTopics, additional}=formation
  const active=state.active
  const resume=active?.questions.every(question=>question.category==='skb'&&formationTopics.some(topic=>topic.id===question.topic))
  const progress=categoryProgress(state,'skb',formationTopics)
  const exampleCount=formationTopics.reduce((count,topic)=>count+eligible('skb',topic.id).length,0)
  return <>
    <Breadcrumb items={[{name:'Materi',href:'#/materi'},{name:'SKB',href:'#/skb'},{name:formation.title}]}/>
    <div className="category-header card">
      <CategoryIcon category="skb"/>
      <div><h1>{formation.title}</h1><p>{formation.description}</p>
        <div className="category-header-stats"><span>{formationTopics.length} topik</span><span>{exampleCount} contoh soal</span></div>
      </div>
      {resume?<a className="button primary" href="#/ujian">Lanjutkan sesi <ArrowRight size={17}/></a>
        :<button className="button primary" onClick={()=>onSelect(exam)}>Pilih tryout <ArrowRight size={17}/></button>}
    </div>
    <div className="section-heading">
      <div><h2>Materi SKB</h2><p>Simulasi CAT · {totalQuestions(exam)} soal · {exam.minutes} menit</p></div>
      <span className="muted">{progress}% materi dipelajari</span>
    </div>
    <ProgressBar value={progress} category="skb"/>
    <div className="topic-list">{formationTopics.map((topic,index)=>{
      const learned=state.learned.includes('skb/'+topic.id)
      return <a className="topic-row card" key={topic.id} href={materialHref('skb',topic.id)}>
        <span className={'topic-number '+(learned?'done':'')}>{learned?<Check size={19}/>:index+1}</span>
        <div className="topic-text"><h3>{topic.title}</h3><p>{topic.summary}</p><span>{eligible('skb',topic.id).length} contoh soal · {topic.tryoutCount} soal tryout</span></div>
        <ChevronRight size={21} className="muted"/>
      </a>
    })}</div>
    {additional&&<section className="card topics-results">
      <div className="section-heading compact"><h2>{additional.title}</h2><ListChecks size={21}/></div>
      <dl className="skb-weights">{additional.components.map(component=><div key={component.name}>
        <dt>{component.name}</dt><dd>{component.weight}%</dd>
      </div>)}</dl>
    </section>}
  </>
}
function StudyExample({question,number}:{question:Question;number:number}){
  const [answer,setAnswer]=useState<string>()
  return <details className="skb-example">
    <summary>Contoh soal {number}</summary>
    <QuestionView question={question} answer={answer} onAnswer={setAnswer} showExplanation={!!answer}/>
  </details>
}
export function Lesson({category,topicId,state,onLearn}:{category:Category;topicId:string;state:AppState;onLearn:()=>void}){
  const t=topics[category].find(x=>x.id===topicId)
  if(!t)return <Empty title="Topik tidak ditemukan" description="Pilih topik lain untuk melanjutkan." action={<a className="button primary" href={materialHref(category)}>Kembali ke materi</a>}/>
  const examples=eligible(category,t.id),learned=state.learned.includes(category+'/'+t.id)
  const formation=category==='skb'?formationForTopic(t.id):undefined
  const overview=formation?formationHref(formation):materialHref(category)
  return <><Breadcrumb items={[{name:'Materi',href:'#/materi'},{name:info[category].name,href:materialHref(category)},...(formation?[{name:formation.title,href:overview}]:[]),{name:t.title}]}/><div className="lesson-layout"><article className="lesson card"><div className="lesson-top"><CategoryTag category={category}/><span className="muted">{examples.length} {category==='skb'?'contoh soal':'soal latihan'}</span></div><h1>{t.title}</h1><p className="lesson-intro">{t.summary}</p>
    {t.sections.map((s,i)=><section key={i} className="lesson-section"><h2>{s.title}</h2><p>{s.body}</p></section>)}
    <div className="tip-box"><div><Sparkles size={19}/><b>Tips pengerjaan</b></div><ul>{t.tips.map(tip=><li key={tip}>{tip}</li>)}</ul></div>
    <section className="lesson-section example"><h2>Contoh soal &amp; pembahasan</h2>
      {category==='skb'?examples.map((question,index)=><StudyExample key={question.id} question={question} number={index+1}/>)
        :<QuestionView question={examples[0]} showExplanation example/>}
    </section>
    {t.source&&<p className="source-line">Rujukan: <a href={t.source} target="_blank" rel="noreferrer">{t.source}</a></p>}
    <div className="lesson-actions"><button className={'button '+(learned?'secondary':'primary')} onClick={onLearn}><CheckCircle2 size={18}/>{learned?'Sudah dipelajari':'Tandai selesai dipelajari'}</button><a className="button primary" href={'#/latihan/'+category+'/'+topicId}>Latihan topik <ArrowRight size={17}/></a></div>
  </article><aside className="card lesson-sidebar"><h3>Topik {info[category].name}</h3>{(formation?.topics??topics[category]).map(s=><a key={s.id} className={'lesson-nav '+(s.id===topicId?'active':'')} href={materialHref(category,s.id)}>{state.learned.includes(category+'/'+s.id)?<CheckCircle2 size={17}/>:<BookOpen size={17}/>}<span>{s.title}</span></a>)}<a className="text-link" href={overview}><ArrowLeft size={16}/> Semua topik</a></aside></div></>
}
export function PracticeSetup({category,initialTopic,onStart,mistakeIds}:{category:Category;initialTopic?:string;onStart:(topic:string,difficulty:Difficulty|'all',count:number,minutes:number,review:boolean)=>void;mistakeIds:string[]}){
  const [topic,setTopic]=useState(initialTopic&&topics[category].some(t=>t.id===initialTopic)?initialTopic:'all')
  const [difficulty,setDifficulty]=useState<Difficulty|'all'>('all'),[amount,setAmount]=useState(10)
  const [timed,setTimed]=useState(false),[review,setReview]=useState(false)
  const pool=eligible(category,topic,difficulty).filter(q=>!review||mistakeIds.includes(q.id))
  const selected=Math.min(amount,pool.length)
  return <><Breadcrumb items={[{name:'Materi',href:'#/materi'},{name:info[category].name,href:materialHref(category)},{name:'Latihan'}]}/><PageHeading title={'Latihan '+info[category].name} description="Atur sesi belajar. Pembahasan langsung muncul setelah memilih jawaban."/><section className="card setup-card">
    <div className="setup-intro"><CategoryIcon category={category}/><div><h2>Pengaturan latihan</h2><p>{pool.length} soal tersedia berdasarkan pilihanmu.</p></div></div>
    <div className="form-grid"><label>Topik<select value={topic} onChange={e=>setTopic(e.target.value)}><option value="all">Semua topik</option>{topics[category].map(t=><option key={t.id} value={t.id}>{t.title}</option>)}</select></label><label>Tingkat kesulitan<select value={difficulty} onChange={e=>setDifficulty(e.target.value as Difficulty|'all')}><option value="all">Semua tingkat</option><option value="dasar">Dasar</option><option value="sedang">Sedang</option><option value="sulit">Sulit</option></select></label></div>
    <label className="field-label">Jumlah soal</label><div className="choices">{[5,10,20].map(n=><button key={n} className={'choice '+(amount===n?'active':'')} onClick={()=>setAmount(n)}>{n} soal</button>)}<button className={'choice '+(amount===999?'active':'')} onClick={()=>setAmount(999)}>Semua</button></div>
    <label className="checkbox-line"><input type="checkbox" checked={timed} onChange={e=>setTimed(e.target.checked)}/><span>Gunakan timer ({selected} menit)</span></label><label className="checkbox-line"><input type="checkbox" checked={review} onChange={e=>setReview(e.target.checked)}/><span>Ulangi soal salah atau belum mendapat nilai maksimal</span></label>
    <div className="setup-summary"><span>{selected} soal · {timed?selected+' menit':'Tanpa batas waktu'}</span><button className="button primary" disabled={!selected} onClick={()=>onStart(topic,difficulty,selected,timed?selected:0,review)}>Mulai latihan <ArrowRight size={17}/></button></div>{!selected&&<p className="error-copy">Tidak ada soal sesuai filter ini. Coba pilihan lain.</p>}
  </section></>
}
export function Tryouts({active,onSelect}:{active:Session|null;onSelect:(config:ExamConfig)=>void}){
  return <><PageHeading title="Tryout CPNS" description="Pilih paket simulasi, kerjakan dengan batas waktu, lalu pelajari hasilnya." actions={<a className="button secondary" href="#/materi/psiko">Subtes Psikotes <ArrowRight size={17}/></a>}/>
    {active&&<div className="resume-banner"><div className="resume-icon"><Clock3 size={25}/></div><div><h3>Anda memiliki sesi aktif</h3><p>{active.config.name} · {Object.keys(active.answers).length} soal dijawab</p></div><a className="button primary" href="#/ujian">Lanjutkan sesi <ArrowRight size={17}/></a></div>}
    <div className="tryout-grid">{exams.map(e=><ExamCard key={e.id} config={e} onClick={()=>onSelect(e)}/>)}</div>
    <div className="info-notice"><ShieldCheck size={23}/><div><strong>Simulasi independen untuk latihan</strong><p>Format SKD penuh mengacu pada Keputusan Menteri PANRB Nomor 674 Tahun {RULE_YEAR}. Paket mini dan psikotes adalah latihan tambahan; nilainya tidak menentukan kelulusan CPNS. <a href={RULE_SOURCE} target="_blank" rel="noreferrer">Lihat acuan resmi ↗</a></p></div></div>
  </>
}
export function Dialog({title,children,onClose}:{title:string;children:ReactNode;onClose:()=>void}){
  const panel=useRef<HTMLElement>(null),close=useRef(onClose)
  close.current=onClose
  useEffect(()=>{
    const previous=document.activeElement as HTMLElement|null
    const focusable=()=>Array.from(panel.current?.querySelectorAll<HTMLElement>('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),[tabindex="0"]')??[])
    focusable()[0]?.focus()
    const fn=(e:KeyboardEvent)=>{
      if(e.key==='Escape')close.current()
      if(e.key==='Tab'){
        const elements=focusable(),first=elements[0],last=elements.at(-1)
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}
      }
    }
    window.addEventListener('keydown',fn)
    return()=>{window.removeEventListener('keydown',fn);if(previous?.isConnected)previous.focus()}
  },[])
  return <div className="modal-backdrop" onClick={onClose}><section ref={panel} role="dialog" aria-modal="true" aria-label={title} className="modal card" onClick={e=>e.stopPropagation()}><div className="modal-heading"><h2>{title}</h2><button className="icon-button" aria-label="Tutup" onClick={onClose}><X size={22}/></button></div>{children}</section></div>
}
export function ExamPage({session,onChange,onFinish}:{session:Session;onChange:(session:Session)=>void;onFinish:()=>void}){
  const [remaining,setRemaining]=useState(()=>remainingSeconds(session.deadline))
  const [confirm,setConfirm]=useState(false),[showNumbers,setShowNumbers]=useState(false)
  useEffect(()=>{const tick=()=>setRemaining(remainingSeconds(session.deadline));tick();const interval=window.setInterval(tick,250);return()=>window.clearInterval(interval)},[session.deadline])
  const q=session.questions[session.index]??session.questions[0],answered=Object.keys(session.answers).length,total=session.questions.length
  const selected=session.answers[q.id],marked=session.marked.includes(q.id),practice=session.mode==='practice'
  const inventory=q.format==='preference', kraepelin=session.config.id==='kraepelin'
  const unit=inventory?'pasangan':kraepelin?'isian':'soal'
  const sourcePack=sourceExams.some(exam=>exam.id===session.config.id)
  const exit=q.category==='skb'?formationHref(skbFormations.find(formation=>formation.exam.id===session.config.id)):psychotestHref(session.config.id)??(practice&&!sourcePack?'#/materi':'#/tryout')
  const move=(i:number)=>{onChange({...session,index:Math.max(0,Math.min(total-1,i))});setShowNumbers(false)}
  function setAnswer(questionId: string, answer: string){
    if((practice&&selected)||remainingSeconds(session.deadline)===0)return
    const answers={...session.answers}
    if(answer)answers[questionId]=answer
    else delete answers[questionId]
    const index=inventory?Math.min(session.index+1,total-1):session.index
    onChange({...session,answers,index})
  }
  return <div className="exam-area">
    <div className="exam-topbar"><a className="text-link" href={exit}><ArrowLeft size={17}/> Simpan &amp; keluar</a><div><h1>{session.config.name}</h1><span>{answered} dari {total} {unit} dijawab</span></div>{remaining!==null?<div className={'timer '+(remaining<=60?'danger':'')}><Clock3 size={20}/><span>{timeText(remaining)}</span></div>:<span className="tag teal">Latihan mandiri</span>}</div>
    <div className="exam-progress"><ProgressBar value={answered/total*100}/></div>
    {kraepelin?<><KraepelinSheet session={session} onAnswer={setAnswer}/><div className="psychotest-finish"><button className="button primary" onClick={()=>setConfirm(true)}>Selesaikan latihan <Check size={18}/></button></div></>:
    <div className="exam-layout"><article className="card question-card"><div className="question-top"><div className="question-label"><span>{inventory?'Pasangan':'Soal'} {session.index+1} <small>/ {total}</small></span><CategoryTag category={q.category}/><span className="question-topic">{topicName(q)}</span>{q.scoring==='ungraded'&&<span className="question-topic">Tanpa skor</span>}</div><button aria-pressed={marked} className={'button secondary mark-button '+(marked?'marked':'')} onClick={()=>onChange({...session,marked:marked?session.marked.filter(x=>x!==q.id):[...session.marked,q.id]})}><Bookmark size={17} fill={marked?'currentColor':'none'}/><span>{marked?'Ditandai':'Ragu-ragu'}</span></button></div>
      <QuestionView question={q} answer={selected} onAnswer={practice&&selected?undefined:id=>setAnswer(q.id,id)} showExplanation={practice&&!!selected}/>
      <div className="question-footer"><button className="button secondary" disabled={session.index===0} onClick={()=>move(session.index-1)}><ChevronLeft size={18}/> Sebelumnya</button><button className="button secondary mobile-numbers" onClick={()=>setShowNumbers(!showNumbers)}><Layers3 size={17}/> Nomor</button>{session.index<total-1?<button className="button primary" onClick={()=>move(session.index+1)}>Selanjutnya <ChevronRight size={18}/></button>:<button className="button primary" onClick={()=>setConfirm(true)}>Selesai <Check size={18}/></button>}</div>
    </article><aside className={'card number-panel '+(showNumbers?'show':'')}><div className="section-heading compact"><h2>Navigasi soal</h2><button className="icon-button close-number" onClick={()=>setShowNumbers(false)} aria-label="Tutup navigasi"><X size={19}/></button></div><div className="nav-summary"><b>{answered}/{total}</b><span>Terjawab</span></div>
      {assessmentCategories.filter(c=>session.questions.some(q=>q.category===c)).map(c=><div className="number-group" key={c}><div className="number-category"><CategoryTag category={c}/><span>{session.questions.filter(q=>q.category===c&&session.answers[q.id]).length}/{session.questions.filter(q=>q.category===c).length}</span></div><div className="number-grid">{session.questions.map((item,i)=>{
        if(item.category!==c)return null
        const number=i+1
        return <button key={item.id} onClick={()=>move(i)} aria-label={'Soal '+number+(session.answers[item.id]?', dijawab':', belum dijawab')+(session.marked.includes(item.id)?', ditandai':'')} aria-current={session.index===i?'step':undefined} className={'number '+(session.answers[item.id]?'answered ':'')+(session.marked.includes(item.id)?'flagged ':'')+(session.index===i?'current':'')}>{number}{session.marked.includes(item.id)&&<i/>}</button>
      })}</div></div>)}
      <div className="legend"><span><i className="legend-dot answered"/> Dijawab</span><span><i className="legend-dot"/> Kosong</span><span><i className="legend-dot flagged"/> Ragu-ragu</span></div><button className="button primary full" onClick={()=>setConfirm(true)}>Selesaikan {practice||psychotestHref(session.config.id)?'latihan':'ujian'}</button></aside></div>}
    {confirm&&<Dialog title="Selesaikan sesi?" onClose={()=>setConfirm(false)}><p>{answered} dari {total} {unit} telah dijawab. {!inventory&&total-answered>0?'Jawaban kosong mendapat nilai 0. ':''}Setelah dikumpulkan, jawaban tidak dapat diubah.</p><div className="modal-actions"><button className="button secondary" onClick={()=>setConfirm(false)}>Kembali</button><button className="button primary" onClick={onFinish}>Kumpulkan jawaban <Check size={17}/></button></div></Dialog>}
  </div>
}
export function ResultPage({result}:{result:Result}){
  const s=result.session,stats=summarize(s)
  const [filter,setFilter]=useState<'all'|'missed'>('all'),[group,setGroup]=useState('all'),[expanded,setExpanded]=useState<string[]>([])
  const inventory=s.questions[0].format==='preference', mode=psychotestModes.find(mode=>mode.id===s.config.id)
  const sourcePack=sourceExams.some(exam=>exam.id===s.config.id)
  const retry=stats.skb?formationHref(skbFormations.find(formation=>formation.exam.id===s.config.id)):psychotestHref(s.config.id)??(s.mode==='practice'&&!sourcePack?'#/materi':'#/tryout')
  const seconds=elapsed(result)
  if(inventory)return <>
    <Breadcrumb items={[{name:'Riwayat',href:'#/riwayat'},{name:'Hasil'}]}/>
    <PageHeading title="Hasil Inventori Sikap Kerja" description={fmtDate(result.finishedAt)} actions={<a className="button primary" href={retry}><RotateCcw size={17}/> Latihan lagi</a>}/>
    <section className="result-hero card">
      <div><div className="result-icon"><ListChecks size={31}/></div><h2>Sesi selesai!</h2><p>Waktu pengerjaan {durationText(seconds)}</p></div>
      <div className="result-totals"><div><span>Pasangan terisi</span><strong>{stats.answered}<small>/{s.questions.length}</small></strong></div></div>
    </section>
  </>
  const accuracy=mode?.subtest==='ketelitian-cepat'&&stats.psiko
  const filtered=s.questions.filter(q=>(group==='all'||(stats.skb?q.topic:q.category)===group)&&(filter==='all'||scoreQuestion(q,s.answers[q.id])<maximum(q)))
  const breakdown=stats.skb?stats.topics:stats.topics.filter(t=>t.percent<100).slice(0,5)
  const groups=stats.skb?stats.topics.map(t=>({id:t.topic,label:topicName(t)})):stats.byCategory.map(c=>({id:c.category,label:info[c.category].name}))
  return <><Breadcrumb items={[{name:'Riwayat',href:'#/riwayat'},{name:'Hasil'}]}/><PageHeading title="Hasil & pembahasan" description={s.config.name+' · '+fmtDate(result.finishedAt)} actions={<a className="button primary" href={retry}><RotateCcw size={17}/> Latihan lagi</a>}/>
    <section className="result-hero card"><div><div className="result-icon"><Trophy size={31}/></div><h2>Sesi selesai!</h2><p>{stats.answered}/{s.questions.length} {mode?.id==='kraepelin'?'isian':'soal'} dijawab · {durationText(seconds)}</p>{stats.officialPassed!==null&&<div className={'result-status '+(stats.officialPassed?'pass':'fail')}>{stats.officialPassed?<CheckCircle2 size={18}/>:<CircleHelp size={18}/>} {stats.officialPassed?'Memenuhi ambang batas SKD':'Belum memenuhi seluruh ambang batas'}</div>}</div>
      <div className="result-totals">{stats.skdMax>0&&<div><span>Skor SKD</span><strong>{stats.skdScore}<small>/{stats.skdMax}</small></strong></div>}{stats.skb&&<div><span>Skor SKB</span><strong>{stats.skb.score}<small>/{stats.skb.max}</small></strong></div>}{stats.psiko&&<div><span>Skor psikotes</span><strong>{stats.psiko.score}<small>/{stats.psiko.max}</small></strong></div>}</div>
    </section>
    <div className="section-heading"><h2>Rincian nilai</h2></div><div className="score-grid">{stats.byCategory.map(c=><article className="card score-card" key={c.category}><div className="score-top"><CategoryIcon category={c.category} small/><b>{info[c.category].name}</b></div><strong className="score-number">{c.score}<small> / {c.max}</small></strong><ProgressBar value={c.percent} category={c.category}/><div className="score-caption">{c.percent}% capaian · {c.answered}/{c.count} dijawab</div>{c.threshold!==null&&<span className={'threshold '+(c.passed?'pass':'fail')}>{c.passed?'Memenuhi':'Belum memenuhi'} · ambang {c.threshold}</span>}</article>)}
      {accuracy&&<article className="card score-card"><div className="score-top"><Target size={19}/><b>Akurasi jawaban</b></div><strong className="score-number">{accuracy.answered?Math.round(accuracy.score/accuracy.answered*100)+'%':'—'}</strong><div className="score-caption">{accuracy.score} benar dari {accuracy.answered} dijawab</div></article>}
      {accuracy&&<article className="card score-card"><div className="score-top"><Clock3 size={19}/><b>Kecepatan</b></div><strong className="score-number">{seconds?Math.round(stats.answered*60/seconds):'—'}</strong><div className="score-caption">Jawaban per menit</div></article>}
    </div>
    {s.config.official&&<p className="disclaimer">Ambang batas kebutuhan umum TA {RULE_YEAR}. Memenuhi ambang simulasi bukan jaminan kelulusan seleksi sebenarnya.</p>}
    {!sourcePack&&<section className="card topics-results"><div className="section-heading compact"><h2>{stats.skb?'Capaian per topik':'Topik yang perlu diperkuat'}</h2><Target size={21}/></div>{breakdown.length?breakdown.map(t=><div className="topic-result" key={t.category+t.topic}><div><CategoryTag category={t.category}/><b>{topicName(t)}</b></div><div className="topic-result-progress"><ProgressBar value={t.percent} category={t.category}/><span>{t.percent}%</span></div><a href={psychotestHref(t.topic)??materialHref(t.category,t.topic)} className="text-link">Pelajari <ChevronRight size={15}/></a></div>):<p>Semua topik pada sesi ini memperoleh nilai maksimal. Lanjutkan latihan untuk menjaga konsistensi.</p>}</section>}
    <div className="section-heading"><div><h2>Pembahasan soal</h2><p>Periksa kunci, jawabanmu, dan alasan di balik penilaian.</p></div></div>
    <div className="review-controls"><div className="segmented"><button className={filter==='all'?'active':''} onClick={()=>setFilter('all')}>Semua soal</button><button className={filter==='missed'?'active':''} onClick={()=>setFilter('missed')}>Perlu diulang</button></div><select aria-label={stats.skb?'Filter topik':'Filter kategori'} value={group} onChange={e=>setGroup(e.target.value)}><option value="all">{stats.skb?'Semua topik':'Semua kategori'}</option>{groups.map(g=><option key={g.id} value={g.id}>{g.label}</option>)}</select></div>
    <div className="review-list">{filtered.length?filtered.map(q=>{
      const points=scoreQuestion(q,s.answers[q.id]), max=maximum(q), open=expanded.includes(q.id)
      const number=s.questions.findIndex(item=>item.id===q.id)+1
      const perfect=max>0&&points===max
      return <article className="card review-card" key={q.id}>
        <button className="review-trigger" aria-expanded={open} onClick={()=>setExpanded(prev=>open?prev.filter(id=>id!==q.id):[...prev,q.id])}>
          <span className={'review-number '+(perfect?'good':max?'low':'')}>{number}</span>
          <div><div className="review-tags"><CategoryTag category={q.category}/><span>{topicName(q)}</span></div><strong>{q.prompt}</strong></div>
          <span className={'review-score '+(perfect?'positive':'')}>{max?points+'/'+max:'Tanpa skor'}</span><ChevronRight className={open?'rotated':''} size={20}/>
        </button>{open&&<div className="review-body"><QuestionView question={q} answer={s.answers[q.id]} showExplanation/></div>}
      </article>
    }):<Empty title="Tidak ada soal pada filter ini" description="Pilih kategori atau tampilkan semua soal."/>}</div>
  </>
}
export function HistoryPage({state,onClear}:{state:AppState;onClear:()=>void}){
  const [confirm,setConfirm]=useState(false)
  return <><PageHeading title="Riwayat & progres" description="Lihat hasil latihan dan perkembangan yang tersimpan pada browser ini." actions={<button className="button secondary danger-outline" disabled={!state.results.length&&!state.learned.length&&!state.active} onClick={()=>setConfirm(true)}><Trash2 size={17}/> Hapus data lokal</button>}/>
    <div className="history-overview"><div className="card metric"><History size={23}/><div><strong>{state.results.length}</strong><span>Sesi selesai</span></div></div><div className="card metric"><BookOpen size={23}/><div><strong>{state.learned.length}/{topicTotal}</strong><span>Topik dipelajari</span></div></div><div className="card metric"><ListChecks size={23}/><div><strong>{state.results.reduce((n,r)=>n+Object.keys(r.session.answers).length,0)}</strong><span>Soal dijawab</span></div></div></div>
    <div className="section-heading"><h2>Progres materi</h2></div><div className="category-grid">{categories.map(c=><CategoryCard key={c} category={c} state={state}/>)}</div>
    <div className="section-heading"><h2>Riwayat sesi</h2></div>
    <section className="card history-list">{state.results.length?state.results.map(r=>{
      const s=r.session,stats=summarize(s),inventory=s.questions[0].format==='preference'
      const unit=inventory?'pasangan':s.config.id==='kraepelin'?'isian':'soal'
      return <a className="history-row" href={'#/hasil/'+s.id} key={s.id}>
        <span className="history-icon"><ListChecks size={22}/></span>
        <div><b>{s.config.name}</b><span>{fmtDate(r.finishedAt)} · {s.questions.length} {unit}</span></div>
        <div className="history-score">
          {stats.skdMax>0&&<b>{stats.skdScore}/{stats.skdMax}</b>}
          {stats.skb&&<small>SKB {stats.skb.score}/{stats.skb.max}</small>}
          {inventory?<small>{stats.answered}/{s.questions.length} terisi</small>:stats.psiko&&<small>Psikotes {stats.psiko.score}/{stats.psiko.max}</small>}
        </div><ChevronRight size={19}/>
      </a>
    }):<Empty title="Belum ada sesi selesai" description="Kerjakan latihan atau tryout pertama untuk melihat riwayat." action={<a href="#/tryout" className="button primary">Pilih tryout <ArrowRight size={17}/></a>}/>}</section>
    <div className="info-notice"><LockKeyhole size={20}/><div><strong>Data hanya di perangkat ini</strong><p>Riwayat, progres dan sesi aktif disimpan di browser. Tidak ada akun atau database server; menghapus data browser menghapus riwayat.</p></div></div>
    {confirm&&<Dialog title="Hapus seluruh data lokal?" onClose={()=>setConfirm(false)}><p>Semua riwayat, progres materi dan sesi aktif pada browser ini akan dihapus. Tindakan ini tidak dapat dibatalkan.</p><div className="modal-actions"><button className="button secondary" onClick={()=>setConfirm(false)}>Batal</button><button className="button danger-button" onClick={()=>{onClear();setConfirm(false)}}>Hapus data</button></div></Dialog>}
  </>
}
