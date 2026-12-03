/* pages/menu.js — Halaman menu: render, pencarian, tab, scroll */
/* menu */
function srch(){clearTimeout(srch.t);srch.t=setTimeout(()=>{rMenu();ScrollTrigger.refresh()},200)}
function rMenu(){const q=$('#q').value.trim().toLowerCase();
 const nm=M.filter(m=>m.n.toLowerCase().includes(q)),dr=DR.map((d,i)=>({d,i})).filter(x=>x.d.n.toLowerCase().includes(q));
 $('#c1').textContent=nm.length+' pilihan';$('#c2').textContent=dr.length+' pilihan';
 $('#r1').innerHTML=nm.length?nm.map(m=>`<div class="fc" data-id="${m.id}"><span class="rt">⭐ ${m.r}</span><div class="fi"><img class="pimg" src="${esc(m.img||IMG)}" alt="${m.n}"></div><h4>${m.n}</h4><p>${m.d}</p><div class="fb"><b>${fmt(m.p)}</b><button class="add">Pilih +</button></div></div>`).join(''):'<p class="empty">Nasgor tidak ditemukan 😢</p>';
 $('#r2').innerHTML=dr.length?dr.map(x=>`<div class="dr"><img class="drink-photo" src="${esc(x.d.img||IMG)}" alt="${esc(x.d.n)}" onerror="this.src='${IMG}'"><div class="dn"><b>${esc(x.d.n)}</b><small>Minuman segar</small></div><b class="dp">${fmt(x.d.p)}</b><button class="add sm" data-d="${x.i}" aria-label="Tambah ${esc(x.d.n)}">+</button></div>`).join(''):'<p class="empty">Minuman tidak ditemukan 😢</p>'}
$('#r1').onclick=e=>{const c=e.target.closest('.fc');c&&openS(+c.dataset.id)};
$('#r2').onclick=e=>{const b=e.target.closest('[data-d]');b&&addD(+b.dataset.d)};
function setTab(i){$('#seg').dataset.i=i;$$('#seg button').forEach((b,k)=>b.classList.toggle('on',k===i))}
let mi=0,lm=null;
function initMenu(){if(mi)return;mi=1;
 try{lm=new Lenis({wrapper:$('#menu'),content:$('#menuIn')});lm.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lm.raf(t*1000))}catch(e){lm=null}
 $$('.mt span').forEach(split);
 $$('.ms').forEach((s,i)=>{const sc='#menu';
  gsap.to(s.querySelectorAll('.mt .w'),{opacity:1,stagger:.14,duration:.5,scrollTrigger:{scroller:sc,trigger:s,start:'top 88%',once:true}});
  ScrollTrigger.create({scroller:sc,trigger:s,start:'top 88%',once:true,onEnter:()=>gsap.from(s.querySelectorAll('.fc,.dr'),{y:50,opacity:0,stagger:.09,duration:.6,ease:'power3.out',clearProps:'transform,opacity'})});
  ScrollTrigger.create({scroller:sc,trigger:s,start:'top 45%',end:'bottom 45%',onToggle:x=>x.isActive&&setTab(i)})});
 gsap.set('#r1',{'--rot':0});gsap.to('#r1',{'--rot':140,ease:'none',scrollTrigger:{scroller:'#menu',trigger:'#s1',start:'top bottom',end:'bottom top',scrub:true}});
 $$('#seg button').forEach(b=>b.onclick=()=>{const e=$('#'+b.dataset.t);lm?lm.scrollTo(e,{offset:-70}):$('#menu').scrollTo({top:e.offsetTop-70,behavior:'smooth'})});
 setTimeout(()=>ScrollTrigger.refresh(),80)}
