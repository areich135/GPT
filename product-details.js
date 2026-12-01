'use strict';
// Current pages: a shared image dialog and one technical composition per product.
(() => {
  const rectangular=document.body.classList.contains('bp-v2');
  const accessory=!!window.ACCESSORY_CONFIG;
  const st=document.body.classList.contains('st-page');
  const series=document.body.dataset.seriesMarketing;
  const marketing=window.TEKUSeriesMarketing?.[series];
  const rounds=series==='VCG';
  const modal=document.querySelector('#modal');
  const arrow=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n<0?'m15 5-7 7 7 7':'m9 5 7 7-7 7'}"/></svg>`;
  const rimText='Der ausgeprägte Kronenrand unterstützt die sichere Handhabung und die Verarbeitung mit automatischen Absetz- und Rücksystemen.';
  const floorText='Multilochprofilboden IV. Die Öffnungen und das Bodenprofil unterstützen die Be- und Entwässerung des Topfes.';
  const roundDetails=[{src:'assets/vcg-slide2.png',label:'Bodenkonstruktion',note:floorText},{src:'assets/vcg-slide3.png',label:'Randansicht',note:rimText}];
  function media(p){
    const first={src:productImage(p),label:'Produktansicht',note:selectedVariant(p).color};
    if(accessory)return [first,...(p.media||[])];
    if(!rectangular)return [first,...roundDetails];
    const extras=[];
    if(p.floor)extras.push({src:p.floor,label:'Bodenansicht',note:'Bodenkonstruktion · '+p.name});
    if(st)extras.push({src:'assets/21298-teku-mehrwert-stabilitaet-boden-lgcup-st-dst.webp',label:'Bodenansicht',note:'Bodendetail der Serie ST · Serienillustration'});
    if(st&&/^ST (2840|3156)(?:[\s/\-]|$)/.test(p.name))extras.push({src:'assets/21311-teku-mehrwert-verkaufsfoerderung-etiketten-pt.webp',label:'Etikettenschlitz',note:'Etikettenschlitz · Serienillustration'});
    return [first,...extras,...(p.detailImages||[])];
  }
  if(accessory&&!marketing){
    const baseGallery=updateGallery;
    updateGallery=function(){
      const requestedView=state.view;baseGallery();const p=productById(state.current),items=media(p);state.view=Math.max(0,Math.min(items.length-1,requestedView));const item=items[state.view];
      document.querySelector('#main-image').src=item.src;document.querySelector('#main-image').alt=p.name+' · '+item.label;
      document.querySelector('.thumbnails').innerHTML=items.map((x,i)=>`<button class="thumbnail ${i===state.view?'active':''}" data-accessory-view="${i}" aria-pressed="${i===state.view}" aria-label="${escapeHTML(x.label)}"><img ${i===0?'id="front-thumbnail"':''} src="${escapeHTML(x.src)}" alt=""></button>`).join('');
      const bar=document.querySelector('#gallery-progress-bar');bar.style.width=`${100/items.length}%`;bar.style.transform=`translateX(${state.view*100}%)`;
      document.querySelector('.gallery-view-caption').textContent=state.view?(item.note||item.label):'';
    };
    document.addEventListener('click',event=>{
      const b=event.target.closest('[data-accessory-view],[data-review-gallery]');if(!b)return;
      event.preventDefault();event.stopImmediatePropagation();
      const count=media(productById(state.current)).length;state.view=b.hasAttribute('data-accessory-view')?Number(b.dataset.accessoryView):(state.view+Number(b.dataset.reviewGallery)+count)%count;updateGallery();
    },true);
    document.addEventListener('keydown',event=>{
      if(!event.target.closest('.gallery-card')||!['ArrowLeft','ArrowRight'].includes(event.key))return;event.preventDefault();event.stopImmediatePropagation();const count=media(productById(state.current)).length;state.view=(state.view+(event.key==='ArrowRight'?1:count-1))%count;updateGallery();
    },true);
    updateGallery();
  }
  let dialogGallery=null;
  let heroView=0;
  let heroItems;

  function openImageGallery(name, items, view, followsHero=false) {
    dialogGallery={name,items,view:Math.max(0,Math.min(items.length-1,view)),followsHero};
    renderImageDialog();
  }

  function renderImageDialog() {
    const {name,items,view}=dialogGallery;
    const item=items[view];
    const title=name+' · '+item.label;
    const arrows=items.length>1;
    openModal(title,`<div class="unified-gallery"><button class="unified-gallery-arrow" data-detail-step="-1" aria-label="Vorherige Ansicht" ${arrows?'':'disabled'}>${arrow(-1)}</button><img class="modal-image" src="${escapeHTML(item.src)}" alt="${escapeHTML(title)}"><button class="unified-gallery-arrow" data-detail-step="1" aria-label="Nächste Ansicht" ${arrows?'':'disabled'}>${arrow(1)}</button></div><div class="gallery-modal-tabs" role="group" aria-label="Produktansichten">${items.map((entry,i)=>`<button data-detail-view="${i}" aria-pressed="${view===i}" class="${view===i?'active':''}">${escapeHTML(entry.label)}</button>`).join('')}</div><p class="gallery-note detail-description">${escapeHTML(item.note||'')}</p>`);
    modal.classList.add('product-image-dialog');
  }

  if(marketing){
    const hero=document.querySelector('.gallery-card');
    const info=document.querySelector('#hero-info');
    const product=productById(state.current);
    const heroName=series==='MHB'?'TEKU Hänger':series;
    heroItems=rounds
      ? [{src:'assets/vcg-serienansicht.webp',label:'Produktansicht',note:'Circular ton/grau'},...roundDetails]
      : media(product);
    if(st)heroItems=[{src:'assets/572790-st-3156-24-9-circular-grau-pr.webp',label:'Produktansicht'}];
    info.classList.add('series-marketing');
    info.innerHTML=`<h2>${escapeHTML(marketing.title)}</h2><p>${escapeHTML(marketing.text)}</p><ul>${marketing.benefits.map(benefit=>`<li>${escapeHTML(benefit)}</li>`).join('')}</ul>`;
    if(document.querySelector('.benefit-card')){
      const benefitsLink=document.createElement('button');
      benefitsLink.type='button';
      benefitsLink.className='discover-benefits';
      benefitsLink.textContent='Alle Vorteile entdecken';
      benefitsLink.addEventListener('click',()=>{
        document.querySelector('#tab-benefits').click();
        document.querySelector('#tab-benefits').focus();
        document.querySelector('#tab-benefits').scrollIntoView({block:'start'});
      });
      info.append(benefitsLink);
    }
    if(typeof showHeroInfo==='function')showHeroInfo=()=>{};

    const mainImage=hero.querySelector('#main-image');
    const caption=hero.querySelector('.gallery-view-caption');
    const progress=hero.querySelector('#gallery-progress-bar');
    const rail=hero.querySelector('.thumbnails');
    rail.innerHTML=heroItems.map((item,index)=>`<button type="button" class="thumbnail" data-fixed-view="${index}" aria-label="${escapeHTML(item.label)}" aria-pressed="false"><img ${index===0?'id="front-thumbnail"':''} src="${escapeHTML(item.src)}" alt=""></button>`).join('');
    rail.hidden=false;
    progress.parentElement.hidden=heroItems.length<2;
    hero.querySelectorAll('.gallery-arrow').forEach(button=>button.hidden=heroItems.length<2);
    progress.style.width=`${100/heroItems.length}%`;

    let renderedView=-1;
    updateGallery=function(){
      if(renderedView===heroView)return;
      renderedView=heroView;
      const item=heroItems[heroView];
      hero.dataset.view=heroView===0?'product':'detail';
      mainImage.src=item.src;
      mainImage.alt=heroName+' · '+item.label;
      mainImage.hidden=false;
      const unavailable=hero.querySelector('#image-unavailable');
      if(unavailable)unavailable.hidden=true;
      progress.style.width=`${100*(heroView+1)/heroItems.length}%`;
      rail.querySelectorAll('button').forEach((button,index)=>{
        button.classList.toggle('active',index===heroView);
        button.setAttribute('aria-pressed',String(index===heroView));
      });
      if(caption)caption.textContent=heroView?item.label:'';
    };

    function moveHero(step,view){
      heroView=view??(heroView+step+heroItems.length)%heroItems.length;
      updateGallery();
    }
    hero.addEventListener('click',event=>{
      const button=event.target.closest('[data-fixed-view],[data-gallery-step],[data-review-gallery],[data-action="zoom"],.main-image-button');
      if(!button)return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if(button.hasAttribute('data-fixed-view')){
        moveHero(0,Number(button.dataset.fixedView));
      }else if(button.hasAttribute('data-gallery-step')||button.hasAttribute('data-review-gallery')){
        moveHero(Number(button.dataset.galleryStep??button.dataset.reviewGallery));
      }else openImageGallery(heroName,heroItems,heroView);
    },true);
    hero.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
      event.preventDefault();
      event.stopImmediatePropagation();
      moveHero(event.key==='ArrowRight'?1:-1);
    },true);
    updateGallery();
  }

  showGalleryModal=function(){
    if(marketing){
      openImageGallery(series==='MHB'?'TEKU Hänger':series,heroItems,heroView);
      return;
    }
    const p=productById(state.current);
    openImageGallery(p.name,media(p),state.view,true);
  };
  modal.addEventListener('close',()=>{
    modal.classList.remove('product-image-dialog');
    dialogGallery=null;
  });

  function move(step,view){
    if(!dialogGallery)return;
    const count=dialogGallery.items.length;
    dialogGallery.view=view??(dialogGallery.view+step+count)%count;
    if(dialogGallery.followsHero){
      state.view=dialogGallery.view;
      updateGallery();
    }
    renderImageDialog();
    modal.querySelector(view===undefined?`[data-detail-step="${step}"]`:`[data-detail-view="${view}"]`)?.focus();
  }

  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-technical-view],[data-detail-step],[data-detail-view]');
    if(!button)return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if(button.hasAttribute('data-technical-view')){
      const p=productById(button.dataset.id), view=Number(button.dataset.technicalView);
      if(marketing)openImageGallery(p.name,media(p),view);
      else{
        state.current=p.index;
        state.view=view;
        updateGallery();
        showGalleryModal();
      }
      return;
    }
    move(Number(button.dataset.detailStep),button.hasAttribute('data-detail-view')?Number(button.dataset.detailView):undefined);
  },true);

  modal.addEventListener('keydown',event=>{
    if(!modal.querySelector('.unified-gallery')||!['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();
    event.stopImmediatePropagation();
    move(event.key==='ArrowRight'?1:-1);
  },true);

  const previousDetail=renderDetail;
  renderDetail=function(p,type){
    const html=previousDetail(p,type);if(type!=='technical')return html;
    const template=document.createElement('template');template.innerHTML=html;
    const fig=template.content.querySelector('.technical-figure');if(!fig)return html;
    fig.querySelector('.product-detail-images')?.remove();
    if(rounds){
      const image=productImage(p).split('/').pop().replace(/\.[^.]+$/,'.webp');
      fig.innerHTML=`<button class="technical-composite" data-technical-view="0" data-id="${p.index}" aria-label="${escapeHTML(p.name)} · Produktansicht vergrößern"><img src="assets/technical-composites/${escapeHTML(image)}" alt="${escapeHTML(p.name)} mit Multilochprofilboden IV (1)" loading="lazy"></button><figcaption><button data-technical-view="1" data-id="${p.index}"><b class="detail-number feature-highlight" aria-hidden="true">1</b> Multilochprofilboden IV</button></figcaption>`;
    }else if(!rectangular){
      // One raster image contains the original product and both circular details.
      // Numbered captions remain separate, accessible links into the dialog.
      fig.innerHTML=`<button class="technical-composite" data-technical-view="0" data-id="${p.index}" aria-label="${escapeHTML(p.name)} · Produktansicht vergrößern"><img src="assets/technical-composites/${escapeHTML(productImage(p).split('/').pop())}" alt="${escapeHTML(p.name)} mit Kronenrand (1) und Multilochprofilboden IV (2)"></button><figcaption><button data-technical-view="2" data-id="${p.index}"><b class="detail-number">1</b> Kronenrand</button><button data-technical-view="1" data-id="${p.index}"><b class="detail-number ${p.name==='VCG 11'?'feature-highlight':''}" ${p.name==='VCG 11'?'title="Neuheiten-Markierung als Designbeispiel · TEKU-Freigabe offen"':''}>2</b> Multilochprofilboden IV</button><small>Produktansicht: ${escapeHTML(selectedVariant(p).color)}<br>Detailabbildungen in Circular ton/grau</small></figcaption>`;
    }else{
      const items=media(p),floor=items.findIndex(x=>/boden/i.test(x.label));
      fig.classList.add('technical-circle-figure');
      fig.innerHTML=`<div class="technical-circle-stage"><button data-technical-view="0" data-id="${p.index}" aria-label="Produktansicht von ${escapeHTML(p.name)} vergrößern"><img src="${escapeHTML(productImage(p))}" alt="${escapeHTML(p.name)}" loading="lazy"></button>${floor<0?'':`<button class="floor-zoom" data-technical-view="${floor}" data-id="${p.index}" aria-label="Bodenansicht von ${escapeHTML(p.name)} vergrößern"><img src="${escapeHTML(items[floor].src)}" alt="${escapeHTML(items[floor].note||items[floor].label)}" loading="lazy"></button>`}</div><figcaption>${floor<0?'Produktansicht':`<button data-technical-view="${floor}" data-id="${p.index}">Bodenkonstruktion</button>${st?'<small>Serienillustration · ST</small>':''}`}</figcaption>`;
    }
    return template.innerHTML;
  };
  renderFilters();renderProducts();
})();
