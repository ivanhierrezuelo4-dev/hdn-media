import React from 'react';
import {PROPS} from '../props';
import {sp} from '../../kit';
import {P,txt,prog,person,CREAM,CORAL,MINT,NIGHT,gold,skin,sky} from './kit23';

// ---------- Utilería común del lote 122-129 ----------
export const ease=(t:number)=>{const x=Math.min(1,Math.max(0,t));return x*x*(3-2*x);};
// número entero del caption activo (p.k viaja con resorte; así el cambio cae justo en la palabra y a=0 ahí)
export const fase=(p:Record<string,any>,a:number)=>{const k=p.k??0;return k===0?0:Math.max(1,1+Math.round(k-sp(a,0,12,160)));};
export const ink={stroke:NIGHT,strokeWidth:9,strokeLinejoin:'round',strokeLinecap:'round'} as const;
export const at=(x:number,y:number,s:number,c:React.ReactNode,r=0,key?:React.Key)=><g key={key} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{c}</g>;
// mano derecha señalando hacia arriba (vista por el dorso): la punta del índice queda en (0,0).
// El índice va en el BORDE del puño, con los otros tres dedos doblados a un solo lado.
export const dedo=(manga=MINT,c=skin,largo=420)=><g {...ink} strokeWidth={8}>
 <path d={`M0 250L-10 ${largo}H112L100 250Z`} fill={manga}/><rect x={-14} y={232} width={126} height={38} rx={16} fill={CREAM}/>
 <path d="M-20 138Q-56 150 -50 182Q-44 210 -6 220Z" fill={c}/>
 <path d="M-26 190V25Q-26 0 0 0Q26 0 26 25V122Q32 106 48 107Q63 108 65 124Q72 112 86 115Q99 118 100 134Q108 125 120 130Q132 136 131 152V188Q128 232 88 238H14Q-22 228 -26 190Z" fill={c}/>
 <path d="M26 122V160M65 124V164M100 134V166" fill="none" strokeWidth={6}/><path d="M-12 23Q0 8 12 23" fill="none" strokeWidth={4}/></g>;
// cierre: el objeto del Short arriba y los botones abajo
export const cierre=(f:number,obj:React.ReactNode,a='SÍ',b='NO')=><g>{obj}{([[-125,a,MINT],[205,b,CORAL]] as [number,string,string][]).map(([x,l,c],i)=><g key={l} transform={`translate(${x} 270) scale(${prog(f,9,4+i*5)*(1+.04*Math.sin(f/5+i*2))})`}><rect x={-148} y={-85} width={296} height={170} rx={40} fill={c} {...ink}/>{txt(0,36,l,108)}</g>)}</g>;
// cuadro de comentario donde los números van pasando
export const comenta=(f:number,nums:number[],y=270)=><g transform={`translate(50 ${y}) scale(.9)`}><path d="M-320 -75H320Q350 -75 350 -45V45Q350 75 320 75H-180L-240 120L-235 75H-320Q-350 75 -350 45V-45Q-350 -75 -320 -75Z" fill={CREAM} {...ink}/>{nums.map((n,i)=>{const on=Math.floor(f/9)%nums.length===i;return <g key={n} transform={`translate(${(i-(nums.length-1)/2)*(600/nums.length)} 0) scale(${on?1.2:.9})`}><circle r={50} fill={on?CORAL:'#D8CFBB'} stroke={NIGHT} strokeWidth={6}/>{txt(0,22,String(n),62,on?CREAM:CREAM)}</g>;})}</g>;
// retrato en marco dorado; pelo y ropa los pone cada Short
export const retrato=(nombre:string,pelo:React.ReactNode,ropa:React.ReactNode,extra:React.ReactNode=null)=><g>
 <rect x={-215} y={-270} width={430} height={480} rx={26} fill="#B8862E" {...ink}/><rect x={-182} y={-237} width={364} height={414} rx={12} fill="#3F5E7D" stroke={NIGHT} strokeWidth={7}/>
 <clipPath id="ret122"><rect x={-178} y={-233} width={356} height={406} rx={10}/></clipPath>
 <g clipPath="url(#ret122)">{ropa}<path d="M-36 30H36V92Q0 120 -36 92Z" fill="#D2927A" {...ink} strokeWidth={6}/><path d="M-92 -70Q-92 -160 0 -160Q92 -160 92 -70Q92 60 0 68Q-92 60 -92 -70Z" fill={skin} {...ink} strokeWidth={7}/>
 <circle cx={-36} cy={-58} r={9} fill={NIGHT}/><circle cx={36} cy={-58} r={9} fill={NIGHT}/><path d="M0 -48Q16 -16 -4 -12" fill="none" {...ink} strokeWidth={6}/><path d="M-26 24Q0 42 26 24" fill="none" {...ink} strokeWidth={7}/>{pelo}{extra}</g>
 <rect x={-265} y={190} width={530} height={100} rx={18} fill={CREAM} {...ink}/>{txt(0,262,nombre,nombre.length>14?56:64,gold)}</g>;

// ---------- Máscara en 3D de verdad (malla sombreada) ----------
type V=[number,number,number];
const W=200,H=265;
const Z=(x:number,y:number)=>{
 const r=(x/W)**2+(y/H)**2,g=(cx:number,cy:number,sx:number,sy:number)=>Math.exp(-(((x-cx)/sx)**2)-(((y-cy)/sy)**2)),g2=(cx:number,cy:number,sx:number,sy:number)=>g(cx,cy,sx,sy)+g(-cx,cy,sx,sy);
 const t=Math.min(1,Math.max(0,(y+85)/135)),nh=y<50?74*t**1.3:74*ease(1-(y-50)/34);
 return 150*Math.sqrt(Math.max(0,1-.95*r))+nh*Math.exp(-((x/(15+17*t))**2))+20*g2(28,50,14,16)-30*g2(78,-46,44,30)+12*g2(78,-96,62,18)+14*g2(108,48,45,45)+16*g(0,128,54,22)-9*g(0,130,60,6)+16*g(0,208,46,28);
};
const NU=40,NV=60;
const GRID:V[][]=Array.from({length:NV+1},(_,j)=>{const y=H*Math.sin((j/NV*2-1)*Math.PI/2*.985),w=W*Math.sqrt(1-(y/H)**2);return Array.from({length:NU+1},(_,i)=>{const x=(i/NU*2-1)*w;return [x,y,Z(x,y)] as V;});});
const ring=(cx:number,cy:number,rx:number,ry:number)=>Array.from({length:18},(_,i)=>[cx+rx*Math.cos(i/9*Math.PI),cy+ry*Math.sin(i/9*Math.PI)]);
const almond=(cx:number)=>[...Array.from({length:11},(_,i)=>[cx-44+8.8*i,-46-23*Math.sin(i/10*Math.PI)]),...Array.from({length:9},(_,i)=>[cx+35.2-8.8*i,-46+17*Math.sin((i+1)/10*Math.PI)])];
const brow=(s:number)=>[...Array.from({length:8},(_,i)=>[s*(32+i*14),-102-18*Math.sin(i/7*Math.PI)]),...Array.from({length:8},(_,i)=>[s*(130-i*14),-90+i*.6-18*Math.sin((7-i)/7*Math.PI)])];
const lips=[...Array.from({length:13},(_,i)=>{const u=i/6-1;return [u*60,130-20*(1-u*u)+7*Math.exp(-((u/.16)**2))];}),...Array.from({length:11},(_,i)=>{const u=1-(i+1)/6;return [u*60,130+24*(1-u*u)];})];
const mouth=Array.from({length:13},(_,i)=>{const u=i/6-1;return [u*60,131-3*Math.cos(u*6)];});
const FEAT:{pts:number[][];fill:string;line?:string;open?:boolean;w?:number}[]=[
 ...[-78,78].flatMap((x,i)=>[{pts:almond(x),fill:'#FFFDF5',line:NIGHT,w:6},{pts:ring(x,-48,18,18),fill:'#2F7F8F',line:NIGHT,w:4},{pts:ring(x,-48,8,8),fill:NIGHT},{pts:ring(x-6,-55,4,4),fill:'#fff'},{pts:brow(i?1:-1),fill:'#6A3B2A'}]),
 {pts:lips,fill:'#C9564C',line:'#7C2C2E',w:4},{pts:mouth,fill:'none',line:'#5A1E24',w:6,open:true},
];
const mixC=(a:number[],b:number[],t:number)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const ramp=(t:number)=>{const c=t<.5?mixC([74,44,70],[222,176,128],t*2):mixC([222,176,128],[255,246,224],t*2-1);return `rgb(${c.join()})`;};
// A en grados: 0 = cara de afuera, 180 = interior hueco. luzIn: luz que recibe el interior.
const UP:V=[-.36,-.62,.7],DOWN:V=[-.36,.62,.7];
const mascara=(A:number,s=1,luzIn:V=DOWN)=>{
 const a=A*Math.PI/180,C=Math.cos(a),S=Math.sin(a);
 const rot=([x,y,z]:V):V=>{const q=z-60;return [x*C+q*S,y,-x*S+q*C];};
 const pr=([x,y,z]:V)=>{const k=900/(900-z);return `${(x*k).toFixed(1)} ${(y*k).toFixed(1)}`;};
 const R=GRID.map(r=>r.map(rot)),PP=R.map(r=>r.map(pr));
 const piel:{d:number;n:boolean;e:React.ReactNode}[]=[];let all='';
 for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){
  const p=R[j][i],q=R[j][i+1],r=R[j+1][i+1],t=R[j+1][i];
  const u=[r[0]-p[0],r[1]-p[1],r[2]-p[2]],v=[t[0]-q[0],t[1]-q[1],t[2]-q[2]];
  let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const L=Math.hypot(n[0],n[1],n[2])||1;
  const cx=(p[0]+r[0])/2,cy=(p[1]+r[1])/2,cz=(p[2]+r[2])/2;
  const inside=n[0]*-cx+n[1]*-cy+n[2]*(900-cz)<0,sg=(inside?-1:1)/L;n=n.map(k=>k*sg);
  const l=inside?luzIn:UP,I=Math.max(0,n[0]*l[0]+n[1]*l[1]+n[2]*l[2]);
  const d=inside?`M${PP[j][i]}L${PP[j+1][i]}L${PP[j+1][i+1]}L${PP[j][i+1]}Z`:`M${PP[j][i]}L${PP[j][i+1]}L${PP[j+1][i+1]}L${PP[j+1][i]}Z`,c=ramp(Math.min(1,.06+.98*I**1.15)),g=GRID[j][i];all+=d;
  piel.push({d:cz,n:Math.abs(g[0])<30&&g[1]>-50&&g[1]<66,e:<path key={j*100+i} d={d} fill={c} stroke={c} strokeWidth={2}/>});
 }
 piel.sort((m,n)=>m.d-n.d);
 // el desenfoque funde las facetas; la nariz se repite encima para que tape el ojo lejano cuando la cara gira
 const id=`m${Math.round(A*10)}_${Math.round(s*100)}_${luzIn===UP?1:0}`.replace('-','n');
 const rasgos=Math.abs(C)>.3?FEAT.map((h,i)=>C>0&&Math.abs(S)>.72&&i<10&&(i<5)===(S<0)?null:<path key={'f'+i} d={'M'+h.pts.map(([x,y])=>pr(rot([x,y,Z(x,y)]))).join('L')+(h.open?'':'Z')} fill={h.fill} stroke={h.line??'none'} strokeWidth={h.w??0} strokeLinejoin="round" strokeLinecap="round"/>):null;
 return <g transform={`scale(${s})`}><defs><filter id={'b'+id} filterUnits="userSpaceOnUse" x={-320} y={-340} width={640} height={680}><feGaussianBlur stdDeviation={5}/></filter><clipPath id={'c'+id}><path d={all}/></clipPath></defs>
  <path d={all} fill="#B98C6C" stroke={NIGHT} strokeWidth={20} strokeLinejoin="round"/><path d={all} fill="#B98C6C"/>
  <g clipPath={`url(#c${id})`}><g filter={`url(#b${id})`}>{piel.map(i=>i.e)}</g>{rasgos}{C>0&&Math.abs(S)>.3&&<g filter={`url(#b${id})`}>{piel.filter(i=>i.n).map(i=>i.e)}</g>}</g></g>;
};
const cinta=(f:number,A:number)=>{const x=200*Math.abs(Math.cos(A*Math.PI/180));return <g fill="none" strokeLinecap="round">{[-1,1].map(s=><g key={s}>{[[NIGHT,26],[CORAL,14]].map(([c,w]:any)=><path key={w} d={`M${s*x} -40Q${s*(x+70)} ${20+12*Math.sin(f/9)} ${s*(x+40)} 110T${s*(x+62+10*Math.sin(f/11+s))} 250`} stroke={c} strokeWidth={w}/>)}</g>)}</g>;};
const PERFIL='M-120 260L-120 170C-230 120 -250 -60 -190 -170C-130 -280 60 -290 120 -190C140 -150 142 -120 142 -95C138 -75 140 -65 150 -50L214 26C222 48 196 56 162 56C152 68 158 78 172 88C186 96 182 106 164 110C184 116 186 132 164 138C150 146 160 160 160 178C156 215 110 225 70 215C50 215 40 225 40 260Z';
const perfil=<g><path d={PERFIL} fill={skin} {...ink}/><path d="M-120 180C-240 120 -262 -60 -200 -180C-130 -305 80 -300 128 -180C60 -190 30 -170 0 -120C-10 -60 -40 -60 -60 -40C-60 40 -90 60 -120 180Z" fill="#3A2A20" {...ink}/><path d="M-62 -20Q-20 -50 -12 0Q-14 44 -48 40" fill="#D2927A" {...ink} strokeWidth={7}/><ellipse cx={104} cy={-52} rx={11} ry={16} fill={NIGHT}/><path d="M78 -96Q104 -112 130 -96" fill="none" {...ink}/><path d="M164 112H124" {...ink} strokeWidth={7}/></g>;
const TONOS=[skin,'#F3C7A6','#B97850','#8A5636','#F0B48E'],PELOS=['#3A2A20','#C98A3A','#1E1A22','#8C4A2A','#B9B4AC'];
const flecha=(x1:number,y1:number,x2:number,y2:number,c=CORAL,w=20)=>{const r=Math.atan2(y2-y1,x2-x1)*180/Math.PI,l=Math.hypot(x2-x1,y2-y1);return <g transform={`translate(${x1} ${y1}) rotate(${r})`}><path d={`M0 ${-w/2}H${l-w*1.9}V${-w*1.5}L${l} 0L${l-w*1.9} ${w*1.5}V${w/2}H0Z`} fill={c} stroke={NIGHT} strokeWidth={7} strokeLinejoin="round"/></g>;};
export {flecha};
const sway=(f:number,g=26)=>180+g*Math.sin(f/17);
const Mas:React.FC<P>=({p,f,a})=>{
 const m=p.mode,k=fase(p,a);
 if(m===0) return mascara(-38+218*ease(f/92),1.28);
 if(m===1) return mascara(sway(f,k>.5?30:22),1.28+.1*Math.min(1,f/30));
 if(m===2){
  if(k<.5){const A=180-58*ease(f/32);return <g>{cinta(f,A)}{mascara(A,1.25,UP)}</g>;}
  const pts=Array.from({length:61},(_,i)=>{const y=-262+i/60*524;return `${i?'L':'M'}${(-Z(0,y)*1.25+10).toFixed(1)} ${(y*1.05).toFixed(1)}`;}).join('');
  const e=prog(a,12),z=10*Math.sin(f/6);
  return <g><path d={pts+'Z'} fill="#2A1830" opacity={.75}/><path d={pts} fill="none" stroke={NIGHT} strokeWidth={50} strokeLinecap="round" strokeLinejoin="round"/><path d={pts} fill="none" stroke="#F0CFA0" strokeWidth={32} strokeLinecap="round" strokeLinejoin="round"/>
   {txt(-215,-305,'MÁSCARA CORTADA',44,CREAM)}<g opacity={e}>{flecha(215+z,20,-150+z,20,CORAL,30)}{txt(60,-60,'HACIA',58,gold)}{txt(60,120,'ADENTRO',58,gold)}</g>
   <g transform="translate(350 20)"><path d="M70 -75Q-70 -60 -80 0Q-70 60 70 75" fill={CREAM} {...ink}/><ellipse cx={-52} cy={0} rx={20} ry={40} fill="#4B8FC4" {...ink} strokeWidth={6}/><ellipse cx={-62} cy={0} rx={9} ry={20} fill={NIGHT}/></g>{txt(355,160,'TÚ',64,MINT)}</g>;
 }
 if(m===3){
  if(k<.5) return <g>{Array.from({length:20},(_,i)=>{const c=i%5,r=Math.floor(i/5);return at(-368+c*184,-290+r*178,prog(f,7,i*1.5)*(1+.04*Math.sin(f/5+i)),person(0,0,1.12,TONOS[(i*3+r)%5],PELOS[(i*2+r)%5]),0,i);})}</g>;
  return <g>{at(-90,20,1.25,perfil)}{flecha(200,55,350+14*Math.sin(f/5),55,CORAL,30)}{txt(300,-40,'AFUERA',62,gold)}</g>;
 }
 if(m===4){
  if(k<.5) return <g><g transform="translate(-265 0)">{mascara(180,.78,UP)}{txt(0,290,'HUNDIDA',58,CORAL)}</g>{flecha(-70,0,62+8*Math.sin(f/5),0,gold,26)}<g transform="translate(265 0)" opacity={prog(f,10,10)}>{mascara(18*Math.sin(f/16),.78)}{txt(0,290,'LA VES SALIDA',54,MINT)}</g></g>;
  const e=prog(a,12);
  return <g><path d="M-60 -290L-230 250H230L60 -290Z" fill={gold} opacity={.22*e}/><g transform="translate(0 50)">{mascara(180,1.02,UP)}</g>
   <g transform="translate(0 -325)"><path d="M-75 45L-45 -35H45L75 45Z" fill={CORAL} {...ink}/><path d="M-50 45Q0 95 50 45Z" fill={gold} {...ink}/></g>
   <g opacity={e}>{txt(-345,-130,'SOMBRA',54,sky)}{flecha(-310,-105,-165,-60,sky,20)}{txt(345,175,'LUZ',60,gold)}{flecha(300,185,140,215,gold,20)}</g></g>;
 }
 return cierre(f,at(0,-110,.95,mascara(sway(f,28))));
};
Object.assign(PROPS,{mascara122:Mas});

