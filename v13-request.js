'use strict';
// VCG V13: live enquiry draft, with request kinds and quantities per variant.
(() => {
  const host=document.createElement('section');
  host.id='inline-request';host.className='inline-request';
  host.dataset.inlineRequest='true';host.hidden=true;
  host.setAttribute('aria-labelledby','inline-request-title');
  const results=document.querySelector('.results-column');
  results.prepend(host);
  let form, panels, choices, step=1, selected=[], opener, lastType='sample', requestItems=[];
  const quantityDrafts=new Map();
  function rememberQuantities(){
    form?.querySelectorAll('[data-quantity-kind]').forEach(input=>{
      const draft=quantityDrafts.get(input.dataset.itemKey)||{sample:'1',offer:'1000'};
      draft[input.dataset.quantityKind]=input.value;quantityDrafts.set(input.dataset.itemKey,draft);
    });
  }
  function productSummary(editable=false){
    return `<section class="request-products" aria-label="Ausgewählte Artikel"><h4>Ihre ausgewählten Artikel (${requestItems.length})</h4><ul class="request-item-list">${requestItems.map((item,i)=>{
      const draft=quantityDrafts.get(item.key)||{sample:'1',offer:'1000'};
      quantityDrafts.set(item.key,draft);
      return `<li class="request-item"><div class="request-item-title"><strong>${escapeHTML(item.name)}</strong><span>${escapeHTML(item.color)}</span></div>${editable?`<div class="request-item-kinds">${[['sample','Muster'],['offer','Angebot']].map(([kind,label])=>`<label><input type="checkbox" data-item-kind="${kind}" data-item-key="${escapeHTML(item.key)}" ${item.kinds.includes(kind)?'checked':''}>${label}</label>`).join('')}</div><div class="form-grid request-item-quantities">${[['sample','Musteranzahl'],['offer','Gewünschte Stückzahl für das Angebot']].map(([kind,label])=>`<label class="form-field" data-request-quantity="${kind}" data-item-key="${escapeHTML(item.key)}">${label} *<input aria-label="${label} · ${escapeHTML(item.name+' · '+item.color)}" name="${kind}Quantity_${i}" data-item-key="${escapeHTML(item.key)}" data-quantity-kind="${kind}" type="number" min="1" step="1" ${document.body.classList.contains('bp-v2')?'':`max="${kind==='sample'?10:10000000}"`} value="${escapeHTML(draft[kind])}" required></label>`).join('')}</div>`:`<p class="request-item-totals">${item.kinds.filter(kind=>choices?.some(c=>c.value===kind&&c.checked)).map(kind=>`${kind==='sample'?'Muster':'Angebot'}: ${escapeHTML(draft[kind])} Stück`).join(' · ')}</p>`}</li>`;
    }).join('')}</ul></section>`;
  }
  function reveal(){
    document.dispatchEvent(new Event('teku:request-open'));
    host.hidden=false;
    host.scrollIntoView({block:'start',behavior:'instant'});
    (form?.querySelector(`[data-request-step="${step}"] [data-step-heading]`)||host.querySelector('h2')).focus({preventScroll:true});
  }
  function close(){
    host.hidden=true;
    const target=opener?.isConnected?opener:document.querySelector(`[data-list-checkout="${lastType}"]`);
    target?.focus({preventScroll:true});
  }
  function validateValue(input){
    if(input.matches('input:not([type="checkbox"]):not([type="number"]),select')){
      input.setCustomValidity(input.required&&!input.value.trim()?(input.name==='vatId'?'Bitte geben Sie Ihre Umsatzsteuer-ID an.':'Bitte füllen Sie dieses Feld aus.'):'');
    }
  }
  function updateSelection(){
    const any=choices.some(input=>input.checked);
    const valid=any&&requestItems.length&&requestItems.every(item=>item.kinds.length);
    choices[0].setCustomValidity(valid?'':'Bitte wählen Sie für jeden Artikel mindestens eine Anfrageart.');
    form.querySelector('#request-type-error').hidden=valid;
    const sample=choices.some(input=>input.value==='sample'&&input.checked);
    form.querySelector('#request-address-title').textContent=sample?'Firmen- und Lieferadresse':'Firmenadresse';
    form.querySelector('[data-address-intro]').textContent=sample?'Geben Sie die Firmen- und Lieferadresse für Ihre Muster ein.':'Geben Sie die Firmenadresse für Ihr Angebot ein.';
    for(const choice of choices){
      form.querySelectorAll(`[data-request-quantity="${choice.value}"]`).forEach(field=>{
        const item=requestItems.find(item=>item.key===field.dataset.itemKey);
        const enabled=choice.checked&&item.kinds.includes(choice.value);
        const input=field.querySelector('input');field.hidden=!enabled;input.disabled=!enabled;input.required=enabled;
      });
    }
  }
  function updateProgress(){
    const fields=[...panels[step-1].querySelectorAll('input[required]:not([type="checkbox"]),select[required],textarea[required]')].filter(input=>!input.disabled);
    fields.forEach(validateValue);
    let completed=fields.filter(input=>input.value.trim()&&input.validity.valid).length;
    let total=fields.length;
    // The selected enquiry type, country and quantities are already preset.
    // Remove their initial credit, so each step starts at 0 / 50 percent.
    let baseline=fields.filter(input=>input.name==='country'||input.hasAttribute('data-quantity-kind')).length;
    if(step===1){total++;baseline++;if(choices.some(input=>input.checked))completed++;}
    const fraction=Math.max(0,Math.min(1,(completed-baseline)/(total-baseline)));
    const progress=Math.round((step===2?50:0)+fraction*50);
    form.querySelector('[data-progress-label]').textContent=`${progress}%`;
    const bar=form.querySelector('.request-progress');
    bar.setAttribute('aria-valuenow',String(progress));
    bar.setAttribute('aria-valuetext',`${progress} %, Schritt ${step} von 2`);
    bar.firstElementChild.style.width=`${progress}%`;
  }
  function showStep(next,focus=true){
    rememberQuantities();
    step=next;
    if(step===2)form.querySelector('[data-review-items]').innerHTML=productSummary();
    panels.forEach((panel,index)=>{panel.hidden=index+1!==step;panel.disabled=panel.hidden;});
    form.querySelector('[data-step-label]').textContent=`Schritt ${step} von 2`;
    form.querySelector('[data-request-back]').textContent=step===1?'Abbrechen':'Zurück';
    form.querySelector('[data-request-next]').textContent=step===1?'Weiter':'Anfrage testen';
    updateSelection();updateProgress();
    if(focus)reveal();
  }
  function validateStep(){
    updateSelection();updateProgress();
    const fields=[...panels[step-1].querySelectorAll('input,select,textarea')];
    fields.forEach(validateValue);
    const invalid=fields.find(input=>!input.matches(':disabled')&&!input.checkValidity());
    if(invalid){invalid.reportValidity();return false;}
    return true;
  }
  function build(type){
    host.innerHTML=`<button type="button" class="inline-request-close" data-request-close aria-label="Anfrageformular schließen">×</button><h2 class="sr-only" id="inline-request-title" tabindex="-1">Muster und Angebot anfordern</h2>
      <form id="request-form" class="combined-request-form request-wizard" novalidate>
        <header class="request-stepper">
          <div class="request-step-label"><span data-step-label>Schritt 1 von 2</span><span data-progress-label>0%</span></div>
          <div class="request-progress" role="progressbar" aria-label="Fortschritt der Anfrage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div>
        </header>
        <div class="request-wizard-body">
          <fieldset class="request-step-panel" data-request-step="1" aria-labelledby="request-choice-title">
            <fieldset class="request-types">
              <legend id="request-choice-title" tabindex="-1" data-step-heading>Ihre Anfrage</legend>
              <div class="request-type-options">
                <label class="request-check"><input type="checkbox" name="requestType" value="sample" ${type==='sample'?'checked':''}>Muster anfordern</label>
                <label class="request-check"><input type="checkbox" name="requestType" value="offer" ${type==='offer'?'checked':''}>Angebot anfordern</label>
              </div>
              <p class="small-note">Sie können beide Optionen gleichzeitig auswählen.</p>
              <p id="request-type-error" class="request-type-error" role="alert" hidden>Bitte wählen Sie für jeden Artikel mindestens eine Anfrageart.</p>
            </fieldset>
            <div data-editable-items>${productSummary(true)}</div>
            <h3 id="request-contact-title" tabindex="-1">Kontaktdaten</h3>
            <p class="request-step-intro">Geben Sie Ihre persönlichen Kontaktdaten ein.</p>
            <div class="form-grid request-contact-grid">
              <label class="form-field request-salutation">Anrede *<select name="salutation" required autocomplete="honorific-prefix"><option value="">Bitte wählen Sie …</option><option>Frau</option><option>Herr</option><option value="none">Keine Angabe</option></select></label>
              <label class="form-field request-first-name">Vorname *<input name="firstName" required autocomplete="given-name" placeholder="Vornamen eingeben …"></label>
              <label class="form-field">Nachname *<input name="lastName" required autocomplete="family-name" placeholder="Nachnamen eingeben …"></label>
              <label class="form-field">Funktion im Unternehmen *<input name="jobTitle" required autocomplete="organization-title" placeholder="Funktion eingeben …"></label>
              <label class="form-field">Telefon *<input name="phone" type="tel" required autocomplete="tel" placeholder="Telefonnummer eingeben …"></label>
              <label class="form-field request-email">E-Mail-Adresse *<input name="email" type="email" required autocomplete="email" placeholder="E-Mail-Adresse eingeben …"></label>
            </div>
          </fieldset>
          <fieldset class="request-step-panel" data-request-step="2" aria-labelledby="request-address-title" hidden disabled>
            <div data-review-items></div>
            <h3 id="request-address-title" tabindex="-1" data-step-heading>Firmen- und Lieferadresse</h3>
            <p class="request-step-intro" data-address-intro>Geben Sie Ihre Firmenadresse bzw. die Lieferadresse für Muster ein.</p>
            <div class="request-address-grid">
              <label class="form-field address-company">Firma *<input name="company" required autocomplete="organization" placeholder="Firmenname eingeben …"></label>
              <label class="form-field address-addition">Firma Zusatz<input name="companyAddition" placeholder="Firmenname Zusatz eingeben …"></label>
              <label class="form-field address-street">Straße *<input name="street" required autocomplete="address-line1" placeholder="Straße eingeben …"></label>
              <label class="form-field address-house">Hausnummer *<input name="houseNumber" required placeholder="Hausnummer"></label>
              <label class="form-field address-postal">PLZ *<input name="postalCode" required autocomplete="postal-code" placeholder="PLZ eingeben …"></label>
              <label class="form-field address-city">Ort *<input name="city" required autocomplete="address-level2" placeholder="Ort eingeben …"></label>
              <label class="form-field address-country">Land *<input name="country" value="Deutschland" required autocomplete="country-name"></label>
              <label class="form-field address-region">Bundesland / Region<input name="region" autocomplete="address-level1" placeholder="Bundesland oder Region eingeben …"></label>
              <label class="form-field address-vat">Umsatzsteuer-ID *<input name="vatId" required spellcheck="false" placeholder="Umsatzsteuer-ID eingeben …"></label>
            </div>
            <div class="form-grid request-selection-grid">
              <label class="form-field wide">Nachricht<textarea name="message" placeholder="Ihre Wünsche oder Fragen"></textarea></label>
            </div>
          </fieldset>
        </div>
        <footer class="request-wizard-footer">
          <p class="small-note">* Pflichtfelder · Click-Dummy: Es wird keine Anfrage versendet.</p>
          <div class="request-wizard-actions"><button class="outline-button" type="button" data-request-back>Abbrechen</button><button class="pink-button" type="submit" data-request-next>Weiter</button></div>
        </footer>
      </form>
`;
    form=host.querySelector('#request-form');
    panels=[...form.querySelectorAll('[data-request-step]')];
    choices=[...form.querySelectorAll('[name="requestType"]')];
    form.addEventListener('input',event=>{rememberQuantities();validateValue(event.target);updateSelection();updateProgress();});
    form.addEventListener('change',event=>{
      const input=event.target;
      if(input.name==='requestType'){
        for(const item of requestItems){
          item.kinds=item.kinds.filter(kind=>kind!==input.value);
          if(input.checked)item.kinds.push(input.value);
        }
        refreshItems();
      }else if(input.dataset.itemKind){
        const item=requestItems.find(item=>item.key===input.dataset.itemKey);
        item.kinds=item.kinds.filter(kind=>kind!==input.dataset.itemKind);
        if(input.checked)item.kinds.push(input.dataset.itemKind);
        // Keep at least one request kind per article.
        if(!item.kinds.length){item.kinds.push(input.dataset.itemKind);input.checked=true;}
        syncChoices();
      }
      updateSelection();updateProgress();
    });
    form.querySelector('[data-request-back]').addEventListener('click',()=>{if(step===1)close();else showStep(1);});
    form.addEventListener('submit',event=>{
      event.preventDefault();event.stopImmediatePropagation();
      if(!validateStep())return;
      if(step===1){showStep(2);return;}
      panels[0].disabled=false;
      // A resumed draft may have gained another enquiry type. Validate its
      // first-step quantity before including it in the final summary.
      const contactFields=[...panels[0].querySelectorAll('input,select,textarea')];
      contactFields.forEach(validateValue);
      const invalid=contactFields.find(input=>!input.matches(':disabled')&&!input.checkValidity());
      if(invalid){showStep(1);invalid.reportValidity();return;}
      const data=new FormData(form),types=data.getAll('requestType');
      const value=name=>escapeHTML(String(data.get(name)||'').trim());
      rememberQuantities();
      const address=[value('company'),value('companyAddition'),`${value('street')} ${value('houseNumber')}`,`${value('postalCode')} ${value('city')}`,value('region'),value('country')].filter(Boolean).join('<br>');
      host.innerHTML=`<button type="button" class="inline-request-close" data-request-close aria-label="Anfrageformular schließen">×</button><h2 id="inline-request-title" tabindex="-1">Anfrage im Dummy abgeschlossen</h2>${productSummary()}<p class="small-note">100 % · Beide Schritte abgeschlossen</p><p>Ausgewählt: <strong>${types.length===2?'Muster und Angebot':types[0]==='sample'?'Muster':'Angebot'}</strong></p><p><strong>Kontakt</strong><br>${value('firstName')} ${value('lastName')}<br>${value('phone')}<br>${value('email')}</p><p><strong>${types.includes('sample')?'Firmen- und Lieferadresse':'Firmenadresse'}</strong><br>${address}</p><p>Es wurde keine Muster- oder Angebotsanfrage versendet.</p><button type="button" class="pink-button" data-request-close>Zurück zu den Artikeln</button>`;
      const completed=requestItems.map(item=>({...item,kinds:item.kinds.filter(kind=>types.includes(kind))}));
      form=null;quantityDrafts.clear();requestItems=[];
      window.TEKUSelectionLists.complete(completed);reveal();
    });
    showStep(1,false);
  }
  host.addEventListener('click',event=>{if(event.target.closest('[data-request-close]'))close();});
  function syncChoices(){
    choices.forEach(input=>input.checked=requestItems.some(item=>item.kinds.includes(input.value)));
  }
  function refreshItems(){
    rememberQuantities();
    form.querySelector('[data-editable-items]').innerHTML=productSummary(true);
    form.querySelector('[data-review-items]').innerHTML=step===2?productSummary():'';
    updateSelection();updateProgress();
  }
  function merge(type,items){
    rememberQuantities();
    for(const entry of items){
      const item=requestItems.find(item=>item.key===entry.key);
      if(item){if(!item.kinds.includes(type))item.kinds.push(type);}
      else requestItems.push({...entry,kinds:[type]});
    }
  }
  document.addEventListener('teku:selection-change',event=>{
    const {type,action,entries}=event.detail;
    if(!form||host.hidden||!['sample','offer'].includes(type))return;
    if(action==='add')merge(type,entries);
    else if(action==='remove'){
      for(const entry of entries){const item=requestItems.find(item=>item.key===entry.key);if(item)item.kinds=item.kinds.filter(kind=>kind!==type);}
      requestItems=requestItems.filter(item=>item.kinds.length);
    }
    syncChoices();refreshItems();
    // New choices must be editable even when a draft was on the address step.
    if(step===2)showStep(1,false);
  });
  window.TEKUInlineRequest={close};
  showRequest=function(type,ids,entries){
    selected=ids.map(productById).filter(Boolean);
    if(!selected.length){toast('Bitte wählen Sie mindestens einen Artikel.');return;}
    opener=document.activeElement;lastType=type;
    const items=entries||selected.map(p=>({id:p.index,key:`${p.index}:${p.variants.indexOf(selectedVariant(p))}`,name:p.name,color:selectedVariant(p)?.color||'',image:productImage(p)}));
    if(!form){requestItems=[];merge(type,items);step=1;build(type);}
    else merge(type,items);
    syncChoices();refreshItems();
    if(step===2)showStep(1,false);
    if(document.querySelector('#modal').open)closeModal();
    clearTimeout(toast.timer);document.querySelector('#toast').hidden=true;
    activateTab('variants');reveal();
    return host;
  };
})();
