'use strict';
(() => {
  const dialog = $('#mao-accessory-dialog');
  const content = $('#mao-accessory-content');
  const lists = window.TEKUSelectionLists;
  // Demo assignment for the review. The TEKU catalog lists MUK 25 for MAK.
  const demoSaucers = {'MAO 25': 'MUK 25'};
  const swatches = {
    ton:'#b77746', weiß:'#e3e1d9', kiefergrün:'#305141', anthrazit:'#474948',
    hellgrün:'#99b775', rot:'#a92537', pink:'#d15d9a', brombeer:'#673761',
    gelb:'#d5ba31', orange:'#de832f'
  };
  const actions = [
    ['sample','Muster vormerken','zur Musterliste hinzugefügt'],
    ['offer','Angebot vormerken','zur Angebotsliste hinzugefügt'],
    ['favorites','Auf die Merkliste','auf der Merkliste gespeichert']
  ];
  const colorName = variant => variant.color.replace(/^(Circular|Recyclable) /,'');
  const findAccessory = name => ACCESSORY_CATALOG.find(product => product.name === name);
  const matchingColor = (product,color) => product.variants.find(variant => colorName(variant) === color) || product.variants[0];
  const entry = (product,variant) => ({id:product.index,variantIndex:product.variants.indexOf(variant)});
  const include = (key,label,checked = false) => `<label class="mao-include">
    <input type="checkbox" data-mao-include="${key}" ${checked?'checked':''}>${escapeHTML(label)}
  </label>`;

  let basket, basketVariant, hangers, hanger, hangerVariant, saucer, saucerVariant;
  let pointerOutside = false;

  function selection() {
    const variants = {
      basket:entry(basket,basketVariant),
      hanger:entry(hanger,hangerVariant),
      saucer:saucer && entry(saucer,saucerVariant)
    };
    return $$('[data-mao-include]:checked',content).map(input => variants[input.dataset.maoInclude]);
  }

  function updateActions() {
    const selected = selection();
    $('[data-mao-count]',content).textContent = selected.length === 1 ? '1 Artikel ausgewählt' : `${selected.length} Artikel ausgewählt`;
    $$('[data-mao-add]',content).forEach(button => {
      button.disabled = !selected.length;
      button.setAttribute('aria-pressed',String(!!selected.length && selected.every(item => lists.hasVariant(button.dataset.maoAdd,item))));
    });
  }

  function updateHanger() {
    const image = $('[data-mao-hanger-image]',content);
    image.src = hangerVariant.image;
    image.alt = `${hanger.name} · ${hangerVariant.color}`;
    $('[data-mao-hanger-color]',content).textContent = hangerVariant.color;
    $('[data-mao-hanger-number]',content).textContent = hangerVariant.orderNo;
    $('[data-mao-hanger-measures]',content).innerHTML =
      `<div><dt>Länge</dt><dd>${measureHTML(hanger.length,'cm')}</dd></div>
       <div><dt>Haken-Ø</dt><dd>${measureHTML(hanger.hookDiameter,'mm')}</dd></div>`;
    $$('[data-mao-color]',content).forEach(button => {
      button.setAttribute('aria-pressed',String(hanger.variants[Number(button.dataset.maoColor)] === hangerVariant));
    });
  }

  function renderColors() {
    $('[data-mao-colors]',content).innerHTML = hanger.variants.map((variant,index) => `
      <button type="button" class="mao-swatch" style="--swatch:${swatches[colorName(variant)] || 'transparent'}"
        data-mao-color="${index}" aria-label="${escapeHTML(variant.color)}" title="${escapeHTML(variant.color)}">
        <span aria-hidden="true"></span>
      </button>`).join('');
    updateHanger();
  }

  function openAccessories(trigger) {
    basket = productById(trigger.dataset.openAccessoryDialog);
    basketVariant = selectedVariant(basket);
    hangers = basket.fitting.map(item => findAccessory(item.name));
    hanger = hangers[0];
    hangerVariant = matchingColor(hanger,colorName(basketVariant));
    saucer = findAccessory(demoSaucers[basket.name]);
    saucerVariant = saucer && matchingColor(saucer,colorName(basketVariant));
    pointerOutside = false;

    content.innerHTML = `
      <header class="mao-dialog-heading">
        <h2 id="mao-accessory-title">Passendes Zubehör für ${escapeHTML(basket.name)}</h2>
      </header>
      <div class="mao-dialog-body">
        <div class="mao-basket">
          <img src="${escapeHTML(basketVariant.image)}" alt="">
          <div><strong>Ihre Ampel</strong><p>${escapeHTML(basket.name)} · ${escapeHTML(basketVariant.color)}</p></div>
          ${include('basket','Ampel hinzufügen')}
        </div>
        <div class="mao-accessory-options">
          <section class="mao-accessory-card" aria-labelledby="mao-hanger-title">
            <h3 id="mao-hanger-title">Passender Hänger</h3>
            <p>Zum Aufhängen der Ampel. Wählen Sie Länge und Farbe.</p>
            <fieldset class="mao-hanger-models">
              <legend class="sr-only">Hängermodell</legend>
              ${hangers.map((product,index) => `<label>
                <input type="radio" name="mao-hanger" value="${index}" ${index===0?'checked':''}>${escapeHTML(product.name)}
              </label>`).join('')}
            </fieldset>
            <div class="mao-hanger-preview">
              <img data-mao-hanger-image alt="">
              <div>
                <p class="mao-hanger-color" data-mao-hanger-color aria-live="polite"></p>
                <dl class="mao-accessory-measures" data-mao-hanger-measures></dl>
                <p class="mao-order-number">Bestell-Nr. <span data-mao-hanger-number></span></p>
              </div>
            </div>
            <div class="mao-colors" data-mao-colors role="group" aria-label="Hängerfarbe"></div>
            ${include('hanger','Hänger hinzufügen',true)}
          </section>
          <section class="mao-accessory-card mao-saucer" aria-labelledby="mao-saucer-title">
            <h3 id="mao-saucer-title">Untersetzer</h3>
            ${saucer ? `<p class="mao-demo-note"><strong>Demo-Zuordnung</strong> · Die Passung zu ${escapeHTML(basket.name)} ist offen.</p>
            <div class="mao-saucer-preview">
              <img src="${escapeHTML(saucerVariant.image)}" alt="${escapeHTML(saucer.name+' · '+saucerVariant.color)}">
              <div><h4>${escapeHTML(saucer.name)}</h4><p>${escapeHTML(saucerVariant.color)}</p></div>
            </div>
            <p>Fängt ablaufendes Gießwasser auf.</p>
            <dl class="mao-accessory-measures">
              <div><dt>Durchmesser</dt><dd>${measureHTML(saucer.diameter,'cm')}</dd></div>
              <div><dt>Höhe</dt><dd>${measureHTML(saucer.height,'cm')}</dd></div>
            </dl>
            ${include('saucer','Untersetzer hinzufügen')}` : '<p>Für diese Ampel ist kein Untersetzer hinterlegt.</p>'}
          </section>
        </div>
      </div>
      <footer class="mao-dialog-footer">
        <div class="mao-dialog-summary"><strong data-mao-count></strong><p data-mao-status role="status"></p></div>
        <div class="mao-dialog-actions">${actions.map(([kind,label]) => `<button type="button"
          class="${kind==='favorites'?'outline-button':'pink-button'}" data-mao-add="${kind}">${label}</button>`).join('')}</div>
      </footer>`;
    renderColors();
    updateActions();
    if (!state.filterCollapsed) setCollapsed(true);
    dialog.showModal();
  }

  $('#results').addEventListener('click',event => {
    const trigger = event.target.closest('[data-open-accessory-dialog]:not(:disabled)');
    if (trigger) openAccessories(trigger);
  });

  dialog.addEventListener('pointerdown',event => {
    const bounds = dialog.getBoundingClientRect();
    pointerOutside = event.target === dialog &&
      (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom);
  });

  dialog.addEventListener('click',event => {
    if (event.target.closest('.close-modal') || (event.target === dialog && pointerOutside)) {
      event.stopPropagation();
      dialog.close();
      return;
    }
    const color = event.target.closest('[data-mao-color]');
    if (color) {
      hangerVariant = hanger.variants[Number(color.dataset.maoColor)];
      updateHanger();
      $('[data-mao-status]',content).textContent = '';
      updateActions();
      return;
    }
    const button = event.target.closest('[data-mao-add]');
    if (button) {
      const type = button.dataset.maoAdd;
      const count = lists.addVariants(type,selection());
      const message = actions.find(([kind]) => kind === type)[2];
      $('[data-mao-status]',content).textContent = count ? `${count} Artikel ${message}.` : 'Auswahl bereits auf der Liste.';
      updateActions();
    }
  });

  dialog.addEventListener('change',event => {
    if (event.target.name === 'mao-hanger') {
      hanger = hangers[Number(event.target.value)];
      hangerVariant = matchingColor(hanger,colorName(hangerVariant));
      renderColors();
    }
    if (event.target.matches('input')) {
      $('[data-mao-status]',content).textContent = '';
      updateActions();
    }
  });

  dialog.addEventListener('close',() => {
    // Adding to a list redraws the SKU rows while the dialog stays open.
    $(`[data-open-accessory-dialog="${basket.index}"]`)?.focus({preventScroll:true});
  });
})();
