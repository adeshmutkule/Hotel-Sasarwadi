document.documentElement.classList.add('js');
const reveals=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}));
 reveals.forEach(e=>observer.observe(e));
}else{
 reveals.forEach(e=>e.classList.add('visible'));
}
addEventListener('scroll',()=>{document.getElementById('progress').style.width=(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%'});document.getElementById('top').onclick=()=>scrollTo({top:0,behavior:'smooth'});document.getElementById('toggle').addEventListener('click',()=>document.getElementById('toggle').setAttribute('aria-expanded',String(document.getElementById('nav').classList.contains('open'))));document.querySelectorAll('.photo img,#gallery img').forEach(img=>img.addEventListener('click',()=>{const d=document.createElement('dialog');const close=document.createElement('button');close.textContent='Close';close.className='btn';const big=img.cloneNode();big.style.width='100%';d.append(big,close);document.body.append(d);close.onclick=()=>d.close();d.addEventListener('close',()=>d.remove());d.showModal()}));