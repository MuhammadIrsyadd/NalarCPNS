import { ArrowRight, BookOpen, Brain, Check, ChevronRight, Clock3, Flag, ListChecks, Monitor, Puzzle, UsersRound, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { assessmentCategories } from './types.ts'
import type { Category, ExamConfig, Question, QuestionImage } from './types.ts'
import { info, sourceExams, topics } from './data/catalog.ts'
import { psychotestModes } from './data/psychotest.ts'
import { maximum, scoreQuestion, totalQuestions } from './lib/engine.ts'
export const categoryIcons:Record<Category,LucideIcon>={twk:Flag,tiu:Brain,tkp:UsersRound,psiko:Puzzle,skb:Monitor}
export const letters=['A','B','C','D','E']
export function Logo({compact=false}:{compact?:boolean}){
  return <a className="brand" href="#/" aria-label="NalarCPNS, beranda"><img src={import.meta.env.BASE_URL+'branding/logo-nalarcpns.png'} alt="" />{!compact&&<span>Nalar<strong>CPNS</strong><small>Belajar. Latihan. Siap.</small></span>}</a>
}
export function CategoryIcon({category,small=false}:{category:Category,small?:boolean}){
  const Icon=categoryIcons[category];return <span className={'category-icon '+info[category].tone+(small?' small':'')}><Icon size={small?17:25} strokeWidth={1.9}/></span>
}
export function CategoryTag({category}:{category:Category}){return <span className={'tag '+info[category].tone}>{info[category].name}</span>}
export function ProgressBar({value,category='tkp'}:{value:number,category?:Category}){return <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)}><div className={'progress-fill '+info[category].tone} style={{width:Math.max(0,Math.min(100,value))+'%'}}/></div>}
export function PageHeading({title,description,actions}:{title:string;description?:string;actions?:ReactNode}){
  return <div className="page-heading"><div><h1>{title}</h1>{description&&<p>{description}</p>}</div>{actions&&<div className="heading-actions">{actions}</div>}</div>
}
export function Breadcrumb({items}:{items:{name:string;href?:string}[]}){return <nav className="breadcrumb" aria-label="Jejak navigasi">{items.map((item,i)=><span key={i}>{i>0&&<ChevronRight size={14}/ >}{item.href?<a href={item.href}>{item.name}</a>:<span aria-current="page">{item.name}</span>}</span>)}</nav>}
export function Empty({title,description,action}:{title:string;description:string;action?:ReactNode}){return <div className="empty"><div className="empty-icon"><BookOpen size={25}/></div><h3>{title}</h3><p>{description}</p>{action}</div>}
export function timeText(s:number){const h=Math.floor(s/3600),m=Math.floor(s%3600/60),r=s%60;return h>0? h+':'+String(m).padStart(2,'0')+':'+String(r).padStart(2,'0'):String(m).padStart(2,'0')+':'+String(r).padStart(2,'0')}
export function durationText(seconds:number){const m=Math.floor(seconds/60),s=seconds%60;return m?m+' mnt '+s+' dtk':s+' dtk'}
export function topicName(q:{category:Category;topic:string}){
  return topics[q.category].find(t=>t.id===q.topic)?.title
    ??sourceExams.find(exam=>exam.id===q.topic)?.name
    ??psychotestModes.find(mode=>mode.id===q.topic)?.name??q.topic
}
function QuestionFigure({figure,className}:{figure:QuestionImage;className:string}){
  return <img className={className} src={import.meta.env.BASE_URL+figure.path} alt={figure.alt}/>
}
export function DigitInput({label,value,onChange}:{label:string;value?:string;onChange:(value:string)=>void}){
  return <input className="digit-input" type="text" inputMode="numeric" pattern="[0-9]" maxLength={1}
    aria-label={label} autoComplete="off" value={value??''}
    onFocus={event=>event.currentTarget.select()}
    onChange={event=>{
      if(/^[0-9]?$/.test(event.target.value))onChange(event.target.value)
    }}/>
}
export function QuestionView({question,answer,onAnswer,showExplanation=false,example=false}:{question:Question;answer?:string;onAnswer?:(id:string)=>void;showExplanation?:boolean;example?:boolean}){
  const max=maximum(question)
  if(question.format==='digit')return <div className="question-view">
    <p className="question-prompt">{question.prompt}</p>
    {onAnswer?<label className="digit-answer">Angka satuan <DigitInput label="Angka satuan" value={answer} onChange={onAnswer}/></label>
      :<p>Jawabanmu: <b>{answer??'Kosong'}</b></p>}
    {showExplanation&&<Explanation question={question} answer={answer}/>}
  </div>
  return <div className="question-view">
    <p className="question-prompt">{question.prompt}</p>
    {question.image&&<QuestionFigure figure={question.image} className="question-figure"/>}
    <div className={'option-list'+(question.image?' figural-options':'')} role="group" aria-label="Pilihan jawaban">
      {question.options.map((option,i)=>{
        const selected=answer===option.id, best=max>0&&option.points===max
        return <button type="button" key={option.id} disabled={!onAnswer} aria-pressed={selected} onClick={()=>onAnswer?.(option.id)}
          className={'answer-option'+(selected?' selected':'')+(showExplanation&&best?' best':'')+(showExplanation&&max>0&&selected&&!best?' missed':'')}>
          <span className="option-letter">{letters[i]}</span><span className="option-text">{option.image?<QuestionFigure figure={option.image} className="option-figure"/>:option.text}</span>
          {showExplanation&&question.category==='tkp'&&!question.scoring?<span className="option-score">{option.points} poin</span>:showExplanation&&best?<Check size={20} className="positive"/>:selected?<span className="selection-dot"/>:null}
        </button>
      })}
    </div>
    {showExplanation&&<Explanation question={question} answer={answer} example={example}/>}
  </div>
}
export function Explanation({question,answer,example=false}:{question:Question;answer?:string;example?:boolean}){
  if(question.format==='preference')return null
  const max=maximum(question),score=scoreQuestion(question,answer),scored=max>0
  const weighted=question.category==='tkp'&&!question.scoring
  const keys=scored?question.options.flatMap((option,index)=>option.points===max?[{option,index}]:[]):[]
  const keyText=keys.map(({option,index})=>question.format==='digit'?option.text:letters[index]+'. '+option.text).join(' / ')
  let feedback='Refleksi tanpa skor'
  if(scored){
    if(!answer)feedback=example?'Pembahasan contoh':'Tidak dijawab · 0 poin'
    else if(weighted)feedback='Bobot jawaban Anda: '+score+'/5'
    else if(question.scoring==='answer-key')feedback=score?'Sesuai jawaban acuan':'Pilihan berbeda dari acuan'
    else feedback=score?'Jawaban benar':'Jawaban belum tepat'
  }
  return <div className={'explanation '+(scored&&score===max?'success':'neutral')}>
    <div className="explanation-head"><ListChecks size={20}/><strong>{feedback}</strong></div>
    {scored&&<p><b>{weighted?'Pilihan dengan bobot tertinggi':question.scoring==='answer-key'?'Pilihan acuan':'Kunci jawaban'}: {keyText}</b></p>}
    {keys.map(({option})=>option.image&&<QuestionFigure key={option.id} figure={option.image} className="option-figure"/>)}
    {question.explanation&&<p className="explanation-text">{question.explanation}</p>}
    {question.explanationImage&&<QuestionFigure figure={question.explanationImage} className="question-figure"/>}
    {weighted&&<div className="weight-explanations">{question.options.map((o,i)=><div key={o.id}><b>{letters[i]} · {o.points}/5</b><span>{o.reason}</span></div>)}</div>}
    {question.source&&<a href={question.source} target="_blank" rel="noreferrer">Rujukan materi ↗</a>}
  </div>
}
export function ExamCard({config,onClick}:{config:ExamConfig;onClick:()=>void}){
  return <article className={'exam-card card'+(config.official?' official':'')}>
    <div className="exam-card-top"><div className="exam-icon"><ListChecks size={23}/></div>{config.official&&<span className="tag teal">Acuan SKD 2026</span>}</div>
    <h3>{config.name}</h3><p>{config.description}</p>
    <div className="exam-meta"><span><ListChecks size={16}/>{totalQuestions(config)} soal</span><span><Clock3 size={16}/>{config.minutes} menit</span></div>
    <div className="quota-list">{assessmentCategories.filter(c=>(config.quotas[c]??0)>0).map(c=><span key={c}><CategoryTag category={c}/><b>{config.quotas[c]}</b></span>)}</div>
    <button className="button primary full" onClick={onClick}>Pilih paket <ArrowRight size={17}/></button>
  </article>
}
