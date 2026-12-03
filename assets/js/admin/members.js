/* admin/members.js — Admin: tab Member & riwayat login */
/* member */
function aUsers(){
 const U=Object.entries(users);
 const rows=U.map(([id,u])=>{const os=orders.filter(o=>o.userId===id&&aOk(o));return `<div class="mb"><span class="av">${esc(String(u.name||'?').trim().charAt(0).toUpperCase()||'?')}</span><div class="pr-n"><b>${esc(u.name)}</b><small>${esc(id)}</small></div><div class="mb-r"><b>${fmt(aSum(os))}</b><small>${os.length} pesanan</small></div></div>`}).join('');
 return `<div class="ac"><div class="ac-h"><h3>Akun terdaftar</h3><span class="tg">${U.length}</span></div>${rows||aEmpty('users','Belum ada member','Akun yang mendaftar akan muncul di sini.')}</div>
<div class="ac"><div class="ac-h"><h3>Riwayat login</h3><span class="tg">${loginLogs.length}</span></div>${loginLogs.length?`<div class="tl">${loginLogs.slice(0,30).map(x=>`<div class="tl-i"><i></i><b>${esc(x.user)}</b><small>${esc(x.id)} · ${aDate(x.t)}</small></div>`).join('')}</div>`:aEmpty('clock','Belum ada riwayat login','Aktivitas login member akan tercatat di sini.')}</div>`}
