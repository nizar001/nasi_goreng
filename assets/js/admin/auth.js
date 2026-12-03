/* admin/auth.js — Admin: login & logout */
/* ---------- Akses & login ---------- */
function adminEntry(){adminSession?go('admin'):go('alogin')}
function rALogin(){
 $('#aloginL').innerHTML=`<button class="ad-ibtn al-back" onclick="go('home')" aria-label="Kembali ke beranda">${aic('arrowl')}</button>
<div class="al-brand"><span class="al-logo"><img src="${IMG}" alt=""></span><span class="al-eyebrow">Portal Admin</span><h2>Nasgor Pak Billy</h2><p>Masuk untuk mengelola menu, pesanan, dan diskon.</p></div>
<div class="al-card" id="alCard"><div class="al-err" id="aErr" role="alert"></div>
<div class="al-f"><label for="au">Username</label><div class="al-in">${aic('user')}<input id="au" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Username admin" onkeydown="aKey(event)"></div></div>
<div class="al-f"><label for="ac">Kode admin</label><div class="al-in">${aic('key')}<input id="ac" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Kode admin" onkeydown="aKey(event)"></div></div>
<div class="al-f"><label for="ap">Password</label><div class="al-in">${aic('lock')}<input id="ap" type="password" autocomplete="current-password" placeholder="Password" onkeydown="aKey(event)"><button class="al-eye" id="aEye" onclick="aEyeToggle()" aria-label="Tampilkan password" type="button">${aic('eye')}</button></div></div>
<div class="al-f"><label for="an">Nomor admin</label><div class="al-in">${aic('hash')}<input id="an" inputmode="numeric" autocomplete="off" placeholder="Nomor admin" onkeydown="aKey(event)"></div></div>
<button class="al-btn" onclick="doAdminLogin()">Masuk ke Dashboard</button></div>
<div class="al-foot">${aic('shield')}Akses terbatas khusus pengelola</div>`}
function aKey(e){if(e.key==='Enter')doAdminLogin()}
function aEyeToggle(){const p=$('#ap'),s=p.type==='password';p.type=s?'text':'password';$('#aEye').innerHTML=aic(s?'eyeoff':'eye');$('#aEye').setAttribute('aria-label',s?'Sembunyikan password':'Tampilkan password')}
function aErrShow(m){const e=$('#aErr');e.textContent=m;e.classList.add('on');const c=$('#alCard');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')}
function doAdminLogin(){
 const now=Date.now();
 if(aLock>now){aErrShow('Terlalu banyak percobaan. Coba lagi dalam '+Math.ceil((aLock-now)/1000)+' detik.');return}
 const ok=$('#au').value.trim()==='admin nasgor'&&$('#ac').value.trim()==='nasgorpakbilly'&&$('#ap').value==='admin123'&&$('#an').value.trim()==='1';
 if(!ok){aFail++;if(aFail>=5){aLock=now+30000;aFail=0;aErrShow('Terlalu banyak percobaan. Akses dikunci selama 30 detik.')}else aErrShow('Data login tidak sesuai. Periksa kembali username, kode, password, dan nomor admin.');return}
 aFail=0;adminSession=true;adminTab='overview';go('admin')}
function adminLogout(){adminSession=false;go('home');toast('Anda telah keluar dari panel admin')}
