const HEART='<svg class="hrt" viewBox="0 0 100 92"><defs><radialGradient id="hg" cx=".35" cy=".28" r=".85"><stop stop-color="#fff6dc"/><stop offset=".3" stop-color="#efc987"/><stop offset=".75" stop-color="#c8964a"/><stop offset="1" stop-color="#7a5422"/></radialGradient></defs><path d="M50 88C22 68 4 50 4 29C4 14 15 4 28 4c10 0 18 6 22 15C54 10 62 4 72 4c13 0 24 10 24 25c0 21-18 39-46 59z" fill="url(#hg)" stroke="#efc987" stroke-width="1.8"/><path d="M16 30C16 20 22 14 31 13" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="4" stroke-linecap="round"/></svg>';
// قلب النجوم
const pts=[[180,95],[235,40],[305,45],[340,115],[300,190],[180,300],[60,190],[20,115],[55,45],[125,40]],svg=$("heart"),el=(n,a)=>{const e=document.createElementNS("http://www.w3.org/2000/svg",n);for(const k in a)e.setAttribute(k,a[k]);svg.append(e);return e};
let at=0;const line=(a,b)=>svg.prepend(el("line",{x1:pts[a][0],y1:pts[a][1],x2:pts[b][0],y2:pts[b][1]}));
const stars=pts.map(([px,py],i)=>{const s=el("text",{x:px,y:py});s.textContent="✦";s.onclick=()=>{if(i!==at)return;
 s.setAttribute("class","on");if(i)line(i-1,i);words($("say"),C.stars[i]);at++;
 if(at<10)stars[at].setAttribute("class","next");else{line(9,0);setTimeout(()=>{words($("say"),C.finale);$("say").insertAdjacentHTML("beforeend",HEART)},3800)}};return s});
stars[0].setAttribute("class","next");
