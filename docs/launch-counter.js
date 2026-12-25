// Anonymous launch statistics, shared owner GoatCounter project.
// Android uses its native client (WebView stays network-blocked). Web sends a single
// beacon per production page load; no cookies, referrer, screen size or user IDs.
(()=>{
 const ENDPOINT='https://kosnki.goatcounter.com/count';
 const PREF='autopin.launchStats.enabled.v1',PENDING='autopin.launchStats.pending.v1';
 const native=typeof window.Analytics16!=='undefined';
 const production=location.protocol==='https:'&&location.hostname==='kosnki.github.io'&&/^\/AutoPin(?:\/|$)/.test(location.pathname);
 let fallbackEnabled=true,flushing=false;
 const read=(k,f)=>{try{return localStorage.getItem(k)??f}catch(_){return f}};
 const write=(k,v)=>{try{localStorage.setItem(k,String(v));return true}catch(_){return false}};
 const privateSignal=()=>navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1';
 function enabled(){
  if(native){try{return window.Analytics16.enabled()}catch(_){return false}}
  return !privateSignal()&&read(PREF,fallbackEnabled?'1':'0')==='1';
 }
 function setEnabled(v){
  if(native){try{window.Analytics16.setEnabled(!!v)}catch(_){}return}
  fallbackEnabled=!!v;write(PREF,v?'1':'0');if(!v)write(PENDING,0);
 }
 const pending=()=>Math.min(100,Math.max(0,Number.parseInt(read(PENDING,'0'),10)||0));
 const queue=()=>write(PENDING,pending()+1);
 async function send(){
  if(!enabled())return;
  if(navigator.onLine===false){queue();return}
  const url=ENDPOINT+'?p=%2Flaunch%2Fweb&ns=1&rnd='+Math.random().toString(36).slice(2);
  try{
   await fetch(url,{method:'GET',mode:'no-cors',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',keepalive:true});
  }catch(_){if(navigator.onLine===false&&enabled())queue()}
 }
 async function flush(){
  if(flushing||!enabled()||navigator.onLine===false)return;
  flushing=true;
  try{
   const n=Math.min(20,pending());
   if(!n)return;
   // Claim the local queue first: never retry a response whose delivery is unknown.
   if(!write(PENDING,pending()-n))return;
   for(let i=0;i<n&&enabled();i++)await send();
  }finally{flushing=false}
 }
 window.AutoPinLaunchStats={enabled,setEnabled,privateSignal:()=>!native&&privateSignal()};
 if(production&&!native&&enabled()){
  void flush();
  void send();
  window.addEventListener('online',()=>void flush());
 }
})();
