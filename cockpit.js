// Géométrie décorative de l’atlas. Les photographies et les signaux ne sont pas simulés ici.
const signs={
 O:'M4 18c5 0 6-4 6-8s2-6 6-6M5 13c0-6 2-9 5-10M12 19c4-3 1-10 6-10 5 0 3 8-1 6M6 22h12',
 V:'M2 12Q12 -3 22 12Q12 27 2 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
 A:'M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4',
 B:'M12 2v20M2 12h20M4 8l-2 4 2 4m16-8 2 4-2 4M8 4l4-2 4 2M8 20l4 2 4-2',
 T:'M7 17V8a5 5 0 1 1 10 0v7M4 14V8a8 8 0 1 1 16 0v4M10 19V9a2 2 0 1 1 4 0v8l2 4M11 22l-1-3',
 G:'M3 9Q8 4 12 7Q16 4 21 9Q12 18 3 9ZM7 12v4a5 5 0 0 0 10 0v-4M12 13v3',
 I:'M2 12h5l3-7 4 14 3-7h5',
 P:'M9 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0M3 8l9 3 9-3M12 11v4l-6 7m6-7 6 7',
 H:'M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0M12 9v9m6-12h3m-3 4h3',
 N:'M14 2 4 14h7l-1 8 10-13h-7Z',
 M:'M14 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM22 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0Z',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6',
 explore:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM8 16l2-6 6-2-2 6Z',
 compare:'M3 4h7v16H3ZM14 4h7v16h-7Z',
 time:'M4 8a9 9 0 1 1 0 8M2 4v5h5m5-2v5l4 3',
 bib:'M3 4h4v16H3ZM10 4v16m3-15 4-1 4 15-4 1Z',
 lab:'M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
 sliders:'M3 7h5m4 0h9M3 17h9m4 0h5M8 5h4v4H8ZM12 15h4v4h-4Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 moon:'M20 15a9 9 0 1 1-11-11 9 9 0 0 0 11 11Z',
 print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6Z',
 star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z'
};
function icon(key){return '<svg class="symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+signs[key]+'"/></svg>'}
const hues={O:172,V:208,A:269,M:321,G:32,T:47,I:350,P:87,B:191,N:9,H:24};
const code=c=>c[1].length>1?'M':c[1];
const indexNo=i=>String(i).padStart(3,'0');
function ornament(canvas,study){
 const w=study?400:1000,h=study?250:300,ctx=canvas.getContext('2d');
 if(!ctx)return;
 canvas.width=w*2;canvas.height=h*2;ctx.scale(2,2);
 const pi=Math.PI,tau=pi*2,{sin,cos}=Math;
 let seed=study?study[0]+5:17;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function line(x,y,a,b,color,size=1){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.strokeStyle=color;ctx.lineWidth=size;ctx.stroke()}
 function arc(r,color,size=1,from=0,to=tau){ctx.beginPath();ctx.arc(0,0,r,from,to);ctx.strokeStyle=color;ctx.lineWidth=size;ctx.stroke()}
 const cx=study?259:645,cy=h/2;
 ctx.translate(cx,cy);
 const hue=study?hues[code(study)]:184;
 const tint=(a,offset=0,l=65)=>'hsla('+(hue+offset)+',100%,'+l+'%,'+a+')';
 for(let i=0;i<650;i++){
  const x=rand()*w-cx,y=rand()*h-cy;
  ctx.fillStyle=tint(rand()*.7,50*rand());ctx.fillRect(x,y,rand()*2,1.3);
 }
 if(study){
  // Surface torique en nuage de points, générée à partir de l’identifiant de la fiche.
  const k=study[0]%5+2,tilt=.48+rand()*.45;
  for(let i=0;i<290;i++){
   const a=tau*i/290;
   for(let j=0;j<52;j++){
    const b=tau*j/52+a*2,r=72+(25+9*cos(k*a))*cos(b),z=31*sin(b)+18*cos(a*k);
    const x=r*cos(a),y=r*sin(a)*tilt+z*.76,s=1+.6*sin(b+a);
    ctx.fillStyle=tint(.32+.58*(1+sin(a+b))/2,35*sin(a),62+14*cos(b));ctx.fillRect(x+.25*y,y-.25*x,s,s)
   }
  }
  arc(117,tint(.25));arc(117,tint(.88),2,.35,1.2);arc(117,tint(.88),2,3.8,4.2);
  return
 }
 ctx.globalCompositeOperation='lighter';
 for(let j=0;j<66;j++){
  const b=j/65;
  ctx.beginPath();
  for(let x=-cx;x<=w-cx;x+=3){
   const y=(b-.5)*68+sin(.013*x+2.9*b)*55+sin(.023*x+b*5)*22;
   ctx.lineTo(x,y);
   if(rand()<.021){ctx.fillStyle=tint(rand()*.5,x>0?75:0);ctx.fillRect(x,y,1.7,1.7)}
  }
  const g=ctx.createLinearGradient(-cx,0,w-cx,0);
  g.addColorStop(0,'#4441fa00');g.addColorStop(.33,'#5789ff40');g.addColorStop(.56,'#38fbff80');g.addColorStop(.8,'#9762ff7a');g.addColorStop(1,'#be7fff00');
  ctx.strokeStyle=g;ctx.lineWidth=.68;ctx.stroke()
 }
 ctx.globalCompositeOperation='source-over';
 const glow=ctx.createRadialGradient(0,0,20,0,0,170);
 glow.addColorStop(0,'#02091b');glow.addColorStop(.48,'#041127');glow.addColorStop(.74,'#07305099');glow.addColorStop(1,'#12193300');
 ctx.fillStyle=glow;ctx.fillRect(-180,-180,360,360);
 ctx.globalCompositeOperation='lighter';
 for(let j=0;j<3200;j++){
  const a=rand()*tau,s=33+rand()*15,end=60+rand()*31+sin(25*a)*4;
  ctx.beginPath();
  for(let r=s;r<=end;r+=3){
   const u=a+.017*sin(r*.14+sin(a*25))+.004*rand();
   ctx.lineTo(r*cos(u),r*sin(u))
  }
  ctx.strokeStyle=tint(.035+rand()*.29,8+38*(1+cos(a))+.45*(end-s),42);
  ctx.lineWidth=.25+rand()*.73;ctx.stroke()
 }
 for(let i=0;i<500;i++){
  const a=i/500*tau,r=105+(i%25?i%5?3:7:14);
  line(102*cos(a),102*sin(a),r*cos(a),r*sin(a),tint(i%5?.4:.9,42+35*cos(a)),i%25?.6:1.9)
 }
 for(let r of [33,37,93,97,125,133,164,203,260])arc(r,tint(r===33?.95:.3,18),r===33?1.7:.7);
 for(let i=0;i<8;i++){const a=i*pi/4;arc(124,tint(.86,40+39*cos(a)),i%2?1:3,a+.02,a+.51);arc(143,tint(.7,15),1,a+.21,a+.55)}
 for(let x of [-242,-180,180,242]){
  line(x-5,0,x+5,0,'#88faff');line(x,-5,x,5,'#88faff')
 }
 ctx.shadowColor='#36ecff';ctx.shadowBlur=18;arc(35,'#40eeff',1.2);arc(94,'#59abff',1);
}
function taskArt(i){
 const path={
  6:'M3 22h12M9 16v12M30 14v16M25 14h10M25 30h10M44 14v16m0-8 9-8m-9 8 9 8M66 14v16m0-16 9 16V14',
  7:'M12 12V5h13m30 0h13v7M12 32v7h13m30 0h13v-7M21 13h38v18H21ZM24 28l10-10 9 8 6-5 7 7',
  9:'M3 22h6l4-13 6 27 5-23 4 16 3-7h18l3-7 4 14 5-22 6 30 5-15h5',
  10:'M4 13h14l4-9 5 18 5-9h43M4 32h37V22h15v10h19',
  16:'M22 4v5m0 26v5M4 22h5m26 0h5M12 22a10 10 0 1 1 20 0 10 10 0 1 1-20 0ZM49 19v6m6-11v16m6-21v26m6-21v16m6-11v6',
  42:'M10 6h13v13H10ZM33 6h13v13H33ZM56 6h13v13H56ZM10 26h13v13H10ZM33 26h13v13H33ZM56 32a6 6 0 1 1 12 0 6 6 0 1 1-12 0Z',
  43:'M4 24Q14 2 24 24T44 24T64 24L76 9M4 27Q14 43 24 27T44 27T64 27L76 36',
  49:'M5 22a15 15 0 1 1 30 0 15 15 0 1 1-30 0ZM58 3l4 12 13-6-7 11 10 6-13 1 2 13-9-9-9 9 2-13-12-1 10-6-7-11 13 6Z',
  55:'M5 13h17m4 0a6 6 0 1 1 12 0 6 6 0 1 1-12 0ZM32 30h19m4 0a6 6 0 1 1 12 0 6 6 0 1 1-12 0ZM51 10h10m3 0a4 4 0 1 1 8 0 4 4 0 1 1-8 0ZM9 33a4 4 0 1 1 8 0 4 4 0 1 1-8 0Z',
  56:'M14 6v32m5-32v32m6-32v32m7-32v32m9-32v32M52 6v32M66 6v32'
 };
 return '<svg class="taskArt" viewBox="0 0 80 44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+path[i]+'"/></svg>'
}
