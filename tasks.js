// Configuration commune au lecteur et aux téléchargements autonomes.
const tasks={
 49:['Bouba et Kiki','Mot','mot',['Bouba','Kiki'],'Choisissez la forme qui évoque le mot affiché. La position des formes varie.','Proportion de formes arrondies','Les mots sont écrits. La forme des lettres peut participer à l’association observée.'],
 42:['Changement','Intervalle (ms)','intervalle_ms',[0,200,500],'Repérez le cercle dont la taille change entre deux grilles de 900 ms. Sélectionnez sa case après la seconde grille.','Localisations correctes','Le blanc intercalé peut rendre le changement moins saillant. La grille simplifie les scènes usuelles.'],
 10:['Simultanéité','Décalage (ms)','soa_ms',[-300,-150,-50,0,50,150,300],'Le disque et le son commencent-ils ensemble ? Un décalage positif programme le son après le disque.','Réponses « Ensemble »','Le disque dure 100 ms et le son de 600 Hz dure 60 ms. Les décalages matériels restent inconnus.'],
 7:['Mémoire du cadre','Zoom initial (%)','zoom_pct',[100,130,160],'Mémorisez la vue pendant 1,2 s. Après une pause de 500 ms, comparez le second cadrage au premier.','Réponses « Plus serré » à cadrage identique','Si la seconde vue identique semble plus serrée, cela peut correspondre à un souvenir élargi. En série, les cadrages sont toujours identiques. En mode libre, ils peuvent varier. Les dessins et les essais répétés limitent la généralisation.'],
 55:['Objets en mouvement','Cibles','n_cibles',[1,2,3,4],'Mémorisez les disques orangés parmi huit objets pendant 1,4 s. Suivez-les pendant 4 s, puis sélectionnez toutes les cibles après leur arrêt.','Ensembles entièrement corrects','Le nombre de cibles modifie la charge attentionnelle. Les trajectoires, la vitesse et la proximité entre objets influencent la difficulté.'],
 6:['Vision périphérique','Espacement (px CSS)','espacement_px',[20,32,48],'Fixez la croix au centre. Lisez la lettre médiane du groupe présenté à droite durant 200 ms.','Identifications correctes','La distance est indiquée en pixels CSS. Sans calibration ni oculométrie, l’excentricité rétinienne reste inconnue.'],
 56:['Contraste','Contraste nominal (%)','contraste_pct',[1,3,8,20],'Un réseau de bandes apparaît pendant 300 ms. Indiquez son orientation.','Orientations correctes','Les valeurs modulent les niveaux de gris numériques. La luminance dépend de votre écran.'],
 9:['Silence dans le bruit','Silence (ms)','silence_ms',[0,5,15,50,100],'Écoutez 800 ms de bruit. Une interruption était-elle audible ? La condition 0 ms permet d’observer les fausses alarmes.','Réponses « Oui »','Il s’agit d’un bruit synthétique avec une seule interruption possible. Cette écoute ne mesure pas un seuil clinique.'],
 16:['Double flash','Nombre de bips','bips',[0,1,2],'Fixez la croix et comptez les disques brièvement présentés au-dessus. Répondez en fonction de ce que vous voyez.','Réponses « Deux »','Un disque est présenté pendant environ 33 ms. Deux bips espacés de 70 ms peuvent modifier le nombre de flashs perçus.'],
 43:['Flux auditifs','Écart (demi-tons)','demi_tons',[1,4,8,12],'Écoutez huit répétitions du motif grave, aigu, grave, pause. Percevez-vous une seule suite ou deux flux distincts ?','Réponses « Deux flux »','Chaque position dure 120 ms. Le son grave est à 440 Hz. La séparation perçue peut évoluer pendant l’écoute.']
};
const demos=Object.keys(tasks).map(Number);
const sessions=new Map();
function saveFile(name,data,type){
 const link=document.createElement('a');link.download=name;
 link.href=URL.createObjectURL(new Blob([data],{type}));link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
// Fonction autonome, sans dépendance au lecteur de fiches.
function runDemo(root,id,task,state){
 const [title,label,key,values,instructions,metric,limit]=task;
 const {rows}=state, get=s=>root.querySelector(s), audio=[9,10,16,43].includes(id);
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 function mix(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 root.innerHTML=`<p>${instructions}</p>${audio?'<p class="meta">Réglez le volume à un niveau confortable avant de lancer un essai.</p>':''}
 <div class="actions"><label>Mode <select id="plan"><option value="0">Essai libre</option><option value="1">Série · ${values.length} essais</option><option value="3">Série · ${3*values.length} essais</option></select></label>
 <label id="param">${label} <select id="level">${values.map(v=>'<option>'+v+'</option>').join('')}</select></label>
 <button class="solid" id="start">Lancer un essai</button><button id="stop" hidden>Arrêter</button></div>
 <div id="field"></div><p role="status"></p><div class="actions"><button id="csv">CSV</button><button id="empty">Effacer les essais</button></div>
 <div id="summary"></div><details><summary>Interprétation et limites</summary><p>${limit}</p><p>Adaptation pédagogique. Les durées sont programmées. Les résultats incluent les essais libres et les séries de cette tâche dans cet onglet. Exportez-les avant de fermer ou recharger la page.</p></details>`;
 const plan=get('#plan'),level=get('#level'),field=get('#field'),status=get('[role=status]'),start=get('#start'),stop=get('#stop'),csv=get('#csv'),empty=get('#empty');
 let queue=[],ctx=null,busy=false,token=0,block=0;
 function update(){
  csv.disabled=empty.disabled=!rows.length;csv.textContent='↓ CSV ('+rows.length+')';
  get('#summary').innerHTML=rows.length?'<h3>'+metric+'</h3><div class="meta">'+label+' · Effectif et proportion par condition</div>'+values.map(v=>{
   const a=rows.filter(r=>r[3]===v&&r[6]!==null);
   if(!a.length)return '';
   const n=a.reduce((s,r)=>s+r[6],0),pct=Math.round(100*n/a.length);
   return '<div class="stat"><strong>'+v+'</strong><div><i style="width:'+pct+'%"></i></div><span>'+n+'/'+a.length+' · '+pct+' %</span></div>'
  }).join(''):'';
 }
 function rest(){
  busy=false;plan.disabled=!!queue.length;level.disabled=false;empty.disabled=!rows.length||!!queue.length;
  start.hidden=false;stop.hidden=!queue.length;start.textContent=queue.length?'Essai suivant · '+queue.length+' restant(s)':+plan.value?'Lancer la série':'Lancer un essai';
 }
 plan.onchange=()=>{get('#param').hidden=!!+plan.value;rest()};
 level.value=String(values[Math.floor(values.length/2)]);
 function clearStage(){field.replaceChildren();if(ctx){ctx.close().catch(()=>{});ctx=null}}
 function abort(){
  token++;queue=[];clearStage();rest();status.textContent='Arrêt. Les essais terminés restent disponibles.'
 }
 stop.onclick=abort;
 const visibility=()=>{if(document.hidden&&busy)abort()};
 document.addEventListener('visibilitychange',visibility);
 root.cleanup=()=>{document.removeEventListener('visibilitychange',visibility);abort()};
 empty.onclick=()=>{if(confirm('Effacer les réponses de cette tâche ?')){rows.length=0;update();status.textContent=''}};
 csv.onclick=()=>saveFile('SenseAtlas-'+id+'.csv','fiche,essai,serie,'+key+',stimulus,reponse,indicateur,delai_reponse_ms,version\r\n'+rows.map(r=>r.join(',')).join('\r\n'),'text/csv;charset=utf-8');
 update();rest();
 start.onclick=async()=>{
  if(busy)return;
  if(!queue.length&&+plan.value){
   block=++state.block;
   queue=Array.from({length:+plan.value},()=>mix([...values])).flat()
  }
  const v=queue.length?queue.shift():values[level.selectedIndex],serial=++token;
  busy=true;plan.disabled=level.disabled=empty.disabled=true;start.hidden=true;stop.hidden=false;status.textContent='';
  const active=()=>serial===token&&root.isConnected;
  const pause=async ms=>{if(ms)await new Promise(r=>setTimeout(r,ms));if(!active())throw Error('cancel')};
  let asked;
  function record(stim,response,score){
   if(!active()||!busy)return;
   rows.push([id,rows.length+1,+plan.value?block:0,v,stim,response,score===null?null:Number(score),Math.round(performance.now()-asked),'4.0']);
   clearStage();update();rest();status.textContent=(queue.length?'Réponse enregistrée.':(+plan.value?'Série terminée. ':'')+'Réponse enregistrée · '+response+'.');
   start.focus({preventScroll:true});start.scrollIntoView({block:'nearest'})
  }
  const button=(target,text,fn)=>{const b=document.createElement('button');b.textContent=text;b.onclick=fn;target.append(b);return b};
  function ask(options,stim,score){
   const bar=document.createElement('div');bar.className='answers';field.replaceChildren(bar);
   for(const option of options)button(bar,option,()=>record(stim,option,score(option)));
   asked=performance.now()
  }
  function svg(content,box='0 0 320 210'){
   field.innerHTML='<svg aria-hidden="true" viewBox="'+box+'" width="100%" height="100%">'+content+'</svg>'
  }
  const fix='<path d="M154 105h12M160 99v12" stroke="currentColor" stroke-width="2"/>';
  svg(fix);
  field.scrollIntoView({block:'center',behavior:'instant'});
  try{
   if(audio){
    ctx=new AudioContext();await ctx.resume();if(!active())return
   }
   svg(fix);await pause(450);
   if(id===49){
    const shapes=mix(['ronde','anguleuse']);
    field.innerHTML='<div><h3>'+v+'</h3><div class="answers"></div></div>';
    for(const shape of shapes){
     const points=Array.from({length:180},(_,j)=>{
      const a=j*Math.PI/90,r=shape==='ronde'?35+6*Math.cos(5*a):21+24*Math.abs((j%20)/10-1);
      return [50+r*Math.cos(a),50+r*Math.sin(a)].join(',')
     }).join(' ');
     const b=button(get('.answers'),'',()=>record(shapes[0]+'_gauche',shape,shape==='ronde'));
     b.setAttribute('aria-label',shape);b.innerHTML='<svg width="100%" viewBox="0 0 100 100"><polygon points="'+points+'" fill="currentColor"/></svg>';b.style.width='42%'
    }
    asked=performance.now()
   }
   if(id===42){
    const k=pick([...Array(12).keys()]),sizes=Array.from({length:12},()=>pick([10,22]));
    const grid=()=>svg(sizes.map((r,j)=>'<circle cx="'+(55+(j%4)*70)+'" cy="'+(35+Math.floor(j/4)*70)+'" r="'+r+'" fill="currentColor"/>').join(''));
    grid();await pause(900);field.replaceChildren();await pause(v);sizes[k]=32-sizes[k];grid();await pause(900);
    ask(Array.from({length:12},(_,i)=>i+1),k+1,a=>a===k+1);get('.answers').classList.add('cells')
   }
   if(id===7){
    const ratio=+plan.value?1:pick([1,1,.84,1.16]),hue=pick([10,80,164,218]),x=pick([125,165,190]);
    function scene(z){
     const w=32000/z;
     svg(`<rect width="320" height="210" fill="#cfe5df"/><circle cx="238" cy="48" r="20" fill="#fff1ba"/><path d="M0 128L82 26 160 108 220 65 320 130V210H0" fill="#6c9188"/><path d="M0 140Q90 116 320 144V210H0" fill="#c1b878"/><path d="M${x} 135L${x+80} 210H${x-4}Z" fill="#ece0bf"/><g transform="translate(${x} 120)"><rect x="-32" y="-25" width="64" height="42" fill="#fff4d8"/><path d="M-40 -25L0 -58 40 -25" fill="hsl(${hue} 45% 39%)"/><path d="M-6 17V-9H6V17M-24 -15h10v11h-10M14 -15h10v11H14" fill="#34514a"/></g>${[22,57,84,255,286,310].map((x,i)=>'<path transform="translate('+x+' '+(142+i%3*13)+')" d="M0 0v-24" stroke="#60492e" stroke-width="5"/><circle cx="'+x+'" cy="'+(108+i%3*13)+'" r="16" fill="#29594d"/>').join('')}`,[160-w/2,105-w*210/640,w,w*210/320].join(' '))
    }
    scene(v);await pause(1200);svg(fix);await pause(500);scene(v*ratio);await pause(1200);
    ask(['Plus large','Identique','Plus serré'],[ratio,x,hue].join('_'),a=>ratio===1?a==='Plus serré':null)
   }
   if(id===6){
    const letters=['H','K','N','R'],target=pick(letters);
    field.innerHTML='<div style="width:100%;position:relative;font:18px monospace">+'+[-1,0,1].map(n=>'<span style="position:absolute;left:calc(75% + '+(n*v)+'px);transform:translateX(-50%)">'+(n?pick(letters):target)+'</span>').join('')+'</div>';
    await pause(200);ask(letters,target,a=>a===target)
   }
   if(id===56){
    const opts=['Horizontale','Verticale'],target=pick(opts);
    const bars=Array.from({length:160},(_,i)=>{const n=Math.round(128+1.27*v*Math.cos(i*Math.PI/10));return '<rect width="1" height="160" x="'+i+'" fill="rgb('+[n,n,n]+')"/>'}).join('');
    svg('<g shape-rendering="crispEdges" transform="translate(80 25) rotate('+(target===opts[0]?90:0)+' 80 80)">'+bars+'</g>');
    await pause(300);ask(opts,target,a=>a===target)
   }
   if(id===55){
    const balls=Array.from({length:8},(_,i)=>({x:40+i%4*80,y:50+Math.floor(i/4)*110,dx:pick([-1,1])*(38+Math.random()*22),dy:pick([-1,1])*(33+Math.random()*25)}));
    const targets=mix([...balls.keys()]).slice(0,v).sort(),selected=new Set();
    function draw(mark){
     svg(balls.map(({x,y},i)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="'+(mark&&targets.includes(i)?'var(--accent)':'currentColor')+'" '+(mark&&targets.includes(i)?'stroke="var(--accent)" stroke-width="4"':'')+'/>').join(''))
    }
    draw(true);await pause(1400);draw(false);
    let elapsed=0,previous=performance.now();
    while(elapsed<4){
     const now=await new Promise(requestAnimationFrame);if(!active())return;
     const dt=Math.max(0,Math.min(.05,(now-previous)/1000));previous=now;elapsed+=dt;
     for(const b of balls){
      for(const [axis,max] of [['x',303],['y',193]]){
       b[axis]+=dt*b['d'+axis];
       if(b[axis]<17||b[axis]>max){b[axis]=Math.min(max,Math.max(17,b[axis]));b['d'+axis]*=-1}
      }
     }
     for(const [i,a] of balls.entries())for(const b of balls.slice(i+1)){
      const x=a.x-b.x,y=a.y-b.y,d=x*x+y*y,u=(a.dx-b.dx)*x+(a.dy-b.dy)*y;
      if(d<1024&&d>0&&u<0){a.dx-=u*x/d;a.dy-=u*y/d;b.dx+=u*x/d;b.dy+=u*y/d}
     }
     draw(false)
    }
    const group=get('#field svg');group.removeAttribute('aria-hidden');
    group.querySelectorAll('circle').forEach((el,i)=>{
     el.setAttribute('tabindex','0');el.setAttribute('role','button');el.setAttribute('aria-label','Disque '+(i+1));el.style.cursor='pointer';
     el.onclick=()=>{
      if(selected.has(i))selected.delete(i);else selected.add(i);
      el.setAttribute('fill',selected.has(i)?'var(--accent)':'currentColor');
      if(selected.size===v)record(targets.join('_'),[...selected].sort().join('_'),targets.every(j=>selected.has(j)))
     };
     el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.onclick()}}
    });asked=performance.now();status.textContent='Sélectionnez '+v+' disque(s).'
   }
   if(audio){
    const zero=ctx.currentTime+.4;
    function tone(t,hz,duration){
     const osc=ctx.createOscillator(),gain=ctx.createGain();
     osc.frequency.value=hz;osc.connect(gain);gain.connect(ctx.destination);
     gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.055,t+.005);
     gain.gain.setValueAtTime(.055,t+duration-.005);gain.gain.linearRampToValueAtTime(0,t+duration);
     osc.start(t);osc.stop(t+duration)
    }
    if(id===9){
     const b=ctx.createBuffer(1,Math.round(ctx.sampleRate*.8),ctx.sampleRate),arr=b.getChannelData(0);
     for(let i=0;i<arr.length;i++)arr[i]=Math.abs(i-arr.length/2)<v*ctx.sampleRate/2000?0:(Math.random()-.5)*.09*Math.min(1,i/300,(arr.length-i)/300);
     const node=ctx.createBufferSource();node.buffer=b;node.connect(ctx.destination);node.start(zero);
     await pause(1350);ask(['Oui','Non'],v,a=>a==='Oui')
    }
    if(id===43){
     for(let i=0;i<32;i++)if(i%4!==3)tone(zero+i*.12,i%4===1?440*2**(v/12):440,.09);
     await pause(4300);ask(['Un flux','Deux flux'],v,a=>a==='Deux flux')
    }
    if(id===10||id===16){
     if(id===10)tone(zero+v/1000,600,.06);
     else for(let j=0;j<v;j++)tone(zero+j*.07,850,.02);
     const disk='<circle cx="160" cy="'+(id===10?105:53)+'" r="20" fill="currentColor"/>';
     let seen=false;
     while(active()){
      await new Promise(requestAnimationFrame);if(!active())return;
      const t=ctx.currentTime-zero;
      if(t>=0&&!seen){svg((id===16?fix:'')+disk);seen=true}
      else if(t>=(id===10 ? .1 : .033))svg(fix);
      if(t>.55)break
     }
     if(id===10)ask(['Ensemble','Décalés'],v,a=>a==='Ensemble');
     else ask(['Un','Deux','Autre'],1,a=>a==='Deux')
    }
   }
  }catch(error){
   if(active()){abort();status.textContent=audio?'Lecture interrompue. Vérifiez le son et relancez.':'Essai interrompu. Relancez la tâche.'}
  }
 }
}
