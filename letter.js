// الرسالة على ثلاث مراحل
let part=0;
const txt=document.createElement("p"),nx=document.createElement("button");
nx.id="next";nx.textContent="التالي";$("letter").append(txt,nx);
function showPart(){txt.textContent=C.letter[part];nx.hidden=part===C.letter.length-1;
 txt.style.animation="none";txt.offsetWidth;txt.style.animation="o 1.2s"}
showPart();
nx.onclick=()=>{part++;showPart();$("letter").scrollIntoView({behavior:"smooth",block:"start"})};
$("env").onclick=()=>{$("env").hidden=true;$("letter").hidden=false};
