import { test } from 'node:test'
import assert from 'node:assert/strict'
import { questions } from '../src/data/questions.ts'
import { exams,topics } from '../src/data/catalog.ts'
import { createExam, createPractice, maximum, remainingSeconds, scoreQuestion, summarize, totalQuestions } from '../src/lib/engine.ts'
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
