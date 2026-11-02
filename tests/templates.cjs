const assert=require('node:assert/strict');
const {models,clientPage}=require('../dist/page-templates.js');
const brief={business:'Test & atelier',job:'Services',city:'Lyon',tagline:'Un projet à votre image',about:'Description <script>alert(1)</script>',services:'Un\nDeux\nTrois\nQuatre\nCinq\nSix\nSept',email:'contact@example.com',phone:'07 49 07 23 09',legal:'Entreprise test',address:'Adresse de test',siren:'123456789',director:'Test',host:'Hébergeur test'};
assert.equal(models.length,10);
const results=new Set();
for(const m of models){
 const draft=clientPage({...brief,template:m.id,mode:'draft'});results.add(draft);
 assert.ok(draft.includes('layout-'+m.layout));assert.ok(draft.includes('CONTACT INACTIF'));assert.ok(!draft.includes('href="mailto:'));assert.ok(!draft.includes('<script>'));assert.ok(draft.includes('&lt;script&gt;'));assert.equal((draft.match(/class="service"/g)||[]).length,6);
 const live=clientPage({...brief,template:m.id,mode:'final'});assert.ok(live.includes('href="mailto:contact@example.com'));assert.ok(live.includes('tel:0749072309'));assert.ok(live.includes('Mentions légales'));assert.ok(!live.includes('CONTACT INACTIF'));assert.equal((live.match(/<h1>/g)||[]).length,1);
 const incomplete=clientPage({...brief,template:m.id,mode:'final',siren:''});assert.ok(!incomplete.includes('href="mailto:'));
}
assert.equal(results.size,10);assert.ok(clientPage({...brief,template:'invalid'}).includes('layout-split'));
console.log('10 templates: distinct outputs, escaped content, 6 services, draft/final contacts and legal guards passed.');
