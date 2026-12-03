import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Action, Icon, Photo, usePanel } from '../shared'
import { Showcase,type Slide } from '../components/Showcase'
const slides:Slide[]=[
 {title:'Full Self-Driving (Supervised)',sub:'Introducing v15',image:'fsd-bridge',mobile:'fsd-mobile',video:'fsd-drive',primary:'Schedule Demo',url:'demo',secondary:'Learn More',to:'/fsd'},
 {title:'Model Y',sub:'2.99% APR Available',image:'model-y',mobile:'model-y-mobile',primary:'Order Now',url:'/design/modely',secondary:'Learn More',to:'/modely'},
 {title:'Model 3',sub:'1.99% APR Available',image:'model-3',mobile:'model-3-mobile',primary:'Order Now',url:'/design/model3',secondary:'Learn More',to:'/model3'},
]
type Card = [string,string,string,string,string,string?]
const vehicles:Card[]=[
 ['Long Wheelbase Midsize SUV','Model Y L Premium','Starting at $61,990²','model-y','/modely','/design/modely?trim=l'],
 ['Sport Sedan','Model 3','Lease From $439/mo','model-3','/model3','/design/model3'],
 ['Midsize SUV','Model Y','Lease From $499/mo','model-y','/modely','/design/modely'],
 ['Utility Truck','Cybertruck','Stainless-steel electric pickup','cybertruck','/cybertruck'],
 ['Sports Car','Roadster','Active aerodynamics','roadster','/roadster'],
 ['','Certified Pre-Owned','Explore available vehicles','model-s','https://www.tesla.com/inventory/used/my'],
]
const energy:Card[]=[['','Solar Panels','Generate electricity at home','energy-house','/energy'],['','Powerwall','Store energy for outages','powerwall','/powerwall'],['','Megapack','Grid-scale battery storage','megapack','/megapack']]
function Rail({cards,label}:{cards:Card[],label:string}){
 const ref=useRef<HTMLDivElement>(null),[at,setAt]=useState(0)
 const scroll=(index:number)=>{const el=ref.current?.children[index] as HTMLElement|undefined;if(el&&ref.current)ref.current.scrollTo({left:el.offsetLeft-(ref.current.children[0] as HTMLElement).offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 return <section className="rail-wrap" aria-label={label}><div className="rail" ref={ref} onScroll={()=>{if(!ref.current)return;const first=ref.current.children[0] as HTMLElement;setAt(Math.min(cards.length-1,Math.round(ref.current.scrollLeft/(first.offsetWidth+16))))}}>
 {cards.map(([type,name,sub,img,to,order])=><article className="image-card" key={name}><Photo name={img}/><div className="card-dim"/><span>{type}</span><div className="card-copy"><h2>{name}</h2><p>{sub}</p><div className="actions">{order&&<Action to={order}>Order Now</Action>}<Action light to={to}>Learn More</Action></div></div></article>)}</div>
 <div className="rail-controls"><button aria-label={'Previous '+label} disabled={at===0} onClick={()=>scroll(at-1)}><Icon name="prev" size={17}/></button><span>{at+1} / {cards.length}</span><button aria-label={'Next '+label} disabled={at===cards.length-1} onClick={()=>scroll(at+1)}><Icon name="next" size={17}/></button></div></section>
}
export default function Home(){const panel=usePanel();return <>
 <Showcase slides={slides}/>
 <div className="home-content">
 <section className="fsd-feature"><div className="fsd-info"><div><h2>Full Self-Driving <span>(Supervised)</span></h2><p>v15 Rolling Out Now<sup>1</sup></p></div><div className="fsd-stats"><div><strong>7×</strong><small>Fewer Collisions¹</small></div><div><strong>18B+</strong><small>Miles Driven¹</small></div></div><div className="actions"><Action onClick={()=>panel('demo')}>Schedule Demo</Action><Action light to="/fsd">Learn More</Action></div></div><Link className="fsd-poster" to="/fsd" aria-label="Explore supervised driving"><Photo name="fsd-hero" alt="The coastal highway from the driver's seat"/></Link></section>
 </div><Rail label="vehicles" cards={vehicles}/>
 <div className="home-content"><div className="promos"><article><div><h2>Current Offers</h2><p>Explore limited-time offers on Tesla vehicles.</p><Action light to="https://www.tesla.com/current-offers">Learn More</Action></div><Photo name="model3-detail"/></article><article><div><h2>2026 Annual Shareholder Meeting</h2><Action light to="https://ir.tesla.com/">Learn More</Action></div><Photo name="megapack"/></article></div>
 <section className="charge-feature"><Photo name="charging" alt="Tesla Supercharger station"/><div><h2>Find Your Charge</h2><p>Explore Superchargers along your route and charging options at home.</p><div className="actions"><Action to="https://www.tesla.com/findus">Find a Charger</Action><Action light to="/charging">Learn More</Action></div></div></section></div>
 <Rail label="energy products" cards={energy}/>
 <div className="fineprint"><p>¹ Eligible vehicles only. The safety comparison and mileage shown reflect Tesla’s reporting at the research date. Active driver supervision is required. <a href="https://www.tesla.com/VehicleSafetyReport" target="_blank" rel="noreferrer">Safety methodology</a></p><p>² Reference prices and offers reflect the December 2, 2026 US homepage. Taxes and fees may apply. All amounts in the design studio are simulated.</p></div>
 </>}
