/* pages/payment.js — Halaman pembayaran (simulasi) & konfirmasi */
/* pay */
function qr(){let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;let o='';const fin=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`;
 for(let y=0;y<21;y++)for(let x=0;x<21;x++){if((x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12))continue;if(r()>.5)o+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}
 return`<svg viewBox="0 0 21 21" fill="#000">${o}${fin(0,0)}${fin(14,0)}${fin(0,14)}</svg>`}
const PM={cod:['🛵','COD (bayar di tempat)'],dana:['💙','DANA'],qr:['▦','QR Code']};
function rPay(){if(!buy.length){go('menu');return}const c=calc(buy);
 const det={cod:'Bayar tunai ke kurir saat pesanan tiba.',dana:'Transfer ke DANA<br><b style="font-size:18px">0812-3456-7890</b><br>a.n. Pak Billy (contoh)<br><button class="chip" style="margin-top:10px" onclick="cp()">📋 Salin nomor</button>',qr:qr()+'<br>Scan QR (contoh)'}[pm];
 $('#payL').innerHTML=`<div class="tk"><small>Total pembayaran</small><h2>${fmt(c.tot)}</h2><small>${buy.reduce((t,i)=>t+i.q,0)} item${user?' · hemat '+fmt(c.disc)+` (member ${promo.percent}%)`:''}</small></div>
<div class="blk" style="margin-top:0">${sumHTML(buy)}</div><div class="blk"><h5>Nama untuk nota pembayaran</h5><input id="payName" placeholder="Masukkan nama saja" value="${esc(payName)}" oninput="payName=this.value"></div><h5 style="margin:16px 16px 0;font-size:15px">Metode pembayaran</h5>`+Object.keys(PM).map(k=>`<button class="pm ${pm===k?'on':''}" onclick="pm='${k}';rPay()"><span>${PM[k][0]}</span><b>${PM[k][1]}</b><i></i></button>`).join('')+`<div class="pd">${det}</div><p style="margin:10px 16px;font-size:12px;color:var(--sub);text-align:center">Hanya simulasi, tidak ada data atau uang yang dikirim.</p><div class="bar"><button class="btn" onclick="doPay()">Bayar ${fmt(c.tot)}</button></div>`}
function cp(){try{navigator.clipboard.writeText('081234567890')}catch(e){}toast('📋 Nomor disalin')}
function doPay(){if(paying||!buy.length)return;payName=$('#payName')?.value.trim()||payName.trim();if(!payName){toast('✍️ Masukkan nama untuk nota pembayaran');$('#payName')?.focus();return}paying=1;$('#load').style.display='flex';
 setTimeout(()=>{const c=calc(buy),id='NB-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+Math.floor(1000+Math.random()*8999),order={id,t:Date.now(),userId:user?.id||'',customer:payName,hp:ck.hp||'',addr:ck.addr||'',items:buy.map(i=>({...i})),l:buy.map(i=>i.n+' ×'+i.q).join(', '),note:buy.map(i=>i.req?'Request '+i.n+': '+i.req:'').filter(Boolean).concat(note.trim()?[note.trim()]:[]).join(' · '),pm:PM[pm][1],type:ck.type,sub:c.sub,disc:c.disc,tot:c.tot,status:'Diproses'};
  orders.unshift(order);store('nb_ord',orders.slice(0,30));lastReceipt=order;
  if(fromCart){cart=[];store('nb_cart',cart)}
  $('#okI').innerHTML=`${receiptMarkup(order)}<div style="padding:0 16px 16px"><button class="btn" onclick="printReceipt()">🧾 Cetak / Simpan Nota</button></div>`;
  buy=[];note='';paying=0;$('#load').style.display='none';go('ok');
  gsap.set('#ck',{strokeDashoffset:40});gsap.to('#ck',{strokeDashoffset:0,duration:.7,delay:.3});
  $('#cd').textContent='Nota pembayaran berhasil dibuat.';
 },900)}
function backHome(){clearInterval(okT);okT=null;go('home')}
