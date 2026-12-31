// مشغل القمر
for(let i=0;i<150;i++){const s=document.createElement("i"),a=R()*6.283,d=116+(R()+R()+R()-1.5)*18,z=Math.pow(R(),4)*2.6+.8,c=["#ffffff","#cfdcff","#ffe6bd"][R()*3|0];
s.style.cssText=`left:${140+Math.cos(a)*d}px;top:${140+Math.sin(a)*d}px;width:${z}px;height:${z}px;background:${c};opacity:${.25+R()*.4};box-shadow:0 0 ${z*2.5}px ${c};animation-delay:-${R()*5}s`;$("ring").append(s)}
$("st").textContent=C.songTitle;au.src=C.song;
$("play").onclick=()=>au.paused?au.play().catch(()=>$("st").textContent="أضف ملف song.mp3"):au.pause();
au.onplay=()=>{$("music").classList.add("on");$("ic").setAttribute("d","M7 5h3.5v14H7zM13.5 5H17v14h-3.5z")};au.onpause=()=>{$("music").classList.remove("on");$("ic").setAttribute("d","M8 5.5v13l11-6.5z")};
au.ontimeupdate=()=>$("bar").value=au.currentTime/au.duration||0;
$("bar").oninput=()=>{if(au.duration)au.currentTime=$("bar").value*au.duration};
