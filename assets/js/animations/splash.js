/* animations/splash.js — Animasi splash screen pembuka */
/* splash */
{const st=$('#st');st.innerHTML=[...st.textContent].map(c=>'<span class="ch">'+(c===' '?'&nbsp;':c)+'</span>').join('');
const t=gsap.timeline({onComplete:()=>gsap.to('#splash',{yPercent:-100,duration:.8,ease:'power4.inOut',onComplete:()=>$('#splash').remove()})});
t.from('#splash img',{scale:0,rotate:-360,duration:1,ease:'back.out(1.6)'}).from('#sh',{opacity:0,y:20,duration:.6},'-=.3').from('.ch',{yPercent:120,rotate:5,opacity:0,stagger:.05,duration:.6,ease:'power3.out'},'-=.2').to({},{duration:.9});
$('#splash').onclick=()=>t.progress(1)}
