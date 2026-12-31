// الرمز
let typed="";const au=$("au"),dots=()=>$("dots").innerHTML=[[0,2],[2,4],[4,8]].map(([a,b])=>"<span>"+typed.padEnd(C.code.length,"•").slice(a,b)+"</span>").join("");
$("hint").textContent=C.hint;dots();
["1","2","3","4","5","6","7","8","9","","0","⌫"].forEach(k=>{const b=document.createElement(k?"button":"span");b.textContent=k;$("pad").append(b);
 if(k)b.onclick=()=>{typed=k=="⌫"?typed.slice(0,-1):(typed+k).slice(0,C.code.length);dots();
  if(typed.length<C.code.length)return;
  if(typed!==C.code){$("dots").className="shake";setTimeout(()=>{typed="";dots();$("dots").className=""},600);return}
  $("lock").hidden=true;document.querySelector("main").hidden=false;scrollTo(0,0);target=.78;startBg();$('bq').play().catch(()=>{});
  for(let i=0;i<7;i++)setTimeout(rocket,i*350);words(document.querySelector("h1"),"2027",1.3);words($("greet"),C.greeting,1.9)}});
