import { type Model } from './shared'
export const paints = {gray:{name:'Stealth Grey',price:0},white:{name:'Pearl White Multi-Coat',price:1000},blue:{name:'Deep Blue Metallic',price:1500},red:{name:'Ultra Red',price:2000}}
export type Paint = keyof typeof paints
export type Build = { model:Model, trim:string, paint:Paint, wheel:'aero'|'sport', interior:'black'|'white', fsd:boolean,charger:boolean }
export const grades = {
 model3:[{id:'base',name:'Rear-Wheel Drive',price:36990,range:321,speed:125,accel:'5.8'},{id:'premium',name:'Premium All-Wheel Drive',price:47990,range:346,speed:125,accel:'4.2'},{id:'performance',name:'Performance All-Wheel Drive',price:54990,range:298,speed:163,accel:'2.9'}],
 modely:[{id:'base',name:'Rear-Wheel Drive',price:39990,range:348,speed:125,accel:'6.8'},{id:'premium',name:'Premium All-Wheel Drive',price:49990,range:327,speed:125,accel:'4.6'},{id:'l',name:'L Premium All-Wheel Drive',price:61990,range:337,speed:125,accel:'4.5'},{id:'performance',name:'Performance All-Wheel Drive',price:57990,range:306,speed:155,accel:'3.3'}],
}
export const baseBuild=(model:Model):Build=>({model,trim:'base',paint:'gray',wheel:'aero',interior:'black',fsd:false,charger:false})
export function normalize(input:Partial<Build>,model:Model):Build{
 const from={...baseBuild(model),...input},trim=grades[model].some(t=>t.id===from.trim)?from.trim:'base'
 return {model,trim,paint:Object.hasOwn(paints,from.paint)&&(trim!=='base'||['gray','white'].includes(from.paint))?from.paint:'gray',
 wheel:trim==='performance'||from.wheel==='sport'?'sport':'aero',
 interior:trim!=='base'&&from.interior==='white'?'white':'black',fsd:from.fsd===true,charger:from.charger===true}
}
export const grade=(b:Build)=>grades[b.model].find(t=>t.id===b.trim)!
export function items(b:Build):[string,number][] {return [[grade(b).name,grade(b).price],[paints[b.paint].name,paints[b.paint].price],[b.wheel==='sport'?'Sport Wheels':'Aero Wheels',b.wheel==='sport'&&b.trim!=='performance'?1500:0],[b.interior==='white'?'Black and White Interior':'All Black Interior',b.interior==='white'?1000:0],...(b.charger?[['Wall Connector',450] as [string,number]]:[]),...(b.fsd?[['Supervised Driving · First Month',99] as [string,number]]:[])]}
export const total=(b:Build)=>items(b).reduce((sum,[,n])=>sum+n,0)
export function readBuild(model:Model,kind:'draft'|'saved'):Build|null{
 try{const raw=localStorage.getItem('studio-v1-'+kind+'-'+model);if(!raw)return null;const data=JSON.parse(raw);return data&&typeof data==='object'&&data.model===model?normalize(data,model):null}catch{return null}
}
export function writeBuild(b:Build,kind:'draft'|'saved'){try{localStorage.setItem('studio-v1-'+kind+'-'+b.model,JSON.stringify(b));return true}catch{return false}}
export const buildImage=(b:Build,view:number)=>'config/'+b.model+(view===2?'-interior-'+b.interior:'-'+b.paint+'-'+b.wheel+(view===1?'-rear':''))+'.webp'
