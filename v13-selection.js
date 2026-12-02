'use strict';
// VCG V13: variant lists, persistent favorites, and live enquiry updates.
(() => {
  const lists = {offer:new Map(), sample:new Map(), favorites:new Map()};
  const storageKey='teku-vcg-v13-favorites';
  try {
    const stored=JSON.parse(localStorage.getItem(storageKey)||'[]');
    if(Array.isArray(stored))for(const key of stored){
      if(typeof key!=='string'||!/^\d+:\d+$/.test(key))continue;
      const [id,variantIndex]=key.split(':').map(Number),p=productById(id),variant=p?.variants[variantIndex];
      if(variant)lists.favorites.set(key,{key,id:p.index,name:p.name,color:variant.color,image:variant.image});
    }
  } catch { /* Storage may be disabled; the list remains usable this session. */ }
  function changed(type,action,entries=[]){
    try{localStorage.setItem(storageKey,JSON.stringify([...lists.favorites.keys()]));}catch{}
    document.dispatchEvent(new CustomEvent('teku:selection-change',{detail:{type,action,entries:entries.map(item=>({...item}))}}));
  }
  state.favorites=new Set([...lists.favorites.values()].map(item=>item.id));
  const labels = {offer:'Ihre Angebote', sample:'Ihre Muster', favorites:'Ihre Merkliste'};
  const icons = {
    offer:'<path d="M8 3h10v18H6V5h2M9 2h6v4H9zM9 10h6m-6 4h6m-6 3h4"/>',
    sample:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5"/>'
  };
  const listIcon = type => type==='favorites' ? svg('heart') : `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[type]}</svg>`;
  const snapshot = (id, variantIndex) => {
    const p = productById(id), variant = p && (variantIndex === undefined ? selectedVariant(p) : p.variants[Number(variantIndex)]);
    return variant ? {key:`${p.index}:${p.variants.indexOf(variant)}`,id:p.index,name:p.name,color:variant.color,image:variant.image} : null;
  };
  const added = (type,item) => !!item && lists[type].has(item.key);
  const actionButton = (type,item) => `<button class="selection-icon ${added(type,item)?'is-selected':''}" data-list-add="${type}" data-entry="${item.key}" aria-label="${escapeHTML(item.name+' · '+item.color)} ${type==='sample'?'zur Musterliste hinzufügen':'zur Angebotsliste hinzufügen'}" aria-pressed="${added(type,item)}" title="${type==='sample'?'Als Muster vormerken':'Für ein Angebot vormerken'}">${listIcon(type)}</button>`;
  function renderCard(type){
    const items=[...lists[type].values()];
    const empty=type==='offer'?'Es sind keine Angebote auf der Liste.':type==='sample'?'Es sind keine Muster auf der Liste.':'Es sind keine Artikel auf der Merkliste.';
    const rows=items.map(item=>`<li class="selection-item"><button class="selection-remove" data-list-remove="${type}" data-entry="${item.key}" aria-label="${escapeHTML(item.name+' · '+item.color)} aus ${type==='favorites'?'der Merkliste':type==='sample'?'der Musterliste':'der Angebotsliste'} entfernen" title="Entfernen">×</button><span class="selection-item-label"><strong>${item.name}</strong><small>${escapeHTML(item.color)}</small></span><div class="selection-item-actions">${type==='favorites'?actionButton('sample',item)+actionButton('offer',item):`<button class="selection-icon ${added('favorites',item)?'is-selected':''}" data-list-add="favorites" data-entry="${item.key}" aria-label="${escapeHTML(item.name+' · '+item.color)} auf der Merkliste speichern" aria-pressed="${added('favorites',item)}" title="Auf der Merkliste speichern">${svg('heart')}</button>`}</div></li>`).join('');
    const footer=items.length ? `<div class="selection-footer"><button class="selection-clear" data-list-clear="${type}">Alle entfernen</button>${type==='favorites'?'<button class="selection-save" data-open-list>Merkliste aufrufen</button>':`<button class="pink-button selection-continue" data-list-checkout="${type}">${type==='sample'?'Muster anfragen':'Angebot anfragen'}</button>`}</div>` : '';
    return `<section class="selection-card" aria-labelledby="selection-title-${type}"><header><h2 id="selection-title-${type}">${listIcon(type)}${labels[type]}</h2><span class="selection-count" aria-label="${items.length} Artikel">${items.length||''}</span></header>${items.length?`<ul class="selection-items">${rows}</ul>`:`<p class="selection-empty">${empty}</p>`}${footer}</section>`;
  }
  function renderLists(){
    const focused=document.activeElement;
    const focusData=focused?.closest('#selection-stack')?{...focused.dataset}:null;
    $('#selection-stack').innerHTML=['offer','sample','favorites'].map(renderCard).join('');
    // Restore focus after removing or adding an entry from a sticky card.
    if(focusData){const controls=$$('button',$('#selection-stack'));(controls.find(button=>Object.keys(focusData).every(key=>button.dataset[key]===focusData[key]))||controls[0])?.focus({preventScroll:true})}
    updateFavorites();
  }
  updateFavorites = function(){const n=lists.favorites.size;$('#favorites-count').textContent=n;$('#favorites-count').hidden=n===0};
  const baseRenderProducts=renderProducts;
  renderProducts=function(){
    baseRenderProducts();
    $$('.product-row').forEach(row=>{
      const id=Number(row.id.replace('article-','')),item=snapshot(id);
      const heart=$('[data-favorite]',row);
      if(heart){const saved=added('favorites',item);heart.classList.toggle('saved',saved);heart.setAttribute('aria-pressed',saved);heart.setAttribute('aria-label',`${saved?'Aus der Merkliste entfernen':'Auf der Merkliste speichern'}: ${item.name} · ${item.color}`)}
      $$('[data-request]',row).forEach(button=>{const active=added(button.dataset.request,item);button.classList.toggle('is-selected',active);button.setAttribute('aria-pressed',active);button.title=active?'Bereits auf der Liste':`${button.textContent.trim()} vormerken`});
    });
    renderLists();
  };
  function refresh(){
    state.favorites=new Set([...lists.favorites.values()].map(item=>item.id));
    renderProducts();
  }
  function addItems(type,items){
    const list=lists[type];
    if(!list)return 0;
    const previousSize=list.size;
    for(const item of items){
      if(item&&!list.has(item.key))list.set(item.key,{...item});
    }
    const count=list.size-previousSize;
    if(count){refresh();changed(type,'add',items.filter(Boolean));}
    return count;
  }
  function add(type,item){
    if(!item || !lists[type])return;
    if(!addItems(type,[item])){toast('Dieser Artikel ist bereits auf der Liste.');return}
    toast(`${item.name} ${type==='favorites'?'auf der Merkliste gespeichert':type==='sample'?'zur Musterliste hinzugefügt':'zur Angebotsliste hinzugefügt'}.`);
  }
  window.TEKUSelectionLists={
    addVariants:(type,variants)=>addItems(type,variants.map(({id,variantIndex})=>snapshot(id,variantIndex))),
    hasVariant:(type,{id,variantIndex})=>added(type,snapshot(id,variantIndex)),
    entries:type=>[...lists[type].values()].map(item=>({...item})),
    complete:items=>{
      for(const item of items)for(const type of item.kinds||[])lists[type]?.delete(item.key);
      refresh();changed(null,'complete');
    }
  };
  function findEntry(key){return Object.values(lists).map(list=>list.get(key)).find(Boolean)}
  function showSelection(type){
    if($('#modal').open)closeModal();
    activateTab('variants');
    const card=$(`#selection-title-${type}`).closest('.selection-card');
    card.scrollIntoView({behavior:'smooth',block:'center'});
    card.tabIndex=-1;card.focus({preventScroll:true});
  }
  function checkout(type){
    const entries=[...lists[type].values()];if(!entries.length)return;
    // Keep the existing request form and its validation; summarize the saved variants.
    const request=showRequest(type,entries.map(item=>item.id),entries);
    if(request?.dataset?.inlineRequest==='true')return;
    $('#modal .request-summary').innerHTML=entries.map(item=>`<strong>${item.name}</strong> · ${escapeHTML(item.color)}`).join('<br>');
    const colorField=$('#request-form select[name="color"]').closest('label');
    colorField.innerHTML=`Ausgewählte Varianten<span class="selection-form-colors">${escapeHTML([...new Set(entries.map(item=>item.color))].join(', '))}</span>`;
  }
  document.addEventListener('click',event=>{
    const b=event.target.closest('button,a');if(!b)return;
    const handled=()=>{event.preventDefault();event.stopImmediatePropagation()};
    if(b.dataset.listAdd){handled();add(b.dataset.listAdd,findEntry(b.dataset.entry));return}
    if(b.dataset.listRemove){handled();const item=lists[b.dataset.listRemove].get(b.dataset.entry);lists[b.dataset.listRemove].delete(b.dataset.entry);refresh();changed(b.dataset.listRemove,'remove',item?[item]:[]);return}
    if(b.dataset.listClear){handled();const entries=[...lists[b.dataset.listClear].values()];lists[b.dataset.listClear].clear();refresh();changed(b.dataset.listClear,'remove',entries);return}
    if(b.dataset.listCheckout){handled();checkout(b.dataset.listCheckout);return}
    if(b.hasAttribute('data-open-list')){handled();window.TEKUFavorites.open(b);return}
    if(b.dataset.favorite!==undefined){handled();const item=snapshot(b.dataset.favorite,b.dataset.variantIndex);if(added('favorites',item)){lists.favorites.delete(item.key);refresh();changed('favorites','remove',[item]);toast('Artikel aus der Merkliste entfernt.')}else add('favorites',item);return}
    if(b.dataset.request){handled();add(b.dataset.request,snapshot(b.dataset.id));if($('#modal').open)closeModal();return}
    if(b.dataset.action==='favorites'){handled();window.TEKUFavorites.open(b);return}
  },true);
  document.addEventListener('submit',event=>{
    if(event.target.id!=='batch-form')return;
    event.preventDefault();event.stopImmediatePropagation();
    const form=event.target,ids=$$('input[name="article"]:checked',form).map(input=>Number(input.value));
    if(!ids.length){toast('Bitte wählen Sie mindestens einen Artikel.');return}
    ids.forEach(id=>{const item=snapshot(id);if(item)lists[form.dataset.type].set(item.key,item)});
    refresh();changed(form.dataset.type,'add',[...lists[form.dataset.type].values()]);closeModal();showSelection(form.dataset.type);
  },true);
  renderProducts();
})();
