'use strict';
(() => {
 const techTabs={};const oldDetail=renderDetail;
 function tech(p){
  const tab=techTabs[p.index]||'measures';
  const unit=(kind,label)=>`<span data-technical-unit="${kind}">${label}</span>`;
  const measures=[
    ['rundtopf-breite-pikto.svg','Pflanztopfbreite',p.diameter,'length','cm'],
    ['rundtopf-hoehe-pikto.svg','Pflanztopfhöhe',p.height,'length','cm'],
    ['rundtopf-vol-pikto.svg','Pflanztopfvolumen',p.volume,'volume','l']
  ];
  let body;
  if(tab==='packaging'){
    const labels=['Töpfe pro Karton','Kartons pro Palette','Töpfe unterverpackt auf Palette','Töpfe lose auf Palette'];
    body=TEKUTechnical.table(labels.map((label,i)=>[label,p.packaging[i]||null]));
  }else if(tab==='calculator'){
    body=TEKUTechnical.calculator(p,false);
  }else{
    const icons=measures.map(([file,label,,kind,suffix])=>`<div><img src="assets/${file}" alt=""><span>${label} in ${unit(kind,suffix)}</span></div>`).join('');
    body=`<div class="vcg-measure-icons" aria-hidden="true">${icons}</div>`
      + TEKUTechnical.table(measures.map(([,label,value,kind,suffix])=>[`${label} in ${unit(kind,suffix)}`,format(value)]));
  }
  return `<div class="technical-panel"><figure class="technical-figure rounds-detail-figure"></figure><div class="technical-content">${TEKUTechnical.tabs(p.index,tab)}<div role="tabpanel" id="tech-panel-${p.index}" aria-labelledby="tech-${p.index}-${tab}">${body}</div></div></div>`;
 }

 renderDetail=function(p,type){return type==='technical'?tech(p):oldDetail(p,type)};
 renderRow=function(p){const expanded=state.expanded[p.index];const toggle=(type,title)=>`<button class="row-section-toggle" data-expand="${type}" data-id="${p.index}" aria-controls="row-detail-${p.index}" aria-expanded="${expanded===type}"><strong>${title}</strong><span>${expanded===type?'ausblenden':'einblenden'} ${svg('arrow')}</span></button>`;return `<article class="product-row refreshed-row" id="article-${p.index}"><div class="row-main"><button class="product-photo" data-product="${p.index}" aria-label="${p.name} anzeigen"><img src="${productImage(p)}" alt="${p.name} · ${escapeHTML(selectedVariant(p).color)}" loading="lazy"></button><div class="row-product-summary"><button class="product-title-button" data-product="${p.index}">${p.name}</button><div class="row-specs">${[['rundtopf-breite-pikto.svg',p.diameter,'Durchmesser','cm'],['rundtopf-hoehe-pikto.svg',p.height,'Höhe','cm'],['rundtopf-vol-pikto.svg',p.volume,'Volumen','l']].map(([icon,v,label,unit])=>`<div class="metric" title="${label}" aria-label="${label}: ${format(v)} ${unit}"><img src="assets/${icon}" alt="">${format(v)}${unit==='l'?' l':''}</div>`).join('')}</div></div>${toggle('technical','Technische Daten')}${toggle('variants','Varianten')}${toggle('trays','Passende<br>Trays')}<div class="row-requests"><button data-request="sample" data-id="${p.index}">Muster anfordern</button><button data-request="offer" data-id="${p.index}">Angebot anfordern</button></div><button class="row-favorite" data-favorite="${p.index}" aria-label="${p.name} merken">${svg('heart')}</button></div>${/ D$/.test(p.name)?'<p class="row-note">D: Niedrige Ausführung</p>':/ K$/.test(p.name)?'<p class="row-note">K: Etikettierungsprägung</p>':''}<div class="row-detail" id="row-detail-${p.index}" ${expanded?'':'hidden'}>${expanded?`<button class="close-row-detail" data-expand="${expanded}" data-id="${p.index}" aria-label="Detailbereich schließen">×</button>`+renderDetail(p,expanded):''}</div></article>`};
 function dots(){const active={color:!!state.color,category:state.categories.size>0,process:state.process.size>0,diameter:state.diameters.size>0,volume:state.volumes.size>0,angle:state.angles.size>0};$$('[data-filter-group]').forEach(b=>{const on=active[b.dataset.filterGroup];b.classList.toggle('filter-active',on);b.setAttribute('aria-label',`${filterGroups.find(g=>g[0]===b.dataset.filterGroup)[1]}: Filter aufklappen${on?' – Filter aktiv':''}`)})}
 const render=renderProducts;renderProducts=function(){render();dots()};
 document.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;if(b.dataset.techTab){event.preventDefault();event.stopImmediatePropagation();techTabs[b.dataset.id]=b.dataset.techTab;renderProducts();return}if(b.hasAttribute('data-floor-zoom')||b.hasAttribute('data-rim-zoom')){event.preventDefault();event.stopImmediatePropagation();state.current=Number(b.dataset.floorZoom??b.dataset.rimZoom);state.view=b.hasAttribute('data-rim-zoom')?2:1;updateGallery();showGalleryModal()}},true);
 const cards=$('#selection-stack');new MutationObserver(()=>{if(!$('.selection-contact',cards))cards.insertAdjacentHTML('beforeend','<section class="selection-card selection-contact"><h2>Fragen zur Anfrage?</h2><a href="tel:+4944429821626">+49 4442 982-1626</a></section>')}).observe(cards,{childList:true});
 const first=filteredProducts()[0];if(!fromRoundPotCategory&&first)state.expanded[first.index]='technical';
 setFilterCollapsed(true);renderProducts();
})();
