/* admin/overview.js — Admin: tab Ringkasan (KPI & grafik) */
/* ringkasan */
function aChart(S){
 const mx=Math.max(...S.vals,1),bw=28,g=(300-7*bw)/8,base=112,mh=84;
 const k=n=>n>=1e6?(n/1e6).toFixed(1).replace('.0','')+'jt':n>=1e3?Math.round(n/1e3)+'rb':String(n);
 return `<svg class="chart" viewBox="0 0 300 140" role="img" aria-label="Grafik pendapatan 7 hari terakhir"><line class="gl" x1="0" x2="300" y1="${base-mh/2}" y2="${base-mh/2}"/><line class="gb" x1="0" x2="300" y1="${base+.5}" y2="${base+.5}"/>${S.vals.map((v,i)=>{const x=g+i*(bw+g),h=v?Math.max(8,v/mx*mh):3;return `<rect class="bar ${i===6?'now':''}" x="${x.toFixed(1)}" y="${base-h}" width="${bw}" height="${h}" rx="7"/>${v?`<text class="vl" x="${(x+bw/2).toFixed(1)}" y="${base-h-6}" text-anchor="middle">${k(v)}</text>`:''}<text x="${(x+bw/2).toFixed(1)}" y="130" text-anchor="middle">${S.days[i].toLocaleDateString('id-ID',{weekday:'short'})}</text>`}).join('')}</svg>${S.wk?'':'<p class="hint2">Belum ada transaksi dalam 7 hari terakhir.</p>'}`}
function aOverview(S){
 const kp=(i,l,v,a)=>`<div class="kpi"><span class="ic">${aic(i)}</span><small>${l}</small><b ${a}>${v}</b></div>`;
 const recent=orders.slice(0,4).map(o=>`<button class="rc" data-id="${esc(o.id)}" onclick="aSeeOrder(this.dataset.id)"><span class="av">${esc(String(o.customer||'T').trim().charAt(0).toUpperCase()||'T')}</span><div class="pr-n"><b>${esc(o.customer||'Tamu')}</b><small>${esc(o.id)} · ${aDate(o.t)}</small></div><div class="rc-r"><b>${fmt(o.tot||0)}</b>${aPill(o.status)}</div></button>`).join('');
 return `<div class="kpi-g">${kp('bag','Total pesanan',orders.length,`data-count="${orders.length}"`)}${kp('clock','Pesanan aktif',S.act,`data-count="${S.act}"`)}${kp('users','Member',Object.keys(users).length,`data-count="${Object.keys(users).length}"`)}${kp('trend','Rata-rata nota',fmt(S.avg),`data-count="${Math.round(S.avg)}" data-money`)}</div>
<div class="ac"><div class="ac-h"><h3>Pendapatan 7 hari</h3><span class="tg">${fmt(S.wk)}</span></div>${aChart(S)}</div>
<div class="ac"><div class="ac-h"><h3>Pesanan terbaru</h3>${orders.length?`<button class="lk" onclick="aOrdF='all';aOrdQ='';aGo('orders')">Lihat semua</button>`:''}</div>${recent||aEmpty('receipt','Belum ada pesanan','Pesanan pelanggan akan tampil di sini.')}</div>
<div class="qa"><button class="ab gold" onclick="aQuickAdd()">${aic('plus')}Tambah menu</button><button class="ab ghost" onclick="aGo('promo')">${aic('tag')}Atur diskon</button></div>
<div class="nt">${aic('info')}<p>Data tersimpan di localStorage browser ini, sehingga dashboard hanya menampilkan pesanan dari perangkat yang sama. Untuk operasional multi-perangkat dibutuhkan backend (PHP + database).</p></div>`}
function aSeeOrder(id){aOrdF='all';aOrdQ=id;aGo('orders')}
function aQuickAdd(){adminMenu='food';adminTab='menu';rAdmin();editProduct('food',null)}
