import { PHENOMENA, symbolSvg } from '../data/content.mjs';
import { pages } from '../data/site.mjs';


/* ===== DATA + CONTENT: visible public copy editable by the developer ===== */
const CONFIG={
  publicContact:{email:'',phone:'',address:''},
  inquiryEndpoint:'', // Optional HTTPS endpoint accepting the POST payload below
  enableSubmission:false,
  privacyApproved:false,
  // Production: use anti-abuse controls, consent tracking, server validation, audit and retention policy.
};
function attachLab(){const buttons=document.querySelectorAll('[data-mode]');if(!buttons.length)return;const title=document.getElementById('labTitle'),copy=document.getElementById('labExplain'),stage=document.getElementById('labStage'),stats=document.getElementById('labMetrics');const descriptions={compute:['Compute is a connected budget.','Latency, model/runtime, power, temperature and interface flow all affect system performance.',['Input rate & timing','Processing architecture','Target-hardware benchmarks'],'core'],emc:['Boundaries shape resilience.','Coupling paths change with cabling, grounding, filtering, apertures and operating modes.',['Specified disturbance','Shielding & filtering path','Configured EMC test plan'],'guard'],heat:['Heat never stays isolated.','Package, interfaces, material stress and temperature budgets must be understood as one system.',['Ambient & duty cycle','Heat spread / package','Measurement correlation'],'flux'],lifecycle:['Compatibility must be demonstrated.','Fit, timing, power sequencing, firmware, EMC and host-system behavior define a successful transition.',['Authorized host baseline','Adapter or migration design','Host requalification'],'bridge']};const labels=['Critical input','Design focus','Evidence required'];buttons.forEach(b=>b.addEventListener('click',()=>{const m=b.dataset.mode,d=descriptions[m];const [contextTitle,contextCopy]=PHENOMENA[m];document.getElementById('labContextTitle').textContent=contextTitle;document.getElementById('labContextCopy').textContent=contextCopy;buttons.forEach(x=>x.setAttribute('aria-pressed',String(b===x)));stage.dataset.mode=m;stage.querySelector('.micro-tag').textContent='GMS / ARC · SYSTEM VIEW '+String(Object.keys(descriptions).indexOf(m)+1).padStart(2,'0');stage.querySelector('.lab-svg').innerHTML=symbolSvg(d[3]);title.textContent=d[0];copy.textContent=d[1];stats.innerHTML=d[2].map((v,i)=>`<div><strong>${labels[i]}</strong><span>${v}</span></div>`).join('')}));}
function attachForm(){const form=document.getElementById('inquiryForm');if(!form)return;const challenge=form.elements.challenge,count=document.getElementById('charCount'),status=document.getElementById('formStatus'),submit=document.getElementById('formSubmit');challenge.addEventListener('input',()=>count.textContent=challenge.value.length+' / 2000');form.addEventListener('submit',async ev=>{ev.preventDefault();if(!form.reportValidity())return;const values={};for(const k of ['name','email','organization','country','interest','stage','application','challenge'])values[k]=String(new FormData(form).get(k)||'').trim();status.textContent='';const live=CONFIG.enableSubmission===true&&CONFIG.privacyApproved===true&&/^https:\/\//.test(CONFIG.inquiryEndpoint);if(!live){const contents=['GITAMO MICROELECTRONICS SOLUTIONS','GMS / ARC — ENGINEERING INQUIRY / LOCAL DRAFT','==================================================',...Object.entries(values).map(([k,v])=>k.toUpperCase()+': '+v),'','NON-SENSITIVE DECLARATION: CONFIRMED','OFFLINE PREVIEW: This information was not transmitted.','For controlled exchanges, contact GMS through an approved process.'].join('\n');const blob=new Blob([contents],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='GMS_ARC_Engineering_Inquiry.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Inquiry brief downloaded locally. No information was sent to GMS.';return;}
 submit.disabled=true;submit.textContent='Submitting…';try{const res=await fetch(CONFIG.inquiryEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...values,nonsensitiveConfirmed:true,source:'gms-arc-website'})});if(!res.ok)throw new Error('Submission failed');status.textContent='Your non-sensitive inquiry was received. Further technical exchange requires confirmation of an approved channel.';form.reset();count.textContent='0 / 2000'}catch(e){status.textContent='The inquiry could not be sent. Please use a confirmed public contact channel.'}finally{submit.disabled=false;submit.innerHTML='Submit inquiry <span>↗</span>'}});if(CONFIG.enableSubmission&&CONFIG.privacyApproved&&/^https:\/\//.test(CONFIG.inquiryEndpoint))submit.innerHTML='Submit inquiry <span>↗</span>'}
function configureContacts(){const wrapper=document.getElementById('contactInfo');if(!wrapper)return;for(const [label,value] of [['Public email',CONFIG.publicContact.email],['Phone',CONFIG.publicContact.phone],['Public address',CONFIG.publicContact.address]]){if(!value)continue;const div=document.createElement('div');div.className='contact-slot';const strong=document.createElement('strong');strong.textContent=label;const span=document.createElement('span');span.textContent=value;div.append(strong,span);wrapper.append(div)}}
/* ===== Scroll-driven homepage hero ===== */
const hero = document.querySelector('.hero-shell');
if (hero) {
  const heroStage = hero.querySelector('.hero-stage');
  const headerShell = document.querySelector('.header-shell');
  const heroTrack = document.getElementById('heroTrack');
  const heroControls = hero.querySelector('.hero-controls');
  const heroCounter = document.getElementById('heroCounter');
  const heroSlides = [...heroTrack.querySelectorAll('.hero-slide')];
  const heroSelectors = [...document.querySelectorAll('#heroProgress button')];
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');
  const heroReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const lastHeroSlide = heroSlides.length - 1;
  let heroStep = 0;
  let activeHeroSlide = -1;
  let heroFrame = 0;

  function updateHeroScroll() {
    heroFrame = 0;
    if (!heroStep || !hero.offsetWidth) return;

    const headerHeight = headerShell.getBoundingClientRect().height;
    const progress = (headerHeight - hero.getBoundingClientRect().top) / heroStep;
    const index = Math.max(0, Math.min(lastHeroSlide, Math.round(progress)));
    if (index === activeHeroSlide) return;

    activeHeroSlide = index;
    heroTrack.style.transform = `translateX(-${index * 100}%)`;
    heroCounter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(heroSlides.length).padStart(2, '0')}`;
    heroSelectors.forEach((button, i) => {
      button.classList.toggle('active', i === index);
      button.setAttribute('aria-current', String(i === index));
    });
    if (heroTrack.contains(document.activeElement) && !heroSlides[index].contains(document.activeElement)) {
      heroSelectors[index].focus({ preventScroll: true });
    }
    heroSlides.forEach((slide, i) => {
      slide.inert = i !== index;
    });
    heroPrev.disabled = index === 0;
    heroNext.disabled = index === lastHeroSlide;
  }

  function scheduleHeroScroll() {
    if (!heroFrame && heroStep) heroFrame = requestAnimationFrame(updateHeroScroll);
  }

  function layoutHero() {
    if (!hero.offsetWidth) return;

    const headerHeight = headerShell.getBoundingClientRect().height;
    const availableHeight = Math.max(1, window.innerHeight - headerHeight);
    hero.classList.add('is-scroll-driven');
    heroControls.hidden = false;
    heroStep = Math.max(1, Math.round(availableHeight * 0.48));
    hero.style.setProperty('--hero-stage-height', `${availableHeight}px`);
    hero.style.setProperty('--hero-header-height', `${headerHeight}px`);
    hero.style.setProperty('--hero-scroll-distance', `${heroStep * (lastHeroSlide + 0.5)}px`);
    const overflow = heroSlides.map(slide => {
      const inner = slide.querySelector('.hero-inner');
      const copy = inner.querySelector('.hero-copy');
      return inner.offsetHeight > slide.clientHeight || copy.offsetHeight > slide.clientHeight;
    });
    heroSlides.forEach((slide, index) => {
      slide.classList.toggle('has-overflowing-content', overflow[index]);
    });
    scheduleHeroScroll();
  }

  function goToHeroSlide(index) {
    if (!heroStep || index < 0 || index > lastHeroSlide) return;

    const start = window.scrollY + hero.getBoundingClientRect().top - headerShell.getBoundingClientRect().height;
    window.scrollTo({ top: start + index * heroStep, behavior: heroReducedMotion.matches ? 'instant' : 'smooth' });
  }

  heroSelectors.forEach((button, index) => button.addEventListener('click', () => goToHeroSlide(index)));
  heroPrev.addEventListener('click', () => goToHeroSlide(activeHeroSlide - 1));
  heroNext.addEventListener('click', () => goToHeroSlide(activeHeroSlide + 1));
  heroStage.addEventListener('keydown', event => {
    if (!heroStep || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;

    event.preventDefault();
    goToHeroSlide(activeHeroSlide + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  window.addEventListener('scroll', scheduleHeroScroll, { passive: true });
  window.addEventListener('resize', layoutHero);
  new ResizeObserver(layoutHero).observe(headerShell);
  document.fonts.ready.then(layoutHero);
  layoutHero();

}
// Responsive navigation.
const mobileMenu=document.getElementById('mobileMenu');mobileMenu.addEventListener('click',()=>{const menu=document.getElementById('nav');menu.classList.toggle('open');mobileMenu.setAttribute('aria-expanded',String(menu.classList.contains('open')))});document.getElementById('nav').addEventListener('click',e=>{if(e.target.closest('a')){document.getElementById('nav').classList.remove('open');mobileMenu.setAttribute('aria-expanded','false')}});
document.getElementById('year').textContent = new Date().getFullYear();
attachLab();
attachForm();
configureContacts();
const interestField = document.getElementById('finterest');
const interest = new URLSearchParams(location.search).get('interest');
if (interestField && interest) {
  const options = [...interestField.options];
  const requested = interest.toLowerCase();
  const option = options.find(item => item.textContent.toLowerCase().split(' — ')[0] === requested);
  const generic = options.find(item => item.textContent === 'ARC product architecture');
  const selection = option || (requested.startsWith('arc ') ? generic : null);
  if (selection) interestField.value = selection.value;
}



function redirectLegacyBookmark() {
  if (location.pathname !== '/' || !location.hash.startsWith('#/')) return;
  const path = '/' + location.hash.slice(2).replace(/\/+$/, '');
  const legacyPath = path === '/' ? path : path + '/';
  if (pages.some(page => page.path === legacyPath)) {
    location.replace(legacyPath + location.search);
  }
}
window.addEventListener('hashchange', redirectLegacyBookmark);
redirectLegacyBookmark();
