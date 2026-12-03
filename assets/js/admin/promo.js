/* admin/promo.js — Admin: tab Diskon */
/* diskon */
function aPromo(){
 const p=Math.max(0,Math.min(100,+promo.percent||0));
 return `<div class="ac"><div class="swr"><div><b>Diskon member</b><small>Berlaku otomatis saat checkout dan pembayaran untuk pelanggan yang sudah masuk.</small></div><span class="sw"><input type="checkbox" id="pon" ${promo.on?'checked':''} aria-label="Aktifkan diskon"><i></i></span></div></div>
<div class="ac"><div class="ac-h"><h3>Besaran diskon</h3></div><div class="pbig"><b id="ppv">${p}</b><span>%</span></div>
<input class="rng" id="pp" type="range" min="0" max="100" step="1" value="${p}" oninput="aPromoPrev(this.value)" aria-label="Besaran diskon dalam persen"><div class="rng-l"><span>0%</span><span>50%</span><span>100%</span></div>
<div class="sim"><small>Simulasi pesanan Rp50.000</small><div class="d"><span>Diskon</span><b id="ps1">-${fmt(50000*p/100)}</b></div><div class="t"><span>Total bayar</span><b id="ps2">${fmt(50000-50000*p/100)}</b></div></div>
<button class="ab gold full" style="margin-top:14px" onclick="savePromo()">Simpan pengaturan</button></div>`}
function aPromoPrev(v){v=+v||0;$('#ppv').textContent=v;$('#ps1').textContent='-'+fmt(50000*v/100);$('#ps2').textContent=fmt(50000-50000*v/100)}
function savePromo(){const n=Number($('#pp').value);if(!Number.isFinite(n)||n<0||n>100){toast('Diskon harus 0 sampai 100%');return}promo={on:$('#pon').checked,percent:n};store('nb_promo',promo);rAdmin(true);upd();toast('Pengaturan diskon tersimpan')}
