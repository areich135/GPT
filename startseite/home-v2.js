'use strict';
(() => {
  const tabs = [...document.querySelectorAll('.discovery-tabs [role="tab"]')];
  const input = document.querySelector('#series-combobox');
  const toggle = document.querySelector('#series-toggle');
  const listbox = document.querySelector('#series-options');
  const form = input.closest('form');
  const submit = form.querySelector('[type="submit"]');
  const menuButton = document.querySelector('#home-menu-button');
  const menu = document.querySelector('#header-menu');
  const categoryUrl = new URL('../kategorie-rundtoepfe/?version=v2', location.href);
  const items = [];
  let visible = [], active = -1, selected = null;
  const normalize = value => value.toLocaleLowerCase('de-DE').normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]/g, '');
  const roundPot = series => {
    const url = new URL(categoryUrl);
    url.searchParams.set('serie', series.code);
    return {label: series.code + ' – ' + series.label, image: new URL(series.image, categoryUrl).href, url: url.href};
  };
  const entry = (label, image, url) => ({label, image, url});
  const groups = [
    {label:'Rundtöpfe', items:ROUND_POT_SERIES.map(roundPot)},
    {label:'Vierkanttöpfe', items:[entry('Vierkanttöpfe – Kategorie', 'assets/vierkanttoepfe.webp', 'https://www.poeppelmann.com/de/teku/Produkte/Vierkanttoepfe.html')]},
    {label:'Trays', items:[entry('ST – Transport- und Kulturtrays', 'assets/trays.webp', '../st/?version=v1')]},
    {label:'Anzuchtpaletten', items:[entry('BP – Anzuchtpaletten', 'assets/anzuchtpaletten.webp', '../bp/?version=v6')]},
    {label:'Ampeln, Schalen & Dekorgefäße', items:[
      entry('MAK – Ampeln – Spritzguss', '../accessories/assets/456506-mak-ton-pr.webp', 'https://www.poeppelmann.com/de/teku/produkte/mak-ampeln'),
      entry('MAO – Ampeln – Spritzguss', '../accessories/assets/672757-mao-25-ton-pr.webp', '../mao/?version=v2'),
      entry('Ampeln, Schalen & Dekorgefäße – Kategorie', 'assets/ampeln.webp', 'https://www.poeppelmann.com/de/teku/Produkte/Ampeln-Schalen-Dekorgefaesse.html')
    ]},
    {label:'Zubehör', items:[
      entry('MUK – Untersetzer', 'assets/zubehoer.webp', '../muk/?version=v1'),
      entry('MHB / MHI / A – Hänger', 'assets/zubehoer.webp', '../mhb/?version=v1'),
      entry('SH – Stockhalter', 'assets/zubehoer.webp', '../sh/?version=v1'),
      entry('STG – Stützgitter', 'assets/zubehoer.webp', '../stg/?version=v1'),
      entry('Zubehör – Kategorie', 'assets/zubehoer.webp', 'https://www.poeppelmann.com/de/teku/Produkte/Zubehoer.html')
    ]}
  ];
  for (const [index, group] of groups.entries()) {
    const section = document.createElement('div');
    section.setAttribute('role','group');
    section.setAttribute('aria-labelledby','series-group-'+index);
    const title = document.createElement('p');
    title.id='series-group-'+index; title.className='series-group-label';title.textContent=group.label;
    section.append(title);
    for (const item of group.items) {
      const option=document.createElement('div');
      option.id='series-option-'+items.length;option.className='series-option';
      option.setAttribute('role','option');option.setAttribute('aria-selected','false');
      option.dataset.index=items.length;
      const image=document.createElement('img');image.src=item.image;image.alt='';
      option.append(image,item.label);section.append(option);
      items.push({...item,option,section,search:normalize(group.label+' '+item.label)});
    }
    listbox.append(section);
  }
  const empty=document.createElement('p');empty.className='series-empty';empty.textContent='Keine passende Kategorie oder Serie gefunden.';empty.hidden=true;empty.setAttribute('role','status');listbox.append(empty);
  const status=document.createElement('span');status.className='sr-only';status.setAttribute('role','status');input.parentElement.after(status);
  function activate(index) {
    items.forEach(item=>item.option.removeAttribute('data-active'));
    active=visible.length ? Math.max(0,Math.min(index,visible.length-1)) : -1;
    if(active<0){input.removeAttribute('aria-activedescendant');return;}
    const option=visible[active].option;option.dataset.active='';input.setAttribute('aria-activedescendant',option.id);
    const top=option.offsetTop;
    if(top<listbox.scrollTop)listbox.scrollTop=top;
    else if(top+option.offsetHeight>listbox.scrollTop+listbox.clientHeight)listbox.scrollTop=top+option.offsetHeight-listbox.clientHeight;
  }
  function filter(query='') {
    const value=normalize(query);
    visible=items.filter(item=>{item.option.hidden=!item.search.includes(value);return !item.option.hidden;});
    for(const section of listbox.querySelectorAll('[role="group"]'))section.hidden=!visible.some(item=>item.section===section);
    empty.hidden=visible.length>0;status.textContent=visible.length+' passende Einträge';
    listbox.scrollTop=0;activate(0);
  }
  function showOptions(open) {
    listbox.hidden=!open;input.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-expanded',String(open));
    if(!open)input.removeAttribute('aria-activedescendant');
    else activate(Math.max(0,visible.indexOf(selected)));
  }
  function choose(item) {
    if(!item)return;
    selected=item;items.forEach(value=>value.option.setAttribute('aria-selected',String(value===item)));
    input.value=item.label;submit.disabled=false;showOptions(false);input.focus();
  }
  function open() {filter(selected&&input.value===selected.label?'':input.value);showOptions(true);}
  function showMenu(open) {menu.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));}
  function showTab(tab) {
    showOptions(false);
    for(const button of tabs){const current=button===tab;button.setAttribute('aria-selected',String(current));button.tabIndex=current?0:-1;document.getElementById(button.getAttribute('aria-controls')).hidden=!current;}
  }
  for(const tab of tabs){
    tab.addEventListener('click',()=>showTab(tab));
    tab.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();const next=event.key==='Home'?tabs[0]:event.key==='End'?tabs[1]:tabs.find(item=>item!==tab);showTab(next);next.focus();
    });
  }
  input.addEventListener('click',open);
  input.addEventListener('input',()=>{selected=null;submit.disabled=true;items.forEach(item=>item.option.setAttribute('aria-selected','false'));filter(input.value);showOptions(true);});
  toggle.addEventListener('click',()=>{if(listbox.hidden)open();else showOptions(false);input.focus();});
  input.addEventListener('keydown',event=>{
    if(event.key==='Tab'){showOptions(false);return;}
    if(event.key==='Escape'){event.preventDefault();showOptions(false);return;}
    if(event.key==='Enter'&&!listbox.hidden){event.preventDefault();choose(visible[active]);return;}
    if(!['ArrowDown','ArrowUp'].includes(event.key))return;
    event.preventDefault();if(listbox.hidden){open();return;}activate(active+(event.key==='ArrowDown'?1:-1));
  });
  listbox.addEventListener('mousedown',event=>event.preventDefault());
  listbox.addEventListener('click',event=>{const option=event.target.closest('[role="option"]');if(option)choose(items[Number(option.dataset.index)]);});
  form.addEventListener('submit',event=>{event.preventDefault();if(selected)location.assign(selected.url);});
  document.querySelector('#open-series-search').addEventListener('click',()=>{showMenu(false);showTab(tabs[1]);input.focus();open();});
  for(const link of document.querySelectorAll('.home-category-link')){const a=document.createElement('a');a.href=link.href;a.textContent=link.querySelector('span').textContent;menu.append(a);}
  menuButton.addEventListener('click',()=>showMenu(menu.hidden));
  document.addEventListener('click',event=>{
    if(!menu.contains(event.target)&&!menuButton.contains(event.target))showMenu(false);
    if(!input.closest('.series-picker').contains(event.target)&&!event.target.closest('#open-series-search'))showOptions(false);
  });
  menu.parentElement.addEventListener('keydown',event=>{if(event.key==='Escape'&&!menu.hidden){showMenu(false);menuButton.focus();}});
  filter();
})();
