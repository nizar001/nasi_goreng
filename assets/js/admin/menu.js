/* admin/menu.js — Admin: tab Menu (tambah/edit/hapus produk) */
/* menu */
function aMenu(){
 const t=adminMenu,arr=t==='food'?M:DR;
 return `<div class="seg2"><button class="${t==='food'?'on':''}" onclick="adminMenu='food';rAdmin(true)">Makanan · ${M.length}</button><button class="${t==='drink'?'on':''}" onclick="adminMenu='drink';rAdmin(true)">Minuman · ${DR.length}</button></div>
<button class="ab gold full" style="margin-bottom:14px" onclick="editProduct('${t}',null)">${aic('plus')}Tambah ${t==='food'?'makanan':'minuman'}</button>
${arr.length?arr.map(x=>`<div class="pr"><img src="${esc(x.img||IMG)}" alt="" onerror="this.onerror=null;this.src=IMG"><div class="pr-n"><b>${esc(x.n)}</b><span>${fmt(x.p)}</span></div><button class="ib2" onclick="editProduct('${t}',${x.id})" aria-label="Edit ${esc(x.n)}">${aic('edit')}</button><button class="ib2 del" onclick="deleteProduct('${t}',${x.id})" aria-label="Hapus ${esc(x.n)}">${aic('trash')}</button></div>`).join(''):aEmpty('menu','Belum ada produk','Tambahkan produk pertama Anda.')}`}
function editProduct(type,id){
 const arr=type==='food'?M:DR,old=arr.find(x=>x.id===id);
 $('#adminBody').innerHTML=`<div class="ac"><div class="ac-h"><h3>${old?'Edit':'Tambah'} ${type==='food'?'makanan':'minuman'}</h3></div>
<div class="fld"><label for="pn">Nama produk</label><input class="ai" id="pn" type="text" value="${esc(old?.n||'')}" placeholder="Contoh: Nasgor Spesial"></div>
<div class="fld"><label for="pv">Harga</label><div class="pfx"><span>Rp</span><input class="ai" id="pv" type="number" inputmode="numeric" min="0" value="${old?.p??''}" placeholder="0"></div></div>
<div class="fld"><label for="pi">Foto produk</label><label class="upl" for="pi"><img id="pprev" src="${esc(old?.img||IMG)}" alt=""><span><b>Pilih foto</b><small>PNG/JPG · maks. 2 MB · disimpan di browser ini</small></span><input id="pi" type="file" accept="image/png,image/jpeg" onchange="aPrev(this)"></label></div>
<div class="od-act"><button class="ab ghost" style="flex:1" onclick="rAdmin(true)">Batal</button><button class="ab gold" style="flex:2" onclick="saveProduct('${type}',${id||'null'})">Simpan produk</button></div></div>`;
 $('#admin').scrollTop=0}
function aPrev(inp){const f=inp.files[0];if(f&&/^image\/(png|jpeg)$/.test(f.type))$('#pprev').src=URL.createObjectURL(f)}
function saveProduct(type,id){
 const name=$('#pn').value.trim(),price=Number($('#pv').value),file=$('#pi').files[0],arr=type==='food'?M:DR,old=arr.find(x=>x.id===id);
 if(!name||$('#pv').value===''||!Number.isFinite(price)||price<0){toast('Nama dan harga harus diisi dengan benar');return}
 const commit=img=>{
  const x={id:old?old.id:Math.max(0,...arr.map(a=>a.id))+1,n:name,p:Math.round(price),img:img||old?.img||IMG};
  if(type==='food')Object.assign(x,{f:'none',r:old?.r||'5.0',d:old?.d||''});
  const next=old?arr.map(a=>a===old?x:a):[...arr,x],key=type==='food'?'nb_menu_food':'nb_menu_drink';
  try{localStorage.setItem(key,JSON.stringify(next))}catch(e){toast('Penyimpanan browser penuh. Gunakan foto yang lebih kecil.');return}
  if(type==='food')M=next;else DR=next;
  adminMenu=type;rAdmin(true);toast('Produk berhasil disimpan')};
 if(file){
  if(!/^image\/(png|jpeg)$/.test(file.type)||file.size>2*1024*1024){toast('Gunakan PNG/JPG maksimal 2 MB');return}
  const reader=new FileReader();
  reader.onload=()=>{const im=new Image();
   im.onload=()=>{try{const s=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);commit(c.toDataURL('image/jpeg',.85))}catch(e){commit(reader.result)}};
   im.onerror=()=>toast('Foto tidak dapat dibaca');im.src=reader.result};
  reader.readAsDataURL(file)}
 else commit(null)}
function aConfirm(title,msg,label,fn){
 aConfirmFn=fn;const sh=$('#sheet');
 sh.innerHTML=`<div class="cf"><span class="cf-ic">${aic('trash')}</span><h3>${title}</h3><p>${msg}</p><div class="od-act"><button class="ab ghost" onclick="closeS()">Batal</button><button class="ab danger" onclick="aConfirmFn&&aConfirmFn()">${label}</button></div></div>`;
 sh.style.visibility='visible';sh.scrollTop=0;$('#dim').style.display='block';$('#dim').onclick=closeS;
 gsap.fromTo(sh,{y:'105%'},{y:0,duration:.4,ease:'power3.out',overwrite:true})}
function deleteProduct(type,id){
 const arr=type==='food'?M:DR,x=arr.find(a=>a.id===id);if(!x)return;
 aConfirm('Hapus produk?','“'+esc(x.n)+'” akan dihapus dari menu. Tindakan ini tidak dapat dibatalkan.','Hapus',()=>{
  const next=arr.filter(a=>a.id!==id),key=type==='food'?'nb_menu_food':'nb_menu_drink';
  try{localStorage.setItem(key,JSON.stringify(next))}catch(e){}
  if(type==='food')M=next;else DR=next;
  closeS();rAdmin(true);toast('Produk dihapus')})}
