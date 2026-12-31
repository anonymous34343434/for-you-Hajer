// مجرة واقعية: ترسم مرة وحدة ثم تدور بنعومة
const cv=$("sky"),x=cv.getContext("2d");let W,H,P=[],gy=.22,target=.22,mx=0,my=0,tx=0,ty=0,last=0;
const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cv.style.width=W+"px";cv.style.height=H+"px";x.setTransform(d,0,0,d,0,0)};size();onresize=size;
const gal=document.createElement("canvas"),g=gal.getContext("2d"),Z=1400,M=Z/2;gal.width=gal.height=Z;
const gauss=()=>(R()+R()+R()-1.5)/1.5,glow=(c,px,py,r,col)=>{const q=c.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,col);q.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=q;c.fillRect(px-r,py-r,r*2,r*2)};
const arm=(spread)=>{const r=Math.pow(R(),1.5),a=(R()*4|0)*1.5708+r*6+gauss()*spread;return[M+Math.cos(a)*r*M*.9+gauss()*30,M+Math.sin(a)*r*M*.9+gauss()*30,r]};
g.globalCompositeOperation="lighter";
for(let i=0;i<700;i++){const[px,py,r]=arm(.8);glow(g,px,py,20+R()*55,R()<.25&&r>.35?"rgba(90,110,190,.05)":r<.35?"rgba(255,200,130,.055)":"rgba(170,100,90,.04)")}
for(let i=0;i<22000;i++){const[px,py,r]=arm(.7),s=R()<.985?R()*1.3+.4:2.6;g.fillStyle=r<.3?`rgba(255,226,180,${R()*.8})`:R()<.3?`rgba(185,205,255,${R()*.8})`:`rgba(255,240,225,${R()*.6})`;g.fillRect(px,py,s,s)}
g.globalCompositeOperation="source-over";for(let i=0;i<260;i++){const[px,py,r]=arm(.25);if(r>.15)glow(g,px,py,10+R()*22,"rgba(12,6,8,.28)")}
g.globalCompositeOperation="lighter";glow(g,M,M,260,"rgba(255,190,110,.45)");glow(g,M,M,100,"rgba(255,232,190,.85)");
const B=Array.from({length:260},()=>({x:R(),y:R(),z:Math.pow(R(),3),f:R()*9}));
addEventListener("pointermove",e=>{tx=e.clientX/W-.5;ty=e.clientY/H-.5});
addEventListener("deviceorientation",e=>{if(e.gamma!=null){tx=e.gamma/60;ty=(e.beta-45)/90}});
function boom(px=W*(.15+R()*.7),py=H*(.12+R()*.35)){const hue=[42,30,12,48,340][R()*5|0];for(let i=0;i<150;i++){const a=R()*6.283,z=R()*2-1,v=Math.sqrt(1-z*z)*(4+R()*1.6);P.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,d:.007+R()*.007,hue,t:[]})}glow(x,px,py,150,`hsla(${hue},100%,80%,.6)`)}
function rocket(){P.push({x:W*(.2+R()*.6),y:H,vx:R()-.5,vy:-Math.sqrt(H*(.5+R()*.3)*.3),l:1,d:0,up:1,hue:42,t:[]})}
(function loop(t=0){const k=Math.min(3,(t-last)/16.67||1);last=t;mx+=(tx-mx)*.05*k;my+=(ty-my)*.05*k;gy+=(target-gy)*.025*k;
 x.clearRect(0,0,W,H);x.globalCompositeOperation="lighter";
 B.forEach(s=>{x.fillStyle=`rgba(235,238,255,${.3+.5*Math.abs(Math.sin(t/1300+s.f))})`;x.beginPath();x.arc(s.x*W-mx*40*s.z,((s.y*H-scrollY*.15*s.z-my*40*s.z)%H+H)%H,.4+s.z*1.3,0,7);x.fill()});
 const rad=Math.min(W,560)*.78;x.save();x.translate(W/2+mx*60,H*gy+my*40);x.rotate(-.3+mx*.25);x.scale(1,.55+my*.2);x.rotate(t/38000);x.drawImage(gal,-rad,-rad,rad*2,rad*2);x.restore();
 const next=[];x.lineCap="round";P.forEach(p=>{p.t.push([p.x,p.y]);if(p.t.length>9)p.t.shift();const drag=p.up?1:Math.pow(.965,k);p.vx*=drag;p.vy=p.vy*drag+(p.up?.15:.055)*k;p.x+=p.vx*k;p.y+=p.vy*k;p.l-=p.d*k;
  x.strokeStyle=`hsla(${p.hue},100%,70%,${Math.max(0,p.l)*.65})`;x.lineWidth=1.6;x.beginPath();p.t.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.lineTo(p.x,p.y);x.stroke();
  if(p.l>.3||R()<.4){x.fillStyle=`hsla(${p.hue},100%,90%,${Math.max(0,p.l)})`;x.fillRect(p.x-1,p.y-1,2.2,2.2)}
  if(p.up&&p.vy>=0)setTimeout(boom,0,p.x,p.y);else if(p.l>0)next.push(p)});P=next;x.globalCompositeOperation="source-over";
 requestAnimationFrame(loop)})();
