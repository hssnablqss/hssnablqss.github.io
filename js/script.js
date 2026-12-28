
(()=>{
const $=id=>document.getElementById(id);
const splash=$('splash');
let splashDone=false,splashTimer;
function finishSplash(){if(splashDone)return;splashDone=true;clearTimeout(splashTimer);splash.classList.add('splash-exit');if(document.activeElement===$('splashSkip'))$('dashboardMain').focus({preventScroll:true});setTimeout(()=>splash.hidden=true,760);}
if(matchMedia('(prefers-reduced-motion: reduce)').matches){splash.hidden=true;splashDone=true;}else{
 [...'Husna Balqis Wan Yusoff'].forEach((ch,i)=>{const span=document.createElement('span');span.textContent=ch===' '?'\u00a0':ch;span.setAttribute('aria-hidden','true');span.style.animationDelay=(i*45)+'ms';$('splashMark').append(span);});
 $('splashSkip').addEventListener('click',finishSplash);splashTimer=setTimeout(finishSplash,1500);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!splashDone)finishSplash();});
}

const navLinks=[...document.querySelectorAll('.nav-link')];
const pages=[...document.querySelectorAll('.page')];
const titles={overview:'Overview',about:'About me',experience:'Experience',projects:'Projects',skills:'Technical skills',gallery:'Gallery & achievements',contact:'Contact'};
function menu(open){$('sidebar').classList.toggle('open',open);$('scrim').classList.toggle('show',open);$('menuBtn').setAttribute('aria-expanded',String(open));$('menuBtn').setAttribute('aria-label',open?'Close menu':'Open menu');}
$('menuBtn').addEventListener('click',()=>menu(!$('sidebar').classList.contains('open')));$('scrim').addEventListener('click',()=>menu(false));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('sidebar').classList.contains('open')){menu(false);$('menuBtn').focus();}});
function route(){const route=location.hash.slice(1);if(route==='dashboardMain')return;const key=Object.prototype.hasOwnProperty.call(titles,route)?route:'about';pages.forEach(p=>{p.hidden=p.id!==key;p.classList.toggle('active',p.id===key);});navLinks.forEach(a=>{const active=a.hash==='#'+key;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});$('breadcrumb').textContent=titles[key];document.title=titles[key]+' — Husna Balqis Wan Yusoff';menu(false);window.scrollTo(0,0);}
window.addEventListener('hashchange',route);window.addEventListener('resize',()=>{if(innerWidth>850)menu(false);});route();
let theme='dark';try{theme=localStorage.getItem('husna-dashboard-theme-arcade')||'dark';}catch{}
function applyTheme(){const dark=theme==='dark';document.body.classList.toggle('dark',dark);$('themeBtn').textContent=dark?'☀':'☾';$('themeBtn').setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');}
$('themeBtn').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';try{localStorage.setItem('husna-dashboard-theme-arcade',theme);}catch{}applyTheme();});applyTheme();
// Profile and links are configured in js/data.js.
const profile=window.PORTFOLIO_DATA;
 
document.querySelectorAll('[data-profile-photo]').forEach(img=>{
  img.addEventListener('load',()=>img.hidden=false);
  img.addEventListener('error',()=>img.hidden=true);
  if(img.getAttribute('src')!==profile.profilePhoto) img.src=profile.profilePhoto;
  if(img.complete) img.hidden=!img.naturalWidth;
});
document.querySelectorAll('[data-resume-link]').forEach(a=>a.href=profile.resumePath);
document.querySelectorAll('[data-contact-email]').forEach(a=>a.href='mailto:'+profile.email);
document.querySelectorAll('[data-github-link]').forEach(a=>a.href=profile.githubUrl);
document.querySelectorAll('[data-linkedin-link]').forEach(a=>a.href=profile.linkedInUrl);
const projects=window.PORTFOLIO_DATA.projects;
const skills=window.PORTFOLIO_DATA.skills;
const gallery=window.PORTFOLIO_DATA.gallery;
function E(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function image(src,alt){const img=E('img');img.alt=alt;img.loading='lazy';img.draggable=false;img.addEventListener('error',()=>img.hidden=true);img.src=src;return img;}
function tags(values){const n=E('div','proj-tags');values.forEach(t=>n.append(E('span','tag',t)));return n;}
function projectCard(p,i){
 const b=E('button','proj-card');b.type='button';b.dataset.category=p.category;b.setAttribute('aria-label','View '+p.name);
 const visual=E('div','proj-visual');visual.append(E('span','project-letter',p.letter),image(p.img,p.name+' screenshot'));
 const body=E('div','proj-body');body.append(E('span','proj-category',p.category),E('div','proj-name',p.name),E('p','proj-desc',p.desc),tags(p.tags));const action=E('div','proj-action');action.append(E('span','','View project'),E('span','','↗'));body.append(action);b.append(visual,body);createLaptopPreview(p, b, visual);

b.onclick=()=>openDetail('project',i);return b;
}
projects.slice(0,2).forEach((p,i)=>$('featuredGrid').append(projectCard(p,i)));$('projectCount').textContent=projects.length;$('skillCount').textContent=skills.length;
$('featuredSkills').replaceChildren();
const skillLevels = {
    "Python": 4,
    "C++": 3,
    "HTML & CSS": 4,
    "JavaScript": 3,
    "MySQL": 4,
    "Scikit-learn": 3,
    "Pandas & NumPy": 3,
    "Streamlit": 4
};
skills.slice(0, 8).forEach(s => {
    const level = skillLevels[s[0]] || 0;
    const row = E('div', 'skill-level-row');
    const name = E('span', 'skill-name', s[0]);
    const dots = E('div', 'skill-dots');

    for (let i = 1; i <= 5; i++) {
        dots.append(E('span', 
            i <= level ? 'skill-dot filled' : 'skill-dot'
        ));
    }

    row.append(name, dots, E('span', 'skill-rating', level + '/5'));
    $('featuredSkills').append(row);
});
function galleryThumb(item,i,mini=false){const b=E('button',mini?'':'gallery-card');b.type='button';b.setAttribute('aria-label','View '+item.label);const thumb=mini?b:E('div','gallery-thumb');thumb.append(E('span','',item.type==='Certificate'?'▤':'▧'),image(item.img,item.label));if(!mini){const cap=E('div','gallery-caption');cap.append(E('small','',item.type),E('strong','',item.label));b.append(thumb,cap);}b.onclick=()=>openDetail('gallery',i);return b;}
gallery.slice(0,3).forEach((item,i)=>$('miniGallery').append(galleryThumb(item,i,true)));
function filters(container,values,onChange){let active='All';values.forEach(v=>{const b=E('button','filter'+(v===active?' active':''),v);b.type='button';b.setAttribute('aria-pressed',String(v===active));b.onclick=()=>{active=v;[...container.children].forEach(n=>{n.classList.toggle('active',n===b);n.setAttribute('aria-pressed',String(n===b));});onChange(active);};container.append(b);});}
let projectFilter='All';function renderProjects(){const q=$('projectSearch').value.trim().toLowerCase();$('projGrid').replaceChildren();let count=0;projects.forEach((p,i)=>{if((projectFilter==='All'||p.category===projectFilter)&&[p.name,p.desc,...p.tags,p.category].join(' ').toLowerCase().includes(q)){$('projGrid').append(projectCard(p,i));count++;}});$('emptyProjects').hidden=!!count;}
filters($('projectFilters'),['All',...new Set(projects.map(p=>p.category))],v=>{projectFilter=v;renderProjects();});$('projectSearch').addEventListener('input',renderProjects);renderProjects();
function renderSkills(category = 'All') {
    $('skillsGrid').replaceChildren();

    skills.filter(s =>
        category === 'All' || s[1] === category
    ).forEach(s => {

        const card = E('article', 'card skill-card');
        const level = s[3] ?? 0;

        card.append(E('strong', '', s[0]));

        const dots = E('div', 'skill-dots');

        for (let i = 1; i <= 5; i++) {
            dots.append(E('span',
                i <= level ? 'dot filled' : 'dot'
            ));
        }

        dots.append(E('small', 'level-text',
            s[3] == null ? 'Not rated' : level + '/5'
        ));

        card.append(dots);
        $('skillsGrid').append(card);
    });
}
filters($('skillFilters'),['All',...new Set(skills.map(s=>s[1]))],renderSkills);renderSkills();
function renderGallery(category='All'){$('galleryGrid').replaceChildren();gallery.forEach((g,i)=>{if(category==='All'||g.type===category)$('galleryGrid').append(galleryThumb(g,i));});}
filters($('galleryFilters'),['All','Photo','Certificate'],renderGallery);renderGallery();
let kind='project',index=0,focusBefore=null;
function stopMedia(){
  $('detailBody').querySelectorAll('video').forEach(v=>{
    v.dataset.disposed='true';
    v.pause();
    v.removeAttribute('src');
    v.load();
  });
}
function renderDetail(){
  stopMedia();
  const list=kind==='project'?projects:gallery;
  index=(index+list.length)%list.length;
  const item=list[index], title=kind==='project'?item.name:item.label;
  $('detailTitle').textContent=title;
  $('detailCount').textContent=(index+1)+' / '+list.length;
  $('detailPrev').setAttribute('aria-label','Previous '+(kind==='project'?'project':'gallery item'));
  $('detailNext').setAttribute('aria-label','Next '+(kind==='project'?'project':'gallery item'));
  const body=$('detailBody'),zoom=$('mediaZoom');
  body.replaceChildren();

  // The original cover image remains the default; optional extra screenshots can be added in data.js.
  const screenshots=[...new Set([item.img,...(Array.isArray(item.screenshots)?item.screenshots:[])].filter(src=>typeof src==='string'&&src.trim()))];
  let shotIndex=0,mode='image';
  let imageTab=null,videoTab=null;
  const preview=E('div','project-preview');
  const media=E('div','modal-media');
  const thumbs=E('div','preview-thumbnails');
  const resetZoom=()=>{
    media.classList.remove('is-zoomed');
    media.scrollTop=0;media.scrollLeft=0;
    zoom.hidden=true;zoom.textContent='Zoom in +';
    zoom.setAttribute('aria-pressed','false');
    zoom.onclick=null;
  };

  function showScreenshot(){
    stopMedia();
    mode='image';
    media.classList.remove('video-preview');
    resetZoom();
    media.replaceChildren();
    const fallback=E('span','preview-state','Loading screenshot…');
    fallback.setAttribute('role','status');
    media.append(fallback);
    if(!screenshots.length){fallback.textContent='Screenshot not available yet.';return;}
    const img=E('img');
    img.alt=title+' — screenshot '+(shotIndex+1);
    img.loading='eager';
    img.draggable=false;
    img.hidden=true;
    const toggleZoom=()=>{
      if(img.hidden||!media.contains(img))return;
      const on=media.classList.toggle('is-zoomed');
      zoom.textContent=on?'Zoom out −':'Zoom in +';
      zoom.setAttribute('aria-pressed',String(on));
      if(on)requestAnimationFrame(()=>{
        if(!media.classList.contains('is-zoomed'))return;
        media.scrollLeft=(media.scrollWidth-media.clientWidth)/2;
        media.scrollTop=(media.scrollHeight-media.clientHeight)/2;
      });
      else {media.scrollTop=0;media.scrollLeft=0;}
    };
    zoom.onclick=toggleZoom;
    img.addEventListener('load',()=>{
      if(!media.contains(img))return;
      img.hidden=false;fallback.hidden=true;zoom.hidden=false;
    });
    img.addEventListener('error',()=>{
      if(!media.contains(img))return;
      img.hidden=true;fallback.hidden=false;
      fallback.textContent='Screenshot not available yet.';
      resetZoom();
    });
    img.addEventListener('click',()=>{if(!media.classList.contains('is-zoomed'))toggleZoom();});
    // Drag the enlarged screenshot with a mouse; touch users can scroll naturally.
    let drag=null;
    img.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='mouse'||e.button!==0||!media.classList.contains('is-zoomed'))return;
      e.preventDefault();
      drag={x:e.clientX,y:e.clientY,left:media.scrollLeft,top:media.scrollTop};
      img.setPointerCapture(e.pointerId);
    });
    img.addEventListener('pointermove',e=>{
      if(!drag)return;
      media.scrollLeft=drag.left-(e.clientX-drag.x);
      media.scrollTop=drag.top-(e.clientY-drag.y);
    });
    const stopDrag=()=>{drag=null;};
    img.addEventListener('pointerup',stopDrag);
    img.addEventListener('pointercancel',stopDrag);
    img.addEventListener('lostpointercapture',stopDrag);
    media.append(img);
    img.src=screenshots[shotIndex];
    [...thumbs.querySelectorAll('button')].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===shotIndex)));
  }

  function showVideo(){
    stopMedia();
    mode='video';
    resetZoom();
    media.classList.add('video-preview');
    media.replaceChildren();
    const status=E('div','preview-state video-status');
    status.setAttribute('role','status');
    const message=E('strong','','Loading video…');
    const hint=E('span','','');
    status.append(message,hint);
    media.append(status);
    if(!item.video){message.textContent='Video preview not available yet.';hint.textContent='You can still explore the screenshots.';return;}
    const video=E('video');
    video.controls=true;
    video.playsInline=true;
    video.preload='metadata';
    video.hidden=true;
    video.setAttribute('aria-label',title+' video demonstration');
    if(item.img)video.poster=item.img;
    const current=()=>media.contains(video)&&mode==='video'&&video.dataset.disposed!=='true';
    const ready=()=>{
      if(!current())return;
      video.hidden=false;status.hidden=true;
    };
    const unavailable=()=>{
      if(!current())return;
      video.hidden=true;status.hidden=false;
      message.textContent='Video preview not available yet.';
      hint.textContent='You can still explore the screenshots.';
    };
    video.addEventListener('loadedmetadata',ready);
    video.addEventListener('error',unavailable);
    media.append(video);
    video.src=item.video;
    video.load();
  }

  function selectMode(next){
    if(imageTab)imageTab.setAttribute('aria-pressed',String(next==='image'));
    if(videoTab)videoTab.setAttribute('aria-pressed',String(next==='video'));
    thumbs.hidden=next!=='image'||screenshots.length<2;
    if(next==='video')showVideo();else showScreenshot();
  }
  if(kind==='project'){
    const toolbar=E('div','preview-toolbar');
    const modes=E('div','preview-modes');
    modes.setAttribute('role','group');modes.setAttribute('aria-label','Project preview type');
    imageTab=E('button','preview-tab','Screenshots');imageTab.type='button';
    imageTab.setAttribute('aria-pressed','true');
    imageTab.onclick=()=>selectMode('image');
    modes.append(imageTab);
    if(item.video){
      videoTab=E('button','preview-tab','▶ Video demo');videoTab.type='button';
      videoTab.setAttribute('aria-pressed','false');
      videoTab.onclick=()=>selectMode('video');
      modes.append(videoTab);
    }
    toolbar.append(modes);
    if(typeof item.previewUrl==='string'&&/^https?:\/\//i.test(item.previewUrl)){
      const live=E('a','preview-live','Open live demo ↗');
      live.href=item.previewUrl;live.target='_blank';live.rel='noopener noreferrer';
      toolbar.append(live);
    }
    preview.append(toolbar);
  }
  if(screenshots.length>1){
    screenshots.forEach((src,i)=>{
      const button=E('button','preview-thumb');button.type='button';
      button.setAttribute('aria-label','View screenshot '+(i+1));
      button.setAttribute('aria-pressed',String(i===0));
      const thumb=image(src,'');thumb.loading='lazy';
      button.append(thumb,E('span','preview-thumb-number',String(i+1)));
      button.onclick=()=>{shotIndex=i;selectMode('image');};
      thumbs.append(button);
    });
  }
  preview.append(media,thumbs);
  body.append(preview);
  selectMode('image');
  if (kind === 'project') {

    body.append(
        E(
            'p',
            'modal-content-text',
            window.PORTFOLIO_DATA.caseStudies?.[item.letter]?.overview
                || item.desc
        ),
        tags(item.tags)
    );

    const info = window.PORTFOLIO_DATA.caseStudies?.[item.letter];

    if (info) {

        const study = E('details', 'project-case-study');
        study.open = true;

        const heading = E(
            'summary',
            'case-study-heading',
            'Project Case Study'
        );

        const grid = E('div', 'case-study-grid');

        const sections = [
            ['Why I Built This', info.problem],
            ['Key Features', info.features],
            ['My Contribution', info.contribution],
            ['What I Learned', info.learning]
        ].filter(([, description]) => description);

        sections.forEach(([label, description]) => {

            const card = E('div', 'case-study-card');

            card.append(
                E('h3', '', label),
                E('p', '', description)
            );

            grid.append(card);
        });

        study.append(heading, grid);
        body.append(study);
    }
}
  else body.append(E('p','modal-content-text',item.type+' · '+item.label));
  $('detailModal').querySelector('.dialog').scrollTop=0;
}
function openDetail(type,i){
  focusBefore=document.activeElement;kind=type;index=i;
  $('detailModal').hidden=false;document.body.classList.add('modal-open');
  renderDetail();$('closeDetail').focus();
}
function closeDetail(){
  stopMedia();$('detailModal').hidden=true;
  document.body.classList.remove('modal-open');
  if(focusBefore?.isConnected)focusBefore.focus();
}
$('closeDetail').onclick=closeDetail;
$('detailPrev').onclick=()=>{index--;renderDetail();};
$('detailNext').onclick=()=>{index++;renderDetail();};
$('detailModal').addEventListener('click',e=>{if(e.target===$('detailModal'))closeDetail();});
document.addEventListener('keydown',e=>{
  if($('detailModal').hidden)return;
  if(e.key==='Escape'){e.preventDefault();closeDetail();return;}
  const previewControl=e.target.closest?.('.project-preview');
  const isZoomed=$('detailBody').querySelector('.is-zoomed');
  if(!previewControl&&!isZoomed&&e.target.tagName!=='VIDEO'&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
    e.preventDefault();index+=e.key==='ArrowLeft'?-1:1;renderDetail();
  }
  if(e.key==='Tab'){
    const focusable=[...$('detailModal').querySelectorAll('button,a[href],video[controls]')].filter(x=>!x.disabled&&x.getClientRects().length);
    if(e.shiftKey&&document.activeElement===focusable[0]){e.preventDefault();focusable.at(-1).focus();}
    else if(!e.shiftKey&&document.activeElement===focusable.at(-1)){e.preventDefault();focusable[0].focus();}
  }
});
let swipeStart=null;
$('detailBody').addEventListener('pointerdown',e=>{
  if(kind==='gallery'&&e.target.closest('.modal-media:not(.is-zoomed)'))swipeStart={x:e.clientX,y:e.clientY};
});
$('detailBody').addEventListener('pointerup',e=>{
  if(!swipeStart)return;
  const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;swipeStart=null;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){index+=dx<0?1:-1;renderDetail();}
});
$('detailBody').addEventListener('pointercancel',()=>swipeStart=null);
if (!document.getElementById('contactForm')) return;
const keys = ['name', 'email', 'msg'];
const keys=['name','email','msg'];function error(key,message){$(key+'Field').classList.toggle('error',!!message);$(key+'Msg').textContent=message;$(key).setAttribute('aria-invalid',String(!!message));}
function check(key){const field=$(key),v=field.value.trim();const err=!v?({name:'Please enter your name.',email:'Please enter your email.',msg:'Please enter a message.'}[key]):key==='email'&&!field.validity.valid?'Please enter a valid email address.':'';error(key,err);return !err;}
keys.forEach(key=>{$(key).addEventListener('input',()=>{if($(key).getAttribute('aria-invalid')==='true')check(key);$('formStatus').textContent='';});$(key).addEventListener('blur',()=>{if($(key).value.trim())check(key);});});
$('contactForm').addEventListener('submit',e=>{e.preventDefault();const invalid=keys.filter(key=>!check(key));if(invalid.length){$('formStatus').textContent='Please fix the highlighted fields.';$(invalid[0]).focus();return;}const dest=document.querySelector('.contact-links a[href^="mailto:"]').getAttribute('href');if(dest.includes('your.email@example.com')){$('formStatus').textContent='Add your real contact email before using the form.';return;}const subject=encodeURIComponent('Project inquiry from '+$('name').value.trim());const body=encodeURIComponent($('msg').value.trim()+'\n\n— '+$('name').value.trim()+' ('+$('email').value.trim()+')');$('formStatus').textContent='Opening your email draft. Send it from your email app.';location.href=dest+'?subject='+subject+'&body='+body;});
document.querySelectorAll(
    '#contactForm input, #contactForm textarea, #contactForm button'
).forEach(el => el.disabled = true);
})();

function createLaptopPreview(project, card, visual) {

    const screenshots = Array.isArray(project.screenshots)
        ? project.screenshots.filter(Boolean)
        : [];

    if (project.video || !screenshots.length) return;

    const laptop = document.createElement('div');
    laptop.className = 'project-laptop';

    const device = document.createElement('div');
    device.className = 'laptop-device';

    const screen = document.createElement('div');
    screen.className = 'laptop-screen';

    const img = document.createElement('img');
    img.alt = project.name + ' preview';

    screen.appendChild(img);
    device.appendChild(screen);
    laptop.appendChild(device);

    let current = 0;
    let timer = null;

    const motion = () =>
        !document.body.classList.contains('motion-paused') &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches;

    img.onload = () => {
        if (!laptop.isConnected) {
            visual.appendChild(laptop);
        }
    };

    img.src = screenshots[0];

    card.addEventListener('mouseenter', () => {

        if (screenshots.length < 2 || !motion()) return;

        clearInterval(timer);

        timer = setInterval(() => {

            if (!motion() || !card.isConnected) {
                clearInterval(timer);
                return;
            }

            const next = (current + 1) % screenshots.length;

            const preload = new Image();

            preload.onload = () => {
                if (!card.matches(':hover')) return;

                current = next;

                img.classList.remove('screenshot-transition');

                img.src = screenshots[current];

                void img.offsetWidth;

                img.classList.add('screenshot-transition');
            };

            preload.src = screenshots[next];

        }, 2000);

    });

    card.addEventListener('mouseleave', () => {

        clearInterval(timer);

    });

}
