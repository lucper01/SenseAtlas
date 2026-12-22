const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const context=vm.createContext({assert});
for(const file of ['cards','refs','volume4','tasks','lab']){
 vm.runInContext(fs.readFileSync(file+'.js','utf8'),context,{filename:file+'.js'})
}
vm.runInContext(`
const ids=new Set(cards.map(c=>c[0])), papers=refs.flat();
assert.equal(ids.size,cards.length);
assert.equal(new Set(papers.map(z=>z.id)).size,papers.length);
for(const c of cards){
 assert.equal(c.length,7);
 assert.ok(refs[c[0]].length);
 for(const z of refs[c[0]])assert.ok(z.t&&z.y&&z.a.length&&Number(z.id)>0)
}
for(const i of [...demos,...times.map(t=>t[0]),...dossiers.flatMap(d=>[d[0],...(d[6]||[])])])assert.ok(ids.has(i));
for(const d of dossiers)assert.ok(papers.some(z=>z.id===String(d[3])));
assert.equal(branches.reduce((n,b)=>n+b[1].length,0),ids.size);
assert.equal(demos.length,10);
`,context);
for(const icon of JSON.parse(fs.readFileSync('manifest.webmanifest','utf8')).icons)assert.ok(fs.existsSync(icon.src));
console.log('Corpus, ateliers et icônes vérifiés.');
