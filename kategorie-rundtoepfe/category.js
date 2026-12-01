'use strict';

(() => {
  const colors = [
    ['Circular ton/grau', '#b77746'],
    ['Circular taupe/grau', '#a49a85'],
    ['Circular weiß/grau', '#e3e1d9'],
    ['Circular ultramarin/grau', '#315576'],
    ['Circular brombeer/grau', '#673761'],
    ['Circular lavendel/grau', '#81708c'],
    ['Circular pink/grau', '#d15d9a'],
    ['Circular orange/grau', '#de832f'],
    ['Circular gelb/grau', '#d5ba31'],
    ['Circular hellgrün/grau', '#99b775'],
    ['Circular grün/grau', '#305141'],
    ['Circular rot/grau', '#a92537'],
    ['Baseline grau', '#777876'],
    ['Baseline anthrazit', '#474948'],
    ['Recyclable transparent', '#ececec']
  ];
  const volumeRanges = [
    { min: 0, max: 0.49 },
    { min: 0.5, max: 0.99 },
    { min: 1, max: 1.99 },
    { min: 2, max: 5 },
    { min: 5, max: Infinity }
  ];

  const firstPageSize = 14;
  const initialDiameters = [5, 5.5, 6, 7, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.4];
  const number = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 });
  const sortNumbers = values => [...new Set(values)].sort((a, b) => a - b);
  const catalogDiameters = ROUND_POT_SERIES.flatMap(series => series.articles.map(article => article.diameter));
  const diameters = sortNumbers([...initialDiameters, ...catalogDiameters.filter(Number.isFinite)]);
  const angles = sortNumbers([4.5, 4.75, ...ROUND_POT_SERIES.map(series => series.angle)]);
  const $ = id => document.getElementById(id);
  const facetPanel = document.querySelector('.facet-panel');
  const results = $('result-grid');
  const resultMore = $('result-more');
  const filterToggle = facetPanel.querySelector('.facet-toggle');
  const filterReset = facetPanel.querySelector('.facet-reset');
  const sizeMore = $('size-more');
  const searchForm = $('header-search');
  const searchInput = $('series-search');
  const searchToggle = $('search-toggle');
  const menuToggle = document.querySelector('.menu-button');
  const headerMenu = $('header-menu');
  headerMenu.replaceChildren(...Array.from(document.querySelectorAll('.product-tabs a'), link => link.cloneNode(true)));

  const selections = {
    diameter: new Set(),
    volume: new Set(),
    angle: new Set(),
    process: new Set(),
    category: new Set()
  };
  let color = null;
  let unit = 'cm';
  let search = '';
  let showAllDiameters = false;
  let resultLimit = firstPageSize;

  function displayDiameter(value) {
    return number.format(unit === 'cm' ? value : value / 2.54);
  }

  function diameterLabel(value) {
    return displayDiameter(value) + (unit === 'cm' ? ' cm' : ' in');
  }

  function volumeLabel({ min, max }) {
    const factor = unit === 'cm' ? 1 : 61.0237441;
    const suffix = unit === 'cm' ? ' l' : ' in³';
    const start = number.format(min * factor) + suffix;
    return Number.isFinite(max) ? start + ' – ' + number.format(max * factor) + suffix : '> ' + start;
  }

  function createPills(container, name, values) {
    const buttons = new Map();
    for (const value of values) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.facet = name;
      button.dataset.value = value;
      buttons.set(value, button);
      container.append(button);
    }
    return buttons;
  }

  for (const [name, hex] of colors) {
    const button = document.createElement('button');
    const swatch = document.createElement('span');
    button.type = 'button';
    button.className = 'color-filter';
    button.dataset.color = name;
    button.setAttribute('aria-label', name);
    swatch.className = 'swatch';
    swatch.setAttribute('aria-hidden', 'true');
    swatch.style.setProperty('--swatch-color', hex);
    const label = document.createElement('span');
    const [category, ...shade] = name.split(' ');
    const [base, trim] = shade.join(' ').replace('ultramarin', 'blau').split('/');
    label.append(category, document.createElement('br'), base);
    if (trim) label.append('/', document.createElement('wbr'), trim);
    button.append(swatch, label);
    $('color-filters').append(button);
  }

  for (const process of ['Spritzguss', 'Tiefgezogen']) {
    const count = ROUND_POT_SERIES.filter(series => series.process === process)
      .reduce((sum, series) => sum + series.articles.length, 0);
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.name = 'process';
    input.value = process;
    label.append(input, process + ' (' + count + ')');
    $('process-filters').append(label);
  }

  const diameterButtons = createPills($('diameter-filters'), 'diameter', diameters);
  const volumeButtons = createPills($('volume-filters'), 'volume', volumeRanges.keys());
  const angleButtons = createPills($('angle-filters'), 'angle', angles);

  function setDisclosure(button, panel, open) {
    button.setAttribute('aria-expanded', open);
    panel.hidden = !open;
  }

  function setFilterOpen(open) {
    setDisclosure(filterToggle, $('facet-groups'), open);
    facetPanel.parentElement.classList.toggle('is-collapsed', !open);
    filterToggle.querySelector('span').textContent = open ? 'einklappen' : 'ausklappen';
    filterToggle.setAttribute('aria-label', open ? 'Filter einklappen' : 'Filter ausklappen');
  }

  function updateFilters() {
    for (const button of facetPanel.querySelectorAll('[data-unit]')) {
      button.setAttribute('aria-pressed', button.dataset.unit === unit);
    }
    for (const button of facetPanel.querySelectorAll('[data-color]')) {
      button.setAttribute('aria-pressed', button.dataset.color === color);
    }
    for (const [value, button] of diameterButtons) {
      button.textContent = diameterLabel(value);
      button.hidden = !showAllDiameters && !initialDiameters.includes(value) && !selections.diameter.has(value);
    }
    for (const [index, button] of volumeButtons) {
      button.textContent = volumeLabel(volumeRanges[index]);
    }
    for (const [angle, button] of angleButtons) {
      button.textContent = number.format(angle) + '°';
    }
    for (const [key, buttons] of Object.entries({ diameter: diameterButtons, volume: volumeButtons, angle: angleButtons })) {
      for (const [value, button] of buttons) {
        button.setAttribute('aria-pressed', selections[key].has(value));
      }
    }
    sizeMore.hidden = diameters.length <= initialDiameters.length;
    sizeMore.setAttribute('aria-expanded', showAllDiameters);
    sizeMore.textContent = showAllDiameters ? 'weniger Größen anzeigen' : 'weitere Größen laden';
  }

  function selectedOrAll(group, value) {
    return !selections[group].size || selections[group].has(value);
  }

  function volumeMatches(volume) {
    if (!selections.volume.size) return true;
    if (!Number.isFinite(volume)) return false;
    return [...selections.volume].some(index => {
      const { min, max } = volumeRanges[index];
      return Number.isFinite(max) ? volume >= min && volume <= max : volume > min;
    });
  }

  function matchingSeries() {
    const matches = [];
    for (const series of ROUND_POT_SERIES) {
      if (!selectedOrAll('process', series.process) || !selectedOrAll('angle', series.angle)) continue;
      const seriesMatchesSearch = [series.code, series.label].some(value => value.toLocaleLowerCase('de-DE').includes(search));
      const articles = [];
      const variants = [];
      for (const article of series.articles) {
        if (!seriesMatchesSearch && !article.name.toLocaleLowerCase('de-DE').includes(search)) continue;
        if (!selectedOrAll('diameter', article.diameter) || !volumeMatches(article.volume)) continue;
        const matchingVariants = article.variants.filter(variant =>
          (!color || variant.color === color) && selectedOrAll('category', variant.category));
        if ((color || selections.category.size) && matchingVariants.length === 0) continue;
        articles.push(article);
        variants.push(...matchingVariants);
      }
      if (articles.length) matches.push({ series, articles, variants });
    }
    return matches;
  }

  function createCard({ series, articles, variants }, index) {
    const card = $('product-template').content.firstElementChild.cloneNode(true);
    const image = card.querySelector('img');
    const colorImage = color && variants.find(variant => variant.image);
    card.href = series.url;
    image.src = colorImage?.image || series.image;
    if (colorImage) image.alt = colorImage.color;
    image.loading = index < 3 ? 'eager' : 'lazy';
    card.querySelector('h2').textContent = series.code;
    card.querySelector('.series-description').textContent = series.label;
    const sizes = sortNumbers(articles.map(article => article.diameter).filter(Number.isFinite));
    const diameter = card.querySelector('.series-diameter');
    if (sizes.length) {
      const range = sizes.length > 1
        ? displayDiameter(sizes[0]) + ' – ' + diameterLabel(sizes.at(-1))
        : diameterLabel(sizes[0]);
      diameter.textContent = 'Durchmesser ' + range;
    }
    return card;
  }

  function renderResults() {
    const matches = matchingSeries();
    const cards = matches.slice(0, resultLimit).map(createCard);
    if (cards.length > 0) {
      const contact = $('contact-template').content.firstElementChild.cloneNode(true);
      cards.splice(Math.min(9, cards.length), 0, contact);
    }
    results.replaceChildren(...cards);
    $('result-count').textContent = matches.length + (matches.length === 1 ? ' Suchergebnis' : ' Suchergebnisse');
    $('empty-results').hidden = matches.length > 0;
    resultMore.hidden = matches.length <= resultLimit;
  }

  function applyFilters() {
    resultLimit = firstPageSize;
    updateFilters();
    renderResults();
  }

  facetPanel.addEventListener('change', event => {
    const input = event.target;
    if (!input.matches('input[type="checkbox"]')) return;
    if (input.checked) selections[input.name].add(input.value);
    else selections[input.name].delete(input.value);
    applyFilters();
  });

  facetPanel.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { facet, value, color: selectedColor, unit: selectedUnit } = button.dataset;
    if (selectedUnit) {
      unit = selectedUnit;
      updateFilters();
      renderResults();
    } else if (selectedColor) {
      color = selectedColor === color ? null : selectedColor;
      applyFilters();
    } else if (facet) {
      const values = selections[facet];
      const numericValue = Number(value);
      if (values.has(numericValue)) values.delete(numericValue);
      else values.add(numericValue);
      applyFilters();
    } else if (button === filterToggle) {
      setFilterOpen(button.getAttribute('aria-expanded') === 'false');
    } else if (button === filterReset) {
      for (const values of Object.values(selections)) values.clear();
      for (const checkbox of facetPanel.querySelectorAll('input:checked')) checkbox.checked = false;
      for (const info of facetPanel.querySelectorAll('.info-button[aria-expanded="true"]')) {
        setDisclosure(info, $(info.getAttribute('aria-controls')), false);
      }
      color = null;
      search = '';
      searchInput.value = '';
      showAllDiameters = false;
      applyFilters();
    } else if (button === sizeMore) {
      showAllDiameters = !showAllDiameters;
      updateFilters();
    } else if (button.classList.contains('info-button')) {
      setDisclosure(button, $(button.getAttribute('aria-controls')), button.getAttribute('aria-expanded') === 'false');
    }
  });

  resultMore.addEventListener('click', () => {
    const previousLimit = resultLimit;
    resultLimit += firstPageSize;
    renderResults();
    results.querySelectorAll('.series-card')[previousLimit]?.focus();
  });

  menuToggle.addEventListener('click', () => {
    setDisclosure(menuToggle, headerMenu, headerMenu.hidden);
    setDisclosure(searchToggle, searchForm, false);
  });

  searchToggle.addEventListener('click', () => {
    setDisclosure(searchToggle, searchForm, searchForm.hidden);
    setDisclosure(menuToggle, headerMenu, false);
    if (!searchForm.hidden) searchInput.focus();
  });

  searchForm.addEventListener('submit', event => {
    event.preventDefault();
    search = searchInput.value.trim().toLocaleLowerCase('de-DE');
    applyFilters();
    setDisclosure(searchToggle, searchForm, false);
    searchToggle.focus();
  });

  document.querySelector('.site-header').addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!headerMenu.hidden) {
      setDisclosure(menuToggle, headerMenu, false);
      menuToggle.focus();
    }
    if (!searchForm.hidden) {
      setDisclosure(searchToggle, searchForm, false);
      searchToggle.focus();
    }
  });

  setFilterOpen(!matchMedia('(max-width: 620px)').matches);
  updateFilters();
  renderResults();
})();
