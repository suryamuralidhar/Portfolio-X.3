(() => {
 const modal=document.getElementById('renderModal'),openButton=document.getElementById('openRenders'),closeButton=document.getElementById('closeRenders'),grid=document.getElementById('renderGallery'),title=document.getElementById('renderModalTitle'),description=document.getElementById('renderModalDescription'),empty=document.getElementById('renderEmpty'),back=document.getElementById('renderBack'),tabs=[...document.querySelectorAll('.render-tab')];
 if(!modal||!openButton||!closeButton||!grid||!title||!empty||!back)return;
 const projects=window.SURYA_RENDER_PROJECTS||[];let category='interior',activeProject=null,previousFocus=null,activeIndex=0,lightbox=null,projectLoadToken=0;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function ensureLightbox(){
  if(lightbox)return;
  lightbox=document.createElement('div');lightbox.className='render-lightbox';lightbox.id='renderLightbox';lightbox.setAttribute('role','dialog');lightbox.setAttribute('aria-modal','true');lightbox.setAttribute('aria-label','Render image viewer');lightbox.setAttribute('aria-hidden','true');
  lightbox.innerHTML='<button class="render-lightbox-close" type="button" aria-label="Close image viewer">×</button><button class="render-lightbox-nav render-lightbox-prev" type="button" aria-label="Previous render">‹</button><div class="render-lightbox-loading" aria-live="polite">Loading render…</div><figure class="render-lightbox-figure"><img class="render-lightbox-image" alt=""><figcaption class="render-lightbox-caption"></figcaption></figure><button class="render-lightbox-nav render-lightbox-next" type="button" aria-label="Next render">›</button><div class="render-lightbox-count" aria-live="polite"></div>';
  document.body.appendChild(lightbox);
  lightbox.querySelector('.render-lightbox-close').addEventListener('click',closeLightbox);
  lightbox.querySelector('.render-lightbox-prev').addEventListener('click',()=>moveLightbox(-1));
  lightbox.querySelector('.render-lightbox-next').addEventListener('click',()=>moveLightbox(1));
  lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
 }
 // Config contains JPG/PNG/WEBP fallbacks for each numbered render. Group them
 // by render number and keep only the first file that actually exists.
 function resolveProjectRenders(project){
  // Discover only real numbered renders. Stop at the first missing number;
  // alternate extensions are fallbacks for the same render, never extra slides.
  const extensions=['jpg','png','webp'];
  const folder=String(project.folder||'').replace(/\/$/,'');
  const check=(src)=>new Promise(resolve=>{const probe=new Image();probe.onload=()=>resolve(src);probe.onerror=()=>resolve(null);probe.src=src});
  return (async()=>{
   const found=[];
   for(let number=1;number<=200;number++){
    let src=null;
    for(const ext of extensions){src=await check(`${folder}/render-${String(number).padStart(2,'0')}.${ext}`);if(src)break;}
    if(!src)break;
    found.push({src,title:`Render ${number}`});
   }
   return found;
  })();
 }
 function lightboxRenders(){return activeProject?._availableRenders||[]}
 function updateLightbox(){const list=lightboxRenders();if(!list.length)return;activeIndex=Math.max(0,Math.min(activeIndex,list.length-1));const item=list[activeIndex];const img=lightbox.querySelector('.render-lightbox-image');lightbox.querySelector('.render-lightbox-loading').hidden=false;img.classList.remove('is-loaded');img.onload=()=>{img.classList.add('is-loaded');lightbox.querySelector('.render-lightbox-loading').hidden=true};img.onerror=()=>{lightbox.querySelector('.render-lightbox-loading').textContent='This render could not be loaded.'};img.src=item.src;img.alt=item.title||`${activeProject.title} render ${activeIndex+1}`;lightbox.querySelector('.render-lightbox-caption').textContent=item.title||`Render ${activeIndex+1}`;lightbox.querySelector('.render-lightbox-count').textContent=`${activeIndex+1} / ${list.length}`;lightbox.querySelector('.render-lightbox-prev').disabled=activeIndex===0;lightbox.querySelector('.render-lightbox-next').disabled=activeIndex===list.length-1}
 function openLightbox(index){ensureLightbox();activeIndex=index;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.classList.add('render-lightbox-open');lightbox.querySelector('.render-lightbox-loading').hidden=false;lightbox.querySelector('.render-lightbox-loading').textContent='Loading render…';lightbox.querySelector('.render-lightbox-image').removeAttribute('src');lightbox.querySelector('.render-lightbox-close').focus();if(lightboxRenders().length)updateLightbox()}
 function closeLightbox(){if(!lightbox)return;lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.classList.remove('render-lightbox-open');if(activeProject)renderProjects()}
 // Deliberately stop at the first and last render; never wrap into another project
 // or count nonexistent JPG/PNG/WEBP alternatives as separate images.
 function moveLightbox(delta){const list=lightboxRenders(),next=activeIndex+delta;if(next<0||next>=list.length)return;activeIndex=next;updateLightbox()}
 function selectCategory(c){category=c;activeProject=null;tabs.forEach(t=>{let on=t.dataset.category===c;t.classList.toggle('is-active',on);t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1});renderProjects()}
 function renderProjects(){activeProject=null;back.hidden=true;title.textContent=category==='exterior'?'Exterior Projects':'Interior Projects';description.textContent='Choose a project to explore its renders.';const list=projects.filter(p=>p.category===category);list.forEach(p=>{if(!p._rendersPromise)p._rendersPromise=resolveProjectRenders(p)});grid.className='render-modal-grid project-grid';grid.innerHTML=list.map(p=>`<button class="project-card" type="button" data-project="${esc(p.id)}"><img src="${esc(p.cover)}" data-fallback="${esc(p.placeholder||'')}" alt="${esc(p.title)}" loading="lazy"><span class="project-card-copy"><b>${esc(p.title)}</b><small>${esc(p.description||'View project renders')}</small><em>Explore project ↗</em></span></button>`).join('');grid.querySelectorAll('img[data-fallback]').forEach(img=>img.addEventListener('error',()=>{if(img.dataset.fallback&&img.src!==new URL(img.dataset.fallback,location.href).href){img.src=img.dataset.fallback;img.dataset.fallback='';}}));empty.hidden=list.length>0;grid.hidden=list.length===0;empty.textContent='No projects have been registered in this category yet.'}
 async function openProject(p){
  const token=++projectLoadToken;activeProject=p;back.hidden=true;
  // Open the fullscreen layer immediately; resolve image files in the background.
  openLightbox(0);
  try{
   const available=await (p._rendersPromise||(p._rendersPromise=resolveProjectRenders(p)));
   if(token!==projectLoadToken||activeProject!==p||!lightbox?.classList.contains('open'))return;
   p._availableRenders=available;
   if(!available.length){lightbox.querySelector('.render-lightbox-loading').textContent='No render images found in this project yet.';lightbox.querySelector('.render-lightbox-count').textContent='';lightbox.querySelector('.render-lightbox-prev').disabled=true;lightbox.querySelector('.render-lightbox-next').disabled=true;return}
   updateLightbox();
  }catch(err){if(token===projectLoadToken)lightbox.querySelector('.render-lightbox-loading').textContent='Unable to load this project.'}
 }

 function show(){previousFocus=document.activeElement;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('gallery-open');selectCategory('interior');closeButton.focus()}
 function hide(){closeLightbox();modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('gallery-open');if(previousFocus?.focus)previousFocus.focus();else openButton.focus()}
 openButton.addEventListener('click',show);closeButton.addEventListener('click',hide);back.addEventListener('click',()=>{if(lightbox?.classList.contains('open'))closeLightbox();else renderProjects()});grid.addEventListener('click',e=>{const card=e.target.closest('[data-project]');if(card){const p=projects.find(x=>x.id===card.dataset.project);if(p)openProject(p)}});
 modal.addEventListener('click',e=>{if(e.target===modal)hide()});tabs.forEach((t,i)=>{t.addEventListener('click',()=>selectCategory(t.dataset.category));t.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const next=(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length;tabs[next].focus();selectCategory(tabs[next].dataset.category)})});document.addEventListener('keydown',e=>{if(lightbox?.classList.contains('open')){if(e.key==='Escape'){e.stopPropagation();closeLightbox()}else if(e.key==='ArrowLeft'){e.preventDefault();moveLightbox(-1)}else if(e.key==='ArrowRight'){e.preventDefault();moveLightbox(1)}return}if(e.key==='Escape'&&modal.classList.contains('open')){if(activeProject)renderProjects();else hide()}});
 selectCategory('interior');
})();
