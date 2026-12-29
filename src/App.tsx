import { useCallback, useEffect, useRef, useState } from 'react'
import { BookOpen, ChevronRight, Clock3, GraduationCap, History, Home as HomeIcon, ListChecks, LockKeyhole, Monitor, TriangleAlert } from 'lucide-react'
import { assessmentCategories, categories, type Category, type Difficulty, type ExamConfig, type Session } from './types.ts'
import { info, sourceExams } from './data/catalog.ts'
import { psychotestModes } from './data/psychotest.ts'
import { skbFormations } from './data/skb-formations.ts'
import { CategoryIcon, Empty, Logo } from './components.tsx'
import { Dialog, ExamPage, HistoryPage, Home, Lesson, Materials, PracticeSetup, ResultPage, SkbChoices, SkbPage, Tryouts } from './pages.tsx'
import { PsychotestSetup } from './Psychotest.tsx'
import { createExam, createSourcePractice, createPractice, createPsychotest, maximum, scoreQuestion, totalQuestions } from './lib/engine.ts'
import { clearState, EMPTY, loadState, saveState, type AppState } from './lib/storage.ts'
const disclaimerKey='nalarcpns-disclaimer-seen'
const nav=[{path:'/',name:'Beranda',Icon:HomeIcon},{path:'/materi',name:'Materi',Icon:BookOpen},{path:'/skb',name:'SKB',Icon:Monitor},{path:'/tryout',name:'Tryout',Icon:ListChecks},{path:'/riwayat',name:'Riwayat',Icon:History}]
function currentPath(){const raw=window.location.hash.slice(1);return raw.startsWith('/')?raw:'/'}
function go(path:string){window.location.hash='#'+path}
function useRoute(){
  const [path,setPath]=useState(currentPath)
  useEffect(()=>{const onHash=()=>{setPath(currentPath());window.scrollTo({top:0,behavior:'instant'})};window.addEventListener('hashchange',onHash);return()=>window.removeEventListener('hashchange',onHash)},[])
  return path
}
function isCategory(c:string):c is Category{return (assessmentCategories as readonly string[]).includes(c)}
function Navigation({path,mobile=false}:{path:string;mobile?:boolean}){
  return <nav className={mobile?'mobile-nav':'nav-list'} aria-label="Navigasi utama">{nav.map(({path:link,name,Icon})=>{const active=link==='/'?path==='/':path.startsWith(link)||link==='/tryout'&&path==='/ujian'||link==='/materi'&&path.startsWith('/latihan')||link==='/riwayat'&&path.startsWith('/hasil');return <a href={'#'+link} key={link} className={active?'active':''} aria-current={active?'page':undefined}><Icon size={21} strokeWidth={1.9}/><span>{name}</span>{!mobile&&active&&<span className="nav-active-marker"/>}</a>})}</nav>
}
export default function App(){
  const [initial]=useState(loadState)
  const [state,setState]=useState<AppState>(initial.data),stateRef=useRef(state)
  const [storageError,setStorageError]=useState<string|null>(initial.error)
  const [notice,setNotice]=useState<string|null>(null)
  const [showDisclaimer,setShowDisclaimer]=useState(()=>{
    try{return sessionStorage.getItem(disclaimerKey)!=='1'}
    catch{return true}
  })
  const [chosenExam,setChosenExam]=useState<ExamConfig|null>(null)
  const [pending,setPending]=useState<Session|null>(null)
  const path=useRoute(),parts=path.split('/').filter(Boolean),first=parts[0],cat=parts[1]&&isCategory(parts[1])?parts[1]:undefined
  const commit=useCallback((next:AppState)=>{
    stateRef.current=next;setState(next);setStorageError(saveState(next))
  },[])
  const finish=useCallback((navigate=true)=>{
    const before=stateRef.current,session=before.active
    if(!session)return
    const finishedAt=Math.min(Date.now(),session.deadline??Date.now())
    commit({...before,active:null,results:[{session,finishedAt},...before.results.filter(r=>r.session.id!==session.id)]})
    if(navigate)go('/hasil/'+session.id)
    else setNotice('Waktu sesi sebelumnya habis. Hasil otomatis disimpan di Riwayat.')
  },[commit])
  // Expiration works even when navigating away from the exam screen; saved absolute deadlines survive reload.
  useEffect(()=>{
    const active=state.active
    if(!active||active.deadline===null)return
    const expire=()=>{if(Date.now()>=active.deadline!&&stateRef.current.active?.id===active.id)finish(currentPath()==='/ujian')}
    expire()
    const timer=window.setInterval(expire,300)
    document.addEventListener('visibilitychange',expire)
    return()=>{window.clearInterval(timer);document.removeEventListener('visibilitychange',expire)}
  },[state.active?.id,state.active?.deadline,finish])
  function activate(session:Session){
    // Confirming a replacement should start its timer now, not when the dialog opened.
    const now=Date.now()
    const fresh={...session,startedAt:now,deadline:session.deadline===null?null:now+session.config.minutes*60000}
    commit({...stateRef.current,active:fresh});setPending(null);setChosenExam(null);go('/ujian')
  }
  function start(session:Session){if(stateRef.current.active){setChosenExam(null);setPending(session)}else activate(session)}
  function dismissDisclaimer(){
    setShowDisclaimer(false)
    try{sessionStorage.setItem(disclaimerKey,'1')}
    catch{/* The user can continue even when browser storage is unavailable. */}
  }
  function errorMessage(error:unknown){setNotice(error instanceof Error?error.message:'Terjadi kesalahan. Coba lagi.')}
  function startExam(config:ExamConfig){try{start(createExam(config))}catch(e){errorMessage(e)}}
  const mistakeIds=[...new Set(state.results.flatMap(r=>r.session.questions.filter(q=>scoreQuestion(q,r.session.answers[q.id])<maximum(q)).map(q=>q.id)))]
  function startPractice(category:Category,topic:string,difficulty:Difficulty|'all',count:number,minutes:number,review:boolean){
    try{start(createPractice(category,topic,difficulty,count,minutes,Date.now(),review?mistakeIds:undefined))}catch(e){errorMessage(e)}
  }
  function markLearned(key:string){if(!stateRef.current.learned.includes(key))commit({...stateRef.current,learned:[...stateRef.current.learned,key]})}
  function erase(){const err=clearState();const fresh={...EMPTY,results:[],learned:[]};stateRef.current=fresh;setState(fresh);setStorageError(err)}
  const result=first==='hasil'?state.results.find(r=>r.session.id===parts[1]):undefined
  const subtest=first==='materi'&&cat==='psiko'?psychotestModes.find(mode=>mode.subtest===parts[2])?.subtest:undefined
  const sourceExam=sourceExams.find(exam=>exam.id===chosenExam?.id)
  const skbPath=first==='skb'||first==='materi'&&cat==='skb'
  const skbSection=first==='skb'?parts[1]:parts[2]
  const skbFormation=skbFormations.find(formation=>formation.id===skbSection)
  const navigationPath=skbPath||first==='latihan'&&cat==='skb'||first==='ujian'&&state.active?.questions[0]?.category==='skb'?'/skb':path
  let page
  if(!first)page=<Home state={state}/>
  else if(skbPath){
    if(skbFormation)page=<SkbPage formation={skbFormation} state={state} onSelect={setChosenExam}/>
    else if(skbSection)page=<Lesson key={path} category="skb" topicId={skbSection} state={state} onLearn={()=>markLearned('skb/'+skbSection)}/>
    else page=<SkbChoices/>
  }
  else if(subtest)page=<PsychotestSetup subtest={subtest} active={state.active} onStart={mode=>{try{start(createPsychotest(mode))}catch(e){errorMessage(e)}}}/>
  else if(first==='materi'&&cat&&parts[2])page=<Lesson key={path} category={cat} topicId={parts[2]} state={state} onLearn={()=>markLearned(cat+'/'+parts[2])}/>
  else if(first==='materi')page=<Materials state={state} category={cat}/>
  else if(first==='latihan'&&cat)page=<PracticeSetup key={path} category={cat} initialTopic={parts[2]} mistakeIds={mistakeIds} onStart={(topic,diff,count,minutes,review)=>startPractice(cat,topic,diff,count,minutes,review)}/>
  else if(first==='tryout')page=<Tryouts active={state.active} onSelect={setChosenExam}/>
  else if(first==='ujian')page=state.active?<ExamPage key={state.active.id} session={state.active} onChange={s=>{if(stateRef.current.active?.id===s.id)commit({...stateRef.current,active:s})}} onFinish={()=>finish(true)}/>:<Empty title="Tidak ada sesi aktif" description="Pilih tryout atau latihan untuk memulai sesi baru." action={<a className="button primary" href="#/tryout">Pilih tryout</a>}/>
  else if(first==='hasil'&&result)page=<ResultPage key={result.session.id} result={result}/>
  else if(first==='riwayat')page=<HistoryPage state={state} onClear={erase}/>
  else page=<Empty title="Halaman tidak ditemukan" description="Kembali ke beranda untuk mulai belajar." action={<a className="button primary" href="#/">Ke beranda</a>}/>
  return <div className="app-shell">
    <a href="#main-content" className="skip-link" onClick={e=>{e.preventDefault();document.getElementById('main-content')?.focus()}}>Lewati ke konten</a>
    <aside className="sidebar"><Logo/><div className="sidebar-body"><Navigation path={navigationPath}/><div className="sidebar-divider"/><div className="sidebar-label">Materi belajar</div><div className="sidebar-categories">{categories.map(c=><a key={c} href={'#/materi/'+c} className={cat===c&&first==='materi'?'active':''}><CategoryIcon category={c} small/><span>{info[c].name}</span><ChevronRight size={15}/></a>)}</div>
      {state.active&&<a className="sidebar-resume" href="#/ujian"><Clock3 size={19}/><div><b>Lanjutkan sesi</b><span>{state.active.config.name}</span></div><ChevronRight size={15}/></a>}
      </div><div className="sidebar-foot"><LockKeyhole size={18}/><div><b>Latihan tanpa akun</b><span>Progres tersimpan di perangkatmu.</span></div></div></aside>
    <header className="mobile-header"><Logo/><span className="mobile-header-icon"><GraduationCap size={23}/></span></header>
    <main className={'main'+(first==='ujian'?' exam-main':'')} id="main-content" tabIndex={-1}>
      <div className="main-inner">{storageError&&<div className="warning-notice" role="alert"><TriangleAlert size={19}/>{storageError}</div>}{notice&&<div className="warning-notice" role="status"><TriangleAlert size={19}/><span>{notice}</span><button onClick={()=>setNotice(null)} className="button secondary small">Tutup</button></div>}{page}
      <footer className="footer"><span>© {new Date().getFullYear()} NalarCPNS · <strong className="footer-credit">by muhirsyad</strong></span><span>Platform latihan independen · Bukan situs resmi BKN</span></footer></div>
    </main>
    <Navigation path={navigationPath} mobile/>
    {showDisclaimer&&<Dialog title="Pemberitahuan latihan" onClose={dismissDisclaimer}>
      <p>Soal dan pembahasan di NalarCPNS hanya untuk latihan dan referensi belajar. Untuk ketentuan seleksi CPNS, gunakan pengumuman resmi dari instansi penyelenggara.</p>
      <div className="modal-actions"><button className="button primary" onClick={dismissDisclaimer}>Saya mengerti</button></div>
    </Dialog>}
    {chosenExam&&<Dialog title={chosenExam.name} onClose={()=>setChosenExam(null)}>
      <p>{chosenExam.description}</p>
      <div className="modal-stats"><div><ListChecks size={21}/><strong>{totalQuestions(chosenExam)} soal</strong></div><div><Clock3 size={21}/><strong>{chosenExam.minutes} menit tryout</strong></div></div>
      <h3>Petunjuk pengerjaan</h3>
      <ul className="instructions">
        <li>Waktu tryout berjalan sejak Anda menekan mulai, termasuk saat berpindah halaman.</li>
        <li>Selama tryout, Anda dapat menandai ragu-ragu dan mengubah jawaban selama waktu tersedia.</li>
        <li>Jawaban kosong bernilai 0. Kunci dan pembahasan tryout tersedia setelah selesai.</li>
        {sourceExam&&<li>Mode latihan berjalan tanpa timer dan menampilkan pembahasan setelah setiap jawaban.</li>}
        {chosenExam.official&&<li>Penilaian mengikuti acuan kebutuhan umum TA 2026; tidak menentukan kelulusan resmi.</li>}
      </ul>
      <div className="modal-actions">
        <button className="button secondary" onClick={()=>setChosenExam(null)}>Batal</button>
        {sourceExam&&<button className="button secondary" onClick={()=>start(createSourcePractice(sourceExam))}>Mulai latihan</button>}
        <button className="button primary" onClick={()=>startExam(chosenExam)}>Mulai tryout <ChevronRight size={18}/></button>
      </div>
    </Dialog>}
    {pending&&<Dialog title="Ganti sesi aktif?" onClose={()=>setPending(null)}><p>Sesi sebelumnya belum selesai. Memulai sesi baru akan membuang jawaban yang belum dikumpulkan pada sesi tersebut.</p><div className="modal-actions"><button className="button secondary" onClick={()=>setPending(null)}>Batal</button><button className="button primary" onClick={()=>activate(pending)}>Mulai sesi baru</button></div></Dialog>}
  </div>
}
