/* SNC home page: logo intro, headline word animation, hero video + photo slideshow */
(function(){
var root=document.documentElement;function reduce(){return root.classList.contains('no-motion')}
var intro=document.getElementById('intro'),introT;
function introDone(){clearTimeout(introT);root.classList.remove('intro-on');intro.classList.add('lift');setTimeout(function(){intro.classList.add('gone')},1000)}
window.__playIntro=function(){if(reduce()){scrollTo({top:0,behavior:'auto'});return}
  intro.classList.remove('gone','lift','play');root.classList.add('intro-on');void intro.offsetWidth;intro.classList.add('play');
  setTimeout(function(){scrollTo({top:0,behavior:'instant'})},450);introT=setTimeout(introDone,2600)};
if(reduce()||root.classList.contains('no-intro')){root.classList.remove('intro-on');intro.classList.add('gone')}else{introT=setTimeout(introDone,2600)}
intro.addEventListener('click',introDone);
document.querySelector('.brand').addEventListener('click',function(e){e.preventDefault();window.__playIntro()});

var h1=document.getElementById('h1');
if(h1&&!reduce()){var i=0;(function walk(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return}var sp=document.createElement('span');sp.className='w';sp.style.animationDelay=(0.12+i++*0.06)+'s';sp.textContent=p;f.appendChild(sp)});n.replaceChild(f,c)}else if(c.nodeType===1)walk(c)})})(h1)}

var sl=[].slice.call(document.querySelectorAll('#slides .sl')),dl=[].slice.call(document.querySelectorAll('#dl span')),cap=document.getElementById('cap'),vid=document.getElementById('heroVid'),si=0,sT;
if(!vid)return;
function slide(n){clearTimeout(sT);si=(n+sl.length)%sl.length;
  sl.forEach(function(el,k){el.classList.toggle('on',k===si)});
  dl.forEach(function(d,k){d.classList.toggle('on',k===si-1)});
  cap.textContent=sl[si].getAttribute('data-cap');
  if(sl[si]===vid&&!reduce()){try{vid.currentTime=0;var pr=vid.play();if(pr&&pr.catch)pr.catch(function(){sT=setTimeout(function(){slide(si+1)},6000)})}catch(e){}}
  else{try{vid.pause()}catch(e){}if(!reduce())sT=setTimeout(function(){slide(si+1)},4500)}}
vid.addEventListener('ended',function(){if(sl[si]===vid)slide(si+1)});
dl.forEach(function(d,k){d.addEventListener('click',function(){slide(k+1)})});
slide(0);
})();
