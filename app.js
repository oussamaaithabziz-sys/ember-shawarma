const items = [{"id": "classic", "name": "The Original", "category": "Wraps", "price": 49, "tag": "THE SIGNATURE", "description": "Flame-roasted chicken, garlic toum, crunchy pickles. Wrapped in warm, toasted flatbread.", "image": "wrap.webp"}, {"id": "fire", "name": "The Firestarter", "category": "Wraps", "price": 55, "tag": "SOME LIKE IT HOT", "description": "Our signature chicken, smoky harissa, pickled chillies and a generous drizzle of toum.", "image": "wrap.webp"}, {"id": "feast", "name": "The Ember Box", "category": "Boxes", "price": 79, "tag": "A LITTLE OF EVERYTHING", "description": "A sliced classic wrap, golden fries, crunchy pickles and your choice of two sauces.", "image": "wrap.webp"}, {"id": "bowl", "name": "Off the Skewer", "category": "Bowls", "price": 65, "tag": "ALL THE GOOD STUFF", "description": "Roasted chicken, fragrant rice, fresh chopped salad, pickles and tahini.", "image": "spit.webp"}, {"id": "fries", "name": "Loaded Ember Fries", "category": "Sides", "price": 29, "tag": "ON THE SIDE", "description": "Crisp fries with smoky paprika, garlic sauce and fresh parsley.", "image": null}, {"id": "sauce", "name": "The Sauce Trio", "category": "Sides", "price": 15, "tag": "DIP. REPEAT.", "description": "Creamy garlic toum, nutty tahini and our fiery house harissa.", "image": null}];
const money = value => `${value} MAD`;
let basket = {};
const grid = document.querySelector('#menu-grid');
function render(category = 'All') {
 grid.innerHTML = items.filter(p => category === 'All' || p.category === category).map(p => `<article class="food-card"><button class="food-visual ${p.id}" data-detail="${p.id}" aria-label="View ${p.name}">${p.image ? `<img src="assets/${p.image}" alt="${p.category === 'Bowls' ? 'Roasted shawarma on the skewer' : 'Toasted chicken shawarma wrap'}" loading="lazy" width="600" height="400">` : `<span class="food-type">${p.id === 'fries' ? 'SIDE<br>OBSESSION.' : 'DIP.<br>REPEAT.'}</span>`}<span class="card-tag">${p.tag}</span></button><div class="food-info"><div><h3><button data-detail="${p.id}">${p.name}</button></h3><p>${p.description}</p></div><div class="card-bottom"><span>${money(p.price)}</span><button class="add" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div></div></article>`).join('');
}
render();
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
 document.querySelectorAll('[data-filter]').forEach(b => {b.classList.remove('active'); b.setAttribute('aria-pressed','false')});
 button.classList.add('active'); button.setAttribute('aria-pressed','true'); render(button.dataset.filter);
}));
const dialog = document.querySelector('#bag');
const detail = document.querySelector('#detail');
let noticeTimer;
function updateBag() {
 const count = Object.values(basket).reduce((a,b)=>a+b,0);
 document.querySelectorAll('.bag-count').forEach(el=>el.textContent=count);
 document.querySelector('#bag-items').innerHTML = Object.entries(basket).map(([id,qty])=>{const p=items.find(p=>p.id===id); return `<div class="bag-row"><div><h3>${p.name}</h3><span>${money(p.price)}</span></div><div class="quantity"><button data-minus="${id}" aria-label="Remove one ${p.name}">−</button><span>${qty}</span><button data-add="${id}" aria-label="Add one ${p.name}">+</button></div></div>`}).join('') || '<p class="empty">Your next obsession is waiting.<br>Add something delicious from the menu.</p>';
 document.querySelector('#total').textContent=money(Object.entries(basket).reduce((sum,[id,qty])=>sum+items.find(p=>p.id===id).price*qty,0));
 document.querySelector('#checkout').disabled=count===0;
}
document.addEventListener('click', event => {
 const add=event.target.closest('[data-add]'); const minus=event.target.closest('[data-minus]'); const product=event.target.closest('[data-detail]');
 if(add){const id=add.dataset.add; basket[id]=(basket[id]||0)+1; updateBag(); const toast=document.querySelector('#toast'); toast.textContent=`${items.find(p=>p.id===id).name} added to your bag`; toast.classList.add('visible'); clearTimeout(noticeTimer); noticeTimer=setTimeout(()=>toast.classList.remove('visible'),2200)}
 if(minus){const id=minus.dataset.minus; if(--basket[id]<=0)delete basket[id]; updateBag()}
 if(product){const p=items.find(p=>p.id===product.dataset.detail); document.querySelector('#detail-content').innerHTML=`${p.image?`<img src="assets/${p.image}" alt="Shawarma food presentation" width="600" height="400">`:''}<p class="eyebrow">${p.tag}</p><h2 id="detail-title">${p.name}</h2><p>${p.description}</p><p class="allergens">Contains or may contain wheat, sesame and dairy. Demo menu; no food orders are fulfilled.</p><button class="button" data-add="${p.id}">Add to bag · ${money(p.price)}</button>`; detail.showModal()}
});
document.querySelectorAll('[data-open-bag]').forEach(b=>b.addEventListener('click',()=>{updateBag();dialog.showModal()}));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
document.querySelector('#checkout').addEventListener('click',()=>{basket={};updateBag();document.querySelector('#bag-items').innerHTML='<div class="success"><span>✓</span><h3>That was a delicious demo.</h3><p>No payment was taken and no order was placed. This experience was designed & built by Oussama.</p></div>'});
const toggle=document.querySelector('#nav-toggle');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));document.querySelector('#nav-links').classList.toggle('open',open)});
document.querySelectorAll('#nav-links a').forEach(a=>a.addEventListener('click',()=>{toggle.setAttribute('aria-expanded','false');document.querySelector('#nav-links').classList.remove('open')}));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && document.body.classList.contains('premium')) {
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(e=>{e.classList.add('will-reveal');observer.observe(e)});
 const story=document.querySelector('.story');
 let ticking=false;
 addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(()=>{const rect=story.getBoundingClientRect();const progress=Math.max(0,Math.min(1,-rect.top/(story.offsetHeight-innerHeight)));story.style.setProperty('--progress',progress);document.querySelectorAll('.story-step').forEach((s,i)=>s.classList.toggle('current', i===(progress<.45?0:1)));ticking=false});ticking=true}},{passive:true});
}
updateBag();
