import React from 'react';
import {CAP,ip,sp,mix} from '../../kit';
import {PROPS} from '../props';
import {P,CREAM,CORAL,MINT,NIGHT,gold} from './kit23';
import {Me,Cerebro,Botones,clamp} from './props117';
// Cartel con el LA repetido en el salto de línea. No se señala hasta la escena 3 (mode 2).
const L={stroke:NIGHT,strokeWidth:9,strokeLinejoin:'round',strokeLinecap:'round'} as const;
const SZ=128,GAP=.27,AN:Record<string,number>={UN:1.276,'DÍA':1.703,EN:1.141,LA:1.09,PLAYA:2.84};
const fila=(ws:string[],y:number)=>{const tot=ws.reduce((t,w)=>t+AN[w],0)+GAP*(ws.length-1);let x=-tot/2;return ws.map(w=>{const o={w,x:(x+AN[w]/2)*SZ,y,an:AN[w]*SZ};x+=AN[w]+GAP;return o;});};
const PAL=[...fila(['UN','DÍA','EN','LA'],-58),...fila(['LA','PLAYA'],106)]; // 3 y 4 = los dos LA
type Est={op?:number;hi?:string;k?:number;dx?:number;dy?:number;rot?:number;tacha?:number};
const Cartel:React.FC<{x?:number;y?:number;s?:number;rot?:number;poste?:boolean;est?:(i:number)=>Est;children?:React.ReactNode}>=({x=0,y=0,s=1,rot=0,poste=true,est,children})=><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
 {poste&&[-250,250].map(a=><g key={a}><rect x={a-26} y={120} width={52} height={430} fill="#9A5F33" {...L}/><path d={`M${a-6} 230V500`} stroke="#7A4522" strokeWidth={6}/></g>)}
 <rect x={-452} y={-216} width={904} height={404} rx={34} fill="#9A5F33" {...L}/><rect x={-424} y={-188} width={848} height={348} rx={18} fill={CREAM} {...L} strokeWidth={6}/>
 {[[-436,-200],[436,-200],[-436,174],[436,174]].map(([a,b])=><circle key={`${a}${b}`} cx={a} cy={b} r={6} fill={NIGHT}/>)}
 {PAL.map((q,i)=>{const e=est?.(i)??{},k=e.k??0;return <g key={i} transform={`translate(${q.x+(e.dx??0)} ${q.y-SZ*.36+(e.dy??0)}) rotate(${e.rot??0}) scale(${1+.08*k})`}><g opacity={e.op??1}>
  {k>0&&<rect x={-q.an/2-15} y={-70} width={q.an+30} height={140} rx={24} fill={e.hi??gold} opacity={clamp(k)} stroke={NIGHT} strokeWidth={7}/>}
  <text y={SZ*.36} textAnchor="middle" fontFamily={CAP} fontSize={SZ} fill={k>.5&&e.hi===CORAL?CREAM:NIGHT}>{q.w}</text>
  </g>{!!e.tacha&&<path d={`M${-q.an/2-10} 14L${-q.an/2-10+(q.an+20)*clamp(e.tacha)} -14`} stroke={CORAL} strokeWidth={18} strokeLinecap="round"/>}</g>;})}
 {children}</g>;
const Palmera=(x:number,y:number,s:number,f:number)=><g transform={`translate(${x} ${y}) scale(${s})`} {...L}><path d="M-16 300C-6 190 -4 90 22 0L48 6C30 100 28 200 34 300Z" fill="#A86B3C"/><path d="M4 210H32M8 140H34M16 70H42" fill="none" strokeWidth={6}/><g transform={`translate(36 0) rotate(${Math.sin(f/16)*3})`}>{[-165,-130,-50,-12,25,155].map(r=><path key={r} transform={`rotate(${r})`} d="M0 0C50 -46 120 -40 176 14C120 4 60 18 0 0Z" fill="#37A96B"/>)}<circle cx={-8} cy={14} r={15} fill="#7A4522"/><circle cx={18} cy={18} r={15} fill="#7A4522"/></g></g>;
const Sombrilla=(x:number,y:number,s:number)=><g transform={`translate(${x} ${y}) rotate(-12) scale(${s})`} {...L}><path d="M0 -100V120" strokeWidth={20}/><path d="M0 -100V120" stroke={CREAM} strokeWidth={8}/><path d="M-130 -60C-120 -160 120 -160 130 -60Z" fill={CREAM}/><path d="M-130 -60C-124 -112 -70 -134 -40 -135C-58 -112 -60 -86 -58 -60ZM-8 -136H8C50 -120 58 -90 58 -60H-58C-58 -90 -50 -120 -8 -136ZM130 -60" fill={CORAL}/></g>;
const tronco=<path d="M335 -60C330 60 338 180 322 330H374C384 200 376 60 378 -60Z" fill="#A86B3C" {...L}/>;
const Arena=({f}:{f:number})=><g><path d="M-700 420C-420 250 -140 300 60 292C260 284 460 250 700 400V470C560 455 440 485 300 472S20 455 -140 474S-480 458 -700 470Z" fill="#EBCB8B" {...L}/><g fill="#C9A25E">{[[-120,350],[40,372],[190,340],[330,372],[420,330]].map(([x,y])=><circle key={x} cx={x} cy={y} r={6}/>)}</g>{Sombrilla(372,225,.72)}<g transform={`translate(70 350) rotate(${Math.sin(f/20)*6})`}><path d="M0 -38L11 -12L38 -9L17 9L24 36L0 21L-24 36L-17 9L-38 -9L-11 -12Z" fill={CORAL} {...L} strokeWidth={7}/></g></g>;
const Playa:React.FC<{f:number}>=({f})=><g><rect x={-320} y={-230} width={640} height={460} fill="#8FD8F2"/><circle cx={-170} cy={-120} r={58} fill={gold} {...L}/><g stroke={gold} strokeWidth={13} strokeLinecap="round">{[0,1,2,3,4,5,6,7].map(i=><path key={i} transform={`translate(-170 -120) rotate(${i*45+f})`} d="M80 0H104"/>)}</g>
 <path d="M-320 -10H320V230H-320Z" fill="#2F8FD0"/>{[0,1].map(i=><path key={i} d={`M-360 ${25+i*36}${'q20 -16 40 0t40 0'.repeat(10)}`} transform={`translate(${((f*(1+i*.5))%80)-40} 0)`} fill="none" stroke={CREAM} strokeWidth={8} strokeLinecap="round" opacity={.8}/>)}
 <path d="M-320 120C-160 70 40 92 320 60V230H-320Z" fill="#EBCB8B" {...L}/>{Palmera(195,-90,.85,f)}{Sombrilla(-60,90,.85)}</g>;
const Fr:React.FC<P>=({p,f,a})=>{
 const m=p.mode,k=p.k??0,sw=Math.sin(f/22)*.5;
 if(m===0) return <g>{tronco}{Palmera(330,-330,1.1,f)}<g transform={`translate(0 -125) scale(${mix(1.0,1.04,clamp(k))})`}><Cartel rot={sw} s={1}/></g><Arena f={f}/></g>;
 if(m===1){const h=.25+.75*Math.abs(Math.sin(f/3.2)),b=clamp(sp(f,4,12,150),0,1.06);return <g><Me x={-292} y={45} s={.92} gorro={false} open={f<92?h:.2} blink={f%50>46}/>
   <g transform={`translate(-160 30) scale(${Math.max(.01,b)}) translate(160 -30)`}><path d="M-120 -310H410Q450 -310 450 -270V130Q450 170 410 170H-20L-165 60L-160 -270Q-160 -310 -120 -310Z" fill={CREAM} {...L}/><clipPath id="p121"><rect x={-120} y={-272} width={532} height={404} rx={24}/></clipPath><g clipPath="url(#p121)"><g transform={`translate(146 -70) scale(${1+.05*clamp(k)})`}><Playa f={f}/></g></g><rect x={-120} y={-272} width={532} height={404} rx={24} fill="none" {...L} strokeWidth={7}/></g></g>;}
 if(m===2){
  const t0=[41,52,64],z=(t:number)=>clamp(sp(t,0,12,200),0,1.1),la=[27,39],fin=k>.5;
  return <g>{tronco}{Palmera(330,-330,1.1,f)}<g transform={`translate(0 -125) scale(1.02)`}><Cartel est={(i)=>{
    if(i<3){const on=f>=t0[i]&&(i<2?f<t0[i+1]:!fin)||(fin&&i===2&&a>=20&&a<la[0]);return {k:on?z(f-(fin&&i===2?99:t0[i])):0,op:fin&&a>la[0]?.45:1};}
    if(i===5) return {op:fin&&a>la[0]?.45:1};
    const t=fin?a-la[i-3]:-1;return t<0?{}:{k:z(t)*(a>54?1.15+.35*Math.sin(f/4):1),hi:CORAL};}}>
   </Cartel></g><Arena f={f}/></g>;}
 if(m===3){
  const par=[1,2,5],i0=Math.min(2,Math.floor(f/20)),foco=k<.5?par[i0]:k>1.5?(a<14?3:5):-1,ant=k<.5?par[Math.max(0,i0-1)]:3,tt=k<.5?clamp((f-i0*20)/6):clamp((a-14)/7);
  const F=foco>=0?PAL[foco]:null,A=PAL[ant],e=ip(tt,0,1,0,1),ex=F?mix(A.x,F.x,(k>1.5&&a<14)?1:e):0,ey=F?mix(A.y,F.y,(k>1.5&&a<14)?1:e)-46:0,salto=k>1.5&&a>=14?-Math.sin(e*Math.PI)*70:0;
  const vuelo=k>.5?ip(a,10,24,0,1):0,esc=.96,cy=95;
  return <g><Cartel y={cy} s={esc} poste={false} est={(i)=>{
     if(k<.5) return {op:i===foco?1:.22};
     if(k<1.5) return i===5?{op:vuelo>=1?1:0,k:vuelo>=1?clamp(sp(a,24,10,180),0,1.15):0}:{};
     return i===4?{op:1-.72*ip(a,20,34,0,1),tacha:ip(a,14,22,0,1)}:{};}}>
    {F&&<g transform={`translate(${ex} ${ey+salto})`}><ellipse rx={F.an/2+34} ry={86} fill="none" stroke={NIGHT} strokeWidth={22}/><ellipse rx={F.an/2+34} ry={86} fill="none" stroke={k>1.5?MINT:CORAL} strokeWidth={12}/></g>}
    {k>=.5&&k<1.5&&vuelo<1&&<rect x={PAL[5].x-182} y={PAL[5].y-104} width={364} height={124} rx={22} fill="none" stroke={NIGHT} strokeWidth={8} strokeDasharray="22 18" opacity={.6}/>}
   </Cartel>
   {k<.5||k>1.5?<g transform="translate(0 -235) scale(1.35)"><g {...L}><path d="M-76 0Q0 -74 76 0Q0 74 -76 0Z" fill="#fff"/><g transform={`translate(${clamp(ex/14,-24,24)} 10)`}><circle r={27} fill="#4B8FC4"/><circle r={12} fill={NIGHT} stroke="none"/></g></g></g>
   :<g><Cerebro x={0} y={-235} s={1.2} f={f}/>{a>2&&vuelo<1&&<text transform={`translate(${mix(0,PAL[5].x*esc,vuelo)} ${mix(-215,PAL[5].y*esc+cy,vuelo)}) scale(${mix(.55,esc,vuelo)})`} textAnchor="middle" fontFamily={CAP} fontSize={SZ} fill={CREAM} stroke={NIGHT} strokeWidth={16} paintOrder="stroke">PLAYA</text>}</g>}</g>;}
 if(m===4){
  const on=k>.5,T=(x:number,y:number,t:string)=><text key={t+y} x={x} y={y} fontFamily={CAP} fontSize={104} fill="#2A3F8F">{t}</text>;
  const pa=(f%200)/38,fl=Math.floor(pa)%2,mx=on?ip(a,0,10,150,-50):mix(-230,250,pa%1),my=on?ip(a,0,10,40,60):[-195,-50][fl];
  const c=on?clamp(sp(a,10,10,170),0,1.1):0;
  return <g><g transform="rotate(-2)"><rect x={-326} y={-352} width={700} height={640} rx={18} fill={NIGHT} opacity={.45}/><rect x={-340} y={-366} width={700} height={640} rx={18} fill="#FFFDF4" {...L}/>{[-165,-20,125,225].map(y=><path key={y} d={`M-310 ${y}H335`} stroke="#9CC4E4" strokeWidth={5}/>)}<path d="M-262 -366V274" stroke="#F08A8A" strokeWidth={5}/>{[-280,-130,20,170].map(y=><circle key={y} cx={-302} cy={y} r={13} fill={NIGHT} opacity={.75}/>)}
    {T(-235,-182,'Hola profe,')}{T(-235,-37,'le mando mi')}{T(-235,108,'mi tarea')}
    {c>0&&<g fill="none" stroke={CORAL} strokeWidth={15} strokeLinecap="round"><ellipse cx={251} cy={-70} rx={80*c} ry={66*c}/><ellipse cx={-180} cy={76} rx={80*c} ry={66*c}/></g>}</g>
   {(!on||a<30)&&<g opacity={on?1-clamp((a-10)/10):1} transform={`translate(${mx+40} ${my})`}><path d="M66 66L150 152" stroke={NIGHT} strokeWidth={52} strokeLinecap="round"/><path d="M76 76L150 152" stroke={CORAL} strokeWidth={33} strokeLinecap="round"/><circle r={92} fill="#BFE6FF" opacity={.3}/><circle r={92} fill="none" stroke={NIGHT} strokeWidth={30}/><circle r={92} fill="none" stroke="#C9D3E2" strokeWidth={14}/><path d="M-54 -30Q-38 -58 -8 -62" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round"/></g>}</g>;}
 return <g><Cartel y={-155} s={.9} rot={sw} poste={false} est={(i)=>i===3||i===4?{k:clamp(sp(f,8+(i-3)*6,11,170),0,1.1),hi:CORAL}:{}}/>{k>.4&&<Botones f={a} x={110} y={185} w={300} gap={330} it={[['SÍ',MINT],['NO',CORAL]]}/>}</g>;
};
Object.assign(PROPS,{frase121:Fr});
