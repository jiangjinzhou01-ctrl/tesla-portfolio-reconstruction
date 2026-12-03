import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { asset, Icon, Logo, useModal, usePanel } from '../shared'

type Item = [string,string,string?,string?]
type Section = { items:Item[], links:[string,string][] }
const site='https://www.tesla.com'
const groups:Record<string,Section>={
 Vehicles:{items:[
 ['Model 3','/model3','config/model3-red-sport.webp','/design/model3'],['Model Y','/modely','config/modely-gray-aero.webp','/design/modely'],
 ['Cybertruck','/cybertruck','media/cybertruck.webp'],['Roadster','/roadster','media/roadster.webp'],['Full Self-Driving (Supervised)','/fsd','media/fsd-hero.webp'],['Inventory',site+'/inventory/new/my','media/model-y.webp']],
 links:[['Current Offers',site+'/current-offers'],['Demo Drive','demo'],['Trade-In',site+'/tradein'],['Vehicle Safety Report',site+'/VehicleSafetyReport'],['Certified Pre-Owned',site+'/inventory/used/my'],['Trip Planner',site+'/trips'],['Compare','/compare'],['Safety',site+'/safety'],['Fleet',site+'/fleet'],['Model S','/models'],['Model X','/modelx']]},
 Energy:{items:[['Solar Panels','/energy','media/energy-house.webp'],['Powerwall','/powerwall','media/powerwall.webp'],['Megapack','/megapack','media/megapack.webp']],links:[['Tesla Energy','/energy'],['Why Solar',site+'/solarpanels'],['Commercial','/megapack'],['Utilities','/megapack']]},
 Charging:{items:[['Charging','/charging','media/charging.webp'],['Home Charging',site+'/home-charging','media/energy-house.webp'],['Supercharging',site+'/supercharger','media/charging.webp']],links:[['Help Me Charge','/charging'],['Find a Supercharger',site+'/findus'],['Charging With NACS',site+'/NACS'],['Host a Supercharger',site+'/host-a-supercharger']]},
 Robotaxi:{items:[],links:[['Explore Robotaxi',site+'/robotaxi'],['Safety',site+'/robotaxi/safety'],['Support',site+'/support/robotaxi']]},
 Semi:{items:[],links:[['Explore Semi',site+'/semi'],['Semi Charging for Business',site+'/semi-charging']]},
 Discover:{items:[],links:[['Demo Drive','demo'],['Compare Models','/compare'],['Current Offers',site+'/current-offers'],['Find Us',site+'/findus'],['About',site+'/about'],['Careers',site+'/careers'],['Investor Relations','https://ir.tesla.com']]},
 Shop:{items:[],links:[['Charging','https://shop.tesla.com/category/charging'],['Vehicle Accessories','https://shop.tesla.com/'],['Apparel','https://shop.tesla.com/category/apparel'],['Lifestyle','https://shop.tesla.com/category/lifestyle']]},
}
function NavLink({to,children,onGo}:{to:string,children:React.ReactNode,onGo:()=>void}){
 const panel=usePanel()
 if(to==='demo')return <button onClick={()=>{onGo();panel('demo')}}>{children}</button>
 if(to.startsWith('http'))return <a href={to} target="_blank" rel="noreferrer" onClick={onGo}>{children}</a>
 return <Link to={to} onClick={onGo}>{children}</Link>
}
export function Header(){
 const {pathname}=useLocation(), panel=usePanel()
 const [menu,setMenu]=useState<string|null>(null)
 const [mobile,setMobile]=useState(false),[scrolled,setScrolled]=useState(false)
 const ref=useRef<HTMLElement>(null), trigger=useRef<HTMLButtonElement|null>(null),delay=useRef<ReturnType<typeof setTimeout>|null>(null)
 const design=pathname.startsWith('/design'), home=pathname==='/'
 const campaign=pathname==='/model3'||pathname==='/modely'
 const [hidePromo,setHidePromo]=useState(false)
 function cancel(){if(delay.current)clearTimeout(delay.current)}
 function close(){cancel();setMobile(false);setMenu(null)}
 useModal(mobile,close,ref)
 useEffect(()=>{close();setHidePromo(false)},[pathname])
 useEffect(()=>{const update=()=>setScrolled(window.scrollY>44);update();window.addEventListener('scroll',update,{passive:true});return ()=>window.removeEventListener('scroll',update)},[])
 useEffect(()=>{const resize=()=>{if(innerWidth>1000)setMobile(false);else if(!mobile)setMenu(null)};window.addEventListener('resize',resize);return ()=>window.removeEventListener('resize',resize)},[mobile])
 useEffect(()=>()=>cancel(),[])
 function end(){close();trigger.current?.focus()}
 const open=!!menu||mobile
 const cards=menu&&groups[menu]?.items, links=menu&&groups[menu]?.links
 return <>
 {campaign&&!hidePromo&&<div className="promo">Trade In Your Gas Car and Receive 2,000 Free Supercharging Miles <a href={site+'/tradein'} target="_blank" rel="noreferrer">Get a Trade-In Estimate</a><button aria-label="Dismiss promotion" onClick={()=>setHidePromo(true)}><Icon name="close" size={14}/></button></div>}
 <header ref={ref} className={['header',home?'home-header':'',design?'design-header':'',!home&&!design?'overlay-header':'',open?'open':'',scrolled?'scrolled':'',campaign&&!hidePromo?'with-promo':''].join(' ')}
 onMouseLeave={()=>{if(!mobile)delay.current=setTimeout(()=>setMenu(null),200)}}
 onMouseEnter={cancel} onKeyDown={e=>{if(e.key==='Escape')end()}} onBlur={e=>{if(!mobile&&!e.currentTarget.contains(e.relatedTarget))close()}}>
 <div className="nav-row"><Link className="brand" to="/" aria-label="Tesla homepage" onClick={close}><Logo/></Link>
 {!design&&<nav className="desktop-nav" aria-label="Main navigation">{Object.keys(groups).map(g=><button key={g} aria-expanded={menu===g} aria-controls="product-menu" onMouseEnter={e=>{cancel();trigger.current=e.currentTarget;setMenu(g)}} onClick={e=>{trigger.current=e.currentTarget;setMenu(g)}}>{g}</button>)}</nav>}
 <div className="nav-tools">{!design&&<button aria-label="Help" onClick={()=>{close();panel('help')}}><Icon name="help"/></button>}<button aria-label="Select region" onClick={()=>{close();panel('region')}}><Icon name="globe"/>{design&&' US'}</button>{!design&&<button aria-label="Saved designs" onClick={()=>{close();panel('saved')}}><Icon name="account"/></button>}</div>
 {!design&&<button className="mobile-trigger" onClick={()=>{setMenu(null);setMobile(true)}}>Menu</button>}</div>
 {mobile&&<div className="mobile-menu-top">{menu&&<button onClick={()=>setMenu(null)} aria-label="Back to main menu"><Icon name="prev"/></button>}<button aria-label="Close menu" onClick={close}><Icon name="close"/></button></div>}
 {mobile&&!menu&&<nav className="mobile-list" aria-label="Mobile navigation">{Object.keys(groups).map(g=><button key={g} onClick={()=>setMenu(g)}>{g}<Icon name="next" size={18}/></button>)}<hr/>{([['help','Help'],['saved','Saved Designs'],['region','United States · English']] as const).map(([p,t])=><button key={p} onClick={()=>{close();panel(p)}}>{t}</button>)}</nav>}
 {menu&&<section className={'mega '+(!cards?.length?'links-only':'')} id="product-menu" aria-label={menu}>
 <h2 className="mobile-group-name">{menu}</h2>
 {cards&&cards.length>0&&<div className="menu-tiles">{cards.map(([name,url,img,order])=><div className="menu-tile" key={name}><NavLink to={url} onGo={close}><img src={asset(img!)} alt=""/><strong>{name}</strong></NavLink><div><NavLink to={url} onGo={close}>Learn</NavLink>{order&&<NavLink to={order} onGo={close}>Order</NavLink>}</div></div>)}</div>}
 <div className="menu-links">{links&&links.map(([label,to])=><NavLink key={label} to={to} onGo={close}>{label}</NavLink>)}</div></section>}
 </header>
 {open&&!mobile&&<div className="menu-backdrop" aria-hidden="true" onMouseEnter={close} onClick={close}/>}
 </>
}
