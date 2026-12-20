const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const K=DB.cards,POOL={EB:'Epic / Big Time',ALL:'รวม Show Time'};
const img=(i,a='')=>`<img loading="lazy" src="https://efimg.com/efootballhub22/images/mini-cards/mini-cards/${i}_l.png" alt="${esc(a)}">`;
const sign=(d,k=1)=>(d=+d.toFixed(k),0)||`<span class="num ${d>0.004?'up':d<-0.004?'down':''}">${d>0?'+':d<0?'−':'±'}${Math.abs(d).toFixed(k)}</span>`;
const GEN={LCB:'CB',RCB:'CB',LCMF:'CMF',RCMF:'CMF',LCF:'CF',RCF:'CF',LAMF:'AMF',RAMF:'AMF'},gen=s=>GEN[s]||s;
const chips=b=>'<div class="chips">'+b.map((n,k)=>n?`<span><b class="num">${n}</b> ${esc(DB.cat[k])}</span>`:'').join('')+'</div>';
const who=(i,sub='')=>i?`<div class="who">${img(i)}<div>${esc(K[i].s)}${sub?`<small>${esc(sub)}</small>`:''}</div></div>`:'<i class="none">ไม่มีตัวที่ผ่านเกณฑ์</i>';
const team=(p,c)=>DB.teams.find(t=>t.pool===p&&t.coach===c);
const ranked=p=>DB.teams.filter(t=>t.pool===p).sort((a,b)=>a.rank-b.rank);
const press=(el,on)=>el.setAttribute('aria-pressed',on);
{ // shared top bar
  const here=location.pathname.split('/').pop()||'index.html';
  const links=[['index.html','ทีม'],['builds.html','Build 161 ใบ'],['subs.html','เปลี่ยนตัว'],['players.html','รายชื่อและพลังรวม'],['compare.html','เทียบทีม']];
  $('header.site').innerHTML=`<div class="in"><a class="brand" href="index.html">eFootball 2027 · V3.5.2</a><nav class="main" aria-label="เมนู">${links.map(([u,n])=>`<a href="${u}"${u===here?' aria-current="page"':''}>${n}</a>`).join('')}<a href="../">หน้าหลัก</a></nav></div>`;
  const nav=$('nav.main'),cur=$('nav.main [aria-current]');
  if(cur)nav.scrollLeft=cur.offsetLeft-nav.offsetLeft-40;
}
// Pool and coach selects shared by the list pages; the choice is kept in the address.
function filters(all,draw){
  const q=new URLSearchParams(location.hash.slice(1)),names=ranked('EB').map(t=>t.coach).sort(),pool=$('#pool'),coach=$('#coach');
  pool.innerHTML=Object.entries(POOL).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
  if(POOL[q.get('pool')])pool.value=q.get('pool');
  if(coach){
    coach.innerHTML=(all?'<option value="">ทุกโค้ช</option>':'')+names.map(n=>`<option>${esc(n)}</option>`).join('');
    if(names.includes(q.get('coach')))coach.value=q.get('coach');
  }
  const go=()=>{history.replaceState(null,'','#'+new URLSearchParams({pool:pool.value,...(coach&&{coach:coach.value})}));draw()};
  pool.onchange=go;if(coach)coach.onchange=go;
}
