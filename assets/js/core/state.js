/* core/state.js — State aplikasi (tersimpan di localStorage) & perhitungan harga */
let M=load('nb_menu_food',DEFAULT_M),DR=load('nb_menu_drink',DEFAULT_DR),promo=load('nb_promo',{on:true,percent:15});
let cart=load('nb_cart',[]).filter(i=>i&&i.k&&i.q>0),orders=load('nb_ord',[]).filter(o=>o&&o.id),users=load('nb_users',{}),user=load('nb_sess',null),loginLogs=load('nb_login_logs',[]),adminSession=false;
let buy=[],fromCart=false,coBack='menu',loginNext='menu',note='',pm='cod',sel=null,cur='home',paying=0,okT=null,lmode='in',payName='',lastReceipt=null;
let ck={type:'antar',name:'',hp:'',addr:''};
const unit=i=>i.p+i.dp;
const calc=a=>{const sub=a.reduce((t,i)=>t+unit(i)*i.q,0),disc=user&&promo.on?Math.round(sub*(Math.max(0,Math.min(100,+promo.percent||0))/100)):0;return{sub,disc,tot:sub-disc}};
const desc=i=>i.k==='d'?'Minuman':'Pedas '+(i.req?'request: '+esc(i.req):i.spice)+' · '+(i.drink<0?'Tanpa minuman':DR[i.drink].n);
const th=c=>`<img src="${esc(c.img||IMG)}" alt="${esc(c.n)}" onerror="this.src='${IMG}'">`;
