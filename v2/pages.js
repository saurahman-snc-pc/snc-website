/* SNC: page-to-page curtain transitions + behaviour for inner pages */
(function(){
var root=document.documentElement;
function reduce(){return root.classList.contains('no-motion')}
var cur=document.getElementById('curtain'),lbl=document.getElementById('clbl');

/* arriving from another SNC page: lift the curtain */
function lift(){if(!root.classList.contains('arrive')||!cur)return;
  cur.classList.add('run','lift');root.classList.remove('arrive');
  setTimeout(function(){cur.classList.remove('run','lift','cover')},950)}
if(root.classList.contains('arrive')){requestAnimationFrame(function(){setTimeout(lift,80)})}
addEventListener('pageshow',function(e){if(e.persisted&&cur){cur.classList.remove('run','cover','lift');root.classList.remove('arrive')}});

/* leaving: cover with the curtain, then load the page */
function labelFor(a){var l=a.getAttribute('data-lbl');if(l)return '<span>'+l+'</span>';
  var s=a.querySelector('svg'),t=a.querySelector('span');if(a.closest('.nav')&&t)return (s?s.outerHTML:'')+'<span>'+t.textContent+'</span>';
  return '<span>'+(a.textContent||'').trim().slice(0,48)+'</span>'}
document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest('a[href]');if(!a||a.target==='_blank')return;
  var h=a.getAttribute('href');if(!/^[a-z0-9-]+\.html([?#].*)?$/i.test(h))return;
  var here=location.pathname.split('/').pop()||'index.html';
  var page=h.split(/[?#]/)[0];
  if(page===here&&h.indexOf('#')>-1&&!/\?/.test(h)){ /* same page, just a section */
    var el=document.getElementById(h.split('#')[1]);if(el){e.preventDefault();el.scrollIntoView({behavior:reduce()?'auto':'smooth'})}return}
  try{sessionStorage.setItem('snc-arrive','1')}catch(_){}
  if(reduce()||!cur)return;
  e.preventDefault();
  lbl.innerHTML=labelFor(a);cur.classList.remove('lift');cur.classList.add('run','cover');
  setTimeout(function(){location.href=h},700);
});


var hdr=document.getElementById('hdr'),top=document.getElementById('totop');
function onScroll(){var y=document.documentElement.scrollTop;hdr.classList.toggle('scrolled',y>8);top.classList.toggle('show',y>700)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
top.addEventListener('click',function(){scrollTo({top:0,behavior:reduce()?'auto':'smooth'})});
function setHH(){root.style.setProperty('--hh',(hdr.getBoundingClientRect().height+12)+'px')}
setHH();addEventListener('resize',setHH);
if(!(window.CSS&&CSS.supports('animation-timeline','scroll()'))){var pb=document.getElementById('progress');if(pb)addEventListener('scroll',function(){var d=document.documentElement,m=d.scrollHeight-d.clientHeight;pb.style.transform='scaleX('+(m>0?d.scrollTop/m:0)+')'},{passive:true})}

var toastEl=document.getElementById('toast'),tT;function toast(t){toastEl.textContent=t;toastEl.classList.add('show');clearTimeout(tT);tT=setTimeout(function(){toastEl.classList.remove('show')},2800)}
document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){if(b.getAttribute('data-lang')==='ar')toast('The Arabic version follows once the English wording is approved.')})});

/* animations on/off */
var mBtn=document.getElementById('motionBtn'),mLbl=mBtn&&mBtn.querySelector('.mlabel');
function paint(){if(!mBtn)return;var on=!reduce();mBtn.setAttribute('aria-pressed',on);mLbl.textContent=on?'On':'Off'}
if(mBtn)mBtn.addEventListener('click',function(){var turnOn=reduce();root.classList.toggle('no-motion',!turnOn);try{localStorage.setItem('snc-motion',turnOn?'on':'off')}catch(e){}paint();if(turnOn){setupReveal();if(window.__playIntro)window.__playIntro()}});
paint();

/* scroll reveal where CSS scroll timelines are missing (Safari / iPhone) */
var revealSet=false;
function setupReveal(){if(revealSet||reduce()||(window.CSS&&CSS.supports('animation-timeline','view()')))return;revealSet=true;
  var els=[].slice.call(document.querySelectorAll('.reveal,.head,.life li,.seal,.contact>*,.proj,.ind,.eco,.post,.about>*'+(innerWidth<=900?',.txt':'')));
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('shown');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(el){if(el.getBoundingClientRect().top>innerHeight*.9){el.classList.add('pre');io.observe(el)}})}
setupReveal();


/* disciplines page: pinned scroll story */
var story=document.getElementById('story');
if(story){
  var idxBtns=[].slice.call(document.querySelectorAll('#idx button')),txts=[].slice.call(document.querySelectorAll('.txt')),pics=[].slice.call(document.querySelectorAll('#pics img')),fill=document.getElementById('fill'),numb=document.getElementById('numb'),sIdx=-1;
  var range=function(){var pin=story.querySelector('.pin');return {start:story.getBoundingClientRect().top+scrollY-(hdr.getBoundingClientRect().height+16),len:story.offsetHeight-pin.offsetHeight}};
  var showS=function(i){if(i===sIdx)return;sIdx=i;idxBtns.forEach(function(b,k){b.classList.toggle('on',k===i)});txts.forEach(function(t,k){t.classList.toggle('on',k===i)});pics.forEach(function(p,k){p.classList.toggle('on',k===i)});numb.textContent='0'+(i+1)};
  var fx=function(){if(innerWidth<=900)return;var r=range(),p=Math.min(1,Math.max(0,(scrollY-r.start)/r.len));fill.style.height=(p*84)+'%';showS(Math.min(5,Math.floor(p*6)))};
  var st=false;addEventListener('scroll',function(){if(!st){st=true;requestAnimationFrame(function(){st=false;fx()})}},{passive:true});addEventListener('resize',fx);fx();
  idxBtns.forEach(function(b,k){b.addEventListener('click',function(){var r=range();scrollTo({top:r.start+r.len*((k+.5)/6),behavior:reduce()?'auto':'smooth'})})});
}
document.querySelectorAll('[data-jump]').forEach(function(a){a.addEventListener('click',function(e){var el=document.getElementById(a.getAttribute('data-jump'));if(el){e.preventDefault();el.scrollIntoView({behavior:reduce()?'auto':'smooth'})}})});

/* count-up figures */
var nums=[].slice.call(document.querySelectorAll('.num[data-n]'));
if(nums.length&&'IntersectionObserver' in window){var nio=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;nio.unobserve(x.target);var el=x.target,n=+el.getAttribute('data-n'),suf=el.getAttribute('data-s')||'';if(reduce()){el.textContent=n+suf;return}var t0=null;function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1400);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)})});nums.forEach(function(el){nio.observe(el)})}

/* project filter */
var fb=[].slice.call(document.querySelectorAll('.pfilter button')),pc=[].slice.call(document.querySelectorAll('.pcard'));
fb.forEach(function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-f');
  fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  pc.forEach(function(c){var show=f==='all'||c.getAttribute('data-f')===f;c.hidden=!show;if(show&&!reduce()){c.style.animation='none';void c.offsetWidth;c.style.animation='rise .7s var(--ease) both'}})})});

/* contact form: pick the service from the link, e.g. contact.html?s=civil */
var form=document.getElementById('form');
if(form){
  var sel=document.getElementById('f-svc'),map={civil:0,mechanical:1,electrical:2,hvac:3,fire:4,fabrication:5,multi:6,amc:7,docs:8,supplier:9,careers:10};
  function pick(s){if(s in map&&sel.options[map[s]])sel.selectedIndex=map[s]}
  var m=location.search.match(/[?&]s=([a-z]+)/);if(m)pick(m[1]);
  document.querySelectorAll('.waylink').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var h=a.getAttribute('href'),mm=h.match(/s=([a-z]+)/);if(mm)pick(mm[1]);form.scrollIntoView({behavior:reduce()?'auto':'smooth',block:'center'});setTimeout(function(){document.getElementById('f-name').focus({preventScroll:true})},500)})});
  form.addEventListener('submit',function(e){e.preventDefault();document.getElementById('sent').hidden=false});
}
})();
