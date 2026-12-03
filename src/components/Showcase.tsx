import { useEffect, useRef, useState } from 'react'
import { Action, asset, Icon, Photo, usePanel } from '../shared'

export type Slide = {title:string,sub:string,image:string,mobile?:string,video?:string,primary:string,url:string,secondary:string,to:string}
export function Showcase({slides,product=false}:{slides:Slide[],product?:boolean}){
 const panel=usePanel(), [index,setIndex]=useState(0), [paused,setPaused]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 const [visible,setVisible]=useState(true), [pageActive,setPageActive]=useState(!document.hidden)
 const [watched,setWatched]=useState<number[]>([0])
 const frame=useRef<HTMLElement>(null),vid=useRef<HTMLVideoElement>(null), start=useRef<[number,number]>([0,0])
 function change(n:number,manual=false){const next=(n+slides.length)%slides.length;setIndex(next);setWatched(old=>old.includes(next)?old:[...old,next]);if(manual)setPaused(true)}
 useEffect(()=>{const observer=new IntersectionObserver(entries=>setVisible(entries[0].isIntersecting));if(frame.current)observer.observe(frame.current);const update=()=>setPageActive(!document.hidden);document.addEventListener('visibilitychange',update);return ()=>{observer.disconnect();document.removeEventListener('visibilitychange',update)}},[])
 useEffect(()=>{if(paused||!visible||!pageActive||slides.length<2)return
 const id=window.setTimeout(()=>change(index+1),10000);return ()=>clearTimeout(id)
 },[index,paused,visible,pageActive,slides.length])
 useEffect(()=>{const video=vid.current;if(!video)return
 if(index===0&&!paused&&visible&&pageActive)video.play().catch(()=>{});else video.pause()
 },[index,paused,visible,pageActive])
 const active=slides[index]
 return <section ref={frame} className={'showcase '+(product?'product-showcase':'home-showcase')} aria-label={product?'Vehicle highlights':'Featured products'} aria-roledescription="carousel"
 onTouchStart={e=>{start.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-start.current[0],dy=e.changedTouches[0].clientY-start.current[1];if(Math.abs(dx)>52&&Math.abs(dx)>Math.abs(dy)*1.4)change(index+(dx<0?1:-1),true)}}>
 {slides.map((s,i)=><div key={s.title} className={'slide-media '+(i===index?'selected':'')} aria-hidden="true">{watched.includes(i)&&<><Photo name={s.image} mobile={s.mobile} eager={true}/>{s.video&&<video className="hero-film" ref={vid} muted playsInline loop poster={asset('media/'+s.image+'.webp')} preload="none" onError={e=>{e.currentTarget.hidden=true}}><source src={asset('media/'+s.video+'.mp4')} type="video/mp4" media="(min-width:601px)"/><source src={asset('media/fsd-film-mobile.mp4')} type="video/mp4" media="(max-width:600px)"/></video>}</>}</div>)}
 <div className="hero-shade"/>
 <div className="hero-copy" key={active.title} aria-live={paused?'polite':'off'}><h1>{active.title}</h1><p>{active.sub}</p><div className="actions"><Action to={active.url==='demo'?undefined:active.url} onClick={()=>panel('demo')}>{active.primary}</Action>{active.to==='compare-in-page'?<Action light onClick={()=>document.getElementById('compare')?.scrollIntoView()}>{active.secondary}</Action>:<Action to={active.to} light>{active.secondary}</Action>}</div></div>
 {slides.length>1&&<>{(['prev','next'] as const).map((dir,i)=><button className={'slide-arrow '+dir} key={dir} aria-label={(i?'Next':'Previous')+' slide'} onClick={()=>change(index+(i?1:-1),true)}><Icon name={dir} size={21}/></button>)}<div className="dots">{slides.map((s,i)=><button key={s.title} onClick={()=>change(i,true)} aria-label={'Show '+s.title} aria-current={i===index?'true':undefined}><span/></button>)}</div><button className="playback" aria-label={paused?'Play slideshow':'Pause slideshow'} onClick={()=>setPaused(p=>!p)}><Icon name={paused?'play':'pause'} size={17}/></button></>}
 </section>
}
