/* core/ui.js — Toast, update tampilan global, navigasi antar layar (go) */
function toast(t){const e=$('#toast');e.textContent=t;gsap.killTweensOf(e);gsap.set(e,{y:-160,rotate:0});gsap.timeline().to(e,{y:0,duration:.5,ease:'back.out(2)'}).fromTo(e,{rotate:-1.5},{rotate:1.5,duration:.08,repeat:4,yoyo:true},'<.3').to(e,{rotate:0,duration:.1}).to(e,{y:-160,duration:.4,delay:1.7})}
function upd(){const n=cart.reduce((t,i)=>t+i.q,0),s=cart.reduce((t,i)=>t+unit(i)*i.q,0);
 $$('[data-bdg]').forEach(b=>{b.textContent=n;b.style.display=n?'':'none'});
 $('#cbar').style.display=(cur==='menu'&&n)?'flex':'none';$('#cbn').textContent=n+' item';$('#cbs').textContent=fmt(s);
 $('#hi').textContent=user?user.name.split(' ')[0]:'Kak';
 $$('[data-who]').forEach(b=>b.textContent=user?'👤 '+user.name.split(' ')[0]:'👤 Masuk');
 $$('[data-pct]').forEach(e=>e.textContent=+promo.percent||0);
 $('#mpromo').innerHTML=user?`✅ Member aktif · diskon ${promo.percent}% saat checkout &amp; bayar`:`🎁 Masuk &amp; dapat diskon ${promo.percent}% saat checkout ›`}
function go(n){if(n==='admin'&&!adminSession)n='alogin';cur=n;$$('.scr').forEach(s=>s.classList.remove('on'));const e=$('#'+n);e.classList.add('on');e.scrollTop=0;
 if(n==='menu'){rMenu();initMenu()}if(n==='cart')rCart();if(n==='co')rCo();if(n==='pay')rPay();if(n==='orders')rOrd();if(n==='login')rLogin();if(n==='acct')rAcct();if(n==='admin')rAdmin();if(n==='alogin')rALogin();
 upd();gsap.fromTo(e,{x:40,opacity:0},{x:0,opacity:1,duration:.4,ease:'power3.out',clearProps:'transform,opacity',overwrite:true});
 if(n==='home'){lenis&&lenis.resize();ScrollTrigger.refresh()}}
