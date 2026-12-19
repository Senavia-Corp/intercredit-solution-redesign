// Uso: node docs/mobile-hero-optimization/tests/axe-hero.mjs  (axe-core instalado; dist en http://localhost:4500)
import { createRequire } from 'module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const axe = require('fs').readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
const b = await chromium.launch();
for (const s of ['320x568','390x844','768x1024','844x390','1440x900']) {
  const [w,h]=s.split('x').map(Number); const c=await b.newContext({viewport:{width:w,height:h}}); const p=await c.newPage();
  await p.route(/userway|booking\.intercredit|ytimg/,r=>r.abort());
  await p.goto('http://localhost:4500/?r='+Date.now(),{waitUntil:'load'}); await p.evaluate(()=>document.fonts.ready);
  await p.evaluate(()=>Promise.all(document.getAnimations().map(a=>a.finished.catch(()=>{}))));
  await p.evaluate(()=>{const v=document.getElementById('hero-background-video'); v.pause();});
  await p.addScriptTag({content:axe});
  const r = await p.evaluate(async()=>{const res=await axe.run({include:[['main > section:first-of-type']]},{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}); return {v:res.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,t:v.nodes.slice(0,3).map(n=>n.target.join(' ')+' :: '+(n.any[0]?.message||n.all[0]?.message||''))})), inc:res.incomplete.map(v=>v.id+':'+v.nodes.length), passes:res.passes.length};});
  console.log(s, JSON.stringify(r,null,1)); await c.close();
}
await b.close();
