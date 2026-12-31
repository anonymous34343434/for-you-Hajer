// موسيقى الخلفية (الملف محفوظ داخل bg-data.js)
const BG_VOL=.15, // أعلى صوت للخلفية من 0 إلى 1
 BG_WAIT=3,       // كم ثانية بعد الرمز تبدأ
 BG_RISE=8;       // مدة التدرج من الصفر بالثواني
let ac,bg,song,ready=false;
function ramp(node,to,sec,wait=0){const g=node.gain,t=ac.currentTime,v=g.value;
 g.cancelScheduledValues(t);g.setValueAtTime(v,t);g.setValueAtTime(v,t+wait);g.linearRampToValueAtTime(to,t+wait+sec)}
function startBg(){
 const A=window.AudioContext||window.webkitAudioContext;if(ac||!A)return;
 ac=new A;ac.resume();bg=ac.createGain();bg.gain.value=0;bg.connect(ac.destination);
 // تدرج الأغنية نفسها (لما يكون الموقع مرفوع على النت)
 if(location.protocol!=="file:"){song=ac.createGain();ac.createMediaElementSource(au).connect(song);song.connect(ac.destination)}
 const bytes=Uint8Array.from(atob(BG_DATA.split(",").pop()),c=>c.charCodeAt(0));
 ac.decodeAudioData(bytes.buffer,buf=>{const s=ac.createBufferSource();s.buffer=buf;s.loop=true;s.connect(bg);s.start();ready=true;
  if(au.paused)ramp(bg,BG_VOL,BG_RISE,BG_WAIT)})}
let fi;
au.addEventListener("play",()=>{if(!ac)return;ac.resume();ramp(bg,0,3);
 if(song){song.gain.value=0;ramp(song,1,4,1)}
 else{clearInterval(fi);au.volume=0;let v=0;fi=setInterval(()=>{v=Math.min(1,v+.025);au.volume=v;if(v>=1)clearInterval(fi)},100)}});
au.addEventListener("pause",()=>{clearInterval(fi);if(ready){ac.resume();ramp(bg,BG_VOL,5,.5)}});
