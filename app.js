const menuBtn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
menuBtn?.addEventListener('click',()=>nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
const search=document.getElementById('search'),tiles=[...document.querySelectorAll('.tile')],empty=document.getElementById('empty');
search?.addEventListener('input',()=>{const q=search.value.trim().toLocaleLowerCase('es');let n=0;tiles.forEach(t=>{const ok=(t.innerText+' '+t.dataset.search).toLocaleLowerCase('es').includes(q);t.hidden=!ok;if(ok)n++});empty.hidden=n!==0});
const title=document.getElementById('postTitle'),category=document.getElementById('postCategory'),body=document.getElementById('postText'),status=document.getElementById('adminStatus'),drafts=document.getElementById('drafts');
function renderDrafts(){const list=JSON.parse(localStorage.getItem('tc_drafts')||'[]');drafts.innerHTML=list.length?'<h3>Borradores guardados en este teléfono</h3>'+list.map(x=>`<div class="draft"><b>${escapeHtml(x.title)}</b> · ${escapeHtml(x.category)}<p>${escapeHtml(x.body)}</p></div>`).join(''):'<p class="note">Todavía no hay borradores.</p>'}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
document.getElementById('savePost')?.addEventListener('click',()=>{if(!title.value.trim()||!body.value.trim()){status.textContent='Escribe un título y un contenido.';return}const list=JSON.parse(localStorage.getItem('tc_drafts')||'[]');list.unshift({title:title.value.trim(),category:category.value,body:body.value.trim(),date:new Date().toISOString()});localStorage.setItem('tc_drafts',JSON.stringify(list));title.value='';body.value='';status.textContent='Borrador guardado en este navegador.';renderDrafts()});
renderDrafts();