 'use strict';
(() => {
 const root=new URL('./',document.currentScript.src);
 const areas=[
  {base:'startseite/',label:'Startseite',code:'TEKU',count:2,archives:{v1:'startseite/v1.html'}},
  {base:'',label:'Rundtöpfe',code:'VCG',count:13,archives:{v12:'v12.html'}},
  {base:'bp/',label:'Anzuchtpaletten',code:'BP',count:6},
  {base:'st/',label:'Trays',code:'ST',count:1},
  {base:'mao/',label:'Ampeln',code:'MAO',count:2,archives:{v1:'mao/v1.html'}},
  {base:'muk/',label:'Untersetzer',code:'MUK',count:1},
  {base:'mhb/',label:'Hänger',code:'MHB / MHI / A',count:1},
  {base:'sh/',label:'Stockhalter',code:'SH',count:1},
  {base:'stg/',label:'Stützgitter',code:'STG',count:1},
  {base:'kategorie-rundtoepfe/',label:'Kategorie Rundtöpfe',code:'Kategorie',count:2,archives:{v1:'kategorie-rundtoepfe/v1.html'}},
 ];
 const area=areas.find(a=>a.base&&location.pathname.startsWith(new URL(a.base,root).pathname))||areas.find(a=>!a.base);
 const versions=Array.from({length:area.count},(_,i)=>`v${i+1}`),latest=`v${area.count}`;
 const archivePath=v=>area.archives?.[v]||`${area.base}versions/${v}/`;
 const current=versions.slice(0,-1).find(v=>location.pathname.startsWith(new URL(archivePath(v),root).pathname))||latest;
 const target=v=>{const u=new URL(v===latest?(area.base||'./'):archivePath(v),root);u.search=location.search;u.searchParams.set('version',v);u.hash=location.hash;return u};
 const requested=new URL(location.href).searchParams.get('version');
 if(versions.includes(requested)&&requested!==current){location.replace(target(requested));return}
 document.addEventListener('DOMContentLoaded',()=>{
  const bar=document.createElement('nav');bar.className='version-toolbar';bar.setAttribute('aria-label','Produktbereich und Entwurf');
  bar.innerHTML=`<div class="category-tabs">${areas.map(a=>`<a href="${new URL(`${a.base||'./'}?version=v${a.count}`,root)}" ${a===area?'aria-current="page"':''}>${a.label}</a>`).join('')}</div><div class="version-choice"><span>${area.code}</span><label for="prototype-version">Entwurf</label><select id="prototype-version" aria-label="Entwurfsversion auswählen">${versions.map(v=>`<option value="${v}">${v.toUpperCase()}</option>`).join('')}</select></div>`;
  bar.querySelector('select').value=current;bar.querySelector('select').addEventListener('change',e=>location.assign(target(e.target.value)));document.body.prepend(bar);
 });
})();
