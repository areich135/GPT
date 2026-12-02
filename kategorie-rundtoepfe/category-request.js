'use strict';
// Category V2: select an existing article/color before the demo enquiry.
(() => {
  const host=document.createElement('section');
  host.className='inline-request category-request';host.hidden=true;
  host.setAttribute('aria-labelledby','category-request-title');
  document.querySelector('.results').prepend(host);
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let opener;
  const close=()=>{host.hidden=true;opener?.isConnected&&opener.focus({preventScroll:true});};
  window.TEKUCategoryRequest={open(type,{series,articles,variants},url,button){
    opener=button;
    host.innerHTML=`<button type="button" class="inline-request-close" data-category-close aria-label="Anfrage schließen">×</button><h2 id="category-request-title" tabindex="-1">${escape(series.code)} anfragen</h2>
      <form class="request-wizard" novalidate><p data-category-step>Schritt 1 von 2</p><fieldset data-category-panel="1">
      <div class="request-types"><div class="request-type-options">${[['sample','Muster anfordern'],['offer','Angebot anfordern']].map(([kind,label])=>`<label class="request-check"><input type="checkbox" name="requestType" value="${kind}" ${kind===type?'checked':''}>${label}</label>`).join('')}</div></div>
      <div class="form-grid"><label class="form-field">Artikel auswählen *<select name="article" required><option value="">Bitte wählen</option>${articles.map((a,i)=>`<option value="${i}">${escape(a.name)}</option>`).join('')}</select></label>
      <label class="form-field">Farbe auswählen *<select name="color" required disabled><option value="">Bitte zuerst Artikel wählen</option></select></label>
      <label class="form-field" data-category-quantity="sample">Musteranzahl *<input name="sampleQuantity" type="number" min="1" max="10" step="1" value="1" required></label>
      <label class="form-field" data-category-quantity="offer">Gewünschte Stückzahl *<input name="offerQuantity" type="number" min="1" step="1" value="1000" required></label></div>
      <a href="${escape(url)}">Artikeldetails öffnen</a>
      <h3>Kontaktdaten</h3><div class="form-grid">${[['firstName','Vorname','text','given-name'],['lastName','Nachname','text','family-name'],['jobTitle','Funktion im Unternehmen','text','organization-title'],['email','E-Mail-Adresse','email','email'],['phone','Telefon','tel','tel']].map(([name,label,kind,autocomplete])=>`<label class="form-field">${label} *<input name="${name}" type="${kind}" autocomplete="${autocomplete}" required></label>`).join('')}</div></fieldset>
      <fieldset data-category-panel="2" hidden disabled><h3>Firmen- und Lieferadresse</h3><p data-category-summary></p><div class="form-grid">${[['company','Firma'],['street','Straße'],['houseNumber','Hausnummer'],['postalCode','PLZ'],['city','Ort'],['country','Land'],['vatId','Umsatzsteuer-ID']].map(([name,label])=>`<label class="form-field">${label} *<input name="${name}" ${name==='country'?'value="Deutschland"':''} required></label>`).join('')}</div></fieldset>
      <footer class="request-wizard-footer"><p class="small-note">* Pflichtfelder · Click-Dummy: Es wird keine Anfrage versendet.</p><div class="request-wizard-actions"><button type="button" class="outline-button" data-category-back>Abbrechen</button><button type="submit" class="pink-button">Weiter</button></div></footer></form>`;
    const form=host.querySelector('form'),panels=[...form.querySelectorAll('[data-category-panel]')],choices=[...form.querySelectorAll('[name="requestType"]')];
    const article=form.elements.article,color=form.elements.color;
    let step=1;
    const update=()=>{
      choices[0].setCustomValidity(choices.some(c=>c.checked)?'':'Bitte wählen Sie mindestens eine Anfrageart.');
      for(const choice of choices){const label=form.querySelector(`[data-category-quantity="${choice.value}"]`);label.hidden=!choice.checked;label.querySelector('input').disabled=!choice.checked;}
    };
    const summary=()=>`${article.selectedOptions[0].textContent} · ${color.value} · `+choices.filter(c=>c.checked).map(c=>`${c.value==='sample'?'Muster':'Angebot'}: ${form.elements[c.value+'Quantity'].value} Stück`).join(' · ');
    article.addEventListener('change',()=>{
      const allowed=article.value===''?[]:articles[Number(article.value)].variants.filter(v=>variants.includes(v));
      color.innerHTML='<option value="">Bitte wählen</option>'+allowed.map(v=>`<option>${escape(v.color)}</option>`).join('');color.disabled=!allowed.length;
      if(allowed.length===1)color.value=allowed[0].color;
    });
    choices.forEach(c=>c.addEventListener('change',update));
    form.querySelector('[data-category-back]').addEventListener('click',()=>{if(step===1){close();return;}step=1;panels[0].hidden=false;panels[0].disabled=false;panels[1].hidden=true;panels[1].disabled=true;form.querySelector('[data-category-step]').textContent='Schritt 1 von 2';form.querySelector('[type="submit"]').textContent='Weiter';form.querySelector('[data-category-back]').textContent='Abbrechen';host.scrollIntoView({block:'start'});});
    form.addEventListener('submit',event=>{
      event.preventDefault();update();
      for(const input of panels[step-1].querySelectorAll('input:not([type="checkbox"]):not([type="number"])'))input.setCustomValidity(input.required&&!input.value.trim()?'Bitte füllen Sie dieses Feld aus.':'');
      if(!form.reportValidity())return;
      if(step===1){step=2;form.querySelector('[data-category-summary]').textContent=summary();panels[0].hidden=true;panels[0].disabled=true;panels[1].hidden=false;panels[1].disabled=false;form.querySelector('[data-category-step]').textContent='Schritt 2 von 2';form.querySelector('[type="submit"]').textContent='Anfrage testen';form.querySelector('[data-category-back]').textContent='Zurück';host.scrollIntoView({block:'start'});panels[1].querySelector('input').focus({preventScroll:true});return;}
      host.innerHTML=`<button type="button" class="inline-request-close" data-category-close aria-label="Anfrage schließen">×</button><h2 id="category-request-title" tabindex="-1">Anfrage im Dummy abgeschlossen</h2><p>${escape(summary())}</p><p>Es wurde keine Muster- oder Angebotsanfrage versendet.</p><button type="button" class="pink-button" data-category-close>Zurück zu den Produkten</button>`;
      host.querySelector('h2').focus({preventScroll:true});
    });
    update();host.hidden=false;host.scrollIntoView({block:'start'});host.querySelector('h2').focus({preventScroll:true});
  }};
  host.addEventListener('click',event=>{if(event.target.closest('[data-category-close]'))close();});
})();
