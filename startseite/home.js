'use strict';

(() => {
  const tabs = [...document.querySelectorAll('.discovery-tabs [role="tab"]')];
  const combobox = document.querySelector('#series-combobox');
  const listbox = document.querySelector('#series-options');
  const form = combobox.closest('form');
  const submit = form.querySelector('button[type="submit"]');
  const display = document.querySelector('#series-value');
  const menuButton = document.querySelector('#home-menu-button');
  const menu = document.querySelector('#header-menu');
  const categoryUrl = new URL('../kategorie-rundtoepfe/?version=v1', location.href);
  const items = [];
  let active = -1;
  let selected = -1;

  function roundPot(code) {
    const series = ROUND_POT_SERIES.find(item => item.code === code);
    const url = new URL(categoryUrl);
    url.searchParams.set('serie', series.code);
    return {
      label: series.code + ' – ' + series.label,
      image: new URL(series.image, categoryUrl).href,
      url: url.href
    };
  }

  const groups = [
    { label: 'Rundtöpfe', items: ['VCG', 'VCH / VCK', 'VCL'].map(roundPot) },
    { label: 'Ampeln', items: [
      { label: 'MAK – Ampeln – Spritzguss', image: '../accessories/assets/456506-mak-ton-pr.webp', url: 'https://www.poeppelmann.com/de/teku/produkte/mak-ampeln' },
      { label: 'MAO – Ampeln – Spritzguss', image: '../accessories/assets/672757-mao-25-ton-pr.webp', url: '../mao/?version=v2' }
    ] }
  ];

  groups.forEach((group, index) => {
    const section = document.createElement('div');
    section.setAttribute('role', 'group');
    const title = document.createElement('p');
    title.id = 'series-group-' + index;
    title.className = 'series-group-label';
    title.textContent = group.label;
    section.setAttribute('aria-labelledby', title.id);
    section.append(title);

    for (const { label, image, url } of group.items) {
      const option = document.createElement('div');
      option.id = 'series-option-' + items.length;
      option.className = 'series-option';
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', 'false');
      const photo = document.createElement('img');
      photo.src = image;
      photo.alt = '';
      option.append(photo, label);
      option.dataset.index = items.length;
      items.push({ option, label, url });
      section.append(option);
    }

    listbox.append(section);
  });

  for (const link of document.querySelectorAll('.home-category-link')) {
    const entry = document.createElement('a');
    entry.href = link.href;
    entry.textContent = link.querySelector('span').textContent;
    menu.append(entry);
  }

  function showMenu(open) {
    menu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
  }

  function activateOption(index) {
    items[active]?.option.removeAttribute('data-active');
    active = Math.max(0, Math.min(index, items.length - 1));
    const option = items[active].option;
    option.setAttribute('data-active', '');
    combobox.setAttribute('aria-activedescendant', option.id);
    const top = option.offsetTop;
    if (top < listbox.scrollTop) listbox.scrollTop = top;
    else if (top + option.offsetHeight > listbox.scrollTop + listbox.clientHeight) {
      listbox.scrollTop = top + option.offsetHeight - listbox.clientHeight;
    }
  }

  function showOptions(open, index = Math.max(0, selected)) {
    listbox.hidden = !open;
    combobox.setAttribute('aria-expanded', String(open));
    if (open) activateOption(index);
    else combobox.removeAttribute('aria-activedescendant');
  }

  function chooseOption(index) {
    items[selected]?.option.setAttribute('aria-selected', 'false');
    selected = index;
    const item = items[index];
    item.option.setAttribute('aria-selected', 'true');
    display.textContent = item.label;
    combobox.classList.add('has-selection');
    combobox.setAttribute('aria-label', 'Serie auswählen. Ausgewählt: ' + item.label);
    submit.disabled = false;
    showOptions(false);
    combobox.focus();
  }

  function showTab(tab) {
    showOptions(false);
    for (const button of tabs) {
      const current = button === tab;
      button.setAttribute('aria-selected', String(current));
      button.tabIndex = current ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !current;
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => showTab(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs[1] : tabs.find(item => item !== tab);
      showTab(next);
      next.focus();
    });
  });

  combobox.addEventListener('click', () => showOptions(listbox.hidden));
  combobox.addEventListener('keydown', event => {
    if (event.key === 'Tab') {
      showOptions(false);
      return;
    }
    if (event.key === 'Escape' && !listbox.hidden) {
      event.preventDefault();
      showOptions(false);
      return;
    }
    if (['Enter', ' '].includes(event.key) && !listbox.hidden) {
      event.preventDefault();
      chooseOption(active);
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1
      : listbox.hidden ? Math.max(0, selected) : active + (event.key === 'ArrowDown' ? 1 : -1);
    showOptions(true, index);
  });

  listbox.addEventListener('click', event => {
    const option = event.target.closest('[role="option"]');
    if (option) chooseOption(Number(option.dataset.index));
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (selected !== -1) location.assign(items[selected].url);
  });

  document.querySelector('#open-series-search').addEventListener('click', () => {
    showMenu(false);
    showTab(tabs[1]);
    combobox.focus();
    showOptions(true);
  });

  menuButton.addEventListener('click', () => showMenu(menu.hidden));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && !menuButton.contains(event.target)) showMenu(false);
    if (!combobox.parentElement.contains(event.target) && !event.target.closest('#open-series-search')) showOptions(false);
  });

  menu.parentElement.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || menu.hidden) return;
    showMenu(false);
    menuButton.focus();
  });
})();
