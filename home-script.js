// Loader ain karanawa
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
  }, 1600);
});

// Page maru weddi animation
document.querySelectorAll('.page-link').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    let url = this.getAttribute('href');
    document.getElementById('page-transition').classList.add('active');
    setTimeout(() => { window.location.href = url; }, 600);
  });
});

const words = ["• Lead • ", "• Experience • ", "• Opportunity •","Lead • Experience • Opportunity"];
let i = 0, j = 0, del = false;
function type(){
  let word = words[i];
  document.getElementById("typing").textContent = word.slice(0, j);
  if(!del){ j++; if(j > word.length){ del=true; setTimeout(type, 1500); return; } }
  else{ j--; if(j==0){ del=false; i=(i+1)%words.length; } }
  setTimeout(type, del ? 50 : 100);
}
type();


document.querySelectorAll('.counter').forEach(c=>{
  let target = +c.getAttribute('data-target');
  let count = 0;
  let update = ()=>{
    count += target/100;
    if(count < target){ c.textContent = Math.ceil(count); requestAnimationFrame(update); }
    else c.textContent = target;
  };
  // Scroll karaddi patan gannawa
  new IntersectionObserver((e)=>{
    if(e[0].isIntersecting){ update(); }
  }).observe(c);
});






document.querySelectorAll('.tilt-card').forEach(card=>{
  card.addEventListener('mousemove', e=>{
    let x = (e.offsetX / card.offsetWidth - 0.5) * 20;
    let y = (e.offsetY / card.offsetHeight - 0.5) * -20;
    card.style.transform = `rotateY(${x}deg) rotateX(${y}deg) scale(1.03)`;
  });
  card.addEventListener('mouseleave', ()=> card.style.transform = 'rotateY(0) rotateX(0)');
});



// INTRO + DISSOLVE
document.addEventListener('DOMContentLoaded', function(){
  
  // 1. Intro eka 2 sec passe ain karanawa
  var intro = document.getElementById('intro');
  if(intro){
    setTimeout(function(){ intro.classList.add('hide'); }, 2000);
    // 3 sec passe display eken ain karanawa
    setTimeout(function(){ intro.style.display = 'none'; }, 5000);
  }

  // 2. Scroll karaddi gala wila ena eka
  var items = document.querySelectorAll('.dissolve');
  if(items.length){
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting) e.target.classList.add('show');
      });
    }, {threshold:0.15});
    items.forEach(function(el){ obs.observe(el); });
  }

  // 3. Uda Hero eka scroll karaddi gala yanawa
  var hero = document.querySelector('.hero');
  if(hero){
    window.addEventListener('scroll', function(){
      if(window.scrollY > 100) hero.classList.add('scroll-out');
      else hero.classList.remove('scroll-out');
    });
  }
});



var glow = document.getElementById('glow');
  if(glow){
    document.addEventListener('mousemove', function(e){
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

function toggleMenu(){
  const menu=document.querySelector('.menu');
  const btn=document.querySelector('.menu-toggle');
  const isOpen=menu.classList.toggle('open');
  btn.setAttribute('aria-expanded',isOpen);
  btn.textContent=isOpen?'✕':'☰';
}
function openTab(id,btn){
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  const target=document.getElementById(id);
  if(target) target.classList.add('active');
  document.querySelectorAll('.menu button').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  const menu=document.querySelector('.menu');
  const toggle=document.querySelector('.menu-toggle');
  if(menu) menu.classList.remove('open');
  if(toggle){toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('.menu a').forEach(a=>{
  a.addEventListener('click',()=> {
    const menu=document.querySelector('.menu');
    const toggle=document.querySelector('.menu-toggle');
    if(menu) menu.classList.remove('open');
    if(toggle){toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}
  });
});


function openSponsor(name,badge,logo,type,amount,note){
  document.getElementById('modalSponsorName').textContent=name;
  document.getElementById('modalSponsorBadge').textContent=badge+' PARTNER';
  document.getElementById('modalSponsorType').textContent=type;
  document.getElementById('modalSponsorAmount').textContent=amount;
  document.getElementById('modalSponsorNote').textContent=note;
  const img=document.getElementById('modalSponsorLogo');
  const icon=document.getElementById('modalSponsorIcon');
  if(logo){
    img.src=logo; img.style.display='block'; icon.style.display='none';
  }else{
    img.style.display='none'; icon.style.display='block';
  }
  document.getElementById('sponsorModal').classList.add('show');
  document.body.style.overflow='hidden';
}
function closeSponsor(e){
  if(e && e.target && e.target.id!=='sponsorModal') return;
  document.getElementById('sponsorModal').classList.remove('show');
  document.body.style.overflow='';
}
function contactSponsor(){
  window.open('https://wa.me/94773053603?text=Hi%20Leo%20Club%2C%20I%20would%20like%20to%20discuss%20sponsorship.','_blank');
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSponsor();});


// Cursor
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
document.addEventListener('mousemove', e=>{
  dot.style.left = e.clientX + 'px';
  dot.style.top = e.clientY + 'px';
  ring.style.left = e.clientX + 'px';
  ring.style.top = e.clientY + 'px';
});

// Scroll
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add('show');
  });
});
document.querySelectorAll('.reveal').forEach(el=> observer.observe(el));
  