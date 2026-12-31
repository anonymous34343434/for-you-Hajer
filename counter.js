// العداد
$("since").textContent=C.startDate;
const start=new Date(C.startDate+"T00:00:00");
function tick(){const n=new Date,s=Math.max(0,(n-start)/1000|0),put=(i,v,u)=>$(i).innerHTML=v+"<small>"+u+"</small>";
 put("d",s/86400|0,"يوم");put("h",(s/3600|0)%24,"ساعة");put("m",(s/60|0)%60,"دقيقة");put("s",s%60,"ثانية");
 const add=k=>{const d=new Date(start.getFullYear(),start.getMonth()+k,1);d.setDate(Math.min(start.getDate(),new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return d};
 let k=(n.getFullYear()-start.getFullYear())*12+n.getMonth()-start.getMonth();if(add(k)>n)k--;k=Math.max(0,k);
 $("ymd").textContent=`${k/12|0} سنوات و ${k%12} شهور و ${Math.max(0,(n-add(k))/864e5|0)} يوم`}
tick();setInterval(tick,1000);
