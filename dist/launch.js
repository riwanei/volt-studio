(function(root){
  'use strict';
  function salesNeeded(goal, provision, fixed, variable) {
    const values = [goal, provision, fixed, variable].map(Number);
    if (values.some(v => !Number.isFinite(v)) || values[0] <= 0 || values[1] < 0 || values[1] > 80 || values[2] < 0 || values[3] < 0) return {error:'Saisir des montants valides et une provision entre 0 et 80 %.'};
    const contribution = 250 * (1 - values[1]/100) - values[3];
    if (contribution <= 0) return {error:'Le coût par prestation absorbe toute la contribution après provision. Revoir les coûts ou le prix.'};
    const sales = Math.ceil((values[0] + values[2]) / contribution);
    return {sales,ca:sales*250,remaining:sales*contribution-values[2]};
  }
  function mergePrepared(state, candidate, RF4) {
    if (!state || state.version !== 1 || !Array.isArray(state.leads)) throw new Error('Sauvegarde VOLT incompatible : exporter les données depuis l’atelier avant de continuer.');
    state.leads.forEach(RF4.normalizeLead);
    const norm = s => String(s||'').trim().toLocaleLowerCase('fr');
    const host = s => {try {return new URL(s).hostname.replace(/^www\./,'');} catch {return '';}};
    const existing = state.leads.find(l => l.id === candidate.id || norm(l.business) === norm(candidate.business) || host(l.source) === host(candidate.source));
    if (existing) return {state,added:false,opposed:existing.status==='Opposition'};
    const entry = RF4.normalizeLead({...candidate,status:'Brouillon prêt',paid:0,next:'',created:new Date().toISOString()});
    return {state:{...state,leads:[...state.leads,entry]},added:true,opposed:false};
  }
  const api={salesNeeded,mergePrepared};
  if (typeof module !== 'undefined' && module.exports) {module.exports=api;return;}
  root.RF4Launch=api;
  const $=s=>document.querySelector(s);
  const money = v=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:2}).format(v);
  function calc() {
    const fields=['goal','provision','fixed','variable'].map(id=>$('#'+id));
    const result=fields.some(f=>!f.checkValidity())?{error:'Vérifier les montants et les bornes des champs.'}:salesNeeded(...fields.map(f=>f.value));
    $('#roi-result').textContent=result.error || `${result.sales} ventes · ${money(result.ca)} de CA · ${money(result.remaining)} après la provision et les frais saisis.`;
  }
  ['goal','provision','fixed','variable'].forEach(id=>$('#'+id).addEventListener('input',calc));
  calc();
  document.querySelectorAll('[data-demo]').forEach(b=>b.addEventListener('click',()=>{
    const slug=b.dataset.demo;
    if (!['boutique','couture','nettoyage'].includes(slug)) return;
    $('#demo-frame').src='demos/'+slug+'.html';
    $('#demo-open').href='demos/'+slug+'.html';
    $('#demo-download').href='demos/'+slug+'.html';
    $('#demo-download').download='volt-demo-'+slug+'.html';
    $('#demo-label').textContent=b.textContent.toUpperCase()+' · EXEMPLE FICTIF';
    document.querySelectorAll('[data-demo]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  }));
  let toastTimer;
  function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),5500);}
  let dataPromise;
  const getData=()=>dataPromise||(dataPromise=fetch('launch-data.json').then(r=>{if(!r.ok)throw new Error('Kit indisponible.');return r.json();}).catch(e=>{dataPromise=null;throw e;}));
  document.querySelectorAll('[data-import]').forEach(b=>b.addEventListener('click',async()=>{
    try {
      const data=await getData();
      const candidate=data.leads.find(l=>l.id===b.dataset.import);
      if(!candidate||!candidate.message) throw new Error('Proposition indisponible.');
      const current=JSON.parse(localStorage.getItem('rf4-local-v1')||'null')||{version:1,brief:{},seller:{},leads:[]};
      const result=mergePrepared(current,candidate,root.RF4);
      if (!result.added) {toast(result.opposed?'Opposition déjà enregistrée : aucun ajout ni nouvelle proposition.':'Cette entreprise figure déjà au suivi. Données conservées.');return;}
      localStorage.setItem('rf4-local-v1',JSON.stringify(result.state));
      toast('Fiche ajoutée. Aucun message envoyé. Ouvrir le suivi pour la consulter.');
    } catch(e){toast('Ajout impossible : '+e.message);}
  }));
  document.querySelectorAll('[data-copy-message]').forEach(b=>b.addEventListener('click',async()=>{
    try {
      const data=await getData(),l=data.leads.find(l=>l.id===b.dataset.copyMessage);
      const saved=JSON.parse(localStorage.getItem('rf4-local-v1')||'null');
      if(saved && mergePrepared(saved,l,root.RF4).opposed) {toast('Opposition enregistrée : ne pas solliciter cette entreprise.');return;}
      await navigator.clipboard.writeText('Objet : Une page vitrine pour '+l.business+'\n\nBonjour,\n\n'+l.message+'\n\n[Nom légal du prestataire]\nVOLT · [Email professionnel de réponse]\n\nSource professionnelle : '+l.source+'\nVos coordonnées professionnelles sont utilisées pour cette proposition liée à votre activité. Vous pouvez vous opposer à toute nouvelle sollicitation en répondant « stop » et exercer vos droits à cette adresse.');
      toast('Brouillon copié. Vérifier la signature, les coordonnées et le contexte avant envoi.');
    }catch(e){toast('Copie impossible : sélectionner le texte du brouillon.');}
  }));
})(typeof globalThis!=='undefined'?globalThis:this);
