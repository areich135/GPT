'use strict';

(() => {
  const colors = [
    ['Circular ton/grau', '#884f35'],
    ['Circular taupe/grau', '#6a6056'],
    ['Circular weiß/grau', '#e4e3e4'],
    ['Circular ultramarin/grau', '#324d6a'],
    ['Circular brombeer/grau', '#431d4c'],
    ['Circular lavendel/grau', '#5e4169'],
    ['Circular pink/grau', '#a43d66'],
    ['Circular orange/grau', '#bb6129'],
    ['Circular gelb/grau', '#c19f24'],
    ['Circular hellgrün/grau', '#799046'],
    ['Circular grün/grau', '#21362d'],
    ['Circular rot/grau', '#881a1f'],
    ['Baseline grau', '#565656'],
    ['Baseline anthrazit', '#414444'],
    ['Recyclable transparent', '#cac7c8']
  ];
  const volumeRanges = [
    { id: 'small', min: 0, max: 0.49 },
    { id: 'medium', min: 0.5, max: 0.99 },
    { id: 'one', min: 1, max: 1.99 },
    { id: 'large', min: 2, max: 5 },
    { id: 'extra', min: 5, max: Infinity }
  ];

  const firstPageSize = 14;
  const initialAngles = [4, 4.5, 4.75, 5, 6, 8];
  const referenceDiameters = [
    5, 5.5, 6, 7, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.4, 11.5, 12, 13, 14,
    14.7, 15, 16, 16.8, 17, 18, 18.7, 19, 20, 21, 22, 23, 24, 26, 27, 29,
    31, 33, 37, 40, 45, 50
  ];
  const initialDiameters = referenceDiameters.slice(0, 12);
  const number = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 });
  const sortNumbers = values => [...new Set(values)].sort((a, b) => a - b);
  const catalogDiameters = ROUND_POT_SERIES.flatMap(series => series.articles.map(article => article.diameter));
  const diameters = sortNumbers([...referenceDiameters, ...catalogDiameters.filter(Number.isFinite)]);
  const angles = sortNumbers([...initialAngles, ...ROUND_POT_SERIES.map(series => series.angle)]);
  const $ = id => document.getElementById(id);
  const facetPanel = document.querySelector('.facet-panel');
  const results = $('result-grid');
  const resultMore = $('result-more');
  const filterToggle = facetPanel.querySelector('.facet-toggle');
  const filterReset = facetPanel.querySelector('.facet-reset');
  const sizeMore = $('size-more');
  const angleMore = $('angle-more');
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
  const params = new URL(location.href).searchParams;
  const seriesButton = $('selected-series');
  let selectedSeries = ROUND_POT_SERIES.find(series => series.code === params.get('serie'))?.code || '';

  function clearSeries() {
    selectedSeries = '';
    if (!params.has('serie')) return;
    const url = new URL(location.href);
    url.searchParams.delete('serie');
    history.replaceState(history.state, '', url);
  }
  let showAllDiameters = false;
  let showAllAngles = false;
  let openHelp = null;
  let helpPinned = false;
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
    const displayShade = shade.join(' ').replace('ultramarin', 'blau');
    const [base, trim] = displayShade.split('/');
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

  function setHelp(button, open) {
    const panel = $(button.getAttribute('aria-controls'));
    setDisclosure(button, panel, open);
    if (open) button.setAttribute('aria-describedby', panel.id);
    else button.removeAttribute('aria-describedby');
    openHelp = open ? button : null;
    if (!open) helpPinned = false;
  }

  function updateMoreButton(button, open, hasMore) {
    button.hidden = !hasMore;
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? 'weniger Größen anzeigen' : 'weitere Größen laden';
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
      button.hidden = !showAllAngles && !initialAngles.includes(angle) && !selections.angle.has(angle);
    }
    for (const [key, buttons] of Object.entries({ diameter: diameterButtons, volume: volumeButtons, angle: angleButtons })) {
      for (const [value, button] of buttons) {
        button.setAttribute('aria-pressed', selections[key].has(value));
      }
    }
    updateMoreButton(sizeMore, showAllDiameters, diameters.length > initialDiameters.length);
    updateMoreButton(angleMore, showAllAngles, angles.length > initialAngles.length);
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
      if (selectedSeries && series.code !== selectedSeries) continue;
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

  function seriesLink(series) {
    if (series.code !== 'VCG') return series.url;
    const url = new URL(series.url, location.href);
    const params = url.searchParams;
    params.set('version', 'v13');
    params.set('from', 'round-pot-category');
    params.set('unit', unit);
    if (color) params.set('color', color);
    if (search) params.set('q', search);
    for (const [group, values] of Object.entries(selections)) {
      for (const value of values) params.append(group, group === 'volume' ? volumeRanges[value].id : value);
    }
    url.hash = 'variants-panel';
    return url.href;
  }

  function createCard({ series, articles, variants }, index) {
    const card = $('product-template').content.firstElementChild.cloneNode(true);
    const image = card.querySelector('img');
    const colorImage = color && variants.find(variant => variant.image);
    card.href = seriesLink(series);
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
    const tile = document.createElement('article');
    tile.className = 'series-tile';
    card.classList.add('series-tile-link');
    const actions = document.createElement('div');
    actions.className = 'series-actions';
    for (const [type, label] of [['sample', 'Jetzt Muster anfordern'], ['offer', 'Angebot anfordern']]) {
      const button = document.createElement('button');
      button.type = 'button';button.textContent = label;
      button.dataset.categoryRequest = type;
      button.setAttribute('aria-label', label + ' · ' + series.code);
      button.addEventListener('click', () => window.TEKUCategoryRequest.open(type, {series, articles, variants}, seriesLink(series), button));
      actions.append(button);
    }
    tile.append(card, actions);
    return tile;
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
    seriesButton.hidden = !selectedSeries;
    if (selectedSeries) {
      seriesButton.firstElementChild.textContent = 'Serie: ' + selectedSeries;
      seriesButton.setAttribute('aria-label', 'Serienauswahl ' + selectedSeries + ' entfernen');
    }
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
      color = null;
      clearSeries();
      search = '';
      searchInput.value = '';
      showAllDiameters = false;
      showAllAngles = false;
      applyFilters();
    } else if (button === sizeMore) {
      showAllDiameters = !showAllDiameters;
      updateFilters();
    } else if (button === angleMore) {
      showAllAngles = !showAllAngles;
      updateFilters();
    } else if (button.classList.contains('info-button')) {
      const close = openHelp === button && helpPinned;
      if (openHelp) setHelp(openHelp, false);
      if (!close) {
        setHelp(button, true);
        helpPinned = true;
      }
    }
  });

  for (const anchor of facetPanel.querySelectorAll('.facet-help')) {
    const button = anchor.querySelector('.info-button');
    anchor.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse' || helpPinned || openHelp === button) return;
      if (openHelp) setHelp(openHelp, false);
      setHelp(button, true);
    });
    anchor.addEventListener('pointerleave', () => {
      if (!helpPinned && openHelp === button) setHelp(button, false);
    });
  }

  document.addEventListener('click', event => {
    if (openHelp && !openHelp.parentElement.contains(event.target)) setHelp(openHelp, false);
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !openHelp) return;
    const button = openHelp;
    setHelp(button, false);
    if (facetPanel.contains(document.activeElement)) button.focus();
  });

  seriesButton.addEventListener('click', () => {
    clearSeries();
    applyFilters();
    filterReset.focus();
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
    clearSeries();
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

  // Native sticky positioning follows short result lists and stops at the
  // filter's end. Tall grids scroll fully into view before their bottom sticks.
  const resultColumn = results.closest('.results');
  const stickyObserver = new ResizeObserver(() => {
    resultColumn.style.setProperty('--result-sticky-top', Math.min(20, innerHeight - resultColumn.offsetHeight - 20) + 'px');
  });
  stickyObserver.observe(resultColumn);
  addEventListener('resize', () => resultColumn.style.setProperty('--result-sticky-top', Math.min(20, innerHeight - resultColumn.offsetHeight - 20) + 'px'), {passive:true});

  setFilterOpen(!matchMedia('(max-width: 620px)').matches);
  updateFilters();
  renderResults();
})();
