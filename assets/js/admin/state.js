/* admin/state.js — Admin: state, status pesanan, fungsi bantu */
const A_ST=['Diproses','Dikirim','Sampai alamat','Selesai','Dibatalkan'];
let adminTab='overview',adminMenu='food',aOrdF='all',aOrdQ='',aFail=0,aLock=0,aConfirmFn=null;
const aSt=o=>o.status||'Diproses';
const aSc=s=>({'Diproses':'Diproses','Dikirim':'Dikirim','Sampai alamat':'Sampai','Selesai':'Selesai','Dibatalkan':'Dibatalkan'}[s]||'Diproses');
const aPill=s=>`<span class="pl s-${aSc(s||'Diproses')}">${esc(s||'Diproses')}</span>`;
const aAct=o=>['Diproses','Dikirim','Sampai alamat'].includes(aSt(o));
const aOk=o=>aSt(o)!=='Dibatalkan';
const aDate=t=>new Date(t).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const aSum=a=>a.reduce((t,o)=>t+(+o.tot||0),0);
const aEmpty=(i,t,s)=>`<div class="em2"><span>${aic(i)}</span><b>${t}</b><small>${s}</small></div>`;
