import { test } from 'node:test'
import assert from 'node:assert/strict'
import { questions } from '../src/data/questions.ts'
import { exams,hotsExam,moduleAExam,moduleBExam,topics } from '../src/data/catalog.ts'
import { hotsQuestions } from '../src/data/hots-02.ts'
import { moduleAQuestions,moduleBQuestions } from '../src/data/hots-modules.ts'
import { skbExam,skbTopics } from '../src/data/skb.ts'
import { pengadaanExam,pengadaanTopics } from '../src/data/skb-pengadaan.ts'
import { skbPacks } from '../src/data/skb-formations.ts'
import { pengadaanExamples,pengadaanTryoutQuestions,skbExamQuestions,skbExamples,skbTryoutQuestions } from '../src/data/skb-questions.ts'
import { psychotestModes, psychotestQuestions, kraepelinColumnLength } from '../src/data/psychotest.ts'
import { createExam, createPractice, createPsychotest, createSourcePractice, eligible, maximum, refreshPracticeCopy, remainingSeconds, scoreQuestion, summarize, totalQuestions } from '../src/lib/engine.ts'
import { categories } from '../src/types.ts'
test('bank has 130 unique validated questions and all topics',()=>{
  const expected={twk:30,tiu:35,tkp:45,psiko:20}
  assert.equal(questions.length,130)
  assert.equal(new Set(questions.map(q=>q.id)).size,130)
  assert.equal(new Set(questions.map(q=>q.prompt)).size,130)
  for(const c of categories){
    assert.equal(questions.filter(q=>q.category===c).length,expected[c])
    for(const t of topics[c]) assert.ok(questions.some(q=>q.category===c&&q.topic===t.id))
  }
  for(const q of questions){
    assert.equal(q.options.length,5,q.id)
    assert.equal(new Set(q.options.map(o=>o.id)).size,5)
    assert.equal(new Set(q.options.map(o=>o.text)).size,5,q.id)
    assert.ok(q.explanation.length>20)
    assert.equal(q.options.filter(o=>o.points===maximum(q)).length,1)
    if(q.category==='tkp') assert.deepEqual(q.options.map(o=>o.points).sort(),[1,2,3,4,5])
    else assert.equal(q.options.filter(o=>o.points===0).length,4)
  }
})
test('all exam quotas match and do not duplicate',()=>{
  for(const config of exams){
    const session=createExam(config,1000)
    assert.equal(session.questions.length,totalQuestions(config))
    assert.equal(new Set(session.questions.map(q=>q.id)).size,session.questions.length)
    for(const c of categories) assert.equal(session.questions.filter(q=>q.category===c).length,config.quotas[c])
    assert.equal(session.deadline,1000+config.minutes*60000)
  }
})
test('score correct, wrong and skipped separately',()=>{
  const s=createExam(exams[2])
  assert.equal(summarize(s).skdScore,0)
  const twk=s.questions.find(q=>q.category==='twk')!
  assert.equal(scoreQuestion(twk,twk.options.find(o=>o.points===5)!.id),5)
  assert.equal(scoreQuestion(twk,twk.options.find(o=>o.points===0)!.id),0)
  const tkp=s.questions.find(q=>q.category==='tkp')!
  assert.equal(scoreQuestion(tkp,tkp.options.find(o=>o.points===3)!.id),3)
  for(const q of s.questions) s.answers[q.id]=q.options.find(o=>o.points===maximum(q))!.id
  assert.equal(summarize(s).skdScore,550)
  assert.equal(summarize(s).officialPassed,true)
  assert.deepEqual(summarize(s).byCategory.map(c=>c.score),[150,175,225])
})
test('psychological training score does not affect SKD and mini has no threshold',()=>{
  const s=createExam(exams[1])
  for(const q of s.questions) s.answers[q.id]=q.options.find(o=>o.points===maximum(q))!.id
  const score=summarize(s)
  assert.equal(score.skdScore,300)
  assert.equal(score.psiko?.score,20)
  assert.equal(score.officialPassed,null)
})
test('timer based on persisted absolute deadline',()=>{
  assert.equal(remainingSeconds(null,123),null)
  assert.equal(remainingSeconds(121000,1000),120)
  assert.equal(remainingSeconds(121000,110000),11)
  assert.equal(remainingSeconds(121000,125000),0)
})
test('practice can be scoped and rejects insufficient questions',()=>{
  const s=createPractice('twk','bahasa','all',3)
  assert.equal(s.questions.length,3)
  assert.ok(s.questions.every(q=>q.topic==='bahasa'))
  assert.equal(s.deadline,null)
  assert.throws(()=>createPractice('twk','bahasa','all',30))
})

test('psychotest sessions have their own quota, deadline, and scoring',()=>{
  for(const mode of psychotestModes){
    const session=createPsychotest(mode,1000)
    const {questions,answers}=session
    assert.equal(questions.length,mode.count)
    assert.equal(new Set(questions.map(q=>q.id)).size,mode.count)
    assert.equal(session.deadline,1000+mode.minutes*60000)
    assert.ok(questions.every(q=>q.category==='psiko'))
    if(mode.id==='sikap-kerja'){
      assert.equal(new Set(questions.map(q=>q.options.map(o=>o.text).sort().join('|'))).size,225)
      assert.ok(questions.every(q=>q.options.length===2&&q.options.every(o=>o.points===0)))
      answers[questions[0].id]=questions[0].options[1].id
      const stats=summarize(session)
      assert.equal(stats.answered,1)
      assert.equal(stats.psiko?.max,0)
      assert.equal(stats.psiko?.perfect,0)
      assert.deepEqual(stats.topics,[])
    }else{
      for(const question of questions){
        const correct=question.options.filter(option=>option.points===1)
        assert.equal(correct.length,1,question.prompt)
        assert.equal(new Set(question.options.map(option=>option.text)).size,question.options.length)
        answers[question.id]=correct[0].id
      }
      const stats=summarize(session)
      assert.equal(stats.skdScore,0)
      assert.equal(stats.psiko?.score,mode.count)
    }
  }
})

test('running sums carry the units digit, while Kraepelin uses adjacent printed digits',()=>{
  const chain=psychotestModes.find(mode=>mode.id==='hitung-berantai')!
  const chainQuestions=psychotestQuestions(chain,()=>0.8)
  const correctDigit=(question:typeof chainQuestions[number])=>question.options.find(option=>option.points===1)?.text
  assert.deepEqual(chainQuestions.slice(0,5).map(correctDigit),['6','4','2','0','8'])
  assert.equal(correctDigit(chainQuestions[5]),'6')

  const kraepelin=psychotestModes.find(mode=>mode.id==='kraepelin')!
  let index=0
  const column=psychotestQuestions(kraepelin,()=>[0.8,0.7,0.6,0.5,0.4,0.3][index++%6]).slice(0,kraepelinColumnLength)
  assert.deepEqual(column.map(question=>question.columnPair),[[8,7],[7,6],[6,5],[5,4],[4,3]])
  assert.deepEqual(column.map(correctDigit),['5','3','1','9','7'])
})

test('HOTS keeps the PDF question and option order in both modes and applies its weighted key',()=>{
  const practice=createSourcePractice(hotsExam,1000), exam=createExam(hotsExam,1000)
  assert.equal(practice.questions.length,100)
  assert.equal(practice.mode,'practice')
  assert.equal(practice.deadline,null)
  assert.equal(exam.deadline,1000+100*60000)
  assert.deepEqual(practice.questions,exam.questions)
  assert.deepEqual(summarize(exam).byCategory.map(item=>[item.category,item.count]),[['twk',35],['tiu',30],['tkp',35]])
  assert.equal(summarize(exam).officialPassed,null)

  const questions=exam.questions
  const key=(index:number)=>questions[index-1].options.find(option=>option.points===5)?.id
  for(let index=0;index<100;index++){
    assert.equal(questions[index].id,'hots-02-'+String(index+1).padStart(3,'0'))
    assert.equal(questions[index].options.map(option=>option.id).join(''),'abcde')
  }
  assert.deepEqual([30,31,47,57,63,64,65].map(key),['c','b','d','b','c','a','d'])
  assert.match(questions[56].prompt,/25\/48/)
  assert.deepEqual(questions.slice(62,65).map(question=>question.options.filter(option=>option.image).length),[5,5,5])
  assert.deepEqual(questions[65].options.map(option=>option.points),[3,5,1,2,4])
  assert.deepEqual(questions[99].options.map(option=>option.points),[1,5,2,4,3])
  assert.ok(hotsQuestions.slice(65).every(question=>question.options.map(option=>option.points).sort().join('')==='12345'))
})

test('module A keeps all 55 questions, shared passages, and figure keys',()=>{
  const exam=createExam(moduleAExam,1000)
  const practice=createSourcePractice(moduleAExam,1000)
  assert.deepEqual(exam.questions,moduleAQuestions)
  assert.deepEqual(practice.questions,exam.questions)
  assert.equal(exam.deadline,1000+60*60000)
  assert.equal(practice.deadline,null)
  assert.equal(exam.questions.length,55)
  assert.ok(exam.questions.every(question=>question.category==='tiu'&&question.options.filter(option=>option.points===5).length===1))
  const visual=exam.questions.filter(question=>question.image)
  assert.equal(visual.length,10)
  assert.ok(visual.every(question=>question.options.every(option=>option.image)))
  assert.match(exam.questions[47].prompt,/Teks A\nTina/)
  assert.match(exam.questions[51].prompt,/Teks B\nPada suatu jamuan/)
  assert.match(exam.questions[54].prompt,/Teks C\nPopy/)
  assert.equal(summarize(exam).skdMax,275)
})

test('module B skips absent PDF numbers, uses available options, and scores source keys only',()=>{
  const exam=createExam(moduleBExam,1000), practice=createSourcePractice(moduleBExam,1000)
  assert.deepEqual(exam.questions,moduleBQuestions)
  assert.deepEqual(practice.questions,exam.questions)
  assert.deepEqual(exam.questions.map(question=>Number(question.id.slice(-3))),[
    ...Array.from({length:25},(_,index)=>index+1),...Array.from({length:29},(_,index)=>index+37),
  ])
  assert.equal(exam.deadline,1000+54*60000)
  assert.equal(practice.deadline,null)
  assert.equal(summarize(exam).skdMax,265)
  const reflection=exam.questions.find(question=>question.id==='hots-b-019')!
  assert.equal(maximum(reflection),0)
  assert.equal(reflection.options.length,2)
  exam.answers[reflection.id]='a'
  assert.equal(summarize(exam).answered,1)
  assert.equal(summarize(exam).skdScore,0)
  const flexible=exam.questions.find(question=>question.id==='hots-b-041')!
  assert.deepEqual(flexible.options.filter(option=>option.points===5).map(option=>option.id),['a','b'])
  const corrected=exam.questions.find(question=>question.id==='hots-b-054')!
  assert.equal(corrected.options.length,3)
  assert.equal(scoreQuestion(corrected,'b'),5)
})

test('saved HOTS sessions use current wording without changing prior answers or scores',()=>{
  const session=createSourcePractice(moduleBExam,1000)
  const question=session.questions.find(item=>item.id==='hots-b-037')!
  const saved={
    ...session, answers:{[question.id]:'c'},
    questions:session.questions.map(item=>item.id===question.id?{
      ...item, prompt:'Teks PDF lama', explanation:'Pembahasan PDF lama',
      options:item.options.map(option=>({...option,text:'Pilihan PDF lama'})),
    }:item),
  }
  const updated=refreshPracticeCopy(saved)
  assert.deepEqual(updated.questions,session.questions)
  assert.deepEqual(updated.answers,saved.answers)
  assert.equal(summarize(updated).skdScore,summarize(saved).skdScore)
  for(const question of [...hotsQuestions,...moduleAQuestions,...moduleBQuestions]){
    assert.doesNotMatch([question.prompt,question.explanation,...question.options.map(option=>option.text)].join(' '),/\bPDF\b/i)
  }
})

const skbCases=[
  {exam:skbExam,topics:skbTopics,examples:skbExamples,tryout:skbTryoutQuestions,distribution:[15,17,18,15,17,18]},
  {exam:pengadaanExam,topics:pengadaanTopics,examples:pengadaanExamples,tryout:pengadaanTryoutQuestions,distribution:[27,23,31,19]},
  ...skbPacks.map(({formation})=>({
    exam:formation.exam,
    topics:formation.topics,
    examples:formation.topics.flatMap(topic=>eligible('skb',topic.id)),
    tryout:skbExamQuestions.get(formation.exam.id)!,
    distribution:[25,25,25,25],
  })),
]

test('SKB lesson and exam banks use unique prompts, stable IDs and valid answers',()=>{
  const all=skbCases.flatMap(pack=>[...pack.examples,...pack.tryout])
  assert.equal(skbCases.length,8)
  assert.equal(all.length,970)
  assert.equal(new Set(all.map(q=>q.id)).size,all.length)
  assert.equal(new Set(all.map(q=>q.prompt)).size,all.length)
  for(const q of all){
    assert.equal(q.category,'skb')
    assert.equal(q.options.length,5)
    assert.equal(new Set(q.options.map(option=>option.text)).size,5)
    assert.equal(q.options.filter(option=>option.points===5).length,1)
    assert.ok(q.explanation.trim())
  }
})

for(const pack of skbCases){
  test(pack.exam.name+' has a distinct 100-question, 90-minute exam and five examples per topic',()=>{
    assert.equal(pack.examples.length,pack.topics.length*5)
    assert.equal(pack.tryout.length,100)
    const session=createExam(pack.exam,1000)
    assert.equal(session.deadline,1000+90*60000)
    assert.deepEqual(new Set(session.questions.map(q=>q.id)),new Set(pack.tryout.map(q=>q.id)))
    assert.deepEqual(pack.topics.map(topic=>topic.tryoutCount),pack.distribution)
    for(const topic of pack.topics){
      const examples=pack.examples.filter(q=>q.topic===topic.id)
      assert.equal(eligible('skb',topic.id).length,5)
      assert.equal(session.questions.filter(q=>q.topic===topic.id).length,topic.tryoutCount)
      const practice=createPractice('skb',topic.id,'all',5)
      assert.deepEqual(new Set(practice.questions.map(q=>q.id)),new Set(examples.map(q=>q.id)))
    }
    session.answers[session.questions[0].id]=session.questions[0].options.find(option=>option.points===5)!.id
    const stats=summarize(session)
    assert.equal(stats.skdMax,0)
    assert.equal(stats.skb?.score,5)
    assert.equal(stats.skb?.max,500)
    assert.equal(stats.officialPassed,null)
  })
}
