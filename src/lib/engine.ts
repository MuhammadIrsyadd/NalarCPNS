import { assessmentCategories } from '../types.ts'
import type { Category, Difficulty, ExamConfig, Question, Result, Session } from '../types.ts'
import { BANK_VERSION, hotsExam, moduleAExam, moduleBExam, THRESHOLDS } from '../data/catalog.ts'
import { questions } from '../data/questions.ts'
import { psychotestQuestions, type PsychotestMode } from '../data/psychotest.ts'
import { hotsQuestions } from '../data/hots-02.ts'
import { moduleAQuestions, moduleBQuestions } from '../data/hots-modules.ts'
import { skbExam } from '../data/skb.ts'
import { pengadaanExam } from '../data/skb-pengadaan.ts'
import { pengadaanExamples, pengadaanTryoutQuestions, skbExamples, skbTryoutQuestions } from '../data/skb-questions.ts'

const sourceQuestions = new Map([
  [hotsExam.id, hotsQuestions],
  [moduleAExam.id, moduleAQuestions],
  [moduleBExam.id, moduleBQuestions],
])
const skbPracticeQuestions = [...skbExamples, ...pengadaanExamples]
const skbExamQuestions = new Map([
  [skbExam.id, skbTryoutQuestions],
  [pengadaanExam.id, pengadaanTryoutQuestions],
])

export function shuffle<T>(items: T[], random = Math.random): T[] {
  const a = [...items]
  for (let i=a.length-1;i>0;i--) {
    const j = Math.floor(random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
export function totalQuestions(config:ExamConfig) {
  return assessmentCategories.reduce((sum,c)=>sum+(config.quotas[c]??0),0)
}
export function eligible(category: Category, topic = 'all', difficulty: Difficulty | 'all' = 'all') {
  const pool=category==='skb'?skbPracticeQuestions:questions
  return pool.filter(q=>q.category===category && (topic==='all'||q.topic===topic) && (difficulty==='all'||q.difficulty===difficulty))
}
// Round-robin sampling across shuffled topics until the requested quota is met.
export function sampleBalanced(pool:Question[], amount:number, random=Math.random):Question[] {
  if (!Number.isInteger(amount) || amount<0 || pool.length<amount) throw new Error('Bank soal belum mencukupi untuk kuota yang dipilih.')
  const groups = new Map<string,Question[]>()
  for(const q of shuffle(pool,random)) groups.set(q.topic,[...(groups.get(q.topic)||[]),q])
  const buckets=[...groups.values()]
  const chosen:Question[]=[]
  while(chosen.length<amount) {
    for(const bucket of buckets) {
      if(chosen.length===amount) break
      const q=bucket.pop()
      if(q) chosen.push(q)
    }
  }
  return shuffle(chosen,random).map(q=>({...q,options:shuffle(q.options,random)}))
}
function newId() { return Math.random().toString(36).slice(2,10)+'-'+Date.now().toString(36) }
function startSession(config: ExamConfig, questions: Question[], mode: Session['mode'], now: number): Session {
  return {id:newId(),config,questions,answers:{},marked:[],index:0,startedAt:now,
    deadline:mode==='exam'||config.minutes?now+config.minutes*60000:null,mode,version:BANK_VERSION}
}
export function createExam(config:ExamConfig, now=Date.now()):Session {
  const chosen=sourceQuestions.get(config.id)??assessmentCategories.flatMap(c=>{
    const pool=c==='skb'?(skbExamQuestions.get(config.id)??skbPracticeQuestions):eligible(c)
    return sampleBalanced(pool,config.quotas[c]??0)
  })
  return startSession({...config,quotas:{...config.quotas}},chosen,'exam',now)
}
export function createSourcePractice(exam:ExamConfig, now=Date.now()): Session {
  const items=sourceQuestions.get(exam.id)
  if(!items)throw new Error('Paket latihan tidak ditemukan.')
  const config={...exam,name:'Latihan '+exam.name,minutes:0}
  return startSession(config,items,'practice',now)
}
export function refreshPracticeCopy(session:Session):Session {
  const current=sourceQuestions.get(session.config.id)
  if(!current)return session
  const byId=new Map(current.map(question=>[question.id,question]))
  return {...session,questions:session.questions.map(saved=>{
    const question=byId.get(saved.id)
    if(!question)return saved
    return {
      ...saved,
      prompt:question.prompt,
      explanation:question.explanation,
      options:saved.options.map(option=>({
        ...option,text:question.options.find(currentOption=>currentOption.id===option.id)?.text??option.text,
      })),
    }
  })}
}
export function createPsychotest(mode: PsychotestMode, now = Date.now()): Session {
  const pool = psychotestQuestions(mode)
  const items = pool[0].format === 'digit' ? pool : sampleBalanced(pool, mode.count)
  const {id,name,description,minutes} = mode
  return startSession({id,name,description,minutes,quotas:{twk:0,tiu:0,tkp:0,psiko:mode.count}},items,'exam',now)
}
export function createPractice(category:Category, topic:string, difficulty:Difficulty|'all', amount:number, minutes=0, now=Date.now(), mistakeIds?:string[]):Session {
  const pool=eligible(category,topic,difficulty).filter(q=>!mistakeIds||mistakeIds.includes(q.id))
  if(amount<1) throw new Error('Pilih setidaknya satu soal.')
  const quotas:ExamConfig['quotas']={twk:0,tiu:0,tkp:0,psiko:0}; quotas[category]=amount
  const config={id:'practice',name: 'Latihan '+category.toUpperCase().replace('PSIKO','Psikotes'), description:'Latihan mandiri dengan pembahasan langsung.',minutes,quotas}
  return startSession(config,sampleBalanced(pool,amount),'practice',now)
}
export function remainingSeconds(deadline:number|null, now=Date.now()):number|null {
  return deadline===null?null:Math.max(0,Math.ceil((deadline-now)/1000))
}
export function scoreQuestion(question:Question,answer?:string) {
  return question.options.find(o=>o.id===answer)?.points??0
}
export function maximum(question:Question) {
  if(question.format==='preference'||question.scoring==='ungraded')return 0
  return question.category==='psiko'?1:5
}
export function summarize(session:Session) {
  const byCategory=assessmentCategories.map(category=>{
    const items=session.questions.filter(q=>q.category===category)
    const score=items.reduce((sum,q)=>sum+scoreQuestion(q,session.answers[q.id]),0)
    const max=items.reduce((sum,q)=>sum+maximum(q),0)
    const answered=items.filter(q=>q.options.some(o=>o.id===session.answers[q.id])).length
    const perfect=items.filter(q=>maximum(q)>0&&scoreQuestion(q,session.answers[q.id])===maximum(q)).length
    const threshold=session.config.official&&category in THRESHOLDS?THRESHOLDS[category as keyof typeof THRESHOLDS]:null
    return {category,count:items.length,score,max,percent:max?Math.round(score/max*100):0,answered,perfect,threshold,passed:threshold===null?null:score>=threshold}
  }).filter(c=>c.count)
  const skd=byCategory.filter(c=>c.category!=='psiko'&&c.category!=='skb')
  const psiko=byCategory.find(c=>c.category==='psiko')
  const skb=byCategory.find(c=>c.category==='skb')
  const scored = session.questions.filter(q=>maximum(q)>0)
  const topics = [...new Set(scored.map(q=>q.category+'/'+q.topic))].map(key=>{
    const [category,topic]=key.split('/') as [Category,string]
    const items=scored.filter(q=>q.category===category&&q.topic===topic)
    const score=items.reduce((s,q)=>s+scoreQuestion(q,session.answers[q.id]),0)
    const max=items.reduce((s,q)=>s+maximum(q),0)
    return {category,topic,score,max,percent:Math.round(score/max*100)}
  }).sort((a,b)=>a.percent-b.percent)
  return {byCategory,skdScore:skd.reduce((s,c)=>s+c.score,0),skdMax:skd.reduce((s,c)=>s+c.max,0),psiko,skb,topics,
    answered:byCategory.reduce((s,c)=>s+c.answered,0),
    officialPassed: session.config.official?skd.every(c=>c.passed):null}
}
export function elapsed(result:Result) {
  return Math.max(0,Math.floor((Math.min(result.finishedAt,result.session.deadline??result.finishedAt)-result.session.startedAt)/1000))
}
