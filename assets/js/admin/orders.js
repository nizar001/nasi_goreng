/* admin/orders.js — Admin: tab Pesanan */
/* pesanan */
function aOrders(){
 const cnt=s=>orders.filter(o=>aSt(o)===s).length;
 const F=[['all','Semua',orders.length],...A_ST.map(s=>[s,s==='Dibatalkan'?'Batal':s,cnt(s)])];
 return `<div class="srch">${aic('search')}<input id="aoq" type="search" placeholder="Cari nomor nota atau nama pelanggan" value="${esc(aOrdQ)}" oninput="aSetQ(this.value)"></div>
<div class="chips-s">${F.map(([k,l,n])=>`<button class="fch ${aOrdF===k?'on':''}" data-f="${esc(k)}" onclick="aSetF(this.dataset.f)">${l}<i>${n}</i></button>`).join('')}</div><div id="aOrdList">${aOrdList()}</div>`}
function aSetQ(v){aOrdQ=v;$('#aOrdList').innerHTML=aOrdList()}
function aSetF(f){aOrdF=f;rAdmin(true)}
function aOrdList(){
 const q=aOrdQ.trim().toLowerCase();
 const list=orders.map((o,i)=>({o,i})).filter(({o})=>(aOrdF==='all'||aSt(o)===aOrdF)&&(!q||String(o.id).toLowerCase().includes(q)||String(o.customer||'').toLowerCase().includes(q)));
 if(!list.length)return aEmpty('receipt','Tidak ada pesanan','Pesanan yang sesuai pencarian atau filter akan tampil di sini.');
 return list.map(({o,i})=>`<article class="ac"><div class="od-top"><span class="od-id">${esc(o.id)}</span>${aPill(o.status)}</div>
<div class="od-meta">${esc(o.customer||'Tamu')} · ${aDate(o.t)}${o.hp?' · '+esc(o.hp):''}</div>
<div class="od-items">${esc(o.l||'')}</div>
<div class="od-tags"><span class="tg">${o.type==='antar'?'Diantar':'Ambil sendiri'}</span><span class="tg">${esc(o.pm||'-')}</span><span class="tg">${o.userId?'Member':'Tamu'}</span></div>
${o.type==='antar'&&o.addr?`<div class="od-note">${aic('pin')}<span>${esc(o.addr)}</span></div>`:''}${o.note?`<div class="od-note">${aic('note')}<span>${esc(o.note)}</span></div>`:''}
<div class="od-tot"><span>Total${o.disc?`<small>hemat ${fmt(o.disc)}</small>`:''}</span><b>${fmt(o.tot||0)}</b></div>
<div class="od-act"><select id="aos${i}" aria-label="Status pesanan">${A_ST.map(s=>`<option ${aSt(o)===s?'selected':''}>${s}</option>`).join('')}</select><button class="ab" onclick="setOrderStatus(${i},$('#aos${i}').value)">Perbarui</button>${Array.isArray(o.items)?`<button class="ib2" data-id="${esc(o.id)}" onclick="viewReceipt(this.dataset.id)" aria-label="Lihat nota">${aic('receipt')}</button>`:''}</div></article>`).join('')}
function setOrderStatus(i,status){if(!orders[i]||!A_ST.includes(status))return;orders[i].status=status;store('nb_ord',orders);rAdmin(true);toast('Status pesanan diperbarui')}
