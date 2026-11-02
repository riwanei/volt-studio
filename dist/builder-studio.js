(function(){
'use strict';
const models=RF4.templates,form=document.querySelector('#brief'),select=form.elements.template,gallery=document.querySelector('#template-gallery');
let filter='Tous';
const data=()=>Object.fromEntries(new FormData(form));
function choose(id){const m=models.find(x=>x.id===id);if(!m)return;select.value=id;form.elements.color.value=m.color;form.dispatchEvent(new Event('input',{bubbles:true}));}
function cards(){gallery.innerHTML=models.filter(m=>filter==='Tous'||m.group===filter).map(m=>'<article class="template-card" data-model="'+m.id+'"><div class="template-mini"><iframe title="Aperçu du modèle '+m.name+'" tabindex="-1" loading="lazy" sandbox></iframe><span class="model-number">'+String(models.indexOf(m)+1).padStart(2,'0')+'</span></div><div class="template-meta"><div><span class="template-category">'+m.group+'</span><h3>'+m.name+'</h3></div><span class="model-swatch" style="background:'+m.color+'"></span></div><p>'+m.desc+'</p><small>'+m.use+'</small><button type="button" data-choose="'+m.id+'" aria-pressed="false">Choisir ce modèle ↗</button></article>').join('');
 gallery.querySelectorAll('[data-model]').forEach(card=>{const m=models.find(x=>x.id===card.dataset.model);card.querySelector('iframe').srcdoc=RF4.clientPage({...data(),template:m.id,color:m.color,mode:'draft'});});sync();}
function sync(){const m=models.find(x=>x.id===select.value)||models[0];if(!select.value)select.value=m.id;document.querySelector('#active-template-name').textContent=m.name.toUpperCase()+' / APERÇU';document.querySelector('#selection-note').textContent=m.name+' sélectionné · Votre brief est conservé lors du changement de modèle.';gallery.querySelectorAll('[data-model]').forEach(card=>{const selected=card.dataset.model===m.id;card.classList.toggle('selected',selected);const b=card.querySelector('button');b.setAttribute('aria-pressed',String(selected));b.textContent=selected?'✓ Modèle sélectionné':'Choisir ce modèle ↗';});}
gallery.addEventListener('click',ev=>{const b=ev.target.closest('[data-choose]');if(b){choose(b.dataset.choose);document.querySelector('.builder-grid').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}});
select.addEventListener('change',()=>choose(select.value));
let thumbnailTimer;document.addEventListener('volt:preview',()=>{sync();clearTimeout(thumbnailTimer);thumbnailTimer=setTimeout(()=>{gallery.querySelectorAll('[data-model]').forEach(card=>{const m=models.find(x=>x.id===card.dataset.model);card.querySelector('iframe').srcdoc=RF4.clientPage({...data(),template:m.id,color:m.color,mode:'draft'});});},500);});
document.querySelectorAll('[data-collection]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.collection;document.querySelectorAll('[data-collection]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cards();}));
document.querySelectorAll('[data-device]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.preview-wrap').classList.toggle('mobile-preview',b.dataset.device==='mobile');document.querySelectorAll('[data-device]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));
const dialog=document.querySelector('#compare-dialog'),a=document.querySelector('#compare-a'),b=document.querySelector('#compare-b');
[a,b].forEach(el=>{el.innerHTML=models.map(m=>'<option value="'+m.id+'">'+m.name+'</option>').join('');el.addEventListener('change',compare);});
function compare(){[a,b].forEach((el,i)=>{const m=models.find(x=>x.id===el.value);document.querySelector('#compare-frame-'+(i?'b':'a')).srcdoc=RF4.clientPage({...data(),template:m.id,color:m.color});});}
document.querySelector('#compare-models').addEventListener('click',()=>{a.value=select.value||models[0].id;b.value=models[(models.findIndex(m=>m.id===a.value)+1)%models.length].id;compare();dialog.showModal();});
document.querySelector('#close-compare').addEventListener('click',()=>dialog.close());
if(!select.value){select.value=models[0].id;form.dispatchEvent(new Event('input',{bubbles:true}));}cards();
})();
