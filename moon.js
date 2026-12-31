// قمر حقيقي على كرة تدور
(()=>{const c=$("moon"),gl=c.getContext("webgl");if(!gl)return;const pr=gl.createProgram();
[[35633,"attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0,1);}"],
[35632,"precision mediump float;varying vec2 v;uniform sampler2D m;uniform float t;void main(){float r=dot(v,v);if(r>1.)discard;vec3 n=vec3(v,sqrt(1.-r));vec2 u=vec2(fract(atan(n.x,n.z)/6.2831853+t),.5-asin(n.y)/3.1415927);float d=.18+.95*max(dot(n,normalize(vec3(-.5,.3,.8))),0.);gl_FragColor=vec4(texture2D(m,u).rgb*d*vec3(1.12,1.07,.98),1.);}"]].forEach(([k,src])=>{const s=gl.createShader(k);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(pr,s)});
gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
const img=new Image;img.onload=()=>{gl.bindTexture(3553,gl.createTexture());gl.texImage2D(3553,0,6408,6408,5121,img);[[10241,9729],[10242,33071],[10243,33071]].forEach(([a,b])=>gl.texParameteri(3553,a,b));
let turn=0,prev=0;const u=gl.getUniformLocation(pr,"t");(function f(t=0){if(!au.paused)turn+=(t-prev)/60000;prev=t;gl.uniform1f(u,turn);gl.drawArrays(4,0,3);requestAnimationFrame(f)})()};img.src=MOON})();
