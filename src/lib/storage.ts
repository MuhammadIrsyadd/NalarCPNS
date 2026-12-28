import type { Result, Session } from '../types.ts'
import { refreshPracticeCopy } from './engine.ts'
export type AppState = { active:Session|null; results:Result[]; learned:string[] }
export const EMPTY:AppState={active:null,results:[],learned:[]}
const KEY='nalarcpns-state-v1'
export function loadState():{data:AppState;error:string|null} {
  try {
    const raw=localStorage.getItem(KEY)
    if(!raw) return {data:{...EMPTY,results:[],learned:[]},error:null}
    const parsed=JSON.parse(raw)
    if(!Array.isArray(parsed.results)||!Array.isArray(parsed.learned)) throw new Error('Invalid local data')
    const active=parsed.active?refreshPracticeCopy(parsed.active):null
    const results=parsed.results.map((result:Result)=>({...result,session:refreshPracticeCopy(result.session)}))
    return {data:{active,results,learned:parsed.learned},error:null}
  } catch {
    return {data:{...EMPTY,results:[],learned:[]},error:'Penyimpanan lokal tidak dapat dibaca. Latihan tetap dapat digunakan, tetapi riwayat mungkin tidak tersimpan.'}
  }
}
export function saveState(data:AppState):string|null {
  try { localStorage.setItem(KEY,JSON.stringify(data));return null }
  catch { return 'Penyimpanan browser tidak tersedia atau penuh. Hasil tetap terlihat selama halaman ini terbuka.' }
}
export function clearState():string|null {
  try {localStorage.removeItem(KEY);return null}
  catch {return 'Data lokal tidak dapat dihapus dari penyimpanan browser.'}
}
