/* गिनती: बिना नाम, केवल संख्या। abacus पर हर नाम का एक काउंटर; 6 महीने बिना उपयोग के रहे तो मिट जाता है। */
var GINTI=(()=>{
 const K='jankhel.',get=(k,d)=>{try{return JSON.parse(localStorage.getItem(K+k))??d}catch{return d}},set=(k,v)=>{try{localStorage.setItem(K+k,JSON.stringify(v))}catch{}};
 const t=new URLSearchParams(location.search).get('janch');if(t!==null)set('janch',t!=='0');
 const test=get('janch',false),A='https://abacus.jasoncameron.dev/',NS=test?'mamatva-janch':'mamatva-janganana-quiz';
 const day=(o=0)=>new Date(Date.now()+19800000-o*864e5).toISOString().slice(0,10).replace(/-/g,'');
 let busy=false;
 async function flush(){if(busy||!navigator.onLine)return;busy=true;
  try{for(let q;(q=get('kataar',[])).length;){const r=await fetch(A+'hit/'+NS+'/'+q[0],{cache:'no-store'});if(!r.ok)break;set('kataar',get('kataar',[]).slice(1))}}catch{}
  busy=false}
 const hit=k=>{if(get('malik',false)&&!test)return;set('kataar',[...get('kataar',[]),k].slice(-60));flush()};
 const once=(f,k)=>{if(get(f,false))return;set(f,1);hit(k)};
 let last=0;
 function solved(){once('g.kheli','kheli');const d=day();if(get('g.din','')!==d){set('g.din',d);hit('din-'+d)}
  let n=get('g.n',0)+1;if(n>=10){n=0;hit('sawal10')}set('g.n',n);
  const now=Date.now();let s=get('g.s',0)+(last?Math.min(60,(now-last)/1000):20);last=now;if(s>=600){s-=600;hit('minute10')}set('g.s',s)}
 async function read(k){const r=await fetch(A+'get/'+NS+'/'+k,{cache:'no-store'});if(r.status===404)return 0;if(!r.ok)throw r.status;const v=(await r.json()).value;if(typeof v!=='number')throw 0;return v}
 addEventListener('online',flush);
 return{get,set,once,solved,read,day,flush,test}})();
