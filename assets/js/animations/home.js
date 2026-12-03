/* animations/home.js — Animasi beranda: Lenis, ScrollTrigger, Motion */
/* home: lenis + scroll title */
gsap.registerPlugin(ScrollTrigger);let lenis=null;const hm=$('#home');
try{lenis=new Lenis({wrapper:hm,content:$('#homeIn')});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}catch(e){}
const split=el=>{el.innerHTML=el.textContent.split(' ').map(w=>'<span class="w">'+w+'</span>').join(' ')};
split($('#rev'));
gsap.to('#rev .w',{opacity:1,stagger:.12,ease:'none',scrollTrigger:{scroller:hm,trigger:'#rev',start:'top 80%',end:'bottom 40%',scrub:true}});
if(window.Motion){try{$$('.feat').forEach(f=>{Motion.inView(f,()=>{mo(f,{opacity:[0,1],y:[30,0]},{duration:.6})},{root:hm,amount:.3})})}catch(e){}}
$('#price').onclick=()=>toast('💸 Harga udah normal segini, ga boleh nego!');
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.add,.pill,.cta,.btn');b&&mo(b,{scale:[1,.94,1]},{duration:.25})});
