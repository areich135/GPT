'use strict';
(() => {
  const api=window.TEKUSelectionLists;
  const column=document.querySelector('.results-column');
  const request=document.querySelector('#inline-request');
  const host=document.createElement('section');
  host.id='inline-favorites';host.className='inline-request inline-favorites';host.hidden=true;
  host.setAttribute('aria-labelledby','inline-favorites-title');column.prepend(host);
  let opener;
  function close(){host.hidden=true;(opener?.isConnected?opener:document.querySelector('#selection-stack [data-open-list], [data-action="favorites"]'))?.focus({preventScroll:true});}
  function render(){
    const active=document.activeElement;
    const focus=host.contains(active)?{...active.dataset}:null;
    const entries=api.entries('favorites');
    const action=(type,item)=>{
      const selected=api.entries(type).some(entry=>entry.key===item.key);
      return `<button type="button" class="pink-button ${selected?'is-selected':''}" data-list-add="${type}" data-entry="${escapeHTML(item.key)}" aria-pressed="${selected}">${selected?(type==='sample'?'Als Muster vorgemerkt':'Für Angebot vorgemerkt'):(type==='sample'?'Muster anfordern':'Angebot anfordern')}</button>`;
    };
    host.innerHTML=`<button type="button" class="inline-request-close" data-favorites-close aria-label="Merkliste schließen">×</button><h2 id="inline-favorites-title" tabindex="-1">Ihre Merkliste (${entries.length})</h2><p>Wählen Sie für jeden Artikel, ob Sie ein Muster oder ein Angebot anfragen möchten.</p>${entries.length?`<ul class="favorites-overview">${entries.map(item=>`<li><img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name+' · '+item.color)}"><div class="favorites-description"><strong>${escapeHTML(item.name)}</strong><span>${escapeHTML(item.color)}</span><button type="button" class="favorites-remove" data-list-remove="favorites" data-entry="${escapeHTML(item.key)}">Aus Merkliste entfernen</button></div><div class="favorites-actions">${action('sample',item)}${action('offer',item)}</div></li>`).join('')}</ul>`:'<p>Ihre Merkliste ist leer. Über das Herz am Artikel können Sie Produkte hinzufügen.</p>'}<footer class="favorites-footer"><button type="button" class="outline-button" data-favorites-close>Abbrechen</button>${api.entries('sample').length?'<button type="button" class="pink-button" data-list-checkout="sample">Musteranfrage öffnen</button>':''}${api.entries('offer').length?'<button type="button" class="pink-button" data-list-checkout="offer">Angebotsanfrage öffnen</button>':''}</footer>`;
    if(focus){[...host.querySelectorAll('button')].find(button=>Object.keys(focus).every(key=>button.dataset[key]===focus[key]))?.focus({preventScroll:true});}
  }
  window.TEKUFavorites={open(button){
    opener=button;
    window.TEKUInlineRequest.close();
    if(document.querySelector('#modal').open)closeModal();
    activateTab('variants');column.prepend(host);render();host.hidden=false;
    host.scrollIntoView({block:'start',behavior:'instant'});host.querySelector('h2').focus({preventScroll:true});
  }};
  host.addEventListener('click',event=>{if(event.target.closest('[data-favorites-close]'))close();});
  document.addEventListener('teku:selection-change',()=>{if(!host.hidden)render();});
  document.addEventListener('teku:request-open',()=>{host.hidden=true;column.prepend(request);});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!host.hidden&&!document.querySelector('#modal').open){event.preventDefault();close();}});
  // The full filter scrolls with the page; no inner scroller or clipped groups.
  // Tall filters reach their bottom before they stick within the SKU boundary.
  const filter=document.querySelector('.filters');
  const filterHost=filter.closest('.filter-sticky-host');
  let filterFrame;
  function measureFilter(){
    filterFrame=null;
    if(!filter.getClientRects().length)return;
    const gap=innerWidth<=700?12:20;
    const height=filter.offsetHeight;
    filterHost.style.setProperty('--filter-content-height',height+'px');
    filterHost.style.setProperty('--filter-sticky-top',Math.min(gap,innerHeight-height-gap)+'px');
  }
  function scheduleFilter(){if(!filterFrame)filterFrame=requestAnimationFrame(measureFilter);}
  const filterObserver=new ResizeObserver(scheduleFilter);
  filterObserver.observe(filter);
  addEventListener('resize',scheduleFilter,{passive:true});
  scheduleFilter();
})();
