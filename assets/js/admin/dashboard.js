/* admin/dashboard.js — Admin: kerangka dashboard, statistik, navigasi */
/* ---------- Dashboard ---------- */
function aGo(t){adminTab=t;rAdmin()}
function aStats(){
 const v=orders.filter(aOk),td=new Date().toDateString(),today=v.filter(o=>new Date(o.t).toDateString()===td);
 const days=[...Array(7)].map((_,k)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(6-k));return d});
 const vals=days.map(d=>aSum(v.filter(o=>{const x=new Date(o.t);x.setHours(0,0,0,0);return +x===+d})));
 return{rev:aSum(v),revT:aSum(today),nT:today.length,act:orders.filter(aAct).length,avg:v.length?aSum(v)/v.length:0,days,vals,wk:vals.reduce((a,b)=>a+b,0)}}
function rAdmin(keep){
 if(!adminSession)return;
 const sc=$('#admin'),y=keep===true?sc.scrollTop:0,S=aStats(),ov=adminTab==='overview';
 const T={overview:['Ringkasan',new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})],
  menu:['Kelola Menu',(M.length+DR.length)+' produk · '+M.length+' makanan, '+DR.length+' minuman'],
  orders:['Pesanan',orders.length+' pesanan · '+S.act+' sedang aktif'],
  promo:['Diskon Member',promo.on?'Aktif · '+(+promo.percent||0)+'% untuk member':'Sedang dinonaktifkan'],
  users:['Member',Object.keys(users).length+' akun terdaftar']}[adminTab]||['Ringkasan',''];
 const nav=[['overview','grid','Ringkasan'],['orders','receipt','Pesanan'],['menu','menu','Menu'],['promo','tag','Diskon'],['users','users','Member']];
 $('#adminL').innerHTML=`<div class="ad-hero ${ov?'ov':''}"><div class="ad-bar"><span class="ad-logo"><img src="${IMG}" alt=""></span><div class="ad-brand"><small>Admin Console</small><b>Nasgor Pak Billy</b></div><button class="ad-ibtn" onclick="go('home')" aria-label="Lihat website">${aic('home')}</button><button class="ad-ibtn" onclick="adminLogout()" aria-label="Keluar">${aic('logout')}</button></div>
<div class="ad-ttl"><h2>${T[0]}</h2><p>${T[1]}</p></div>${ov?`<div class="hv"><span class="kpi-l">Total pendapatan</span><b class="kpi-v" data-count="${S.rev}" data-money>${fmt(S.rev)}</b><span class="kpi-s">${S.nT?'Hari ini '+fmt(S.revT)+' dari '+S.nT+' pesanan':'Belum ada pesanan hari ini'}</span></div>`:''}</div>
<div class="ad-bd ${ov?'ov':''}" id="adminBody">${adminBody(adminTab,S)}</div>
<nav class="ad-nav" aria-label="Navigasi admin">${nav.map(([k,i,l])=>`<button class="${adminTab===k?'on':''}" onclick="aGo('${k}')"${adminTab===k?' aria-current="page"':''}>${aic(i)}<span>${l}</span>${k==='orders'&&S.act?`<em class="nb">${S.act}</em>`:''}</button>`).join('')}</nav>`;
 sc.scrollTop=y;
 if(keep!==true){try{gsap.from('#adminBody>*',{y:14,opacity:0,duration:.4,stagger:.05,ease:'power2.out',clearProps:'transform,opacity'})}catch(e){}if(ov)aCount()}}
function aCount(){$$('#admin [data-count]').forEach(el=>{const v=+el.dataset.count||0,m=el.hasAttribute('data-money'),o={n:0},put=n=>{el.textContent=m?fmt(n):Math.round(n).toLocaleString('id-ID')};try{gsap.to(o,{n:v,duration:1,ease:'power2.out',onUpdate:()=>put(o.n),onComplete:()=>put(v)})}catch(e){put(v)}})}
function adminBody(tab,S){
 if(tab==='overview')return aOverview(S||aStats());
 if(tab==='menu')return aMenu();
 if(tab==='orders')return aOrders();
 if(tab==='promo')return aPromo();
 return aUsers()}
