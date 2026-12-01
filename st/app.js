'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const escapeHTML=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const format=n=>n===null||n===undefined?'Keine Angabe':Number(n).toLocaleString('de-DE',{maximumFractionDigits:2});
const products=ST_DATA,productById=id=>products.find(p=>p.index===Number(id));
const state={favorites:new Set(),expanded:{},filters:{},moreFilters:{},variant:{},current:0,view:0,tech:{},tab:'variants',filterCollapsed:false};
const iconPaths={heart:'<path d="M20.8 4.6c-2-2-5.1-1.7-6.8.3L12 7.2l-2-2.3C8.3 2.9 5.2 2.6 3.2 4.6c-2.1 2-1.9 5.3.1 7.4L12 21l8.7-9c2-2.1 2.2-5.4.1-7.4Z"/>',arrow:'<path d="m7 9 5 5 5-5"/>',check:'<path d="m4 12 5 5L20 6"/>',share:'<circle cx="18" cy="4" r="2.5"/><circle cx="5" cy="12" r="2.5"/><circle cx="18" cy="20" r="2.5"/><path d="m7 10 9-5m-9 9 9 5"/>'};
const svg=name=>`<svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name]||''}</svg>`;
const selectedVariant=p=>{const chosen=p.variants[state.variant[p.index]];return chosen&&(!state.filters.category||chosen.category===state.filters.category)?chosen:p.variants.find(v=>!state.filters.category||v.category===state.filters.category)||p.variants[0]};
const productImage=p=>selectedVariant(p).image;
const value=(v,unit='')=>{
 if(v===null||v===undefined)return 'Keine Angabe';
 const raw=typeof v==='number'?format(v):String(v),shape=raw.match(/^([□Øø⌀])\s*/);
 const measure=shape?raw.slice(shape[0].length):raw;
 return `${escapeHTML(measure)}${unit?' '+unit:''}${shape?(shape[1]==='□'?' (quadratisch)':' (Durchmesser)'):''}`;
};
function toast(text){$('#toast').textContent=text;$('#toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').hidden=true,3200)}
function openModal(title,body){$('#modal-content').innerHTML=`<h2 id="modal-title">${escapeHTML(title)}</h2>${body}`;if(!$('#modal').open)$('#modal').showModal()}
function closeModal(){$('#modal').close()}
function updateFavorites(){const n=state.favorites.size;$('#favorites-count').textContent=n;$('#favorites-count').hidden=!n}
const filterGroups=[
 {key:'tray',name:'ABMESSUNGEN TRAY',icon:'tray-dim',fields:[['length','A · Länge','cm'],['width','B · Breite','cm'],['height','C · Höhe','cm']]},
 {key:'pots',name:'TÖPFE PRO TRAY',icon:'pots',fields:[['pots','Töpfe pro Tray','']]},
 {key:'cc',name:'CC-LAGE / TRANSPORT',icon:'cc',help:'Eine CC-Lage ist eine Ebene im CC-Container. Die Topfzahl entspricht Töpfen pro Tray × Trays pro CC-Lage.',fields:[['ccTrays','Trays pro CC-Lage',''],['ccPots','Töpfe pro CC-Lage','']]},
 {key:'color',name:'FARBE',icon:'color',fields:[['color','Farbe','']]},
 {key:'category',name:'NACHHALTIGKEITSKATEGORIE',icon:'recycling',fields:[['category','Nachhaltigkeitskategorie','']]}
];
function fieldValues(key){return [...new Set(['category','color'].includes(key)?products.flatMap(p=>p.variants.map(v=>v[key])):products.map(p=>p[key]).filter(v=>v!==null&&v!==undefined))].sort((a,b)=>typeof a==='number'?a-b:String(a).localeCompare(String(b),'de',{numeric:true}))}
const sourceIcons=ST_ICONS;
function filterIcon(g){return g.icon==='recycling'?'../assets/filter-recycling.svg':g.icon==='color'?'../assets/filter-color.svg':sourceIcons[g.icon]}
function renderFilters(){
 $('#filter-body').innerHTML=filterGroups.map(g=>`<section class="filter-section" id="filter-${g.key}"><h2><img class="filter-symbol bp-filter-icon" src="${filterIcon(g)}" alt="">${g.name}</h2>${g.help?`<p class="filter-help">${g.help}</p>`:''}${g.fields.map(([key,label,unit])=>{
  const values=fieldValues(key),limit=8,expanded=!!state.moreFilters[key];
  const visible=expanded?values:values.filter((v,i)=>i<limit||String(state.filters[key])===String(v));
  return `<fieldset class="bp-filter-field"><legend>${label}${unit?' ('+unit+')':''}</legend><div class="bp-filter-values ${key==='category'?'bp-filter-categories':''}">${visible.map(v=>{const active=String(state.filters[key])===String(v);return `<button class="bp-filter-value ${active?'active':''}" data-bp-filter="${key}" data-bp-value="${escapeHTML(v)}" aria-pressed="${active}">${value(v,unit)}</button>`}).join('')}</div>${values.length>limit?`<button class="bp-filter-more" data-more-filter="${key}" aria-expanded="${expanded}">${expanded?'weniger Größen anzeigen':'weitere Größen laden'}</button>`:''}</fieldset>`
 }).join('')}</section>`).join('');
 $('#compact-filters').innerHTML=filterGroups.map(g=>{const active=g.fields.some(([key])=>state.filters[key]!==undefined);return `<button class="${active?'filter-active':''}" data-filter-group="${g.key}" title="${g.name}${active?' – Filter aktiv':''}" aria-label="${g.name}: Filter aufklappen${active?' – Filter aktiv':''}"><img src="${filterIcon(g)}" alt=""></button>`}).join('');
}
function filteredProducts(){return products.filter(p=>Object.entries(state.filters).every(([key,v])=>['category','color'].includes(key)?p.variants.some(x=>x[key]===v):String(p[key])===String(v)))}
function setCollapsed(collapsed){state.filterCollapsed=collapsed;$('.catalog').classList.toggle('filters-collapsed',collapsed);$('.filters').classList.toggle('collapsed',collapsed);$('#filter-body').hidden=collapsed;$('#compact-filters').hidden=!collapsed;const b=$('#collapse-filter');b.classList.toggle('is-collapsed',collapsed);b.setAttribute('aria-expanded',!collapsed);b.setAttribute('aria-label',collapsed?'Filter aufklappen':'Filter einklappen');b.querySelector('span').textContent=collapsed?'aufklappen':'einklappen'}
function measureTable(p){
 const dimension=new Intl.NumberFormat('de-DE',{minimumFractionDigits:1,maximumFractionDigits:2});
 const info='<button class="cc-info" type="button" data-st-cc-info aria-label="CC-Lage erklären">i</button>';
 return TEKUTechnical.table([
  ['Länge Tray A in cm',p.length==null?null:dimension.format(p.length),'length'],
  ['Breite Tray B in cm',p.width==null?null:dimension.format(p.width),'width'],
  ['Höhe Tray C in cm',p.height==null?null:dimension.format(p.height),'height'],
  ['Pflanztöpfe pro Tray',value(p.pots)],
  ['Trays pro CC-Lage '+info,value(p.ccTrays)],
  ['Pflanztöpfe pro CC-Lage '+info,value(p.ccPots)]
 ]);
}
function calculatorLauncher(p){return `<section class="space-launcher"><h3>Wie viele Trays passen auf Ihre Fläche?</h3><p>Vergleichen Sie für ${escapeHTML(p.name)} beide Ausrichtungen. Im Rechner können Sie weitere Trays auswählen.</p><button type="button" class="pink-button" data-st-calculator="${p.index}">Stellflächenrechner öffnen</button><p class="small-note">Vorbelegt: ${value(p.length)} × ${value(p.width)} cm · ${value(p.pots)} Töpfe je Tray</p></section>`}
function technical(p){
 const tab=state.tech[p.index]||'measures';
 const body=tab==='packaging'
   ? TEKUTechnical.table(Object.entries(p.packaging).map(([label,n])=>[label,value(n)]))
   : tab==='calculator'?calculatorLauncher(p):`<div class="st-reference-measures">${measureTable(p)}</div>`;
 return `<div class="technical-panel"><figure class="technical-figure"><button data-zoom="${p.index}" aria-label="${escapeHTML(p.name)} vergrößern"><img src="${productImage(p)}" alt="${escapeHTML(p.name)} · ${escapeHTML(selectedVariant(p).color)}" loading="lazy"></button><figcaption>Produktansicht · ${escapeHTML(selectedVariant(p).color)}</figcaption></figure><div class="technical-content">${TEKUTechnical.tabs(p.index,tab)}<div role="tabpanel" id="tech-panel-${p.index}" aria-labelledby="tech-${p.index}-${tab}">${body}</div></div></div>`;
}
function renderDetail(p,type){
 if(type==='technical')return technical(p);
 if(type==='variants')return `<h3>Varianten · ${escapeHTML(p.name)}</h3><div class="variant-grid">${p.variants.map((v,i)=>`<article class="st-variant"><button class="variant-tile ${selectedVariant(p)===v?'active':''}" data-variant="${i}" data-id="${p.index}" aria-pressed="${selectedVariant(p)===v}"><img src="${v.image}" alt="${escapeHTML(v.color)}" loading="lazy"><strong>${escapeHTML(v.category)}</strong><small>${escapeHTML(v.color)}</small><small>Bestell-Nr. ${escapeHTML(v.orderNo)}</small></button><div class="st-certificates">${v.certificates.map(c=>`<img src="${c.image}" alt="${escapeHTML(c.label)}" loading="lazy">`).join('')}</div></article>`).join('')}</div>`;
 const arrow=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n<0?'m14 5-7 7 7 7':'m10 5 7 7-7 7'}"/></svg>`;
 return `<section class="tray-carousel" aria-label="Passende Töpfe für ${escapeHTML(p.name)}"><h3>Passende Töpfe · ${escapeHTML(p.name)}</h3><div class="tray-carousel-stage"><button class="tray-carousel-arrow" data-carousel-step="-1" aria-label="Vorheriger passender Topf">${arrow(-1)}</button><div class="tray-carousel-track" tabindex="0" aria-label="Passende Töpfe – mit Pfeiltasten ein Produkt weiterblättern">${p.fitting.map(x=>`<a class="tray-tile" href="${escapeHTML(x.href)}" target="_blank" rel="noopener"><img src="${x.image}" alt="${escapeHTML(x.name)}" loading="lazy"><span>${escapeHTML(x.name)}</span></a>`).join('')}</div><button class="tray-carousel-arrow" data-carousel-step="1" aria-label="Nächster passender Topf">${arrow(1)}</button></div><div class="tray-carousel-progress" role="progressbar" aria-label="Fortschritt der passenden Töpfe" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div></section>`;
}
function renderRow(p){const expanded=state.expanded[p.index];const toggle=(type,label)=>`<button class="row-section-toggle" data-expand="${type}" data-id="${p.index}" aria-expanded="${expanded===type}" aria-controls="row-detail-${p.index}"><strong>${label}</strong><span>${svg('arrow')}</span></button>`;return `<article class="product-row refreshed-row bp-row" id="article-${p.index}"><div class="row-main"><button class="product-photo" data-product="${p.index}" aria-label="${escapeHTML(p.name)} in der Produktansicht anzeigen"><img src="${productImage(p)}" alt="${escapeHTML(p.name)}" loading="lazy"></button><div class="row-product-summary"><button class="product-title-button" data-product="${p.index}">${escapeHTML(p.name)}</button><div class="bp-tray-measures" aria-label="Tray-Außenmaße in Zentimetern"><img src="${sourceIcons['tray-dim']}" alt="Tray-Skizze A, B und C"><small class="bp-dimension-caption">Tray · cm</small><div class="bp-tray-measure-values">${[['A',p.length,'Länge'],['B',p.width,'Breite'],['C',p.height,'Höhe']].map(([letter,n,label])=>`<div title="${label}: ${value(n,'cm')}"><strong>${letter}</strong><span>${value(n)}</span></div>`).join('')}</div><small class="bp-tray-unit">cm</small></div><div class="st-row-capacity"><img src="${sourceIcons.pots}" alt="">${value(p.pots)} Töpfe pro Tray</div></div>${toggle('technical','Technische Daten')}${toggle('variants','Varianten')}${toggle('fitting','Passende<br>Töpfe')}<div class="row-requests"><button data-request="sample" data-id="${p.index}">Muster anfordern</button><button data-request="offer" data-id="${p.index}">Angebot anfordern</button></div><button class="row-favorite" data-favorite="${p.index}" aria-label="${escapeHTML(p.name)} merken">${svg('heart')}</button></div><div class="row-detail" id="row-detail-${p.index}" ${expanded?'':'hidden'}>${expanded?`<button class="close-row-detail" data-expand="${expanded}" data-id="${p.index}" aria-label="Detailbereich schließen">×</button>`+renderDetail(p,expanded):''}</div></article>`}
function renderProducts(){const matching=filteredProducts();$('#result-status').textContent=`${matching.length} von ${products.length} Artikeln`;$('#results').innerHTML=matching.length?matching.map(renderRow).join(''):'<div class="empty-state"><h2>Keine passenden Artikel</h2><p>Bitte passen Sie die Filter an oder setzen Sie sie zurück.</p><button class="pink-button" data-reset>Filter zurücksetzen</button></div>';renderFilters();updateFavorites()}
function updateGallery(){const p=productById(state.current),front=productImage(p);$('#main-image').src=front;$('#main-image').alt=`${p.name} · ${selectedVariant(p).color}`;$('#front-thumbnail').src=front;$('#gallery-progress-bar').style.width='100%';$('#hero-info').innerHTML=`<h2>${escapeHTML(p.name)}</h2><p>${value(p.length)} × ${value(p.width)} × ${value(p.height)} cm</p><p>${value(p.pots)} Töpfe pro Tray<br>${value(p.ccTrays)} Trays · ${value(p.ccPots)} Töpfe pro CC-Lage</p><button class="bp-all-benefits" data-tab="benefits">Alle Vorteile entdecken</button>`}
function showGalleryModal(){const p=productById(state.current);openModal(p.name,`<img class="modal-image" src="${productImage(p)}" alt="${escapeHTML(p.name+' · '+selectedVariant(p).color)}">`)}
function showRequest(){toast('Bitte wählen Sie Artikel über Ihre Listen aus.')}
function activateTab(tab){state.tab=tab;['variants','benefits','downloads'].forEach(key=>$(`#${key}-panel`).hidden=key!==tab);$$('[data-tab]').forEach(b=>{b.setAttribute('aria-selected',b.dataset.tab===tab);b.tabIndex=b.dataset.tab===tab?0:-1})}
document.addEventListener('click',event=>{const b=event.target.closest('button,a');if(!b)return;
 if(b.hasAttribute('data-st-cc-info')){openModal('CC-Lage','<p>Eine CC-Lage ist eine einzelne Ablageebene eines CC-Containers. Die Tabelle gibt an, wie viele Trays beziehungsweise Pflanztöpfe auf einer Ebene Platz finden, soweit der Wert für den Artikel vorliegt.</p>');return;}
 if(b.hasAttribute('data-bp-value')){const key=b.dataset.bpFilter,v=fieldValues(key).find(v=>String(v)===b.dataset.bpValue);if(String(state.filters[key])===String(v))delete state.filters[key];else state.filters[key]=v;renderProducts();$(`[data-bp-filter="${key}"][data-bp-value="${CSS.escape(String(v))}"]`)?.focus({preventScroll:true});return}
 if(b.dataset.moreFilter){const key=b.dataset.moreFilter;state.moreFilters[key]=!state.moreFilters[key];renderFilters();$(`[data-more-filter="${key}"]`).focus({preventScroll:true});return}
 if(b.dataset.techTab){state.tech[b.dataset.id]=b.dataset.techTab;renderProducts();return}
 if(b.dataset.expand){const id=b.dataset.id;state.expanded[id]=state.expanded[id]===b.dataset.expand?null:b.dataset.expand;renderProducts();return}
 if(b.hasAttribute('data-reset')){state.filters={};renderProducts();return}
 if(b.id==='collapse-filter'){setCollapsed(!state.filterCollapsed);return}
 if(b.dataset.filterGroup){setCollapsed(false);const g=$(`#filter-${b.dataset.filterGroup}`);g.scrollIntoView({behavior:'smooth',block:'center'});g.querySelector('[data-bp-value]')?.focus({preventScroll:true});return}
 if(b.dataset.product!==undefined){state.current=Number(b.dataset.product);state.view=0;updateGallery();$('#top').scrollIntoView({behavior:'smooth'});return}
 if(b.dataset.variant!==undefined){state.variant[b.dataset.id]=Number(b.dataset.variant);renderProducts();updateGallery();return}
 if(b.dataset.floor!==undefined||b.dataset.zoom!==undefined){state.current=Number(b.dataset.floor??b.dataset.zoom);state.view=b.dataset.floor!==undefined?1:0;updateGallery();showGalleryModal();return}
 if(b.dataset.view!==undefined||b.dataset.modalView!==undefined){state.view=Number(b.dataset.view??b.dataset.modalView);updateGallery();if(b.dataset.modalView!==undefined||state.view===1)showGalleryModal();return}
 if(b.dataset.galleryStep!==undefined){state.view=productById(state.current).floor?1-state.view:0;updateGallery();if($('#modal').open)showGalleryModal();return}
 if(b.dataset.fitting!==undefined){const p=productById(b.dataset.id),x=p.fitting[Number(b.dataset.fitting)];openModal(x.name,`<img class="modal-image" src="${x.image}" alt="${x.name}"><p>Passende Aushebeplatte für ${p.name}.</p>`);return}
 if(b.dataset.tab){activateTab(b.dataset.tab);return}
 if(b.classList.contains('close-modal')||b.dataset.action==='close'){closeModal();return}
 if(b.dataset.action==='zoom'){showGalleryModal();return}
 if(b.dataset.action==='contact'){openModal('TEKU Beratung','<p><a href="tel:+4944429821626">+49 4442 982-1626</a></p><p><a href="mailto:teku@poeppelmann.com">teku@poeppelmann.com</a></p>');return}
 if(b.dataset.action==='menu'){openModal('TEKU · ST','<nav class="modal-links"><a href="#top" data-action="close">Trays ST</a><a href="../?version=v12">Rundtöpfe VCG</a><a href="../bp/?version=v6">Anzuchtpaletten BP</a><a href="https://www.poeppelmann.com/de/teku" target="_blank" rel="noopener">TEKU Website</a></nav>');return}
 if(b.dataset.action==='language'){openModal('Sprache','<p>Der Entwurf ist auf Deutsch verfügbar.</p>');return}
 if(b.dataset.action==='search'){openModal('ST-Artikelsuche','<label class="form-field">Artikel suchen<input type="search" id="bp-search" placeholder="z. B. ST 11"></label><div id="bp-search-results"></div>');$('#bp-search').focus();return}
 if(b.dataset.searchResult!==undefined){state.filters={};renderProducts();closeModal();$(`#article-${b.dataset.searchResult}`).scrollIntoView({behavior:'smooth'});return}
});
document.addEventListener('input',event=>{if(event.target.id==='bp-search')$('#bp-search-results').innerHTML=products.filter(p=>p.name.toLowerCase().includes(event.target.value.toLowerCase())).map(p=>`<button class="search-result" data-search-result="${p.index}">${p.name}</button>`).join('')||'<p>Keine passenden Artikel</p>'});
document.addEventListener('submit',event=>{if(event.target.id==='request-form'){event.preventDefault();if(event.target.reportValidity())openModal('Anfrage im Dummy abgeschlossen','<p>Der Ablauf wurde erfolgreich durchgespielt. Es wurde keine Anfrage versendet.</p><button class="pink-button" data-action="close">Zurück zur Produktseite</button>')}});
$('.tabs').addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const tabs=$$('[data-tab]'),i=tabs.indexOf(document.activeElement),n=event.key==='Home'?0:event.key==='End'?2:(i+(event.key==='ArrowRight'?1:2))%3;activateTab(tabs[n].dataset.tab);tabs[n].focus()});
$('#modal').addEventListener('keydown',e=>{if(!$('.bp-gallery-modal',$('#modal'))||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();$('[data-gallery-step="1"]',$('#modal')).click()});
renderFilters();renderProducts();updateGallery();
const deepLink=location.hash.match(/^#article-(\d+)$/);if(deepLink&&productById(deepLink[1]))requestAnimationFrame(()=>$(`#article-${deepLink[1]}`).scrollIntoView());
