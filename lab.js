const modules=[
 ['BrainTime','Temps et EEG'],['Perceptarium','Expériences interactives'],
 ['Replicability','Résultats et réplications'],['ScienceTree','Filiations scientifiques'],
 ['OpenExperiment','Protocoles à emporter']
];
const demos=[49,42,10];
const times=[
 [2,60,'Décalage entre deux odeurs','Intervalle entre les débuts de diffusion de A et B. La discrimination a été observée au niveau du groupe.'],
 [16,100,'Double flash · fenêtre approximative','Étendue temporelle estimée de l’interaction entre bips et flash dans la seconde expérience.'],
 [12,350,'P1 olfactif · pic positif','Latence approximative après le début du stimulus odorant de 500 ms.'],
 [12,700,'P2 olfactif · pic positif','Deuxième pic positif du même protocole. Les noms des composantes suivent les auteurs.']
];
const branches=[
 ['Échantillonnage olfactif',[40,'Identifier une odeur'],[57,'Faire varier la durée et la concentration'],[12,'Relier intensité perçue et EEG'],[2,'Distinguer deux ordres de présentation']],
 ['Plasticité audiovisuelle',[16,'Compter les flashs'],[45,'Déplacer la simultanéité subjective'],[10,'Comparer les âges'],[41,'Tester le transfert après entraînement']],
 ['Attention visuelle',[55,'Suivre plusieurs cibles'],[20,'Détecter une seconde cible'],[42,'Repérer une modification']]
];
for(const b of branches)b.splice(1,b.length-1,...b.slice(1).sort((a,b)=>refs[a[0]][0].y-refs[b[0]][0].y));
let mode=1,demo=49,tree=0,evidence=54;
function labLinks(i){
 const links=[times.some(t=>t[0]===i),demos.includes(i),[49,54].includes(i),branches.some(b=>b.slice(1).some(t=>t[0]===i)),demos.includes(i)];
 return links.some(Boolean)?'<div class="actions"><small>Ateliers</small>'+modules.map(([name],k)=>links[k]?'<button onclick="enterLab('+k+','+i+')">'+name+' ↗</button>':'').join('')+'</div>':''
}
function enterLab(k,i){
 mode=k;view=4;
 if(demos.includes(i))demo=i;
 if(i!==undefined){
  if(k===2)evidence=i;
  if(k===3)tree=branches.findIndex(b=>b.slice(1).some(t=>t[0]===i))
 }
 render();$('lab').scrollIntoView()
}
function read(i){return '<button onclick="openCard('+i+')">Fiche · '+card(i)[3]+' ↗</button>'}
function choices(rows,selected,action){
 return '<div class="actions">'+rows.map(([i,title])=>'<button aria-pressed="'+(i===selected)+'" onclick="'+action+'='+i+';showLab()">'+title+'</button>').join('')+'</div>'
}
function showLab(){
 $('lab').innerHTML='<div id="modules">'+modules.map(([name,desc],k)=>'<button aria-pressed="'+(k===mode)+'" onclick="enterLab('+k+')">'+name+'<span>'+desc+'</span></button>').join('')+'</div><div class="box" id="panel"></div>';
 const panel=$('panel');
 if(mode===0){
  panel.innerHTML='<small>01 / Repères expérimentaux</small><h2>Que mesure-t-on en millisecondes ?</h2><p>Déplacez le curseur pour situer les mesures. Chaque ligne part de sa propre origine expérimentale. Un décalage physique, une fenêtre perceptive et un pic EEG ne constituent pas les étapes successives d’une même réponse.</p><label>Afficher jusqu’à <output id="ms"></output> ms<br><input id="clock" type="range" min="0" max="800" value="800" step="10"></label><div class="row meta"><span>0</span><span>400</span><span>800 ms</span></div><div id="marks"></div><p class="meta">Les deux pics proviennent de <a href="https://pubmed.ncbi.nlm.nih.gov/14560819/">Harada et al. (2003)</a>. La fiche EEG associée présente une autre étude. Une latence de pic ne date pas la prise de conscience.</p>';
  const move=()=>{$('ms').value=$('clock').value;$('marks').innerHTML=times.map(([i,t,name,desc])=>'<div class="track"><b style="width:'+t/8+'%;opacity:'+(t<=+$('clock').value?1:.18)+'"></b></div>'+(t<=+$('clock').value?'<details><summary>'+t+' ms · '+name+'</summary><p>'+desc+'</p>'+read(i)+'</details>':'')).join('')};
  $('clock').oninput=move;move();return
 }
 if(mode===2){
  const z=refs[evidence].find(r=>r.id===(evidence===54?'32833466':'27230754'));
  panel.innerHTML='<small>03 / Lecture critique</small><h2>Le résultat se retrouve-t-il ?</h2>'+choices([[54,'Écoute dichotique'],[49,'Bouba et Kiki']],evidence,'evidence')+'<h3>Étude de départ</h3><p>'+card(evidence)[5]+'</p>'+citation(source(card(evidence)))+
  (evidence===54?'<h3>Réplication préenregistrée et extension</h3><p>Röer et Cowan rapportent que 29 % des participants ont remarqué leur prénom. Les erreurs de répétition augmentaient ensuite chez ceux qui l’avaient détecté. Les mots inattendus ne produisaient pas le même effet.</p>'+[34.6,29].map((v,k)=>'<b>'+(k?2021:1995)+' · '+v.toLocaleString('fr')+' %</b><div class="track"><b style="width:'+v+'%"></b></div>').join('')+'<p>Les deux proportions décrivent des échantillons distincts. Leur écart ne permet pas de conclure à une différence statistique.</p>':'<h3>Généralisation interculturelle</h3><p>Chen et ses collègues ont examiné les variations culturelles de ces associations. Pour comparer les études, distinguez les langues des participants, les sons et les formes utilisés. Ce rapprochement thématique ne constitue pas une réplication directe.</p>')+citation(z)+read(evidence);return
 }
 if(mode===3){
  const lineage='<h3>Écoute sélective · réplication documentée</h3><div class="branch">'+citation(refs[54][0])+'<p>↓ Reprise du paradigme avec ajout de mots inattendus</p>'+citation(refs[54][2])+'<button onclick="enterLab(2,54)">Comparer les résultats ↗</button></div>';
  panel.innerHTML='<small>04 / Arbre des questions</small><h2>Comment évoluent les paradigmes ?</h2><p>Les branches regroupent les études par question, puis par date de publication. Dans ces trois parcours, les traits indiquent une proximité thématique. </p>'+choices(branches.map((b,k)=>[k,b[0]]),tree,'tree')+branches[tree].slice(1).map(([i,title])=>'<div class="branch"><button aria-expanded="false" onclick="this.nextElementSibling.hidden=!this.nextElementSibling.hidden;this.setAttribute(\'aria-expanded\',!this.nextElementSibling.hidden)">'+source(card(i)).y+' · '+title+' ▾</button><div hidden><p>'+card(i)[5]+'</p>'+read(i)+citation(source(card(i)))+'</div></div>').join('')+lineage;return
 }
 panel.innerHTML=(mode===1?'<small>02 / Perceptarium</small><h2>À vous de jouer</h2>':'<small>05 / OpenExperiment</small><h2>Emporter un protocole</h2>')+choices(demos.map(i=>[i,card(i)[3]]),demo,'demo')+'<div id="stage"></div>';
 if(mode===1)runDemo($('stage'),demo);
 else{
  $('stage').innerHTML='<p>Chaque fichier HTML contient la tâche, les réglages, la référence et un export CSV des essais. Ouvrez-le hors ligne dans un navigateur. Les réponses restent en mémoire jusqu’au changement de tâche ou à la fermeture.</p><p>'+protocols[demo]+'</p><div class="actions"><button class="solid" id="download">↓ Télécharger le protocole HTML</button><button onclick="enterLab(1)">Essayer ici</button></div><a href="https://github.com/lucper01/SenseAtlas/issues/new?title=Proposition%20de%20protocole&body=Question%20%3A%0AParadigme%20%3A%0AVariables%20%3A%0ASources%20%3A%0ALicence%20%3A">Proposer un protocole sur GitHub ↗</a>';
  $('download').onclick=()=>saveFile('SenseAtlas-'+demo+'.html','<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SenseAtlas · '+card(demo)[3]+'</title><style>'+document.querySelector('style').textContent+'</style><div id="lab"><h2>'+card(demo)[3]+'</h2><div id="stage"></div>'+citation(source(card(demo)))+'</div><script>const protocols='+JSON.stringify(protocols)+';'+saveFile.toString()+';('+runDemo.toString()+')(document.getElementById("stage"),'+demo+')</script></html>','text/html');
 }
 panel.insertAdjacentHTML('beforeend','<div class="actions">'+read(demo)+'</div>'+citation(source(card(demo))))
}
const protocols={
 49:'Choisissez la forme qui évoque le mot affiché. La position des formes varie. Cette adaptation utilise des mots écrits et peut donc faire intervenir l’orthographe.',
 42:'Deux scènes apparaissent successivement. Repérez le cercle qui change de taille dans la deuxième scène. Faites varier la durée de l’écran intermédiaire. Chaque scène dure environ 900 ms.',
 10:'Réglez le volume à un niveau confortable. Un disque apparaît pendant 100 ms et un son de 600 Hz dure 60 ms. Jugez si leurs débuts coïncident. Un décalage positif programme le son après le disque. Les latences du matériel et du navigateur restent inconnues.'
};
function saveFile(name,data,type){
 const link=document.createElement('a');link.download=name;
 link.href=URL.createObjectURL(new Blob([data],{type}));link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),2000)
}
function runDemo(root,id){
 const rows=[],get=s=>root.querySelector(s);
 const config=id===49?['Mot',['Bouba','Kiki']]:id===42?['Intervalle (ms)',[200,0,500]]:['Décalage (ms)',[0,-300,-150,-50,50,150,300]];
 root.innerHTML='<p>'+protocols[id]+'</p><p class="meta">Démonstration pédagogique. Les durées sont programmées et les réponses sont locales. Exportez-les avant de quitter cette tâche.</p><div class="actions"><label>'+config[0]+' <select>'+config[1].map(x=>'<option>'+x+'</option>').join('')+'</select></label><button class="solid" id="start">Lancer un essai</button></div><div id="field" style="max-width:480px;margin:auto;text-align:center"></div><p role="status"></p><div class="actions"><button disabled id="csv">↓ CSV (0)</button><button id="empty">Effacer les essais</button></div>';
 const start=get('#start'),csv=get('#csv'),status=get('[role=status]'),field=get('#field'),select=get('select');
 function update(){csv.disabled=!rows.length;csv.textContent='↓ CSV ('+rows.length+')'}
 get('#empty').onclick=()=>{rows.length=0;status.textContent='';update()};
 csv.onclick=()=>saveFile('essais-'+id+'.csv','fiche,essai,parametre,valeur,cible,reponse\r\n'+rows.join('\r\n'),'text/csv');
 start.onclick=async()=>{
  const value=select.value;
  start.scrollIntoView({block:'center'});
  start.disabled=select.disabled=get('#empty').disabled=true;
  field.replaceChildren();status.textContent='';
  const unlock=()=>{start.disabled=select.disabled=get('#empty').disabled=false};
  function record(target,response,message){
   rows.push([id,rows.length+1,({49:'mot',42:'intervalle_ms',10:'soa_ms'})[id],value,target,response].join(','));
   field.replaceChildren();status.textContent=message;update();unlock()
  }
  function button(label,markup,fn){
   const b=document.createElement('button');b.setAttribute('aria-label',label);
   b.innerHTML=markup;b.onclick=fn;field.append(b);return b
  }
  if(id===49){
   field.innerHTML='<h3>'+value+'</h3>';
   const shapes=['ronde','anguleuse'];if(Math.random()<.5)shapes.reverse();
   shapes.forEach((shape,k)=>{
    const points=Array.from({length:180},(_,j)=>{
     const a=j*Math.PI/90,r=shape==='ronde'?35+6*Math.cos(5*a):21+24*Math.abs((j%20)/10-1);
     return [50+r*Math.cos(a),50+r*Math.sin(a)].join(',')
    }).join(' ');
    button(shape,'<svg viewBox="0 0 100 100"><polygon points="'+points+'" fill="currentColor"/></svg>',()=>record(shapes[0]+'_gauche',shape,value+' · forme '+shape+'. L’association Bouba et forme arrondie, Kiki et forme anguleuse est fréquente au niveau collectif. Un choix individuel peut varier.')).style.width='46%'
   });return
  }
  if(id===42){
   const target=Math.floor(Math.random()*12),sizes=Array.from({length:12},()=>Math.random()<.5?28:58);
   const draw=second=>{
    field.replaceChildren();
    sizes.forEach((size,k)=>{
     if(second&&k===target)size=86-size;
     const b=button('Position '+(k+1),'<svg viewBox="0 0 128 128"><circle cx="64" cy="64" r="'+size+'" fill="currentColor"/></svg>',()=>record(target+1,k+1,(target===k?'Trouvé ! ':'Le changement était en position '+(target+1)+'. ')+'Un écran intermédiaire peut compliquer la localisation du changement. Comparez plusieurs essais.'));
     b.style.cssText='width:25%;padding:5px;border:0';b.disabled=true
    })
   };
   draw(false);
   const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
   await pause(900);field.style.visibility='hidden';
   if(+value)await pause(+value);
   draw(true);field.style.visibility='visible';await pause(900);
   field.querySelectorAll('button').forEach((b,k)=>{b.disabled=false;b.textContent=k+1;b.style.aspectRatio='1'});
   status.textContent='Sélectionnez la position qui a changé.';return
  }
  let ctx;
  try{
   ctx=new AudioContext();await ctx.resume();
   if(!root.isConnected)return;
   const osc=ctx.createOscillator(),gain=ctx.createGain();
   osc.frequency.value=600;osc.connect(gain);gain.connect(ctx.destination);
   field.innerHTML='<div style="height:140px;display:grid;place-items:center"><div style="width:60px;height:60px;background:var(--ink);border-radius:50%;visibility:hidden"></div></div>';
   const disk=field.firstChild.firstChild;
   const visual=ctx.currentTime+.65,audio=visual+Number(value)/1000;
   gain.gain.setValueAtTime(0,audio);gain.gain.linearRampToValueAtTime(.055,audio+.005);gain.gain.setValueAtTime(.055,audio+.055);gain.gain.linearRampToValueAtTime(0,audio+.06);
   osc.start(audio);osc.stop(audio+.06);
   await new Promise(resolve=>{
    function frame(){
     if(!root.isConnected||document.hidden){resolve();return}
     const t=ctx.currentTime-visual;
     disk.style.visibility=t>=0&&t<.1?'visible':'hidden';
     if(t<.5)requestAnimationFrame(frame);else resolve()
    }
    frame()
   });
   field.replaceChildren();
   for(const answer of ['Ensemble','Décalés'])button(answer,answer,()=>record(value,answer,'Réponse « '+answer+' ». Décalage programmé de '+value+' ms. Comparez les deux ordres de présentation.'));
  }catch{status.textContent='Son indisponible. Autorisez la lecture audio ou essayez un autre navigateur.';unlock()}
  finally{if(ctx)ctx.close()}
 }
}
