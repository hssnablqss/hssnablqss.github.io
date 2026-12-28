/* Additional interaction layer. Keeps the original routes, data and modal logic. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const body = document.body;
  const motion = () => !reduced.matches && !body.classList.contains('motion-paused');
  const activePage = () => document.querySelector('.page.active');
  const role = document.getElementById('heroRole');
  const roles = ['Computer Science student','Software development','Machine learning & AI','Software testing'];
  let roleIndex = 0;
  let roleTimer = setInterval(() => {
    if (!motion() || document.hidden || activePage()?.id !== 'overview') return;
    roleIndex = (roleIndex + 1) % roles.length;
    role.textContent = roles[roleIndex];
    role.classList.remove('role-change');
    void role.offsetWidth;
    role.classList.add('role-change');
  }, 3000);
  document.addEventListener('pointermove', (event) => {
    if (!motion() || !fine.matches) return;
    const panel = event.target.closest('.card');
    if (panel && !panel.classList.contains('studio-hero')) {
      panel.classList.add('interactive-panel');
      const rect = panel.getBoundingClientRect();
      panel.style.setProperty('--pointer-x', (event.clientX - rect.left) + 'px');
      panel.style.setProperty('--pointer-y', (event.clientY - rect.top) + 'px');
    }
    const card = event.target.closest('.proj-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = Math.max(-.5,Math.min(.5,(event.clientX-rect.left)/rect.width-.5));
    const y = Math.max(-.5,Math.min(.5,(event.clientY-rect.top)/rect.height-.5));
    card.classList.add('pointer-tilt');
    card.style.setProperty('--rx',(-y*5)+'deg');
    card.style.setProperty('--ry',(x*5)+'deg');
  }, {passive:true});

  const timers = new Map();
  const numbers = [...document.querySelectorAll('.summary-num, .cgpa-inner strong')];
  numbers.forEach(el => el.dataset.targetValue = el.textContent.trim());
  function stopCounts() {
    numbers.forEach(el => {
      cancelAnimationFrame(timers.get(el));
      el.textContent = el.dataset.targetValue;
    });
    timers.clear();
  }
  function count(el) {
    const to = Number(el.dataset.targetValue);
    if (!Number.isFinite(to) || !motion()) return;
    cancelAnimationFrame(timers.get(el));
    const decimals = el.dataset.targetValue.includes('.') ? 2 : 0;
    const start = performance.now();
    function tick(now) {
      if (!motion() || !el.getClientRects().length) {el.textContent=el.dataset.targetValue;timers.delete(el);return;}
      const t = Math.min(1,(now-start)/650);
      const value = to*(1-Math.pow(1-t,3));
      el.textContent = value.toFixed(decimals);
      if(t<1) timers.set(el,requestAnimationFrame(tick));
      else {el.textContent=el.dataset.targetValue;timers.delete(el);}
    }
    timers.set(el,requestAnimationFrame(tick));
  }
  const seen = new WeakSet();
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting && !seen.has(entry.target)) {
        seen.add(entry.target);
        count(entry.target);
      }
    });
  },{threshold:.7}) : null;
  function enterPage() {
    stopCounts();
    const page = activePage();
    if (!page || !motion()) return;
    [...page.querySelectorAll('.card')].slice(0,12).forEach((panel,index)=>{
      panel.classList.remove('panel-enter');
      panel.style.setProperty('--panel-delay',Math.min(index*65,325)+'ms');
      void panel.offsetWidth;
      panel.classList.add('panel-enter');
    });
    page.querySelectorAll('.summary-num,.cgpa-inner strong').forEach(el => {
      if(observer){observer.unobserve(el);seen.delete(el);observer.observe(el);}
      else count(el);
    });
  }
  document.getElementById('motionBtn').addEventListener('click', () => {
    if (!motion()) {stopCounts();role.textContent=roles[0];role.classList.remove('role-change');}
  });
  reduced.addEventListener?.('change', () => {if(!motion())stopCounts();});
  document.querySelectorAll('[data-gpa-note]').forEach(button => {
    function select(){
      document.querySelectorAll('[data-gpa-note]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
      document.getElementById('gpaNote').textContent=button.dataset.gpaNote;
    }
    button.addEventListener('click',select);
    button.addEventListener('focus',select);
  });
  window.addEventListener('hashchange', enterPage);
  // Keep the introduction readable on first visit; reveal panels when the splash exits.
  const splash = document.getElementById('splash');
  if (splash.hidden) enterPage();
  else {
    const watch = new MutationObserver(() => {
      if(splash.hidden){watch.disconnect();enterPage();}
    });
    watch.observe(splash,{attributes:true,attributeFilter:['hidden']});
  }
})();
