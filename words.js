// ظهور ناعم
function words(el,text,delay=0){el.textContent="";text.split(" ").forEach((w,i)=>{const s=document.createElement("span");s.className="w";s.textContent=w;s.style.animationDelay=delay+i*.28+"s";el.append(s," ")})}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.25});
document.querySelectorAll("main section:not(:first-child)").forEach(sec=>[...sec.children].forEach((c,i)=>{if(c.tagName=="INPUT"||c.id=="say")return;c.classList.add("rv");c.style.transitionDelay=i*.15+"s";io.observe(c)}));
