import { createRequire } from 'module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const b = await chromium.launch(); const out=[];
for (const s of ['320x568','360x640','375x667','375x548','390x844','400x750','430x932']) {
  const [w,h]=s.split('x').map(Number); const c=await b.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true}); const p=await c.newPage();
  await p.route(/userway|booking\.intercredit|ytimg/,r=>r.abort());
  await p.goto('http://localhost:4500/?r='+Date.now(),{waitUntil:'load'}); await p.evaluate(()=>document.fonts.ready);
  await p.addStyleTag({content:'.utility-bar{height:28px!important;overflow:hidden;padding-top:0!important;padding-bottom:0!important}body>header{height:57px!important;overflow:hidden}body>header>*{height:56px!important;min-height:0!important}[data-site-bar]{height:57px!important;overflow:hidden}'});
  await p.evaluate(()=>Promise.all(document.getAnimations().map(a=>a.finished.catch(()=>{}))));
  const m=await p.evaluate(()=>{const r=e=>e.getBoundingClientRect();const s=document.querySelector('main>section');const bar=document.querySelector('[data-site-bar]');return{header:Math.round(r(document.querySelector('body>header')).bottom),h1Bottom:Math.round(r(s.querySelector('h1')).bottom),ctaBottom:Math.round(r(s.querySelector('.hero-mf-primary')).bottom),barTop:bar&&getComputedStyle(bar).display!=='none'?Math.round(r(bar).top):null,fold:innerHeight}});
  out.push({s,...m, h1Visible:m.h1Bottom<=(m.barTop??m.fold), ctaClear:m.ctaBottom<=(m.barTop??m.fold)});
  await c.close();
}
await b.close(); console.table(out);
