const hero=document.querySelector('#hero');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const world=document.querySelector('.orbit-world');
let rotX=0, rotY=0, dragging=false, lastX=0, lastY=0, dragPointer=null;
function renderRotation(){world.style.setProperty('--rx',`${rotX}deg`);world.style.setProperty('--ry',`${rotY}deg`)}
world.addEventListener('pointerdown',e=>{if(e.button!==0)return;dragging=true;dragPointer=e.pointerId;lastX=e.clientX;lastY=e.clientY;world.setPointerCapture(e.pointerId);world.classList.add('dragging');if(e.pointerType==='mouse')e.preventDefault()});
world.addEventListener('pointermove',e=>{if(!dragging||e.pointerId!==dragPointer)return;rotY=Math.max(-55,Math.min(55,rotY+(e.clientX-lastX)*.28));rotX=Math.max(-24,Math.min(24,rotX-(e.clientY-lastY)*.18));lastX=e.clientX;lastY=e.clientY;renderRotation()});
function finishRotation(e){if(e.pointerId!==dragPointer)return;dragging=false;world.classList.remove('dragging');if(world.hasPointerCapture(e.pointerId))world.releasePointerCapture(e.pointerId);dragPointer=null}
world.addEventListener('pointerup',finishRotation);world.addEventListener('pointercancel',finishRotation);world.addEventListener('lostpointercapture',()=>{dragging=false;world.classList.remove('dragging')});
world.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;e.preventDefault();if(e.key==='Home'){rotX=rotY=0}else{rotY=Math.max(-55,Math.min(55,rotY+(e.key==='ArrowRight'?5:e.key==='ArrowLeft'?-5:0)));rotX=Math.max(-24,Math.min(24,rotX+(e.key==='ArrowDown'?4:e.key==='ArrowUp'?-4:0)))}renderRotation()});
const menu=document.querySelector('#mobile-menu'),menuButton=document.querySelector('.menu-toggle');const navigationLinks=document.querySelector(".nav-links");
menu.replaceChildren(...[...navigationLinks.querySelectorAll("a")].map(link=>link.cloneNode(true)));
menuButton.addEventListener('click',()=>{menu.hidden=!menu.hidden;menuButton.setAttribute('aria-expanded',String(!menu.hidden));menuButton.textContent=menu.hidden?'選單':'關閉'});
menu.addEventListener('click',e=>{if(e.target.closest('a')){menu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.textContent='選單'}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){menu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.textContent='選單';menuButton.focus()}});
const cats=[...document.querySelectorAll('#photography .photo-category')],filters=document.createElement('div');filters.className='photo-filters';filters.setAttribute('aria-label','攝影作品分類');
const labels=['全部作品','時裝週','現場紀錄','音樂','日常','人像'];
labels.forEach((label,i)=>{const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-pressed',String(i===0));b.addEventListener('click',()=>{filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cats.forEach((c,j)=>c.hidden=i!==0&&j!==i-1)});filters.append(b)});document.querySelector('#photography .photo-max').before(filters);
const pictures=[...document.querySelectorAll('.photo-item img,.filter-shot img')],dialog=document.querySelector('#lightbox'),large=document.querySelector('#large-photo');let current=0;
function showPhoto(index){current=(index+pictures.length)%pictures.length;large.src=pictures[current].src;large.alt=pictures[current].alt;document.querySelector('#photo-caption').textContent=large.alt;document.querySelector('#photo-count').textContent=`${current+1} / ${pictures.length}`}
pictures.forEach((img,index)=>{const p=img.parentElement;p.setAttribute('role','button');p.tabIndex=0;p.setAttribute('aria-label',`放大${img.alt}`);const open=()=>{showPhoto(index);dialog.showModal();document.body.style.overflow='hidden'};p.addEventListener('click',open);p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});
document.querySelector('#close-photo').onclick=()=>dialog.close();document.querySelector('#prev-photo').onclick=()=>showPhoto(current-1);document.querySelector('#next-photo').onclick=()=>showPhoto(current+1);dialog.addEventListener('close',()=>document.body.style.overflow='');dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')showPhoto(current+1);if(e.key==='ArrowLeft')showPhoto(current-1)});
document.querySelectorAll('.tl-group').forEach((group,i)=>{const d=document.createElement('details'),summary=document.createElement('summary');summary.className='tl-year';summary.textContent=group.querySelector('.tl-year').textContent;d.className='tl-group';d.open=i<2;d.append(summary,group.querySelector('.tl-items'));group.replaceWith(d)});
const progress=document.querySelector('.reading-progress');addEventListener('scroll',()=>{const total=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${total>0?scrollY/total*100:0}%`},{passive:true});
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('.nav-links a').forEach(a=>{const active=a.hash===`#${e.target.id}`;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}})},{rootMargin:'-20% 0px -60% 0px'});document.querySelectorAll('section').forEach(s=>observer.observe(s));
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');reveal.unobserve(e.target)}}),{threshold:.07});if(!reduced.matches)document.querySelectorAll('.about-grid,.photo-category,.yt-layout,.filter-layout,.podcast-layout').forEach(x=>reveal.observe(x));
document.querySelectorAll('img').forEach(img=>{if(img.src.includes('ytimg.com')&&img.src.includes('maxresdefault'))img.addEventListener('error',()=>{if(img.src.includes('maxresdefault'))img.src=img.src.replace('maxresdefault','hqdefault')},{once:true})});


// Discourage casual copying and dragging of page content.
["contextmenu", "copy", "cut", "dragstart", "selectstart"].forEach((type) => {
  document.addEventListener(type, (event) => event.preventDefault(), { capture: true });
});
document.addEventListener(
  "keydown",
  (event) => {
    if ((event.ctrlKey || event.metaKey) && ["a", "c", "x", "s"].includes(event.key.toLowerCase())) {
      event.preventDefault();
    }
  },
  { capture: true },
);
