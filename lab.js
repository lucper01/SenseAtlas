const modules=[
 ['BrainTime','Repères temporels'],['Perceptarium','Démonstrations'],
 ['Replicability','Lecture critique'],['ScienceTree','Arbre des études'],
 ['OpenExperiment','Protocoles hors ligne']
];
const times=[
 [9,4.19,'Seuil','Silence dans le bruit','Seuil moyen au test Gaps-in-Noise chez 100 jeunes adultes.'],
 [68,40,'Seuil','Ordre son et toucher','Différence juste perceptible approximative chez les observateurs expérimentés.'],
 [2,60,'Décalage','Ordre de deux odeurs','Intervalle entre les débuts de diffusion de A et B. La discrimination a été observée au niveau du groupe.'],
 [68,80,'Seuil','Ordre son et toucher','Estimation chez les novices dans la même étude.'],
 [16,100,'Fenêtre','Double flash','Étendue temporelle approximative de l’interaction entre bips et flash dans la seconde expérience.'],
 [57,100,'Durée','Stimulation odorante','La plus courte des trois expositions, avec 200 et 300 ms.'],
 [20,180,'Fenêtre','Clignement attentionnel','Début approximatif de la baisse de détection de la sonde après la cible.'],
 [20,270,'Durée','Clignement attentionnel','Durée approximative de la baisse de détection, à distinguer du délai avant son apparition.'],
 [12,300,'Durée','EEG et odeurs','Condition courte de présentation des mélanges.'],
 [75,350,'Pic EEG','P1 olfactif','Latence approximative après le début du stimulus. Une origine trigéminale est possible.'],
 [37,400,'Durée','Bisection temporelle','Centre de la gamme courte de durées dans la tâche de catégorisation.'],
 [12,500,'Durée','EEG et odeurs','Condition longue de présentation des mélanges.'],
 [75,700,'Pic EEG','P2 olfactif','Deuxième pic positif du protocole de Harada et ses collègues.'],
 [37,2000,'Durée','Bisection temporelle','Centre de la gamme longue. Le sens de l’effet variait avec la gamme.']
];
const dossiers=[
 [54,'Écoute dichotique','Réplication préenregistrée',32833466,'Röer et Cowan ont observé que 29 % des participants avaient remarqué leur prénom. Les erreurs de répétition augmentaient ensuite chez ces participants. Les mots inattendus ne produisaient pas le même effet.','Les deux proportions proviennent de groupes distincts. L’écart descriptif ne constitue pas un test de différence.'],
 [7,'Cadrage','Généralisation à de nouvelles images',31983637,cardText(73),'L’effet dépend de la sélection des images. La profondeur de champ est une autre variable à examiner.',[73,74]],
 [16,'Double flash','Résistance à l’entraînement',19340570,'Rosenthal et ses collègues ont fourni un retour sur les réponses. L’illusion persistait généralement. Une réduction a été observée lorsque la récompense monétaire dépendait de la précision.','L’incitation peut aussi modifier la stratégie de réponse. Cette étude teste une condition de modulation.'],
 [49,'Bouba et Kiki','Généralisation interculturelle',27230754,'Chen et ses collègues décrivent à la fois des convergences et des différences culturelles dans les associations entre formes et sons.','Comparer les langues, les formes et les sons étudiés avant de conclure à l’universalité de l’association.'],
 [76,'McGurk','Mise en perspective par une revue',31264597,cardText(25),'La variabilité interindividuelle et les différences entre parole congruente et incongruente limitent la généralisation à la parole naturelle.',[25]],
 [57,'Durée des odeurs','Comparaison de protocoles EEG',31091853,cardText(12),'Les concentrations, les mélanges, les durées et les composantes étudiées diffèrent. Comparer les protocoles avant de rapprocher les amplitudes.',[12]]
];
function cardText(i){return cards.find(c=>c[0]===i)[5]}
const branches=[...new Set(cards.map(c=>c[2]))].map(axis=>[axis,cards.filter(c=>c[2]===axis).sort((a,b)=>refs[a[0]][0].y-refs[b[0]][0].y)]);
let mode=1,demo=7,tree=0,evidence=0,focusStudy=null,measure='',ceiling=2000;
function dossierFor(i){return dossiers.findIndex(d=>d[0]===i||d[6]?.includes(i))}
function labLinks(i){
 const links=[times.some(t=>t[0]===i),demos.includes(i),dossierFor(i)>=0,true,demos.includes(i)];
 return '<div class="actions"><small>Ateliers</small>'+modules.map(([name],k)=>links[k]?'<button onclick="enterLab('+k+','+i+')">'+name+' ↗︎</button>':'').join('')+'</div>'
}
function enterLab(k,i){
 mode=k;view=4;focusStudy=i??null;
 if(demos.includes(i))demo=i;
 if(i!==undefined){
  if(k===0){measure='';ceiling=2000}
  if(k===2)evidence=dossierFor(i);
  if(k===3)tree=branches.findIndex(b=>b[0]===card(i)[2])
 }
 render();
 const target=i===undefined?null:(k===3||k===0?$('panel').querySelector('details[open]'):$('stage')||$('panel').querySelector('.grid'));
 (target||$('lab')).scrollIntoView({block:'start'})
}
function read(i){return '<button onclick="openCard('+i+')">Fiche · '+card(i)[3]+' ↗︎</button>'}
function choices(rows,selected,action){
 const games=action==='demo';
 return '<div class="actions'+(games?' games':'')+'">'+rows.map(([i,title])=>'<button '+(games?'style="--h:'+hues[code(card(i))]+'" ':'')+'aria-pressed="'+(i===selected)+'" onclick="'+action+'='+i+';focusStudy=null;showLab();revealSelection()">'+(games?taskArt(i):'')+title+'</button>').join('')+'</div>'
}
function revealSelection(){
 const target=$('stage')||$('panel').querySelector('.grid,.branch');
 if(target&&innerWidth<=720)target.scrollIntoView({block:'start'})
}
function cleanupLab(){$('stage')?.cleanup?.()}
function showLab(){
 cleanupLab();
 try{history.replaceState(null,'','#atelier-'+mode+'-'+[0,demo,evidence,tree,demo][mode])}catch{}
 $('lab').innerHTML='<div id="modules">'+modules.map(([name,desc],k)=>'<button aria-pressed="'+(k===mode)+'" onclick="enterLab('+k+')">'+glyph(k)+'<span>0'+(k+1)+'</span>'+name+'<span>'+desc+'</span></button>').join('')+'</div><div class="box" id="panel"></div>';
 const panel=$('panel');
 if(mode===0){
  panel.innerHTML=`<h2>À l’échelle de la milliseconde</h2><p>Chaque barre part de l’origine définie dans son étude. Les pics EEG, les durées physiques et les seuils perceptifs mesurent des phénomènes différents.</p>
  <div class="actions"><select id="measure" aria-label="Type de mesure"><option value="">Toutes les mesures</option>${[...new Set(times.map(t=>t[2]))].map(t=>'<option>'+t+'</option>').join('')}</select>
  <label>Jusqu’à <output id="ms"></output> ms<br><input id="clock" type="range" min="5" max="2000" step="5"></label><button id="allTimes">Tout afficher</button></div><div id="marks"></div>`;
  $('measure').value=measure;$('clock').value=ceiling;
  function move(){
   measure=$('measure').value;ceiling=+$('clock').value;$('ms').value=ceiling;
   $('marks').innerHTML=times.filter(t=>t[1]<=ceiling&&(!measure||measure===t[2])).map(([i,t,type,name,desc])=>`<details ${focusStudy===i?'open':''}><summary><strong>${t.toLocaleString('fr')} ms</strong> · ${name} <span class="meta"> / ${type}</span></summary><p>${desc}</p>${read(i)}${citation(source(card(i)))}</details><div class="track"><b style="width:${100*t/ceiling}%"></b></div>`).join('')||'Aucune mesure sous cette limite. Augmentez la durée.'
  }
  $('allTimes').onclick=()=>{$('measure').value='';$('clock').value=2000;move()};$('clock').oninput=$('measure').onchange=move;move();return
 }
 if(mode===2){
  const [i,title,kind,pmid,result,limit,related=[]]=dossiers[evidence];
  const z=allPapers.find(r=>r.id===String(pmid));
  panel.innerHTML='<h2>Le résultat se retrouve-t-il ?</h2>'+choices(dossiers.map((d,k)=>[k,d[1]]),evidence,'evidence')+
  '<div class="grid"><div><small>Étude de départ</small><h3>'+card(i)[3]+'</h3><p>'+cardText(i)+'</p>'+citation(source(card(i)))+'</div><div><small>Lecture croisée</small><h3>'+kind+'</h3><p>'+result+'</p>'+citation(z)+'</div></div>'+
  (i===54?[34.6,29].map((v,k)=>'<b>'+(k?2021:1995)+' · '+v.toLocaleString('fr')+' %</b><div class="track"><b style="width:'+v+'%"></b></div>').join(''):'')+
  '<div class="limit">'+limit+'</div><div class="actions">'+[i,...related].map(read).join('')+'</div><p class="meta">Sélection narrative. Seul le dossier d’écoute dichotique présente ici une réplication préenregistrée. Aucune estimation combinée des effets.</p>';return
 }
 if(mode===3){
  const studies=branches[tree][1];
  panel.innerHTML='<h2>Arbre des études</h2><p>Explorez les '+cards.length+' fiches par question puis par année. Les ramifications indiquent des liens thématiques. Les filiations documentées sont précisées dans les dossiers de lecture critique.</p>'+choices(branches.map(([title,list],k)=>[k,title+' · '+list.length]),tree,'tree')+
   '<h3>'+branches[tree][0]+'</h3>'+studies.map(c=>{
    const i=c[0],z=source(c);
    return '<details class="branch" '+(focusStudy===i?'open':'')+'><summary>'+z.y+' · '+c[3]+'</summary><p>'+c[4]+'</p><p>'+c[5]+'</p><div class="actions">'+read(i)+(dossierFor(i)>=0?'<button onclick="enterLab(2,'+i+')">Lecture critique ↗︎</button>':'')+'</div>'+citation(z)+'<details><summary>Autres études de la même modalité</summary><div class="actions">'+(cards.filter(a=>a[0]!==i&&a[1]===c[1]).map(a=>read(a[0])).join('')||'Aucune autre étude pour cette combinaison de modalités.')+'</div></details></details>'
   }).join('');return
 }
 panel.innerHTML='<h2>'+(mode===1?'Expérimenter la perception':'Bibliothèque de protocoles')+'</h2>'+choices(demos.map(i=>[i,tasks[i][0]]),demo,'demo')+
  '<div class="row"><small>'+labels(card(demo))+' / '+card(demo)[2]+'</small><button onclick="enterLab('+(mode===1?4:1)+','+demo+')">'+(mode===1?'Version hors ligne ↓':'Essayer ici ↗︎')+'</button></div><h3>'+card(demo)[3]+'</h3><div id="stage"></div>';
 if(mode===1){
  if(!sessions.has(demo))sessions.set(demo,{rows:[],block:0});
  runDemo($('stage'),demo,tasks[demo],sessions.get(demo));

 }else{
  const [,label,key,values,guide,metric,limit]=tasks[demo];
  $('stage').innerHTML=`<p>${guide}</p><div class="limit"><h4>${label}</h4>${values.join(' · ')}<h4>Mesure du bilan</h4>${metric}<p>${limit}</p></div>
  <p>Le fichier HTML s’ouvre hors ligne avec un navigateur. Il contient le code, la référence et les exports CSV. Le JSON décrit les réglages.</p>
  <div class="actions"><button class="solid" id="download">↓ Protocole HTML</button><button id="json">↓ Paramètres JSON</button></div>
  <a href="https://github.com/lucper01/SenseAtlas/issues/new?title=Proposition%20de%20protocole&body=Question%20%3A%0AParadigme%20%3A%0AVariables%20%3A%0ASources%20%3A%0ALicence%20%3A">Proposer un protocole sur GitHub ↗︎</a>`;
  $('json').onclick=()=>saveFile('SenseAtlas-'+demo+'.json',JSON.stringify({version:'4.1.2',id:demo,label,key,values,guide,metric,limit,reference:source(card(demo))},null,2),'application/json');
  $('download').onclick=()=>saveFile('SenseAtlas-'+demo+'.html','<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SenseAtlas · '+card(demo)[3]+'</title><style>'+document.querySelector('style').textContent.replace(/@font-face[^}]+}/g,'')+'</style><div id="lab"><small>SenseAtlas / 4.1.2</small><h2>'+card(demo)[3]+'</h2><div id="stage"></div>'+citation(source(card(demo)))+'</div><script>'+saveFile.toString()+';('+runDemo.toString()+')(document.getElementById("stage"),'+demo+','+JSON.stringify(tasks[demo])+',{rows:[],block:0})</script></html>','text/html');
 }
 panel.insertAdjacentHTML('beforeend','<div class="actions">'+read(demo)+'</div>'+citation(source(card(demo))))
}
function glyph(i){
 const paths=[
  'M4 23H60 M14 16V30 M28 8V38 M43 16V30 M55 11V35',
  'M32 5A18 18 0 1 1 31.9 5 M32 12A11 11 0 1 1 31.9 12 M32 20A3 3 0 1 1 31.9 20',
  'M6 38V12H26V38Z M37 38V6H57V38Z M12 30V23 M20 30V18 M43 30V17 M51 30V12',
  'M32 39V23H10V9 M32 23H54V9 M32 23V5 M6 9H14 M50 9H58 M28 5H36',
  'M11 23V38H53V23 M32 4V29 M21 18L32 29 43 18'
 ];
 return '<svg class="glyph" viewBox="0 0 64 46" aria-hidden="true"><path d="'+paths[i]+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
}
function routeLab(){
 const match=location.hash.match(/^#atelier-([0-4])-(\d+)$/);
 if(!match)return false;
 const k=+match[1],v=+match[2];
 if((k===1||k===4)&&!demos.includes(v)||k===2&&!dossiers[v]||k===3&&!branches[v])return false;
 if(k===1||k===4)demo=v;
 if(k===2)evidence=v;
 if(k===3)tree=v;
 enterLab(k);return true
}
