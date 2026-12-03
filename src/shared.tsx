import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type Model = 'model3' | 'modely'
export type Panel = 'demo' | 'help' | 'region' | 'saved' | 'credits' | null
export const UiContext = createContext<(panel: Panel) => void>(() => {})
export const usePanel = () => useContext(UiContext)
export const asset = (path: string) => import.meta.env.BASE_URL + path
export const money = (price: number) => new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0}).format(price)
export const modelName = (model: Model) => model === 'model3' ? 'Model 3' : 'Model Y'
export function Logo() {
  return <svg className="wordmark" viewBox="0 0 342 35" fill="currentColor" aria-hidden="true"><path d="M0 .1a9.7 9.7 0 0 0 7 7h11l.5.1v27.6h6.8V7.3L26 7h11a9.8 9.8 0 0 0 7-7H0zm238.6 0h-6.8v34.8H263a9.7 9.7 0 0 0 6-6.8h-30.3V0zm-52.3 6.8c3.6-1 6.6-3.8 7.4-6.9l-38.1.1v20.6h31.1v7.2h-24.4a13.6 13.6 0 0 0-8.7 7h39.9v-21h-31.2v-7zm116.2 28h6.7v-14h24.6v14h6.7v-21h-38zM85.3 7h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7m0 13.8h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7m0 14.1h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7M308.5 7h26a9.6 9.6 0 0 0 7-7h-40a9.6 9.6 0 0 0 7 7"/></svg>
}
const paths = {
  next: <path d="m9 5 7 7-7 7"/>, prev: <path d="m15 5-7 7 7 7"/>, down: <path d="m5 9 7 7 7-7"/>,
  close:<path d="m5 5 14 14M19 5 5 19"/>, check:<path d="m4 12 5 5L20 6"/>,
  globe:<><circle cx="12" cy="12" r="9.3"/><ellipse cx="12" cy="12" rx="4.2" ry="9.3"/><path d="M3 10h18M3 14h18"/></>,
  account:<><circle cx="12" cy="12" r="9.3"/><circle cx="12" cy="9.2" r="2.8"/><path d="M5.7 18c1.3-4.9 11.3-4.9 12.6 0"/></>,
  help:<><circle cx="12" cy="12" r="9.3"/><path d="M9.1 9a3 3 0 0 1 5.9 0c0 2-3 2.1-3 4.7M12 16.4v.2"/></>,
  pause:<g fill="currentColor" stroke="none"><rect x="6" y="4" width="4" height="16" rx=".8"/><rect x="14" y="4" width="4" height="16" rx=".8"/></g>,
  play:<path d="m7 4 13 8-13 8z" fill="currentColor" stroke="none"/>,
  drive:<><circle cx="12" cy="12" r="9" /><path d="M3.7 9.4h16.6M4 10c6 0 7 4.5 7 10M20 10c-6 0-7 4.5-7 10"/></>,
  chat:<><path fill="currentColor" stroke="none" d="M2 4h20v13H10l-5 4v-4H2z"/><path stroke="white" d="M7 10h.3m4.5 0h.3m4.5 0h.3"/></>,
  up:<path d="M12 20V4m-6 6 6-6 6 6"/>, plug:<><path d="M7 3v5m8-5v5M5 8h12v4a6 6 0 0 1-12 0zm6 10v3"/></>,
  pin:<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.3"/></>,
  sound:<><path d="M4 9h4l5-4v14l-5-4H4zM16 9q4 3 0 6"/></>,
}
export type IconName = keyof typeof paths
export function Icon({name,size=22}:{name:IconName,size?:number}){return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>}
export function Action({to,children,light=false,onClick}:{to?:string,children:ReactNode,light?:boolean,onClick?:()=>void}){
  const className='cta'+(light?' light':'')
  return to ? to.startsWith('http') ? <a className={className} href={to} target="_blank" rel="noreferrer">{children}</a>:<Link className={className} to={to}>{children}</Link>:<button className={className} onClick={onClick}>{children}</button>
}
export function Photo({name,alt='',mobile,eager=false,className=''}:{name:string,alt?:string,mobile?:string,eager?:boolean,className?:string}) {
 return <picture className={'photo '+className}>{mobile&&<source media="(max-width:600px) and (orientation:portrait)" srcSet={asset('media/'+mobile+'.webp')}/>}<img loading={eager?'eager':'lazy'} fetchPriority={eager?'high':undefined} decoding="async" src={asset('media/'+name+'.webp')} alt={alt}/></picture>
}
export function useModal(active:boolean,close:()=>void,container:React.RefObject<HTMLElement|null>) {
 const latest=useRef(close)
 useEffect(()=>{latest.current=close},[close])
 useEffect(()=>{
  if(!active)return
  const before=document.activeElement as HTMLElement|null
  const old=document.body.style.overflow
  document.body.style.overflow='hidden'
  const first=()=>Array.from(container.current?.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input:not([disabled]),select,textarea,[tabindex="0"]')??[]).filter(el=>el.getClientRects().length)
  first()[0]?.focus({preventScroll:true})
  const key=(e:KeyboardEvent)=>{
   if(e.key==='Escape'){e.preventDefault();latest.current();return}
   if(e.key!=='Tab')return
   const list=first()
   if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1)?.focus()}
   else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0]?.focus()}
  }
  document.addEventListener('keydown',key)
  return ()=>{document.body.style.overflow=old;document.removeEventListener('keydown',key);if(before?.isConnected)before.focus({preventScroll:true})}
 },[active,container])
}
