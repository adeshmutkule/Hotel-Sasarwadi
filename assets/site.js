document.documentElement.classList.add('js');
document.querySelectorAll(
  'main > section:not(.hero) .section-heading:not(.reveal), ' +
  'main > section:not(.hero) .contact-branches-heading:not(.reveal), ' +
  'main > section:not(.hero) .branch-list-heading:not(.reveal), ' +
  'main > section:not(.hero) .contact-feedback-layout:not(.reveal), ' +
  'main > section.cta:not(.reveal)'
).forEach(element => element.classList.add('reveal'));

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' })
  : null;

const staggerGroups = '.row, .dynamic-grid, .contact-branches-grid, #menu, #gallery';

function refreshReveals(root = document) {
  const groups = [];
  if (root instanceof Element && root.matches(staggerGroups)) groups.push(root);
  root.querySelectorAll(staggerGroups).forEach(group => groups.push(group));
  groups.forEach(group => {
    [...group.children]
      .filter(child => child.classList.contains('reveal'))
      .forEach((child, index) => {
        child.style.setProperty('--reveal-delay', `${(index % 4) * 65}ms`);
      });
  });

  const elements = [];
  if (root instanceof Element && root.matches('.reveal')) elements.push(root);
  root.querySelectorAll('.reveal').forEach(element => elements.push(element));
  elements.forEach(element => {
    if (element.classList.contains('visible')) return;
    if (revealObserver) revealObserver.observe(element);
    else element.classList.add('visible');
  });
}

window.refreshReveals = refreshReveals;
refreshReveals();
addEventListener('scroll',()=>{document.getElementById('progress').style.width=(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%'});document.getElementById('top').onclick=()=>scrollTo({top:0,behavior:'smooth'});document.getElementById('toggle').addEventListener('click',()=>document.getElementById('toggle').setAttribute('aria-expanded',String(document.getElementById('nav').classList.contains('open'))));document.querySelectorAll('.photo img,#gallery img').forEach(img=>img.addEventListener('click',()=>{const d=document.createElement('dialog');const close=document.createElement('button');close.textContent='Close';close.className='btn';const big=img.cloneNode();big.style.width='100%';d.append(big,close);document.body.append(d);close.onclick=()=>d.close();d.addEventListener('close',()=>d.remove());d.showModal()}));