
const header = document.querySelector('[data-header]');
const footer = document.querySelector('[data-footer]');
const current = location.pathname.split('/').pop() || 'index.html';
const navItems = [['Home','index.html'],['Portfolio','portfolio.html'],['Categories','categories.html'],['Services','services.html'],['About','about.html'],['FAQ','faq.html'],['Contact','contact.html']];
if(header){
  header.innerHTML = `<header class="site-header"><div class="header-inner"><a class="brand" href="index.html"><span class="brand-mark">F</span><span>FOX <span>CODE</span></span></a><button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button><nav class="nav-links">${navItems.map(([label,url])=>`<a href="${url}" class="${current===url?'active':''}">${label}</a>`).join('')}<a class="nav-cta" href="contact.html">Get a Quote ↗</a></nav></div></header>`;
  const toggle = header.querySelector('.menu-toggle'), nav = header.querySelector('.nav-links');
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
}
if(footer){
 footer.innerHTML = `<footer class="site-footer"><div class="section-wrap"><div class="footer-top"><div class="footer-brand"><a class="brand" href="index.html"><span class="brand-mark">F</span><span>FOX <span>CODE</span></span></a><p>Creative digital experiences built with purpose, clarity and a little bit of boldness.</p></div><div class="footer-links"><div><b>EXPLORE</b><a href="portfolio.html">Portfolio</a><a href="categories.html">Categories</a><a href="about.html">About us</a></div><div><b>WHAT WE DO</b><a href="services.html">Web design</a><a href="services.html">Development</a><a href="services.html">Landing pages</a></div><div><b>LET'S TALK</b><a href="contact.html">Contact</a><a href="faq.html">FAQ</a><a href="mailto:hello@foxcode.example">Email us</a></div></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Fox Code. All rights reserved.</span><span>DESIGN BEYOND LIMITS.</span></div></div></footer>`;
}
function projectCard(p){return `<a class="project-card" href="project.html?id=${p.id}"><div class="project-art" style="--c1:${p.colors[0]};--c2:${p.colors[1]}"><span class="art-number">${p.number} / 30</span><span class="art-glyph">${p.glyph}</span><span class="art-caption">FOX CODE CONCEPT</span></div><div class="project-info"><div><h3>${p.name}</h3><p>${p.category} · ${p.subtitle}</p></div><span class="round-arrow">↗</span></div></a>`}
const featured = document.getElementById('featured-projects');
if(featured && window.FOX_PROJECTS) featured.innerHTML = [1,3,6,11,16,19].map(id=>projectCard(FOX_PROJECTS[id-1])).join('');
const all = document.getElementById('all-projects');
if(all && window.FOX_PROJECTS){
 const render = filter => {const items=FOX_PROJECTS.filter(p=>filter==='All'||p.category===filter);all.innerHTML=items.map(projectCard).join('');};
 render('All');
 document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');render(btn.dataset.filter);}));
}
const categoryGrid = document.getElementById('category-grid');
if(categoryGrid && window.FOX_PROJECTS){
 const cats=[['Business','◈','Brand, architecture and professional services'],['E-commerce','▣','Online stores and shopping experiences'],['Food','♨','Restaurants, hospitality and travel'],['Education','▤','Learning and assessment platforms'],['Health','✚','Healthcare, fitness and wellness'],['Platforms','⌘','SaaS, dashboards and digital products']];
 categoryGrid.innerHTML=cats.map(([name,icon,desc])=>{const count=FOX_PROJECTS.filter(p=>p.category===name).length;return `<article class="category-card"><span class="category-icon">${icon}</span><h3>${name}</h3><p>${desc} · ${count} concepts</p><a href="portfolio.html?category=${encodeURIComponent(name)}">Explore ↗</a></article>`}).join('');
 const requested=new URLSearchParams(location.search).get('category');
 if(requested){location.href='portfolio.html#'+encodeURIComponent(requested);}
}
const detail=document.getElementById('project-detail');
if(detail && window.FOX_PROJECTS){
 const id=Number(new URLSearchParams(location.search).get('id'))||1;
 const p=FOX_PROJECTS.find(x=>x.id===id)||FOX_PROJECTS[0];
 document.title=p.name+' — Fox Code';
 detail.innerHTML=`<div class="breadcrumbs"><a href="index.html">Home</a> / <a href="portfolio.html">Portfolio</a> / ${p.name}</div><section class="detail-hero"><div><span class="eyebrow">PROJECT CONCEPT · ${p.number} / 30</span><h1>${p.name}<br><span class="accent">Experience.</span></h1><p>${p.subtitle}. A visual direction exploring how a modern, user-focused website could present this brand and its offer.</p><div class="detail-meta"><div><small>INDUSTRY</small><b>${p.category}</b></div><div><small>PROJECT TYPE</small><b>Website concept</b></div><div><small>BUILD</small><b>Front-end demo</b></div></div><a class="btn btn-primary" href="contact.html">Build something similar ↗</a></div><div class="detail-art" style="--c1:${p.colors[0]};--c2:${p.colors[1]}"><span class="art-glyph">${p.glyph}</span><span class="art-caption">FOX CODE / CONCEPT ${p.number}</span></div></section><section class="detail-content"><div><span class="eyebrow">OVERVIEW</span><h2>A concept with a clear purpose.</h2><p>This concept focuses on a strong first impression, clear information hierarchy and responsive layouts. The visual direction can be adapted to a real business after understanding its brand, content and customer needs.</p></div><div><span class="eyebrow">DEMO SCOPE</span><h2>What this concept explores.</h2><div class="tag-list"><span class="tag">Responsive UI</span><span class="tag">Visual Design</span><span class="tag">HTML</span><span class="tag">CSS</span><span class="tag">JavaScript</span><span class="tag">Front-end only</span></div><p style="margin-top:22px">This is a portfolio concept, not a production system. Backend features, authentication, payments and database integrations are not included.</p></div></section><section class="section-block"><div class="section-heading"><div><span class="eyebrow">KEEP EXPLORING</span><h2>More <span class="accent">concepts.</span></h2></div><a class="text-link" href="portfolio.html">All projects ↗</a></div><div class="project-grid">${FOX_PROJECTS.filter(x=>x.id!==p.id).slice(0,3).map(projectCard).join('')}</div></section>`;
}
const contactForm=document.getElementById('contact-form');
if(contactForm) contactForm.addEventListener('submit',e=>{
 e.preventDefault();const data=new FormData(contactForm);
 const subject=encodeURIComponent('Fox Code project inquiry — '+data.get('service'));
 const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\nProject details:\n${data.get('message')}`);
 document.getElementById('form-status').textContent='Opening your email app with the message prepared. Add your real business email before publishing.';
 location.href=`mailto:hello@foxcode.example?subject=${subject}&body=${body}`;
});
