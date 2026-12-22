(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const bp=2048,Tp=10,qh="diorame:image-decoded",Yo=new Map;function $h(t,e){const n=Yo.get(t);if(n&&n.src===e.src)return n;const i=new Image,r={src:e.src,img:i,ready:!1,done:Promise.resolve()};return r.done=new Promise(s=>{i.onload=()=>{if(Math.max(i.naturalWidth,i.naturalHeight)>bp){s();return}const a=()=>{r.ready=!0,typeof window<"u"&&window.dispatchEvent(new Event(qh)),s()};i.decode?i.decode().then(a,a):a()},i.onerror=()=>s()}),i.src=e.src,Yo.set(t,r),r}function Ap(t,e){if(!e)return null;const n=$h(t,e);return n.ready?n.img:null}function wp(t){const e=Yo.get(t);return e?.ready?e.img:null}function Rp(t){return t?Promise.all(Object.entries(t).map(([e,n])=>$h(e,n).done)).then(()=>{}):Promise.resolve()}const Pp=""+new URL("inter-latin-700-normal-Yt3aPRUw.woff2",import.meta.url).href,Lp=""+new URL("courier-prime-latin-700-normal-D1YCjmaD.woff2",import.meta.url).href,Cp=""+new URL("cinzel-latin-700-normal-Dkw14w9r.woff2",import.meta.url).href,Ip=""+new URL("bangers-latin-400-normal-DeHY8Ncq.woff2",import.meta.url).href,Dp=""+new URL("inknut-antiqua-latin-700-normal-CzrtjrSc.woff2",import.meta.url).href,Np=4e-4,Op=1.5,Up=8,Fp=8,jt=1e4,da=50,Xl=[{hex:"#000000",nameKey:"palette.color.black",isDark:!0},{hex:"#2f2f30",nameKey:"palette.color.charcoal",isDark:!0},{hex:"#d0ddd9",nameKey:"palette.color.silver",isDark:!1},{hex:"#FFFFFF",nameKey:"palette.color.white",isDark:!1},{hex:"#2B5735",nameKey:"palette.color.forest",isDark:!0},{hex:"#3E7A66",nameKey:"palette.color.pine",isDark:!0},{hex:"#42AA6C",nameKey:"palette.color.sage",isDark:!1},{hex:"#6FD452",nameKey:"palette.color.lime",isDark:!1},{hex:"#8BF989",nameKey:"palette.color.mint",isDark:!1},{hex:"#223d57",nameKey:"palette.color.navy",isDark:!0},{hex:"#4261a1",nameKey:"palette.color.cobalt",isDark:!0},{hex:"#387fba",nameKey:"palette.color.blue",isDark:!1},{hex:"#5ba3d3",nameKey:"palette.color.sky",isDark:!1},{hex:"#8bcfd0",nameKey:"palette.color.teal",isDark:!1},{hex:"#80355b",nameKey:"palette.color.plum",isDark:!0},{hex:"#8569cd",nameKey:"palette.color.lavender",isDark:!1},{hex:"#bd301e",nameKey:"palette.color.brick",isDark:!0},{hex:"#e73d3d",nameKey:"palette.color.red",isDark:!1},{hex:"#E66FB1",nameKey:"palette.color.rose",isDark:!1},{hex:"#F2BDC1",nameKey:"palette.color.blush",isDark:!1},{hex:"#BD9357",nameKey:"palette.color.sand",isDark:!1},{hex:"#ed8d51",nameKey:"palette.color.peach",isDark:!1},{hex:"#F5DB6A",nameKey:"palette.color.butter",isDark:!1},{hex:"#FDEAC9",nameKey:"palette.color.cream",isDark:!1}],Yl=[{hex:"#120F16",nameKey:"palette.colorAlt.black",isDark:!0},{hex:"#2A2F38",nameKey:"palette.colorAlt.darkGrey",isDark:!0},{hex:"#D0D0C8",nameKey:"palette.colorAlt.lightGrey",isDark:!1},{hex:"#F2F0EA",nameKey:"palette.colorAlt.offWhite",isDark:!1},{hex:"#2F3D1E",nameKey:"palette.colorAlt.darkGreen",isDark:!0},{hex:"#355A1E",nameKey:"palette.colorAlt.green",isDark:!0},{hex:"#6E7B3F",nameKey:"palette.colorAlt.olive",isDark:!1},{hex:"#9DBA7A",nameKey:"palette.colorAlt.lightGreen",isDark:!1},{hex:"#c0af8a",nameKey:"palette.colorAlt.beige",isDark:!1},{hex:"#27454A",nameKey:"palette.colorAlt.darkTeal",isDark:!0},{hex:"#4E5F78",nameKey:"palette.colorAlt.blueGrey",isDark:!0},{hex:"#5F7FA6",nameKey:"palette.colorAlt.blue",isDark:!1},{hex:"#5C8F8C",nameKey:"palette.colorAlt.teal",isDark:!1},{hex:"#8FA9C4",nameKey:"palette.colorAlt.lightBlue",isDark:!1},{hex:"#422c50",nameKey:"palette.colorAlt.darkPurple",isDark:!0},{hex:"#7476db",nameKey:"palette.colorAlt.greyBlue",isDark:!1},{hex:"#661e40",nameKey:"palette.colorAlt.darkMaroon",isDark:!0},{hex:"#a53729",nameKey:"palette.colorAlt.rust",isDark:!0},{hex:"#C94A4A",nameKey:"palette.colorAlt.red",isDark:!1},{hex:"#dabec4",nameKey:"palette.colorAlt.pink",isDark:!1},{hex:"#8A5231",nameKey:"palette.colorAlt.brown",isDark:!0},{hex:"#D07A2D",nameKey:"palette.colorAlt.orange",isDark:!1},{hex:"#C2B84D",nameKey:"palette.colorAlt.yellowGreen",isDark:!1},{hex:"#e9dd71",nameKey:"palette.colorAlt.yellow",isDark:!1}],Nt={angle:90,intensity:.2,gradType:"solid"};[...Xl.filter(t=>t.isDark).map(t=>t.hex),...Yl.filter(t=>t.isDark).map(t=>t.hex)];new Map([...Xl.map(t=>[t.hex,t.nameKey]),...Yl.map(t=>[t.hex,t.nameKey])]);const ls=Xl.map(t=>t.hex),Na=Yl.map(t=>t.hex),Pe=150,Sr=10,Fc=50;function Zh(t,e){const n=e*-Pe;return!t.shapes.some(i=>i.zIndex===n&&!i.isEraser)}function ql(t){const e=[];for(let n=0;n<t.totalLayers;n++)!Zh(t,n)&&!t.hiddenLayers.includes(n)&&!t.locked3DLayers.includes(n)&&e.push(n);return e}function Bp(t){const e=ql(t);if(e.length===0)return{prev:null,next:null};const n=t.currentLayerIndex,i=e.indexOf(n);if(i!==-1)return{prev:i>0?e[i-1]:null,next:i<e.length-1?e[i+1]:null};let r=null,s=null;for(const a of e)if(a<n)r=a;else if(a>n){s=a;break}return{prev:r,next:s}}const cs=t=>{if(t.textMatrix)return t.textMatrix;const e=t.rotation||0;return[Math.cos(e),Math.sin(e),-Math.sin(e),Math.cos(e)]},Kh=t=>({textMatrix:t,rotation:Math.atan2(t[1],t[0])}),$l=(t,e)=>{const n=t.fontSize||40;if(!e.nonUniform&&!t.textMatrix)return{fontSize:n*e.scale,rotation:(t.rotation||0)+e.rotation};const[i,r,s,a]=cs(t),o=Math.cos(e.rotation),l=Math.sin(e.rotation),c=e.nonUniform?e.sx:1,u=e.nonUniform?e.sy:1,f=c*o,h=-c*l,d=u*l,m=u*o;return{fontSize:e.nonUniform?n:n*e.scale,...Kh([f*i+h*r,d*i+m*r,f*s+h*a,d*s+m*a])}},kp=(t,e)=>{const[n,i,r,s]=cs(t);return Kh(e==="horizontal"?[-n,i,-r,s]:[n,-i,r,-s])},Jh=1,Qh=70,zp=(t,e=20)=>{if(t.length<2)return t;const n=[],i=[],r=t.length;for(let s=0;s<r;s++){const a=t[s];let o=0,l=0;if(s===0){const x=t[s+1];o=x.x-a.x,l=x.y-a.y}else if(s===r-1){const x=t[s-1];o=a.x-x.x,l=a.y-x.y}else{const x=t[s-1],p=t[s+1];o=p.x-x.x,l=p.y-x.y}const c=Math.hypot(o,l);if(c===0)continue;const u=-l/c,f=o/c,h=s/(r-1),d=Math.sin(h*Math.PI),m=e/2*d;n.push({x:a.x+u*m,y:a.y+f*m}),i.push({x:a.x-u*m,y:a.y-f*m})}return[...n,...i.reverse()]},Gp=(t,e=20)=>{if(t.length<2)return t;const n=[],i=Math.max(e/4,2);for(let f=0;f<t.length-1;f++){const h=t[f],d=t[f+1],m=d.x-h.x,x=d.y-h.y,p=Math.hypot(m,x);if(n.push(h),p>i){const g=Math.ceil(p/i);for(let y=1;y<g;y++){const b=y/g;n.push({x:h.x+m*b,y:h.y+x*b})}}}n.push(t[t.length-1]);let r=[...n];const s=3,a=.3;for(let f=0;f<s;f++){const h=[];for(let d=0;d<r.length;d++)if(d===0||d===r.length-1)h.push(r[d]);else{const m=r[d-1],x=r[d],p=r[d+1];h.push({x:x.x*(1-a)+(m.x+p.x)*a*.5,y:x.y*(1-a)+(m.y+p.y)*a*.5})}r=h}const o=[],l=[],c=r.length,u=e/2;for(let f=0;f<c;f++){const h=r[f];let d=0,m=0;if(f===0&&c>1){const y=r[f+1];d=y.x-h.x,m=y.y-h.y}else if(f>0){const y=r[f-1];d=h.x-y.x,m=h.y-y.y}const x=Math.hypot(d,m);if(x===0)continue;const p=-m/x,g=d/x;o.push({x:h.x+p*u,y:h.y+g*u}),l.push({x:h.x-p*u,y:h.y-g*u})}return[...o,...l.reverse()]},jh=t=>(t=t+2654435769|0,t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^t>>>16)>>>0),fa=(t,e)=>jh(t^e*2654435761)/4294967295*2-1,Oi=(t,e)=>{const n=Math.floor(e),i=e-n,r=fa(t,n),s=fa(t,n+1),a=i*i*(3-2*i);return r+(s-r)*a},qo=t=>{if(t.length===0)return 0;const e=t[0],n=t[Math.min(1,t.length-1)],i=t[t.length-1];return jh(Math.round(e.x*100)^Math.round(e.y*73)^Math.round(n.x*51)^Math.round(i.y*37)^t.length*7919)},Hp=(t,e,n,i,r)=>{const s=Math.hypot(n.x-e.x,n.y-e.y);(!t||Math.hypot(e.x-t.x,e.y-t.y)<1e-6)&&(t={x:2*e.x-n.x,y:2*e.y-n.y}),(!i||Math.hypot(i.x-n.x,i.y-n.y)<1e-6)&&(i={x:2*n.x-e.x,y:2*n.y-e.y});const a=Math.sqrt(Math.hypot(e.x-t.x,e.y-t.y)),o=a+Math.sqrt(s),l=o+Math.sqrt(Math.hypot(i.x-n.x,i.y-n.y)),c=a+(o-a)*r,u=(p,g,y,b)=>{const v=(c-y)/(b-y);return{x:p.x+(g.x-p.x)*v,y:p.y+(g.y-p.y)*v}},f=u(t,e,0,a),h=u(e,n,a,o),d=u(n,i,o,l),m=u(f,h,0,o),x=u(h,d,a,l);return u(m,x,a,o)},Vp=(t,e)=>{const n=[];for(let i=0;i<t.length-1;i++){const r=t[i],s=t[i+1],a=s.x-r.x,o=s.y-r.y,l=Math.hypot(a,o);if(n.push(r),l>e){const c=Math.ceil(l/e);for(let u=1;u<c;u++)n.push(Hp(t[i-1],r,s,t[i+2],u/c))}}return n.push(t[t.length-1]),n},Wp=(t,e)=>{const n=new Array(t.length);n[0]=t[0],n[t.length-1]=t[t.length-1];for(let i=1;i<t.length-1;i++){const r=t[i-1],s=t[i],a=t[i+1];n[i]={x:s.x*(1-e)+(r.x+a.x)*e*.5,y:s.y*(1-e)+(r.y+a.y)*e*.5}}return n},ed=t=>qo(t),td=(t,e=20,n,i)=>{if(t.length<2)return t;if(i){const p=g=>({x:-g.x,y:g.y});return td(t.map(p),e,n??qo(t)).map(p)}const r=n??qo(t),s=Math.max(e/5,1.5);let a=Vp(t,s);for(let p=0;p<3;p++)a=Wp(a,.3);const o=e*.1,l=.05;for(let p=1;p<a.length-1;p++){const g=a[p-1],y=a[Math.min(p+1,a.length-1)],b=y.x-g.x,v=y.y-g.y,E=Math.hypot(b,v);if(E===0)continue;const S=-v/E,_=b/E,T=fa(r,Math.round(p*l*1e3))+.5*fa(r+9991,Math.round(p*l*2e3));a[p]={x:a[p].x+S*T*o,y:a[p].y+_*T*o}}const c=new Array(a.length);c[0]=0;for(let p=1;p<a.length;p++){const g=a[p].x-a[p-1].x,y=a[p].y-a[p-1].y;c[p]=c[p-1]+Math.hypot(g,y)}c[a.length-1];const u=e/2,f=[],h=[];for(let p=0;p<a.length;p++){const g=a[p];let y=0,b=0;p===0?(y=a[1].x-g.x,b=a[1].y-g.y):p===a.length-1?(y=g.x-a[p-1].x,b=g.y-a[p-1].y):(y=a[p+1].x-a[p-1].x,b=a[p+1].y-a[p-1].y);const v=Math.hypot(y,b);if(v===0)continue;const E=-b/v,S=y/v,_=c[p]/(e*4),T=1+.22*Oi(r+4441,_)+.1*Oi(r+5557,_*2.2),R=u*T,P=Math.max(e*5,35),C=c[p]/P,N=1+.15*Oi(r+7727,C)+.08*Oi(r+1123,C*2.5),L=1+.15*Oi(r+8839,C+.5)+.08*Oi(r+2237,C*2.5+.5);f.push({x:g.x+E*R*N,y:g.y+S*R*N}),h.push({x:g.x-E*R*L,y:g.y-S*R*L})}const d=8,m=[],x=[];if(f.length>0&&h.length>0){const p=h[0],g=f[0],y=a[0],b={x:a[1].x-y.x,y:a[1].y-y.y},v=Math.hypot(b.x,b.y)||1,E=b.x/v,S=b.y/v,_=(g.x+p.x)/2,T=(g.y+p.y)/2,R=Math.hypot(g.x-p.x,g.y-p.y)/2,P=g.x-_,C=g.y-T,N=-E*R,L=-S*R;for(let ce=1;ce<d;ce++){const Le=Math.PI*(1-ce/d);m.push({x:_+P*Math.cos(Le)+N*Math.sin(Le),y:T+C*Math.cos(Le)+L*Math.sin(Le)})}const I=f[f.length-1],O=h[h.length-1],H=a[a.length-1],B=Math.max(0,a.length-2),q={x:H.x-a[B].x,y:H.y-a[B].y},W=Math.hypot(q.x,q.y)||1,$=q.x/W,ie=q.y/W,te=(I.x+O.x)/2,we=(I.y+O.y)/2,Y=Math.hypot(I.x-O.x,I.y-O.y)/2,re=I.x-te,le=I.y-we,pe=$*Y,se=ie*Y;for(let ce=1;ce<d;ce++){const Le=Math.PI*(ce/d);x.push({x:te+re*Math.cos(Le)+pe*Math.sin(Le),y:we+le*Math.cos(Le)+se*Math.sin(Le)})}}return[...m,...f,...x,...h.reverse()]},Xp=(t,e,n,i,r)=>t==="tapered"?zp(e,n):t==="ink"?td(e,n,i,r):Gp(e,n),Oa=t=>!!t.originalPoints&&t.originalPoints.length>0,ai=t=>t.brushMode==="ink"&&t.inkSeed===void 0&&Oa(t)?{...t,inkSeed:ed(t.originalPoints)}:t;function Rn(t,e,n){const i=e*-Pe;let r;for(const s of t)if(!(s.zIndex!==i||!Oa(s)||s.brushThickness===void 0)){if(n&&s.brushThickness===n.thickness&&(s.brushMode??n.mode)===n.mode)return n;r=s}return r?{thickness:r.brushThickness,mode:r.brushMode??n?.mode??"tapered"}:n}function nd(t,e){const n=t.totalLayers===e.totalLayers&&Yp(t.shapes,e.shapes),i={};for(let r=0;r<e.totalLayers;r++){const s=e.layerBrushSettings[r],a=n&&t.layerBrushSettings[r]||s;let o=Rn(e.shapes,r,a);o!==a&&s&&s!==a&&(o=Rn(e.shapes,r,s)),o&&(i[r]=o)}return i}function Yp(t,e){const n=new Map;for(const i of t)i.id&&n.set(i.id,i.zIndex);for(const i of e){if(!i.id)continue;const r=n.get(i.id);if(r!==void 0&&r!==i.zIndex)return!1}return!0}const qp=t=>t<1?Math.max(.1,Math.round(t*10)/10):Math.round(t);function Bc(t,e){const n=e*-Pe;let i=1/0,r=-1/0;for(const s of t){if(s.zIndex!==n||!Oa(s)||s.brushThickness===void 0)continue;const a=qp(s.brushThickness);a<i&&(i=a),a>r&&(r=a)}return r===-1/0?null:{min:i,max:r,mixed:i!==r}}function $p(t,e){const n=e*-Pe;let i=1/0,r=-1/0;for(const s of t)s.zIndex!==n||!Oa(s)||s.brushThickness===void 0||(s.brushThickness<i&&(i=s.brushThickness),s.brushThickness>r&&(r=s.brushThickness));return r===-1/0?{kMin:1,kMax:1}:{kMin:Math.min(1,Math.ceil(Jh/i*10-1e-9)/10),kMax:Math.max(1,Math.floor(Qh/r*10+1e-9)/10)}}const Kn=t=>t*-Pe,kc=t=>Math.round(t.zIndex/-Pe),Zp=t=>{const e=t.currentLayerIndex;return e>0&&!Zh(t,e)&&!t.hiddenLayers.includes(e)&&!t.hiddenLayers.includes(e-1)&&!t.textSession.isActive&&!t.isDrawing&&!(t.isAnimationMode&&t.isAnimationPlaying)},zc=(t,e,n)=>(jt+e-n)/(jt+t-n),Gc=(t,e,n)=>{const i=ai(t),r=a=>({...a,x:a.x*n,y:a.y*n}),s={...i,zIndex:e,points:i.points.map(r)};return i.originalPoints&&(s.originalPoints=i.originalPoints.map(r)),i.eraserPolygon&&(s.eraserPolygon=i.eraserPolygon.map(r)),i.brushThickness!==void 0&&(s.brushThickness=i.brushThickness*n),i.type==="text"&&Object.assign(s,$l(i,{rotation:0,scale:n,sx:n,sy:n,nonUniform:!0})),s},Ar=(t,e)=>{const n={};for(const i of Object.keys(t)){const r=Number(i);r!==e&&(n[r>e?r-1:r]=t[r])}return n},Hc=(t,e)=>t.filter(n=>n!==e).map(n=>n>e?n-1:n),Kp=(t,e)=>{if(!Zp(t))return t;const n=t.currentLayerIndex,i=n-1,r=Kn(i),s=Kn(n),a=t.shapes.map((S,_)=>S.t===void 0?{...S,t:_-t.shapes.length}:S),o=a.filter(S=>kc(S)===n),l=o.some(S=>S.isEraser||S.isDrawInside||S.isDrawBehind),c=`g${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,u=zc(Kn(n),Kn(i),s),f=o.map(S=>{const _=Gc(S,Kn(i),u);return l?{..._,group:[c,...S.group??[]]}:_}),h=a.flatMap(S=>{const _=kc(S);return _===n?[]:_<n?[S]:[Gc(S,Kn(_-1),zc(Kn(_),Kn(_-1),s))]}),d=Ar(t.layerRenderModes,n),m=Ar(t.layerGradParams,n),x=Ar(t.layerBrushSettings,n),p=Rn([...h,...f],i,x[i])||{thickness:t.currentBrushThickness,mode:t.brushMode},g=t.paletteApplyToAllSnapshot,y=t.postProcessing.focusTargetLayer,b={...t,shapes:[...h,...f],totalLayers:t.totalLayers-1,currentLayerIndex:i,isLayerSelected:!0,camera:{...t.camera,z:r,rotation:0},hiddenLayers:Hc(t.hiddenLayers,n),locked3DLayers:Hc(t.locked3DLayers,n),layerRenderModes:d,layerGradParams:m,layerBrushSettings:x,paletteApplyToAllSnapshot:g&&{layerRenderModes:Ar(g.layerRenderModes,n),layerGradParams:Ar(g.layerGradParams,n)},paletteMode:d[i]||"flat",currentBrushThickness:p.thickness,brushMode:p.mode,postProcessing:y>=n?{...t.postProcessing,focusTargetLayer:y-1}:t.postProcessing,isDirty:!0},{history:v,index:E}=e(b);return{...b,history:v,historyIndex:E}},Vc=t=>Math.round(Math.abs(t.zIndex)/Pe),es=(t,e,n,i)=>{if(t.length===0)return[];const r=new Map;for(const a of n)r.set(a.id,Vc(a));const s=new Set;for(const a of t){let o=!1;for(const l of e){if(Vc(l)!==a)continue;const c=r.get(l.id);c!==void 0&&(s.add(c),o=!0)}!o&&a<i&&s.add(a)}return[...s].sort((a,o)=>a-o)},id=(t,e,n,i)=>t<0?t:es([t],e,n,i)[0]??-1,Zl=(t,e,n)=>t<0?t:n===1?t>=e?t+1:t:t===e?-1:t>e?t-1:t;function rd(t,e,n){return e?(e.mode??t.mode)===t.mode?{format:e[n]}:{otherFormat:e[n]}:{}}function sd(t,e,n){const i=t.pointOfInterest,r=e?.[n==="before"?"after":"before"];return e&&i&&r&&i.x===r.x&&i.y===r.y&&i.z===r.z?{pointOfInterest:e[n]}:{}}function mt(t,e,n){let i=t.slice(0,e+1);return i.push(n),i.length>Fc&&(i=i.slice(i.length-Fc)),{history:i,index:i.length-1}}function gt(t){return{shapes:t.shapes,totalLayers:t.totalLayers,layerRenderModes:t.layerRenderModes,layerGradParams:t.layerGradParams,layerBrushSettings:t.layerBrushSettings[t.currentLayerIndex]?t.layerBrushSettings:{...t.layerBrushSettings,[t.currentLayerIndex]:{thickness:t.currentBrushThickness,mode:t.brushMode}},activePaletteId:t.activePaletteId}}function wi(t,e,n){const i=t.slice();return i[e]={...i[e],...n},i}function Jp(t){if(t.historyIndex<=0)return t;const e=t.historyIndex-1,n=t.history[e],i=n.totalLayers!==t.totalLayers?Math.min(t.currentLayerIndex,n.totalLayers-1):t.currentLayerIndex,r=i*-Pe,s=n.shapes.some(l=>l.zIndex===r),a=nd(t,n),o=a[i]||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,shapes:n.shapes,totalLayers:n.totalLayers,currentLayerIndex:i,camera:{...t.camera,z:i*-Pe,rotation:0},layerRenderModes:n.layerRenderModes,paletteMode:n.layerRenderModes[i]||"flat",layerGradParams:n.layerGradParams,layerBrushSettings:a,activePaletteId:n.activePaletteId,palette:n.activePaletteId==="alternative"?Na:ls,currentBrushThickness:o.thickness,brushMode:o.mode,hiddenLayers:es(t.hiddenLayers,t.shapes,n.shapes,n.totalLayers),locked3DLayers:es(t.locked3DLayers,t.shapes,n.shapes,n.totalLayers),postProcessing:{...t.postProcessing,focusTargetLayer:id(t.postProcessing.focusTargetLayer,t.shapes,n.shapes,n.totalLayers)},historyIndex:e,isDrawInside:s?t.isDrawInside:!1,isDrawBehind:s?t.isDrawBehind:!1,...rd(t,t.history[t.historyIndex].formatChange,"before"),...sd(t,t.history[t.historyIndex].poiChange,"before"),isDirty:!0}}function Qp(t){if(t.historyIndex>=t.history.length-1)return t;const e=t.historyIndex+1,n=t.history[e],i=n.totalLayers!==t.totalLayers?Math.min(t.currentLayerIndex,n.totalLayers-1):t.currentLayerIndex,r=i*-Pe,s=n.shapes.some(l=>l.zIndex===r),a=nd(t,n),o=a[i]||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,shapes:n.shapes,totalLayers:n.totalLayers,currentLayerIndex:i,camera:{...t.camera,z:i*-Pe,rotation:0},layerRenderModes:n.layerRenderModes,paletteMode:n.layerRenderModes[i]||"flat",layerGradParams:n.layerGradParams,layerBrushSettings:a,activePaletteId:n.activePaletteId,palette:n.activePaletteId==="alternative"?Na:ls,currentBrushThickness:o.thickness,brushMode:o.mode,hiddenLayers:es(t.hiddenLayers,t.shapes,n.shapes,n.totalLayers),locked3DLayers:es(t.locked3DLayers,t.shapes,n.shapes,n.totalLayers),postProcessing:{...t.postProcessing,focusTargetLayer:id(t.postProcessing.focusTargetLayer,t.shapes,n.shapes,n.totalLayers)},historyIndex:e,isDrawInside:s?t.isDrawInside:!1,isDrawBehind:s?t.isDrawBehind:!1,...rd(t,n.formatChange,"after"),...sd(t,n.poiChange,"after"),isDirty:!0}}const jp={copy:{paper:"#f6f6f2",fibers:.08,paperTex:.1},recycled:{paper:"#e8e3d6",fibers:.45,paperTex:.3},fpink:{paper:"#ff8cc0",fibers:.1,paperTex:.12},fyellow:{paper:"#f8f05c",fibers:.1,paperTex:.12},fgreen:{paper:"#bdf274",fibers:.1,paperTex:.12},forange:{paper:"#ffaa5c",fibers:.1,paperTex:.12},blue:{paper:"#c6e0ef",fibers:.12,paperTex:.12}},em=["copy","recycled","fpink","fyellow","fgreen","forange","blue"],tm={water:{rows:[[["lemonYellow","#f2e34c"],["cadmiumYellow","#f5b400"],["cadmiumOrange","#f07a1f"],["cadmiumRed","#e03c31"],["quinRose","#e8709a"],["alizarin","#b0203a"],["dioxazine","#5b3a8e"],["ultramarine","#2d3fa8"]],[["cerulean","#2a86c0"],["permGreenLight","#78c25a"],["sapGreen","#5a7d2a"],["viridian","#2f8c7a"],["yellowOchre","#c99a3c"],["burntSienna","#a0522d"],["burntUmber","#6b4226"],["paynesGray","#4a5560"]]]}};tm.water.rows.flat().filter(t=>t[0]!=="quinRose"&&t[0]!=="permGreenLight");const nm={flyer:{mode:"line",dark:.55,toner:.85,gens:2,dirt:.55,hand:"none",paper:"copy"},zine:{mode:"line",dark:.5,gens:2,dirt:.4,hand:"marker",pal:"kit",n:3,sloppy:.55,paper:"copy"},water:{mode:"line",dark:.45,gens:1,dirt:.3,hand:"water",pal:"own",n:4,sloppy:.4,paper:"copy"},fluor:{mode:"line",dark:.55,gens:2,dirt:.45,hand:"none",paper:"fpink"},degen:{mode:"line",dark:.6,toner:.5,gens:5,dirt:.85,hand:"none",paper:"recycled"},photo:{mode:"photo",screenSize:.25,dark:.5,gens:1,dirt:.35,hand:"none",paper:"copy"},grain:{mode:"grain",dark:.6,gens:1,dirt:.4,screenSize:.37,hand:"none",paper:"copy"},munari:{mode:"line",dark:.5,gens:1,dirt:.3,hand:"none",paper:"copy",fine:{motion:10}},lid:{mode:"line",dark:.55,gens:2,dirt:.5,hand:"marker",pal:"kit",n:2,sloppy:.6,paper:"copy",fine:{lid:1}}},im=["flyer","zine","water","fluor","degen","photo","grain","munari","lid"],Wc=[0,15,45,75,90,135];function rm(t){const e=typeof t=="number"&&Number.isFinite(t)?t:45;return Wc.reduce((n,i)=>{const r=Math.abs(i-e)-Math.abs(n-e);return r<0||r===0&&Math.abs(i-45)<Math.abs(n-45)?i:n},Wc[0])}const sm={hollow:[0,1],thr:[.3,.6],grain:[.02,.2],genSpread:[.01,.15],dust:[0,1.5],hairs:[0,1.5],scratch:[0,1.5],prints:[0,1.5],smear:[0,1.5],fog:[0,1.5],streak:[0,1.5],band:[0,1],lid:[0,1],motion:[0,30],lpi:[5,80],offset:[0,4],sloppy:[0,2],wobble:[0,1.2],cover:[.3,1],slop:[0,1.5],dry:[0,1],fast:[0,1],stroke:[1.5,10],strokeAng:[0,180],overlap:[.05,.5],strength:[.4,1.6],wobMm:[0,2.5],bloom:[0,1.5],gran:[0,1.5],dryB:[0,1],scanNoise:[0,1.5]},ad=.3,od={style:"zine",gv:4,rv:2,mode:"line",screenSize:.35,scan:ad,photoAng:45,dark:.5,toner:.75,gens:2,dirt:.4,hand:"marker",what:"auto",pal:"kit",n:3,over:{},box:[],sloppy:.55,paper:"copy",paperHex:"#f6f6f2",fillCover:.85,fillSeed:1,fine:{}},ri=(t,e,n,i)=>typeof t=="number"&&Number.isFinite(t)?Math.min(n,Math.max(e,t)):i,qa=(t,e,n,i)=>Math.round(ri(t,e,n,i)),Ui=(t,e,n)=>e.includes(t)?t:n,pa=t=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t),am=t=>Array.isArray(t)?t.filter(pa).map(e=>e.toLowerCase()).slice(0,6):[];function om(t){const e={};if(t&&typeof t=="object")for(const[n,i]of Object.entries(t))pa(n)&&pa(i)&&(e[n.toLowerCase()]=i.toLowerCase());return e}function ld(t){const e=t&&typeof t=="object"?t:{},n=od,i={};if(e.fine&&typeof e.fine=="object")for(const[r,s]of Object.entries(e.fine)){const a=sm[r];a&&typeof s=="number"&&Number.isFinite(s)&&(i[r]=Math.min(a[1],Math.max(a[0],s)))}return{style:e.style===""?"":Ui(e.style,im,n.style),gv:e.gv===4||!Object.keys(e).length?4:e.gv===3?3:0,rv:e.rv===2||!Object.keys(e).length?2:1,mode:Ui(e.mode,["line","photo","grain"],n.mode),screenSize:ri(e.screenSize,0,1,n.screenSize),scan:ri(e.scan,0,1,n.scan),photoAng:rm(e.photoAng),dark:ri(e.dark,0,1,n.dark),toner:ri(e.toner,0,1,n.toner),gens:qa(e.gens,1,6,n.gens),dirt:ri(e.dirt,0,1,n.dirt),hand:Ui(e.hand,["none","marker","water"],n.hand),what:Ui(e.what,["auto","color","fill"],n.what),pal:Ui(e.pal??(e.colors==="own"?"own":e.colors?"kit":void 0),["own","kit"],n.pal),n:qa(e.n,1,6,n.n),over:om(e.over),box:am(e.box??(e.what==="fill"?e.manual:void 0)),sloppy:ri(e.sloppy,0,1,n.sloppy),paper:Ui(e.paper,[...em,"custom"],n.paper),paperHex:pa(e.paperHex)?e.paperHex.toLowerCase():n.paperHex,fillCover:ri(e.fillCover,.2,1,n.fillCover),fillSeed:qa(e.fillSeed,1,1e6,n.fillSeed),fine:i}}function lm(t,e){const n=nm[e],i=ld({...t,fine:{},toner:.75,over:{},what:"auto",gv:4,rv:2,photoAng:45,scan:ad,...n,style:e});return i.paper!=="custom"&&(i.paperHex=jp[i.paper].paper),i}const ma={wall:{type:1,hex:"#c9c6bf",tex:.75},wallw:{type:1,hex:"#ecebe6",tex:.6},dark:{type:1,hex:"#3d3c3a",tex:.6},card:{type:2,hex:"#c39d6c",tex:.75},canvas:{type:3,hex:"#efece4",tex:.6},wood:{type:4,hex:"#c9a37a",tex:.7},paper:{type:0,hex:"#f6f5f1",tex:.4}},cm=["wall","wallw","dark","card","canvas","wood","paper"],Kl=t=>t==="custom"?.4:ma[t].tex/1.5,um=.6/2.6,hm={banksy:{mode:"tone",n:1,dark:.5,cut:.3,bridges:!1,load:.7,lift:.35,over:.25,drips:.12,splat:.05,sloppy:.25,accent:!1,cloud:"white",sup:"card"},canvas:{mode:"tone",n:1,dark:.5,cut:.25,bridges:!1,load:.75,lift:.15,over:.15,drips:0,splat:0,sloppy:.15,accent:!1,cloud:"none",sup:"canvas"},wall:{mode:"tone",n:1,dark:.5,cut:.35,bridges:!1,load:.75,lift:.55,over:.45,drips:.6,splat:.15,sloppy:.35,accent:!1,cloud:"none",sup:"wall"},layers:{mode:"tone",n:3,dark:.5,cut:.35,bridges:!1,load:.7,lift:.35,over:.3,drips:.25,splat:.1,sloppy:.45,accent:!1,cloud:"none",sup:"wallw"},accent:{mode:"tone",n:1,dark:.5,cut:.3,bridges:!1,load:.75,lift:.2,over:.2,drips:.05,splat:0,sloppy:.2,accent:!0,cloud:"none",sup:"paper"},color:{mode:"color",n:3,dark:.5,cut:.35,bridges:!1,load:.75,lift:.3,over:.3,drips:.3,splat:.2,sloppy:.4,accent:!1,cloud:"none",sup:"wallw"},street:{mode:"tone",n:2,dark:.55,cut:.4,bridges:!1,load:.65,lift:.85,over:.7,drips:.75,splat:.7,sloppy:.7,accent:!1,cloud:"color",cloudHex:"#16a3a3",sup:"wall"},bridges:{mode:"tone",n:1,dark:.5,cut:.2,bridges:!0,load:.8,lift:.25,over:.2,drips:.1,splat:0,sloppy:.2,accent:!1,cloud:"none",sup:"paper"}},dm=["banksy","canvas","wall","layers","accent","color","street","bridges"],cd={style:"banksy",mode:"tone",n:1,dark:.5,cut:.3,bridges:!1,load:.7,lift:.35,over:.25,drips:.12,splat:.05,sloppy:.25,colors:"spray",sg:2,manual:[],accent:!1,cloud:"white",cloudHex:"#16a3a3",sup:"card",supHex:"#c39d6c",supType:2,supTex:Kl("card"),dropSize:um},en=(t,e,n,i)=>typeof t=="number"&&Number.isFinite(t)?Math.min(n,Math.max(e,t)):i,wr=(t,e,n)=>e.includes(t)?t:n,$a=t=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t);function ud(t){const e=t&&typeof t=="object"?t:{},n=cd,i=wr(e.mode,["tone","color"],n.mode),r=wr(e.sup,[...cm,"custom"],n.sup);return{style:e.style===""?"":wr(e.style,dm,n.style),mode:i,n:Math.round(en(e.n,1,i==="color"?3:4,n.n)),dark:en(e.dark,0,1,n.dark),cut:en(e.cut,0,1,n.cut),bridges:typeof e.bridges=="boolean"?e.bridges:n.bridges,load:en(e.load,0,1,n.load),lift:en(e.lift,0,1,n.lift),over:en(e.over,0,1,n.over),drips:en(e.drips,0,1,n.drips),splat:en(e.splat,0,1,n.splat),sloppy:en(e.sloppy,0,1,n.sloppy),colors:wr(e.colors,["spray","own"],n.colors),sg:e.sg===2||!Object.keys(e).length?2:1,manual:Array.isArray(e.manual)?e.manual.filter($a).map(s=>s.toLowerCase()).slice(0,5):[],accent:typeof e.accent=="boolean"?e.accent:n.accent,cloud:wr(e.cloud,["none","white","color"],n.cloud),cloudHex:$a(e.cloudHex)?e.cloudHex.toLowerCase():n.cloudHex,sup:r,supHex:$a(e.supHex)?e.supHex.toLowerCase():r==="custom"?n.supHex:ma[r].hex,supType:Math.round(en(e.supType,0,4,r==="custom"?n.supType:ma[r].type)),supTex:en(e.supTex,0,1,Kl(r)),dropSize:en(e.dropSize,0,1,n.dropSize)}}function fm(t,e){const n=ud({...t,manual:[],colors:"spray",sg:2,...hm[e],style:e});if(n.sup!=="custom"){const i=ma[n.sup];n.supHex=i.hex,n.supType=i.type,n.supTex=Kl(n.sup)}return n}const pm=["white","natural","recycled","cream"],mm=[0,4,6,8,12],gm={inkSet:"own",maxInks:6,paper:"natural",screen:"grain",screenSize:.5,imperfection:.4,resolution:.7,reprintFps:0},Jl={clean:{label:"Taller limpio",panel:{inkSet:"own",maxInks:6,paper:"white",screen:"grain",screenSize:.35,imperfection:.2,resolution:.85}},zine:{label:"Fanzine",panel:{inkSet:"dpal",maxInks:4,paper:"recycled",screen:"grain",screenSize:.65,imperfection:.75,resolution:.6}},lofi:{label:"Lo-fi",panel:{inkSet:"own",maxInks:4,paper:"natural",screen:"grain",screenSize:.8,imperfection:.55,resolution:.1}},cmyk:{label:"Cuatricromía",panel:{inkSet:"cmyk",maxInks:4,paper:"white",screen:"dots",screenSize:.45,imperfection:.45,resolution:.7}}},hd={...gm,...Jl.clean.panel,style:"clean",fullQuality:!1,technique:"riso",xerox:od,stencil:cd},Za=(t,e)=>typeof t=="number"&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):e,Fi=(t,e,n)=>e.includes(t)?t:n;function Ql(t){const e=t&&typeof t=="object"?t:{},n=hd,i=typeof e.maxInks=="number"&&Number.isFinite(e.maxInks)?Math.round(Math.min(8,Math.max(1,e.maxInks))):n.maxInks;return{style:Fi(e.style,Object.keys(Jl),n.style),inkSet:Fi(e.inkSet,["own","cmyk","dpal"],n.inkSet),maxInks:i,paper:Fi(e.paper,pm,n.paper),screen:Fi(e.screen,["grain","dots"],n.screen),screenSize:Za(e.screenSize,n.screenSize),imperfection:Za(e.imperfection,n.imperfection),resolution:Za(e.resolution,n.resolution),reprintFps:Fi(e.reprintFps,mm,n.reprintFps),fullQuality:typeof e.fullQuality=="boolean"?e.fullQuality:n.fullQuality,technique:Fi(e.technique,["riso","xerox","stencil"],n.technique),xerox:ld(e.xerox),stencil:ud(e.stencil)}}function _m(t,e){return Ql({...t,...e,xerox:e.xerox?{...t.xerox,...e.xerox}:t.xerox,stencil:e.stencil?{...t.stencil,...e.stencil}:t.stencil})}function xm(t,e){return t.technique==="stencil"?{...t,stencil:fm(t.stencil,e)}:t.technique==="xerox"?{...t,xerox:lm(t.xerox,e)}:Ql({...t,...Jl[e].panel,style:e})}const dd="__UNTITLED__";function us(t=null){return{projectId:crypto.randomUUID(),version:0,createdAt:new Date().toISOString(),updatedAt:null,derivedFrom:t}}function fd(t){if(!t||typeof t!="object")return null;const e=t;if(typeof e.projectId!="string"||e.projectId.length===0||e.projectId.length>64)return null;const n=i=>typeof i=="string"&&!Number.isNaN(Date.parse(i))?i:null;return{projectId:e.projectId,version:typeof e.version=="number"&&Number.isInteger(e.version)&&e.version>=0?e.version:0,createdAt:n(e.createdAt)??new Date().toISOString(),updatedAt:n(e.updatedAt),derivedFrom:typeof e.derivedFrom=="string"&&e.derivedFrom.length<=64?e.derivedFrom:null}}const pd="diorame-quickshape-enabled",ym=()=>{try{return typeof window>"u"||window.localStorage?.getItem(pd)!=="false"}catch{return!0}},vm=t=>{try{window.localStorage.setItem(pd,String(t))}catch{}},md="diorame-quickshape-perfect",Sm=()=>{try{return typeof window<"u"&&window.localStorage?.getItem(md)==="true"}catch{return!1}},Mm=t=>{try{window.localStorage.setItem(md,String(t))}catch{}},bt={shapes:[],palette:ls,activePaletteId:"primary",currentColorIndex:0,mode:"drawing",tool:"blob",textSession:{isActive:!1,x:0,y:0,content:"",font:"noir",align:"left"},cinematicType:"forward",camera:{x:0,y:0,z:0,rotation:0},currentLayerIndex:0,totalLayers:1,focalLength:800,viewZoomOffset:-600,drawingZoom:1,drawingPan:{x:0,y:0},flatFrameView:null,flatCamera:null,isDarkMode:!1,layerSpacingFactor:1,postProcessing:{grain:.5,vignette:.5,distortion:-.3,dof:.5,focusDist:800,focusTargetLayer:-1,focusSweep:0,focusSweepHold:3,chromaticAberration:.5,fog:.5,particles:.5,particleType:"circle",particleSize:1,wiggle:.5,glow:.5,riso:.5,pixelArtSize:4,pixelArtDepth:4,pixelArtDither:0,grungeIntensity:.5,superRiso:hd},postProcessingEnabled:{grain:!1,vignette:!1,distortion:!1,dof:!1,wiggle:!1,chromaticAberration:!1,fog:!1,particles:!1,glow:!1,riso:!1,pixelArt:!1,grunge:!1,superRiso:!1},fxMasterEnabled:!0,postProcessingSnapshot:null,history:[{shapes:[],totalLayers:1,layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},activePaletteId:"primary"}],historyIndex:0,exportRequest:null,isExporting:!1,hiddenLayers:[],locked3DLayers:[],isLayerSelected:!0,moveAllLayers:!1,isWelcomeModalOpen:!0,isOnboardingVisible:!0,isUIHidden:!1,isDrawing:!1,projectWasLoaded:!1,cinemaViewInitialized:!1,isSymmetryEnabled:!1,gridEnabled:typeof window<"u"&&window.localStorage?.getItem("diorame-grid-enabled")==="true",paletteMode:"flat",layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},pointOfInterest:null,orbitView:null,images:{},format:null,otherFormat:null,viewportSize:{w:0,h:0},cinematicSpeed:1,isDrawBehind:!1,isDrawInside:!1,isOrganicMode:!1,blobSmoothing:!1,quickShapeEnabled:ym(),quickShapePerfect:Sm(),currentBrushThickness:25,brushThicknessBeforePreview:null,brushScaleGesture:null,brushScaleProportional:!0,gradParamsPendingCommit:!1,isHandheldEnabled:!1,handheldIntensity:"medium",brushMode:"tapered",projectName:dd,projectMeta:us(),paletteApplyToAllActive:!1,paletteApplyToAllSnapshot:null,isDirty:!1,soundsEnabled:!1,shouldFitToView:!1,isAnimationMode:!1,isAnimationPlaying:!1,animationFramerate:6,animationExportLoops:1,gifExportScale:1,isOnionSkinEnabled:!1,isAnimationFlatZ:!1,layerIndexBeforeAnimation:null,animationPlaybackMode:"loop",animationDirection:1},ms={focalLength:3840,viewZoomOffset:-2500,layerSpacingFactor:1,cinematicType:"forward"},Em=t=>jt/(jt-t),bm=(t,e)=>e?1:Em(t),Tm=(t,e)=>({x:t.x*e,y:t.y*e,w:t.w*e,h:t.h*e}),Ua=(t,e,n)=>Tm(t.rect,bm(e,n)),Am=["A","16:9","4:3","4:5","1:1"],wm=.5,Rm=3,Xc=1500,Yc=.06,qc=16,$c=2e4,Zc=2e4;function gd(t,e){return t==="4:5"||t==="1:1"?"portrait":e}function Pm(t,e){const n=gd(t,e),i=t==="A"?Math.SQRT2:t==="16:9"?16/9:t==="4:3"?4/3:t==="4:5"?5/4:1;return n==="landscape"?i:1/i}function Lm(t,e,n){const i=Math.min(e*(1-2*Yc)/t.w,n*(1-2*Yc)/t.h),r=Math.min(Rm,Math.max(wm,i)),s=l=>Math.max(-Xc,Math.min(Xc,l)),a=s(t.x+t.w/2),o=s(t.y+t.h/2);return{zoom:r,pan:{x:-a*r,y:-o*r}}}function Kc(t){if(!t||typeof t!="object")return null;const e=t,n=e.type,i=n==="custom";if(!i&&!Am.includes(n))return null;const r=e.rect;if(!r||typeof r!="object")return null;const{x:s,y:a,w:o}=r;if(typeof s!="number"||typeof a!="number"||typeof o!="number"||![s,a,o].every(Number.isFinite)||o<qc||o>$c||i&&(typeof r.h!="number"||!Number.isFinite(r.h)))return null;const l=i?r.h>o?"portrait":"landscape":gd(n,e.orientation==="landscape"?"landscape":"portrait"),c=i?r.h:o/Pm(n,l);return c<qc||c>$c||Math.abs(s)>Zc||Math.abs(a)>Zc?null:{type:n,orientation:l,rect:{x:s,y:a,w:o,h:c}}}const oi=t=>t.mode==="cinematic"&&t.cinematicType==="flat",jl=t=>({x:0,y:0,z:t.currentLayerIndex*-Pe,rotation:0}),Cm=(t,e,n)=>t&&e!==0&&!n,Im=(t,e,n,i,r,s,a)=>{if(!t)return{cx:s,cy:a,hx:s,hy:a};const o=Ua(t,e,n);return{cx:s+(o.x+o.w/2)*i+r.x,cy:a+(o.y+o.h/2)*i+r.y,hx:o.w/2*i,hy:o.h/2*i}},Fa=t=>t.mode==="cinematic"&&!!t.format&&(!oi(t)||!!t.flatFrameView);function Dm(t){return oi(t)&&t.flatFrameView?t.flatFrameView:{zoom:t.drawingZoom||1,pan:t.drawingPan||{x:0,y:0}}}function _d(t){if(!t.format)return null;const e=Ua(t.format,jl(t).z,t.isAnimationMode),{zoom:n,pan:i}=Dm(t);return{x:e.x*n+i.x,y:e.y*n+i.y,w:e.w*n,h:e.h*n}}function xd(t){const e=Fa(t)&&!oi(t)?_d(t):null;return e?{x:-(e.x+e.w/2),y:-(e.y+e.h/2)}:null}function Nm(t,e){const n=_d({...t,flatFrameView:e});return{zoom:e.zoom,pan:{x:e.pan.x-(n.x+n.w/2),y:e.pan.y-(n.y+n.h/2)}}}function Om(t,e){const n=xd(t);return n&&e?{x:-n.x/e,y:-n.y/e}:null}const gs=t=>typeof t=="number"&&Number.isFinite(t);function Um(t){const e=t;return e&&typeof e=="object"&&gs(e.azimuth)&&gs(e.elevation)&&gs(e.panX)&&gs(e.panY)?{azimuth:e.azimuth,elevation:e.elevation,panX:e.panX,panY:e.panY}:null}const Fm=1e7,Jc=t=>typeof t=="number"&&Math.abs(t)<=Fm,Bm=t=>!!t&&typeof t=="object"&&Jc(t.x)&&Jc(t.y),Qs=t=>Array.isArray(t)&&t.every(Bm),km=t=>Array.isArray(t)?t.filter(e=>!!e&&typeof e=="object"&&Qs(e.points)&&e.points.length>0&&Number.isFinite(e.zIndex)):[],tr=t=>typeof t=="number"&&Number.isFinite(t),Rr=(t,e,n,i)=>tr(t)?Math.min(n,Math.max(e,t)):i,zm=t=>typeof t=="string"&&/^[#\w(),.%\s-]{1,64}$/.test(t)?t:"#000000";function Gm(t){const n=Math.min(Sr-1,Math.round(Math.abs(t/Pe)))*-Pe||0;return t===n?t:n}function Qc(t,e){const n={...t};for(const[i,r]of Object.entries(e))typeof r=="number"&&!tr(n[i])&&(n[i]=r);return n}function Hm(t){const e=(n,i)=>{n in t&&!i(t[n])&&delete t[n]};e("text",n=>typeof n=="string"),e("fontSize",n=>tr(n)&&n>0&&n<=1e5),e("rotation",tr),e("brushThickness",n=>tr(n)&&n>0),e("textMatrix",n=>Array.isArray(n)&&n.length===4&&n.every(i=>tr(i)&&Math.abs(i)<=1e4)&&Math.abs(n[0]*n[3]-n[1]*n[2])>1e-12)}const Vm={click:"/sounds/ui-click.mp3",success:"/sounds/ui-success.mp3",brushStroke:["/sounds/ui-brush-stroke.mp3","/sounds/ui-brush-stroke-2.mp3","/sounds/ui-brush-stroke-3.mp3","/sounds/ui-brush-stroke-4.mp3","/sounds/ui-brush-stroke-5.mp3","/sounds/ui-brush-stroke-6.mp3"],modeSwitch:"/sounds/ui-mode-switch.mp3"},Wm={click:.5,success:.6,brushStroke:.3,modeSwitch:.5},Ka=new Map,jc=new Map;let yd=!1;function Xm(t){yd=t}function Ym(t,e){if(e===1)return 0;const n=jc.get(t)??-1;let i;return n===-1?i=Math.floor(Math.random()*e):(i=Math.floor(Math.random()*(e-1)),i>=n&&i++),jc.set(t,i),i}function qm(t){if(typeof window>"u")return null;const e=Ka.get(t);if(e)return e;try{const n=Vm[t],i=Wm[t];if(Array.isArray(n)){const r=n.map(s=>{const a=new Audio(s);return a.preload="auto",a.volume=i,a});return Ka.set(t,r),r}else{const r=new Audio(n);return r.preload="auto",r.volume=i,Ka.set(t,r),r}}catch(n){return console.warn(`[sound] failed to create audio for ${t}:`,n),null}}function Ot(t){if(!yd)return;const e=qm(t);if(!e)return;let n;if(Array.isArray(e)){const i=Ym(t,e.length);n=e[i]}else n=e;try{n.currentTime=0;const i=n.play();i&&i.catch(()=>{})}catch{}}const $m="diorame-sounds-enabled";function Zm(t){try{localStorage.setItem($m,String(t))}catch{}}function Km(t){if(t.currentLayerIndex<t.totalLayers-1){const e=t.currentLayerIndex+1,n=e*-Pe,i=t.shapes.some(s=>s.zIndex===n),r=Rn(t.shapes,e,t.layerBrushSettings[e])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:e,isLayerSelected:!0,camera:{...t.camera,z:n,rotation:0},isDrawInside:i?t.isDrawInside:!1,isDrawBehind:i?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[e]||"flat",currentBrushThickness:r.thickness,brushMode:r.mode}}else if(t.totalLayers<Sr){const e=t.currentLayerIndex+1,n=e*-Pe,i=t.layerRenderModes[t.currentLayerIndex]??"flat",r=t.layerGradParams[t.currentLayerIndex]??Nt,s=t.paletteApplyToAllActive?i:"flat",a=t.paletteApplyToAllActive?{...t.layerRenderModes,[e]:i}:t.layerRenderModes,o=t.paletteApplyToAllActive?{...t.layerGradParams,[e]:{...r}}:t.layerGradParams,l=t.paletteApplyToAllActive&&t.paletteApplyToAllSnapshot?{layerRenderModes:{...t.paletteApplyToAllSnapshot.layerRenderModes,[e]:"flat"},layerGradParams:{...t.paletteApplyToAllSnapshot.layerGradParams,[e]:{...Nt}}}:t.paletteApplyToAllSnapshot,c={...t,currentLayerIndex:e,isLayerSelected:!0,totalLayers:t.totalLayers+1,camera:{...t.camera,z:n,rotation:0},isDrawInside:!1,isDrawBehind:!1,paletteMode:s,layerRenderModes:a,layerGradParams:o,paletteApplyToAllSnapshot:l,currentBrushThickness:t.currentBrushThickness,brushMode:t.brushMode,layerBrushSettings:{...t.layerBrushSettings,[e]:{thickness:t.currentBrushThickness,mode:t.brushMode}},isDirty:!0},{history:u,index:f}=mt(t.history,t.historyIndex,gt(c));return{...c,history:u,historyIndex:f}}return t}function Jm(t){if(t.currentLayerIndex>0){const e=t.currentLayerIndex-1,n=e*-Pe,i=t.shapes.some(s=>s.zIndex===n),r=Rn(t.shapes,e,t.layerBrushSettings[e])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:e,isLayerSelected:!0,camera:{...t.camera,z:n,rotation:0},isDrawInside:i?t.isDrawInside:!1,isDrawBehind:i?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[e]||"flat",currentBrushThickness:r.thickness,brushMode:r.mode}}return t}function vd(t){if(t.totalLayers>=Sr)return t;const e=t.currentLayerIndex+1,n=e*-Pe,i=t.shapes.map(g=>g.zIndex<=n?{...g,zIndex:g.zIndex-Pe}:g),r=t.hiddenLayers.map(g=>g>=e?g+1:g),s=t.locked3DLayers.map(g=>g>=e?g+1:g),a={...t.layerRenderModes},o={...t.layerGradParams},l={...t.layerBrushSettings};for(let g=t.totalLayers-1;g>=e;g--)a[g+1]=a[g],o[g+1]=o[g],l[g+1]=l[g];const c=t.layerRenderModes[t.currentLayerIndex]??"flat",u=t.layerGradParams[t.currentLayerIndex]??Nt,f=t.paletteApplyToAllActive?c:"flat",h=t.paletteApplyToAllActive?u:Nt;a[e]=f,o[e]={...h},l[e]={thickness:t.currentBrushThickness,mode:t.brushMode};let d=t.paletteApplyToAllSnapshot;if(t.paletteApplyToAllActive&&t.paletteApplyToAllSnapshot){const g={...t.paletteApplyToAllSnapshot.layerRenderModes},y={...t.paletteApplyToAllSnapshot.layerGradParams};for(let b=t.totalLayers-1;b>=e;b--)g[b+1]=g[b],y[b+1]=y[b];g[e]="flat",y[e]={...Nt},d={layerRenderModes:g,layerGradParams:y}}const m={...t,shapes:i,totalLayers:t.totalLayers+1,currentLayerIndex:e,camera:{...t.camera,z:n,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:Zl(t.postProcessing.focusTargetLayer,e,1)},hiddenLayers:r,locked3DLayers:s,layerRenderModes:a,layerGradParams:o,layerBrushSettings:l,paletteApplyToAllSnapshot:d,isDrawInside:!1,isDrawBehind:!1,paletteMode:f,currentBrushThickness:t.currentBrushThickness,brushMode:t.brushMode,isDirty:!0},{history:x,index:p}=mt(t.history,t.historyIndex,gt(m));return{...m,history:x,historyIndex:p}}function Qm(t,e){return t.isLayerSelected===e.payload?t:{...t,isLayerSelected:e.payload}}function jm(t,e){const n=e.payload;if(n===t.currentLayerIndex)return t.moveAllLayers?{...t,moveAllLayers:!1}:t;if(n<0||n>=t.totalLayers)return t;Ot("click");const i=n*-Pe,r=t.shapes.some(a=>a.zIndex===i),s=Rn(t.shapes,n,t.layerBrushSettings[n])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:n,isLayerSelected:!0,camera:{...t.camera,z:i,rotation:0},isDrawInside:r?t.isDrawInside:!1,isDrawBehind:r?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[n]||"flat",currentBrushThickness:s.thickness,brushMode:s.mode}}function eg(t){if(t.totalLayers<=1)return t;const e=t.currentLayerIndex,n=e*-Pe;let i=t.shapes.filter(m=>m.zIndex!==n);for(let m=e+1;m<t.totalLayers;m++){const x=m*-Pe,p=(m-1)*-Pe;i=i.map(g=>g.zIndex===x?{...g,zIndex:p}:g)}const r=t.hiddenLayers.filter(m=>m!==e).map(m=>m>e?m-1:m),s=t.locked3DLayers.filter(m=>m!==e).map(m=>m>e?m-1:m),a={...t.layerRenderModes},o={...t.layerGradParams},l={...t.layerBrushSettings};for(let m=e;m<t.totalLayers-1;m++)a[m]=a[m+1],o[m]=o[m+1],l[m]=l[m+1];delete a[t.totalLayers-1],delete o[t.totalLayers-1],delete l[t.totalLayers-1];const c=Math.min(t.currentLayerIndex,t.totalLayers-2),u=l[c]||{thickness:t.currentBrushThickness,mode:t.brushMode},f={...t,shapes:i,totalLayers:t.totalLayers-1,currentLayerIndex:c,camera:{...t.camera,z:c*-Pe,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:Zl(t.postProcessing.focusTargetLayer,e,-1)},hiddenLayers:r,locked3DLayers:s,layerRenderModes:a,layerGradParams:o,layerBrushSettings:l,paletteMode:a[c]||"flat",currentBrushThickness:u.thickness,brushMode:u.mode,isDirty:!0},{history:h,index:d}=mt(t.history,t.historyIndex,gt(f));return{...f,history:h,historyIndex:d}}function tg(t,e){Ot("click");const n=e.payload,i=t.hiddenLayers.includes(n);return{...t,hiddenLayers:i?t.hiddenLayers.filter(r=>r!==n):[...t.hiddenLayers,n],isDirty:!0}}function ng(t,e){Ot("click");const n=e.payload,i=t.locked3DLayers.includes(n);return{...t,locked3DLayers:i?t.locked3DLayers.filter(r=>r!==n):[...t.locked3DLayers,n],isDirty:!0}}const ig=t=>!t.shapes.some(e=>e.zIndex===t.currentLayerIndex*-Pe)||t.totalLayers<Sr;function Sd(t,e,n){if(!n.image||!ig(t))return t;const r=!t.shapes.some(a=>a.zIndex===t.currentLayerIndex*-Pe)?t:vd({...t,currentLayerIndex:t.totalLayers-1}),s=[...r.shapes,{...n,zIndex:r.currentLayerIndex*-Pe||0,t:Date.now()}];return{...r,shapes:s,images:{...r.images,[n.image.id]:e}}}function Md(t,e){if(e===t)return t;const{history:n,index:i}=mt(t.history,t.historyIndex,gt(e));return{...e,history:n,historyIndex:i,isLayerSelected:!0,isDirty:!0}}function rg(t,e){return Md(t,Sd(t,e.payload.asset,e.payload.shape))}function sg(t,e){let n=t;for(const{asset:i,shape:r}of e.payload.items)n=Sd(n,i,r);return Md(t,n)}function ag(t,e){const{shapeId:n,id:i,asset:r,inks:s,points:a}=e.payload;if(!t.shapes.some(f=>f.id===n&&f.type==="image"))return t;const o=a&&a.length===4?a:null,l=t.shapes.map(f=>f.id===n?{...f,color:s[0]?.[0]??f.color,image:{id:i,inks:s},...o?{points:o}:{}}:f),{history:c,index:u}=mt(t.history,t.historyIndex,gt({...t,shapes:l}));return{...t,shapes:l,images:{...t.images,[i]:r},history:c,historyIndex:u,isDirty:!0}}const og=t=>!!t&&typeof t=="object"&&typeof t.src=="string"&&/^data:image\/(png|jpeg|webp);base64,/.test(t.src)&&Number.isFinite(t.w)&&t.w>0&&Number.isFinite(t.h)&&t.h>0,lg=t=>Array.isArray(t)&&t.every(e=>Array.isArray(e)&&e.length===2&&typeof e[0]=="string"&&/^#[0-9a-f]{6}$/i.test(e[0])&&Number.isFinite(e[1])&&e[1]>=0),cg=Tp*4;function ug(t,e){const n=e&&typeof e=="object"&&!Array.isArray(e)?e:{},i={},r=t.filter(s=>{if(s.type!=="image")return!0;const a=s.image?.id,o=typeof a=="string"?n[a]:void 0;return!a||s.points.length!==4||!lg(s.image.inks)||!og(o)||!i[a]&&Object.keys(i).length>=cg?!1:(i[a]={src:o.src,w:o.w,h:o.h},!0)});return{shapes:r.length===t.length?t:r,images:i}}function hg(t,e){const n=e.payload.postProcessing||{},i=Qc({...bt.postProcessing,...n},bt.postProcessing);delete i.risoInkBlend,i.superRiso=Ql(n.superRiso);const r=e.payload.postProcessingEnabled||{},s={...bt.postProcessingEnabled,...r,grunge:r.grunge??r.grungeOverlay??!1};delete s.grungeOverlay,typeof s.superRiso!="boolean"&&(s.superRiso=bt.postProcessingEnabled.superRiso);const a=e.payload.postProcessingSnapshot;let o=null;if(e.payload.fxMasterEnabled===!1&&a&&typeof a=="object"&&!Array.isArray(a)){const _e=Object.fromEntries(Object.keys(bt.postProcessingEnabled).map(Se=>[Se,a[Se]===!0]));Object.values(_e).some(Se=>Se)&&(o=_e)}const l=e.payload.layerRenderModes,c=Object.fromEntries(Object.entries(l&&typeof l=="object"?l:{}).filter(([_e,Se])=>/^\d+$/.test(_e)&&(Se==="flat"||Se==="grad"))),u=e.payload.layerGradParams||{},f=Object.fromEntries(Object.entries(u).map(([_e,Se])=>[_e,Qc({...Nt,...Se},Nt)])),h=e.payload.activePaletteId==="alternative"?"alternative":"primary",d=h==="alternative"?Na:ls,x=km(e.payload.shapes).map(_e=>{const Se=_e.brushMode??_e.lineMode,be=_e.brushThickness??_e.lineThickness,{lineMode:ke,lineThickness:Ve,...Ke}=_e,Oe={...Ke};return Se!==void 0&&(Oe.brushMode=Se),be!==void 0&&(Oe.brushThickness=be),Oe.color=zm(Oe.color),Oe.zIndex=Gm(Oe.zIndex),Hm(Oe),"t"in Oe&&!(typeof Oe.t=="number"&&Number.isFinite(Oe.t))&&delete Oe.t,Oe.originalPoints!=null&&!Qs(Oe.originalPoints)&&delete Oe.originalPoints,Oe.eraserPolygon!=null&&!Qs(Oe.eraserPolygon)&&delete Oe.eraserPolygon,Oe}),{shapes:p,images:g}=ug(x,e.payload.images),y=Math.floor(Rr(e.payload.totalLayers,1,Sr,1)),b=_e=>Array.isArray(_e)?[...new Set(_e.filter(Se=>Number.isInteger(Se)&&Se>=0&&Se<y))]:[],v=b(e.payload.hiddenLayers),E=b(e.payload.locked3DLayers),S=e.payload.layerBrushSettings,_=Object.fromEntries(Object.entries(S&&typeof S=="object"?S:{}).filter(([_e,Se])=>/^\d+$/.test(_e)&&Number(_e)<y&&!!Se&&typeof Se=="object"&&Number.isFinite(Se.thickness)&&Se.thickness>0&&["tapered","uniform","ink"].includes(Se.mode)).map(([_e,Se])=>[_e,Object.fromEntries(Object.entries(Se).filter(([be])=>be==="thickness"||be==="mode"))])),T="brushMode"in e.payload||"currentBrushThickness"in e.payload;let R=e.payload.tool;T||(R==="brush"?R="blob":R==="line"&&(R="brush"));const P=typeof R=="string"&&["blob","eraser","brush","move","text"].includes(R)?R:"blob",C=e.payload.brushMode??e.payload.lineMode,N=typeof C=="string"&&["tapered","uniform","ink"].includes(C)?C:"tapered",L=typeof e.payload.currentBrushThickness=="number"&&e.payload.currentBrushThickness>0?e.payload.currentBrushThickness:typeof e.payload.currentLineThickness=="number"&&e.payload.currentLineThickness>0?e.payload.currentLineThickness:25,I=Rn(p,0,_[0]),O=I?.thickness??Math.min(Math.max(L,Jh),Qh),H=typeof e.payload.isDarkMode=="boolean"?e.payload.isDarkMode:bt.isDarkMode,B=typeof e.payload.cinematicType=="string"&&["flat","forward","spiral","yoyo","pulse","twist","arc","crane","truck","orbit","zoom","storytelling"].includes(e.payload.cinematicType)?e.payload.cinematicType:ms.cinematicType,q=typeof e.payload.projectName=="string"?e.payload.projectName.slice(0,100):bt.projectName,W=q==="Untitled Project"?dd:q,$=Rr(e.payload.focalLength,1,1e6,ms.focalLength),ie=Rr(e.payload.viewZoomOffset,-1e6,1e6,ms.viewZoomOffset),te=Rr(e.payload.layerSpacingFactor,-100,100,ms.layerSpacingFactor),we=Rr(e.payload.cinematicSpeed,-100,100,bt.cinematicSpeed),Y=typeof e.payload.isHandheldEnabled=="boolean"?e.payload.isHandheldEnabled:bt.isHandheldEnabled,re=typeof e.payload.handheldIntensity=="string"&&["low","medium","high"].includes(e.payload.handheldIntensity)?e.payload.handheldIntensity:bt.handheldIntensity,le=typeof e.payload.fxMasterEnabled=="boolean"?e.payload.fxMasterEnabled:!0,pe=typeof e.payload.paletteApplyToAllActive=="boolean"?e.payload.paletteApplyToAllActive:!1,se=e.payload.paletteApplyToAllSnapshot&&typeof e.payload.paletteApplyToAllSnapshot=="object"?e.payload.paletteApplyToAllSnapshot:null,ce=e.payload.pointOfInterest,Le=ce&&typeof ce=="object"&&Qs([ce])&&Number.isFinite(ce.z)?{x:ce.x,y:ce.y,z:ce.z}:null,Ce={shapes:p,totalLayers:y,layerRenderModes:c,layerGradParams:f,layerBrushSettings:_,activePaletteId:h};return{...t,shapes:p,totalLayers:y,isDarkMode:H,cinematicType:B,projectName:W,projectMeta:fd(e.payload.meta)??us(),postProcessing:i,postProcessingEnabled:o?Object.fromEntries(Object.keys(s).map(_e=>[_e,!1])):s,fxMasterEnabled:o?!1:le,postProcessingSnapshot:o,history:[Ce],historyIndex:0,camera:{x:0,y:0,z:0,rotation:0},currentLayerIndex:0,mode:"drawing",tool:P,hiddenLayers:v,locked3DLayers:E,isLayerSelected:!0,moveAllLayers:!1,drawingZoom:1,drawingPan:{x:0,y:0},flatFrameView:null,flatCamera:null,layerRenderModes:c,layerGradParams:f,layerBrushSettings:_,paletteMode:c[0]||"flat",currentBrushThickness:O,brushMode:I?.mode??N,activePaletteId:h,palette:d,focalLength:$,viewZoomOffset:ie,layerSpacingFactor:te,cinematicSpeed:we,isHandheldEnabled:Y,handheldIntensity:re,shouldFitToView:!0,isDrawing:!1,paletteApplyToAllActive:pe,paletteApplyToAllSnapshot:se,pointOfInterest:Le,orbitView:Um(e.payload.orbitView),format:Kc(e.payload.format),otherFormat:Kc("cinemaFormat"in e.payload?e.payload.cinemaFormat:e.payload.format),images:g,isDirty:!1,projectWasLoaded:!0,cinemaViewInitialized:!0}}const hr=(t,e)=>t.zIndex===e&&!!t.originalPoints&&t.originalPoints.length>0,Ba=(t,e,n)=>{const i=e==="ink"?t.inkSeed??ed(t.originalPoints):t.inkSeed,r={...t,brushThickness:n,brushMode:e,points:Xp(e,t.originalPoints,n,i,t.inkMirrored)};return i===void 0?r:{...r,inkSeed:i}};function dg(t,e){const n=e.payload,i=t.currentLayerIndex,r=t.layerBrushSettings[i]||{mode:t.brushMode,thickness:t.currentBrushThickness},s={...t.layerBrushSettings,[i]:{...r,thickness:n}},a=i*-Pe,o=t.shapes.map(l=>hr(l,a)?Ba(l,l.brushMode||r.mode,n):l);return{...t,currentBrushThickness:n,layerBrushSettings:s,shapes:o}}function fg(t,e){const n=e.payload,i=t.currentLayerIndex,r=t.layerBrushSettings[i]||{mode:t.brushMode,thickness:t.currentBrushThickness},s={...t.layerBrushSettings,[i]:{...r,thickness:n}},a=i*-Pe,o=t.shapes.map(l=>hr(l,a)?Ba(l,l.brushMode||r.mode,n):l);return{...t,currentBrushThickness:n,layerBrushSettings:s,brushThicknessBeforePreview:t.brushThicknessBeforePreview||t.shapes,shapes:o}}function pg(t,e){const n=t.currentLayerIndex,i=t.brushThicknessBeforePreview||t.shapes,r=t.layerBrushSettings[n]||{mode:t.brushMode,thickness:t.currentBrushThickness},s=t.brushScaleGesture?.baseThickness??r.thickness,{kMin:a,kMax:o}=$p(i,n),l=Math.min(o,Math.max(a,e.payload)),c=s*l,u=n*-Pe,f=i.map(h=>hr(h,u)?Ba(h,h.brushMode||r.mode,(h.brushThickness??s)*l):h);return{...t,currentBrushThickness:c,layerBrushSettings:{...t.layerBrushSettings,[n]:{...r,thickness:c}},brushThicknessBeforePreview:i,brushScaleGesture:{baseThickness:s,k:l},shapes:f}}function mg(t,e){return{...t,brushScaleProportional:e.payload}}function gg(t){t.brushScaleGesture&&(t={...t,brushScaleGesture:null});const e=t.brushThicknessBeforePreview;if(e){const n=t.currentLayerIndex*-Pe;if(t.shapes.some(r=>hr(r,n))){if(t.shapes.length===e.length&&t.shapes.every((o,l)=>o.brushThickness===e[l].brushThickness))return{...t,shapes:e,brushThicknessBeforePreview:null};const{history:s,index:a}=mt(t.history,t.historyIndex,gt(t));return{...t,brushThicknessBeforePreview:null,history:s,historyIndex:a,isDirty:!0}}}return{...t,brushThicknessBeforePreview:null,isDirty:t.isDirty||e!==null,history:wi(t.history,t.historyIndex,{layerBrushSettings:t.layerBrushSettings})}}function _g(t,e){const n=e.payload,i=t.currentLayerIndex,r=t.layerBrushSettings[i]||{mode:t.brushMode,thickness:t.currentBrushThickness},s={...t.layerBrushSettings,[i]:{...r,mode:n}},a=r.thickness,o=i*-Pe;if(!t.shapes.some(h=>hr(h,o)))return{...t,brushMode:n,layerBrushSettings:s,history:wi(t.history,t.historyIndex,{layerBrushSettings:s}),isDirty:!0};const c=t.shapes.map(h=>hr(h,o)?Ba(h,n,h.brushThickness??a):h),{history:u,index:f}=mt(t.history,t.historyIndex,gt({...t,shapes:c,layerBrushSettings:s}));return{...t,brushMode:n,layerBrushSettings:s,shapes:c,history:u,historyIndex:f,isDirty:!0}}function xg(t,e){const{layerIndex:n,deltaX:i,deltaY:r}=e.payload;if(!t.shapes.some(l=>l.zIndex===n*-Pe))return t;const s=t.shapes.map(l=>{if(l.zIndex===n*-Pe){const c=ai(l),u={...c,points:c.points.map(f=>({x:f.x+i,y:f.y+r,pressure:f.pressure}))};return c.originalPoints&&(u.originalPoints=c.originalPoints.map(f=>({x:f.x+i,y:f.y+r,pressure:f.pressure}))),c.eraserPolygon&&(u.eraserPolygon=c.eraserPolygon.map(f=>({x:f.x+i,y:f.y+r,pressure:f.pressure}))),u}return l}),{history:a,index:o}=mt(t.history,t.historyIndex,gt({...t,shapes:s}));return{...t,shapes:s,history:a,historyIndex:o,isDirty:!0}}function $o(t,e){const{rotation:n,scale:i,dx:r,dy:s,centerX:a,centerY:o}=e,l=Math.sin(n),c=Math.cos(n),u=ai(t),f=e.scaleX!==void 0||e.scaleY!==void 0,h=f?Math.max(.01,e.scaleX??i):i,d=f?Math.max(.01,e.scaleY??i):i,m=u.type==="text"?$l(u,{rotation:n,scale:i,sx:h,sy:d,nonUniform:f}):{},x=g=>{const y=g.x-a,b=g.y-o,v=(y*c-b*l)*h,E=(y*l+b*c)*d;return{x:v+a+r,y:E+o+s,pressure:g.pressure}},p={...u,...m,points:u.points.map(x)};return u.originalPoints&&(p.originalPoints=u.originalPoints.map(x)),u.eraserPolygon&&(p.eraserPolygon=u.eraserPolygon.map(x)),u.brushThickness!==void 0&&(p.brushThickness=u.brushThickness*(f?Math.sqrt(Math.abs(h*d)):Math.abs(i))),p}function yg(t,e){const{layerIndex:n,transform:i}=e.payload;if(!t.shapes.some(u=>u.zIndex===n*-Pe))return t;const r=t.shapes.map(u=>u.zIndex===n*-Pe?$o(u,i):u),s=Rn(r,n,t.layerBrushSettings[n]),a=s?{...t.layerBrushSettings,[n]:s}:t.layerBrushSettings,o=s&&n===t.currentLayerIndex?{currentBrushThickness:s.thickness,brushMode:s.mode}:{},{history:l,index:c}=mt(t.history,t.historyIndex,gt({...t,shapes:r,layerBrushSettings:a}));return{...t,shapes:r,layerBrushSettings:a,...o,history:l,historyIndex:c,isDirty:!0}}function Ed(t,e,n,i){const r=ai(t),s=l=>e==="horizontal"?{...l,x:2*n-l.x}:{...l,y:2*i-l.y},a=r.type==="text"?kp(r,e):{},o={...r,...a,points:r.points.map(s)};return r.inkSeed!==void 0&&(r.inkMirrored?delete o.inkMirrored:o.inkMirrored=!0),r.originalPoints&&(o.originalPoints=r.originalPoints.map(s)),r.eraserPolygon&&(o.eraserPolygon=r.eraserPolygon.map(s)),o}function vg(t,e){const{layerIndex:n,direction:i,centerX:r,centerY:s}=e.payload,a=n*-Pe,o=t.shapes.map(u=>u.zIndex===a?Ed(u,i,r,s):u),{history:l,index:c}=mt(t.history,t.historyIndex,gt({...t,shapes:o}));return{...t,shapes:o,history:l,historyIndex:c,isDirty:!0}}function bd(t,e){return t.isAnimationMode&&!t.locked3DLayers.includes(Math.round(Math.abs(e/Pe)))?1:jt/(jt+e+t.currentLayerIndex*Pe)}const Td=(t,e)=>({...t,centerX:t.centerX/e,centerY:t.centerY/e,dx:t.dx/e,dy:t.dy/e});function Ad(t,e,n,i=1){if(t.shapes.length===0)return t;const r=new Map,s=x=>{let p=r.get(x);return p===void 0&&r.set(x,p=bd(t,x)),p},a=t.shapes.map(x=>e(x,s(x.zIndex))),o={...t.layerBrushSettings};for(let x=0;x<t.totalLayers;x++){if(!Bc(a,x))continue;const p=o[x],g=Rn(a,x,p&&{...p,thickness:p.thickness*i});g&&(o[x]=g)}const l=Bc(a,t.currentLayerIndex)?o[t.currentLayerIndex]:void 0,c=t.pointOfInterest,u=c&&{...c,...n(c.x,c.y,s(c.z))},f={...t,shapes:a,layerBrushSettings:o,pointOfInterest:u,isDirty:!0,...l?{currentBrushThickness:l.thickness,brushMode:l.mode}:{}},h=gt(f);c&&(h.poiChange={before:c,after:u});const{history:d,index:m}=mt(t.history,t.historyIndex,h);return{...f,history:d,historyIndex:m}}function Sg(t,e){const n=e.payload,i=new Map,r=o=>{let l=i.get(o);return l||i.set(o,l=Td(n,o)),l},a=n.scaleX!==void 0||n.scaleY!==void 0?Math.sqrt(Math.abs(Math.max(.01,n.scaleX??n.scale)*Math.max(.01,n.scaleY??n.scale))):Math.abs(n.scale);return Ad(t,(o,l)=>$o(o,r(l)),(o,l,c)=>{const[u]=$o({id:"",points:[{x:o,y:l}],color:"",zIndex:0},r(c)).points;return{x:u.x,y:u.y}},a)}function Mg(t,e){const{direction:n,centerX:i,centerY:r}=e.payload;return Ad(t,(s,a)=>Ed(s,n,i/a,r/a),(s,a,o)=>n==="horizontal"?{x:2*i/o-s,y:a}:{x:s,y:2*r/o-a})}function Eg(t,e){return{...t,moveAllLayers:e.payload,isLayerSelected:!0}}function bg(t,e){return e.moveAllLayers?e.tool==="move"&&e.currentLayerIndex===t.currentLayerIndex&&e.totalLayers===t.totalLayers&&e.projectMeta.projectId===t.projectMeta.projectId?e:{...e,moveAllLayers:!1}:e}function Tg(t,e){const{fromIndex:n,toIndex:i}=e.payload;if(n===i)return t;const r=n*-Pe,s=i*-Pe,a=t.shapes.map(S=>S.zIndex===r?{...S,zIndex:s}:S.zIndex===s?{...S,zIndex:r}:S),o=t.hiddenLayers.map(S=>S===n?i:S===i?n:S),l=t.locked3DLayers.map(S=>S===n?i:S===i?n:S),c={...t.layerRenderModes},u=c[n],f=c[i];c[n]=f,c[i]=u;const h={...t.layerGradParams},d=h[n],m=h[i];h[n]=m,h[i]=d;const x={...t.layerBrushSettings},p=x[n],g=x[i];x[n]=g,x[i]=p;let y=t.currentLayerIndex;t.currentLayerIndex===n?y=i:t.currentLayerIndex===i&&(y=n);const b={...t,shapes:a,currentLayerIndex:y,camera:{...t.camera,z:y*-Pe,rotation:0},hiddenLayers:o,locked3DLayers:l,layerRenderModes:c,layerGradParams:h,layerBrushSettings:x},{history:v,index:E}=mt(t.history,t.historyIndex,gt(b));return{...b,history:v,historyIndex:E,isDirty:!0}}function Ag(t,e){const{fromIndex:n,toIndex:i}=e.payload;if(n===i||n<0||n>=t.totalLayers||i<0||i>=t.totalLayers)return t;const r=y=>{if(y===n)return i;if(n<i){if(y>n&&y<=i)return y-1}else if(y>=i&&y<n)return y+1;return y},s=t.shapes.map(y=>{const b=Math.round(y.zIndex/-Pe),v=r(b);return v===b?y:{...y,zIndex:v*-Pe}}),a=t.hiddenLayers.map(r),o=t.locked3DLayers.map(r),l=y=>{const b={};for(let v=0;v<t.totalLayers;v++)y[v]!==void 0&&(b[r(v)]=y[v]);return b},c=l(t.layerRenderModes),u=l(t.layerGradParams),f=l(t.layerBrushSettings),h=r(t.currentLayerIndex),d=t.postProcessing.focusTargetLayer,m=typeof d=="number"&&d>=0?r(d):d,x={...t,shapes:s,hiddenLayers:a,locked3DLayers:o,layerRenderModes:c,layerGradParams:u,layerBrushSettings:f,currentLayerIndex:h,camera:{...t.camera,z:h*-Pe,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:m}},{history:p,index:g}=mt(t.history,t.historyIndex,gt(x));return{...x,history:p,historyIndex:g,isDirty:!0}}function wg(t,e){const n=e.payload;if(t.totalLayers>=Sr)return t;const i=n*-Pe,r=n+1,s=r*-Pe,a=t.shapes.map(v=>v.zIndex<=s?{...v,zIndex:v.zIndex-Pe}:v),o=t.shapes.filter(v=>v.zIndex===i),l=Date.now(),c=o.map(v=>({...v,id:Date.now()+Math.random().toString(),zIndex:s,t:l})),u=t.hiddenLayers.map(v=>v>=r?v+1:v),f=t.locked3DLayers.map(v=>v>=r?v+1:v),h={...t.layerRenderModes},d={...t.layerGradParams},m={...t.layerBrushSettings};for(let v=t.totalLayers-1;v>=r;v--)h[v+1]=h[v],d[v+1]=d[v],m[v+1]=m[v];h[r]=h[n],d[r]=d[n],m[r]=m[n]?{...m[n]}:{thickness:t.currentBrushThickness,mode:t.brushMode};const x=m[r];let p=t.paletteApplyToAllSnapshot;if(t.paletteApplyToAllActive&&t.paletteApplyToAllSnapshot){const v={...t.paletteApplyToAllSnapshot.layerRenderModes},E={...t.paletteApplyToAllSnapshot.layerGradParams};for(let S=t.totalLayers-1;S>=r;S--)v[S+1]=v[S],E[S+1]=E[S];v[r]=v[n],E[r]=E[n]?{...E[n]}:{...Nt},p={layerRenderModes:v,layerGradParams:E}}const g={...t,shapes:[...a,...c],totalLayers:t.totalLayers+1,currentLayerIndex:r,camera:{...t.camera,z:r*-Pe,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:Zl(t.postProcessing.focusTargetLayer,r,1)},hiddenLayers:u,locked3DLayers:f,layerRenderModes:h,layerGradParams:d,layerBrushSettings:m,paletteApplyToAllSnapshot:p,paletteMode:h[r]||"flat",currentBrushThickness:x.thickness,brushMode:x.mode},{history:y,index:b}=mt(t.history,t.historyIndex,gt(g));return{...g,history:y,historyIndex:b,isDirty:!0}}function Rg(t,e){if(Ot("click"),t.paletteApplyToAllActive){const o={};for(let f=0;f<t.totalLayers;f++)o[f]=e.payload;const l={...t,paletteMode:e.payload,layerRenderModes:o,isDirty:!0};if(t.shapes.length===0)return{...l,history:wi(t.history,t.historyIndex,{layerRenderModes:o})};const{history:c,index:u}=mt(t.history,t.historyIndex,gt(l));return{...l,history:c,historyIndex:u}}const n={...t.layerRenderModes,[t.currentLayerIndex]:e.payload},i={...t,paletteMode:e.payload,layerRenderModes:n,isDirty:!0};if(!t.shapes.some(o=>o.zIndex===t.currentLayerIndex*-Pe))return{...i,history:wi(t.history,t.historyIndex,{layerRenderModes:n})};const{history:s,index:a}=mt(t.history,t.historyIndex,gt(i));return{...i,history:s,historyIndex:a}}function Pg(t,e){const n=t.layerGradParams[t.currentLayerIndex]||Nt;if(t.paletteApplyToAllActive){const i={};for(let r=0;r<t.totalLayers;r++)i[r]={...t.layerGradParams[r]||Nt,angle:e.payload};return{...t,layerGradParams:i,gradParamsPendingCommit:!0}}return{...t,gradParamsPendingCommit:!0,layerGradParams:{...t.layerGradParams,[t.currentLayerIndex]:{...n,angle:e.payload}}}}function Lg(t,e){const n=t.layerGradParams[t.currentLayerIndex]||Nt;if(t.paletteApplyToAllActive){const i={};for(let r=0;r<t.totalLayers;r++)i[r]={...t.layerGradParams[r]||Nt,intensity:e.payload};return{...t,layerGradParams:i,gradParamsPendingCommit:!0}}return{...t,gradParamsPendingCommit:!0,layerGradParams:{...t.layerGradParams,[t.currentLayerIndex]:{...n,intensity:e.payload}}}}function Cg(t,e){const n=t.layerGradParams[t.currentLayerIndex]||Nt;let i;if(t.paletteApplyToAllActive){i={};for(let r=0;r<t.totalLayers;r++)i[r]={...t.layerGradParams[r]||Nt,gradType:e.payload}}else i={...t.layerGradParams,[t.currentLayerIndex]:{...n,gradType:e.payload}};return{...t,layerGradParams:i,history:wi(t.history,t.historyIndex,{layerGradParams:i})}}function Ig(t){if(!t.gradParamsPendingCommit)return t;if(t.paletteApplyToAllActive?t.shapes.length>0:t.shapes.some(n=>n.zIndex===t.currentLayerIndex*-Pe)){const{history:n,index:i}=mt(t.history,t.historyIndex,gt(t));return{...t,gradParamsPendingCommit:!1,history:n,historyIndex:i,isDirty:!0}}return{...t,gradParamsPendingCommit:!1,history:wi(t.history,t.historyIndex,{layerGradParams:t.layerGradParams}),isDirty:!0}}function Dg(t,e){Ot("click");const n=e.payload;if(n===t.activePaletteId)return t;const i=n==="alternative"?Na:ls,r=t.palette;let s=!1;const a=t.shapes.map(c=>{const u=r.indexOf(c.color);return u!==-1&&u<i.length&&i[u]!==c.color?(s=!0,{...c,color:i[u]}):c});if(!s)return{...t,activePaletteId:n,palette:i,history:wi(t.history,t.historyIndex,{activePaletteId:n}),isDirty:!0};const{history:o,index:l}=mt(t.history,t.historyIndex,gt({...t,shapes:a,activePaletteId:n}));return{...t,activePaletteId:n,palette:i,shapes:a,history:o,historyIndex:l,isDirty:!0}}function Ng(t){if(Ot("click"),t.paletteApplyToAllActive){const e=t.paletteApplyToAllSnapshot,n={...e.layerRenderModes,[t.currentLayerIndex]:t.layerRenderModes[t.currentLayerIndex]},i={...e.layerGradParams,[t.currentLayerIndex]:t.layerGradParams[t.currentLayerIndex]};return{...t,paletteApplyToAllActive:!1,paletteApplyToAllSnapshot:null,layerRenderModes:n,layerGradParams:i,paletteMode:t.layerRenderModes[t.currentLayerIndex]??"flat",isDirty:!0}}else{const e=t.layerRenderModes[t.currentLayerIndex]??"flat",n=t.layerGradParams[t.currentLayerIndex]??Nt,i={},r={};for(let s=0;s<t.totalLayers;s++)i[s]=e,r[s]={...n};return{...t,paletteApplyToAllActive:!0,paletteApplyToAllSnapshot:{layerRenderModes:{...t.layerRenderModes},layerGradParams:{...t.layerGradParams}},layerRenderModes:i,layerGradParams:r,isDirty:!0}}}function Og(t,e){return{...t,currentColorIndex:e.payload}}function Ug(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,[e.payload.fx]:e.payload.value}}}function Fg(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,particleType:e.payload}}}function Bg(t,e){Ot("click");const n=!t.postProcessingEnabled[e.payload];return{...t,isDirty:!0,postProcessingEnabled:{...t.postProcessingEnabled,[e.payload]:n},postProcessingSnapshot:null,fxMasterEnabled:!0}}function kg(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,superRiso:_m(t.postProcessing.superRiso,e.payload)}}}function zg(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,superRiso:xm(t.postProcessing.superRiso,e.payload)}}}function Gg(t){Ot("click");const e=t.postProcessingEnabled;if(Object.values(e).some(i=>i)&&t.postProcessingSnapshot===null){const i=Object.fromEntries(Object.keys(e).map(r=>[r,!1]));return{...t,isDirty:!0,postProcessingSnapshot:{...e},postProcessingEnabled:i,fxMasterEnabled:!1}}else return t.postProcessingSnapshot!==null?{...t,isDirty:!0,postProcessingEnabled:t.postProcessingSnapshot,postProcessingSnapshot:null,fxMasterEnabled:Object.values(t.postProcessingSnapshot).some(i=>i)}:t}function Hg(t){if(!t.isAnimationMode)return{...t,isAnimationMode:!0,layerIndexBeforeAnimation:t.currentLayerIndex};{const n=t.layerIndexBeforeAnimation,i=n!=null&&n>=0&&n<t.totalLayers?n:t.currentLayerIndex;return{...t,isAnimationMode:!1,isAnimationPlaying:!1,currentLayerIndex:i,layerIndexBeforeAnimation:null}}}function Vg(t,e){return{...t,isAnimationPlaying:e.payload}}function Wg(t,e){return{...t,animationFramerate:e.payload}}function Xg(t,e){return{...t,animationExportLoops:e.payload}}function Yg(t,e){return{...t,gifExportScale:e.payload}}function qg(t){return{...t,isOnionSkinEnabled:!t.isOnionSkinEnabled}}function $g(t){return{...t,isAnimationFlatZ:!t.isAnimationFlatZ}}function Zg(t){const e=ql(t);if(e.length===0)return t;const n=e.indexOf(t.currentLayerIndex);if(t.animationPlaybackMode!=="pingpong"||e.length<2){const o=n===-1?e[0]:e[(n+1)%e.length];return{...t,currentLayerIndex:o}}const i=t.animationDirection;let s=(n===-1?0:n)+i,a=i;return s>=e.length?(a=-1,s=e.length-2):s<0&&(a=1,s=1),{...t,currentLayerIndex:e[s],animationDirection:a}}function Kg(t,e){const n=e.payload,i=ql(t);if(i.length===0)return t;const r=i.indexOf(t.currentLayerIndex),s=r===-1?n>0?0:i.length-1:(r+n+i.length)%i.length,a=i[s],o=a*-Pe,l=t.shapes.some(u=>u.zIndex===o),c=Rn(t.shapes,a,t.layerBrushSettings[a])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:a,camera:{...t.camera,z:o,rotation:0},isDrawInside:l?t.isDrawInside:!1,isDrawBehind:l?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[a]||"flat",currentBrushThickness:c.thickness,brushMode:c.mode}}function Jg(t){return{...t,animationPlaybackMode:t.animationPlaybackMode==="loop"?"pingpong":"loop",animationDirection:1}}function Qg(t,e){return{...t,textSession:{isActive:!0,x:e.payload.x,y:e.payload.y,content:"",font:"noir",align:"left"}}}function jg(t,e){return{...t,textSession:{...t.textSession,...e.payload}}}function e0(t){if(!t.textSession.isActive||!t.textSession.content.trim())return{...t,textSession:{...t.textSession,isActive:!1}};const e={id:Date.now().toString(),type:"text",points:[{x:t.textSession.x,y:t.textSession.y}],color:t.palette[t.currentColorIndex],zIndex:t.currentLayerIndex*-Pe,text:t.textSession.content,font:t.textSession.font,align:t.textSession.align,fontSize:40,rotation:0,isDrawInside:!1,isDrawBehind:!1,t:Date.now()},n=[...t.shapes,e],{history:i,index:r}=mt(t.history,t.historyIndex,gt({...t,shapes:n}));return{...t,shapes:n,history:i,historyIndex:r,textSession:{...t.textSession,isActive:!1,content:""},isDirty:!0}}function t0(t){return{...t,textSession:{...t.textSession,isActive:!1,content:""}}}function n0(t,e){(t.tool==="blob"||t.tool==="brush")&&Ot("brushStroke");const n=[...t.shapes,ai({...e.payload,t:Date.now()})],i=gt({...t,shapes:n}),{history:r,index:s}=mt(t.history,t.historyIndex,i);return{...t,shapes:n,layerBrushSettings:i.layerBrushSettings,history:r,historyIndex:s,isDirty:!0}}function i0(t,e){(t.tool==="blob"||t.tool==="brush")&&Ot("brushStroke");const n=Date.now(),i=[...t.shapes,...e.payload.map(o=>ai({...o,t:n}))],r=gt({...t,shapes:i}),{history:s,index:a}=mt(t.history,t.historyIndex,r);return{...t,shapes:i,layerBrushSettings:r.layerBrushSettings,history:s,historyIndex:a,isDirty:!0}}function r0(t,e){(t.tool==="blob"||t.tool==="brush")&&Ot("brushStroke");const n=Date.now(),i=[...t.shapes,...e.payload.hand.map(c=>ai({...c,t:n}))],r=mt(t.history,t.historyIndex,gt({...t,shapes:i})),s=[...t.shapes,...e.payload.shape.map(c=>ai({...c,t:n}))],a=gt({...t,shapes:s}),{history:o,index:l}=mt(r.history,r.index,a);return{...t,shapes:s,layerBrushSettings:a.layerBrushSettings,history:o,historyIndex:l,isDirty:!0}}function s0(t,e){const n=new Map(e.payload.map(o=>[o.id,o]));if(!t.shapes.some(o=>n.has(o.id)))return t;const i=t.shapes.map(o=>{const l=n.get(o.id);return l?{...o,points:l.points,originalPoints:l.originalPoints}:o}),r=gt({...t,shapes:i}),{history:s,index:a}=mt(t.history,t.historyIndex,r);return{...t,shapes:i,layerBrushSettings:r.layerBrushSettings,history:s,historyIndex:a,isDirty:!0}}const a0=(t,e)=>t===e||!!t&&!!e&&t.type===e.type&&t.orientation===e.orientation&&t.rect.x===e.rect.x&&t.rect.y===e.rect.y&&t.rect.w===e.rect.w&&t.rect.h===e.rect.h;function o0(t,e){return{...t,drawingZoom:e.payload.zoom,drawingPan:e.payload.pan||t.drawingPan}}function l0(t,e){return{...t,flatFrameView:e.payload.view,flatCamera:null,drawingZoom:e.payload.zoom,drawingPan:e.payload.pan}}function wd(t){const e=t.flatFrameView;return e&&!oi(t)?{...t,drawingZoom:e.zoom,drawingPan:e.pan,flatFrameView:null,flatCamera:{zoom:t.drawingZoom,pan:t.drawingPan}}:t}function c0(t){if(Fa(t)){if(!oi(t)||!t.flatFrameView)return t;const i=Nm(t,t.flatFrameView);return{...t,drawingZoom:i.zoom,drawingPan:i.pan}}const{w:e,h:n}=t.viewportSize;if(t.format&&e>0&&n>0){const i=oi(t)?jl(t).z:t.camera.z,r=Lm(Ua(t.format,i,t.isAnimationMode),e,n);return{...t,drawingZoom:r.zoom,drawingPan:r.pan}}return{...t,drawingZoom:1,drawingPan:{x:0,y:0}}}function u0(t,e){return{...t,format:e.payload,isDirty:!0}}function h0(t,e){const{before:n,after:i}=e.payload;if(a0(n,i))return t;const r={...gt(t),formatChange:{before:n,after:i,mode:t.mode}},{history:s,index:a}=mt(t.history,t.historyIndex,r);return{...t,format:i,history:s,historyIndex:a,isDirty:!0}}function d0(t,e){return t.viewportSize.w===e.payload.w&&t.viewportSize.h===e.payload.h?t:{...t,viewportSize:e.payload}}function f0(t){return{...t,shouldFitToView:!1}}function p0(t){const e=!t.gridEnabled;try{window.localStorage.setItem("diorame-grid-enabled",String(e))}catch{}return{...t,gridEnabled:e}}function m0(t,e){Ot("modeSwitch");const n=e.payload!==t.mode?{format:t.otherFormat,otherFormat:t.format}:{};return wd({...t,...n,mode:e.payload})}function g0(t,e){return{...t,camera:{...t.camera,...e.payload}}}function _0(t,e){return Ot("click"),wd({...t,cinematicType:e.payload,isDirty:t.isDirty||e.payload!==t.cinematicType})}function x0(t,e){return{...t,cinematicSpeed:e.payload,isDirty:t.isDirty||e.payload!==t.cinematicSpeed}}function y0(t,e){return{...t,focalLength:e.payload,isDirty:t.isDirty||e.payload!==t.focalLength}}function v0(t,e){return{...t,viewZoomOffset:e.payload,isDirty:t.isDirty||e.payload!==t.viewZoomOffset}}function S0(t,e){return t.cinemaViewInitialized?t:{...t,cinemaViewInitialized:!0,focalLength:e.payload.focalLength,viewZoomOffset:e.payload.viewZoomOffset,layerSpacingFactor:e.payload.layerSpacingFactor,cinematicType:e.payload.cinematicType}}function M0(t,e){return{...t,layerSpacingFactor:e.payload,isDirty:t.isDirty||e.payload!==t.layerSpacingFactor}}function E0(t){return Ot("click"),{...t,isHandheldEnabled:!t.isHandheldEnabled,isDirty:!0}}function b0(t,e){return{...t,handheldIntensity:e.payload,isDirty:t.isDirty||e.payload!==t.handheldIntensity}}function T0(t,e){return{...t,pointOfInterest:e.payload,isDirty:!0}}function A0(t,e){return{...t,orbitView:e.payload,isDirty:!0}}function w0(t){return Ot("click"),{...t,pointOfInterest:null,isDirty:t.isDirty||t.pointOfInterest!==null}}function R0(t,e){return Ot("click"),e.payload==="move"?{...t,tool:"move",isLayerSelected:!0,isDrawBehind:!1,isDrawInside:!1,isSymmetryEnabled:!1,isOrganicMode:!1}:{...t,tool:e.payload,isDrawBehind:e.payload==="eraser"?!1:t.isDrawBehind,isDrawInside:e.payload==="eraser"?!1:t.isDrawInside,isOrganicMode:e.payload==="brush"?!1:t.isOrganicMode}}function P0(t,e){return{...t,isDrawing:e.payload}}function L0(t){return{...t,isSymmetryEnabled:!t.isSymmetryEnabled}}function C0(t){if(t.tool==="eraser")return t;const e=!t.isDrawBehind;return{...t,isDrawBehind:e,isDrawInside:e?!1:t.isDrawInside}}function I0(t){if(t.tool==="eraser")return t;const e=!t.isDrawInside;return{...t,isDrawInside:e,isDrawBehind:e?!1:t.isDrawBehind}}function D0(t){return!t.isDrawInside&&!t.isDrawBehind?t:{...t,isDrawInside:!1,isDrawBehind:!1}}function N0(t){return{...t,isOrganicMode:!t.isOrganicMode,blobSmoothing:t.isOrganicMode?t.blobSmoothing:!1}}function O0(t){return{...t,blobSmoothing:!t.blobSmoothing,isOrganicMode:t.blobSmoothing?t.isOrganicMode:!1}}function U0(t){const e=!t.quickShapeEnabled;return vm(e),{...t,quickShapeEnabled:e}}function F0(t){const e=!t.quickShapePerfect;return Mm(e),{...t,quickShapePerfect:e}}function B0(t){return{...t,isWelcomeModalOpen:!t.isWelcomeModalOpen}}function k0(t){return{...t,isOnboardingVisible:!1}}function z0(t,e){return Xm(e.payload),Zm(e.payload),{...t,soundsEnabled:e.payload}}function G0(t){return Ot("click"),{...t,isUIHidden:!t.isUIHidden}}function H0(t){return Ot("click"),{...t,isDarkMode:!t.isDarkMode,isDirty:!0}}function V0(t,e){return{...t,exportRequest:e.payload,isExporting:!0}}function W0(t){return{...t,exportRequest:null,isExporting:!1}}function X0(t){return{...t,isDirty:!1}}function Y0(t,e){return{...t,projectMeta:e.payload,isDirty:!1}}function q0(t,e){return{...t,projectName:e.payload,isDirty:t.isDirty||e.payload!==t.projectName}}function $0(t,e){return{...t,projectName:e.payload.projectName,projectMeta:us(t.projectMeta.projectId),isDirty:!0}}function Z0(t){return{...t,projectMeta:us(),cinemaViewInitialized:!1,shapes:[],history:[{shapes:[],totalLayers:1,layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},activePaletteId:t.activePaletteId}],historyIndex:0,currentLayerIndex:0,totalLayers:1,camera:{x:0,y:0,z:0,rotation:0},exportRequest:null,isExporting:!1,hiddenLayers:[],locked3DLayers:[],isLayerSelected:!0,moveAllLayers:!1,drawingZoom:1,drawingPan:{x:0,y:0},flatFrameView:null,flatCamera:null,layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},paletteMode:"flat",focalLength:bt.focalLength,viewZoomOffset:bt.viewZoomOffset,layerSpacingFactor:bt.layerSpacingFactor,cinematicSpeed:bt.cinematicSpeed,isHandheldEnabled:bt.isHandheldEnabled,handheldIntensity:bt.handheldIntensity,cinematicType:bt.cinematicType,orbitView:null,postProcessing:bt.postProcessing,postProcessingEnabled:bt.postProcessingEnabled,fxMasterEnabled:bt.fxMasterEnabled,postProcessingSnapshot:null,paletteApplyToAllActive:!1,paletteApplyToAllSnapshot:null,format:null,otherFormat:null,images:{},isDirty:!1}}function K0(t,e){return bg(t,J0(t,e))}function J0(t,e){switch(e.type){case"TOGGLE_WELCOME_MODAL":return B0(t);case"MARK_CLEAN":return X0(t);case"PROJECT_SAVED":return Y0(t,e);case"DUPLICATE_PROJECT":return $0(t,e);case"SET_SOUNDS_ENABLED":return z0(t,e);case"TOGGLE_UI":return G0(t);case"SET_DRAWING_ACTIVE":return P0(t,e);case"TOGGLE_SYMMETRY":return L0(t);case"TOGGLE_GRID":return p0(t);case"TOGGLE_DRAW_BEHIND":return C0(t);case"TOGGLE_DRAW_INSIDE":return I0(t);case"CLEAR_DRAW_MODES":return D0(t);case"TOGGLE_ORGANIC_MODE":return N0(t);case"TOGGLE_BLOB_SMOOTHING":return O0(t);case"TOGGLE_QUICKSHAPE":return U0(t);case"TOGGLE_QUICKSHAPE_PERFECT":return F0(t);case"SET_PALETTE_MODE":return Rg(t,e);case"SET_PALETTE_GRADIENT_ANGLE":return Pg(t,e);case"SET_PALETTE_GRADIENT_INTENSITY":return Lg(t,e);case"SET_PALETTE_GRADIENT_TYPE":return Cg(t,e);case"COMMIT_PALETTE_GRADIENT":return Ig(t);case"RESET_DRAWING_VIEW":return c0(t);case"SET_FLAT_FRAME_VIEW":return l0(t,e);case"SET_FORMAT":return u0(t,e);case"COMMIT_FORMAT_EDIT":return h0(t,e);case"SET_VIEWPORT_SIZE":return d0(t,e);case"ADD_SHAPE":return n0(t,e);case"ADD_SHAPES":return i0(t,e);case"ADD_QUICKSHAPE":return r0(t,e);case"PERFECT_QUICKSHAPE":return s0(t,e);case"UNDO":return Jp(t);case"REDO":return Qp(t);case"SET_MODE":return m0(t,e);case"SET_TOOL":return R0(t,e);case"SET_CINEMATIC_TYPE":return _0(t,e);case"SET_COLOR_INDEX":return Og(t,e);case"UPDATE_CAMERA":return g0(t,e);case"NEXT_LAYER":return Km(t);case"PREV_LAYER":return Jm(t);case"ADD_LAYER":return vd(t);case"ADD_IMAGE":return rg(t,e);case"ADD_IMAGES":return sg(t,e);case"REPLACE_IMAGE":return ag(t,e);case"SET_LAYER_SELECTED":return Qm(t,e);case"SET_CURRENT_LAYER":return jm(t,e);case"SET_FOCAL_LENGTH":return y0(t,e);case"SET_VIEW_ZOOM_OFFSET":return v0(t,e);case"INIT_CINEMA_VIEW":return S0(t,e);case"SET_DRAWING_ZOOM":return o0(t,e);case"TOGGLE_DARK_MODE":return H0(t);case"SET_FX_INTENSITY":return Ug(t,e);case"SET_PARTICLE_TYPE":return Fg(t,e);case"TOGGLE_FX":return Bg(t,e);case"SET_SUPER_RISO":return kg(t,e);case"APPLY_SUPER_RISO_STYLE":return zg(t,e);case"TOGGLE_FX_MASTER":return Gg(t);case"TOGGLE_PALETTE_APPLY_TO_ALL":return Ng(t);case"REQUEST_EXPORT":return V0(t,e);case"FINISH_EXPORT":return W0(t);case"CLEAR_CANVAS":return Z0(t);case"LOAD_PROJECT":return hg(t,e);case"COMPLETE_FIT_TO_VIEW":return f0(t);case"TOGGLE_LAYER_VISIBILITY":return tg(t,e);case"TOGGLE_3D_LOCK":return ng(t,e);case"MOVE_LAYER":return xg(t,e);case"TRANSFORM_LAYER":return yg(t,e);case"FLIP_LAYER":return vg(t,e);case"TRANSFORM_ALL_LAYERS":return Sg(t,e);case"FLIP_ALL_LAYERS":return Mg(t,e);case"SET_MOVE_ALL_LAYERS":return Eg(t,e);case"DELETE_CURRENT_LAYER":return eg(t);case"MERGE_LAYER_DOWN":return Kp(t,n=>mt(t.history,t.historyIndex,gt(n)));case"START_TEXT_SESSION":return Qg(t,e);case"UPDATE_TEXT_SESSION":return jg(t,e);case"COMMIT_TEXT_SESSION":return e0(t);case"CANCEL_TEXT_SESSION":return t0(t);case"SET_POINT_OF_INTEREST":return T0(t,e);case"SET_ORBIT_VIEW":return A0(t,e);case"CLEAR_POINT_OF_INTEREST":return w0(t);case"SET_CINEMATIC_SPEED":return x0(t,e);case"SET_BRUSH_THICKNESS":return dg(t,e);case"SET_BRUSH_THICKNESS_PREVIEW":return fg(t,e);case"COMMIT_BRUSH_THICKNESS":return gg(t);case"SCALE_LAYER_THICKNESS_PREVIEW":return pg(t,e);case"SET_BRUSH_SCALE_PROPORTIONAL":return mg(t,e);case"TOGGLE_HANDHELD":return E0(t);case"SET_HANDHELD_INTENSITY":return b0(t,e);case"SET_BRUSH_MODE":return _g(t,e);case"SET_LAYER_SPACING_FACTOR":return M0(t,e);case"SET_PROJECT_NAME":return q0(t,e);case"REORDER_LAYERS":return Tg(t,e);case"MOVE_LAYER_TO":return Ag(t,e);case"DUPLICATE_LAYER":return wg(t,e);case"DISMISS_ONBOARDING":return k0(t);case"SET_ACTIVE_PALETTE":return Dg(t,e);case"TOGGLE_ANIMATION_MODE":return Hg(t);case"SET_ANIMATION_PLAYING":return Vg(t,e);case"SET_ANIMATION_FRAMERATE":return Wg(t,e);case"SET_ANIMATION_EXPORT_LOOPS":return Xg(t,e);case"SET_GIF_EXPORT_SCALE":return Yg(t,e);case"TOGGLE_ONION_SKIN":return qg(t);case"TOGGLE_ANIMATION_FLAT_Z":return $g(t);case"ADVANCE_ANIMATION_FRAME":return Zg(t);case"STEP_ANIMATION_FRAME":return Kg(t,e);case"TOGGLE_ANIMATION_PLAYBACK_MODE":return Jg(t);default:return t}}const Rd={pharma:{family:'"Inter", sans-serif',weight:"bold",letterSpacingEm:0},noir:{family:'"Courier Prime", monospace',weight:"bold",letterSpacingEm:0},mansion:{family:'"Cinzel", serif',weight:"bold",letterSpacingEm:0},comic:{family:'"Bangers", system-ui',weight:"normal",letterSpacingEm:.05},dungeons:{family:'"Inknut Antiqua", serif',weight:"bold",letterSpacingEm:-.04}},Q0=1.2,Pd=t=>typeof t=="string"&&Object.prototype.hasOwnProperty.call(Rd,t)?t:"pharma",ec=(t,e)=>{const n=Pd(t.font),i=Rd[n],r=(t.text||"").split(`
`),s=e*Q0,a=r.length*s,o=-(a/2)+s/2;return{fontKey:n,spec:i,font:`${i.weight} ${e}px ${i.family}`,letterSpacing:i.letterSpacingEm?`${i.letterSpacingEm}em`:"0px",align:t.align||"left",lines:r.map((l,c)=>({text:l,y:o+c*s})),totalHeight:a}};let j0=null;const e_=()=>j0??=document.createElement("canvas").getContext("2d"),t_=(t,e=t.fontSize||40,n=e_())=>{const i=ec(t,e);n.font=i.font,n.letterSpacing=i.letterSpacing,n.textAlign=i.align,n.textBaseline="middle";let r=0,s=null;for(const l of i.lines){const c=n.measureText(l.text);if(r=Math.max(r,c.width),!l.text.trim())continue;const u={x0:-c.actualBoundingBoxLeft,x1:c.actualBoundingBoxRight,y0:l.y-c.actualBoundingBoxAscent,y1:l.y+c.actualBoundingBoxDescent};s=s?{x0:Math.min(s.x0,u.x0),x1:Math.max(s.x1,u.x1),y0:Math.min(s.y0,u.y0),y1:Math.max(s.y1,u.y1)}:u}const a=i.align==="center"?-r/2:i.align==="right"?-r:0,o={x0:a,x1:a+r,y0:-i.totalHeight/2,y1:i.totalHeight/2};return{layout:i,block:o,ink:s??o}},n_=(t,e,[n,i,r,s])=>[[t.x0,t.y0],[t.x1,t.y0],[t.x1,t.y1],[t.x0,t.y1]].map(([a,o])=>({x:e.x+a*n+o*r,y:e.y+a*i+o*s})),i_=[],r_=(t,e)=>{const n=i_[t]??=document.createElement("canvas").getContext("2d"),i=n.canvas;return i.width!==e.width||i.height!==e.height?(i.width=e.width,i.height=e.height):(n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,i.width,i.height),n.globalAlpha=1,n.globalCompositeOperation="source-over"),n},tc=(t,e,n,i=0,r=0,s=e.length)=>{let a=r;for(;a<s;){const o=e[a].group?.[i];if(o===void 0){n(t,e[a]),a++;continue}let l=a+1;for(;l<s&&e[l].group?.[i]===o;)l++;const c=r_(i,t.canvas);tc(c,e,n,i+1,a,l),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.drawImage(c.canvas,0,0),a=l}},s_=80,a_=4,o_=12,l_=.3,c_=.25,u_=4;function Ld(t,e,n,i,r=0,s=0,a){const o=e.image?.id,l=o?i?Ap(o,i[o]):wp(o):null;if(!l||n.length<4)return!1;const c=l.naturalWidth,u=l.naturalHeight;t.save(),t.globalCompositeOperation=e.isDrawBehind?"destination-over":e.isDrawInside?"source-atop":"source-over",t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high";const f=a&&a.world.length>=4?h_(n,a):0;if(a&&f>c_){const h=Math.max(Math.hypot(n[2].x-n[0].x,n[2].y-n[0].y),Math.hypot(n[3].x-n[1].x,n[3].y-n[1].y)),d=Math.max(Math.ceil(h/s_),Math.ceil(Math.sqrt(f/l_)));f_(t,l,c,u,a,r,s,Math.min(o_,Math.max(a_,d)),h/Math.hypot(c,u),h)}else{const[h,d,m,x]=n,p=(d.x-h.x+(m.x-x.x))/2,g=(d.y-h.y+(m.y-x.y))/2,y=(x.x-h.x+(m.x-d.x))/2,b=(x.y-h.y+(m.y-d.y))/2,v=(h.x+d.x+m.x+x.x)/4+r,E=(h.y+d.y+m.y+x.y)/4+s;t.transform(p/c,g/c,y/u,b/u,v-p/2-y/2,E-g/2-b/2),t.drawImage(l,0,0,c,u)}return t.restore(),!0}function h_(t,e){const n=e.world,i=[[0,1],[1,2],[2,3],[3,0],[0,2]];let r=0;for(const[s,a]of i){const o=e.project((n[s].x+n[a].x)/2,(n[s].y+n[a].y)/2),l=(t[s].x+t[a].x)/2,c=(t[s].y+t[a].y)/2;r=Math.max(r,Math.abs(o.x-l),Math.abs(o.y-c))}return r}const eu=new WeakMap;function d_(t,e){let n=1,i=t,r=0;for(;e<n/2&&Math.min(t.naturalWidth,t.naturalHeight)*n/2>=16;){let s=eu.get(t);if(s||(s=[],eu.set(t,s)),!s[r]){const a=r===0?t:s[r-1],o=document.createElement("canvas");o.width=Math.max(1,Math.round(t.naturalWidth*n/2)),o.height=Math.max(1,Math.round(t.naturalHeight*n/2));const l=o.getContext("2d");if(!l)break;l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high",l.drawImage(a,0,0,o.width,o.height),s[r]=o}i=s[r],n/=2,r++}return{src:i,f:i===t?1:i.width/t.naturalWidth}}let Ut=new Float64Array(0),Tt=new Float64Array(0),nr=new Int32Array(0),Ur=new Int32Array(0);function f_(t,e,n,i,r,s,a,o,l,c){const{src:u,f}=d_(e,l),h=u===e?n:u.width,d=u===e?i:u.height,m=Math.ceil(2/Math.max(.001,l/f))+1,[x,p,,g]=r.world,y=p.x-x.x,b=p.y-x.y,v=g.x-x.x,E=g.y-x.y,S=t.getTransform(),_=o+3;Ut.length<_*_&&(Ut=new Float64Array(_*_),Tt=new Float64Array(_*_));const T=Math.min(1,u_*o*Math.SQRT2/Math.max(1,c));for(let I=-1;I<=o+1;I++)for(let O=-1;O<=o+1;O++){const H=(O<0?-T:O>o?o+T:O)/o,B=(I<0?-T:I>o?o+T:I)/o,q=r.project(x.x+y*H+v*B,x.y+b*H+E*B),W=q.x+s,$=q.y+a,ie=(I+1)*_+O+1;Ut[ie]=S.a*W+S.c*$+S.e,Tt[ie]=S.b*W+S.d*$+S.f}const R=t.canvas.height,P=t.canvas.width,C=h/o,N=d/o;nr.length<R&&(nr=new Int32Array(R),Ur=new Int32Array(R));const L=(I,O)=>(O+1)*_+I+1;for(let I=0;I<o;I++)for(let O=0;O<o;O++){const H=L(O,I),B=H+1,q=H+_,W=q+1,$=O*C,ie=I*N;t.save(),t.setTransform(1,0,0,1,0,0),t.beginPath();let te=ga(t,H,B,q,R,P);I===0&&(te=Jn(t,L(O,-1),_,R,P)||te),O===0&&(te=Jn(t,L(-1,I),_,R,P)||te),O===0&&I===0&&(te=Jn(t,L(-1,-1),_,R,P)||te),I===0&&O===o-1&&(te=Jn(t,L(o,-1),_,R,P)||te),O===0&&I===o-1&&(te=Jn(t,L(-1,o),_,R,P)||te),te&&tu(t,u,h,d,m,$,ie,$+C,ie,$,ie+N,H,B,q,$,ie,C,N),t.restore(),t.save(),t.setTransform(1,0,0,1,0,0),t.beginPath(),te=ga(t,W,q,B,R,P),O===o-1&&(te=Jn(t,L(o,I),_,R,P)||te),I===o-1&&(te=Jn(t,L(O,o),_,R,P)||te),O===o-1&&I===o-1&&(te=Jn(t,L(o,o),_,R,P)||te),te&&tu(t,u,h,d,m,$+C,ie+N,$,ie+N,$+C,ie,W,q,B,$,ie,C,N),t.restore()}}function Jn(t,e,n,i,r){const s=e+1,a=e+n,o=a+1,l=ga(t,e,s,a,i,r);return ga(t,o,a,s,i,r)||l}function Ja(t,e,n){if(Tt[t]>Tt[e]||Tt[t]===Tt[e]&&Ut[t]>Ut[e]){const i=t;t=e,e=i}return Ut[t]+(n-Tt[t])*(Ut[e]-Ut[t])/(Tt[e]-Tt[t])}function ga(t,e,n,i,r,s){if(Math.max(Ut[e],Ut[n],Ut[i])<0||Math.min(Ut[e],Ut[n],Ut[i])>s)return!1;let a=e,o=n,l=i,c;Tt[o]<Tt[a]&&(c=a,a=o,o=c),Tt[l]<Tt[o]&&(c=o,o=l,l=c),Tt[o]<Tt[a]&&(c=a,a=o,o=c);const u=Math.max(0,Math.ceil(Tt[a]-.5)),f=Math.min(r,Math.ceil(Tt[l]-.5));if(!(f>u))return!1;for(let d=u;d<f;d++){const m=d+.5,x=Ja(a,l,m),p=m<Tt[o]?Ja(a,o,m):Ja(o,l,m),g=Math.ceil(Math.min(x,p)-.5);nr[d]=g,Ur[d]=Math.max(g,Math.ceil(Math.max(x,p)-.5))}let h=nr[u];t.moveTo(h,u);for(let d=u+1;d<f;d++)nr[d]!==h&&(t.lineTo(h,d),h=nr[d],t.lineTo(h,d));t.lineTo(h,f),h=Ur[f-1],t.lineTo(h,f);for(let d=f-1;d>u;d--)Ur[d-1]!==h&&(t.lineTo(h,d),h=Ur[d-1],t.lineTo(h,d));return t.lineTo(h,u),t.closePath(),!0}function tu(t,e,n,i,r,s,a,o,l,c,u,f,h,d,m,x,p,g){t.clip();const y=(o-s)*(u-a)-(c-s)*(l-a);if(y===0)return;const b=Ut[f],v=Tt[f],E=Ut[h],S=Tt[h],_=Ut[d],T=Tt[d],R=((E-b)*(u-a)-(_-b)*(l-a))/y,P=((_-b)*(o-s)-(E-b)*(c-s))/y,C=((S-v)*(u-a)-(T-v)*(l-a))/y,N=((T-v)*(o-s)-(S-v)*(c-s))/y;t.transform(R,C,P,N,b-R*s-P*a,v-C*s-N*a);const L=Math.max(0,Math.floor(m-r)),I=Math.max(0,Math.floor(x-r)),O=Math.min(n,Math.ceil(m+p+r)),H=Math.min(i,Math.ceil(x+g+r));t.drawImage(e,L,I,O-L,H-I,L,I,O-L,H-I)}const nu=(t,e=100)=>{let n=1/0,i=-1/0,r=1/0,s=-1/0;return t.forEach(a=>{if(a.isEraser)return;(a.type==="text"&&a.text&&a.points.length>0?[...a.points,...n_(t_(a).ink,a.points[0],cs(a))]:a.points).forEach(l=>{l.x<n&&(n=l.x),l.x>i&&(i=l.x),l.y<r&&(r=l.y),l.y>s&&(s=l.y)})}),n===1/0?null:{minX:n-e,minY:r-e,maxX:i+e,maxY:s+e}},p_=(t,e,n,i,r)=>{const s=e.points.map(a=>({x:(a.x-n)*r,y:(a.y-i)*r}));if(e.type==="text"&&e.text&&s.length>0){const a=ec(e,e.fontSize||40);t.font=a.font,t.letterSpacing=a.letterSpacing,t.fillStyle=e.color,t.textAlign=a.align,t.textBaseline="middle",e.isEraser?t.globalCompositeOperation="destination-out":e.isDrawBehind?t.globalCompositeOperation="destination-over":e.isDrawInside?t.globalCompositeOperation="source-atop":t.globalCompositeOperation="source-over",t.save();const[o,l,c,u]=cs(e);t.transform(o*r,l*r,c*r,u*r,s[0].x,s[0].y),a.lines.forEach(f=>{t.fillText(f.text,0,f.y)}),t.restore()}else if(!(e.type==="image"&&Ld(t,e,s,null))){if(s.length>0){e.isEraser?(t.globalCompositeOperation="destination-out",t.fillStyle="#000000"):e.isDrawBehind?(t.globalCompositeOperation="destination-over",t.fillStyle=e.color):e.isDrawInside?(t.globalCompositeOperation="source-atop",t.fillStyle=e.color):(t.globalCompositeOperation="source-over",t.fillStyle=e.color),t.beginPath(),t.moveTo(s[0].x,s[0].y);for(let a=1;a<s.length;a++)t.lineTo(s[a].x,s[a].y);t.closePath(),t.fill()}}},m_=4096*4096,g_=32767,__=1024*1024,iu=(t,e,n,i)=>({minX:t,maxX:n,minY:e,maxY:i,width:n-t,height:i-e,cx:(t+n)/2,cy:(e+i)/2}),x_=(t,e=!1)=>{if(t.length===0)return null;if(e&&!t.some(_=>_.isEraser||_.type==="image")){const _=nu(t.filter(T=>!T.isDrawInside),0);return _&&iu(_.minX,_.minY,_.maxX,_.maxY)}const n=nu(t);if(!n)return null;const{minX:i,minY:r,maxX:s,maxY:a}=n,o=s-i,l=a-r;if(!Number.isFinite(o*l))return null;const c=Math.min(1,Math.sqrt((e?__:m_)/(o*l)),g_/Math.max(o,l)),u=document.createElement("canvas");u.width=Math.ceil(o*c),u.height=Math.ceil(l*c);const f=u.getContext("2d",{willReadFrequently:!0});if(!f)return null;tc(f,t,(_,T)=>p_(_,T,i,r,c));const d=f.getImageData(0,0,u.width,u.height).data;let m=u.width,x=0,p=u.height,g=0,y=!1;for(let _=0;_<u.height;_++)for(let T=0;T<u.width;T++){const R=(_*u.width+T)*4;d[R+3]>0&&(y=!0,T<m&&(m=T),T>x&&(x=T),_<p&&(p=_),_>g&&(g=_))}if(!y)return null;const b=m/c+i,v=(x+1)/c-1+i,E=p/c+r,S=(g+1)/c-1+r;return iu(b,E,v,S)},ka=t=>{let e=t|0;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}},y_=1,v_=2,S_=3,M_=1e3,E_=(t,e,n=100,i=2,r=.45,s=1,a=Math.random)=>{if(t<=0||e<=0)return null;const o=Math.ceil(t/i),l=Math.ceil(e/i),c=document.createElement("canvas");c.width=o,c.height=l;const u=c.getContext("2d");if(!u)return null;const f=u.createImageData(o,l),h=new Uint32Array(f.data.buffer);for(let x=0;x<h.length;x++)a()<r&&(h[x]=n<<24|0);if(u.putImageData(f,0,0),s===1)return c;const d=document.createElement("canvas");d.width=Math.ceil(o*s),d.height=Math.ceil(l*s);const m=d.getContext("2d");return m?(m.imageSmoothingEnabled=!1,m.drawImage(c,0,0,d.width,d.height),d):null},Qa=256,b_=9;let _s=null;const ru=(t,e)=>Float32Array.from({length:t*t},()=>e()),su=(t,e,n,i)=>{const r=Math.floor(n),s=Math.floor(i),a=n-r,o=i-s,l=a*a*(3-2*a),c=o*o*(3-2*o),u=r%e,f=s%e,h=(u+1)%e,d=(f+1)%e,m=t[f*e+u],x=t[f*e+h],p=t[d*e+u],g=t[d*e+h];return(m+(x-m)*l)*(1-c)+(p+(g-p)*l)*c},au=(t=1)=>{if(_s&&_s.cell===t)return _s.canvas;const e=ka(y_),n=Qa,i=Math.round(Qa/2.5),r=ru(n,e),s=ru(i,e),a=Math.ceil(Qa*t),o=document.createElement("canvas");o.width=a,o.height=a;const l=o.getContext("2d");if(!l)return null;const c=l.createImageData(a,a),u=c.data;for(let f=0;f<a;f++){const h=(f+.5)/a;for(let d=0;d<a;d++){const m=(d+.5)/a,x=.65*su(r,n,m*n,h*n)+.35*su(s,i,m*i,h*i);u[(f*a+d)*4+3]=Math.round(b_*Math.max(0,Math.min(1,(x-.5)*2.6+.5)))}}return l.putImageData(c,0,0),_s={cell:t,canvas:o},o},ou=(t,e,n=1)=>E_(t,e,100,2,.45,n,ka(v_)),kn=(t,e)=>{if(!(e.length<2)){t.beginPath(),t.moveTo(e[0].x,e[0].y);for(let n=1;n<e.length-1;n++){const i=(e[n].x+e[n+1].x)/2,r=(e[n].y+e[n+1].y)/2;t.quadraticCurveTo(e[n].x,e[n].y,i,r)}t.lineTo(e[e.length-1].x,e[e.length-1].y)}},nc=(t,e)=>{if(!(e.length<2)){t.beginPath(),t.moveTo(e[0].x,e[0].y);for(let n=1;n<e.length;n++)t.lineTo(e[n].x,e[n].y)}},Mi=3,T_=(t,e,n,i,r,s,a,o,l,c,u,f,h,d,m=[],x=800,p=0,g=1,y=1e3)=>{const b=n+t*r,v=i+t,E=Math.floor(e/250),S=b,_=2*r,T=o*-Pe*Mi;let R={...a},P=null;if(s!=="flat"){if(s==="forward")R.z-=_,R.x=u+Math.sin(S)*50,R.y=f+Math.cos(S*.7)*50,R.z<T-1e3&&(R.z=500);else if(s==="spiral")R.z-=_*1.5,R.x=u+Math.cos(S)*200,R.y=f+Math.sin(S)*200,R.z<T-1e3&&(R.z=500);else if(s==="yoyo")R.z=(500+T)/2+Math.sin(S*.5)*(Math.abs(T)+500)/2,R.x=u+Math.sin(S*2)*20,R.y=f;else if(s==="pulse")R.z-=_*(2+Math.sin(S*3)),R.x=u+Math.sin(S*5)*10,R.y=f+Math.cos(S*5)*10,R.z<T-1e3&&(R.z=500);else if(s==="twist")R.z-=_*1.2,R.x=u,R.y=f,R.rotation=Math.sin(S*.5)*.5,R.z+=Math.sin(S*.25)*400,R.z<T-1e3&&(R.z=500);else if(s==="arc")R.z=h+1200,R.y=f,R.x=u+Math.sin(S*.4)*800;else if(s==="orbit"){d.azimuth+=(d.targetAzimuth-d.azimuth)*.1,d.elevation+=(d.targetElevation-d.elevation)*.1;const N=1200,L=N*Math.sin(d.azimuth)*Math.cos(d.elevation),I=N*Math.sin(d.elevation),O=N*Math.cos(d.azimuth)*Math.cos(d.elevation);R.x=u+L+d.panOffsetX,R.y=f+I+d.panOffsetY,R.z=h+O}else if(s==="crane")R.y=f+Math.sin(S*.3)*400,R.z=h+1200-Math.cos(S*.3)*150,R.x=u+Math.sin(S*.15)*30;else if(s==="truck")R.x=u+Math.sin(S*.2)*400,R.y=f,R.z=h+1200+Math.abs(Math.cos(S*.2))*150;else if(s==="zoom")R.x=u,R.y=f,R.z=h+1200;else if(s==="storytelling"){const we=se=>{const ce=.7*y/(2*Math.max(se.radius,1)),Le=Math.min(2.6,x/280);return Math.max(.3,Math.min(Le,ce))},Y=se=>{const ce=we(se),Le=x*(1-ce)/ce;return se.z*g-p-Le},re=se=>({x:se.x,y:se.y,z:Y(se)}),le=se=>.05*(x/we(se)),pe=m.length;if(pe===0)R.x=u,R.y=f,R.z=h+1200,R.rotation=0;else if(pe===1){const se=re(m[0]);R.x=se.x,R.y=se.y,R.z=se.z+Math.sin(S*.5)*le(m[0]),R.rotation=0,P=m[0].layerIndex}else{const ce=.6666666666666667,Ce=.15*Math.max(0,S-4.5);let Se=(Ce-ce/(2*Math.PI)*Math.sin(2*Math.PI*Ce))%pe;Se<0&&(Se+=pe);const be=Math.floor(Se),ke=Se-be,Ve=m.map(re),Ke=ut=>Ve[(ut%pe+pe)%pe],Oe=Ke(be-1),rt=Ke(be),nt=Ke(be+1),ct=Ke(be+2),_t=(ut,Qe,je,he,ge)=>.5*(2*Qe+(-ut+je)*ge+(2*ut-5*Qe+4*je-he)*ge*ge+(-ut+3*Qe-3*je+he)*ge*ge*ge);pe===2?(R.x=rt.x+(nt.x-rt.x)*ke,R.y=rt.y+(nt.y-rt.y)*ke,R.z=rt.z+(nt.z-rt.z)*ke):(R.x=_t(Oe.x,rt.x,nt.x,ct.x,ke),R.y=_t(Oe.y,rt.y,nt.y,ct.y,ke),R.z=_t(Oe.z,rt.z,nt.z,ct.z,ke));const ft=(1+Math.cos(2*Math.PI*Se))/2,F=(1-ke)*le(m[be])+ke*le(m[(be+1)%pe]);R.z+=Math.sin(S*.5)*F*ft,R.rotation=0,P=(1-ke)*m[be].layerIndex+ke*m[(be+1)%pe].layerIndex}}}let C={x:0,y:0,z:0};if(l&&s!=="flat"){const N={low:.8,medium:2,high:3.5},L={low:1,medium:1,high:2.5},I=N[c],O=L[c],H=v,B=H*Op*O,q=Math.sin(B)*3+Math.cos(B*1.3)*2,W=Math.cos(B*.9)*3+Math.sin(B*1.4)*2,$=H*Up*O,ie=Math.sin($)*.5+Math.cos($*1.7)*.4,te=Math.cos($*1.2)*.5+Math.sin($*2.3)*.4,we=Math.sin($*1.5)*.5,Y=(q+ie)*I,re=(W+te)*I,le=(q*1.5+we)*I;R.x+=Y,R.y+=re,R.z+=le,C={x:Y,y:re,z:le,r:0};const pe=H*O;C.r=(Math.sin(pe*1.1)*.005+Math.cos(pe*3.7)*.003)*I,R.rotation+=C.r}return{accumulatedTime:b,accumulatedHandheldTime:v,wiggleFrame:E,newCamera:R,newShake:C,focusLayerIndex:P}},A_=(t,e)=>t?e?"#000000":"#050505":e?"#ffffff":"#f8f9fa",w_=(t,e,n,i,r,s)=>{if(t.globalAlpha=1,t.setTransform(1,0,0,1,0,0),t.filter="none",t.globalCompositeOperation="source-over",t.fillStyle=A_(i,r),t.fillRect(0,0,e,n),s&&!r){const a=s,o=Math.max(e/a.width,n/a.height),l=(e-a.width*o)/2,c=(n-a.height*o)/2;t.drawImage(a,0,0,a.width,a.height,l,c,a.width*o,a.height*o),i&&(t.globalCompositeOperation="multiply",t.fillStyle="rgba(5, 5, 5, 0.9)",t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over")}},Cd={purple:"rgb(154, 15, 249)"},R_={controlLabel:{family:"'Manrope', sans-serif"}},_a=(t,e,n)=>Math.max(e,Math.min(n,t)),xa=72,P_=(t,e,n,i,r,s)=>{t.save(),t.font=`600 11px ${R_.controlLabel.family}`;const o=t.measureText(e).width+20,l=_a(n,16,r-o-16),c=_a(i-22-12,xa,s-xa-22);t.fillStyle=Cd.purple,t.beginPath(),t.roundRect(l,c,o,22,22/2),t.fill(),t.fillStyle="#ffffff",t.textBaseline="middle",t.fillText(e,l+10,c+22/2+.5),t.restore()},L_=(t,e,n,i,r,s,a,o,l,c,u,f,h=!0)=>{if(!(i==="drawing"&&r==="move"&&s.layerBB))return u&&(u.style.opacity="0",u.style.pointerEvents="none"),null;const d=s,m=d.layerBB,x=d.isActive?d.currentTransform:{x:0,y:0,scale:1,rotation:0},p=d.centerX,g=d.centerY,y=Math.sin(x.rotation),b=Math.cos(x.rotation),v=x.scaleX!==void 0||x.scaleY!==void 0,E=v?Math.max(.01,x.scaleX??x.scale):x.scale,S=v?Math.max(.01,x.scaleY??x.scale):x.scale,T=a*-150-c,R=jt/(jt+T),P=(ce,Le)=>{const Ce=ce-p,_e=Le-g,Se=(Ce*b-_e*y)*E,be=(Ce*y+_e*b)*S,ke=Se+p+x.x,Ve=be+g+x.y,Ke=ke*R,Oe=Ve*R,rt=e/2+Ke*(o||1)+(l?.x||0),nt=n/2+Oe*(o||1)+(l?.y||0);return{x:rt,y:nt}},C=P(m.minX,m.minY),N=P(m.maxX,m.minY),L=P(m.maxX,m.maxY),I=P(m.minX,m.maxY),O=P(m.cx,m.minY),H=P(m.cx,m.maxY),B=P(m.minX,m.cy),q=P(m.maxX,m.cy),W=120/R/(o||1),$=P(p,m.minY-W),ie=P(m.cx,m.cy),te={tl:C,tr:N,br:L,bl:I,rotate:$,center:ie,mt:O,mb:H,ml:B,mr:q};if(!h)return u&&(u.style.opacity="0",u.style.pointerEvents="none"),te;t.setTransform(1,0,0,1,0,0),t.lineWidth=2;const we=d.sceneLabel?Cd.purple:"#3b82f6";t.strokeStyle=we,t.beginPath(),t.moveTo(C.x,C.y),t.lineTo(N.x,N.y),t.lineTo(L.x,L.y),t.lineTo(I.x,I.y),t.closePath(),t.stroke();const Y={x:(C.x+N.x)/2,y:(C.y+N.y)/2};t.beginPath(),t.moveTo(Y.x,Y.y),t.lineTo($.x,$.y),t.stroke(),t.fillStyle="#ffffff",t.lineWidth=1.5;const re=(ce,Le)=>{t.beginPath(),t.arc(ce.x,ce.y,Le==="rotate"?5:6,0,Math.PI*2),t.fill(),t.stroke()},le=(ce,Le)=>{t.save(),t.translate(ce.x,ce.y),t.rotate(Le);const be=-14/2,ke=-4/2;t.beginPath(),t.moveTo(be+2,ke),t.arcTo(be+14,ke,be+14,ke+4,2),t.arcTo(be+14,ke+4,be,ke+4,2),t.arcTo(be,ke+4,be,ke,2),t.arcTo(be,ke,be+14,ke,2),t.closePath(),t.fill(),t.stroke(),t.restore()};re(C,"scale"),re(N,"scale"),re(L,"scale"),re(I,"scale");const pe=Math.atan2(N.y-C.y,N.x-C.x),se=Math.atan2(I.y-C.y,I.x-C.x);if(le(O,pe),le(H,pe),le(B,se),le(q,se),t.fillStyle=we,re($,"rotate"),d.sceneLabel&&P_(t,d.sceneLabel,Math.min(C.x,N.x,L.x,I.x),Math.min(C.y,N.y,L.y,I.y),e,n),u){const ce={x:(I.x+L.x)/2,y:(I.y+L.y)/2};if(d.sceneLabel){const Le=_a(ce.y,xa,n-xa-40);ce.x=Le===ce.y?_a(ce.x,64,e-64):e/2,ce.y=Le}u.style.transform=`translate(${ce.x}px, ${ce.y+16}px) translate(-50%, 0)`,u.style.opacity=d.isActive?"0":"1",u.style.pointerEvents=d.isActive?"none":"auto"}return te},ja=1800,lu=1200,eo=9,C_=4,I_=6,D_=(t,e,n,i,r)=>{const s=r-i;if(s<0||s>=ja+lu)return!1;const a=s<=ja?1:1-(s-ja)/lu;if(a<=0||!Number.isFinite(e)||!Number.isFinite(n))return!1;t.save(),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=a,t.lineCap="round";const o=new Path2D;o.moveTo(e+eo,n),o.arc(e,n,eo,0,Math.PI*2);const l=eo+C_,c=l+I_;return o.moveTo(e+l,n),o.lineTo(e+c,n),o.moveTo(e-l,n),o.lineTo(e-c,n),o.moveTo(e,n+l),o.lineTo(e,n+c),o.moveTo(e,n-l),o.lineTo(e,n-c),t.strokeStyle="rgba(255, 255, 255, 0.9)",t.lineWidth=3.5,t.stroke(o),t.strokeStyle="#9a0ff9",t.lineWidth=1.5,t.stroke(o),t.fillStyle="#9a0ff9",t.beginPath(),t.arc(e,n,1.5,0,Math.PI*2),t.fill(),t.restore(),!0},N_=(t,e)=>{const n=Id(t,e);return(i,r)=>{const s={x:0,y:0,scale:0,opacity:0};return n(i,r,s),s}},Id=(t,e)=>(n,i,r)=>{if(!e.isCinematic){const l=t.z-e.camera.z,c=jt/(jt+l),u=n*c,f=i*c;r.x=e.centerXScreen+u*e.viewZoom+e.viewPan.x,r.y=e.centerYScreen+f*e.viewZoom+e.viewPan.y,r.scale=c*e.viewZoom,r.opacity=1;const h=e.flatDistort;if(h){const d=r.x-h.cx,m=r.y-h.cy,x=d/h.hx,p=m/h.hy,g=x*x+p*p,y=1+h.k*(h.k<0?Math.min(g,1/(-3*h.k)):g);r.x=h.cx+d*y,r.y=h.cy+m*y}return}let s=(n-t.camX)*t.layerScale,a=(i-t.camY)*t.layerScale;if(!t.isLocked3D&&e.camRot!==0){const l=s*e.cosR-a*e.sinR,c=s*e.sinR+a*e.cosR;s=l,a=c}if(e.isArcOrOrbit&&!t.isLocked3D){const l=e.camera.x-e.shake.x,c=e.camera.y-e.shake.y;s+=(l-e.poiX)*e.arcPivotScale,e.cinematicType==="orbit"&&(a+=(c-e.poiY)*e.arcPivotScale)}let o=1;if(e.distortionK!==0&&!t.isLocked3D&&e.distortOrigin){const l=e.distortOrigin,c=s-l.x,u=a-l.y,f=c/e.distortCenterX,h=u/e.distortCenterY;o=1+e.distortionK*(f*f+h*h),s=l.x+c*o,a=l.y+u*o}else if(e.distortionK!==0&&!t.isLocked3D){const l=s/e.distortCenterX,c=a/e.distortCenterY,u=l*l+c*c;o=1+e.distortionK*u,s*=o,a*=o}r.x=e.centerXScreen+s*e.viewZoom+e.viewPan.x,r.y=e.centerYScreen+a*e.viewZoom+e.viewPan.y,r.scale=t.layerScale*e.viewZoom,r.opacity=t.layerOpacity},O_=(t,e,n,i)=>{t.setTransform(1,0,0,1,0,0),t.strokeStyle="rgba(59, 130, 246, 0.3)",t.lineWidth=1,t.setLineDash([5,5]);const r=e/2+i;t.beginPath(),t.moveTo(r,0),t.lineTo(r,n),t.stroke(),t.setLineDash([])},xn=50,U_=1,F_=2.5,B_=2,k_="rgba(255, 255, 255, 0.4)",z_="rgba(255, 255, 255, 0.6)",G_=(t,e,n,i,r,s)=>{if(e===0||n===0)return;const a=Math.min(U_+Math.max(0,i-1)*.5,F_),o=(0-e/2-r)/i,l=(e-e/2-r)/i,c=(0-n/2-s)/i,u=(n-n/2-s)/i,f=Math.floor(o/xn)*xn,h=Math.ceil(l/xn)*xn,d=Math.floor(c/xn)*xn,m=Math.ceil(u/xn)*xn;t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="exclusion",t.fillStyle=k_,t.beginPath();for(let g=f;g<=h;g+=xn)for(let y=d;y<=m;y+=xn){if(g===0&&y===0)continue;const b=e/2+g*i+r,v=n/2+y*i+s;t.moveTo(b+a,v),t.arc(b,v,a,0,Math.PI*2)}t.fill();const x=e/2+r,p=n/2+s;x>=-4&&x<=e+4&&p>=-4&&p<=n+4&&(t.fillStyle=z_,t.beginPath(),t.arc(x,p,B_,0,Math.PI*2),t.fill()),t.restore()},H_="rgba(248, 249, 250, 0.5)",V_="rgba(5, 5, 5, 0.5)",W_="rgba(0, 0, 0, 0.55)",X_="rgba(255, 255, 255, 0.6)",Y_=(t,e,n,i,r,s,a)=>{const o=i,l=e/2+s.x*o+r.x,c=n/2+s.y*o+r.y,u=l+s.w*o,f=c+s.h*o;t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",t.fillStyle=a?V_:H_,t.beginPath(),t.rect(0,0,e,n),t.rect(l,c,u-l,f-c),t.fill("evenodd");const h=Math.round(l)+.5,d=Math.round(c)+.5;t.strokeStyle=a?X_:W_,t.lineWidth=1,t.strokeRect(h,d,Math.round(u)-Math.round(l),Math.round(f)-Math.round(c)),t.restore()},q_=(t,e,n,i,r,s,a,o,l,c)=>{if(!n)return{viewZoomOffset:e};const u=r?r.x:0,f=r?r.y:0,h=r?r.z:c(s),d=a,m=t.z+(i?e:0),x=Math.max(10,d+(h-m)),p=Math.max(5,Math.floor(x*(o/(l*.55)))),g=h+Math.round((m-h)/p)*p,y=g-m;i?e+=y:t.z+=y;const b=d+(h-g);if(b>10){const v=d/Math.max(10,d+(h-m)),E=d/b;if(Number.isFinite(v)&&Number.isFinite(E)&&Math.abs(E)>1e-5){const S=(u-t.x)*v,_=(f-t.y)*v,T=Math.round(S/o)*o,R=Math.round(_/o)*o;t.x=u-T/E,t.y=f-R/E}}return{viewZoomOffset:e}},$_=1.5,Z_=8,K_=.85,J_=t=>t-K_*Math.sin(2*Math.PI*t)/(2*Math.PI),Q_=t=>Math.min(Z_,Math.max($_,t||0)),Bi={hold:0,offset:0};function j_(t,e){return Bi.hold!==0&&Bi.hold!==e&&(Bi.offset+=t/Bi.hold-t/e),Bi.hold=e,t/e+Bi.offset}function ex(t,e){const n=e.length;if(n===0)return null;if(n===1)return{from:e[0],to:e[0],k:0};const i=2*(n-1),r=(t%i+i)%i,s=Math.floor(r),a=o=>e[o<=n-1?o:i-o];return{from:a(s),to:a((s+1)%i),k:J_(r-s)}}const Dd=.68,to=2,ki=2,tx="diorame-force-blur-compat";let xs=null;function nx(){if(xs===null)try{xs=localStorage.getItem(tx)==="true"}catch{xs=!1}return xs}const cu=[null,null];function uu(t,e,n){let i=cu[t];return i||(i=document.createElement("canvas"),cu[t]=i),i.width<e&&(i.width=e),i.height<n&&(i.height=n),i.getContext("2d")}const Zo=(t,e,n,i,r)=>{if(n<.5||i<4||r<4){t.drawImage(e,0,0);return}const s=uu(0,i+ki,r+ki),a=uu(1,i+ki,r+ki);if(!s||!a){t.drawImage(e,0,0);return}const o=[s,a],l=Math.max(0,Math.floor(Math.log2(Math.min(i,r)/to))-1),c=Math.log2(Math.max(1,n/Dd)),u=Math.min(l,Math.floor(c)),f=Math.min(1,Math.max(0,c-u)),h=S=>[Math.max(to,Math.round(i/Math.pow(2,S))),Math.max(to,Math.round(r/Math.pow(2,S)))];let d=e,m=i,x=r,p=0;const g=(S,_)=>{const T=o[p];T.clearRect(0,0,S+ki,_+ki),T.drawImage(d,0,0,m,x,0,0,S,_),d=T.canvas,m=S,x=_,p=1-p};for(let S=1;S<=u;S++)g(...h(S));u===0&&g(i,r);const y=1-p,b=m,v=x;g(...h(u+1));const E=o[y];for(E.save(),E.globalCompositeOperation="destination-out",E.fillStyle=`rgba(0,0,0,${f})`,E.fillRect(0,0,b,v),E.globalCompositeOperation="lighter",E.globalAlpha=f,E.drawImage(d,0,0,m,x,0,0,b,v),E.restore(),d=E.canvas,m=b,x=v,p=1-y;m*4<=i&&x*4<=r;)g(m*2,x*2);t.drawImage(d,0,0,m,x,0,0,i,r)};let zi=null;function ix(){if(zi!==null)return zi;if(typeof window>"u")return!0;try{const t=document.createElement("canvas");t.width=10,t.height=10;const e=t.getContext("2d");return e?(e.fillStyle="rgba(255, 0, 0, 1)",e.fillRect(4,4,2,2),e.clearRect(0,0,10,10),e.filter="blur(2px)",e.fillStyle="rgba(255, 0, 0, 1)",e.fillRect(4,4,2,2),e.filter="none",zi=e.getImageData(2,2,1,1).data[3]>0,zi):(zi=!0,!0)}catch{return zi=!0,!0}}const Nd=()=>ix()&&!nx(),rx="/textures/texture-riso_plus.png",no=50,hu=170;let io=null,Pr=!1;function sx(){if(io)return io;if(Pr||typeof window>"u")return null;Pr=!0;const t=new Image;return t.src=rx,t.onload=()=>{try{const e=document.createElement("canvas");e.width=t.naturalWidth,e.height=t.naturalHeight;const n=e.getContext("2d");if(!n){Pr=!1;return}n.drawImage(t,0,0);const i=n.getImageData(0,0,e.width,e.height),r=i.data,s=hu-no;for(let a=0;a<r.length;a+=4){const o=r[a];let l;o<=no?l=0:o>=hu?l=255:l=Math.round((o-no)/s*255),r[a]=l,r[a+1]=l,r[a+2]=l,r[a+3]=l}n.putImageData(i,0,0),io=e}catch{Pr=!1}},t.onerror=()=>{Pr=!1},null}const ax=(t,e,n,i,r,s)=>{if(i<=.01)return;const a=2e3+(1-Math.pow(i,.5))*4e3,o=Np*i,l=Math.max(0,s-a),c=1-Math.exp(-l*o);c>.01&&(t.globalCompositeOperation="source-atop",t.fillStyle=r?"#050505":"#f8f9fa",t.globalAlpha=Math.min(1,c),t.fillRect(0,0,e,n),t.globalAlpha=1,t.globalCompositeOperation="source-over")},ox=(t,e,n,i,r,s=1)=>{t.save();const a=(r?35:20)*s*n+i;t.globalCompositeOperation=r?"lighter":"source-over",t.globalAlpha=r?1:.3+n*.4,Nd()?(t.filter=`blur(${a}px)`,t.drawImage(e,0,0)):Zo(t,e,a,e.width,e.height),t.restore()},lx=(t,e,n,i,r,s,a=1)=>{t.save(),t.globalCompositeOperation="destination-out",t.globalAlpha=i*.6,t.drawImage(r,0,0,e,n);const o=sx();o&&(t.globalCompositeOperation="destination-out",t.globalAlpha=i,t.drawImage(o,0,0,e,n)),s.clearRect(0,0,e,n),s.drawImage(t.canvas,0,0),t.globalCompositeOperation="multiply",t.globalAlpha=i*.15,t.drawImage(s.canvas,0,0),t.globalCompositeOperation="screen",t.globalAlpha=i*.08,t.drawImage(s.canvas,2*a,1*a),t.drawImage(s.canvas,-1*a,-2*a),t.restore()},cx=(t,e,n,i,r,s,a,o)=>{const l=n.getContext("2d"),c=i.getContext("2d");c.clearRect(0,0,r,s),o||(c.fillStyle="#FFFFFF",c.fillRect(0,0,r,s));const u=(d,m,x)=>{l.clearRect(0,0,r,s),o?(l.globalCompositeOperation="source-over",l.drawImage(e,0,0),l.globalCompositeOperation="source-in",l.fillStyle=d,l.fillRect(0,0,r,s),l.globalCompositeOperation="multiply",l.drawImage(e,0,0)):(l.globalCompositeOperation="source-over",l.fillStyle="#FFFFFF",l.fillRect(0,0,r,s),l.drawImage(e,0,0),l.globalCompositeOperation="screen",l.fillStyle=d,l.fillRect(0,0,r,s)),c.globalCompositeOperation=x;const p=(r-r*m)/2,g=(s-s*m)/2;c.drawImage(n,p,g,r*m,s*m)},f=o?["#FF0000","#00FF00","#0000FF"]:["#00FFFF","#FF00FF","#FFFF00"],h=o?"lighten":"multiply";u(f[0],1+.03*a,h),u(f[1],1+.015*a,h),u(f[2],1,h),t.drawImage(i,0,0)},ux=(t,e,n,i)=>{if(i<=.01)return;const r=t.createRadialGradient(e/2,n/2,n/3,e/2,n/2,n*.8);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,`rgba(0,0,0,${.95*i})`),t.fillStyle=r,t.fillRect(0,0,e,n)},hx=(t,e,n,i,r,s=Math.random)=>{t.globalCompositeOperation="overlay",t.globalAlpha=r;const a=s()*100-50,o=s()*100-50,l=t.createPattern(e,"repeat");l?(t.fillStyle=l,t.save(),t.translate(a,o),t.fillRect(-a,-o,n+Math.abs(a),i+Math.abs(o)),t.restore()):t.drawImage(e,0,0),t.globalAlpha=1},dx=(t,e,n,i,r,s)=>{const a=s*123.456,o=S=>{const _=Math.sin(a+S)*1e4;return _-Math.floor(_)};t.save(),t.globalCompositeOperation="overlay";const l=r<=.2?.15:r>=.8?.65:.35;t.globalAlpha=l;const c=Math.hypot(n,i),u=.5,f=Math.min(e.width,e.height),h=c*1.05/f,d=Math.max(u,h),m=f*d,p=Math.max(0,m-c)/2,g=o(1)*Math.PI*2,y=(o(2)-.5)*2*(p*.9),b=(o(3)-.5)*2*(p*.9),v=o(4)>.5?1:-1,E=o(5)>.5?1:-1;t.translate(n/2,i/2),t.rotate(g),t.translate(y,b),t.scale(d*v,d*E),t.drawImage(e,-e.width/2,-e.height/2),t.restore()};let Qn=null;function fx(t,e,n,i){Qn||(Qn=document.createElement("canvas"));const r=e+2*i,s=n+2*i;Qn.width<r&&(Qn.width=r),Qn.height<s&&(Qn.height=s);const a=Qn.getContext("2d");return a?(a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="copy",a.imageSmoothingEnabled=!1,a.drawImage(t,0,0,e,n,i,i,e,n),a.globalCompositeOperation="source-over",a.drawImage(t,0,0,e,1,i,0,e,i),a.drawImage(t,0,n-1,e,1,i,i+n,e,i),a.drawImage(t,0,0,1,n,0,i,i,n),a.drawImage(t,e-1,0,1,n,i+e,i,i,n),a.drawImage(t,0,0,1,1,0,0,i,i),a.drawImage(t,e-1,0,1,1,i+e,0,i,i),a.drawImage(t,0,n-1,1,1,0,i+n,i,i),a.drawImage(t,e-1,n-1,1,1,i+e,i+n,i,i),a.imageSmoothingEnabled=!0,Qn):null}function px(t,e=!1){const n=Math.ceil(2*t);if(!e)return n;const i=Math.pow(2,Math.floor(Math.log2(Math.max(1,t/Dd)))+2);return Math.ceil(n/i)*i}const Ko=(t,e,n)=>{t.save();const i=Nd(),r=e.width,s=e.height,a=px(n,!i),o=n>.5?fx(e,r,s,a):null;o?(t.translate(-a,-a),i?(t.filter=`blur(${n}px)`,t.drawImage(o,0,0,r+2*a,s+2*a,0,0,r+2*a,s+2*a)):Zo(t,o,n,r+2*a,s+2*a)):n>.5&&!i?Zo(t,e,n,r,s):(n>.5&&(t.filter=`blur(${n}px)`),t.drawImage(e,0,0)),t.restore(),t.filter="none"},mx=!(typeof window<"u"&&new URLSearchParams(window.location.search).get("dofprint")==="0"),gx=()=>mx,ts=3,Jo=2,ys=[];function ro(t,e){const n=document.createElement("canvas");return n.width=t,n.height=e,n}function _x(t,e){let n=ys.find(s=>s.w===t&&s.h===e);if(n)return n;const i=Math.max(1,Math.ceil(t/Jo)),r=Math.max(1,Math.ceil(e/Jo));return n={w:t,h:e,masks:Array.from({length:ts},()=>ro(i,r)),soft:ro(i,r),blur:ro(t,e)},ys.unshift(n),ys.length>2&&ys.pop(),n}function xx(t,e,n){const i=_x(Math.floor(t),Math.floor(e));for(const r of i.masks)r.getContext("2d").clearRect(0,0,r.width,r.height);return{pool:i,rmax:n,used:new Array(ts).fill(!1)}}const yx=(t,e)=>e<.5||t.rmax<=0?0:Math.max(0,Math.min(ts,e/t.rmax*ts));function vx(t,e,n){const i=yx(t,n),r=Math.floor(i),s=i-r;t.pool.masks.forEach((a,o)=>{const l=o+1,c=l===r?1:l===r+1?s:0;if(!t.used[o]&&c===0)return;const u=a.getContext("2d");c<1&&(u.globalCompositeOperation="destination-out",u.drawImage(e,0,0,a.width,a.height)),c>0&&(u.globalCompositeOperation="source-over",u.globalAlpha=c,u.drawImage(e,0,0,a.width,a.height),u.globalAlpha=1,t.used[o]=!0),u.globalCompositeOperation="source-over"})}function Sx(t,e,n){const{blur:i,soft:r,masks:s}=n.pool,a=i.getContext("2d"),o=r.getContext("2d");t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",s.forEach((l,c)=>{if(!n.used[c])return;const u=n.rmax*(c+1)/ts;a.clearRect(0,0,i.width,i.height),Ko(a,e,u),o.clearRect(0,0,r.width,r.height),Ko(o,l,u/(2*Jo)),a.globalCompositeOperation="destination-in",a.drawImage(r,0,0,i.width,i.height),a.globalCompositeOperation="source-over",t.drawImage(i,0,0)}),t.restore()}const Mx=t=>{const e=ka(S_);return Array.from({length:t}).map(()=>{const n=e(),i=4+Math.floor(n*3),r=[],s=e();for(let a=0;a<i;a++){const o=a/i*Math.PI*2,l=.5+(Math.sin(s*100+a)*.5+.5)*1.5,c=Math.cos(o)*l,u=Math.sin(o)*l*.4;r.push({x:c,y:u})}return{x:(e()-.5)*3e3,y:(e()-.5)*2e3,z:e()*-2500,r:e()*7+2.5,a:e()*.5+.1,vx:(e()-.5)*.45,vy:(e()-.5)*.45,shade:n,rotation:e()*Math.PI*2,rotationSpeed:(e()-.5)*.02,strokeShape:r}})},Ex=(t,e,n,i)=>{let r=!1;const s=i.intensity,a=i.type,o=i.size;return e.forEach(l=>{if(l.x+=l.vx,l.y+=l.vy,l.rotation+=l.rotationSpeed,l.x>1500?l.x=-1500:l.x<-1500&&(l.x=1500),l.y>1e3?l.y=-1e3:l.y<-1e3&&(l.y=1e3),l.z<=i.z+50&&l.z>i.z-Pe+50){const c=n(l.x,l.y);if(c.opacity>.01){const u=Math.min(1,s*1.5*c.opacity),f=l.shade<.5?Math.floor(l.shade*120):195+Math.floor((l.shade-.5)*120);if(t.fillStyle=`rgba(${f}, ${f}, ${f}, ${u})`,a==="circle")t.beginPath(),t.arc(c.x,c.y,l.r*o*c.scale,0,Math.PI*2),t.fill();else{if(t.save(),t.translate(c.x,c.y),t.rotate(l.rotation),a==="square"){const h=l.r*o*c.scale*2;t.fillRect(-h/2,-h/2,h,h)}else{const h=l.r*o*c.scale;if(t.beginPath(),l.strokeShape.length){t.moveTo(l.strokeShape[0].x*h,l.strokeShape[0].y*h);for(let d=1;d<l.strokeShape.length;d++)t.lineTo(l.strokeShape[d].x*h,l.strokeShape[d].y*h)}t.fill()}t.restore()}r=!0}}}),r},bx=t=>{let e=parseInt(t.slice(1,3),16)/255,n=parseInt(t.slice(3,5),16)/255,i=parseInt(t.slice(5,7),16)/255;const r=Math.max(e,n,i),s=Math.min(e,n,i);let a=0,o=0,l=(r+s)/2;if(r!==s){const c=r-s;switch(o=l>.5?c/(2-r-s):c/(r+s),r){case e:a=(n-i)/c+(n<i?6:0);break;case n:a=(i-e)/c+2;break;case i:a=(e-n)/c+4;break}a/=6}return{h:a*360,s:o*100,l:l*100}},Tx=(t,e,n)=>{n/=100;const i=e*Math.min(n,1-n)/100,r=s=>{const a=(s+t/30)%12,o=n-i*Math.max(Math.min(a-3,9-a,1),-1);return Math.round(255*o).toString(16).padStart(2,"0")};return`#${r(0)}${r(8)}${r(4)}`},dr=(t,e,n)=>{const i=bx(t),r=10+e*30;return n==="light"?(i.l=Math.min(92,i.l+r),i.s>0&&(i.s=Math.min(100,i.s+e*10))):(i.l=Math.max(20,i.l-r),i.s>0&&(i.s=Math.min(100,i.s+e*30))),Tx(i.h,i.s,i.l)},fr=(t,e)=>{const n=parseInt(t.slice(1,3),16),i=parseInt(t.slice(3,5),16),r=parseInt(t.slice(5,7),16);return`rgba(${n},${i},${r},${e})`},Ax=(t,e,n,i,r,s,a)=>{if(!n)return!1;let o=!1;const l=e.fontSize||40,c=n.x,u=n.y,f=10,[h,d,m,x]=cs(e),p=i(c,u),g=i(c+f*h,u+f*d),y=i(c+f*m,u+f*x);if(p.opacity>.01){o=!0;const b=(g.x-p.x)/f,v=(g.y-p.y)/f,E=(y.x-p.x)/f,S=(y.y-p.y)/f;t.save(),t.setTransform(b,v,E,S,p.x+r,p.y+s);const _=ec(e,l);t.font=_.font,t.letterSpacing=_.letterSpacing,t.globalAlpha=p.opacity,t.textAlign=_.align,t.textBaseline="middle";const T=_.totalHeight,R=Math.round(Math.abs(e.zIndex/Pe));if((a.layerRenderModes?.[R]||"flat")==="grad"){let C=0;for(const re of _.lines){const le=t.measureText(re.text).width;le>C&&(C=le)}const N=_.align;let L=0,I=C;N==="center"?(L=-C/2,I=C/2):N==="right"&&(L=-C,I=0);const O=-T/2,H=T/2,B=(L+I)/2,q=(O+H)/2,W=a.layerGradParams?.[R]||Nt,$=W.angle*Math.PI/180,ie=Math.hypot(I-L,H-O)/2,te=t.createLinearGradient(B-Math.cos($)*ie,q-Math.sin($)*ie,B+Math.cos($)*ie,q+Math.sin($)*ie),we=e.color,Y=W.intensity;if(W.gradType==="fade"){const re=Math.max(0,1-(.2+Y*.8));te.addColorStop(0,fr(we,1)),te.addColorStop(1,fr(we,re))}else te.addColorStop(0,dr(we,Y,"light")),te.addColorStop(.5,we),te.addColorStop(1,dr(we,Y,"dark"));t.fillStyle=te}else t.fillStyle=e.color;_.lines.forEach(C=>{t.fillText(C.text,0,C.y)}),t.restore()}return o},wx=(t,e,n,i,r,s,a,o,l,c)=>{const u=e.originalPoints[0],f=e.originalPoints[e.originalPoints.length-1];if(o&&Math.hypot(u.x-f.x,u.y-f.y)<.15){const d=n(u.x,u.y),m=Math.round((d.x+r)/a)*a,x=Math.round((d.y+s)/a)*a;e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const p=Math.max(a,Math.round((e.brushThickness||20)*d.scale/a)*a);t.strokeStyle=e.color,t.lineWidth=p,t.lineCap="round",t.beginPath(),t.moveTo(m,x),t.lineTo(m,x),t.stroke()}else{const d=[];let m=0;e.originalPoints.forEach(v=>{const E=n(v.x,v.y);let S=E.x+r,_=E.y+s;o&&(S=Math.round(S/a)*a,_=Math.round(_/a)*a),d.push({x:S,y:_}),m+=E.scale});let x=d;o&&(x=x.filter((v,E)=>E===0||v.x!==x[E-1].x||v.y!==x[E-1].y));const p=d.length>0?m/d.length:l;e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const g=Math.round(Math.abs(e.zIndex/Pe));if((c.layerRenderModes?.[g]||"flat")==="grad"){let v=1/0,E=-1/0,S=1/0,_=-1/0;for(let H=0;H<x.length;H++){const B=x[H].x,q=x[H].y;B<v&&(v=B),B>E&&(E=B),q<S&&(S=q),q>_&&(_=q)}const T=(v+E)/2,R=(S+_)/2,P=c.layerGradParams?.[g]||Nt,C=P.angle*Math.PI/180,N=Math.hypot(E-v,_-S)/2,L=t.createLinearGradient(T-Math.cos(C)*N,R-Math.sin(C)*N,T+Math.cos(C)*N,R+Math.sin(C)*N),I=e.color,O=P.intensity;if(P.gradType==="fade"){const H=Math.max(0,1-(.2+O*.8));L.addColorStop(0,fr(I,1)),L.addColorStop(1,fr(I,H))}else L.addColorStop(0,dr(I,O,"light")),L.addColorStop(.5,I),L.addColorStop(1,dr(I,O,"dark"));t.strokeStyle=L}else t.strokeStyle=e.color;const b=(e.brushThickness||20)*p;t.lineWidth=o?Math.max(b,c.pixelArtSize||4):b,t.lineCap="round",t.lineJoin="round",i?nc(t,x):kn(t,x),t.stroke()}},Rx=(t,e,n)=>{t.globalCompositeOperation="destination-out",t.fillStyle="#000000",t.strokeStyle="#000000",n?nc(t,e):kn(t,e),t.fill()},Px=(t,e,n,i,r,s)=>{e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const a=Math.round(Math.abs(e.zIndex/Pe));if((s.layerRenderModes?.[a]||"flat")==="grad"&&!e.isEraser){let l=1/0,c=-1/0,u=1/0,f=-1/0;for(let v=0;v<n.length;v++){const E=n[v].x,S=n[v].y;E<l&&(l=E),E>c&&(c=E),S<u&&(u=S),S>f&&(f=S)}const h=(l+c)/2,d=(u+f)/2,m=s.layerGradParams?.[a]||Nt,x=m.angle*Math.PI/180,p=Math.hypot(c-l,f-u)/2,g=t.createLinearGradient(h-Math.cos(x)*p,d-Math.sin(x)*p,h+Math.cos(x)*p,d+Math.sin(x)*p),y=e.color,b=m.intensity;if(m.gradType==="fade"){const v=Math.max(0,1-(.2+b*.8));g.addColorStop(0,fr(y,1)),g.addColorStop(1,fr(y,v))}else g.addColorStop(0,dr(y,b,"light")),g.addColorStop(.5,y),g.addColorStop(1,dr(y,b,"dark"));t.fillStyle=g}else t.fillStyle=e.color;r?nc(t,i):kn(t,i),t.fill()},jn={x:0,y:0,scale:0,opacity:0},Lx=[],Yt=[];function Cx(t,e,n,i,r,s,a,o){const{isPixelArt:l,pSize:c,S:u,viewZoom:f}=o,h=n,d=e.originalPoints&&e.originalPoints.length>0&&e.brushMode==="uniform",m=h.length;let x=1;if(d)m>0&&(i(h[0].x,h[0].y,jn),jn.opacity<x&&(x=jn.opacity)),Yt.length=0;else{for(let v=0;v<m;v++){const E=h[v];i(E.x,E.y,jn);const S=Lx[v]??={x:0,y:0};S.x=jn.x+s,S.y=jn.y+a,Yt[v]=S,jn.opacity<x&&(x=jn.opacity)}Yt.length=m}if(!(m>1&&x>.01))return!1;if(l&&!d&&!e.isEraser&&e.points.length<=3&&Yt.length>0)return!0;t.globalAlpha=x;let g=Yt,y=!1;const b=e.brushMode==="tapered"&&!e.isEraser&&e.originalPoints!=null&&e.originalPoints.length>=2&&Math.hypot(e.originalPoints[0].x-e.originalPoints[e.originalPoints.length-1].x,e.originalPoints[0].y-e.originalPoints[e.originalPoints.length-1].y)<.15;if(l){y=!0;const v=Math.max(2,o.pixelArtSize||4)*u;g=Yt.map(E=>({x:Math.round(E.x/v)*v,y:Math.round(E.y/v)*v})),g=g.filter((E,S)=>S===0||E.x!==g[S-1].x||E.y!==g[S-1].y),g.length<2&&Yt.length>=2&&(g=[{x:Math.round(Yt[0].x/v)*v,y:Math.round(Yt[0].y/v)*v},{x:Math.round(Yt[Yt.length-1].x/v)*v,y:Math.round(Yt[Yt.length-1].y/v)*v}])}if(d)wx(t,e,r,y,s,a,c,l,f,{layerRenderModes:o.layerRenderModes,layerGradParams:o.layerGradParams,pixelArtSize:o.pixelArtSize});else if(e.isEraser)Rx(t,g,y);else if(b){const v=r(e.originalPoints[0].x,e.originalPoints[0].y);let E=v.x+s,S=v.y+a;l&&(E=Math.round(E/c)*c,S=Math.round(S/c)*c),e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const _=l?Math.max(c,Math.round((e.brushThickness||20)*v.scale/c)*c):(e.brushThickness||20)*v.scale;t.strokeStyle=e.color,t.lineWidth=_,t.lineCap="round",t.beginPath(),t.moveTo(E,S),t.lineTo(E,S),t.stroke()}else Px(t,e,Yt,g,y,{layerRenderModes:o.layerRenderModes,layerGradParams:o.layerGradParams});return t.globalCompositeOperation="source-over",t.globalAlpha=1,!0}function Od(t,e,n,i,r,s,a,o=!1){const l=o?Ix(t):t.charCodeAt(0)+(t.charCodeAt(1)||0),c=Math.sin(l+e*12.9898)*43758.5453,u=Math.cos(l+e*78.233)*43758.5453,f=(n<=.2?2:n>=.8?8:4)*i;let h=(c-Math.floor(c))*f-f/2,d=(u-Math.floor(u))*f-f/2;r&&(h=Math.round(h/s)*s,d=Math.round(d/s)*s),a.x=h,a.y=d}function Ix(t){let e=0;for(let n=0;n<t.length;n++)e=(e*31+t.charCodeAt(n))%9973;return e}function Dx(t,e){const n=e.currentTransform,i=e.centerX,r=e.centerY,s=Math.sin(n.rotation),a=Math.cos(n.rotation),o=n.scaleX!==void 0||n.scaleY!==void 0,l=o?Math.max(.01,n.scaleX??n.scale):n.scale,c=o?Math.max(.01,n.scaleY??n.scale):n.scale;let u=t;return t.type==="text"&&(u={...t,...$l(t,{rotation:n.rotation,scale:n.scale,sx:l,sy:c,nonUniform:o})}),{points:t.points.map(h=>{const d=h.x-i,m=h.y-r,x=(d*a-m*s)*l,p=(d*s+m*a)*c;return{...h,x:x+i+n.x,y:p+r+n.y}}),previewShape:u}}function Nx(t,e,n){const i=e.currentTransform,{centerX:r,centerY:s,dx:a,dy:o}=Td({rotation:i.rotation,scale:i.scale,dx:i.x,dy:i.y,centerX:e.centerX,centerY:e.centerY},n),l=i.scaleX!==void 0||i.scaleY!==void 0,c=l?Math.max(.01,i.scaleX??i.scale):i.scale,u=l?Math.max(.01,i.scaleY??i.scale):i.scale,f=l?Math.sqrt(Math.abs(c*u)):Math.abs(i.scale),h=Math.cos(i.rotation),d=Math.sin(i.rotation);return(m,x,p)=>{const g=m-r,y=x-s;t((g*h-y*d)*c+r+a,(g*d+y*h)*u+s+o,p),p.scale*=f}}const Ox=(t,e,n,i)=>{const{tool:r,palette:s,currentColorIndex:a,currentBrushThickness:o,isDrawBehind:l,isDrawInside:c,isSymmetryEnabled:u,viewZoom:f}=i;let h=!1,d=0;const m=e.map(p=>{const g=n(p.x,p.y);return d+=g.scale,{x:g.x,y:g.y}}),x=m.length>0?d/m.length:f;if(m.length>1&&(h=!0,r==="eraser"?(t.globalCompositeOperation="destination-out",t.fillStyle="#000000",kn(t,m),t.fill(),t.globalCompositeOperation="source-over",t.strokeStyle="rgba(255,255,255,0.8)",t.lineWidth=1*f,t.setLineDash([5*f,5*f]),t.stroke(),t.setLineDash([])):r==="brush"?(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.strokeStyle=s[a],t.lineWidth=o*x,t.lineCap="round",t.lineJoin="round",kn(t,m),t.stroke()):(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.fillStyle=s[a],kn(t,m),t.fill()),t.globalCompositeOperation="source-over"),u){let p=0;const g=e.map(b=>{const v=n(-b.x,b.y);return p+=v.scale,{x:v.x,y:v.y}}),y=g.length>0?p/g.length:f;g.length>1&&(r==="eraser"?(t.globalCompositeOperation="destination-out",t.fillStyle="#000000",kn(t,g),t.fill(),t.globalCompositeOperation="source-over",t.strokeStyle="rgba(255,255,255,0.8)",t.lineWidth=1*f,t.setLineDash([5*f,5*f]),t.stroke(),t.setLineDash([])):r==="brush"?(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.strokeStyle=s[a],t.lineWidth=o*y,t.lineCap="round",t.lineJoin="round",kn(t,g),t.stroke()):(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.fillStyle=s[a],kn(t,g),t.fill()),t.globalCompositeOperation="source-over")}return t.globalCompositeOperation="source-over",h},Ud=[[0,32,8,40],[48,16,56,24],[12,44,4,36],[60,28,52,20]],Fd=[[0,0,0],[85,255,255],[255,85,255],[255,255,255]],Bd=[[0,0,0],[255,0,0],[0,255,0],[0,0,255],[255,255,0],[0,255,255],[255,0,255],[255,255,255]],kd=[[0,0,0],[29,43,83],[126,37,83],[0,135,81],[171,82,54],[95,87,79],[194,195,199],[255,241,232],[255,0,77],[255,163,0],[255,236,39],[0,228,54],[41,173,255],[131,118,156],[255,119,168],[255,204,170]],zd=[[8,24,8],[15,56,15],[30,80,30],[48,98,48],[85,130,35],[139,172,15],[155,188,15],[205,230,80]],Gd=[[20,12,28],[68,36,52],[48,52,109],[78,74,78],[133,76,48],[52,101,36],[208,70,72],[117,113,97],[89,125,206],[210,125,44],[133,149,161],[218,212,94],[83,95,95]],ic=18,so=new Int32Array(1<<ic).fill(-1),du=new Uint8Array(1<<ic);let fu="";function Hd(t,e,n,i,r,s){const a=Ud,o=i||4;let l="quantize",c=null,u=4;o<=2?l="1bit":o<=4?(l="palette",c=Fd):o<=6?(l="palette",c=Bd):o<=8?(l="palette",c=kd):o===10?(l="quantize",u=5):o===12?(l="palette",c=zd):o===14?(l="palette",c=Gd):o>=16&&(l="original");const f=(p,g,y,b)=>{let v=1/0,E=b[0];for(let S=0;S<b.length;S++){const _=b[S],T=(p-_[0])*(p-_[0])+(g-_[1])*(g-_[1])+(y-_[2])*(y-_[2]);T<v&&(v=T,E=_)}return E},h=255/(u-1),d=r??0,m=l==="original"&&d>0&&s?s.map(p=>{const g=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(p);return g?[parseInt(g[1],16),parseInt(g[2],16),parseInt(g[3],16)]:[0,0,0]}):null,x=l==="palette"&&c?c:null;if(x){const p=`${o}|${d}`;p!==fu&&(so.fill(-1),fu=p)}for(let p=0;p<n;p++){const g=d>0?a[p%4]:null,y=a[p%4],b=p%4*4;for(let v=0;v<e;v++){const E=(p*e+v)*4,S=t[E+3];if(S===0)continue;if(S<255){const P=y[v%4]/64;if(S/255>P)t[E+3]=255;else{t[E+3]=0;continue}}let _=t[E],T=t[E+1],R=t[E+2];if(x){const P=(g?b+v%4:0)<<24|_<<16|T<<8|R,C=Math.imul(P,2654435761)>>>32-ic;let N;if(so[C]===P)N=x[du[C]];else{if(g){const L=12.8*d,I=(g[v%4]-31.5)/32*L;_=Math.max(0,Math.min(255,_+I)),T=Math.max(0,Math.min(255,T+I)),R=Math.max(0,Math.min(255,R+I))}N=f(_,T,R,x),so[C]=P,du[C]=x.indexOf(N)}t[E]=N[0],t[E+1]=N[1],t[E+2]=N[2];continue}if(g){const C=(l==="1bit"?64:l==="palette"||l==="original"?32:h)*.4*d,N=(g[v%4]-31.5)/32*C;_=Math.max(0,Math.min(255,_+N)),T=Math.max(0,Math.min(255,T+N)),R=Math.max(0,Math.min(255,R+N))}if(l==="original")if(d>0&&m&&m.length>0){const P=t[E],C=t[E+1],N=t[E+2],L=f(P,C,N,m),I=(P-L[0])*(P-L[0])+(C-L[1])*(C-L[1])+(N-L[2])*(N-L[2]),O=Math.max(0,Math.min(1,(I-20)/780));let H=O*O*(3-2*O);if(H=Math.pow(H,.65),H>.01&&g){const q=12.8*d*H,W=(g[v%4]-31.5)/32*q,$=Math.max(0,Math.min(255,P+W)),ie=Math.max(0,Math.min(255,C+W)),te=Math.max(0,Math.min(255,N+W)),we=f($,ie,te,m);t[E]=we[0],t[E+1]=we[1],t[E+2]=we[2]}else t[E]=L[0],t[E+1]=L[1],t[E+2]=L[2]}else d>0&&(t[E]=_,t[E+1]=T,t[E+2]=R);else if(l==="1bit"){const C=.299*_+.587*T+.114*R>128?255:0;t[E]=C,t[E+1]=C,t[E+2]=C}else l==="quantize"&&(t[E]=Math.floor(_/h+.5)*h,t[E+1]=Math.floor(T/h+.5)*h,t[E+2]=Math.floor(R/h+.5)*h)}}}const Ux=(t,e,n,i,r,s,a)=>{Wd(t.canvas,e,n,i),Yd(t,e,n,i,r,s,a)},Vd=t=>t.getContext("2d",{willReadFrequently:!0}),Wd=(t,e,n,i)=>{const r=Vd(i);r.imageSmoothingEnabled=!1,r.clearRect(0,0,i.width,i.height),r.drawImage(t,0,0,e,n,0,0,i.width,i.height)},Xd=(t,e,n,i)=>{t.save(),t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!1,t.drawImage(i,0,0,i.width,i.height,0,0,e,n),t.restore()},Yd=(t,e,n,i,r,s,a)=>{const o=Vd(i),l=o.getImageData(0,0,i.width,i.height);Hd(l.data,i.width,i.height,r,s,a),o.putImageData(l,0,0),Xd(t,e,n,i)},qd=typeof window<"u"&&new URLSearchParams(window.location.search).get("pixelgl")!=="0",ya=32,Fx=`#version 300 es
void main() { gl_Position = vec4(float((gl_VertexID << 1) & 2) * 2.0 - 1.0, float(gl_VertexID & 2) * 2.0 - 1.0, 0.0, 1.0); }`,Bx=`#version 300 es
precision highp float; precision highp int;
uniform sampler2D uSrc; uniform vec2 uSrcSize; uniform vec2 uDstSize;
uniform vec3 uPal[${ya}]; uniform int uPalN; uniform float uDScale;
out vec4 o;
const float B[16] = float[16](${Ud.flat().map(t=>t.toFixed(1)).join(", ")});
void main() {
	float x = floor(gl_FragCoord.x), y = uDstSize.y - 1.0 - floor(gl_FragCoord.y);
	vec4 c = texelFetch(uSrc, ivec2(floor((vec2(x, y) + 0.5) * uSrcSize / uDstSize)), 0);
	float a = floor(c.a * 255.0 + 0.5);
	float bayer = B[int(mod(y, 4.0)) * 4 + int(mod(x, 4.0))];
	if (a == 0.0 || (a < 255.0 && !(a / 255.0 > bayer / 64.0))) { o = vec4(0.0); return; }
	vec3 rgb = floor(clamp(c.rgb * (1.0 / c.a), 0.0, 1.0) * 255.0 + 0.5);
	if (uDScale > 0.0) rgb = clamp(rgb + (bayer - 31.5) / 32.0 * uDScale, 0.0, 255.0);
	float best = 1e20; vec3 pick = uPal[0];
	for (int i = 0; i < ${ya}; i++) {   // no break in loops (ANGLE / D3D, REFERENCE.md §14): a guard instead
		if (i < uPalN) { vec3 d = rgb - uPal[i]; float dist = dot(d, d); if (dist < best) { best = dist; pick = uPal[i]; } }
	}
	o = vec4(pick / 255.0, 1.0);
}`,$d=t=>{const e=t||4;return e<=2?null:e<=4?Fd:e<=6?Bd:e<=8?kd:e===12?zd:e===14?Gd:null};let Wt,pu=0;const kx=2e3;function zx(){const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;t.addEventListener("webglcontextlost",o=>{o.preventDefault(),Wt&&Wt.canvas===t&&(Wt=void 0)});const n=(o,l)=>{const c=e.createShader(o);return e.shaderSource(c,l),e.compileShader(c),c},i=e.createProgram();if(e.attachShader(i,n(e.VERTEX_SHADER,Fx)),e.attachShader(i,n(e.FRAGMENT_SHADER,Bx)),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return console.error("pixelArtGl:",e.getProgramInfoLog(i)),null;e.useProgram(i),e.bindTexture(e.TEXTURE_2D,e.createTexture());for(const o of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,o,e.NEAREST);for(const o of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,o,e.CLAMP_TO_EDGE);e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const r=Object.fromEntries(["uSrc","uSrcSize","uDstSize","uPal","uPalN","uDScale"].map(o=>[o,e.getUniformLocation(i,o)])),s=e.getParameter(e.MAX_VIEWPORT_DIMS),a=Math.min(e.getParameter(e.MAX_TEXTURE_SIZE),s[0],s[1]);return{canvas:t,gl:e,u:r,palette:null,flat:new Float32Array(ya*3),maxSize:a}}const Gx=t=>qd&&$d(t)!==null;function Hx(t,e,n,i,r,s,a){const o=$d(s);if(!qd||!o||((Wt===void 0||Wt===null&&performance.now()>=pu)&&(Wt=zx(),Wt||(pu=performance.now()+kx)),!Wt||Wt.gl.isContextLost()))return!1;const{canvas:l,gl:c,u,maxSize:f}=Wt;return t.canvas.width>f||t.canvas.height>f||i>f||r>f?!1:((l.width!==i||l.height!==r)&&(l.width=i,l.height=r),c.viewport(0,0,i,r),c.uniform1i(u.uSrc,0),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,t.canvas),Wt.palette!==o&&(Wt.flat=new Float32Array(ya*3),o.forEach((h,d)=>Wt.flat.set(h,d*3)),Wt.palette=o),c.uniform3fv(u.uPal,Wt.flat),c.uniform1i(u.uPalN,o.length),c.uniform2f(u.uSrcSize,e,n),c.uniform2f(u.uDstSize,i,r),c.uniform1f(u.uDScale,a>0?32*.4*a:0),c.drawArrays(c.TRIANGLES,0,3),t.save(),t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!1,t.drawImage(l,0,0,i,r,0,0,e,n),t.restore(),!0)}const Vx=(t,e,n,i,r)=>{if(Zd(t,r),r.isPixelArt&&i){const s=r.postProcessing.pixelArtDepth??4,a=r.postProcessing.pixelArtDither??0;Hx(t,r.w,r.h,i.width,i.height,s,a)||Ux(t,r.w,r.h,i,s,a,r.palette)}Kd(e,n,r)},Zd=(t,e)=>{e.shapePattern&&!e.isPixelArt&&(t.globalCompositeOperation="source-atop",t.fillStyle=e.shapePattern,t.fillRect(0,0,e.w,e.h),t.globalCompositeOperation="source-over"),e.fxEnabled&&e.postProcessingEnabled.fog&&ax(t,e.w,e.h,e.postProcessing.fog,e.isDarkMode,e.FL+e.layerAvgZ)},Kd=(t,e,n)=>{const i=n.postProcessing.glow,r=n.fxEnabled&&n.postProcessingEnabled.dof?Math.min(Math.abs(n.layerAvgZ-n.fxFocusDist)/1e3*(n.FL/400)*4,30*n.postProcessing.dof)*n.scale:0;n.dofPrint&&vx(n.dofPrint,e,r);const s=n.dofPrint?0:r;n.fxEnabled&&n.postProcessingEnabled.glow&&i>.01&&ox(t,e,i,s,n.isDarkMode,n.scale),Ko(t,e,s)},Wx=(t,e,n)=>(t.current||(t.current=document.createElement("canvas")),(t.current.width!==e||t.current.height!==n)&&(t.current.width=e,t.current.height=n),t.current),ao={x:0,y:0};function vs(t,e,n,i,r,s){const a=e.state,o=e.renderScale??1,l=e.isDrawing,c=e.currentPoints,u=i.isCinematic,f=i.fxEnabled,h=i.isPixelArt,d=i.pSize*o,m=i.FL,x=i.fxFocusDist,p=i.effectiveCameraZ,g=i.viewZoom,y=i.viewPan,b=i.centerXScreen,v=i.centerYScreen,E=i.logicalCenterX,S=i.logicalCenterY,_=i.camRot,T=i.cosR,R=i.sinR,P=i.poiX,C=i.poiY,N=i.isArcOrOrbit,L=i.arcPivotScale,I=i.distortionK,O=i.currentCamera,H=i.w,B=i.h,q=i.activeZ,W=i.wiggleFrame,$=i.shapePattern,ie=Math.round(Math.abs(t/Pe));if(a.hiddenLayers.includes(ie))return!1;const te=oi(a),we=u&&!te,Y=we&&a.locked3DLayers.includes(ie),re=e.shapesByZ.get(t)||[],le=a.isAnimationMode&&(!we||a.isAnimationFlatZ),pe=le?0:t*a.layerSpacingFactor,se=le?0:!we||Y?pe:pe*Mi,ce=Y?0:O.x,Le=Y?0:O.y,Ce=le?we?p-O.z:0:Y?0:te?O.z:p,_e=se-Ce,Se=we?m:jt;if(Se+_e<=da)return!1;const be=Se/(Se+_e),ke=Se+_e<250?Math.max(0,(Se+_e-da)/200):1;if(ke<=0)return!1;const Ve=e.helperCanvasRef.current.getContext("2d");Ve.clearRect(0,0,H,B),Ve.globalAlpha=1,Ve.globalCompositeOperation="source-over";let Ke=!1;const Oe=te&&a.locked3DLayers.includes(ie);let rt=te?a.isAnimationMode?O.z-p:t*a.layerSpacingFactor*(Oe?1:Mi)-(Oe?0:p):_e;const nt={z:t,isLocked3D:Y,camX:ce,camY:Le,layerScale:be,layerOpacity:ke},ct={isCinematic:we,camera:O,viewZoom:g,viewPan:y,centerXScreen:b,centerYScreen:v,distortCenterX:E,distortCenterY:S,camRot:_,cosR:T,sinR:R,poiX:P,poiY:C,isArcOrOrbit:N,arcPivotScale:L,distortionK:I,distortOrigin:i.distortOrigin,cinematicType:a.cinematicType,shake:e.lastShakeRef.current,flatDistort:Cm(te,I,Oe)?{...Fa(a)?{cx:b,cy:v,hx:b,hy:v}:Im(a.format,O.z,a.isAnimationMode,g,y,b,v),k:I}:null},_t=a.mode==="drawing"&&a.tool==="move"&&e.transformState.isActive,ft=Id(nt,ct),F=_t&&a.moveAllLayers?Nx(ft,e.transformState,bd(a,t)):ft,ut=(G,J)=>{const A={x:0,y:0,scale:0,opacity:0};return F(G,J,A),A};f&&a.postProcessingEnabled.particles&&a.postProcessing.particles>.01&&Ex(Ve,e.particles,ut,{z:t,intensity:a.postProcessing.particles,type:a.postProcessing.particleType,size:a.postProcessing.particleSize??1})&&(Ke=!0);const Qe={isPixelArt:h,pSize:d,S:o,viewZoom:g,pixelArtSize:a.postProcessing.pixelArtSize,layerRenderModes:a.layerRenderModes,layerGradParams:a.layerGradParams},je=f&&a.postProcessingEnabled.wiggle,he=_t&&!a.moveAllLayers,ge=a.currentLayerIndex*-Pe;if(s?.ready?(s.drawTo(Ve),Ke=s.inked):tc(Ve,re,(G,J)=>{if(J.points.length===0)return;let A=0,M=0;je&&(Od(J.id,W,a.postProcessing.wiggle,o,h,d,ao,J.type==="image"),A=ao.x,M=ao.y);let k=J.points,ne=J;if(he&&J.zIndex===ge){const Z=Dx(J,e.transformState);k=Z.points,ne=Z.previewShape}if(J.type==="text"&&J.text){Ax(G,ne,k[0],ut,A,M,{layerRenderModes:a.layerRenderModes,layerGradParams:a.layerGradParams})&&(Ke=!0);return}if(J.type==="image"){Ld(G,J,k.map(Z=>ut(Z.x,Z.y)),a.images,A,M,{world:k,project:ut})&&(Ke=!0);return}Cx(G,J,k,F,ut,A,M,Qe)&&(Ke=!0)}),s?.keep(Ve.canvas,Ke),!e.skipLiveStroke&&l&&c.length>0&&t===q&&Ox(Ve,c,ut,{tool:a.tool,palette:a.palette,currentColorIndex:a.currentColorIndex,currentBrushThickness:a.currentBrushThickness,isDrawBehind:a.isDrawBehind,isDrawInside:a.isDrawInside,isSymmetryEnabled:a.isSymmetryEnabled,viewZoom:g})&&(Ke=!0),Ke){const G=Math.max(2,a.postProcessing.pixelArtSize||4)*o,J=h?Wx(e.pixelCanvasRef,Math.ceil(H/G),Math.ceil(B/G)):null,A={w:H,h:B,scale:o,shapePattern:$,isPixelArt:h,fxEnabled:f,FL:m,layerAvgZ:rt,fxFocusDist:x,isDarkMode:a.isDarkMode,palette:a.palette,postProcessing:{fog:a.postProcessing.fog,pixelArtSize:a.postProcessing.pixelArtSize,pixelArtDepth:a.postProcessing.pixelArtDepth,pixelArtDither:a.postProcessing.pixelArtDither,glow:a.postProcessing.glow,dof:a.postProcessing.dof},postProcessingEnabled:{fog:a.postProcessingEnabled.fog,glow:a.postProcessingEnabled.glow,dof:a.postProcessingEnabled.dof},dofPrint:i.dofPrint},M=e.helperCanvasRef.current;r&&J?(Zd(Ve,A),r.add(Ve,H,B,J,{depth:A.postProcessing.pixelArtDepth??4,dither:A.postProcessing.pixelArtDither??0,palette:A.palette},()=>Kd(n,M,A))):Vx(Ve,n,M,J,A)}return Ke}const Xx=new Set(["shapes","history","historyIndex","layerBrushSettings","isDirty","isDrawing"]),Yx=2,qx={on:typeof window>"u"||new URLSearchParams(window.location.search).get("drawcache")!=="0"};function $x(t,e){if(t===e)return!0;const n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(i=>t[i]===e[i]||Xx.has(i))}function Zx(t,e){return t.length===e.length&&t.every((n,i)=>n===e[i]||n.length===e[i].length&&n.every((r,s)=>r===e[i][s]))}class rc{canvas=null;shapes=[];still=0;ready=!1;inked=!1;watch(e){Zx(this.shapes,e)?this.still++:(this.still=0,this.ready=!1),this.shapes=e}reset(){this.still=-1,this.ready=!1}drawTo(e){this.inked&&e.drawImage(this.canvas,0,0)}keep(e,n){if(!(this.ready||this.still<Yx)){if(n){this.canvas||(this.canvas=document.createElement("canvas"),this.canvas.addEventListener("contextlost",ir),this.canvas.addEventListener("contextrestored",ir));const i=this.canvas;(i.width!==e.width||i.height!==e.height)&&(i.width=e.width,i.height=e.height);const r=i.getContext("2d");if(!r||mu(r)||mu(e.getContext("2d")))return;r.globalCompositeOperation="copy",r.drawImage(e,0,0)}this.inked=n,this.ready=!0}}release(){this.canvas&&(this.canvas.width=this.canvas.height=0),this.canvas=null,this.reset()}}const mu=t=>!t||!!t.isContextLost?.(),Fr=new rc,Qo=new rc;let Br=[];const gu=()=>[Fr,Qo,...Br];let js=null;function ir(){js=null}let _u=!1;function Kx(){_u||(_u=!0,window.addEventListener(qh,ir),document.fonts?.addEventListener?.("loadingdone",ir),document.addEventListener("visibilitychange",ir),window.addEventListener("pageshow",ir))}function Jx(t,e,n,i,r,s){if(e.skipCinematicOverlays||e.renderZsOverride||(e.renderScale??1)!==1)return!1;const a=e.state;if(a.moveAllLayers&&a.tool==="move"&&e.transformState.isActive)return!1;if(!qx.on||a.mode!=="drawing"||a.isAnimationMode)return gu().forEach(h=>h.release()),Br=[],js=null,!1;Kx();const o=n.currentCamera,l=js;(!l||l.canvas!==t.canvas||l.w!==n.w||l.h!==n.h||l.pattern!==n.shapePattern||l.camera.x!==o.x||l.camera.y!==o.y||l.camera.z!==o.z||l.camera.rotation!==o.rotation||!$x(l.state,a))&&gu().forEach(h=>h.reset()),js={state:a,canvas:t.canvas,camera:{...o},w:n.w,h:n.h,pattern:n.shapePattern};const c=h=>e.shapesByZ.get(h)??[],u=r.filter(h=>h>n.activeZ),f=r.filter(h=>h<n.activeZ);if(Fr.watch(u.map(c)),Fr.ready)Fr.drawTo(i);else{let h=!1;for(const d of u)s(d,null)&&(h=!0);Fr.keep(i.canvas,h)}for(r.includes(n.activeZ)&&(Qo.watch([c(n.activeZ)]),s(n.activeZ,a.tool==="move"&&e.transformState.isActive?null:Qo));Br.length>f.length;)Br.pop().release();return f.forEach((h,d)=>{const m=Br[d]??=new rc;m.watch([c(h)]),m.ready?m.drawTo(i):m.keep(e.helperCanvasRef.current,s(h,null))}),!0}const ea=typeof window<"u"?new URLSearchParams(window.location.search).get("pixelbatch"):null,Qx=()=>typeof navigator<"u"&&(/^Apple/.test(navigator.vendor)||/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),jx=ea==="1"||ea==="atlas"||ea!=="0"&&!Qx(),xu=new WeakMap,ey=(t,e)=>{if(e===0)return t;let n=xu.get(t);n||xu.set(t,n=[]);const i=n[e-1]??(n[e-1]=document.createElement("canvas"));return(i.width!==t.width||i.height!==t.height)&&(i.width=t.width,i.height=t.height),i},yu=new WeakMap,Ss=8192,ty=12;function ny(t){let e=yu.get(t);e||yu.set(t,e={gpu:document.createElement("canvas"),cpu:document.createElement("canvas"),cols:0,tiles:0,tile:null});const n=t.width,i=t.height,r=Math.max(1,Math.min(4,Math.floor(Ss/n))),s=Math.max(1,Math.min(Math.ceil(ty/r),Math.floor(Ss/i)));return(e.gpu.width!==r*n||e.gpu.height!==s*i)&&(e.gpu.width=e.cpu.width=r*n,e.gpu.height=e.cpu.height=s*i,e.tile=null),e.cols=r,e.tiles=n>Ss||i>Ss?0:r*s,e}const iy=(t,e,n,i,r,s,a)=>{const o=t.gpu.getContext("2d");o.imageSmoothingEnabled=!1,e===0&&o.clearRect(0,0,t.gpu.width,t.gpu.height),o.drawImage(n,0,0,i,r,e%t.cols*s,Math.floor(e/t.cols)*a,s,a)},ry=(t,e,n)=>{const i=t.cpu.getContext("2d",{willReadFrequently:!0});return i.globalCompositeOperation="copy",i.imageSmoothingEnabled=!1,i.drawImage(t.gpu,0,0),i.getImageData(0,0,t.cpu.width,Math.ceil(e/t.cols)*n).data},sy=(t,e,n,i,r,s)=>{const a=t.gpu.width*4,o=n%t.cols*r*4,l=Math.floor(n/t.cols)*s;for(let c=0;c<s;c++){const u=(l+c)*a+o;i.set(e.subarray(u,u+r*4),c*r*4)}},ay=()=>jx;function oy(){const t=[];let e=null,n=null,i=0;return{add(r,s,a,o,l,c){const u=t.length;u===0&&(e=o,n=ea==="atlas"?ny(o):null);let f=null;n&&u<n.tiles?(iy(n,u,r.canvas,s,a,o.width,o.height),i=u+1):Wd(r.canvas,s,a,f=ey(e,u)),t.push({ctx:r,w:s,h:a,buffer:f,alpha:r.globalAlpha,s:l,then:c})},flush(){if(!e||t.length===0)return;const r=e.width,s=e.height,a=n&&i?ry(n,i,s):null;t.forEach((o,l)=>{if(o.ctx.globalAlpha=o.alpha,o.buffer)Yd(o.ctx,o.w,o.h,o.buffer,o.s.depth,o.s.dither,o.s.palette);else{const c=n.tile??(n.tile=new ImageData(r,s));sy(n,a,l,c.data,r,s),Hd(c.data,r,s,o.s.depth,o.s.dither,o.s.palette),e.getContext("2d",{willReadFrequently:!0}).putImageData(c,0,0),Xd(o.ctx,o.w,o.h,e)}o.then()}),t.length=0}}}const ly="modulepreload",cy=function(t,e){return new URL(t,e).href},vu={},uy=function(e,n,i){let r=Promise.resolve();if(n&&n.length>0){let a=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");r=a(n.map(u=>{if(u=cy(u,i),u in vu)return;vu[u]=!0;const f=u.endsWith(".css"),h=f?'[rel="stylesheet"]':"";if(!!i)for(let x=o.length-1;x>=0;x--){const p=o[x];if(p.href===u&&(!f||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${h}`))return;const m=document.createElement("link");if(m.rel=f?"stylesheet":ly,f||(m.as="script"),m.crossOrigin="",m.href=u,c&&m.setAttribute("nonce",c),document.head.appendChild(m),f)return new Promise((x,p)=>{m.addEventListener("load",x),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};let ji=null;const hy=new Set,Su=()=>hy.forEach(t=>t()),dy=()=>ji;function fy(t,e,n,i=!1){if(ji){i&&!ji.inExport&&(ji={...ji,inExport:!0},Su());return}ji={kind:t,inExport:i},console.warn(`[SuperRiso] switched off: ${e}`,n??""),Su()}let py=!1;const my=()=>py;let Mu=null,oo=!1,Eu=0;function gy(){return!oo&&performance.now()>=Eu&&!dy()&&(oo=!0,uy(()=>import("./_sin-super-riso-B2dziO2z.js"),[],import.meta.url).then(t=>{Mu=t}).catch(t=>{oo=!1,Eu=performance.now()+5e3,fy("load","the engine module failed to load",t)})),Mu}const _y=.4,xy=.22,Lr=(t,e,n)=>(t.current||(t.current=document.createElement("canvas")),(t.current.width!==Math.floor(e)||t.current.height!==Math.floor(n))&&(t.current.width=e,t.current.height=n),t.current);function yy(t,e){const n=e.state,i=e.isDrawing,r=e.currentPoints,s=n.mode==="cinematic",a=s&&n.fxMasterEnabled,o=a&&n.postProcessingEnabled.pixelArt,l=oi(n),c=performance.now(),u=c-e.lastRenderTimeRef.current;if(i&&n.mode==="drawing"&&u<Fp)return;e.lastRenderTimeRef.current=c;const f=o?Math.max(2,n.postProcessing.pixelArtSize||4):1;let h=l?jl(n):{...e.cameraRef.current},d=n.viewZoomOffset;const m=t.canvas;d=q_(h,d,o&&!l,s,n.pointOfInterest,n.currentLayerIndex,n.focalLength,f,e.w||m.width,e.getActiveZ).viewZoomOffset;const x=h.z+(s?d:0);let p=n.focalLength;if(s&&n.cinematicType==="zoom"){const A=(Math.sin(e.accumulatedTimeRef.current*.4)+1)/2;p=1250*Math.pow(32,A)}let g=s?n.postProcessing.focusDist:800;const y=ge=>{const G=ge*-Pe*n.layerSpacingFactor,J=n.locked3DLayers.includes(ge);return(!s||J?G:G*Mi)-(J?0:x)},b=s&&n.postProcessing.focusSweep===1&&n.postProcessingEnabled.dof&&!n.isAnimationMode?e.sortedZs.filter(ge=>(e.shapesByZ.get(ge)?.length??0)>0).map(ge=>Math.round(Math.abs(ge/Pe))).filter(ge=>ge<n.totalLayers&&!n.hiddenLayers.includes(ge)&&!n.locked3DLayers.includes(ge)).sort((ge,G)=>ge-G):null,v=Q_(n.postProcessing.focusSweepHold),E=b?ex(e.exportFrame?e.accumulatedHandheldTimeRef.current/v:j_(e.accumulatedHandheldTimeRef.current,v),b):null;if(E)g=Math.max(da-p,y(E.from)+(y(E.to)-y(E.from))*E.k);else if(s&&n.postProcessing.focusTargetLayer!==void 0&&n.postProcessing.focusTargetLayer!==-1){const ge=n.cinematicType==="storytelling"&&n.postProcessingEnabled.dof?e.storyFocusRef.current:null,G=ge!==null?ge:n.postProcessing.focusTargetLayer;G>=0&&G<n.totalLayers&&(g=y(G))}s&&n.isAnimationMode&&(n.isAnimationFlatZ||l)&&(g=h.z-x);const S=e.renderScale??1,_=e.w||m.width,T=e.h||m.height,R=_*S,P=T*S,C=a&&n.postProcessingEnabled.grain&&n.postProcessing.grain>.01;if(m.width!==Math.floor(R)||m.height!==Math.floor(P)){if(m.width=R,m.height=P,C){const G=ou(_,T,S);G&&(e.noiseCanvasRef.current=G)}else e.noiseCanvasRef.current=null;const ge=au(S);ge&&(e.shapePatternRef.current=t.createPattern(ge,"repeat"))}if(Lr(e.offscreenCanvasRef,R,P),Lr(e.helperCanvasRef,R,P),Lr(e.compositionCanvasRef,R,P),Lr(e.tempCanvasRef,R,P),Lr(e.pixelCanvasRef,Math.ceil(R/4),Math.ceil(P/4)),C&&!e.noiseCanvasRef.current&&(e.noiseCanvasRef.current=ou(_,T,S)),!e.shapePatternRef.current){const ge=au(S);ge&&(e.shapePatternRef.current=t.createPattern(ge,"repeat"))}const N=e.offscreenCanvasRef.current.getContext("2d"),L=n.postProcessingEnabled.superRiso&&!my()?gy():null,I=a?L:null,O=I&&{settings:n.postProcessing.superRiso,isDarkMode:n.isDarkMode,isPixelArt:o,shapes:n.shapes,hiddenLayers:n.hiddenLayers,isLive:!e.skipCinematicOverlays,renderScale:S,exportFrame:e.exportFrame,info:{preset:n.cinematicType,speed:n.cinematicSpeed??1}};I&&O&&I.beginSuperRisoFrame(R,P,O),w_(t,R,P,n.isDarkMode,o,e.paperImg);const H=n.mode==="drawing"||l?n.drawingZoom:1;let B=n.mode==="drawing"||l?n.drawingPan:{x:0,y:0};B||(B={x:0,y:0}),n.mode==="cinematic"&&n.cinematicType==="arc"&&(B={x:Math.sin(e.accumulatedTimeRef.current*.2)*15,y:0});const q=xd(n);q&&(B={x:B.x+q.x,y:B.y+q.y}),o&&(B={x:Math.round(B.x/f)*f,y:Math.round(B.y/f)*f});const W=R/2,$=P/2,ie=_/2,te=T/2;N.setTransform(1,0,0,1,0,0),N.clearRect(0,0,R,P);const we=e.shapesByZ,Y=e.sortedZs,re=e.getActiveZ(n.currentLayerIndex);let le=Y;if(i&&r.length>0&&!we.has(re)&&(le=[...le,re].sort((ge,G)=>G-ge)),e.renderZsOverride&&(le=e.renderZsOverride),n.isAnimationMode){const ge=n.currentLayerIndex*-Pe,G=new Set(n.locked3DLayers.map(J=>J*-Pe));le=le.filter(J=>J===ge||G.has(J))}const pe=h.rotation||0,se=pe!==0?Math.cos(pe):1,ce=pe!==0?Math.sin(pe):0,Le=n.pointOfInterest,Ce=Le?Le.x:0,_e=Le?Le.y:0,Se=Le?Le.z*Mi:(n.totalLayers-1)/2*-Pe*Mi,be=(n.cinematicType==="arc"||n.cinematicType==="orbit")&&s,ke=be?Se-x:0,Ve=be?p/(p+ke):0;e.drawnFrameRef.current={camera:{x:h.x,y:h.y,z:h.z,rotation:h.rotation||0},viewZoomOffset:d,focalLength:p,isArcOrOrbit:be,arcPivotScale:Ve,pivotPoiX:Ce,pivotPoiY:_e,cinematicType:n.cinematicType,shake:{...e.lastShakeRef.current}};const Ke=a&&n.postProcessingEnabled.distortion?n.postProcessing.distortion:0,Oe=Math.abs(Ke)>.01?Ke*-.8*(500/p):0,rt=30*n.postProcessing.dof*S,nt=gx()&&O&&n.postProcessingEnabled.dof&&rt>.5?xx(R,P,rt):null,ct={isCinematic:s,fxEnabled:a,isPixelArt:o,pSize:f,currentCamera:h,effectiveCameraZ:x,FL:p,fxFocusDist:g,viewZoom:H*S,viewPan:{x:B.x*S,y:B.y*S},centerXScreen:W,centerYScreen:$,logicalCenterX:ie,logicalCenterY:te,w:R,h:P,camRot:pe,cosR:se,sinR:ce,poiX:Ce,poiY:_e,isArcOrOrbit:be,arcPivotScale:Ve,distortionK:Oe,distortOrigin:Oe!==0?Om(n,H):null,activeZ:re,wiggleFrame:e.wiggleFrameRef.current,shapePattern:e.shapePatternRef.current,dofPrint:nt};if(!s&&n.isAnimationMode&&n.isOnionSkinEnabled&&!n.isExporting){const ge=Bp(n);ge.prev!==null&&(N.globalAlpha=_y,vs(ge.prev*-Pe,e,N,ct),N.globalAlpha=1),ge.next!==null&&(N.globalAlpha=xy,vs(ge.next*-Pe,e,N,ct),N.globalAlpha=1)}const _t=o&&ay()&&!Gx(n.postProcessing.pixelArtDepth??4)?oy():null;if(Jx(t,e,ct,N,le,(ge,G)=>vs(ge,e,N,ct,null,G))||le.forEach(ge=>{vs(ge,e,N,ct,_t)}),_t?.flush(),O){const ge=e.cameraRef.current,G=e.lastShakeRef.current,J=A=>Math.round(A*1e4)/1e4;O.scene=n,O.motion=[J(ge.x-G.x),J(ge.y-G.y),J(ge.z-G.z),J((ge.rotation||0)-(G.r??0)),p,E?E.from+E.k*(E.to-E.from):e.storyFocusRef.current??-1,e.transformState.isActive?c:0],O.anim=[n.postProcessingEnabled.wiggle?ct.wiggleFrame:0,n.postProcessingEnabled.particles?c:0,G.x,G.y,G.z,G.r??0],O.playing=n.isAnimationMode&&n.isAnimationPlaying}const ft=I!==null&&O!==null&&I.applySuperRiso(N,R,P,O);a&&n.postProcessingEnabled.riso&&n.postProcessing.riso>.01&&e.risoGrain&&lx(N,R,P,n.postProcessing.riso,e.risoGrain,e.helperCanvasRef.current.getContext("2d"),S),nt&&Sx(N,e.offscreenCanvasRef.current,nt);const F=n.postProcessing.chromaticAberration,ut=a&&n.postProcessingEnabled.chromaticAberration&&F>.01;t.globalCompositeOperation=ft||n.isDarkMode?"source-over":"multiply",ut?cx(t,e.offscreenCanvasRef.current,e.helperCanvasRef.current,e.compositionCanvasRef.current,R,P,F,n.isDarkMode):t.drawImage(e.offscreenCanvasRef.current,0,0),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",a&&n.postProcessingEnabled.vignette&&ux(t,R,P,n.postProcessing.vignette);const Qe=a&&n.postProcessingEnabled.grain?n.postProcessing.grain:0;if(Qe>.01&&e.noiseCanvasRef.current&&hx(t,e.noiseCanvasRef.current,R,P,Qe,e.skipCinematicOverlays?ka(M_+(e.exportFrame?.index??0)):Math.random),a&&n.postProcessingEnabled.grunge&&e.grungeImg){const ge=e.skipCinematicOverlays?e.exportFrame?Math.floor(e.exportFrame.index*1e3/(e.exportFrame.fps*350)):0:Math.floor(Date.now()/350);dx(t,e.grungeImg,R,P,n.postProcessing.grungeIntensity??.5,ge)}if(!e.skipCinematicOverlays){if(e.transformHandlesRef.current=L_(t,R,P,n.mode,n.tool,e.transformState,n.currentLayerIndex,n.drawingZoom,n.drawingPan,h.z,e.flipButtonsEl,Pe,n.isLayerSelected&&!n.isExporting),s&&!l&&Le&&e.poiMarkerSetAtRef.current>0){const ge=Le.z*n.layerSpacingFactor*Mi,G=ge-x;if(p+G>da){const A=N_({z:ge,isLocked3D:!1,camX:h.x,camY:h.y,layerScale:p/(p+G),layerOpacity:1},{isCinematic:s,camera:h,viewZoom:H,viewPan:B,centerXScreen:W,centerYScreen:$,distortCenterX:ie,distortCenterY:te,camRot:pe,cosR:se,sinR:ce,poiX:Ce,poiY:_e,isArcOrOrbit:be,arcPivotScale:Ve,distortionK:Oe,distortOrigin:ct.distortOrigin,cinematicType:n.cinematicType,shake:e.lastShakeRef.current})(Le.x,Le.y);D_(t,A.x,A.y,e.poiMarkerSetAtRef.current,performance.now())}}n.mode==="drawing"&&n.isSymmetryEnabled&&!n.isExporting&&O_(t,R,P,n.drawingPan?.x||0),n.mode==="drawing"&&n.gridEnabled&&!n.isUIHidden&&!n.isExporting&&G_(t,R,P,n.drawingZoom||1,n.drawingPan?.x||0,n.drawingPan?.y||0),(n.mode==="drawing"||l)&&n.format&&!n.isUIHidden&&!n.isExporting&&!Fa(n)&&Y_(t,R,P,n.drawingZoom||1,n.drawingPan||{x:0,y:0},Ua(n.format,h.z,n.isAnimationMode),n.isDarkMode)}const je=Date.now(),he=Math.min((je-e.lastTimeRef.current)/1e3,.1);if(e.lastTimeRef.current=je,s){const ge=T_(he,je,e.accumulatedTimeRef.current,e.accumulatedHandheldTimeRef.current,n.cinematicSpeed??1,n.cinematicType,n.camera,n.totalLayers,n.isHandheldEnabled,n.handheldIntensity,Ce,_e,Se,e.orbitRef.current,e.waypoints,n.focalLength,n.viewZoomOffset,n.layerSpacingFactor,Math.min(_,T));e.accumulatedTimeRef.current=ge.accumulatedTime,e.accumulatedHandheldTimeRef.current=ge.accumulatedHandheldTime,e.wiggleFrameRef.current=ge.wiggleFrame,e.cameraRef.current=ge.newCamera,e.storyFocusRef.current=ge.focusLayerIndex,e.lastShakeRef.current=ge.newShake}}const vy=(t,e)=>{const n=document.createElement("canvas"),i=n.getContext("2d",{alpha:!1}),r=document.createElement("canvas"),s=document.createElement("canvas"),a=document.createElement("canvas"),o=document.createElement("canvas");o.width=1,o.height=1;const l={current:t.shapePattern},c={current:t.noiseCanvas},u={current:null};return{render:(d=t)=>{const m={current:null},x={state:t.state,isDrawing:!1,currentPoints:[],shapesByZ:d.shapesByZ,waypoints:[],sortedZs:d.sortedZs,transformState:{isActive:!1,mode:"none",startP:{x:0,y:0},startTransform:{x:0,y:0,scale:1,rotation:0},centerX:0,centerY:0,layerBB:null,currentTransform:{x:0,y:0,scale:1,rotation:0},engaged:!1},cameraRef:{current:{...t.camera}},storyFocusRef:{current:null},lastShakeRef:{current:{x:0,y:0,z:0}},transformHandlesRef:m,poiMarkerSetAtRef:{current:0},drawnFrameRef:{current:null},lastRenderTimeRef:{current:0},orbitRef:{current:{azimuth:0,elevation:.2,targetAzimuth:0,targetElevation:.2,panOffsetX:0,panOffsetY:0}},accumulatedTimeRef:{current:0},accumulatedHandheldTimeRef:{current:0},lastTimeRef:{current:Date.now()},wiggleFrameRef:{current:0},shapePatternRef:l,offscreenCanvasRef:{current:r},helperCanvasRef:{current:s},compositionCanvasRef:{current:a},pixelCanvasRef:{current:o},tempCanvasRef:u,noiseCanvasRef:c,paperImg:t.paperImg,risoGrain:t.risoGrain,grungeImg:t.grungeImg,particles:t.particles,flipButtonsEl:null,w:t.w,h:t.h,getActiveZ:t.getActiveZ,skipLiveStroke:!0,skipCinematicOverlays:!0,renderScale:e};return yy(i,x),{canvas:n,layers:r}},release:()=>{for(const d of[n,r,s,a,o,u.current])d&&(d.width=d.height=0)}}},Sy=(t,e,n)=>{const i=vy({...t,state:{...t.state,isOnionSkinEnabled:!1}},e);return t.state.isDarkMode,{render:a=>{const{layers:o}=i.render(a);return o},release:()=>{i.release()}}},My={pharma:["Inter","700",Pp],noir:["Courier Prime","700",Lp],mansion:["Cinzel","700",Cp],comic:["Bangers","400",Ip],dungeons:["Inknut Antiqua","700",Dp]},Ey=t=>new URL(t,import.meta.url).href,bu=new Map;function by(t){const e=new Set;for(const n of t)n.type==="text"&&n.text&&e.add(Pd(n.font));return Promise.all([...e].map(n=>{let i=bu.get(n);if(!i){const[r,s,a]=My[n];i=new FontFace(r,`url(${Ey(a)})`,{weight:s}).load().then(l=>{document.fonts.add(l)}),bu.set(n,i)}return i}))}const Tu=new WeakMap;function sc(t){let e=Tu.get(t);if(!e){const n=fd(t.meta)??us(),i=K0(bt,{type:"LOAD_PROJECT",payload:{...t,meta:n}}),r=Object.fromEntries(Object.keys(i.postProcessingEnabled).map(s=>[s,!1]));e={...i,mode:"drawing",drawingZoom:1,drawingPan:{x:0,y:0},postProcessingEnabled:r},Tu.set(t,e)}return e}const Ty=t=>{const e=new Map;for(const n of t)e.has(n.zIndex)||e.set(n.zIndex,[]),e.get(n.zIndex).push(n);return e};async function Ay(t){const e=JSON.parse(new TextDecoder("utf-8").decode(t));if(!e||typeof e!="object"||!Array.isArray(e.shapes))throw new Error("no es un proyecto de Diorame");const n=e;return await by(sc(n).shapes),n}const Ms=24,Au=2048,wy=16e6;async function Jd(t,e=wy){const n=performance.now(),i={...sc(t),isOnionSkinEnabled:!1,isAnimationMode:!1};await Rp(i.images);const r=Ty(i.shapes),s=[...r.keys()].sort((y,b)=>b-y),a=y=>Math.round(Math.abs(y/Pe)),o=i.format?.rect??null,l=[];for(const y of s){if(i.hiddenLayers.includes(a(y)))continue;const b=x_(r.get(y));if(!b)continue;let v=b.minX-Ms,E=b.minY-Ms,S=b.maxX+Ms,_=b.maxY+Ms;o&&(v=Math.max(v,o.x),E=Math.max(E,o.y),S=Math.min(S,o.x+o.w),_=Math.min(_,o.y+o.h)),S-v>=1&&_-E>=1&&l.push({z:y,x:v,y:E,w:S-v,h:_-E})}if(!l.length)throw new Error("vacío");const c=Math.sqrt(e/l.reduce((y,b)=>y+b.w*b.h,0)),u=Math.max(...l.map(y=>y.w*y.h)),f=y=>Math.min(c*Math.min(3,(u/(y.w*y.h))**.25),Au/y.w,Au/y.h),h=l.reduce((y,b)=>y+b.w*b.h*f(b)**2,0),d=Math.min(1,Math.sqrt(e/h)),m=[];for(const y of l){const b=f(y)*d,v=Math.max(1,Math.round(y.w*b)),E=Math.max(1,Math.round(y.h*b)),S=jt/(jt+y.z),_=v/(y.w*S),T=(v+.5)/_,R=(E+.5)/_,P=Sy({state:{...i,hiddenLayers:[...new Set([...i.hiddenLayers,...s.map(a).filter(N=>N!==a(y.z))])],drawingPan:{x:-T/2-y.x*S,y:-R/2-y.y*S}},shapesByZ:r,sortedZs:s,camera:{x:0,y:0,z:0,rotation:0},w:T,h:R,paperImg:null,risoGrain:null,grungeImg:null,particles:[],noiseCanvas:null,shapePattern:null,getActiveZ:N=>N*-Pe},_),C=document.createElement("canvas");C.width=v,C.height=E,C.getContext("2d").drawImage(P.render(),0,0),P.release(),m.push({index:a(y.z),canvas:C,x:y.x,y:y.y,w:y.w,h:y.h}),await new Promise(N=>setTimeout(N,0))}Ry(m);const x=Math.min(...m.map(y=>y.x)),p=Math.min(...m.map(y=>y.y)),g={x,y:p,w:Math.max(...m.map(y=>y.x+y.w))-x,h:Math.max(...m.map(y=>y.y+y.h))-p};return{layers:m,box:g,dark:i.isDarkMode,seconds:(performance.now()-n)/1e3}}function Ry(t){for(let e=t.length-1;e>=0;e--){const n=t[e],i=n.canvas.width,r=n.canvas.height,s=n.canvas.getContext("2d").getImageData(0,0,i,r).data;let a=i,o=r,l=-1,c=-1;for(let d=0;d<r;d++)for(let m=0;m<i;m++)s[(d*i+m)*4+3]>12&&(m<a&&(a=m),m>l&&(l=m),d<o&&(o=d),c=d);if(l<0){n.canvas.width=0,t.splice(e,1);continue}a=Math.max(0,a-2),o=Math.max(0,o-2),l=Math.min(i,l+3),c=Math.min(r,c+3);const u=document.createElement("canvas");u.width=l-a,u.height=c-o,u.getContext("2d").drawImage(n.canvas,-a,-o),n.canvas.width=0,n.canvas=u;const f=n.w/i,h=n.h/r;n.x+=a*f,n.y+=o*h,n.w=u.width*f,n.h=u.height*h}}const Py={grunge:!1,particles:!1,wiggle:!1,vignette:!1};function Ly(t){if(!t.fxMasterEnabled)return Py;const e=t.postProcessingEnabled,n=t.postProcessing;return{grunge:e.grunge===!0,particles:e.particles===!0&&Number.isFinite(n.particles)&&n.particles>.01,wiggle:e.wiggle===!0,vignette:e.vignette===!0&&Number.isFinite(n.vignette)&&n.vignette>.01}}function Cy(t,e){const n=t.postProcessing,i=Ly(t),r=i.particles?0:.5;return{grunge:n.grungeIntensity??.5,particles:e.particles?{intensity:Number.isFinite(n.particles)&&n.particles>.01?Math.max(r,Math.min(1,n.particles)):.5,type:n.particleType==="circle"||n.particleType==="square"?n.particleType:"stroke",size:typeof n.particleSize=="number"&&Number.isFinite(n.particleSize)&&n.particleSize>0?Math.min(10,n.particleSize):1}:null,wiggle:n.wiggle,vignette:null}}function Iy(t){const e=sc(t),n=Cy(e,{particles:!0});return{grunge:(n.grunge??.5)>=.8?.65:.35,motes:n.particles}}const sn=12,Wr=4,Xr=.4,lo={x:0,y:0};function Qd(t,e){return Od(`layer-${t}`,e%(sn*Wr),.5,1,!1,1,lo,!0),{x:lo.x/800,y:lo.y/800}}function jd(t,e,n,i){const r=f=>{const h=Math.sin((i+n*7)*123.456+f)*1e4;return h-Math.floor(h)},s=Math.hypot(t.w,t.h),a=s*1.3/Math.min(e.width,e.height),o=r(1)*Math.PI*2,l=s*.13,c=a*(r(4)>.5?1:-1),u=a*(r(5)>.5?1:-1);return[Math.cos(o)*c,Math.sin(o)*c,-Math.sin(o)*u,Math.cos(o)*u,t.x+t.w/2+(r(2)-.5)*2*l,t.y+t.h/2+(r(3)-.5)*2*l]}const Yr=1/14;function ef(t,e,n){const i=Math.max(t.width,t.height),r=i/1400,s=t.width+i*.25,a=t.height+i*.12,o=t.depth+i*.35;return Mx(n).map((l,c)=>{const u=l.rotation,f=Math.cos(u),h=Math.sin(u),d=e.type==="circle"?Array.from({length:14},(m,x)=>[Math.cos(x*Math.PI/7),Math.sin(x*Math.PI/7)]):e.type==="square"?[[-1,-1],[1,-1],[1,1],[-1,1]]:l.strokeShape.map(m=>[m.x,m.y]);return{x:l.x/3e3*s,y:a/2+l.y/2e3*a,z:(l.z/2500+.5)*o,dx:l.vx*i*.5,dy:l.vy*i*.5+i*.03,r:l.r*e.size*r,grey:(l.shade<.5?Math.floor(l.shade*4)*30:195+Math.floor((l.shade-.5)*4)*40)/255,phase:c*.618034%1,outline:d.map(([m,x])=>[m*f-x*h,m*h+x*f])}})}function tf(t,e){const n=(e/sn+t.phase)%1;return{x:t.x+t.dx*(n-.5),y:Math.max(t.r,t.y+t.dy*(n-.5)),size:Math.max(1e-4,Math.min(1,n/Yr,(1-n)/Yr))}}function Dy(t){return[0,...[-t.phase+Yr,1-t.phase-Yr,1-t.phase-1e-4,1-t.phase,1-t.phase+Yr].map(n=>n*sn).filter(n=>n>0&&n<sn),sn]}const nf=t=>Math.round(40+70*t.intensity),kr=3,ar=(t,e)=>{const n=document.createElement("canvas");return n.width=Math.max(1,t),n.height=Math.max(1,e),n},va=(t,e,n)=>new Promise((i,r)=>t.toBlob(s=>s?i(s):r(new Error("sin memoria para una textura")),e,n));function rf(t){const e=ar(t.width,t.height),n=t.getContext("2d").getImageData(0,0,e.width,e.height),i=n.data;for(let r=0;r<i.length;r+=4)i[r]=i[r+1]=i[r+2]=i[r+3],i[r+3]=255;return e.getContext("2d").putImageData(n,0,0),e}async function sf(t,e,n){const i=t.canvas,r=i.width,s=i.height,a=ar(r,s),o=a.getContext("2d");o.drawImage(i,0,0),o.globalCompositeOperation="destination-over";for(let d=0;d<5;d++)o.drawImage(d?a:i,0,0);let l=i;for(let d=2;d<=256&&Math.min(r,s)/d>=1;d*=2){const m=ar(Math.round(r/d),Math.round(s/d)),x=m.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(l,0,0,m.width,m.height);for(let p=0;p<3;p++){const g=ar(m.width,m.height);g.getContext("2d").drawImage(m,0,0),x.drawImage(g,0,0)}o.drawImage(m,0,0,r,s),l=m}o.fillStyle="#404040",o.fillRect(0,0,r,s);const c=rf(i),u=c.getContext("2d").getImageData(0,0,r,s).data;let f=!0;for(let d=0;f&&d<u.length;d+=4)f=u[d]>=250;const h={color:await va(a,"image/jpeg",.93),alpha:f?null:await va(c,"image/png"),dirt:n?await Ny(t,e,a,c,n):[]};return a.width=c.width=0,h}async function Ny(t,e,n,i,r){const s=Math.max(1,n.width>>1),a=Math.max(1,n.height>>1),o=m=>{const x=ar(s,a).getContext("2d",{willReadFrequently:!0});return m(x),x.getImageData(0,0,s,a).data},l=o(m=>m.drawImage(n,0,0,s,a)),c=o(m=>m.drawImage(i,0,0,s,a)),u=new Float32Array(s*a);for(let m=0;m<u.length;m++){const x=(l[m*4]+l[m*4+1]+l[m*4+2])/765;u[m]=c[m*4]*r.level*(x<.5?1:(1-x)/x)}const f=s/t.w,h=a/t.h,d=[];for(let m=0;m<kr;m++){const x=o(b=>{b.setTransform(f,0,0,h,-t.x*f,-t.y*h),b.transform(...jd(e,r.picture,t.index,m)),b.drawImage(r.picture,-r.picture.width/2,-r.picture.height/2)}),p=ar(s,a),g=p.getContext("2d"),y=g.createImageData(s,a);for(let b=0;b<u.length;b++)y.data[b*4]=y.data[b*4+1]=y.data[b*4+2]=u[b]*Math.max(0,1-x[b*4]/127.5),y.data[b*4+3]=255;g.putImageData(y,0,0),d.push(await va(p,"image/jpeg",.85)),p.width=0}return d}const co=.16,uo=-.42,Oy=.5,Uy=[{from:-1,full:0,to:.07,blur:.011,weight:1},{from:0,full:.07,to:.4,blur:.03,weight:.72},{from:.07,full:.4,to:1.5,blur:.065,weight:.5}],ta=(t,e)=>{const n=document.createElement("canvas");return n.width=Math.max(1,Math.round(t)),n.height=Math.max(1,Math.round(e)),n},wu=new WeakMap;function Fy(t){let e=wu.get(t);if(!e){const n=Math.min(1,384/Math.max(t.width,t.height));e=ta(t.width*n,t.height*n);const i=e.getContext("2d");i.imageSmoothingQuality="high",i.drawImage(t,0,0,e.width,e.height),i.globalCompositeOperation="source-in",i.fillRect(0,0,e.width,e.height),wu.set(t,e)}return e}function af(t,e,n){const i=Math.max(e.width,e.height),r=i*.16,s=e.planes.map(g=>g.z),a=-e.width/2-r,o=e.width+co*e.height+r*2,l=Math.min(...s)+uo*e.height-r,c=Math.max(...s)+r-l,u=n/Math.max(o,c),f=Math.round(o*u),h=Math.round(c*u),d=new Float32Array(f*h).fill(1);for(const g of Uy){const y=ta(f,h),b=y.getContext("2d",{willReadFrequently:!0});for(const _ of e.planes){const T=Fy(t.layers[_.layer].canvas),R=ta(T.width,T.height),P=R.getContext("2d"),C=_.cy+_.h/2,N=H=>(C-H*i)/_.h*T.height;if((C-_.h)/i>g.to||C/i<g.from)continue;P.drawImage(T,0,0),P.globalCompositeOperation="destination-in";const L=P.createLinearGradient(0,N(g.to),0,N(g.from)),I=(g.to-g.full)/(g.to-g.from);L.addColorStop(0,"rgba(0,0,0,0)"),L.addColorStop(I,"#000"),L.addColorStop(1,g.from<0?"#000":"rgba(0,0,0,0)"),P.fillStyle=L,P.fillRect(0,0,R.width,R.height);const O=_.h/T.height*u;b.setTransform(_.w/T.width*u,0,-co*O,-uo*O,(_.cx-_.w/2+co*C-a)*u,(_.z+uo*C-l)*u),b.drawImage(R,0,0)}const v=b.getImageData(0,0,f,h).data;let E=new Float32Array(f*h);for(let _=0;_<E.length;_++)E[_]=v[_*4+3]/255;const S=Math.max(1,Math.round(g.blur*i*u));for(let _=0;_<3;_++)E=Ru(Ru(E,f,h,S),h,f,S);for(let _=0;_<E.length;_++)d[_]*=1-E[_]*g.weight*Oy}const m=ta(f,h),x=m.getContext("2d"),p=x.createImageData(f,h);for(let g=0;g<d.length;g++)p.data[g*4+3]=(1-d[g])*255;return x.putImageData(p,0,0),{canvas:m,x:a,z:l,w:o,d:c}}function Ru(t,e,n,i){const r=new Float32Array(e*n),s=2*i+1;for(let a=0;a<n;a++){let o=0;const l=a*e;for(let c=0;c<=i&&c<e;c++)o+=t[l+c];for(let c=0;c<e;c++)r[c*n+a]=o/s,c+i+1<e&&(o+=t[l+c+i+1]),c-i>=0&&(o-=t[l+c-i])}return r}const By=Uint32Array.from({length:256},(t,e)=>{let n=e;for(let i=0;i<8;i++)n=n&1?3988292384^n>>>1:n>>>1;return n}),ky=t=>{let e=-1;for(let n=0;n<t.length;n++)e=By[(e^t[n])&255]^e>>>8;return~e>>>0};function zy(t){const e=[],n=[],i=new TextEncoder;let r=0;const s=(c,u,f,h,d,m,x)=>{const p=new Uint8Array(u+h.length+f),g=new DataView(p.buffer),y=x?2:0;return g.setUint32(0,c,!0),x&&g.setUint16(4,20,!0),g.setUint16(4+y,20,!0),g.setUint16(12+y,23073,!0),g.setUint32(14+y,m,!0),g.setUint32(18+y,d.length,!0),g.setUint32(22+y,d.length,!0),g.setUint16(26+y,h.length,!0),g.setUint16(28+y,f,!0),p.set(h,u),f&&(g.setUint16(u+h.length,6534,!0),g.setUint16(u+h.length+2,f-4,!0)),p};for(const[c,u]of t){const f=i.encode(c),h=ky(u);let d=(64-(r+30+f.length)%64)%64;d&&d<4&&(d+=64);const m=s(67324752,30,d,f,u,h,!1),x=s(33639248,46,0,f,u,h,!0);new DataView(x.buffer).setUint32(42,r,!0),e.push(m,u),n.push(x),r+=m.length+u.length}const a=n.reduce((c,u)=>c+u.length,0),o=new Uint8Array(22),l=new DataView(o.buffer);return l.setUint32(0,101010256,!0),l.setUint16(8,t.length,!0),l.setUint16(10,t.length,!0),l.setUint32(12,a,!0),l.setUint32(16,r,!0),new Blob([...e,...n,o],{type:"model/vnd.usdz+zip"})}const Mn=[.35,1,2,3.2],of=1;function lf(t,e){const n=Math.max(...t.planes.map(i=>i.z));return{...t,planes:t.planes.map(i=>({...i,z:n-(n-i.z)*e}))}}const Xe=t=>Number(t.toFixed(6)).toString(),cf=1e-4;function Gy(t,e){const n=-t.w/2,i=t.w/2,r=-t.h/2,s=t.h/2,a=t.cx,o=t.cy-e.height/2,l=e.width/2,c=e.height/2,u=cf,f=[[a+n,o+r],[a+i,o+r],[a+i,o+s],[a+n,o+s]],h=[[-l,-c],[-l+u,-c],[-l,-c+u],[l,c],[l-u,c],[l,c-u]],d=[...f,...f,...h],m=[[0,0],[1,0],[1,1],[0,1],[0,0],[1,0],[1,1],[0,1],...h.map(()=>[0,0])],x=d.map((p,g)=>g>=4&&g<8?"(0, 0, -1)":"(0, 0, 1)");return`def Mesh "Recorte" (
			prepend apiSchemas = ["MaterialBindingAPI"]
		)
		{
			uniform bool doubleSided = 0
			uniform token subdivisionScheme = "none"
			float3[] extent = [(${Xe(-l)}, ${Xe(-c)}, 0), (${Xe(l)}, ${Xe(c)}, 0)]
			int[] faceVertexCounts = [3, 3, 3, 3, 3, 3]
			int[] faceVertexIndices = [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 8, 9, 10, 11, 12, 13]
			point3f[] points = [${d.map(p=>`(${Xe(p[0])}, ${Xe(p[1])}, 0)`).join(", ")}]
			normal3f[] normals = [${x.join(", ")}] (
				interpolation = "vertex"
			)
			texCoord2f[] primvars:st = [${m.map(p=>`(${p[0]}, ${p[1]})`).join(", ")}] (
				interpolation = "vertex"
			)
			rel material:binding = </Diorama/Materiales/M${t.layer}>
		}`}function Hy(t,e,n,i){const r=t.cx,s=t.cy-e.height/2,a=e.width/2,o=e.height/2,l=cf;return[1,-1].map(c=>{const u=Xe(c*i),h=[...[[r-t.w/2,s-t.h/2],[r+t.w/2,s-t.h/2],[r+t.w/2,s+t.h/2],[r-t.w/2,s+t.h/2]],[-a,-o],[-a+l,-o],[-a,-o+l],[a,o],[a-l,o],[a,o-l]];return`			def Mesh "${c>0?"Cara":"Dorso"}" (
				prepend apiSchemas = ["MaterialBindingAPI"]
			)
			{
				uniform bool doubleSided = 0
				uniform token subdivisionScheme = "none"
				float3[] extent = [(${Xe(-a)}, ${Xe(-o)}, ${u}), (${Xe(a)}, ${Xe(o)}, ${u})]
				int[] faceVertexCounts = [3, 3, 3, 3]
				int[] faceVertexIndices = [${c>0?"0, 1, 2, 0, 2, 3, 4, 5, 6, 7, 8, 9":"0, 2, 1, 0, 3, 2, 4, 6, 5, 7, 9, 8"}]
				point3f[] points = [${h.map(d=>`(${Xe(d[0])}, ${Xe(d[1])}, ${u})`).join(", ")}]
				normal3f[] normals = [${h.map(()=>`(0, 0, ${c})`).join(", ")}] (
					interpolation = "vertex"
				)
				texCoord2f[] primvars:st = [(0, 0), (1, 0), (1, 1), (0, 1), (0, 0), (0, 0), (0, 0), (0, 0), (0, 0), (0, 0)] (
					interpolation = "vertex"
				)
				rel material:binding = </Diorama/Materiales/Grunge${t.layer}_${n}>
			}`}).join(`
`)}function Vy(t,e){const n=Math.round(sn/Xr);return(t+e+(Math.floor(t/kr)%2&&t<n-kr?t%kr:0))%kr}function Wy(t,e){const n=Math.round(sn/Xr),i=[];for(let r=0;r<n;r++){const s=Vy(r,e)===t?"(1, 1, 1)":`(${Ti}, ${Ti}, ${Ti})`;i.push([r*Xr,s],[(r+1)*Xr-1/or,s])}return i}const Ti=1e-4;function ho(t,e,n){const i=`/Diorama/Materiales/${t}`,r=(s,a,o,l)=>`
			def Shader "${s}"
			{
				uniform token info:id = "UsdUVTexture"
				asset inputs:file = @texturas/${a}@
				float2 inputs:st.connect = <${i}/UV.outputs:result>
				token inputs:sourceColorSpace = "${o}"
				token inputs:wrapS = "clamp"
				token inputs:wrapT = "clamp"
				${l}
			}`;return`
		def Material "${t}"
		{
			token outputs:surface.connect = <${i}/Base.outputs:surface>
			def Shader "Base"
			{
				uniform token info:id = "UsdPreviewSurface"
				color3f inputs:diffuseColor = (0, 0, 0)
				color3f inputs:emissiveColor${e?`.connect = <${i}/Color.outputs:rgb>`:" = (0, 0, 0)"}
				float inputs:opacity${n?`.connect = <${i}/Alfa.outputs:r>`:" = 1"}
				int inputs:useSpecularWorkflow = 1
				color3f inputs:specularColor = (0, 0, 0)
				float inputs:roughness = 1
				float inputs:ior = 1
				token outputs:surface
			}
			def Shader "UV"
			{
				uniform token info:id = "UsdPrimvarReader_float2"
				string inputs:varname = "st"
				float2 outputs:result
			}${e?r("Color",e,"sRGB","float3 outputs:rgb"):""}${n?r("Alfa",n,"raw","float outputs:r"):""}
		}`}const or=60,Sa=(t,e,n)=>`${t} ${e}.timeSamples = { ${n.map(([i,r])=>`${Xe(i*or)}: ${r}`).join(", ")} }`;function Xy(t,e){const n=[];for(let i=0;i<sn*Wr;i++){const r=Qd(t,i),s=`(${Xe(r.x*e)}, ${Xe(r.y*e)}, 0)`;n.push([i/Wr,s],[(i+1)/Wr-1/or,s])}return n}const Pu=(t,e)=>`
		def Material "${t}"
		{
			token outputs:surface.connect = </Diorama/Materiales/${t}/S.outputs:surface>
			def Shader "S"
			{
				uniform token info:id = "UsdPreviewSurface"
				color3f inputs:diffuseColor = (0, 0, 0)
				color3f inputs:emissiveColor = (${e})
				int inputs:useSpecularWorkflow = 1
				color3f inputs:specularColor = (0, 0, 0)
				float inputs:roughness = 1
				token outputs:surface
			}
		}`,uf=t=>`Mota${Math.round(t*255)}`,Lu=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4;function Yy(t,e){const n=t.outline.length,i=[...t.outline,...t.outline].map(([a,o])=>`(${Xe(a*t.r)}, ${Xe(o*t.r)}, 0)`),r=(a,o)=>Array.from({length:n-2},(l,c)=>o?[a,a+c+2,a+c+1]:[a,a+c+1,a+c+2]).flat(),s=Dy(t).map(a=>({t:a,...tf(t,a===sn?sn-1e-6:a)}));return`		def Xform "Mota${e}"
		{
			${Sa("double3","xformOp:translate",s.map(a=>[a.t,`(${Xe(a.x)}, ${Xe(a.y)}, ${Xe(t.z)})`]))}
			${Sa("double3","xformOp:scale",s.map(a=>[a.t,`(${Xe(a.size)}, ${Xe(a.size)}, ${Xe(a.size)})`]))}
			uniform token[] xformOpOrder = ["xformOp:translate", "xformOp:scale"]
			def Mesh "G" (
				prepend apiSchemas = ["MaterialBindingAPI"]
			)
			{
				uniform bool doubleSided = 0
				uniform token subdivisionScheme = "none"
				float3[] extent = [(${Xe(-2*t.r)}, ${Xe(-2*t.r)}, 0), (${Xe(2*t.r)}, ${Xe(2*t.r)}, 0)]
				int[] faceVertexCounts = [${Array(2*(n-2)).fill(3).join(", ")}]
				int[] faceVertexIndices = [${[...r(0,!1),...r(n,!0)].join(", ")}]
				point3f[] points = [${i.join(", ")}]
				normal3f[] normals = [${i.map((a,o)=>o<n?"(0, 0, 1)":"(0, 0, -1)").join(", ")}] (
					interpolation = "vertex"
				)
				rel material:binding = </Diorama/Materiales/${uf(t.grey)}>
			}
		}`}const qy={Papel:[255,255,255],Canto:[212,212,212],Tinta:[26,26,26],Gris:[140,140,140],Claro:[205,205,205],Morado:[154,15,249],Blanco:[255,255,255],Lila:[222,184,255],Violeta:[190,110,255]},Es=(t,e,n,i,r)=>[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].flatMap(([s,a,o])=>Array.from({length:13},(l,c)=>{const u=(o+c/12)*Math.PI/2;return[t+s*(n/2-r)+Math.cos(u)*r,e+a*(i/2-r)+Math.sin(u)*r]}));function Cu(t,e,n){const i=e*.13/2,r=e*.36/2,s=e*.04,a=e*(.085+t*.05),o=n?1.9:.6;return(n?["Violeta","Lila","Blanco"]:["Claro","Gris","Tinta"]).map((c,u)=>{const f=(u-1)*a,h=(1-u)*a*.12;return{paint:c,up:o+u*.3,at:[[f-i,h-r-s],[f+i,h-r+s],[f+i,h+r+s],[f-i,h+r-s]]}})}function $y(t,e,n){const i=t.at,r=Math.cos(n),s=Math.sin(n),a=t.up/1e3,o=i.map(([d,m])=>[d,m*s+a*r,-m*r+a*s]),l=i.length,c=t.back?-1:1,u=[0,1,2].map(d=>Math.min(...o.map(m=>m[d]))),f=[0,1,2].map(d=>Math.max(...o.map(m=>m[d]))),h=d=>`(${d.map(Xe).join(", ")})`;return`			def Mesh "Pieza${e}" (
				prepend apiSchemas = ["MaterialBindingAPI"]
			)
			{
				uniform bool doubleSided = 0
				uniform token subdivisionScheme = "none"
				float3[] extent = [${h(u)}, ${h(f)}]
				int[] faceVertexCounts = [${Array(l-2).fill(3).join(", ")}]
				int[] faceVertexIndices = [${Array.from({length:l-2},(d,m)=>t.back?[0,m+2,m+1]:[0,m+1,m+2]).flat().join(", ")}]
				point3f[] points = [${o.map(h).join(", ")}]
				normal3f[] normals = [${o.map(()=>h([0,r*c,s*c])).join(", ")}] (
					interpolation = "vertex"
				)
				rel material:binding = </Diorama/Materiales/${t.paint}>
			}`}const Bn=(t,e,n,i="")=>`		def Xform "${t}"
		{
			double3 xformOp:translate = (${e.map(Xe).join(", ")})${n===null?"":`
			double3 xformOp:scale = (${Xe(n)}, ${Xe(n)}, ${Xe(n)})`}
			uniform token[] xformOpOrder = ["xformOp:translate"${n===null?"":', "xformOp:scale"'}]
${i}
		}`;function Zy(t,e,n){const i=Math.max(t.width,t.height),r=Math.min(.045,Math.max(.021,i*.058)),s=r*.1,a=Mn.length,o=r+s*2,l=r*a+s*2,c=Math.PI/6,u=Math.max(...t.planes.map(v=>v.z))+i*.09+o,f=r*.025,h=f,d=[{paint:"Canto",at:Es(0,o/2+h,l+f*2,o+f*2,o/2+f),up:0},{paint:"Canto",at:Es(0,o/2+h,l+f*2,o+f*2,o/2+f),up:0,back:!0},{paint:"Papel",at:Es(0,o/2+h,l,o,o/2),up:.3}],m=o/2+h,x=v=>[(v-(a-1)/2)*r,m*Math.sin(c),u-m*Math.cos(c)],p=(v,E)=>({paint:v,at:Es(0,0,r*.96,r*.96,r*.48),up:E}),g=v=>v.map((E,S)=>$y(E,S,c)).join(`
`),y=[Bn("Pastilla",[0,0,u],null,g(d)),...Mn.map((v,E)=>Bn(`Mando${E}`,x(E),null,g([p("Papel",.6),...Cu(E,r,!1).map(S=>({...S,up:S.up+.3}))]))),...Mn.map((v,E)=>Bn(`Encendido${E}`,x(E),E===of?1:Ti,g([p("Morado",1.8),...Cu(E,r,!0).map(S=>({...S,up:S.up+.2}))]))),...Mn.flatMap((v,E)=>[Bn(`Si${E}`,x(E),1),Bn(`No${E}`,x(E),Ti)]),...n?[Bn("SombraSi",[0,jo,0],1),Bn("SombraNo",[0,jo,0],Ti)]:[],...Mn.flatMap((v,E)=>lf(t,v).planes.map(S=>Bn(`Meta${E}_${S.layer}`,[0,t.height/2,S.z],null)))],b=Mn.map((v,E)=>{const S=`${e}/Behaviors/Separar${E}`,_=[...t.planes.map(T=>[`Mover${T.layer}`,`Capa${T.layer}`,`Meta${E}_${T.layer}`,.6]),...Mn.map((T,R)=>[`Luz${R}`,`Encendido${R}`,`${E===R?"Si":"No"}${R}`,E===R?.22:.12]),...n?Mn.map((T,R)=>[`Sombrear${R}`,`Sombra${R}`,E===R?"SombraSi":"SombraNo",.35]):[]];return`			def Preliminary_Behavior "Separar${E}"
			{
				rel triggers = [<${S}/Toque>]
				rel actions = <${S}/Todas>
				uniform bool exclusive = 1
				def Preliminary_Trigger "Toque"
				{
					rel affectedObjects = <${e}/Mando${E}>
					token info:id = "TapGesture"
				}
				def Preliminary_Action "Todas"
				{
					rel actions = [${_.map(T=>`<${S}/Todas/${T[0]}>`).join(", ")}]
					token info:id = "Group"
					bool loops = 0
					int performCount = 1
					token type = "parallel"
${_.map(([T,R,P,C])=>`					def Preliminary_Action "${T}"
					{
						rel affectedObjects = <${e}/${R}>
						double duration = ${C}
						token easeType = "inout"
						token info:id = "Transform"
						token type = "absolute"
						rel xformTarget = <${e}/${P}>
					}`).join(`
`)}
				}
			}`});return`${y.join(`
`)}
		def Scope "Behaviors"
		{
${b.join(`
`)}
		}`}const jo=6e-4;function Ky(t,e){const n=[[t.x,t.z+t.d],[t.x+t.w,t.z+t.d],[t.x+t.w,t.z],[t.x,t.z]];return`			def Mesh "Mancha" (
				prepend apiSchemas = ["MaterialBindingAPI"]
			)
			{
				uniform bool doubleSided = 0
				uniform token subdivisionScheme = "none"
				float3[] extent = [(${Xe(t.x)}, 0, ${Xe(t.z)}), (${Xe(t.x+t.w)}, 0, ${Xe(t.z+t.d)})]
				int[] faceVertexCounts = [3, 3]
				int[] faceVertexIndices = [0, 1, 2, 0, 2, 3]
				point3f[] points = [${n.map(i=>`(${Xe(i[0])}, 0, ${Xe(i[1])})`).join(", ")}]
				normal3f[] normals = [(0, 1, 0), (0, 1, 0), (0, 1, 0), (0, 1, 0)] (
					interpolation = "vertex"
				)
				texCoord2f[] primvars:st = [(0, 0), (1, 0), (1, 1), (0, 1)] (
					interpolation = "vertex"
				)
				rel material:binding = </Diorama/Materiales/Sombra${e}>
			}`}async function hf(t,e,n){const i=Math.max(e.width,e.height),r=t.some(p=>p.dirt.length),s=n.wiggle||r||n.motes.length>0,a=n.shadow?n.buttons?Mn.map(n.shadow):[n.shadow(1)]:[],o=e.planes.map(p=>p.z).sort((p,g)=>p-g),l=Math.min(.004,...o.slice(1).map((p,g)=>p-o[g]).filter(p=>p>0)),c=Math.max(2e-4,l*.25*Mn[0]),u=p=>Gy(p,e)+t[p.layer].dirt.map((g,y)=>`
		def Xform "Grunge${y}"
		{
			${Sa("double3","xformOp:scale",Wy(y,p.layer))}
			uniform token[] xformOpOrder = ["xformOp:scale"]
${Hy(p,e,y,c)}
		}`).join(""),f=n.buttons?"/Diorama/Scenes/Scene":"/Diorama",h=`${e.planes.map(p=>`	def Xform "Capa${p.layer}"
	{
		double3 xformOp:translate = (0, ${Xe(e.height/2)}, ${Xe(p.z)})
		uniform token[] xformOpOrder = ["xformOp:translate"]
		${n.wiggle?`def Xform "Wiggle"
		{
			${Sa("double3","xformOp:translate",Xy(n.layerIndex(p.layer),i))}
			uniform token[] xformOpOrder = ["xformOp:translate"]
			${u(p)}
		}`:u(p)}
	}`).join(`
`)}
${n.motes.map(Yy).join(`
`)}
${a.map((p,g)=>Bn(`Sombra${g}`,[0,jo,0],!n.buttons||g===of?1:Ti,Ky(p,g))).join(`
`)}
${n.buttons?Zy(e,f,a.length>0):""}`,d=`#usda 1.0
(
	customLayerData = {
		string creator = "Diorame"
	}
	defaultPrim = "Diorama"
	metersPerUnit = 1
	upAxis = "Y"${s?`
	startTimeCode = 0
	endTimeCode = ${sn*or}
	timeCodesPerSecond = ${or}
	framesPerSecond = ${or}`:""}
)

def Xform "Diorama" (
	kind = "component"
)
{
	def Scope "Materiales"
	{${e.planes.map(p=>ho(`M${p.layer}`,`color${p.layer}.jpg`,t[p.layer].alpha?`alfa${p.layer}.png`:null)).join("")}${[...new Set(n.motes.map(p=>p.grey))].map(p=>Pu(uf(p),Array(3).fill(Xe(Lu(p))).join(", "))).join("")}${e.planes.flatMap(p=>t[p.layer].dirt.map((g,y)=>ho(`Grunge${p.layer}_${y}`,null,`grunge${p.layer}_${y}.jpg`))).join("")}${a.map((p,g)=>ho(`Sombra${g}`,null,`sombra${g}.png`)).join("")}${n.buttons?Object.entries(qy).map(([p,g])=>Pu(p,g.map(y=>Xe(Lu(y/255))).join(", "))).join(""):""}
	}
${n.buttons?`	def Scope "Scenes" (
		kind = "sceneLibrary"
	)
	{
		def Xform "Scene" (
			prepend apiSchemas = ["Preliminary_AnchoringAPI"]
			customData = {
				bool preliminary_collidesWithEnvironment = 0
				string sceneName = "Scene"
			}
			sceneName = "Scene"
		)
		{
			token preliminary:anchoring:type = "plane"
			token preliminary:planeAnchoring:alignment = "horizontal"
${h}
		}
	}`:h}
}
`,m=async p=>new Uint8Array(await p.arrayBuffer()),x=[["diorama.usda",new TextEncoder().encode(d)]];for(const p of e.planes){x.push([`texturas/color${p.layer}.jpg`,await m(t[p.layer].color)]);const g=t[p.layer].alpha;g&&x.push([`texturas/alfa${p.layer}.png`,await m(g)]);for(const[y,b]of t[p.layer].dirt.entries())x.push([`texturas/grunge${p.layer}_${y}.jpg`,await m(b)])}for(const[p,g]of a.entries())x.push([`texturas/sombra${p}.png`,await m(await va(rf(g.canvas),"image/png"))]);return zy(x)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ac="188",lr={ROTATE:0,DOLLY:1,PAN:2},rr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jy=0,Iu=1,Qy=2,na=1,jy=2,zr=3,Ri=0,Zt=1,fn=2,cr=0,qr=1,Du=2,Nu=3,Ou=4,df=5,er=100,ev=101,tv=102,nv=103,iv=104,rv=200,ff=201,sv=202,av=203,pf=204,oc=205,ov=206,lv=207,cv=208,uv=209,hv=210,dv=211,fv=212,pv=213,mv=214,el=0,tl=1,nl=2,ns=3,il=4,rl=5,sl=6,al=7,mf=0,gv=1,_v=2,Wn=0,gf=1,_f=2,xf=3,yf=4,vf=5,Sf=6,Mf=7,Ef=300,li=301,Pi=302,ia=303,ra=304,ol=1e3,Hn=1001,Ma=1002,Mt=1003,fo=1004,Uu=1005,$t=1006,xv=1007,Li=1008,rn=1009,bf=1010,Tf=1011,is=1012,lc=1013,Pn=1014,pn=1015,Ln=1016,cc=1017,uc=1018,pr=1020,Af=35902,wf=35899,Rf=1021,Pf=1022,An=1023,Yn=1026,Gn=1027,Lf=1028,hc=1029,Ci=1030,dc=1031,fc=1033,sa=33776,aa=33777,oa=33778,la=33779,ll=35840,cl=35841,ul=35842,hl=35843,dl=36196,fl=37492,pl=37496,ml=37488,gl=37489,Ea=37490,_l=37491,xl=37808,yl=37809,vl=37810,Sl=37811,Ml=37812,El=37813,bl=37814,Tl=37815,Al=37816,wl=37817,Rl=37818,Pl=37819,Ll=37820,Cl=37821,Il=36492,Dl=36494,Nl=36495,Ol=36283,Ul=36284,ba=36285,Fl=36286,yv=3200,Fu=0,vv=1,bn="",nn="srgb",Ta="srgb-linear",Aa="linear",ht="srgb",po=7680,Sv=519,Mv=512,Ev=513,bv=514,Cf=515,Tv=516,Av=517,If=518,Df=519,wv=35044,Bu="300 es",mn=2e3,wa=2001;function Rv(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ra(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Pv(){const t=Ra("canvas");return t.style.display="block",t}const ku={};function zu(...t){const e="THREE."+t.shift();console.log(e,...t)}function Nf(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function We(...t){t=Nf(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ot(...t){t=Nf(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Vn(...t){const e=t.join(" ");e in ku||(ku[e]=!0,We(...t))}function Lv(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Cv={[el]:el,[nl]:sl,[il]:il,[ns]:rl,[tl]:tl,[sl]:nl,[al]:al,[rl]:ns};class di{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ca=Math.PI/180,Bl=180/Math.PI;function Mr(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[t&255]+kt[t>>8&255]+kt[t>>16&255]+kt[t>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[n&63|128]+kt[n>>8&255]+"-"+kt[n>>16&255]+kt[n>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function Ze(t,e,n){return Math.max(e,Math.min(n,t))}function Iv(t,e){return(t%e+e)%e}function mo(t,e,n){return(1-n)*t+n*e}function kl(t){return Math.pow(2,Math.floor(Math.log2(t)))}function pc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dv(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=pc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Nv(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=pc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Ov={DEG2RAD:ca};class Re{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ci{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[a+0],d=s[a+1],m=s[a+2],x=s[a+3];if(f!==x||l!==h||c!==d||u!==m){let p=l*h+c*d+u*m+f*x;p<0&&(h=-h,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){const y=Math.acos(p),b=Math.sin(y);g=Math.sin(g*y)/b,o=Math.sin(o*y)/b,l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,f=f*g+x*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,f=f*g+x*o;const y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],h=s[a+1],d=s[a+2],m=s[a+3];return e[n]=o*m+u*f+l*d-c*h,e[n+1]=l*m+u*h+c*f-o*d,e[n+2]=c*m+u*d+o*h-l*f,e[n+3]=u*m-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),h=l(i/2),d=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],f=n[10],h=i+o+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>f){const d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Gu.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Gu.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*n-s*r),f=2*(s*i-a*n);return this.x=n+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return go.copy(this).projectOnVector(e),this.sub(go)}reflect(e){return this.sub(go.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const go=new z,Gu=new ci;class He{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],x=r[0],p=r[3],g=r[6],y=r[1],b=r[4],v=r[7],E=r[2],S=r[5],_=r[8];return s[0]=a*x+o*y+l*E,s[3]=a*p+o*b+l*S,s[6]=a*g+o*v+l*_,s[1]=c*x+u*y+f*E,s[4]=c*p+u*b+f*S,s[7]=c*g+u*v+f*_,s[2]=h*x+d*y+m*E,s[5]=h*p+d*b+m*S,s[8]=h*g+d*v+m*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,m=n*f+i*h+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=h*x,e[4]=(u*n-r*l)*x,e[5]=(r*s-o*n)*x,e[6]=d*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_o.makeScale(e,n)),this}rotate(e){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_o.makeRotation(-e)),this}translate(e,n){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_o.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _o=new He,Hu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uv(){const t={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ht&&(r.r=Xn(r.r),r.g=Xn(r.g),r.b=Xn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bn?Aa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ta]:{primaries:e,whitePoint:i,transfer:Aa,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),t}const tt=Uv();function Xn(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ur(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Gi;class Fv{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gi===void 0&&(Gi=Ra("canvas")),Gi.width=e.width,Gi.height=e.height;const r=Gi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Gi}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ra("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Xn(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Xn(n[i]/255)*255):n[i]=Xn(n[i]);return{data:n,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bv=0;class mc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(xo(r[a].image)):s.push(xo(r[a]))}else s=xo(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function xo(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Fv.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let kv=0;const yo=new z;class Gt extends di{constructor(e=Gt.DEFAULT_IMAGE,n=Gt.DEFAULT_MAPPING,i=Hn,r=Hn,s=$t,a=Li,o=An,l=rn,c=Gt.DEFAULT_ANISOTROPY,u=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=Mr(),this.name="",this.source=new mc(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yo).x}get height(){return this.source.getSize(yo).y}get depth(){return this.source.getSize(yo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){We(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){We(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ol:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ol:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Ef;Gt.DEFAULT_ANISOTROPY=1;class Et{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=Ze(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const b=(c+1)/2,v=(d+1)/2,E=(g+1)/2,S=(u+h)/4,_=(f+x)/4,T=(m+p)/4;return b>v&&b>E?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=S/i,s=_/i):v>E?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=S/r,s=T/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=T/s),this.set(i,r,s,n),this}let y=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(f-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this.w=Ze(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this.w=Ze(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zv extends di{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Et(0,0,e,n),this.scissorTest=!1,this.viewport=new Et(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Gt({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new mc(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends zv{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Of extends Gt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gv extends Gt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class vt{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,s,a,o,l,c,u,f,h,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,u,f,h,d,m,x,p)}set(e,n,i,r,s,a,o,l,c,u,f,h,d,m,x,p){const g=this.elements;return g[0]=e,g[4]=n,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Hi.setFromMatrixColumn(e,0).length(),s=1/Hi.setFromMatrixColumn(e,1).length(),a=1/Hi.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=a*u,d=a*f,m=o*u,x=o*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=d+m*c,n[5]=h-x*c,n[9]=-o*l,n[2]=x-h*c,n[6]=m+d*c,n[10]=a*l}else if(e.order==="YXZ"){const h=l*u,d=l*f,m=c*u,x=c*f;n[0]=h+x*o,n[4]=m*o-d,n[8]=a*c,n[1]=a*f,n[5]=a*u,n[9]=-o,n[2]=d*o-m,n[6]=x+h*o,n[10]=a*l}else if(e.order==="ZXY"){const h=l*u,d=l*f,m=c*u,x=c*f;n[0]=h-x*o,n[4]=-a*f,n[8]=m+d*o,n[1]=d+m*o,n[5]=a*u,n[9]=x-h*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const h=a*u,d=a*f,m=o*u,x=o*f;n[0]=l*u,n[4]=m*c-d,n[8]=h*c+x,n[1]=l*f,n[5]=x*c+h,n[9]=d*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const h=a*l,d=a*c,m=o*l,x=o*c;n[0]=l*u,n[4]=x-h*f,n[8]=m*f+d,n[1]=f,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=d*f+m,n[10]=h-x*f}else if(e.order==="XZY"){const h=a*l,d=a*c,m=o*l,x=o*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=h*f+x,n[5]=a*u,n[9]=d*f-m,n[2]=m*f-d,n[6]=o*u,n[10]=x*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hv,e,Vv)}lookAt(e,n,i){const r=this.elements;return Jt.subVectors(e,n),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),ei.crossVectors(i,Jt),ei.lengthSq()===0&&(Math.abs(i.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),ei.crossVectors(i,Jt)),ei.normalize(),bs.crossVectors(Jt,ei),r[0]=ei.x,r[4]=bs.x,r[8]=Jt.x,r[1]=ei.y,r[5]=bs.y,r[9]=Jt.y,r[2]=ei.z,r[6]=bs.z,r[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],x=i[6],p=i[10],g=i[14],y=i[3],b=i[7],v=i[11],E=i[15],S=r[0],_=r[4],T=r[8],R=r[12],P=r[1],C=r[5],N=r[9],L=r[13],I=r[2],O=r[6],H=r[10],B=r[14],q=r[3],W=r[7],$=r[11],ie=r[15];return s[0]=a*S+o*P+l*I+c*q,s[4]=a*_+o*C+l*O+c*W,s[8]=a*T+o*N+l*H+c*$,s[12]=a*R+o*L+l*B+c*ie,s[1]=u*S+f*P+h*I+d*q,s[5]=u*_+f*C+h*O+d*W,s[9]=u*T+f*N+h*H+d*$,s[13]=u*R+f*L+h*B+d*ie,s[2]=m*S+x*P+p*I+g*q,s[6]=m*_+x*C+p*O+g*W,s[10]=m*T+x*N+p*H+g*$,s[14]=m*R+x*L+p*B+g*ie,s[3]=y*S+b*P+v*I+E*q,s[7]=y*_+b*C+v*O+E*W,s[11]=y*T+b*N+v*H+E*$,s[15]=y*R+b*L+v*B+E*ie,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],x=e[7],p=e[11],g=e[15],y=l*d-c*h,b=o*d-c*f,v=o*h-l*f,E=a*d-c*u,S=a*h-l*u,_=a*f-o*u;return n*(x*y-p*b+g*v)-i*(m*y-p*E+g*S)+r*(m*b-x*E+g*_)-s*(m*v-x*S+p*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return n*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],x=e[13],p=e[14],g=e[15],y=n*o-i*a,b=n*l-r*a,v=n*c-s*a,E=i*l-r*o,S=i*c-s*o,_=r*c-s*l,T=u*x-f*m,R=u*p-h*m,P=u*g-d*m,C=f*p-h*x,N=f*g-d*x,L=h*g-d*p,I=y*L-b*N+v*C+E*P-S*R+_*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return e[0]=(o*L-l*N+c*C)*O,e[1]=(r*N-i*L-s*C)*O,e[2]=(x*_-p*S+g*E)*O,e[3]=(h*S-f*_-d*E)*O,e[4]=(l*P-a*L-c*R)*O,e[5]=(n*L-r*P+s*R)*O,e[6]=(p*v-m*_-g*b)*O,e[7]=(u*_-h*v+d*b)*O,e[8]=(a*N-o*P+c*T)*O,e[9]=(i*P-n*N-s*T)*O,e[10]=(m*S-x*v+g*y)*O,e[11]=(f*v-u*S-d*y)*O,e[12]=(o*R-a*C-l*T)*O,e[13]=(n*C-i*R+r*T)*O,e[14]=(x*b-m*E-p*y)*O,e[15]=(u*E-f*b+h*y)*O,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,m=s*f,x=a*u,p=a*f,g=o*f,y=l*c,b=l*u,v=l*f,E=i.x,S=i.y,_=i.z;return r[0]=(1-(x+g))*E,r[1]=(d+v)*E,r[2]=(m-b)*E,r[3]=0,r[4]=(d-v)*S,r[5]=(1-(h+g))*S,r[6]=(p+y)*S,r[7]=0,r[8]=(m+b)*_,r[9]=(p-y)*_,r[10]=(1-(h+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Hi.set(r[0],r[1],r[2]).length();const o=Hi.set(r[4],r[5],r[6]).length(),l=Hi.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ln.copy(this);const c=1/a,u=1/o,f=1/l;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=u,ln.elements[5]*=u,ln.elements[6]*=u,ln.elements[8]*=f,ln.elements[9]*=f,ln.elements[10]*=f,n.setFromRotationMatrix(ln),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=mn,l=!1){const c=this.elements,u=2*s/(n-e),f=2*s/(i-r),h=(n+e)/(n-e),d=(i+r)/(i-r);let m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===mn)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===wa)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=mn,l=!1){const c=this.elements,u=2/(n-e),f=2/(i-r),h=-(n+e)/(n-e),d=-(i+r)/(i-r);let m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===mn)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===wa)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Hi=new z,ln=new vt,Hv=new z(0,0,0),Vv=new z(1,1,1),ei=new z,bs=new z,Jt=new z,Wu=new vt,Xu=new ci;class Ii{constructor(e=0,n=0,i=0,r=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Uf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Wv=0;const Yu=new z,Vi=new ci,Dn=new vt,Ts=new z,Cr=new z,Xv=new z,Yv=new ci,qu=new z(1,0,0),$u=new z(0,1,0),Zu=new z(0,0,1),Ku={type:"added"},qv={type:"removed"},Wi={type:"childadded",child:null},vo={type:"childremoved",child:null};let So=!0,Mo=!0;class Cn extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const e=new z,n=new Ii,i=new ci,r=new z(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new He}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=So,this.matrixWorldAutoUpdate=Mo,this.matrixWorldNeedsUpdate=!1,this.layers=new Uf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Vi.setFromAxisAngle(e,n),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,n){return Vi.setFromAxisAngle(e,n),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(qu,e)}rotateY(e){return this.rotateOnAxis($u,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,n){return Yu.copy(e).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(qu,e)}translateY(e){return this.translateOnAxis($u,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ts.copy(e):Ts.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Cr,Ts,this.up):Dn.lookAt(Ts,Cr,this.up),this.quaternion.setFromRotationMatrix(Dn),r&&(Dn.extractRotation(r.matrixWorld),Vi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(qv),vo.child=e,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,Xv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Yv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),So}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),So=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mo=e}}Cn.DEFAULT_UP=new z(0,1,0);class Ei extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $v={type:"move"};class Eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const p=n.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($v)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cn={h:0,s:0,l:0},gi={h:0,s:0,l:0};function bo(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class st{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=tt.workingColorSpace){return this.r=e,this.g=n,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=tt.workingColorSpace){if(e=Iv(e,1),n=Ze(n,0,1),i=Ze(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=bo(a,s,e+1/3),this.g=bo(a,s,e),this.b=bo(a,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,n=nn){function i(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=nn){const i=Ff[e.toLowerCase()];return i!==void 0?this.setHex(i,n):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return tt.workingToColorSpace(zt.copy(this),e),Math.round(Ze(zt.r*255,0,255))*65536+Math.round(Ze(zt.g*255,0,255))*256+Math.round(Ze(zt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=tt.workingColorSpace){tt.workingToColorSpace(zt.copy(this),n);const i=zt.r,r=zt.g,s=zt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=tt.workingColorSpace){return tt.workingToColorSpace(zt.copy(this),n),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=nn){tt.workingToColorSpace(zt.copy(this),e);const n=zt.r,i=zt.g,r=zt.b;return e!==nn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(cn),this.setHSL(cn.h+e,cn.s+n,cn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(cn),e.getHSL(gi),cn.s===0&&(cn.h=gi.h),gi.s===0&&(gi.h=cn.h);const i=mo(cn.h,gi.h,n),r=mo(cn.s,gi.s,n),s=mo(cn.l,gi.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new st;st.NAMES=Ff;class Zv extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const un=new z,Nn=new z,To=new z,On=new z,Xi=new z,Yi=new z,Ju=new z,Ao=new z,wo=new z,Ro=new z,Po=new Et,Lo=new Et,Co=new Et;class si{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),un.subVectors(e,n),r.cross(un);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){un.subVectors(r,n),Nn.subVectors(i,n),To.subVectors(e,n);const a=un.dot(un),o=un.dot(Nn),l=un.dot(To),c=Nn.dot(Nn),u=Nn.dot(To),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return s.set(1-d-m,m,d)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Po.setScalar(0),Lo.setScalar(0),Co.setScalar(0),Po.fromBufferAttribute(e,n),Lo.fromBufferAttribute(e,i),Co.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Po,s.x),a.addScaledVector(Lo,s.y),a.addScaledVector(Co,s.z),a}static isFrontFacing(e,n,i,r){return un.subVectors(i,n),Nn.subVectors(e,n),un.cross(Nn).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),un.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return si.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return si.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Xi.subVectors(r,i),Yi.subVectors(s,i),Ao.subVectors(e,i);const l=Xi.dot(Ao),c=Yi.dot(Ao);if(l<=0&&c<=0)return n.copy(i);wo.subVectors(e,r);const u=Xi.dot(wo),f=Yi.dot(wo);if(u>=0&&f<=u)return n.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),n.copy(i).addScaledVector(Xi,a);Ro.subVectors(e,s);const d=Xi.dot(Ro),m=Yi.dot(Ro);if(m>=0&&d<=m)return n.copy(s);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(Yi,o);const p=u*m-d*f;if(p<=0&&f-u>=0&&d-m>=0)return Ju.subVectors(s,r),o=(f-u)/(f-u+(d-m)),n.copy(r).addScaledVector(Ju,o);const g=1/(p+x+h);return a=x*g,o=h*g,n.copy(i).addScaledVector(Xi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class hs{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(hn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(hn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=hn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hn):hn.fromBufferAttribute(s,a),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),As.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),As.copy(i.boundingBox)),As.applyMatrix4(e.matrixWorld),this.union(As)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ir),ws.subVectors(this.max,Ir),qi.subVectors(e.a,Ir),$i.subVectors(e.b,Ir),Zi.subVectors(e.c,Ir),!Io(Kv,qi,$i,Zi,ws)))return!1;ti.subVectors($i,qi),ni.subVectors(Zi,$i),_i.subVectors(qi,Zi);let n=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-_i.z,_i.y,ti.z,0,-ti.x,ni.z,0,-ni.x,_i.z,0,-_i.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-_i.y,_i.x,0];return Io(n,qi,$i,Zi,ws)?(Rs.crossVectors(ti,ni),n=[Rs.x,Rs.y,Rs.z],Io(n,qi,$i,Zi,ws)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Un=[new z,new z,new z,new z,new z,new z,new z,new z],hn=new z,As=new hs,qi=new z,$i=new z,Zi=new z,ti=new z,ni=new z,_i=new z,Ir=new z,ws=new z,Rs=new z,xi=new z,Kv=[1,0,0,0,1,0,0,0,1];function Io(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){xi.fromArray(t,s);const o=r.x*Math.abs(xi.x)+r.y*Math.abs(xi.y)+r.z*Math.abs(xi.z),l=e.dot(xi),c=n.dot(xi),u=i.dot(xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const wt=new z,Ps=new Re;let Jv=0;class Ai extends di{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jv++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=wv,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ps.fromBufferAttribute(this,n),Ps.applyMatrix3(e),this.setXY(n,Ps.x,Ps.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.applyMatrix3(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.applyMatrix4(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.applyNormalMatrix(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)wt.fromBufferAttribute(this,n),wt.transformDirection(e),this.setXYZ(n,wt.x,wt.y,wt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Dv(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Nv(e,this.array)}}class Bf extends Ai{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class kf extends Ai{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Xt extends Ai{constructor(e,n,i){super(new Float32Array(e),n,i)}}const Qv=new hs,Dr=new z,Do=new z;class gc{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Qv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);const n=Dr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Dr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Do.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Do)),this.expandByPoint(Dr.copy(e.center).sub(Do))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let jv=0;const tn=new vt,No=new Cn,Ki=new z,Qt=new hs,Nr=new hs,yn=new z,Ls=new z,Cs=new z;class $n extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rv(e)?kf:Bf)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new He().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,n,i){return tn.makeTranslation(e,n,i),this.applyMatrix4(tn),this}scale(e,n,i){return tn.makeScale(e,n,i),this.applyMatrix4(tn),this}lookAt(e){return No.lookAt(e),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ls.addVectors(this.boundingBox.min,Qt.min),Cs.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Ls),this.boundingBox.expandByPoint(Cs)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ls.addVectors(Qt.min,Nr.min),Cs.addVectors(Qt.max,Nr.max),Qt.expandByPoint(Ls),Qt.expandByPoint(Cs)):(Qt.expandByPoint(Nr.min),Qt.expandByPoint(Nr.max))}Qt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)yn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(yn));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yn.fromBufferAttribute(o,c),l&&(Ki.fromBufferAttribute(e,c),yn.add(Ki)),r=Math.max(r,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ai(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new z,l[R]=new z;const u=new z,f=new z,h=new z,d=new Re,m=new Re,x=new Re,p=new z,g=new z;function y(R,P,C){c[R]=c[P]=c[C]=1,u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,P),h.fromBufferAttribute(i,C),d.fromBufferAttribute(s,R),m.fromBufferAttribute(s,P),x.fromBufferAttribute(s,C),f.sub(u),h.sub(u),m.sub(d),x.sub(d);const N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(N),g.copy(h).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(N),o[R].add(p),o[P].add(p),o[C].add(p),l[R].add(g),l[P].add(g),l[C].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,P=b.length;R<P;++R){const C=b[R],N=C.start,L=C.count;for(let I=N,O=Math.min(e.count,N+L);I<O;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const v=new z,E=new z,S=new z,_=new z;function T(R){S.fromBufferAttribute(r,R),_.copy(S);const P=o[R];v.copy(P),v.sub(S.multiplyScalar(S.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),E.crossVectors(_,P);const N=E.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,N)}for(let R=0,P=i.count;R<P;++R)c[R]&&T(R);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ai(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,u=new z,f=new z;if(e)for(let h=0,d=e.count;h<d;h+=3){const m=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,p),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=n.count;h<d;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)yn.fromBufferAttribute(e,n),yn.normalize(),e.setXYZ(n,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let g=0;g<u;g++)h[m++]=c[d++]}return new Ai(h,u,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new $n,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=e(h,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Oo=new z,eS=new z,tS=new He;class zn{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Oo.subVectors(i,n).cross(eS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Oo),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||tS.getNormalMatrix(e),r=this.coplanarPoint(Oo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let nS=0;class za extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nS++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=qr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pf,this.blendDst=oc,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){We(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){We(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new zn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Fn=new z,Uo=new z,Is=new z,Ds=new z;class zf{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Fn.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,n),Fn.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Uo.copy(e).add(n).multiplyScalar(.5),Is.copy(n).sub(e).normalize(),Ds.copy(this.origin).sub(Uo);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Is),o=Ds.dot(this.direction),l=-Ds.dot(Is),c=Ds.lengthSq(),u=Math.abs(1-a*a);let f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=s*u,f>=0)if(h>=-m)if(h<=m){const x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Uo).addScaledVector(Is,h),d}intersectSphere(e,n){if(e.radius<0)return null;Fn.subVectors(e.center,this.origin);const i=Fn.dot(this.direction),r=Fn.dot(Fn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,m=n.x-a.x,x=n.y-a.y,p=n.z-a.z,g=i.x-a.x,y=i.y-a.y,b=i.z-a.z,v=Math.abs(l),E=Math.abs(c),S=Math.abs(u);let _,T,R,P,C,N,L,I,O,H,B,q;if(v>=E&&v>=S?(R=l,N=f,O=m,q=g,l>=0?(_=c,T=u,P=h,C=d,L=x,I=p,H=y,B=b):(_=u,T=c,P=d,C=h,L=p,I=x,H=b,B=y)):E>=S?(R=c,N=h,O=x,q=y,c>=0?(_=u,T=l,P=d,C=f,L=p,I=m,H=b,B=g):(_=l,T=u,P=f,C=d,L=m,I=p,H=g,B=b)):(R=u,N=d,O=p,q=b,u>=0?(_=l,T=c,P=f,C=h,L=m,I=x,H=g,B=y):(_=c,T=l,P=h,C=f,L=x,I=m,H=y,B=g)),R===0)return null;const W=_/R,$=T/R,ie=1/R,te=P-W*N,we=C-$*N,Y=L-W*O,re=I-$*O,le=H-W*q,pe=B-$*q,se=le*re-pe*Y,ce=te*pe-we*le,Le=Y*we-re*te;if(r){if(se<0||ce<0||Le<0)return null}else if((se<0||ce<0||Le<0)&&(se>0||ce>0||Le>0))return null;const Ce=se+ce+Le;if(Ce===0)return null;const _e=ie*(se*N+ce*O+Le*q);return(Ce>0?_e<0:_e>0)?null:this.at(_e/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ua extends za{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qu=new vt,yi=new zf,Ns=new gc,ju=new z,Os=new z,Us=new z,Fs=new z,eh=new z,th=new z,nh=new z,Bs=new Re,ks=new Re,zs=new Re,Fo=new Et,Gs=new Et,ih=new z,Hs=new z;class gn extends Cn{constructor(e=new $n,n=new ua){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);const l=this.morphTargetInfluences;if(a&&l){Gs.setScalar(0);for(let c=0,u=a.length;c<u;c++){const f=l[c];f!==0&&(Fo.fromBufferAttribute(a[c],n),o?Gs.addScaledVector(Fo,f):Gs.addScaledVector(Fo.sub(i),f))}i.add(Gs)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ns.copy(i.boundingSphere),Ns.applyMatrix4(s),yi.copy(e.ray).recast(e.near),!(Ns.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Ns,ju)===null||yi.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(Qu.copy(s).invert(),yi.copy(e.ray).applyMatrix4(Qu),!(i.boundingBox!==null&&yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,yi)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){const p=h[m],g=a[p.materialIndex],y=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,E=b;v<E;v+=3){const S=o.getX(v),_=o.getX(v+1),T=o.getX(v+2);r=Vs(this,g,e,i,c,u,f,S,_,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){const y=o.getX(p),b=o.getX(p+1),v=o.getX(p+2);r=Vs(this,a,e,i,c,u,f,y,b,v),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){const p=h[m],g=a[p.materialIndex],y=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,E=b;v<E;v+=3){const S=v,_=v+1,T=v+2;r=Vs(this,g,e,i,c,u,f,S,_,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){const y=p,b=p+1,v=p+2;r=Vs(this,a,e,i,c,u,f,y,b,v),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}}}function iS(t,e,n,i,r,s,a,o){let l;if(e.side===Zt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ri,o),l===null)return null;Hs.copy(o),Hs.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Hs);return c<n.near||c>n.far?null:{distance:c,point:Hs.clone(),object:t}}function Vs(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,Os),t.getVertexAttribute("position",l,Us),t.getVertexAttribute("position",c,Fs);const u=iS(t,e,n,i,Os,Us,Fs,ih);if(u){const f=new z;si.getBarycoord(ih,Os,Us,Fs,f),r&&(t.getVertexAttribute("uv",o,Bs),t.getVertexAttribute("uv",l,ks),t.getVertexAttribute("uv",c,zs),u.uv=new Re().addScaledVector(Bs,f.x).addScaledVector(ks,f.y).addScaledVector(zs,f.z)),s&&(t.getVertexAttribute("uv1",o,Bs),t.getVertexAttribute("uv1",l,ks),t.getVertexAttribute("uv1",c,zs),u.uv1=new Re().addScaledVector(Bs,f.x).addScaledVector(ks,f.y).addScaledVector(zs,f.z)),a&&(t.getVertexAttribute("normal",o,eh),t.getVertexAttribute("normal",l,th),t.getVertexAttribute("normal",c,nh),u.normal=new z().addScaledVector(eh,f.x).addScaledVector(th,f.y).addScaledVector(nh,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new z,materialIndex:0};si.getNormal(Os,Us,Fs,h.normal),u.face=h,u.barycoord=f}return u}class rS extends Gt{constructor(e=null,n=1,i=1,r,s,a,o,l,c=Mt,u=Mt,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vi=new gc,sS=new Re(.5,.5),Ws=new z;class Pa{constructor(e=new zn,n=new zn,i=new zn,r=new zn,s=new zn,a=new zn){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=mn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],m=s[8],x=s[9],p=s[10],g=s[11],y=s[12],b=s[13],v=s[14],E=s[15];if(r[0].setComponents(c-a,d-u,g-m,E-y).normalize(),r[1].setComponents(c+a,d+u,g+m,E+y).normalize(),r[2].setComponents(c+o,d+f,g+x,E+b).normalize(),r[3].setComponents(c-o,d-f,g-x,E-b).normalize(),i)r[4].setComponents(l,h,p,v).normalize(),r[5].setComponents(c-l,d-h,g-p,E-v).normalize();else if(r[4].setComponents(c-l,d-h,g-p,E-v).normalize(),n===mn)r[5].setComponents(c+l,d+h,g+p,E+v).normalize();else if(n===wa)r[5].setComponents(l,h,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),vi.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){vi.center.set(0,0,0);const n=sS.distanceTo(e.center);return vi.radius=.7071067811865476+n,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Ws.x=r.normal.x>0?e.max.x:e.min.x,Ws.y=r.normal.y>0?e.max.y:e.min.y,Ws.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const rh=new vt;class _c{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];rh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Pa),i[r].setFromProjectionMatrix(rh,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Pa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new _c().copy(this)}}class Gf extends Gt{constructor(e=[],n=li,i,r,s,a,o,l,c,u){super(e,n,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bo extends Gt{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mr extends Gt{constructor(e,n,i=Pn,r,s,a,o=Mt,l=Mt,c,u=Yn,f=1){if(u!==Yn&&u!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:f};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Hf extends mr{constructor(e,n=Pn,i=li,r,s,a=Mt,o=Mt,l,c=Yn){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,n,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vf extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ds extends $n{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,d=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function m(x,p,g,y,b,v,E,S,_,T,R){const P=v/_,C=E/T,N=v/2,L=E/2,I=S/2,O=_+1,H=T+1;let B=0,q=0;const W=new z;for(let $=0;$<H;$++){const ie=$*C-L;for(let te=0;te<O;te++){const we=te*P-N;W[x]=we*y,W[p]=ie*b,W[g]=I,c.push(W.x,W.y,W.z),W[x]=0,W[p]=0,W[g]=S>0?1:-1,u.push(W.x,W.y,W.z),f.push(te/_),f.push(1-$/T),B+=1}}for(let $=0;$<T;$++)for(let ie=0;ie<_;ie++){const te=h+ie+O*$,we=h+ie+O*($+1),Y=h+(ie+1)+O*($+1),re=h+(ie+1)+O*$;l.push(te,we,re),l.push(we,Y,re),q+=6}o.addGroup(d,q,R),d+=q,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ds(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],h=i[r+1]-u,d=(a-u)/h;return(r+d)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new Re:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new z,r=[],s=[],a=[],o=new z,l=new vt;for(let d=0;d<=e;d++){const m=d/e;r[d]=this.getTangentAt(m,new z)}s[0]=new z,a[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ze(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(r[d],s[d])}if(n===!0){let d=Math.acos(Ze(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class xc extends In{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new Re){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class aS extends xc{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function yc(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,r(a,o,h,d)},calc:function(s){const a=s*s,o=a*s;return t+e*s+n*a+i*o}}}const sh=new z,ah=new z,ko=new yc,zo=new yc,Go=new yc;class oS extends In{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new z){const i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(ah.subVectors(r[0],r[1]).add(r[0]),c=ah);const f=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(sh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=sh),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),ko.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,x,p),zo.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,x,p),Go.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,x,p)}else this.curveType==="catmullrom"&&(ko.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),zo.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Go.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(ko.calc(l),zo.calc(l),Go.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function oh(t,e,n,i,r){const s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function lS(t,e){const n=1-t;return n*n*e}function cS(t,e){return 2*(1-t)*t*e}function uS(t,e){return t*t*e}function $r(t,e,n,i){return lS(t,e)+cS(t,n)+uS(t,i)}function hS(t,e){const n=1-t;return n*n*n*e}function dS(t,e){const n=1-t;return 3*n*n*t*e}function fS(t,e){return 3*(1-t)*t*t*e}function pS(t,e){return t*t*t*e}function Zr(t,e,n,i,r){return hS(t,e)+dS(t,n)+fS(t,i)+pS(t,r)}class Wf extends In{constructor(e=new Re,n=new Re,i=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Re){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Zr(e,r.x,s.x,a.x,o.x),Zr(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class mS extends In{constructor(e=new z,n=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new z){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Zr(e,r.x,s.x,a.x,o.x),Zr(e,r.y,s.y,a.y,o.y),Zr(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xf extends In{constructor(e=new Re,n=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Re){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Re){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gS extends In{constructor(e=new z,n=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new z){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new z){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yf extends In{constructor(e=new Re,n=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Re){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set($r(e,r.x,s.x,a.x),$r(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _S extends In{constructor(e=new z,n=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new z){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set($r(e,r.x,s.x,a.x),$r(e,r.y,s.y,a.y),$r(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qf extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Re){const i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return i.set(oh(o,l.x,c.x,u.x,f.x),oh(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new Re().fromArray(r))}return this}}var lh=Object.freeze({__proto__:null,ArcCurve:aS,CatmullRomCurve3:oS,CubicBezierCurve:Wf,CubicBezierCurve3:mS,EllipseCurve:xc,LineCurve:Xf,LineCurve3:gS,QuadraticBezierCurve:Yf,QuadraticBezierCurve3:_S,SplineCurve:qf});class xS extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lh[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new lh[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class ch extends xS{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new Xf(this.currentPoint.clone(),new Re(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new Yf(this.currentPoint.clone(),new Re(e,n),new Re(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){const o=new Wf(this.currentPoint.clone(),new Re(e,n),new Re(i,r),new Re(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new qf(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,n+u,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){const c=new xc(e,n,i,r,s,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class $f extends ch{constructor(e){super(e),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new ch().fromJSON(r))}return this}}function yS(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=Zf(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=bS(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let u=o,f=l;for(let h=n;h<r;h+=n){const d=t[h],m=t[h+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>f&&(f=m)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return rs(s,a,n,o,l,c,0),a}function Zf(t,e,n,i,r){let s;if(r===OS(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=uh(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=uh(a/i|0,t[a],t[a+1],s);return s&&gr(s,s.next)&&(as(s),s=s.next),s}function Di(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(gr(n,n.next)||yt(n.prev,n,n.next)===0)){if(as(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function rs(t,e,n,i,r,s,a){if(!t)return;!a&&s&&PS(t,i,r,s);let o=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(s?SS(t,i,r,s):vS(t)){e.push(l.i,t.i,c.i),as(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=MS(Di(t),e),rs(t,e,n,i,r,s,2)):a===2&&ES(t,e,n,i,r,s):rs(Di(t),e,n,i,r,s,1);break}}}function vS(t){const e=t.prev,n=t,i=t.next;if(yt(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,u=Math.min(r,s,a),f=Math.min(o,l,c),h=Math.max(r,s,a),d=Math.max(o,l,c);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&Gr(r,o,s,l,a,c,m.x,m.y)&&yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function SS(t,e,n,i){const r=t.prev,s=t,a=t.next;if(yt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,f=s.y,h=a.y,d=Math.min(o,l,c),m=Math.min(u,f,h),x=Math.max(o,l,c),p=Math.max(u,f,h),g=zl(d,m,e,n,i),y=zl(x,p,e,n,i);let b=t.prevZ,v=t.nextZ;for(;b&&b.z>=g&&v&&v.z<=y;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=p&&b!==r&&b!==a&&Gr(o,u,l,f,c,h,b.x,b.y)&&yt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==r&&v!==a&&Gr(o,u,l,f,c,h,v.x,v.y)&&yt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=p&&b!==r&&b!==a&&Gr(o,u,l,f,c,h,b.x,b.y)&&yt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==r&&v!==a&&Gr(o,u,l,f,c,h,v.x,v.y)&&yt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function MS(t,e){let n=t;do{const i=n.prev,r=n.next.next;!gr(i,r)&&Jf(i,n,n.next,r)&&ss(i,r)&&ss(r,i)&&(e.push(i.i,n.i,r.i),as(n),as(n.next),n=t=r),n=n.next}while(n!==t);return Di(n)}function ES(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&IS(a,o)){let l=Qf(a,o);a=Di(a,a.next),l=Di(l,l.next),rs(a,e,n,i,r,s,0),rs(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function bS(t,e,n,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=Zf(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(CS(c))}r.sort(TS);for(let s=0;s<r.length;s++)n=AS(r[s],n);return n}function TS(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function AS(t,e){const n=wS(t,e);if(!n)return e;const i=Qf(n,t);return Di(i,i.next),Di(n,n.next)}function wS(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,a;if(gr(t,n))return n;do{if(gr(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const f=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>s&&(s=f,a=n.x<n.next.x?n:n.next,f===i))return a}n=n.next}while(n!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Kf(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const f=Math.abs(r-n.y)/(i-n.x);ss(n,t)&&(f<u||f===u&&(n.x>a.x||n.x===a.x&&RS(a,n)))&&(a=n,u=f)}n=n.next}while(n!==o);return a}function RS(t,e){return yt(t.prev,t,e.prev)<0&&yt(e.next,t,t.next)<0}function PS(t,e,n,i){let r=t;do r.z===0&&(r.z=zl(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,LS(r)}function LS(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function zl(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function CS(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Kf(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Gr(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&Kf(t,e,n,i,r,s,a,o)}function IS(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!DS(t,e)&&(ss(t,e)&&ss(e,t)&&NS(t,e)&&(yt(t.prev,t,e.prev)||yt(t,e.prev,e))||gr(t,e)&&yt(t.prev,t,t.next)>0&&yt(e.prev,e,e.next)>0)}function yt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function gr(t,e){return t.x===e.x&&t.y===e.y}function Jf(t,e,n,i){const r=Ys(yt(t,e,n)),s=Ys(yt(t,e,i)),a=Ys(yt(n,i,t)),o=Ys(yt(n,i,e));return!!(r!==s&&a!==o||r===0&&Xs(t,n,e)||s===0&&Xs(t,i,e)||a===0&&Xs(n,t,i)||o===0&&Xs(n,e,i))}function Xs(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Ys(t){return t>0?1:t<0?-1:0}function DS(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Jf(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function ss(t,e){return yt(t.prev,t,t.next)<0?yt(t,e,t.next)>=0&&yt(t,t.prev,e)>=0:yt(t,e,t.prev)<0||yt(t,t.next,e)<0}function NS(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Qf(t,e){const n=Gl(t.i,t.x,t.y),i=Gl(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function uh(t,e,n,i){const r=Gl(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function as(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Gl(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function OS(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}class US{static triangulate(e,n,i=2){return yS(e,n,i)}}class Kr{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Kr.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];hh(e),dh(i,e);let a=e.length;n.forEach(hh);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,dh(i,n[l]);const o=US.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function hh(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function dh(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class _r extends $n{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=n/l,d=[],m=[],x=[],p=[];for(let g=0;g<u;g++){const y=g*h-a;for(let b=0;b<c;b++){const v=b*f-s;m.push(v,-y,0),x.push(0,0,1),p.push(b/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){const b=y+c*g,v=y+c*(g+1),E=y+1+c*(g+1),S=y+1+c*g;d.push(b,v,S),d.push(v,E,S)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.width,e.height,e.widthSegments,e.heightSegments)}}class vc extends $n{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let f=e;const h=(n-e)/r,d=new z,m=new Re;for(let x=0;x<=r;x++){for(let p=0;p<=i;p++){const g=s+p/i*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/n+1)/2,m.y=(d.y/n+1)/2,u.push(m.x,m.y)}f+=h}for(let x=0;x<r;x++){const p=x*(i+1);for(let g=0;g<i;g++){const y=g+p,b=y,v=y+i+1,E=y+i+2,S=y+1;o.push(b,v,S),o.push(v,E,S)}}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Sc extends $n{constructor(e=new $f([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};const i=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(s,3)),this.setAttribute("uv",new Xt(a,2));function c(u){const f=r.length/3,h=u.extractPoints(n);let d=h.shape;const m=h.holes;Kr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){const y=m[p];Kr.isClockWise(y)===!0&&(m[p]=y.reverse())}const x=Kr.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){const y=m[p];d=d.concat(y)}for(let p=0,g=d.length;p<g;p++){const y=d[p];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){const y=x[p],b=y[0]+f,v=y[1]+f,E=y[2]+f;i.push(b,v,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes;return FS(n,e)}static fromJSON(e,n){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=n[e.shapes[r]];i.push(a)}return new Sc(i,e.curveSegments)}}function FS(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const r=t[n];e.shapes.push(r.uuid)}else e.shapes.push(t.uuid);return e}function xr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(fh(r))r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(fh(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Vt(t){const e={};for(let n=0;n<t.length;n++){const i=xr(t[n]);for(const r in i)e[r]=i[r]}return e}function fh(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function BS(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function jf(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const kS={clone:xr,merge:Vt};var zS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,GS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends za{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zS,this.fragmentShader=GS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=BS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new st().setHex(r.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(r.value);break;case"m3":this.uniforms[i].value=new He().fromArray(r.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class HS extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class VS extends za{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class WS extends za{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const qs=new z,$s=new ci,vn=new z;class ep extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qs,$s,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,$s,vn.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(qs,$s,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,$s,vn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const ii=new z,ph=new Re,mh=new Re;class dn extends ep{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Bl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bl*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,n){return this.getViewBounds(e,ph,mh),n.subVectors(mh,ph)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ca*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class XS extends ep{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Ji=-90,Qi=1;class Mc extends Cn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new dn(Ji,Qi,e,n);r.layers=this.layers,this.add(r);const s=new dn(Ji,Qi,e,n);s.layers=this.layers,this.add(s);const a=new dn(Ji,Qi,e,n);a.layers=this.layers,this.add(a);const o=new dn(Ji,Qi,e,n);o.layers=this.layers,this.add(o);const l=new dn(Ji,Qi,e,n);l.layers=this.layers,this.add(l);const c=new dn(Ji,Qi,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===mn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class YS extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class gh{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ze(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class qS extends di{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function _h(t,e,n,i){const r=$S(i);switch(n){case Rf:return t*e;case Lf:return t*e/r.components*r.byteLength;case hc:return t*e/r.components*r.byteLength;case Ci:return t*e*2/r.components*r.byteLength;case dc:return t*e*2/r.components*r.byteLength;case Pf:return t*e*3/r.components*r.byteLength;case An:return t*e*4/r.components*r.byteLength;case fc:return t*e*4/r.components*r.byteLength;case sa:case aa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case oa:case la:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case cl:case hl:return Math.max(t,16)*Math.max(e,8)/4;case ll:case ul:return Math.max(t,8)*Math.max(e,8)/2;case dl:case fl:case ml:case gl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case pl:case Ea:case _l:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Il:case Dl:case Nl:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Ol:case Ul:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ba:case Fl:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function $S(t){switch(t){case rn:case bf:return{byteLength:1,components:1};case is:case Tf:case Ln:return{byteLength:2,components:1};case cc:case uc:return{byteLength:2,components:4};case Pn:case lc:case pn:return{byteLength:4,components:1};case Af:case wf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tp(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function ZS(t){const e=new WeakMap;function n(l,c){const u=l.array,f=l.usage,h=u.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=t.HALF_FLOAT;else if(u instanceof Uint16Array)m=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=t.SHORT;else if(u instanceof Uint32Array)m=t.UNSIGNED_INT;else if(u instanceof Int32Array)m=t.INT;else if(u instanceof Int8Array)m=t.BYTE;else if(u instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){const f=c.array,h=c.updateRanges;if(t.bindBuffer(u,l),h.length===0)t.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let m=1;m<h.length;m++){const x=h[d],p=h[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,h[d]=p)}h.length=d+1;for(let m=0,x=h.length;m<x;m++){const p=h[m];t.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var KS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,QS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,iM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,sM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,uM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,dM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_M=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,yM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,SM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,MM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,EM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TM="gl_FragColor = linearToOutputTexel( gl_FragColor );",AM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,RM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,PM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,LM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,IM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,DM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,FM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,BM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,GM=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,HM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,WM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,XM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,YM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,$M=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ZM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,KM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,QM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,dE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_E=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,yE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ME=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,EE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,TE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,IE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,DE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,NE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,OE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,FE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,GE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,VE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,WE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,XE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,YE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$E=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ZE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,KE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,nb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ib=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ab=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ob=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ub=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,db=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,pb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_b=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,vb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ab=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:KS,alphahash_pars_fragment:JS,alphamap_fragment:QS,alphamap_pars_fragment:jS,alphatest_fragment:eM,alphatest_pars_fragment:tM,aomap_fragment:nM,aomap_pars_fragment:iM,batching_pars_vertex:rM,batching_vertex:sM,begin_vertex:aM,beginnormal_vertex:oM,bsdfs:lM,iridescence_fragment:cM,bumpmap_pars_fragment:uM,clipping_planes_fragment:hM,clipping_planes_pars_fragment:dM,clipping_planes_pars_vertex:fM,clipping_planes_vertex:pM,color_fragment:mM,color_pars_fragment:gM,color_pars_vertex:_M,color_vertex:xM,common:yM,defaultnormal_vertex:vM,displacementmap_pars_vertex:SM,displacementmap_vertex:MM,emissivemap_fragment:EM,emissivemap_pars_fragment:bM,colorspace_fragment:TM,colorspace_pars_fragment:AM,envmap_fragment:wM,envmap_common_pars_fragment:RM,envmap_pars_fragment:PM,envmap_pars_vertex:LM,envmap_physical_pars_fragment:GM,envmap_vertex:CM,fog_vertex:IM,fog_pars_vertex:DM,fog_fragment:NM,fog_pars_fragment:OM,gradientmap_pars_fragment:UM,lightmap_pars_fragment:FM,lights_lambert_fragment:BM,lights_lambert_pars_fragment:kM,lights_pars_begin:zM,lights_toon_fragment:HM,lights_toon_pars_fragment:VM,lights_phong_fragment:WM,lights_phong_pars_fragment:XM,lights_physical_fragment:YM,lights_physical_pars_fragment:qM,lights_fragment_begin:$M,lights_fragment_maps:ZM,lights_fragment_end:KM,lightprobes_pars_fragment:JM,logdepthbuf_fragment:QM,logdepthbuf_pars_fragment:jM,logdepthbuf_pars_vertex:eE,logdepthbuf_vertex:tE,map_fragment:nE,map_pars_fragment:iE,map_particle_fragment:rE,map_particle_pars_fragment:sE,metalnessmap_fragment:aE,metalnessmap_pars_fragment:oE,morphinstance_vertex:lE,morphcolor_vertex:cE,morphnormal_vertex:uE,morphtarget_pars_vertex:hE,morphtarget_vertex:dE,normal_fragment_begin:fE,normal_fragment_maps:pE,normal_pars_fragment:mE,normal_pars_vertex:gE,normal_vertex:_E,normalmap_pars_fragment:xE,clearcoat_normal_fragment_begin:yE,clearcoat_normal_fragment_maps:vE,clearcoat_pars_fragment:SE,iridescence_pars_fragment:ME,opaque_fragment:EE,packing:bE,premultiplied_alpha_fragment:TE,project_vertex:AE,dithering_fragment:wE,dithering_pars_fragment:RE,roughnessmap_fragment:PE,roughnessmap_pars_fragment:LE,shadowmap_pars_fragment:CE,shadowmap_pars_vertex:IE,shadowmap_vertex:DE,shadowmask_pars_fragment:NE,skinbase_vertex:OE,skinning_pars_vertex:UE,skinning_vertex:FE,skinnormal_vertex:BE,specularmap_fragment:kE,specularmap_pars_fragment:zE,tonemapping_fragment:GE,tonemapping_pars_fragment:HE,transmission_fragment:VE,transmission_pars_fragment:WE,uv_pars_fragment:XE,uv_pars_vertex:YE,uv_vertex:qE,worldpos_vertex:$E,background_vert:ZE,background_frag:KE,backgroundCube_vert:JE,backgroundCube_frag:QE,cube_vert:jE,cube_frag:eb,depth_vert:tb,depth_frag:nb,distance_vert:ib,distance_frag:rb,equirect_vert:sb,equirect_frag:ab,linedashed_vert:ob,linedashed_frag:lb,meshbasic_vert:cb,meshbasic_frag:ub,meshlambert_vert:hb,meshlambert_frag:db,meshmatcap_vert:fb,meshmatcap_frag:pb,meshnormal_vert:mb,meshnormal_frag:gb,meshphong_vert:_b,meshphong_frag:xb,meshphysical_vert:yb,meshphysical_frag:vb,meshtoon_vert:Sb,meshtoon_frag:Mb,points_vert:Eb,points_frag:bb,shadow_vert:Tb,shadow_frag:Ab,sprite_vert:wb,sprite_frag:Rb};class Ec extends wn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Gf(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ds(5,5,5),s=new ui({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:cr});s.uniforms.tEquirect.value=n;const a=new gn(r,s),o=n.minFilter;return n.minFilter===Li&&(n.minFilter=$t),new Mc(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}class np{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Mc(1,10,null),this._boxMesh=new gn(new ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===li||e.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=yh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function La(t,e,n){return new Ec(t,{minFilter:Li,generateMipmaps:e,type:Ln,colorSpace:Ta,depthBuffer:n})}function Er(t,e,n){return new ui({name:t,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:n,side:Zt,blending:cr,depthTest:!1,depthWrite:!1})}function xh(t){return Er(t+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yh(t){return Er(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Pb=256,vh=256,Lb=512;class Cb{constructor(e){this._cubeMapGenerator=new np(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(kl(6/s),16),Pb),o=Math.min(2*a,vh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=La(a,!1,!1),i.texture.minFilter=$t);const f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ib());const h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,r=e.mapping===li||e.mapping===Pi?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(kl(r),vh),Lb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=La(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Ib(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Te={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},En={basic:{uniforms:Vt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Vt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Vt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Vt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Vt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Vt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Vt([Te.points,Te.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Vt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Vt([Te.common,Te.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Vt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Vt([Te.sprite,Te.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Vt([Te.common,Te.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Vt([Te.lights,Te.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};En.physical={uniforms:Vt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Zs={r:0,b:0,g:0},Db=new vt,ip=new He;ip.set(-1,0,0,0,1,0,0,0,1);function Nb(t,e,n,i,r,s){const a=new st(0);let o=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,m=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){const _=S.mapping;(_===li||_===Pi||_===ia||_===ra)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=e.get(S)}return S}function p(E){const S=E.background;let _=d.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(E,_));const T=E.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==T){const R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Cb(t)),_.renderTarget=m.fromTexture(S,T,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function g(E){let S=!1;const _=x(E);_===null?b(a,o):_&&_.isColor&&(b(_,1),S=!0);const T=t.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(E,S){const _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new gn(new ds(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:xr(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Db.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ip),c.material.toneMapped=tt.getTransfer(_.colorSpace)!==ht,(u!==_||f!==_.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=t.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new gn(new _r(2,2),new ui({name:"BackgroundMaterial",uniforms:xr(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=tt.getTransfer(_.colorSpace)!==ht,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=t.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,S){E.getRGB(Zs,jf(t)),n.buffers.color.setClear(Zs.r,Zs.g,Zs.b,S,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:g,addToRenderList:y,dispose:v}}function Ob(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(C,N,L,I,O){let H=!1;const B=f(C,I,L,N);s!==B&&(s=B,c(s.object)),H=d(C,I,L,O),H&&m(C,I,L,O),O!==null&&e.update(O,t.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(C,N,L,I),O!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function u(C){return t.deleteVertexArray(C)}function f(C,N,L,I){const O=I.wireframe===!0;let H=i[N.id];H===void 0&&(H={},i[N.id]=H);const B=C.isInstancedMesh===!0?C.id:0;let q=H[B];q===void 0&&(q={},H[B]=q);let W=q[L.id];W===void 0&&(W={},q[L.id]=W);let $=W[O];return $===void 0&&($=h(l()),W[O]=$),$}function h(C){const N=[],L=[],I=[];for(let O=0;O<n;O++)N[O]=0,L[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:I,object:C,attributes:{},index:null}}function d(C,N,L,I){const O=s.attributes,H=N.attributes;let B=0;const q=L.getAttributes();for(const W in q)if(q[W].location>=0){const ie=O[W];let te=H[W];if(te===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(te=C.instanceColor)),ie===void 0||ie.attribute!==te||te&&ie.data!==te.data)return!0;B++}return s.attributesNum!==B||s.index!==I}function m(C,N,L,I){const O={},H=N.attributes;let B=0;const q=L.getAttributes();for(const W in q)if(q[W].location>=0){let ie=H[W];ie===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor));const te={};te.attribute=ie,ie&&ie.data&&(te.data=ie.data),O[W]=te,B++}s.attributes=O,s.attributesNum=B,s.index=I}function x(){const C=s.newAttributes;for(let N=0,L=C.length;N<L;N++)C[N]=0}function p(C){g(C,0)}function g(C,N){const L=s.newAttributes,I=s.enabledAttributes,O=s.attributeDivisors;L[C]=1,I[C]===0&&(t.enableVertexAttribArray(C),I[C]=1),O[C]!==N&&(t.vertexAttribDivisor(C,N),O[C]=N)}function y(){const C=s.newAttributes,N=s.enabledAttributes;for(let L=0,I=N.length;L<I;L++)N[L]!==C[L]&&(t.disableVertexAttribArray(L),N[L]=0)}function b(C,N,L,I,O,H,B){B===!0?t.vertexAttribIPointer(C,N,L,O,H):t.vertexAttribPointer(C,N,L,I,O,H)}function v(C,N,L,I){x();const O=I.attributes,H=L.getAttributes(),B=N.defaultAttributeValues;for(const q in H){const W=H[q];if(W.location>=0){let $=O[q];if($===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){const ie=$.normalized,te=$.itemSize,we=e.get($);if(we===void 0)continue;const Y=we.buffer,re=we.type,le=we.bytesPerElement,pe=re===t.INT||re===t.UNSIGNED_INT||$.gpuType===lc;if($.isInterleavedBufferAttribute){const se=$.data,ce=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Le=$.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Ce=0;Ce<W.locationSize;Ce++)g(W.location+Ce,se.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ce=0;Ce<W.locationSize;Ce++)p(W.location+Ce);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let Ce=0;Ce<W.locationSize;Ce++)b(W.location+Ce,te/W.locationSize,re,ie,ce*le,(Le+te/W.locationSize*Ce)*le,pe)}else{if($.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)g(W.location+se,$.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let se=0;se<W.locationSize;se++)p(W.location+se);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let se=0;se<W.locationSize;se++)b(W.location+se,te/W.locationSize,re,ie,te*le,te/W.locationSize*se*le,pe)}}else if(B!==void 0){const ie=B[q];if(ie!==void 0)switch(ie.length){case 2:t.vertexAttrib2fv(W.location,ie);break;case 3:t.vertexAttrib3fv(W.location,ie);break;case 4:t.vertexAttrib4fv(W.location,ie);break;default:t.vertexAttrib1fv(W.location,ie)}}}}y()}function E(){R();for(const C in i){const N=i[C];for(const L in N){const I=N[L];for(const O in I){const H=I[O];for(const B in H)u(H[B].object),delete H[B];delete I[O]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;const N=i[C.id];for(const L in N){const I=N[L];for(const O in I){const H=I[O];for(const B in H)u(H[B].object),delete H[B];delete I[O]}}delete i[C.id]}function _(C){for(const N in i){const L=i[N];for(const I in L){const O=L[I];if(O[C.id]===void 0)continue;const H=O[C.id];for(const B in H)u(H[B].object),delete H[B];delete O[C.id]}}}function T(C){for(const N in i){const L=i[N],I=C.isInstancedMesh===!0?C.id:0,O=L[I];if(O!==void 0){for(const H in O){const B=O[H];for(const q in B)u(B[q].object),delete B[q];delete O[H]}delete L[I],Object.keys(L).length===0&&delete i[N]}}}function R(){P(),a=!0,s!==r&&(s=r,c(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Ub(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Fb(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==An&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const T=_===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==rn&&_!==pn&&!T&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),S=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:E,samples:S}}function Bb(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new zn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){n=u(f,h,0)},this.setState=function(f,h,d){const m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=t.get(f);if(!r||m===null||m.length===0||s&&!p)s?u(null):c();else{const y=s?0:i,b=y*4;let v=g.clippingState||null;l.value=v,v=u(m,h,b,d);for(let E=0;E!==b;++E)v[E]=n[E];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,m){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=d+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,v=d;b!==x;++b,v+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}const Sh=256,kb=3,zb=20,rp=256,sp=16,Gb=3,Hb=new z,Vb=new st;class Ca{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new np(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=Hb}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Vb));const p=new Mc(i,r,u);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=x,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Sh,kl(e))}_fromTexture(e,n){e.mapping===li||e.mapping===Pi?this._setSize(e.image.length===0?Sh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=La(e,!1,!1),i=Math.log2(e)-kb;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=La(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wb(),this._integrationMaterial=Xb());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/sp);for(let a=0;a<=i;a++){const o=Ca.lodToRoughness(a,i);if(a>i-Gb)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(rp*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=Yb());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function Wb(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xb(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Yb(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function qb(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===ia||d===ra)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const x=new Ec(m.height);return x.fromEquirectangularTexture(t,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,m=d===ia||d===ra,x=d===li||d===Pi;if(m||x){let p=n.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Ca(t)),p=m?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture;if(p!==void 0)return p.texture;{const y=h.image;return m&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Ca(t)),p=m?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,d){return d===ia?h.mapping=li:d===ra&&(h.mapping=Pi),h}function l(h){let d=0;const m=6;for(let x=0;x<m;x++)h[x]!==void 0&&d++;return d===m}function c(h){const d=h.target;d.removeEventListener("dispose",c);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){const d=h.target;d.removeEventListener("dispose",u);const m=n.get(d);m!==void 0&&(n.delete(d),m.dispose())}function f(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function $b(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Vn("WebGLRenderer: "+i+" extension not supported."),r}}}function Zb(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function u(m){const x=m.attributes;for(const p in x)e.update(x[p],t.ARRAY_BUFFER)}function f(m){const x=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const y=x!==null?x.count:p.count-1,b=p.count>=65535?kf:Bf,v=new b(Math.ceil(y/3)*6,1),E=v.array;if(x!==null){const _=x.array;g=x.version;for(let T=0,R=0;T<y;T+=3){const P=_[T+0],C=_[T+1],N=_[T+2];E[R++]=P,E[R++]=C,E[R++]=C,E[R++]=N,E[R++]=N,E[R++]=P}}else{g=p.version;for(let _=0,T=0;_<y;_+=3){const R=_+0,P=_+1,C=_+2;E[T++]=R,E[T++]=P,E[T++]=P,E[T++]=C,E[T++]=C,E[T++]=R}}v.version=g;const S=s.get(m);S&&e.remove(S),s.set(m,v)}function h(m){const x=s.get(m);if(x){const p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return s.get(m)}function d(){for(const m in r){const x=r[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Kb(t,e,n){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){t.drawElements(i,h,s,f*a),n.update(h,i,1)}function c(f,h,d){d!==0&&(t.drawElementsInstanced(i,h,s,f*a,d),n.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let x=0;for(let p=0;p<d;p++)x+=h[p];n.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Jb(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Qb(t,e,n){const i=new WeakMap,r=new Et;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const S=new Float32Array(v*E*4*f),_=new Of(S,v,E,f);_.type=pn,_.needsUpdate=!0;const T=b*4;for(let P=0;P<f;P++){const C=p[P],N=g[P],L=y[P],I=v*E*4*P;for(let O=0;O<C.count;O++){const H=O*T;d===!0&&(r.fromBufferAttribute(C,O),S[I+H+0]=r.x,S[I+H+1]=r.y,S[I+H+2]=r.z,S[I+H+3]=0),m===!0&&(r.fromBufferAttribute(N,O),S[I+H+4]=r.x,S[I+H+5]=r.y,S[I+H+6]=r.z,S[I+H+7]=0),x===!0&&(r.fromBufferAttribute(L,O),S[I+H+8]=r.x,S[I+H+9]=r.y,S[I+H+10]=r.z,S[I+H+11]=L.itemSize===4?r.w:1)}}h={count:f,texture:_,size:new Re(v,E)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function jb(t,e,n,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}const eT={[gf]:"LINEAR_TONE_MAPPING",[_f]:"REINHARD_TONE_MAPPING",[xf]:"CINEON_TONE_MAPPING",[yf]:"ACES_FILMIC_TONE_MAPPING",[Sf]:"AGX_TONE_MAPPING",[Mf]:"NEUTRAL_TONE_MAPPING",[vf]:"CUSTOM_TONE_MAPPING"};function tT(t,e,n,i,r,s){const a=new wn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new $n;u.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xt([0,2,0,0,2,0],2));const f=new HS({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new gn(u,f),d=new XS(-1,1,1,-1,0,1);let m=null,x=null,p=!1,g,y=null,b=[],v=!1,E=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let T=0;T<b.length;T++){const R=b[T];R.setSize&&R.setSize(S,_)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;const _=a.width,T=a.height;b.length>0&&o===null&&(o=new wn(_,T,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new wn(_,T,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));const R=r===!0&&b.some(P=>P.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new mr(_,T),s===!0&&(c.format=Gn,c.type=pr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let P=0;P<b.length;P++){const C=b[P];C.setSize&&C.setSize(_,T),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,_){if(p||S.toneMapping===Wn&&b.length===0)return!1;if(y=_,_!==null){const T=_.width,R=_.height;(a.width!==T||a.height!==R)&&this.setSize(T,R)}return v===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Wn,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=g,p=!0;const _=performance.now(),T=(_-E)/1e3;E=_;let R=a,P=o;for(let C=0;C<b.length;C++){const N=b[C];N.enabled!==!1&&(N.render(S,P,R,T),N.needsSwap!==!1&&(R=P,P=P===o?l:o))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,f.defines={},tt.getTransfer(m)===ht&&(f.defines.SRGB_TRANSFER="");const C=eT[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(y),S.render(h,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const ap=new Gt,op=new mr(1,1),lp=new Hf(1),cp=new Of,up=new Gv,hp=new Gf,Mh=[],Eh=[],bh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function br(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Mh[r];if(s===void 0&&(s=new Float32Array(r),Mh[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Ct(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function It(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ga(t,e){let n=Eh[e];n===void 0&&(n=new Int32Array(e),Eh[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function nT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function iT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ct(n,e))return;t.uniform2fv(this.addr,e),It(n,e)}}function rT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ct(n,e))return;t.uniform3fv(this.addr,e),It(n,e)}}function sT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ct(n,e))return;t.uniform4fv(this.addr,e),It(n,e)}}function aT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ct(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),It(n,e)}else{if(Ct(n,i))return;Ah.set(i),t.uniformMatrix2fv(this.addr,!1,Ah),It(n,i)}}function oT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ct(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),It(n,e)}else{if(Ct(n,i))return;Th.set(i),t.uniformMatrix3fv(this.addr,!1,Th),It(n,i)}}function lT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ct(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),It(n,e)}else{if(Ct(n,i))return;bh.set(i),t.uniformMatrix4fv(this.addr,!1,bh),It(n,i)}}function cT(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function uT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ct(n,e))return;t.uniform2iv(this.addr,e),It(n,e)}}function hT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ct(n,e))return;t.uniform3iv(this.addr,e),It(n,e)}}function dT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ct(n,e))return;t.uniform4iv(this.addr,e),It(n,e)}}function fT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function pT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ct(n,e))return;t.uniform2uiv(this.addr,e),It(n,e)}}function mT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ct(n,e))return;t.uniform3uiv(this.addr,e),It(n,e)}}function gT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ct(n,e))return;t.uniform4uiv(this.addr,e),It(n,e)}}function Ha(t){return t.version===0&&(t.compareFunction=Df,t.needsUpdate=!0),t}function _T(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Ha(op):s=ap,n.setTexture2D(e||s,r)}function xT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||up,r)}function yT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Ha(lp):s=hp,n.setTextureCube(e||s,r)}function vT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||cp,r)}function ST(t){switch(t){case 5126:return nT;case 35664:return iT;case 35665:return rT;case 35666:return sT;case 35674:return aT;case 35675:return oT;case 35676:return lT;case 5124:case 35670:return cT;case 35667:case 35671:return uT;case 35668:case 35672:return hT;case 35669:case 35673:return dT;case 5125:return fT;case 36294:return pT;case 36295:return mT;case 36296:return gT;case 35678:case 36198:case 36298:case 36306:case 35682:return _T;case 35679:case 36299:case 36307:return xT;case 35680:case 36300:case 36308:case 36293:return yT;case 36289:case 36303:case 36311:case 36292:return vT}}function MT(t,e){t.uniform1fv(this.addr,e)}function ET(t,e){const n=br(e,this.size,2);t.uniform2fv(this.addr,n)}function bT(t,e){const n=br(e,this.size,3);t.uniform3fv(this.addr,n)}function TT(t,e){const n=br(e,this.size,4);t.uniform4fv(this.addr,n)}function AT(t,e){const n=br(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function wT(t,e){const n=br(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function RT(t,e){const n=br(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function PT(t,e){t.uniform1iv(this.addr,e)}function LT(t,e){t.uniform2iv(this.addr,e)}function CT(t,e){t.uniform3iv(this.addr,e)}function IT(t,e){t.uniform4iv(this.addr,e)}function DT(t,e){t.uniform1uiv(this.addr,e)}function NT(t,e){t.uniform2uiv(this.addr,e)}function OT(t,e){t.uniform3uiv(this.addr,e)}function UT(t,e){t.uniform4uiv(this.addr,e)}function FT(t,e,n){const i=this.cache,r=e.length,s=Ga(n,r);Ct(i,s)||(t.uniform1iv(this.addr,s),It(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Ha(op):a=ap;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function BT(t,e,n){const i=this.cache,r=e.length,s=Ga(n,r);Ct(i,s)||(t.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||up,s[a])}function kT(t,e,n){const i=this.cache,r=e.length,s=Ga(n,r);Ct(i,s)||(t.uniform1iv(this.addr,s),It(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Ha(lp):a=hp;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function zT(t,e,n){const i=this.cache,r=e.length,s=Ga(n,r);Ct(i,s)||(t.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||cp,s[a])}function GT(t){switch(t){case 5126:return MT;case 35664:return ET;case 35665:return bT;case 35666:return TT;case 35674:return AT;case 35675:return wT;case 35676:return RT;case 5124:case 35670:return PT;case 35667:case 35671:return LT;case 35668:case 35672:return CT;case 35669:case 35673:return IT;case 5125:return DT;case 36294:return NT;case 36295:return OT;case 36296:return UT;case 35678:case 36198:case 36298:case 36306:case 35682:return FT;case 35679:case 36299:case 36307:return BT;case 35680:case 36300:case 36308:case 36293:return kT;case 36289:case 36303:case 36311:case 36292:return zT}}class HT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=ST(n.type)}}class VT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=GT(n.type)}}class WT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Ho=/(\w+)(\])?(\[|\.)?/g;function wh(t,e){t.seq.push(e),t.map[e.id]=e}function XT(t,e,n){const i=t.name,r=i.length;for(Ho.lastIndex=0;;){const s=Ho.exec(i),a=Ho.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){wh(n,c===void 0?new HT(o,t,e):new VT(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new WT(o),wh(n,f)),n=f}}}class ha{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);XT(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Rh(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const YT=37297;let qT=0;function $T(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Ph=new He;function ZT(t){tt._getMatrix(Ph,tt.workingColorSpace,t);const e=`mat3( ${Ph.elements.map(n=>n.toFixed(4))} )`;switch(tt.getTransfer(t)){case Aa:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Lh(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+$T(t.getShaderSource(e),o)}else return s}function KT(t,e){const n=ZT(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const JT={[gf]:"Linear",[_f]:"Reinhard",[xf]:"Cineon",[yf]:"ACESFilmic",[Sf]:"AgX",[Mf]:"Neutral",[vf]:"Custom"};function QT(t,e){const n=JT[e];return n===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ks=new z;function jT(){tt.getLuminanceCoefficients(Ks);const t=Ks.x.toFixed(4),e=Ks.y.toFixed(4),n=Ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function tA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function nA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Hr(t){return t!==""}function Ch(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ih(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const iA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(t){return t.replace(iA,rA)}function rA(t,e){const n=$e[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hl(n)}const sA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dh(t){return t.replace(sA,aA)}function aA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Nh(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const oA={[na]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function lA(t){return oA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const cA={[Pi]:"ENVMAP_MODE_REFRACTION"};function uA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":cA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const hA={[mf]:"ENVMAP_BLENDING_MULTIPLY",[gv]:"ENVMAP_BLENDING_MIX",[_v]:"ENVMAP_BLENDING_ADD"};function dA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":hA[t.combine]||"ENVMAP_BLENDING_NONE"}function fA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=lA(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=uA(n),f=dA(n),h=eA(n),d=tA(s),m=r.createProgram();let x,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Hr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Hr).join(`
`),p.length>0&&(p+=`
`)):(x=[Nh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),p=[Nh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Wn?"#define TONE_MAPPING":"",n.toneMapping!==Wn?$e.tonemapping_pars_fragment:"",n.toneMapping!==Wn?QT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,KT("linearToOutputTexel",n.outputColorSpace),jT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Hr).join(`
`)),a=Hl(a),a=Ch(a,n),a=Ih(a,n),o=Hl(o),o=Ch(o,n),o=Ih(o,n),a=Dh(a),o=Dh(o),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",n.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=g+x+a,b=g+p+o,v=Rh(r,r.VERTEX_SHADER,y),E=Rh(r,r.FRAGMENT_SHADER,b);r.attachShader(m,v),r.attachShader(m,E),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function S(P){if(t.debug.checkShaderErrors){const C=r.getProgramInfoLog(m)||"",N=r.getShaderInfoLog(v)||"",L=r.getShaderInfoLog(E)||"",I=C.trim(),O=N.trim(),H=L.trim();let B=!0,q=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,v,E);else{const W=Lh(r,v,"vertex"),$=Lh(r,E,"fragment");ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+W+`
`+$)}else I!==""?We("WebGLProgram: Program Info Log:",I):(O===""||H==="")&&(q=!1);q&&(P.diagnostics={runnable:B,programLog:I,vertexShader:{log:O,prefix:x},fragmentShader:{log:H,prefix:p}})}r.deleteShader(v),r.deleteShader(E),_=new ha(r,m),T=nA(r,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,YT)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=qT++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=E,this}let pA=0;class mA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new gA(e),n.set(e,i)),i}}class gA{constructor(e){this.id=pA++,this.code=e,this.usedTimes=0}}function _A(t){return t===Ci||t===Ea||t===ba}function xA(t,e,n,i,r,s){const a=new Uf,o=new mA,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,T,R,P,C,N){const L=P.fog,I=C.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||O,H),q=h[_.type];let W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&We("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ie=$!==void 0?$.length:0;let te=0;I.morphAttributes.position!==void 0&&(te=1),I.morphAttributes.normal!==void 0&&(te=2),I.morphAttributes.color!==void 0&&(te=3);let we,Y,re,le;if(q){const Ee=En[q];we=Ee.vertexShader,Y=Ee.fragmentShader}else{we=_.vertexShader,Y=_.fragmentShader;const Ee=o.getVertexShaderStage(_),qe=o.getFragmentShaderStage(_);o.update(_,Ee,qe),re=Ee.id,le=qe.id}const pe=t.getRenderTarget(),se=t.state.buffers.depth.getReversed(),ce=C.isInstancedMesh===!0,Le=C.isBatchedMesh===!0,Ce=!!_.map,_e=!!_.matcap,Se=!!B,be=Se&&B.isPMREMTexture===!0,ke=!!_.aoMap,Ve=!!_.lightMap,Ke=!!_.bumpMap&&_.wireframe===!1,Oe=!!_.normalMap,rt=!!_.displacementMap,nt=!!_.emissiveMap,ct=!!_.metalnessMap,_t=!!_.roughnessMap,ft=_.anisotropy>0,F=_.clearcoat>0,ut=_.diffuseRoughness>0,Qe=_.dispersion>0,je=_.retroreflectivity>0,he=_.iridescence>0,ge=_.sheen>0,G=_.transmission>0,J=ft&&!!_.anisotropyMap,A=F&&!!_.clearcoatMap,M=F&&!!_.clearcoatNormalMap,k=F&&!!_.clearcoatRoughnessMap,ne=ut&&!!_.diffuseRoughnessMap,Z=he&&!!_.iridescenceMap,ue=he&&!!_.iridescenceThicknessMap,de=ge&&!!_.sheenColorMap,j=ge&&!!_.sheenRoughnessMap,ee=!!_.specularMap,me=!!_.specularColorMap,Ie=!!_.specularIntensityMap,D=G&&!!_.transmissionMap,Q=G&&!!_.thicknessMap,ae=!!_.gradientMap,fe=!!_.alphaMap,ve=_.alphaTest>0,Me=!!_.alphaHash,ze=!!_.extensions;let oe=Wn;_.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(oe=t.toneMapping);const Ye=be?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Fe={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:we,fragmentShader:Y,defines:_.defines,customVertexShaderID:re,customFragmentShaderID:le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Le,batchingColor:Le&&C._colorsTexture!==null,instancing:ce,instancingColor:ce&&C.instanceColor!==null,instancingMorph:ce&&C.morphTexture!==null,outputColorSpace:pe===null?t.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ce,matcap:_e,envMap:Se,envMapMode:Se&&B.mapping,envMapPMREM:be,envMapMaxLod:be?Ye.length-1:null,envMapSize:be?Ye[0].width:null,aoMap:ke,lightMap:Ve,bumpMap:Ke,normalMap:Oe,displacementMap:rt,emissiveMap:nt,normalMapObjectSpace:Oe&&_.normalMapType===vv,normalMapTangentSpace:Oe&&_.normalMapType===Fu,packedNormalMap:Oe&&_.normalMapType===Fu&&_A(_.normalMap.format),metalnessMap:ct,roughnessMap:_t,anisotropy:ft,anisotropyMap:J,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:ut,diffuseRoughnessMap:ne,dispersion:Qe,retroreflection:je,iridescence:he,iridescenceMap:Z,iridescenceThicknessMap:ue,sheen:ge,sheenColorMap:de,sheenRoughnessMap:j,specularMap:ee,specularColorMap:me,specularIntensityMap:Ie,transmission:G,transmissionMap:D,thicknessMap:Q,gradientMap:ae,opaque:_.transparent===!1&&_.blending===qr&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:ve,alphaHash:Me,combine:_.combine,mapUv:Ce&&d(_.map.channel),aoMapUv:ke&&d(_.aoMap.channel),lightMapUv:Ve&&d(_.lightMap.channel),bumpMapUv:Ke&&d(_.bumpMap.channel),normalMapUv:Oe&&d(_.normalMap.channel),displacementMapUv:rt&&d(_.displacementMap.channel),emissiveMapUv:nt&&d(_.emissiveMap.channel),metalnessMapUv:ct&&d(_.metalnessMap.channel),roughnessMapUv:_t&&d(_.roughnessMap.channel),anisotropyMapUv:J&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:de&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(_.sheenRoughnessMap.channel),specularMapUv:ee&&d(_.specularMap.channel),specularColorMapUv:me&&d(_.specularColorMap.channel),specularIntensityMapUv:Ie&&d(_.specularIntensityMap.channel),transmissionMapUv:D&&d(_.transmissionMap.channel),thicknessMapUv:Q&&d(_.thicknessMap.channel),alphaMapUv:fe&&d(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Oe||ft),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Ce||fe),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Oe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:te,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ce&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===ht,decodeVideoTextureEmissive:nt&&_.emissiveMap.isVideoTexture===!0&&tt.getTransfer(_.emissiveMap.colorSpace)===ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fn,flipSided:_.side===Zt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ze&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&_.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function x(_){const T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)T.push(R),T.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(p(T,_),g(T,_)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){const T=h[_.type];let R;if(T){const P=En[T];R=kS.clone(P.uniforms)}else R=_.uniforms;return R}function b(_,T){let R=u.get(T);return R!==void 0?++R.usedTimes:(R=new fA(t,T,_,r),c.push(R),u.set(T,R)),R}function v(_){if(--_.usedTimes===0){const T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:S}}function yA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function vA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Oh(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Uh(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,x,p,g){let y=t[e];return y===void 0?(y={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:g},t[e]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=m,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=p,y.group=g),e++,y}function l(h,d,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);const b=o(h,d,m,x,p,g);m.transmission>0?i.push(b):m.transparent===!0?r.push(b):n.push(b)}function c(h,d,m,x,p,g){const y=o(h,d,m,x,p,g);m.transmission>0?i.unshift(y):m.transparent===!0?r.unshift(y):n.unshift(y)}function u(h,d){n.length>1&&n.sort(h||vA),i.length>1&&i.sort(d||Oh),r.length>1&&r.sort(d||Oh)}function f(){for(let h=e,d=t.length;h<d;h++){const m=t[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function SA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new Uh,t.set(i,[a])):r>=s.length?(a=new Uh,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function MA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new st};break;case"SpotLight":n={position:new z,direction:new z,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new st,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new st,groundColor:new st};break;case"RectAreaLight":n={color:new st,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function EA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let bA=0;function TA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function AA(t){const e=new MA,n=EA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new z,s=new vt,a=new vt;function o(c){let u=0,f=0,h=0,d=0,m=0,x=0,p=0,g=0,y=0,b=0,v=0,E=0,S=0,_=0,T=0,R=0;c.sort(TA);for(let C=0,N=c.length;C<N;C++){const L=c[C],I=L.color,O=L.intensity,H=L.distance;let B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ci?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=I.r*O,f+=I.g*O,h+=I.b*O;else if(L.isSunLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,$=n.get(L);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=B;const ie=W.getViewportCount();for(let te=0;te<ie;te++)i.sunShadowMatrix[x+te]=W.getMatrix(te),i.sunShadowCascade[x+te]=W._cascadeData[te];x+=ie,m++}i.sun[d]=q,d++}else if(L.isDirectionalLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,$=n.get(L);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=q,p++}else if(L.isSpotLight){const q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(I).multiplyScalar(O),q.distance=H,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[y]=q;const W=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,W.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[y]=W.matrix,L.castShadow){const $=n.get(L);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=B,_++}y++}else if(L.isRectAreaLight){const q=e.get(L);q.color.copy(I).multiplyScalar(O),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=q,b++}else if(L.isPointLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const W=L.shadow,$=n.get(L);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=q,g++}else if(L.isHemisphereLight){const q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(O),q.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[v]=q,v++}}b>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const P=i.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==b||P.hemiLength!==v||P.numSunShadows!==m||P.numDirectionalShadows!==E||P.numPointShadows!==S||P.numSpotShadows!==_||P.numSpotMaps!==T)&&(i.sun.length=d,i.directional.length=p,i.spot.length=y,i.rectArea.length=b,i.point.length=g,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-R,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=R,P.sunLength=d,P.directionalLength=p,P.pointLength=g,P.spotLength=y,P.rectAreaLength=b,P.hemiLength=v,P.numSunShadows=m,P.numDirectionalShadows=E,P.numPointShadows=S,P.numSpotShadows=_,P.numSpotMaps=T,i.version=bA++)}function l(c,u){let f=0,h=0,d=0,m=0,x=0,p=0;const g=u.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){const v=c[y];if(v.isSunLight){const E=i.sun[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),f++}else if(v.isDirectionalLight){const E=i.directional[h];E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),h++}else if(v.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(v.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),a.identity(),s.copy(v.matrixWorld),s.premultiply(g),a.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){const E=i.hemi[p];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Fh(t){const e=new AA(t),n=[],i=[],r=[];function s(f){u.camera=f,n.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):n.push(f)}function o(f){i.push(f)}function l(){e.setup(n),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(n,f)}const u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function wA(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Fh(t),e.set(r,[o])):s>=a.length?(o=new Fh(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const RA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,LA=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],CA=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Bh=new vt,Or=new z,Vo=new z;function IA(t,e,n){let i=new Pa;const r=new Re,s=new Re,a=new Et,o=new VS,l=new WS,c={},u=n.maxTextureSize,f={[Ri]:Zt,[Zt]:Ri,[fn]:fn},h=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:RA,fragmentShader:PA}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const m=new $n;m.setAttribute("position",new Ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new gn(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let g=this.type;this.render=function(S,_,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===jy&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);const R=t.getRenderTarget(),P=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),N=t.state;N.setBlending(cr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const L=g!==this.type;L&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=S.length;I<O;I++){const H=S[I],B=H.shadow;if(B===void 0){We("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const q=B.getFrameExtents();r.multiply(q),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/q.x),r.x=s.x*q.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/q.y),r.y=s.y*q.y,B.mapSize.y=s.y));const W=t.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===zr){if(H.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new wn(r.x,r.y,{format:Ci,type:Ln,minFilter:$t,magFilter:$t,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new mr(r.x,r.y,pn),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=Yn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Mt,B.map.depthTexture.magFilter=Mt}else H.isPointLight?(B.map=new Ec(r.x),B.map.depthTexture=new Hf(r.x,Pn)):(B.map=new wn(r.x,r.y),B.map.depthTexture=new mr(r.x,r.y,Pn)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=Yn,this.type===na?(B.map.depthTexture.compareFunction=W?If:Cf,B.map.depthTexture.minFilter=$t,B.map.depthTexture.magFilter=$t):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Mt,B.map.depthTexture.magFilter=Mt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,T);const ie=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:T.layers;for(let te=0;te<$;te++){const we=B.getCamera(te);if(H.isPointLight){const Y=B.camera,re=B.matrix,le=H.distance||Y.far;le!==Y.far&&(Y.far=le,Y.updateProjectionMatrix()),Or.setFromMatrixPosition(H.matrixWorld),Y.position.copy(Or),Vo.copy(Y.position),Vo.add(LA[te]),Y.up.copy(CA[te]),Y.lookAt(Vo),Y.updateMatrixWorld(),re.makeTranslation(-Or.x,-Or.y,-Or.z),Bh.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Bh,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)t.setRenderTarget(B.map,te),t.clear();else{te===0&&(t.setRenderTarget(B.map),t.clear());const Y=B.getViewport(te);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),N.viewport(a)}i=B.getFrustum(te),v(_,T,we,H,ie,this.type)}B.isPointLightShadow!==!0&&this.type===zr&&y(B,T),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,t.setRenderTarget(R,P,C)};function y(S,_){const T=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new wn(r.x,r.y,{format:Ci,type:Ln}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(_,null,T,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(_,null,T,d,x,null)}function b(S,_,T,R){let P=null;const C=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)P=C;else if(P=T.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const N=P.uuid,L=_.uuid;let I=c[N];I===void 0&&(I={},c[N]=I);let O=I[L];O===void 0&&(O=P.clone(),I[L]=O,_.addEventListener("dispose",E)),P=O}if(P.visible=_.visible,P.wireframe=_.wireframe,R===zr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:f[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const N=t.properties.get(P);N.light=T}return P}function v(S,_,T,R,P,C){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===zr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const I=e.update(S),O=S.material;if(Array.isArray(O)){const H=I.groups;for(let B=0,q=H.length;B<q;B++){const W=H[B],$=O[W.materialIndex];if($&&$.visible){const ie=b(S,$,R,C);S.onBeforeShadow(t,S,_,T,I,ie,W),t.renderBufferDirect(T,null,I,ie,S,W),S.onAfterShadow(t,S,_,T,I,ie,W)}}}else if(O.visible){const H=b(S,O,R,C);S.onBeforeShadow(t,S,_,T,I,H,null),t.renderBufferDirect(T,null,I,H,S,null),S.onAfterShadow(t,S,_,T,I,H,null)}}const L=S.children;for(let I=0,O=L.length;I<O;I++)v(L[I],_,T,R,P,C)}function E(S){S.target.removeEventListener("dispose",E);for(const T in c){const R=c[T],P=S.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function DA(t,e){function n(){let D=!1;const Q=new Et;let ae=null;const fe=new Et(0,0,0,0);return{setMask:function(ve){ae!==ve&&!D&&(t.colorMask(ve,ve,ve,ve),ae=ve)},setLocked:function(ve){D=ve},setClear:function(ve,Me,ze,oe,Ye){Ye===!0&&(ve*=oe,Me*=oe,ze*=oe),Q.set(ve,Me,ze,oe),fe.equals(Q)===!1&&(t.clearColor(ve,Me,ze,oe),fe.copy(Q))},reset:function(){D=!1,ae=null,fe.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,ae=null,fe=null,ve=null;return{setReversed:function(Me){if(Q!==Me){const ze=e.get("EXT_clip_control");Me?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Q=Me;const oe=ve;ve=null,this.setClear(oe)}},getReversed:function(){return Q},setTest:function(Me){Me?se(t.DEPTH_TEST):ce(t.DEPTH_TEST)},setMask:function(Me){ae!==Me&&!D&&(t.depthMask(Me),ae=Me)},setFunc:function(Me){if(Q&&(Me=Cv[Me]),fe!==Me){switch(Me){case el:t.depthFunc(t.NEVER);break;case tl:t.depthFunc(t.ALWAYS);break;case nl:t.depthFunc(t.LESS);break;case ns:t.depthFunc(t.LEQUAL);break;case il:t.depthFunc(t.EQUAL);break;case rl:t.depthFunc(t.GEQUAL);break;case sl:t.depthFunc(t.GREATER);break;case al:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}fe=Me}},setLocked:function(Me){D=Me},setClear:function(Me){ve!==Me&&(ve=Me,Q&&(Me=1-Me),t.clearDepth(Me))},reset:function(){D=!1,ae=null,fe=null,ve=null,Q=!1}}}function r(){let D=!1,Q=null,ae=null,fe=null,ve=null,Me=null,ze=null,oe=null,Ye=null;return{setTest:function(Fe){D||(Fe?se(t.STENCIL_TEST):ce(t.STENCIL_TEST))},setMask:function(Fe){Q!==Fe&&!D&&(t.stencilMask(Fe),Q=Fe)},setFunc:function(Fe,Ee,qe){(ae!==Fe||fe!==Ee||ve!==qe)&&(t.stencilFunc(Fe,Ee,qe),ae=Fe,fe=Ee,ve=qe)},setOp:function(Fe,Ee,qe){(Me!==Fe||ze!==Ee||oe!==qe)&&(t.stencilOp(Fe,Ee,qe),Me=Fe,ze=Ee,oe=qe)},setLocked:function(Fe){D=Fe},setClear:function(Fe){Ye!==Fe&&(t.clearStencil(Fe),Ye=Fe)},reset:function(){D=!1,Q=null,ae=null,fe=null,ve=null,Me=null,ze=null,oe=null,Ye=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let u={},f={},h={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,b=null,v=null,E=null,S=null,_=null,T=new st(0,0,0),R=0,P=!1,C=null,N=null,L=null,I=null,O=null;const H=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const W=t.getParameter(t.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=q>=2);let $=null,ie={};const te=t.getParameter(t.SCISSOR_BOX),we=t.getParameter(t.VIEWPORT),Y=new Et().fromArray(te),re=new Et().fromArray(we);function le(D,Q,ae,fe){const ve=new Uint8Array(4),Me=t.createTexture();t.bindTexture(D,Me),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ze=0;ze<ae;ze++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(Q,0,t.RGBA,1,1,fe,0,t.RGBA,t.UNSIGNED_BYTE,ve):t.texImage2D(Q+ze,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ve);return Me}const pe={};pe[t.TEXTURE_2D]=le(t.TEXTURE_2D,t.TEXTURE_2D,1),pe[t.TEXTURE_CUBE_MAP]=le(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[t.TEXTURE_2D_ARRAY]=le(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),pe[t.TEXTURE_3D]=le(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(t.DEPTH_TEST),a.setFunc(ns),Oe(!1),rt(Iu),se(t.CULL_FACE),Ve(cr);function se(D){u[D]!==!0&&(t.enable(D),u[D]=!0)}function ce(D){u[D]!==!1&&(t.disable(D),u[D]=!1)}function Le(D,Q){return D===t.FRAMEBUFFER?h[t.DRAW_FRAMEBUFFER]===Q&&h[t.READ_FRAMEBUFFER]===Q?!1:(t.bindFramebuffer(t.FRAMEBUFFER,Q),h[t.DRAW_FRAMEBUFFER]=Q,h[t.READ_FRAMEBUFFER]=Q,!0):h[D]===Q?!1:(t.bindFramebuffer(D,Q),h[D]=Q,!0)}function Ce(D){return D===t.FRAMEBUFFER&&(D=t.DRAW_FRAMEBUFFER),h[D]||null}function _e(D,Q){let ae=m,fe=!1;if(D){ae=d.get(Q),ae===void 0&&(ae=[],d.set(Q,ae));const ve=D.textures;if(ae.length!==ve.length||ae[0]!==t.COLOR_ATTACHMENT0){for(let Me=0,ze=ve.length;Me<ze;Me++)ae[Me]=t.COLOR_ATTACHMENT0+Me;ae.length=ve.length,fe=!0}}else ae[0]!==t.BACK&&(ae[0]=t.BACK,fe=!0);fe&&t.drawBuffers(ae)}function Se(D){return x!==D?(t.useProgram(D),x=D,!0):!1}const be={[er]:t.FUNC_ADD,[ev]:t.FUNC_SUBTRACT,[tv]:t.FUNC_REVERSE_SUBTRACT};be[nv]=t.MIN,be[iv]=t.MAX;const ke={[rv]:t.ZERO,[ff]:t.ONE,[sv]:t.SRC_COLOR,[pf]:t.SRC_ALPHA,[hv]:t.SRC_ALPHA_SATURATE,[cv]:t.DST_COLOR,[ov]:t.DST_ALPHA,[av]:t.ONE_MINUS_SRC_COLOR,[oc]:t.ONE_MINUS_SRC_ALPHA,[uv]:t.ONE_MINUS_DST_COLOR,[lv]:t.ONE_MINUS_DST_ALPHA,[dv]:t.CONSTANT_COLOR,[fv]:t.ONE_MINUS_CONSTANT_COLOR,[pv]:t.CONSTANT_ALPHA,[mv]:t.ONE_MINUS_CONSTANT_ALPHA};function Ve(D,Q,ae,fe,ve,Me,ze,oe,Ye,Fe){if(D===cr){p===!0&&(ce(t.BLEND),p=!1);return}if(p===!1&&(se(t.BLEND),p=!0),D!==df){if(D!==g||Fe!==P){if((y!==er||E!==er)&&(t.blendEquation(t.FUNC_ADD),y=er,E=er),Fe)switch(D){case qr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Du:t.blendFunc(t.ONE,t.ONE);break;case Nu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ou:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ot("WebGLState: Invalid blending: ",D);break}else switch(D){case qr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Du:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Nu:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",D);break}b=null,v=null,S=null,_=null,T.set(0,0,0),R=0,g=D,P=Fe}return}ve=ve||Q,Me=Me||ae,ze=ze||fe,(Q!==y||ve!==E)&&(t.blendEquationSeparate(be[Q],be[ve]),y=Q,E=ve),(ae!==b||fe!==v||Me!==S||ze!==_)&&(t.blendFuncSeparate(ke[ae],ke[fe],ke[Me],ke[ze]),b=ae,v=fe,S=Me,_=ze),(oe.equals(T)===!1||Ye!==R)&&(t.blendColor(oe.r,oe.g,oe.b,Ye),T.copy(oe),R=Ye),g=D,P=!1}function Ke(D,Q){D.side===fn?ce(t.CULL_FACE):se(t.CULL_FACE);let ae=D.side===Zt;Q&&(ae=!ae),Oe(ae),D.blending===qr&&D.transparent===!1?Ve(cr):Ve(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const fe=D.stencilWrite;o.setTest(fe),fe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ct(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?se(t.SAMPLE_ALPHA_TO_COVERAGE):ce(t.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(D){C!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),C=D)}function rt(D){D!==Jy?(se(t.CULL_FACE),D!==N&&(D===Iu?t.cullFace(t.BACK):D===Qy?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ce(t.CULL_FACE),N=D}function nt(D){D!==L&&(B&&t.lineWidth(D),L=D)}function ct(D,Q,ae){D?(se(t.POLYGON_OFFSET_FILL),(I!==Q||O!==ae)&&(I=Q,O=ae,a.getReversed()&&(Q=-Q,ae=-ae),t.polygonOffset(Q,ae))):ce(t.POLYGON_OFFSET_FILL)}function _t(D){D?se(t.SCISSOR_TEST):ce(t.SCISSOR_TEST)}function ft(D){D===void 0&&(D=t.TEXTURE0+H-1),$!==D&&(t.activeTexture(D),$=D)}function F(D,Q,ae){ae===void 0&&($===null?ae=t.TEXTURE0+H-1:ae=$);let fe=ie[ae];fe===void 0&&(fe={type:void 0,texture:void 0},ie[ae]=fe),(fe.type!==D||fe.texture!==Q)&&($!==ae&&(t.activeTexture(ae),$=ae),t.bindTexture(D,Q||pe[D]),fe.type=D,fe.texture=Q)}function ut(){const D=ie[$];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Qe(){try{t.compressedTexImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function je(){try{t.compressedTexImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function he(){try{t.texSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function ge(){try{t.texSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function G(){try{t.compressedTexSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function J(){try{t.compressedTexSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function A(){try{t.texStorage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function M(){try{t.texStorage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function k(){try{t.texImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function ne(){try{t.texImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function Z(D){return f[D]!==void 0?f[D]:t.getParameter(D)}function ue(D,Q){f[D]!==Q&&(t.pixelStorei(D,Q),f[D]=Q)}function de(D){Y.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function j(D){re.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),re.copy(D))}function ee(D,Q){let ae=c.get(Q);ae===void 0&&(ae=new WeakMap,c.set(Q,ae));let fe=ae.get(D);fe===void 0&&(fe=t.getUniformBlockIndex(Q,D.name),t.uniformBlockBinding(Q,fe,fe),ae.set(D,fe))}function me(D,Q,ae){const ve=c.get(Q).get(D);l[ve]!==ae&&(t.bindBufferBase(t.UNIFORM_BUFFER,ve,ae),l[ve]=ae)}function Ie(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},f={},$=null,ie={},h={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,y=null,b=null,v=null,E=null,S=null,_=null,T=new st(0,0,0),R=0,P=!1,C=null,N=null,L=null,I=null,O=null,Y.set(0,0,t.canvas.width,t.canvas.height),re.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:se,disable:ce,bindFramebuffer:Le,getBoundFramebuffer:Ce,drawBuffers:_e,useProgram:Se,setBlending:Ve,setMaterial:Ke,setFlipSided:Oe,setCullFace:rt,setLineWidth:nt,setPolygonOffset:ct,setScissorTest:_t,activeTexture:ft,bindTexture:F,unbindTexture:ut,compressedTexImage2D:Qe,compressedTexImage3D:je,texImage2D:k,texImage3D:ne,pixelStorei:ue,getParameter:Z,updateUBOMapping:ee,uniformBlockBinding:me,texStorage2D:A,texStorage3D:M,texSubImage2D:he,texSubImage3D:ge,compressedTexSubImage2D:G,compressedTexSubImage3D:J,scissor:de,viewport:j,reset:Ie}}function NA(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,f=new Set;let h;const d=new WeakMap,m=new Set,x=new FinalizationRegistry(A=>m.delete(A));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):Ra("canvas")}function y(A,M,k){let ne=1;const Z=J(A);if((Z.width>k||Z.height>k)&&(ne=k/Math.max(Z.width,Z.height)),ne<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ue=Math.floor(ne*Z.width),de=Math.floor(ne*Z.height);h===void 0&&(h=g(ue,de));const j=M?g(ue,de):h;return j.width=ue,j.height=de,j.getContext("2d").drawImage(A,0,0,ue,de),We("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ue+"x"+de+")."),j}else return"data"in A&&We("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function b(A){return A.type===pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function v(A){t.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(A,M,k,ne,Z,ue=!1){if(A!==null){if(t[A]!==void 0)return t[A];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let de;ne&&(de=e.get("EXT_texture_norm16"),de||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===t.RED&&(k===t.FLOAT&&(j=t.R32F),k===t.HALF_FLOAT&&(j=t.R16F),k===t.UNSIGNED_BYTE&&(j=t.R8),k===t.UNSIGNED_SHORT&&de&&(j=de.R16_EXT),k===t.SHORT&&de&&(j=de.R16_SNORM_EXT)),M===t.RED_INTEGER&&(k===t.UNSIGNED_BYTE&&(j=t.R8UI),k===t.UNSIGNED_SHORT&&(j=t.R16UI),k===t.UNSIGNED_INT&&(j=t.R32UI),k===t.BYTE&&(j=t.R8I),k===t.SHORT&&(j=t.R16I),k===t.INT&&(j=t.R32I)),M===t.RG&&(k===t.FLOAT&&(j=t.RG32F),k===t.HALF_FLOAT&&(j=t.RG16F),k===t.UNSIGNED_BYTE&&(j=t.RG8),k===t.UNSIGNED_SHORT&&de&&(j=de.RG16_EXT),k===t.SHORT&&de&&(j=de.RG16_SNORM_EXT)),M===t.RG_INTEGER&&(k===t.UNSIGNED_BYTE&&(j=t.RG8UI),k===t.UNSIGNED_SHORT&&(j=t.RG16UI),k===t.UNSIGNED_INT&&(j=t.RG32UI),k===t.BYTE&&(j=t.RG8I),k===t.SHORT&&(j=t.RG16I),k===t.INT&&(j=t.RG32I)),M===t.RGB_INTEGER&&(k===t.UNSIGNED_BYTE&&(j=t.RGB8UI),k===t.UNSIGNED_SHORT&&(j=t.RGB16UI),k===t.UNSIGNED_INT&&(j=t.RGB32UI),k===t.BYTE&&(j=t.RGB8I),k===t.SHORT&&(j=t.RGB16I),k===t.INT&&(j=t.RGB32I)),M===t.RGBA_INTEGER&&(k===t.UNSIGNED_BYTE&&(j=t.RGBA8UI),k===t.UNSIGNED_SHORT&&(j=t.RGBA16UI),k===t.UNSIGNED_INT&&(j=t.RGBA32UI),k===t.BYTE&&(j=t.RGBA8I),k===t.SHORT&&(j=t.RGBA16I),k===t.INT&&(j=t.RGBA32I)),M===t.RGB&&(k===t.UNSIGNED_SHORT&&de&&(j=de.RGB16_EXT),k===t.SHORT&&de&&(j=de.RGB16_SNORM_EXT),k===t.UNSIGNED_INT_5_9_9_9_REV&&(j=t.RGB9_E5),k===t.UNSIGNED_INT_10F_11F_11F_REV&&(j=t.R11F_G11F_B10F)),M===t.RGBA){const ee=ue?Aa:tt.getTransfer(Z);k===t.FLOAT&&(j=t.RGBA32F),k===t.HALF_FLOAT&&(j=t.RGBA16F),k===t.UNSIGNED_BYTE&&(j=ee===ht?t.SRGB8_ALPHA8:t.RGBA8),k===t.UNSIGNED_SHORT&&de&&(j=de.RGBA16_EXT),k===t.SHORT&&de&&(j=de.RGBA16_SNORM_EXT),k===t.UNSIGNED_SHORT_4_4_4_4&&(j=t.RGBA4),k===t.UNSIGNED_SHORT_5_5_5_1&&(j=t.RGB5_A1)}return(j===t.R16F||j===t.R32F||j===t.RG16F||j===t.RG32F||j===t.RGBA16F||j===t.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(A,M){let k;return A?M===null||M===Pn||M===pr?k=t.DEPTH24_STENCIL8:M===pn?k=t.DEPTH32F_STENCIL8:M===is&&(k=t.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Pn||M===pr?k=t.DEPTH_COMPONENT24:M===pn?k=t.DEPTH_COMPONENT32F:M===is&&(k=t.DEPTH_COMPONENT16),k}function T(A,M){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==Mt&&A.minFilter!==$t?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function R(A){const M=new WeakRef(A);i.get(A).__ref=M,m.add(M),x.register(A,M,M)}function P(A){const M=i.get(A).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function C(A){L(A.target)}function N(A){I(A.target)}function L(A){A.removeEventListener("dispose",C),P(A),H(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&f.delete(A)}function I(A){A.removeEventListener("dispose",N),P(A),q(A)}function O(){for(const A of m){const M=A.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):L(M))}m.clear(),f.clear()}function H(A){const M=i.get(A);if(M.__webglInit===void 0)return;const k=A.source,ne=d.get(k);if(ne){const Z=ne[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&B(A),Object.keys(ne).length===0&&d.delete(k)}i.remove(A)}function B(A){const M=i.get(A);t.deleteTexture(M.__webglTexture);const k=A.source,ne=d.get(k);delete ne[M.__cacheKey],a.memory.textures--}function q(A){const M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();const k=A.depthTexture;if(k&&k.renderTarget===A&&L(k),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let ue=0;ue<M.__webglFramebuffer[Z].length;ue++)t.deleteFramebuffer(M.__webglFramebuffer[Z][ue]);else t.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)t.deleteFramebuffer(M.__webglFramebuffer[Z]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ne=A.textures;for(let Z=0,ue=ne.length;Z<ue;Z++){const de=i.get(ne[Z]);de.__webglTexture&&(t.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(ne[Z])}i.remove(A)}let W=0;function $(){W=0}function ie(){return W}function te(A){W=A}function we(){const A=W;return A>=r.maxTextures&&We("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,A}function Y(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function re(A,M){const k=i.get(A);if(A.isVideoTexture&&ge(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const ne=A.image;if(ne===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+M)}function le(A,M){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Ve(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+M)}function pe(A,M){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Ve(k,A,M);return}n.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+M)}function se(A,M){const k=i.get(A);if(A.version>0&&k.__version!==A.version){Ke(k,A,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+M)}const ce={[ol]:t.REPEAT,[Hn]:t.CLAMP_TO_EDGE,[Ma]:t.MIRRORED_REPEAT},Le={[Mt]:t.NEAREST,[fo]:t.NEAREST_MIPMAP_NEAREST,[Uu]:t.NEAREST_MIPMAP_LINEAR,[$t]:t.LINEAR,[xv]:t.LINEAR_MIPMAP_NEAREST,[Li]:t.LINEAR_MIPMAP_LINEAR},Ce={[Mv]:t.NEVER,[Df]:t.ALWAYS,[Ev]:t.LESS,[Cf]:t.LEQUAL,[bv]:t.EQUAL,[If]:t.GEQUAL,[Tv]:t.GREATER,[Av]:t.NOTEQUAL};function _e(A,M){let k=M.magFilter,ne=M.minFilter;if(M.type===pn&&M.format!==Yn&&M.format!==Gn&&e.has("OES_texture_float_linear")===!1&&((k!==Mt||ne!==Mt&&ne!==fo)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Mt,ne=ne!==Mt&&ne!==$t&&M.mipmaps.length>0?fo:Mt),t.texParameteri(A,t.TEXTURE_WRAP_S,ce[M.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,ce[M.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,ce[M.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,Le[k]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,Le[ne]),M.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Mt||M.minFilter!==Uu&&M.minFilter!==Li||M.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Se(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",C),R(M));const ne=M.source;let Z=d.get(ne);Z===void 0&&(Z={},d.set(ne,Z));const ue=Y(M);if(ue!==A.__cacheKey){Z[ue]===void 0&&(Z[ue]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Z[ue].usedTimes++;const de=Z[A.__cacheKey];de!==void 0&&(Z[A.__cacheKey].usedTimes--,de.usedTimes===0&&B(M)),A.__cacheKey=ue,A.__webglTexture=Z[ue].texture}return k}function be(A,M,k){return Math.floor(Math.floor(A/k)/M)}function ke(A,M,k,ne){const ue=A.updateRanges;if(ue.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,k,ne,M.data);else{ue.sort((Ie,D)=>Ie.start-D.start);let de=0;for(let Ie=1;Ie<ue.length;Ie++){const D=ue[de],Q=ue[Ie],ae=D.start+D.count,fe=be(Q.start,M.width,4),ve=be(D.start,M.width,4);Q.start<=ae+1&&fe===ve&&be(Q.start+Q.count-1,M.width,4)===fe?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++de,ue[de]=Q)}ue.length=de+1;const j=n.getParameter(t.UNPACK_ROW_LENGTH),ee=n.getParameter(t.UNPACK_SKIP_PIXELS),me=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,M.width);for(let Ie=0,D=ue.length;Ie<D;Ie++){const Q=ue[Ie],ae=Math.floor(Q.start/4),fe=Math.ceil(Q.count/4),ve=ae%M.width,Me=Math.floor(ae/M.width),ze=fe,oe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(t.UNPACK_SKIP_ROWS,Me),n.texSubImage2D(t.TEXTURE_2D,0,ve,Me,ze,oe,k,ne,M.data)}A.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,j),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,me)}}function Ve(A,M,k){let ne=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=t.TEXTURE_3D);const Z=Se(A,M),ue=M.source;n.bindTexture(ne,A.__webglTexture,t.TEXTURE0+k);const de=i.get(ue);if(ue.version!==de.__version||Z===!0){if(n.activeTexture(t.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const oe=tt.getPrimaries(tt.workingColorSpace),Ye=M.colorSpace===bn?null:tt.getPrimaries(M.colorSpace),Fe=M.colorSpace===bn||oe===Ye?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}n.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=y(M.image,!1,r.maxTextureSize);ee=G(M,ee);const me=s.convert(M.format,M.colorSpace),Ie=s.convert(M.type);let D=S(M.internalFormat,me,Ie,M.normalized,M.colorSpace,M.isVideoTexture);_e(ne,M);let Q;const ae=M.mipmaps,fe=M.isVideoTexture!==!0,ve=de.__version===void 0||Z===!0,Me=ue.dataReady,ze=T(M,ee);if(M.isDepthTexture)D=_(M.format===Gn,M.type),ve&&(fe?n.texStorage2D(t.TEXTURE_2D,1,D,ee.width,ee.height):n.texImage2D(t.TEXTURE_2D,0,D,ee.width,ee.height,0,me,Ie,null));else if(M.isDataTexture)if(ae.length>0){fe&&ve&&n.texStorage2D(t.TEXTURE_2D,ze,D,ae[0].width,ae[0].height);for(let oe=0,Ye=ae.length;oe<Ye;oe++)Q=ae[oe],fe?Me&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,Q.width,Q.height,me,Ie,Q.data):n.texImage2D(t.TEXTURE_2D,oe,D,Q.width,Q.height,0,me,Ie,Q.data);M.generateMipmaps=!1}else fe?(ve&&n.texStorage2D(t.TEXTURE_2D,ze,D,ee.width,ee.height),Me&&ke(M,ee,me,Ie)):n.texImage2D(t.TEXTURE_2D,0,D,ee.width,ee.height,0,me,Ie,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){fe&&ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ze,D,ae[0].width,ae[0].height,ee.depth);for(let oe=0,Ye=ae.length;oe<Ye;oe++)if(Q=ae[oe],M.format!==An)if(me!==null)if(fe){if(Me)if(M.layerUpdates.size>0){const Fe=_h(Q.width,Q.height,M.format,M.type);for(const Ee of M.layerUpdates){const qe=Q.data.subarray(Ee*Fe/Q.data.BYTES_PER_ELEMENT,(Ee+1)*Fe/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,Ee,Q.width,Q.height,1,me,qe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,ee.depth,me,Q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,D,Q.width,Q.height,ee.depth,0,Q.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Me&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,ee.depth,me,Ie,Q.data):n.texImage3D(t.TEXTURE_2D_ARRAY,oe,D,Q.width,Q.height,ee.depth,0,me,Ie,Q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{fe&&ve&&n.texStorage2D(t.TEXTURE_2D,ze,D,ae[0].width,ae[0].height);for(let oe=0,Ye=ae.length;oe<Ye;oe++)Q=ae[oe],M.format!==An?me!==null?fe?Me&&n.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,Q.width,Q.height,me,Q.data):n.compressedTexImage2D(t.TEXTURE_2D,oe,D,Q.width,Q.height,0,Q.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Me&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,Q.width,Q.height,me,Ie,Q.data):n.texImage2D(t.TEXTURE_2D,oe,D,Q.width,Q.height,0,me,Ie,Q.data)}else if(M.isDataArrayTexture)if(fe){if(ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ze,D,ee.width,ee.height,ee.depth),Me)if(M.layerUpdates.size>0){const oe=_h(ee.width,ee.height,M.format,M.type);for(const Ye of M.layerUpdates){const Fe=ee.data.subarray(Ye*oe/ee.data.BYTES_PER_ELEMENT,(Ye+1)*oe/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ye,ee.width,ee.height,1,me,Ie,Fe)}M.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,Ie,ee.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,D,ee.width,ee.height,ee.depth,0,me,Ie,ee.data);else if(M.isData3DTexture)fe?(ve&&n.texStorage3D(t.TEXTURE_3D,ze,D,ee.width,ee.height,ee.depth),Me&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,Ie,ee.data)):n.texImage3D(t.TEXTURE_3D,0,D,ee.width,ee.height,ee.depth,0,me,Ie,ee.data);else if(M.isFramebufferTexture){if(ve)if(fe)n.texStorage2D(t.TEXTURE_2D,ze,D,ee.width,ee.height);else{let oe=ee.width,Ye=ee.height;for(let Fe=0;Fe<ze;Fe++)n.texImage2D(t.TEXTURE_2D,Fe,D,oe,Ye,0,me,Ie,null),oe>>=1,Ye>>=1}}else if(M.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const oe=t.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==oe){oe.appendChild(ee),f.add(M),oe.onpaint=qe=>{const At=qe.changedElements;for(const an of f)At.includes(an.image)&&(an.needsUpdate=!0)},oe.requestPaint();return}let Ye;try{Ye=oe.getElementImageDefaultSize(ee)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;oe.requestPaint();return}const Fe=Math.ceil(Ye.width),Ee=Math.ceil(Ye.height);if(Fe===0||Ee===0)return;(ve||A.__width!==Fe||A.__height!==Ee)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Fe,Ee,0,t.RGBA,t.UNSIGNED_BYTE,null),A.__width=Fe,A.__height=Ee),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,ee,{width:Fe,height:Ee}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ae.length>0){if(fe&&ve){const oe=J(ae[0]);n.texStorage2D(t.TEXTURE_2D,ze,D,oe.width,oe.height)}for(let oe=0,Ye=ae.length;oe<Ye;oe++)Q=ae[oe],fe?Me&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,me,Ie,Q):n.texImage2D(t.TEXTURE_2D,oe,D,me,Ie,Q);M.generateMipmaps=!1}else if(fe){if(ve){const oe=J(ee);n.texStorage2D(t.TEXTURE_2D,ze,D,oe.width,oe.height)}Me&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,me,Ie,ee)}else n.texImage2D(t.TEXTURE_2D,0,D,me,Ie,ee);b(M)&&M.mipmapsAutoUpdate===!0&&v(ne),de.__version=ue.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ke(A,M,k){if(M.image.length!==6)return;const ne=Se(A,M),Z=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+k);const ue=i.get(Z);if(Z.version!==ue.__version||ne===!0){n.activeTexture(t.TEXTURE0+k);const de=tt.getPrimaries(tt.workingColorSpace),j=M.colorSpace===bn?null:tt.getPrimaries(M.colorSpace),ee=M.colorSpace===bn||de===j?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const me=M.isCompressedTexture||M.image[0].isCompressedTexture,Ie=M.image[0]&&M.image[0].isDataTexture,D=[];for(let Ee=0;Ee<6;Ee++)!me&&!Ie?D[Ee]=y(M.image[Ee],!0,r.maxCubemapSize):D[Ee]=Ie?M.image[Ee].image:M.image[Ee],D[Ee]=G(M,D[Ee]);const Q=D[0],ae=s.convert(M.format,M.colorSpace),fe=s.convert(M.type);let ve=S(M.internalFormat,ae,fe,M.normalized,M.colorSpace);const Me=M.isVideoTexture!==!0,ze=ue.__version===void 0||ne===!0,oe=Z.dataReady;let Ye=T(M,Q);_e(t.TEXTURE_CUBE_MAP,M);let Fe;if(M.isDepthTexture){if(ve=_(M.format===Gn,M.type),ze)if(Me)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ve,Q.width,Q.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,Q.width,Q.height,0,ae,fe,null)}else if(me){Me&&ze&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ye,ve,Q.width,Q.height);for(let Ee=0;Ee<6;Ee++){Fe=D[Ee].mipmaps;for(let qe=0;qe<Fe.length;qe++){const At=Fe[qe];M.format!==An?ae!==null?Me?oe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe,0,0,At.width,At.height,ae,At.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe,ve,At.width,At.height,0,At.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe,0,0,At.width,At.height,ae,fe,At.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe,ve,At.width,At.height,0,ae,fe,At.data)}}}else{if(Fe=M.mipmaps,Me&&ze){Fe.length>0&&Ye++;const Ee=J(D[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ye,ve,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Ie){Me?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,D[Ee].width,D[Ee].height,ae,fe,D[Ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,D[Ee].width,D[Ee].height,0,ae,fe,D[Ee].data);for(let qe=0;qe<Fe.length;qe++){const an=Fe[qe].image[Ee].image;Me?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe+1,0,0,an.width,an.height,ae,fe,an.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe+1,ve,an.width,an.height,0,ae,fe,an.data)}}else{Me?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ae,fe,D[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,ae,fe,D[Ee]);for(let qe=0;qe<Fe.length;qe++){const At=Fe[qe];Me?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe+1,0,0,ae,fe,At.image[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe+1,ve,ae,fe,At.image[Ee])}}}b(M)&&M.mipmapsAutoUpdate===!0&&v(t.TEXTURE_CUBE_MAP),ue.__version=Z.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Oe(A,M,k,ne,Z,ue){const de=s.convert(k.format,k.colorSpace),j=s.convert(k.type),ee=S(k.internalFormat,de,j,k.normalized,k.colorSpace),me=i.get(M),Ie=i.get(k);if(Ie.__renderTarget=M,!me.__hasExternalTextures){const D=Math.max(1,M.width>>ue),Q=Math.max(1,M.height>>ue);Z===t.TEXTURE_3D||Z===t.TEXTURE_2D_ARRAY?n.texImage3D(Z,ue,ee,D,Q,M.depth,0,de,j,null):n.texImage2D(Z,ue,ee,D,Q,0,de,j,null)}n.bindFramebuffer(t.FRAMEBUFFER,A),he(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ne,Z,Ie.__webglTexture,0,je(M)):(Z===t.TEXTURE_2D||Z>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ne,Z,Ie.__webglTexture,ue),n.bindFramebuffer(t.FRAMEBUFFER,null)}function rt(A,M,k){if(t.bindRenderbuffer(t.RENDERBUFFER,A),M.depthBuffer){const ne=M.depthTexture,Z=ne&&ne.isDepthTexture?ne.type:null,ue=_(M.stencilBuffer,Z),de=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;he(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,je(M),ue,M.width,M.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,je(M),ue,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,ue,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,de,t.RENDERBUFFER,A)}else{const ne=M.textures;for(let Z=0;Z<ne.length;Z++){const ue=ne[Z],de=s.convert(ue.format,ue.colorSpace),j=s.convert(ue.type),ee=S(ue.internalFormat,de,j,ue.normalized,ue.colorSpace);he(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,je(M),ee,M.width,M.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,je(M),ee,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,ee,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function nt(A,M,k){const ne=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=i.get(M.depthTexture);Z.__renderTarget=M;const ue=ne?M.depthTexture.image[0]:M.depthTexture.image;(!Z.__webglTexture||ue.width!==M.width||ue.height!==M.height)&&(ue.width=M.width,ue.height=M.height,M.depthTexture.needsUpdate=!0),ne?se(M.depthTexture,0):re(M.depthTexture,0);const de=Z.__webglTexture,j=je(M),ee=ne?t.TEXTURE_CUBE_MAP_POSITIVE_X+k:t.TEXTURE_2D,me=M.depthTexture.format===Gn?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(M.depthTexture.format===Yn)he(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,ee,de,0,j):t.framebufferTexture2D(t.FRAMEBUFFER,me,ee,de,0);else if(M.depthTexture.format===Gn)he(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,ee,de,0,j):t.framebufferTexture2D(t.FRAMEBUFFER,me,ee,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(A){const M=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const ne=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){const Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",Z)};ne.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=ne}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let ne=0;ne<6;ne++)nt(M.__webglFramebuffer[ne],A,ne);else A.texture.mipmaps.length>0?nt(M.__webglFramebuffer[0],A,0):nt(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=t.createRenderbuffer(),rt(M.__webglDepthbuffer[ne],A,!1);else{const Z=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer[ne];t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,Z,t.RENDERBUFFER,ue)}}else if(A.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),rt(M.__webglDepthbuffer,A,!1);else{const Z=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,Z,t.RENDERBUFFER,ue)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function _t(A,M,k){const ne=i.get(A);M!==void 0&&Oe(ne.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),k!==void 0&&ct(A)}function ft(A){const M=A.texture,k=i.get(A),ne=i.get(M);A.addEventListener("dispose",N),R(A);const Z=A.textures,ue=A.isWebGLCubeRenderTarget===!0,de=Z.length>1;if(de||(ne.__webglTexture===void 0&&(ne.__webglTexture=t.createTexture()),ne.__version=M.version,a.memory.textures++),ue){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let ee=0;ee<M.mipmaps.length;ee++)k.__webglFramebuffer[j][ee]=t.createFramebuffer()}else k.__webglFramebuffer[j]=t.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)k.__webglFramebuffer[j]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(de)for(let j=0,ee=Z.length;j<ee;j++){const me=i.get(Z[j]);me.__webglTexture===void 0&&(me.__webglTexture=t.createTexture(),a.memory.textures++)}if(A.samples>0&&he(A)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<Z.length;j++){const ee=Z[j];k.__webglColorRenderbuffer[j]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[j]);const me=s.convert(ee.format,ee.colorSpace),Ie=s.convert(ee.type),D=S(ee.internalFormat,me,Ie,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),Q=je(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,D,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+j,t.RENDERBUFFER,k.__webglColorRenderbuffer[j])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=t.createRenderbuffer(),rt(k.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ue){n.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),_e(t.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)Oe(k.__webglFramebuffer[j][ee],A,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else Oe(k.__webglFramebuffer[j],A,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(M)?v(t.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}else if(de){for(let j=0,ee=Z.length;j<ee;j++){const me=Z[j],Ie=i.get(me);let D=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(D,Ie.__webglTexture),_e(D,me),Oe(k.__webglFramebuffer,A,me,t.COLOR_ATTACHMENT0+j,D,0),b(me)&&v(D)}n.unbindTexture()}else{let j=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(j,ne.__webglTexture),_e(j,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)Oe(k.__webglFramebuffer[ee],A,M,t.COLOR_ATTACHMENT0,j,ee);else Oe(k.__webglFramebuffer,A,M,t.COLOR_ATTACHMENT0,j,0);b(M)?v(j):M.mipmaps.length>0&&t.texParameteri(j,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}A.depthBuffer&&ct(A)}function F(A){const M=A.textures;for(let k=0,ne=M.length;k<ne;k++){const Z=M[k];if(b(Z)&&Z.mipmapsAutoUpdate===!0){const ue=E(A),de=i.get(Z).__webglTexture;n.bindTexture(ue,de),v(ue),n.unbindTexture()}}}const ut=[];function Qe(A){if(A.samples>0){if(he(A)===!1){const M=A.textures,k=A.width,ne=A.height;let Z=t.COLOR_BUFFER_BIT;const ue=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=i.get(A),j=M.length>1;if(j)for(let me=0;me<M.length;me++)n.bindFramebuffer(t.FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,de.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let me=0;me<M.length;me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=t.STENCIL_BUFFER_BIT)),j){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,de.__webglColorRenderbuffer[me]);const Ie=i.get(M[me]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ie,0)}t.blitFramebuffer(0,0,k,ne,0,0,k,ne,Z,t.NEAREST),l===!0&&(ut.length=0,ut.push(t.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ut.push(ue),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ut))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),j)for(let me=0;me<M.length;me++){n.bindFramebuffer(t.FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,de.__webglColorRenderbuffer[me]);const Ie=i.get(M[me]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,de.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,Ie,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const M=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function je(A){return Math.min(r.maxSamples,A.samples)}function he(A){const M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ge(A){const M=a.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function G(A,M){const k=A.colorSpace,ne=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Ta&&k!==bn&&(tt.getTransfer(k)===ht?(ne!==An||Z!==rn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",k)),M}function J(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=we,this.resetTextureUnits=$,this.getTextureUnits=ie,this.setTextureUnits=te,this.setTexture2D=re,this.setTexture2DArray=le,this.setTexture3D=pe,this.setTextureCube=se,this.rebindTextures=_t,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=he,this.dispose=O}function OA(t,e){function n(i,r=bn){let s;const a=tt.getTransfer(r);if(i===rn)return t.UNSIGNED_BYTE;if(i===cc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===uc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Af)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===wf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===bf)return t.BYTE;if(i===Tf)return t.SHORT;if(i===is)return t.UNSIGNED_SHORT;if(i===lc)return t.INT;if(i===Pn)return t.UNSIGNED_INT;if(i===pn)return t.FLOAT;if(i===Ln)return t.HALF_FLOAT;if(i===Rf)return t.ALPHA;if(i===Pf)return t.RGB;if(i===An)return t.RGBA;if(i===Yn)return t.DEPTH_COMPONENT;if(i===Gn)return t.DEPTH_STENCIL;if(i===Lf)return t.RED;if(i===hc)return t.RED_INTEGER;if(i===Ci)return t.RG;if(i===dc)return t.RG_INTEGER;if(i===fc)return t.RGBA_INTEGER;if(i===sa||i===aa||i===oa||i===la)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ll||i===cl||i===ul||i===hl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ul)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dl||i===fl||i===pl||i===ml||i===gl||i===Ea||i===_l)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===dl||i===fl)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ml)return s.COMPRESSED_R11_EAC;if(i===gl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ea)return s.COMPRESSED_RG11_EAC;if(i===_l)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xl||i===yl||i===vl||i===Sl||i===Ml||i===El||i===bl||i===Tl||i===Al||i===wl||i===Rl||i===Pl||i===Ll||i===Cl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===xl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===El)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Al)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ll)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Il||i===Dl||i===Nl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Il)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ol||i===Ul||i===ba||i===Fl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ol)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ba)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const UA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class BA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Vf(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ui({vertexShader:UA,fragmentShader:FA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new gn(new _r(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kA extends di{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",p=new BA,g={},y=n.getContextAttributes();let b=null,v=null;const E=[],S=[],_=new Re;let T=null,R=null;const P=new dn;P.viewport=new Et;const C=new dn;C.viewport=new Et;const N=[P,C],L=new YS;let I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let re=E[Y];return re===void 0&&(re=new Eo,E[Y]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Y){let re=E[Y];return re===void 0&&(re=new Eo,E[Y]=re),re.getGripSpace()},this.getHand=function(Y){let re=E[Y];return re===void 0&&(re=new Eo,E[Y]=re),re.getHandSpace()};function H(Y){const re=S.indexOf(Y.inputSource);if(re===-1)return;const le=E[re];le!==void 0&&(le.update(Y.inputSource,Y.frame,c||a),le.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",q);for(let Y=0;Y<E.length;Y++){const re=S[Y];re!==null&&(S[Y]=null,E[Y].disconnect(re))}I=null,O=null,p.reset();for(const Y in g)delete g[Y];if(e.setRenderTarget(b),d=null,h=null,f=null,r=null,v=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),R!==null){const Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",B),r.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,pe=null,se=null;y.depth&&(se=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,le=y.stencil?Gn:Yn,pe=y.stencil?pr:Pn);const ce={colorFormat:n.RGBA8,depthFormat:se,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(ce),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new wn(h.textureWidth,h.textureHeight,{format:An,type:rn,depthTexture:new mr(h.textureWidth,h.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,le),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new wn(d.framebufferWidth,d.framebufferHeight,{format:An,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),we.setContext(r),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(Y){for(let re=0;re<Y.removed.length;re++){const le=Y.removed[re],pe=S.indexOf(le);pe>=0&&(S[pe]=null,E[pe].disconnect(le))}for(let re=0;re<Y.added.length;re++){const le=Y.added[re];let pe=S.indexOf(le);if(pe===-1){for(let ce=0;ce<E.length;ce++)if(ce>=S.length){S.push(le),pe=ce;break}else if(S[ce]===null){S[ce]=le,pe=ce;break}if(pe===-1)break}const se=E[pe];se&&se.connect(le)}}function W(Y,re){re===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(re.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let re=Y.near,le=Y.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(le=p.depthFar)),L.near=C.near=P.near=re,L.far=C.far=P.far=le,(I!==L.near||O!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,O=L.far),L.layers.mask=Y.layers.mask|6,P.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;const pe=Y.parent,se=L.cameras;W(L,pe);for(let ce=0;ce<se.length;ce++)W(se[ce],pe);L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),$(Y,L,pe)};function $(Y,re,le){le===null?Y.matrix.copy(re.matrixWorld):(Y.matrix.copy(le.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(re.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(re.projectionMatrix),Y.projectionMatrixInverse.copy(re.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Bl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Y){return g[Y]};let ie=null;function te(Y,re){if(u=re.getViewerPose(c||a),m=re,u!==null){const le=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let pe=!1;le.length!==L.cameras.length&&(L.cameras.length=0,pe=!0);for(let Ce=0;Ce<le.length;Ce++){const _e=le[Ce];let Se=null;if(d!==null)Se=d.getViewport(_e);else{const ke=f.getViewSubImage(h,_e);Se=ke.viewport,Ce===0&&(e.setRenderTargetTextures(v,ke.colorTexture,ke.depthStencilTexture),e.setRenderTarget(v))}let be=N[Ce];be===void 0&&(be=new dn,be.layers.enable(Ce),be.viewport=new Et,N[Ce]=be),be.matrix.fromArray(_e.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(_e.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Se.x,Se.y,Se.width,Se.height),Ce===0&&(L.matrix.copy(be.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),pe===!0&&L.cameras.push(be)}const se=r.enabledFeatures;if(se&&se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const Ce=f.getDepthInformation(le[0]);Ce&&Ce.isValid&&Ce.texture&&p.init(Ce,r.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let Ce=0;Ce<le.length;Ce++){const _e=le[Ce].camera;if(_e){let Se=g[_e];Se||(Se=new Vf,g[_e]=Se);const be=f.getCameraImage(_e);Se.sourceTexture=be}}}}for(let le=0;le<E.length;le++){const pe=S[le],se=E[le];pe!==null&&se!==void 0&&se.update(pe,re,c||a)}ie&&ie(Y,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),m=null}const we=new tp;we.setAnimationLoop(te),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}}const zA=new vt,dp=new He;dp.set(-1,0,0,0,1,0,0,0,1);function GA(t,e){function n(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,jf(t)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,y,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),f(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),h(p,g),g.isMeshPhysicalMaterial&&d(p,g,v)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),x(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,n(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Zt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Zt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const y=e.get(g),b=y.envMap,v=y.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(zA.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(dp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,n(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=b*.5,g.map&&(p.map.value=g.map,n(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,n(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function HA(t,e,n,i){let r={},s={};function a(y,b){const v=b.program;i.uniformBlockBinding(y,v,r[y.id])}function o(y,b){let v=r[y.id];v===void 0&&(m(y),v=l(y),r[y.id]=v,y.addEventListener("dispose",p));const E=b.program;i.updateUBOMapping(y,E);const S=e.render.frame;s[y.id]!==S&&(c(y),s[y.id]=S)}function l(y){const b=t.createBuffer(),v=y.__size,E=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,v,E),t.bindBuffer(t.UNIFORM_BUFFER,null),b}function c(y){const b=r[y.id],v=y.uniforms,E=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let S=0,_=v.length;S<_;S++){const T=v[S];if(Array.isArray(T))for(let R=0,P=T.length;R<P;R++)u(T[R],S,R,E);else u(T,S,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(y,b,v,E){if(h(y,b,v,E)===!0){const S=y.__offset,_=y.value;if(Array.isArray(_)){let T=0;for(let R=0;R<_.length;R++){const P=_[R],C=x(P,!0);f(P,y.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,S,y.__data)}}function f(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function h(y,b,v,E){const S=y.value,_=b+"_"+v;if(Array.isArray(S)){E[_]===void 0&&(E[_]=[]);const T=E[_];let R=!1;for(let P=0;P<S.length;P++)d(S[P],T,P)===!0&&(R=!0);return R}return d(S,E,_)}function d(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{const E=b[v];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function m(y){const b=y.uniforms;let v=0;const E=16;for(let _=0,T=b.length;_<T;_++){const R=Array.isArray(b[_])?b[_]:[b[_]];for(let P=0,C=R.length;P<C;P++){const N=R[P],L=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(b[_])||Array.isArray(N.value);let O=v;for(let B=0,q=L.length;B<q;B++){const W=L[B],$=x(W,I),ie=v%E,te=ie%$.boundary,we=ie+te;v+=te,we!==0&&E-we<$.storage&&(v+=E-we),B===0&&(O=v),v+=$.storage}const H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((v-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}const S=v%E;return S>0&&(v+=E-S),y.__size=v,y.__cache={},this}function x(y,b){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){const b=y.target;b.removeEventListener("dispose",p),t.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function g(){for(const y in r)t.deleteBuffer(r[y]);r={},s={}}return{bind:a,update:o,dispose:g}}const VA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Sn=null;function WA(){return Sn===null&&(Sn=new rS(VA,16,16,Ci,Ln),Sn.name="DFG_LUT",Sn.minFilter=$t,Sn.magFilter=$t,Sn.wrapS=Hn,Sn.wrapT=Hn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}class XA{constructor(e={}){const{canvas:n=Pv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=rn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const x=d,p=new Set([fc,dc,hc]),g=new Set([rn,Pn,is,pr,cc,uc]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,S=null;const _=[],T=[];let R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let C=!1,N=null,L=null,I=null,O=null;this._outputColorSpace=nn;let H=0,B=0,q=null,W=-1,$=null;const ie=new Et,te=new Et;let we=null;const Y=new st(0);let re=0,le=n.width,pe=n.height,se=1,ce=null,Le=null;const Ce=new Et(0,0,le,pe),_e=new Et(0,0,le,pe);let Se=!1;const be=new Pa,ke=new _c;let Ve=!1,Ke=!1;const Oe=new vt,rt=new z,nt=new Et,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _t=!1;function ft(){return q===null?se:1}let F=i;function ut(w,U){return n.getContext(w,U)}let Qe,je,he,ge,G,J,A,M,k,ne,Z,ue,de,j,ee,me,Ie,D,Q,ae,fe,ve,Me;try{const w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${ac}`),n.addEventListener("webglcontextlost",Ye,!1),n.addEventListener("webglcontextrestored",Fe,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),F===null){const U="webgl2";if(F=ut(U,w),F===null)throw ut(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(w){throw n.removeEventListener("webglcontextlost",Ye,!1),n.removeEventListener("webglcontextrestored",Fe,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),ot("WebGLRenderer: "+w.message),w}function ze(){Qe=new $b(F),Qe.init(),fe=new OA(F,Qe),je=new Fb(F,Qe,e,fe),he=new DA(F,Qe),je.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),L=F.createFramebuffer(),I=F.createFramebuffer(),O=F.createFramebuffer(),ge=new Jb(F),G=new yA,J=new NA(F,Qe,he,G,je,fe,ge),A=new qb(P),M=new ZS(F),ve=new Ob(F,M),k=new Zb(F,M,ge,ve),ne=new jb(F,k,M,ve,ge),D=new Qb(F,je,J),ee=new Bb(G),Z=new xA(P,A,Qe,je,ve,ee),ue=new GA(P,G),de=new SA,j=new wA(Qe),Ie=new Nb(P,A,he,ne,m,l),me=new IA(P,ne,je),Me=new HA(F,ge,je,he),Q=new Ub(F,Qe,ge),ae=new Kb(F,Qe,ge),ge.programs=Z.programs,P.capabilities=je,P.extensions=Qe,P.properties=G,P.renderLists=de,P.shadowMap=me,P.state=he,P.info=ge}x!==rn&&(R=new tT(x,n.width,n.height,o,r,s));const oe=new kA(P,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=Qe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Qe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(w){w===void 0||w===se||(se=w,this.setSize(le,pe,!1))},this.getSize=function(w){return w.set(le,pe)},this.setSize=function(w,U,K=!0){if(oe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}le=w,pe=U,n.width=Math.floor(w*se),n.height=Math.floor(U*se),K===!0&&(n.style.width=w+"px",n.style.height=U+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(le*se,pe*se).floor()},this.setDrawingBufferSize=function(w,U,K){le=w,pe=U,se=K,n.width=Math.floor(w*K),n.height=Math.floor(U*K),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(x===rn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(Ce)},this.setViewport=function(w,U,K,V){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,U,K,V),he.viewport(ie.copy(Ce).multiplyScalar(ft()).round())},this.getScissor=function(w){return w.copy(_e)},this.setScissor=function(w,U,K,V){w.isVector4?_e.set(w.x,w.y,w.z,w.w):_e.set(w,U,K,V),he.scissor(te.copy(_e).multiplyScalar(ft()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(w){he.setScissorTest(Se=w)},this.setOpaqueSort=function(w){ce=w},this.setTransparentSort=function(w){Le=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,K=!0){let V=0;if(w){let X=!1;if(q!==null){const xe=q.texture.format;X=p.has(xe)}if(X){const xe=q.texture.type,De=g.has(xe),ye=Ie.getClearColor(),Ae=Ie.getClearAlpha(),Be=ye.r,Ge=ye.g,et=ye.b;De?(y[0]=Be,y[1]=Ge,y[2]=et,y[3]=Ae,F.clearBufferuiv(F.COLOR,0,y)):(b[0]=Be,b[1]=Ge,b[2]=et,b[3]=Ae,F.clearBufferiv(F.COLOR,0,b))}else V|=F.COLOR_BUFFER_BIT}U&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){n.removeEventListener("webglcontextlost",Ye,!1),n.removeEventListener("webglcontextrestored",Fe,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),R!==null&&R.dispose(),Ie.dispose(),de.dispose(),j.dispose(),J.dispose(),G.dispose(),A.dispose(),ne.dispose(),k.dispose(),ve.dispose(),Me.dispose(),Z.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",wc),oe.removeEventListener("sessionend",Rc),fi.stop()};function Ye(w){w.preventDefault(),zu("WebGLRenderer: Context Lost."),C=!0}function Fe(){zu("WebGLRenderer: Context Restored."),C=!1;const w=ge.autoReset,U=me.enabled,K=me.autoUpdate,V=me.needsUpdate,X=me.type;ze(),ge.autoReset=w,me.enabled=U,me.autoUpdate=K,me.needsUpdate=V,me.type=X}function Ee(w){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qe(w){const U=w.target;U.removeEventListener("dispose",qe),At(U)}function At(w){an(w),G.remove(w)}function an(w){const U=G.get(w).programs;U!==void 0&&(U.forEach(function(K){Z.releaseProgram(K)}),(w.isShaderMaterial||w.isNodeMaterial)&&Z.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,K,V,X,xe){U===null&&(U=ct);const De=X.isMesh&&X.matrixWorld.determinantAffine()<0,ye=Sp(w,U,K,V,X);he.setMaterial(V,De);let Ae=K.index,Be=1;if(V.wireframe===!0){if(Ae=k.getWireframeAttribute(K),Ae===void 0)return;Be=2}const Ge=K.drawRange,et=K.attributes.position;let Ue=Ge.start*Be,Je=(Ge.start+Ge.count)*Be;xe!==null&&(Ue=Math.max(Ue,xe.start*Be),Je=Math.min(Je,(xe.start+xe.count)*Be)),Ae!==null?(Ue=Math.max(Ue,0),Je=Math.min(Je,Ae.count)):et!=null&&(Ue=Math.max(Ue,0),Je=Math.min(Je,et.count));const St=Je-Ue;if(St<0||St===1/0)return;ve.setup(X,V,ye,K,Ae);let pt,dt=Q;if(Ae!==null&&(pt=M.get(Ae),dt=ae,dt.setIndex(pt)),X.isMesh)V.wireframe===!0?(he.setLineWidth(V.wireframeLinewidth*ft()),dt.setMode(F.LINES)):dt.setMode(F.TRIANGLES);else if(X.isLine){let Ft=V.linewidth;Ft===void 0&&(Ft=1),he.setLineWidth(Ft*ft()),X.isLineSegments?dt.setMode(F.LINES):X.isLineLoop?dt.setMode(F.LINE_LOOP):dt.setMode(F.LINE_STRIP)}else X.isPoints?dt.setMode(F.POINTS):X.isSprite&&dt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ft=X._multiDrawStarts,Ne=X._multiDrawCounts,Ht=X._multiDrawCount,at=Ae?M.get(Ae).bytesPerElement:1,pi=G.get(V).currentProgram.getUniforms();for(let Bt=0;Bt<Ht;Bt++)pi.setValue(F,"_gl_DrawID",Bt),dt.render(Ft[Bt]/at,Ne[Bt])}else if(X.isInstancedMesh)dt.renderInstances(Ue,St,X.count);else if(K.isInstancedBufferGeometry){const Ft=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ne=Math.min(K.instanceCount,Ft);dt.renderInstances(Ue,St,Ne)}else dt.render(Ue,St)};function Ac(w,U,K,V){N!==null&&w.isNodeMaterial&&N.setObject(V,w),Ve===!0&&ee.setState(w,K,!1),w.transparent===!0&&w.side===fn&&w.forceSinglePass===!1?(w.side=Zt,w.needsUpdate=!0,Tr(w,U,V),w.side=Ri,w.needsUpdate=!0,Tr(w,U,V),w.side=fn):Tr(w,U,V)}this.compile=function(w,U,K=null){K===null&&(K=w),N!==null&&N.renderStart(w,U,K),S=j.get(K),S.init(U),T.push(S),K.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),w!==K&&w.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Ke=this.localClippingEnabled,Ve=ee.init(this.clippingPlanes,Ke),Ve===!0&&ee.setGlobalState(this.clippingPlanes,U),N!==null&&me.render(S.state.shadowsArray,K,U);const V=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const xe=X.material;if(xe)if(Array.isArray(xe))for(let De=0;De<xe.length;De++){const ye=xe[De];Ac(ye,K,U,X),V.add(ye)}else Ac(xe,K,U,X),V.add(xe)}),S=T.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(w,U,K=null){const V=this.compile(w,U,K);return new Promise(X=>{function xe(){if(V.forEach(function(De){const Ae=G.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&V.delete(De)}),V.size===0){X(w);return}setTimeout(xe,10)}Qe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Xa=null;function yp(w){Xa&&Xa(w)}function wc(){fi.stop()}function Rc(){fi.start()}const fi=new tp;fi.setAnimationLoop(yp),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(w){Xa=w,oe.setAnimationLoop(w),w===null?fi.stop():fi.start()},oe.addEventListener("sessionstart",wc),oe.addEventListener("sessionend",Rc),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(w,U);const K=oe.enabled===!0&&oe.isPresenting===!0,V=R!==null&&(q===null||K)&&R.begin(P,q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(U),U=oe.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,U,q),S=j.get(w,T.length),S.init(U),S.state.textureUnits=J.getTextureUnits(),T.push(S),Oe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ke.setFromArrayCamera(U):be.setFromProjectionMatrix(Oe,mn,U.reversedDepth),Ke=this.localClippingEnabled,Ve=ee.init(this.clippingPlanes,Ke),E=de.get(w,_.length),E.init(),_.push(E),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const De=P.xr.getDepthSensingMesh();De!==null&&Ya(De,U,-1/0,P.sortObjects)}Ya(w,U,0,P.sortObjects),E.finish(),N!==null&&N.updateLights(S.state.lightsArray),P.sortObjects===!0&&E.sort(ce,Le),_t=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,_t&&Ie.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&ee.beginShadows();const X=S.state.shadowsArray;if(me.render(X,w,U),Ve===!0&&ee.endShadows(),(V&&R.hasRenderPass())===!1){const De=E.opaque,ye=E.transmissive;if(S.setupLights(),U.isArrayCamera){const Ae=U.cameras;if(ye.length>0)for(let Be=0,Ge=Ae.length;Be<Ge;Be++){const et=Ae[Be];Lc(De,ye,w,et)}_t&&Ie.render(w);for(let Be=0,Ge=Ae.length;Be<Ge;Be++){const et=Ae[Be];Pc(E,w,et,et.viewport)}}else ye.length>0&&Lc(De,ye,w,U),_t&&Ie.render(w),Pc(E,w,U)}q!==null&&B===0&&(J.updateMultisampleRenderTarget(q),J.updateRenderTargetMipmap(q)),V&&R.end(P),w.isScene===!0&&w.onAfterRender(P,w,U),ve.resetDefaultState(),W=-1,$=null,T.pop(),T.length>0?(S=T[T.length-1],J.setTextureUnits(S.state.textureUnits),Ve===!0&&ee.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,N!==null&&N.renderEnd()};function Ya(w,U,K,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){const De=U.isArrayCamera?ke:be;if(!w.frustumCulled||w.intersectsFrustum(De)){V&&nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Oe);const ye=ne.update(w),Ae=w.material;Ae.visible&&E.push(w,ye,Ae,K,nt.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){const De=U.isArrayCamera?ke:be;if(!w.frustumCulled||w.intersectsFrustum(De)){const ye=ne.update(w),Ae=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),nt.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),nt.copy(ye.boundingSphere.center)),nt.applyMatrix4(w.matrixWorld).applyMatrix4(Oe)),Array.isArray(Ae)){const Be=ye.groups;for(let Ge=0,et=Be.length;Ge<et;Ge++){const Ue=Be[Ge],Je=Ae[Ue.materialIndex];Je&&Je.visible&&E.push(w,ye,Je,K,nt.z,Ue,U)}}else Ae.visible&&E.push(w,ye,Ae,K,nt.z,null,U)}}}const xe=w.children;for(let De=0,ye=xe.length;De<ye;De++)Ya(xe[De],U,K,V)}function Pc(w,U,K,V){const{opaque:X,transmissive:xe,transparent:De}=w;S.setupLightsView(K),Ve===!0&&ee.setGlobalState(P.clippingPlanes,K),V&&he.viewport(ie.copy(V)),X.length>0&&fs(X,U,K),xe.length>0&&fs(xe,U,K),De.length>0&&fs(De,U,K),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Lc(w,U,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){const Ue=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new wn(1,1,{generateMipmaps:!0,type:Ue?Ln:rn,minFilter:Li,samples:Math.max(4,je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const xe=S.state.transmissionRenderTarget[V.id],De=V.viewport||ie;xe.setSize(De.z*P.transmissionResolutionScale,De.w*P.transmissionResolutionScale);const ye=P.getRenderTarget(),Ae=P.getActiveCubeFace(),Be=P.getActiveMipmapLevel();P.setRenderTarget(xe),P.getClearColor(Y),re=P.getClearAlpha(),re<1&&P.setClearColor(16777215,.5),P.clear(),_t&&Ie.render(K);const Ge=P.toneMapping;P.toneMapping=Wn;const et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),Ve===!0&&ee.setGlobalState(P.clippingPlanes,V),fs(w,K,V),J.updateMultisampleRenderTarget(xe),J.updateRenderTargetMipmap(xe),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Je=0,St=U.length;Je<St;Je++){const pt=U[Je],{object:dt,geometry:Ft,material:Ne,group:Ht}=pt;if(Ne.side===fn&&dt.layers.test(V.layers)){const at=Ne.side;Ne.side=Zt,Ne.needsUpdate=!0,Cc(dt,K,V,Ft,Ne,Ht),Ne.side=at,Ne.needsUpdate=!0,Ue=!0}}Ue===!0&&(J.updateMultisampleRenderTarget(xe),J.updateRenderTargetMipmap(xe))}P.setRenderTarget(ye,Ae,Be),P.setClearColor(Y,re),et!==void 0&&(V.viewport=et),P.toneMapping=Ge}function fs(w,U,K){const V=U.isScene===!0?U.overrideMaterial:null;for(let X=0,xe=w.length;X<xe;X++){const De=w[X],{object:ye,geometry:Ae,group:Be}=De;let Ge=De.material;Ge.allowOverride===!0&&V!==null&&(Ge=V),ye.layers.test(K.layers)&&Cc(ye,U,K,Ae,Ge,Be)}}function Cc(w,U,K,V,X,xe){N!==null&&X.isNodeMaterial&&N.setObject(w,X),w.onBeforeRender(P,U,K,V,X,xe),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(P,U,K,V,w,xe),X.transparent===!0&&X.side===fn&&X.forceSinglePass===!1?(X.side=Zt,X.needsUpdate=!0,P.renderBufferDirect(K,U,V,X,w,xe),X.side=Ri,X.needsUpdate=!0,P.renderBufferDirect(K,U,V,X,w,xe),X.side=fn):P.renderBufferDirect(K,U,V,X,w,xe),w.onAfterRender(P,U,K,V,X,xe)}function Ic(w){let U=0;for(const K of w)K.texture!==null&&U++;return U}function Tr(w,U,K){U.isScene!==!0&&(U=ct);const V=G.get(w),X=S.state.lights,xe=S.state.shadowsArray,De=X.state.version,ye=Z.getParameters(w,X.state,xe,U,K,S.state.lightProbeGridArray),Ae=Z.getProgramCacheKey(ye);let Be=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;const Ge=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=A.get(w.envMap||V.environment,Ge),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",qe),Be=new Map,V.programs=Be,V.programVariants=new Map);let et=Be.get(Ae);if(et!==void 0){if(V.currentProgram===et&&V.lightsStateVersion===De)return Nc(w,ye),et}else ye.uniforms=Z.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,K,ye),w.onBeforeCompile(ye,P),et=Z.acquireProgram(ye,Ae),Be.set(Ae,et),V.uniforms=ye.uniforms;const Ue=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ue.clippingPlanes=ee.uniform),Nc(w,ye),V.needsLights=Ep(w),V.lightsStateVersion=De,V.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.sunLights.value=X.state.sun,Ue.sunLightShadows.value=X.state.sunShadow,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.sunShadowMatrix.value=X.state.sunShadowMatrix,Ue.sunShadowCascade.value=X.state.sunShadowCascade,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Ic(S.state.lightProbeGridArray),V.currentProgram=et,V.uniformsList=null,et}function vp(w,U,K,V,X){const xe=G.get(w),De=xe.currentProgram.id+","+V+","+X;let ye=xe.programVariants.get(De);return ye===void 0?(ye=Tr(w,U,K),xe.programVariants.set(De,ye)):(xe.currentProgram=ye,xe.uniformsList=null,xe.outputColorSpace=V,xe.toneMapping=X),ye}function Dc(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=ha.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Nc(w,U){const K=G.get(w);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function Sp(w,U,K,V,X){U.isScene!==!0&&(U=ct),J.resetTextureUnits();const xe=U.fog,De=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,ye=q===null?P.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:tt.workingColorSpace,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Be=A.get(V.envMap||De,Ae),Ge=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,et=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ue=!!K.morphAttributes.position,Je=!!K.morphAttributes.normal,St=!!K.morphAttributes.color;let pt=Wn;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(pt=P.toneMapping);const dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ft=dt!==void 0?dt.length:0,Ne=G.get(V),Ht=S.state.lights;if(Ve===!0&&(Ke===!0||w!==$)){const xt=w===$&&V.id===W;ee.setState(V,w,xt)}let at=!1,pi=!1;V.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Ht.state.version||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==Be||V.fog===!0&&Ne.fog!==xe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ee.numPlanes||Ne.numIntersection!==ee.numIntersection)||Ne.vertexAlphas!==Ge||Ne.vertexTangents!==et||Ne.morphTargets!==Ue||Ne.morphNormals!==Je||Ne.morphColors!==St||Ne.morphTargetsCount!==Ft||Ne.numLightProbeGrids!==Ic(S.state.lightProbeGridArray)?at=!0:(Ne.outputColorSpace!==ye||Ne.toneMapping!==pt)&&(pi=!0):(at=!0,Ne.__version=V.version);let Bt=Ne.currentProgram;(at===!0||pi===!0)&&(Bt=pi===!0?vp(V,U,X,ye,pt):Tr(V,U,X),N&&V.isNodeMaterial&&N.onUpdateProgram(V,Bt,Ne));let ps=!1,Zn=!1,mi=!1;const it=Bt.getUniforms(),Dt=Ne.uniforms;if(he.useProgram(Bt.program)&&(ps=!0,Zn=!0,mi=!0),V.id!==W&&(W=V.id,Zn=!0),ps||$!==w){he.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),it.setValue(F,"projectionMatrix",w.projectionMatrix),it.setValue(F,"viewMatrix",w.matrixWorldInverse);const Pt=it.map.cameraPosition;Pt!==void 0&&Pt.setValue(F,rt.setFromMatrixPosition(w.matrixWorld)),je.logarithmicDepthBuffer&&it.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&it.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),$!==w&&($=w,Zn=!0,mi=!0)}if(Ne.needsLights&&(Ht.state.sunShadowMap.length>0&&it.setValue(F,"sunShadowMap",Ht.state.sunShadowMap,J),Ht.state.directionalShadowMap.length>0&&it.setValue(F,"directionalShadowMap",Ht.state.directionalShadowMap,J),Ht.state.spotShadowMap.length>0&&it.setValue(F,"spotShadowMap",Ht.state.spotShadowMap,J),Ht.state.pointShadowMap.length>0&&it.setValue(F,"pointShadowMap",Ht.state.pointShadowMap,J)),X.isSkinnedMesh){it.setOptional(F,X,"bindMatrix"),it.setOptional(F,X,"bindMatrixInverse");const xt=X.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),it.setValue(F,"boneTexture",xt.boneTexture,J))}X.isBatchedMesh&&(it.setOptional(F,X,"batchingTexture"),it.setValue(F,"batchingTexture",X._matricesTexture,J),it.setOptional(F,X,"batchingIdTexture"),it.setValue(F,"batchingIdTexture",X._indirectTexture,J),it.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&it.setValue(F,"batchingColorTexture",X._colorsTexture,J));const on=K.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&D.update(X,K,Bt),(Zn||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,it.setValue(F,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Dt.envMapIntensity.value=U.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=WA()),Zn){if(it.setValue(F,"toneMappingExposure",P.toneMappingExposure),Ne.needsLights&&Mp(Dt,mi),xe&&V.fog===!0&&ue.refreshFogUniforms(Dt,xe),ue.refreshMaterialUniforms(Dt,V,se,pe,S.state.transmissionRenderTarget[w.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const xt=v;let Pt=0;for(const _n of S.state.lightProbeGridArray)_n.texture!==null&&(xt.textures[Pt]=_n.texture,xt.min[Pt]=_n.boundingBox.min,xt.max[Pt]=_n.boundingBox.max,xt.resolution[Pt]=_n.resolution,xt.intensity[Pt]=_n.intensity,Pt++);for(const _n in xt)xt[_n].length=Pt;Dt.probesSH.value=xt.textures,Dt.probesMin.value=xt.min,Dt.probesMax.value=xt.max,Dt.probesResolution.value=xt.resolution,Dt.probesIntensity.value=xt.intensity}ha.upload(F,Dc(Ne),Dt,J)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ha.upload(F,Dc(Ne),Dt,J),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&it.setValue(F,"center",X.center),it.setValue(F,"modelViewMatrix",X.modelViewMatrix),it.setValue(F,"normalMatrix",X.normalMatrix),it.setValue(F,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){const xt=V.uniformsGroups;for(let Pt=0,_n=xt.length;Pt<_n;Pt++){const Uc=xt[Pt];Me.update(Uc,Bt),Me.bind(Uc,Bt)}}return Bt}function Mp(w,U){w.ambientLightColor.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Ep(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(w,U,K){const V=G.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),G.get(w.texture).__webglTexture=U,G.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const K=G.get(w);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,K=0){q=w,H=U,B=K;let V=null,X=!1,xe=!1;if(w){const ye=G.get(w);if(ye.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(F.FRAMEBUFFER,ye.__webglFramebuffer),ie.copy(w.viewport),te.copy(w.scissor),we=w.scissorTest,he.viewport(ie),he.scissor(te),he.setScissorTest(we),W=-1;return}else if(ye.__webglFramebuffer===void 0)J.setupRenderTarget(w);else if(ye.__hasExternalTextures)J.rebindTextures(w,G.get(w.texture).__webglTexture,G.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ge=w.depthTexture;if(ye.__boundDepthTexture!==Ge){if(Ge!==null&&G.has(Ge)&&(w.width!==Ge.image.width||w.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(w)}}const Ae=w.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(xe=!0);const Be=G.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Be[U])?V=Be[U][K]:V=Be[U],X=!0):w.samples>0&&J.useMultisampledRTT(w)===!1?V=G.get(w).__webglMultisampledFramebuffer:Array.isArray(Be)?V=Be[K]:V=Be,ie.copy(w.viewport),te.copy(w.scissor),we=w.scissorTest}else ie.copy(Ce).multiplyScalar(se).round(),te.copy(_e).multiplyScalar(se).round(),we=Se;if(K!==0&&(V=L),he.bindFramebuffer(F.FRAMEBUFFER,V)&&he.drawBuffers(w,V),he.viewport(ie),he.scissor(te),he.setScissorTest(we),X){const ye=G.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ye.__webglTexture,K)}else if(xe){const ye=U;for(let Ae=0;Ae<w.textures.length;Ae++){const Be=G.get(w.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,Be.__webglTexture,K,ye)}}else if(w!==null&&K!==0){const ye=G.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ye.__webglTexture,K)}W=-1};function Oc(w){const U=G.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=je.textureFormatReadable(w.format),U.__typeReadable=je.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,K,V,X,xe,De,ye=0){if(!(w&&w.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=G.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){const Be=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);try{const Ge=w.textures[ye],et=Ge.format,Ue=Ge.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ye);const Je=Oc(Ge);if(Je.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&K>=0&&K<=w.height-X&&F.readPixels(U,K,V,X,fe.convert(et),fe.convert(Ue),xe)}finally{he.bindFramebuffer(F.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(w,U,K,V,X,xe,De,ye=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=G.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(U>=0&&U<=w.width-V&&K>=0&&K<=w.height-X){const Be=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);const Ge=w.textures[ye],et=Ge.format,Ue=Ge.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ye);const Je=Oc(Ge);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const St=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.bufferData(F.PIXEL_PACK_BUFFER,xe.byteLength,F.STREAM_READ),F.readPixels(U,K,V,X,fe.convert(et),fe.convert(Ue),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(F.READ_FRAMEBUFFER,Be);const pt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Lv(F,pt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(St),F.deleteSync(pt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,K=0){const V=Math.pow(2,-K),X=Math.floor(w.image.width*V),xe=Math.floor(w.image.height*V),De=U!==null?U.x:0,ye=U!==null?U.y:0;J.setTexture2D(w,0),he.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,De,ye,X,xe),he.unbindTexture()},this.copyTextureToTexture=function(w,U,K=null,V=null,X=0,xe=0){let De,ye,Ae,Be,Ge,et,Ue,Je,St;const pt=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(K!==null)De=K.max.x-K.min.x,ye=K.max.y-K.min.y,Ae=K.isBox3?K.max.z-K.min.z:1,Be=K.min.x,Ge=K.min.y,et=K.isBox3?K.min.z:0;else{const it=Math.pow(2,-X);De=Math.floor(w.width*it),ye=Math.floor(w.height*it),w.isDataArrayTexture?Ae=pt.depth:w.isData3DTexture?Ae=Math.floor(pt.depth*it):Ae=1,Be=0,Ge=0,et=0}V!==null?(Ue=V.x,Je=V.y,St=V.z):(Ue=0,Je=0,St=0);const dt=fe.convert(U.format),Ft=fe.convert(U.type);let Ne;U.isData3DTexture?(J.setTexture3D(U,0),Ne=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(J.setTexture2DArray(U,0),Ne=F.TEXTURE_2D_ARRAY):(J.setTexture2D(U,0),Ne=F.TEXTURE_2D),he.activeTexture(F.TEXTURE0),he.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),he.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),he.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const Ht=he.getParameter(F.UNPACK_ROW_LENGTH),at=he.getParameter(F.UNPACK_IMAGE_HEIGHT),pi=he.getParameter(F.UNPACK_SKIP_PIXELS),Bt=he.getParameter(F.UNPACK_SKIP_ROWS),ps=he.getParameter(F.UNPACK_SKIP_IMAGES);he.pixelStorei(F.UNPACK_ROW_LENGTH,pt.width),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt.height),he.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),he.pixelStorei(F.UNPACK_SKIP_ROWS,Ge),he.pixelStorei(F.UNPACK_SKIP_IMAGES,et);const Zn=w.isDataArrayTexture||w.isData3DTexture,mi=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const it=G.get(w),Dt=G.get(U),on=G.get(it.__renderTarget),xt=G.get(Dt.__renderTarget);he.bindFramebuffer(F.READ_FRAMEBUFFER,on.__webglFramebuffer),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Pt=0;Pt<Ae;Pt++)Zn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,G.get(w).__webglTexture,X,et+Pt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,G.get(U).__webglTexture,xe,St+Pt)),F.blitFramebuffer(Be,Ge,Be+De,Ge+ye,Ue,Je,Ue+De,Je+ye,F.DEPTH_BUFFER_BIT,F.NEAREST);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||G.has(w)){const it=G.get(w),Dt=G.get(U);he.bindFramebuffer(F.READ_FRAMEBUFFER,I),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let on=0;on<Ae;on++)Zn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,it.__webglTexture,X,et+on):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,it.__webglTexture,X),mi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.__webglTexture,xe,St+on):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dt.__webglTexture,xe),X!==0?F.blitFramebuffer(Be,Ge,Be+De,Ge+ye,Ue,Je,Ue+De,Je+ye,F.COLOR_BUFFER_BIT,F.NEAREST):mi?F.copyTexSubImage3D(Ne,xe,Ue,Je,St+on,Be,Ge,De,ye):F.copyTexSubImage2D(Ne,xe,Ue,Je,Be,Ge,De,ye);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else mi?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ne,xe,Ue,Je,St,De,ye,Ae,dt,Ft,pt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Ne,xe,Ue,Je,St,pt.width,pt.height,Ae,dt,pt.data):F.texSubImage3D(Ne,xe,Ue,Je,St,De,ye,Ae,dt,Ft,pt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xe,Ue,Je,De,ye,dt,Ft,pt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xe,Ue,Je,pt.width,pt.height,dt,pt.data):F.texSubImage2D(F.TEXTURE_2D,xe,Ue,Je,De,ye,dt,Ft,pt);he.pixelStorei(F.UNPACK_ROW_LENGTH,Ht),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,at),he.pixelStorei(F.UNPACK_SKIP_PIXELS,pi),he.pixelStorei(F.UNPACK_SKIP_ROWS,Bt),he.pixelStorei(F.UNPACK_SKIP_IMAGES,ps),xe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Ne),he.unbindTexture()},this.initRenderTarget=function(w){G.get(w).__webglFramebuffer===void 0&&J.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?J.setTextureCube(w,0):w.isData3DTexture?J.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?J.setTexture2DArray(w,0):J.setTexture2D(w,0),he.unbindTexture()},this.resetState=function(){H=0,B=0,q=null,he.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),n.unpackColorSpace=tt._getUnpackColorSpace()}}const kh={type:"change"},bc={type:"start"},fp={type:"end"},Js=new zf,zh=new zn,YA=Math.cos(70*Ov.DEG2RAD),Lt=new z,qt=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wo=1e-6;class qA extends qS{constructor(e,n=null){super(e,n),this.state=lt.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:lr.ROTATE,MIDDLE:lr.DOLLY,RIGHT:lr.PAN},this.touches={ONE:rr.ROTATE,TWO:rr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new ci,this._lastTargetPosition=new z,this._quat=new ci().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gh,this._sphericalDelta=new gh,this._scale=1,this._panOffset=new z,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new z,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ZA.bind(this),this._onPointerDown=$A.bind(this),this._onPointerUp=KA.bind(this),this._onContextMenu=iw.bind(this),this._onMouseWheel=jA.bind(this),this._onKeyDown=ew.bind(this),this._onTouchStart=tw.bind(this),this._onTouchMove=nw.bind(this),this._onMouseDown=JA.bind(this),this._onMouseMove=QA.bind(this),this._interceptControlDown=rw.bind(this),this._interceptControlUp=sw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(kh),this.update(),this.state=lt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;Lt.copy(n).sub(this.target),Lt.applyQuaternion(this._quat),this._spherical.setFromVector3(Lt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=qt:i>Math.PI&&(i-=qt),r<-Math.PI?r+=qt:r>Math.PI&&(r-=qt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Lt.setFromSpherical(this._spherical),Lt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Lt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Js.origin.copy(this.object.position),Js.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Js.direction))<YA?this.object.lookAt(this.target):(zh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Js.intersectPlane(zh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Wo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wo||this._lastTargetPosition.distanceToSquared(this.target)>Wo?(this.dispatchEvent(kh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qt/60*this.autoRotateSpeed*e:qt/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Lt.setFromMatrixColumn(n,0),Lt.multiplyScalar(-e),this._panOffset.add(Lt)}_panUp(e,n){this.screenSpacePanning===!0?Lt.setFromMatrixColumn(n,1):(Lt.setFromMatrixColumn(n,0),Lt.crossVectors(this.object.up,Lt)),Lt.multiplyScalar(e),this._panOffset.add(Lt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Lt.copy(r).sub(this.target);let s=Lt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/n.clientHeight),this._rotateUp(qt*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/n.clientHeight),this._rotateUp(qt*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Re,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function $A(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ZA(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function KA(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fp),this.state=lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function JA(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case lr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=lt.DOLLY;break;case lr.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=lt.ROTATE}break;case lr.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(bc)}function QA(t){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function jA(t){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(t.preventDefault(),this.dispatchEvent(bc),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(fp))}function ew(t){this.enabled!==!1&&this._handleKeyDown(t)}function tw(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case rr.ROTATE:if(this.enableRotate===!1){this.state=lt.NONE;break}this._handleTouchStartRotate(t),this.state=lt.TOUCH_ROTATE;break;case rr.PAN:if(this.enablePan===!1){this.state=lt.NONE;break}this._handleTouchStartPan(t),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case rr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=lt.TOUCH_DOLLY_PAN;break;case rr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(bc)}function nw(t){switch(this._trackPointer(t),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=lt.NONE}}function iw(t){this.enabled!==!1&&t.preventDefault()}function rw(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sw(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function aw(t,e,n){const i=e/Math.max(t.box.w,t.box.h),r=t.layers.map(c=>c.index),s=Math.min(...r),a=Math.max(...r)-s,o=a?n*e:0;return{planes:t.layers.map((c,u)=>({layer:u,cx:(c.x+c.w/2-t.box.x-t.box.w/2)*i,cy:(t.box.y+t.box.h-c.y-c.h/2)*i,z:a?((c.index-s)/a-.5)*o:0,w:c.w*i,h:c.h*i})),width:t.box.w*i,height:t.box.h*i,depth:o}}const ow=t=>new ui({uniforms:{map:{value:t},grunge:{value:null},level:{value:0},place:{value:new He}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D map, grunge; uniform float level; uniform mat3 place; varying vec2 vUv;
		void main(){
			vec4 c = texture2D(map, vUv); if (c.a < 0.004) discard;
			vec4 g = texture2D(grunge, (place * vec3(vUv, 1.0)).xy);
			vec3 b = c.rgb / c.a, o = mix(2.0 * b * g.rgb, 1.0 - 2.0 * (1.0 - b) * (1.0 - g.rgb), step(0.5, b));
			gl_FragColor = vec4(mix(b, o, level * g.a) * c.a, c.a);
		}`,side:fn,transparent:!0,depthWrite:!1,blending:df,blendSrc:ff,blendDst:oc,premultipliedAlpha:!0}),lw=4,cw=1.4;function uw(t,e,n,i,r){const s=new XA({canvas:t,antialias:!0,alpha:!0});s.setPixelRatio(Math.min(2,devicePixelRatio)),s.xr.enabled=!0;const a=new Zv,o=new dn(32,1,.01,60),l=new qA(o,t);l.enableDamping=!0,l.enablePan=!1;const c=new Ei,u=new Ei;c.add(u),a.add(c);const f=new gn(new _r(1,1),new ua({transparent:!0,depthWrite:!1,toneMapped:!1}));f.rotation.x=-Math.PI/2,f.position.y=.001,f.renderOrder=-1e3,c.add(f);let h=null,d=null,m=.45,x=.5;const p=[];let g={grunge:!1,wiggle:!1,particles:!1,shadow:!0},y=null,b=[],v=0,E=null;const S=new Ei;u.add(S);const _=[];function T(G,J,A){if(g=G,y=J,A&&!E){const M=new Bo(A.picture);M.colorSpace=bn,M.flipY=!1,M.wrapS=M.wrapT=Ma,E={texture:M,width:A.picture.width,height:A.picture.height}}R(),I(384)}function R(){for(const G of _)S.remove(G),G.geometry.dispose(),G.material.dispose();if(_.length=0,b=[],!(!g.particles||!y||!d||!h)){b=ef(d,y.motes,nf(y.motes));for(const G of b){const J=new Sc(new $f(G.outline.map(([M,k])=>new Re(M*G.r,k*G.r)))),A=new gn(J,new ua({color:new st(G.grey,G.grey,G.grey),side:fn,toneMapped:!1,transparent:!0}));A.position.z=G.z,S.add(A),_.push(A)}}}const P=new He,C=new He,N=new He;function L(G){if(v=G,!h||!d)return;const J=Math.max(d.width,d.height),A=Math.floor(G*Wr),M=Math.floor(G/Xr);d.planes.forEach((k,ne)=>{const Z=h.layers[ne],ue=g.wiggle?Qd(Z.index,A):null,de=p[ne].material.uniforms;if(p[ne].position.set(k.cx+(ue?ue.x*J:0),k.cy+(ue?ue.y*J:0),k.z),de.level.value=g.grunge&&E&&y?y.grunge:0,de.level.value&&E){const[j,ee,me,Ie,D,Q]=jd(h.box,E,Z.index,M);C.set(Z.w,0,Z.x,0,-Z.h,Z.y+Z.h,0,0,1),P.set(j,me,D,ee,Ie,Q,0,0,1).invert(),N.set(1/E.width,0,.5,0,1/E.height,.5,0,0,1),de.place.value.copy(N).multiply(P).multiply(C),de.grunge.value=E.texture}}),b.forEach((k,ne)=>{const Z=tf(k,G%sn);_[ne].position.set(Z.x,Z.y,k.z),_[ne].scale.setScalar(Z.size)})}function I(G){if(f.visible=g.shadow&&Y!=="vr",!h||!d||!f.visible)return;const J=af(h,d,G),A=f.material;A.map?.dispose(),A.map=new Bo(J.canvas),A.needsUpdate=!0,f.scale.set(J.w,J.d,1),f.position.set(J.x+J.w/2,.001,J.z+J.d/2)}let O=!1,H=0;function B(G,J=!1){h&&(d=aw(h,G,x),d.planes.forEach((A,M)=>{p[M].position.set(A.cx,A.cy,A.z),p[M].scale.set(A.w,A.h,1)}),J?O=!0:(I(384),R()),L(v))}function q(){if(!d)return;const G=Math.hypot(d.width,d.height,d.depth)/2,J=Math.min(o.fov,2*Math.atan(Math.tan(o.fov*Math.PI/360)*o.aspect)*180/Math.PI)*Math.PI/360,A=G/Math.sin(J)*.92;l.target.set(0,d.height/2,0),o.position.set(A*.34,d.height/2+A*.12,A*.93),l.minDistance=A*.25,l.maxDistance=A*2.5,l.update()}function W(G){for(const J of p)u.remove(J),J.geometry.dispose(),J.material.uniforms.map.value.dispose(),J.material.dispose();p.length=0,h=G;for(const J of G.layers){const A=new Bo(J.canvas);A.colorSpace=bn,A.premultiplyAlpha=!0,A.anisotropy=8,A.generateMipmaps=!0,A.minFilter=Li;const M=new gn(new _r(1,1),ow(A));M.frustumCulled=!1,p.push(M),u.add(M)}B(m),q()}let $=x;function ie(G,J){m=G,x=$=J,B(m),s.xr.isPresenting||q()}const te=new z;function we(G){u.updateWorldMatrix(!0,!1);const J=u.worldToLocal(te.copy(G)).z;for(const A of p)A.renderOrder=-Math.abs(A.position.z-J);for(const A of _)A.renderOrder=-Math.abs(A.position.z-J)}let Y=null,re=null,le=!1,pe=!1,se=!1,ce=!1;const Le=new gn(new vc(.045,.055,48).rotateX(-Math.PI/2),new ua({color:16777215,toneMapped:!1}));Le.matrixAutoUpdate=!1,Le.visible=!1,a.add(Le);async function Ce(G){const J=G==="ar"?await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["local-floor"],optionalFeatures:["hit-test","dom-overlay"],domOverlay:{root:e}}):await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]});Y=G,le=pe=!1,re=null,se=!1,ce=!1,s.xr.setReferenceSpaceType("local-floor"),J.addEventListener("select",()=>{Y!=="ar"||!pe||_e.moved||(c.position.setFromMatrixPosition(Le.matrix),le||(s.xr.getCamera().getWorldPosition(te),c.rotation.y=Math.atan2(te.x-c.position.x,te.z-c.position.z)),le=!0,c.visible=!0,r(),i("Rodéalo. Arrastra para girarlo, toca la mesa para moverlo."))}),J.addEventListener("end",()=>{Y=null,re?.cancel?.(),re=null,Le.visible=!1,c.position.set(0,0,0),c.rotation.set(0,0,0),c.scale.setScalar(1),c.visible=!0,a.background=null,x=$,B(m),Qe(),q(),n(null)}),G==="ar"?(c.visible=!1,i("Mueve el móvil despacio hasta ver un círculo en la mesa y toca.")):(B(lw),c.position.set(0,0,-(d.depth/2+1.8)),a.background=new st(h.dark?1052690:16316922)),s.xr.setFoveation(0),await s.xr.setSession(J),n(G)}const _e={moved:!1,x:0,gap:0,scale:1},Se=new Map,be=()=>{const[G,J]=[...Se.values()];return Math.hypot(G.x-J.x,G.y-J.y)};e.addEventListener("pointerdown",G=>{G.target.closest("button, #mandos")||(Se.size||(_e.moved=!1),Se.set(G.pointerId,{x:G.clientX,y:G.clientY}),_e.x=G.clientX,Se.size===2&&(_e.gap=be(),_e.scale=c.scale.x,_e.moved=!0))}),e.addEventListener("pointermove",G=>{!Se.has(G.pointerId)||!le||(Se.set(G.pointerId,{x:G.clientX,y:G.clientY}),Se.size===2?(c.scale.setScalar(Math.min(12,Math.max(.1,_e.scale*be()/_e.gap))),r()):(_e.moved||Math.abs(G.clientX-_e.x)>10)&&(_e.moved=!0,c.rotation.y+=(G.clientX-_e.x)*.008,_e.x=G.clientX))});const ke={size:G=>c.scale.setScalar(G/m),sizeNow:()=>m*c.scale.x,spread:G=>{x=G,B(m,!0)},spreadNow:()=>x},Ve=G=>{Se.delete(G.pointerId);const J=[...Se.values()][0];J&&(_e.x=J.x)};e.addEventListener("pointerup",Ve),e.addEventListener("pointercancel",Ve),e.addEventListener("beforexrselect",G=>{G.target.closest("button, #mandos")&&G.preventDefault()});const Ke=new vt,Oe=new z,rt=new z;function nt(G,J){const A=G.session,M=[...A.inputSources].filter(Z=>Z.targetRayMode==="tracked-pointer"),k=M.find(Z=>Z.handedness==="right")??M[0];if(k&&!ce&&(ce=!0,se=!1,re?.cancel?.(),re=null),!se){se=!0;const Z=k?Promise.resolve(k.targetRaySpace):A.requestReferenceSpace("viewer"),ue=ce;Z.then(de=>A.requestHitTestSource?.({space:de})).then(de=>{ue===ce&&Y==="ar"?re=de??null:de?.cancel?.()}).catch(()=>{})}const ne=re&&G.getHitTestResults(re)[0]?.getPose(J);if(pe=!!ne,ne)Le.matrix.fromArray(ne.transform.matrix);else if(k){const Z=G.getPose(k.targetRaySpace,J);if(Z){Ke.fromArray(Z.transform.matrix),Oe.setFromMatrixPosition(Ke),rt.set(0,0,-1).transformDirection(Ke);const ue=(.75-Oe.y)/rt.y;ue>.1&&ue<4&&(pe=!0,Le.matrix.makeTranslation(Oe.addScaledVector(rt,ue)))}}Le.visible=pe&&(!le||ce)}function ct(G){for(const J of s.xr.getSession()?.inputSources??[]){const A=J.gamepad?.axes;if(!A)continue;const M=A[2]??0,k=A[3]??0;if(J.handedness==="left"){Math.abs(k)>.2&&ke.spread(Math.min(3,Math.max(0,x-k*G*.8)));continue}Math.abs(M)>.2&&Math.abs(M)>Math.abs(k)?c.rotation.y+=M*G*1.5:Math.abs(k)>.2&&c.scale.setScalar(Math.min(12,Math.max(.1,c.scale.x*Math.exp(-k*G))))}}const _t=new z,ft=new z;function F(G){for(const J of s.xr.getSession()?.inputSources??[]){const A=J.gamepad?.axes;if(!A)continue;const M=A[2]??A[0]??0,k=A[3]??A[1]??0;if(J.handedness==="right"){ut(Math.abs(M)>.2?M*G*1.2:0);continue}Math.hypot(M,k)<.15||(s.xr.getCamera().getWorldDirection(ft),ft.y=0,ft.normalize(),_t.set(-ft.z,0,ft.x).multiplyScalar(M).addScaledVector(ft,-k).multiplyScalar(cw*G),c.position.sub(_t))}}function ut(G){G&&(s.xr.getCamera().getWorldPosition(te),c.position.sub(te).applyAxisAngle(Cn.DEFAULT_UP,G).add(te),c.position.y=0,c.rotation.y+=G)}function Qe(){if(s.xr.isPresenting)return;const G=t.clientWidth,J=t.clientHeight;!G||!J||(s.setSize(G,J,!1),o.aspect=G/J,o.updateProjectionMatrix())}new ResizeObserver(()=>{Qe(),s.xr.isPresenting||q()}).observe(t);const je=new z;let he=0;function ge(G=0,J){const A=Math.min(.1,(G-he)/1e3);if(he=G,L(G/1e3),O&&G-H>160&&(O=!1,H=G,I(192)),J&&Y){const M=s.xr.getReferenceSpace(),k=J.getViewerPose(M);Y==="ar"&&(nt(J,M),ce&&le&&ct(A)),Y==="vr"&&F(A),k&&we(je.set(k.transform.position.x,k.transform.position.y,k.transform.position.z))}else l.update(),we(o.position);s.render(a,o)}return s.setAnimationLoop(ge),Qe(),{setScene:W,setSize:ie,setFx:T,live:ke,animate:L,start:Ce,stop:()=>s.xr.getSession()?.end(),layout:()=>d,camera:o,controls:l,meshes:p,diorama:c,draw:ge,renderer:s}}const hw=t=>t==="ejemplo"?"https://diorame.dumaker.com/examples/diorame_onboarding.dior":`https://diorame.dumaker.com/viewer/${t}.json`,dw="https://diorame.dumaker.com/viewer/grunge.webp",Rt=t=>document.getElementById(t),Gh=Rt("espera"),qn=Rt("ar"),bi=Rt("vr"),Vr=Rt("nota"),yr=Rt("guardar"),Jr=Rt("lado"),Ia=Rt("fondo"),Hh=Rt("capa"),Kt=uw(Rt("vista"),Hh,t=>{Hh.hidden=t!=="ar"},t=>{Rt("pista").textContent=t},()=>gw());Rt("salir").onclick=()=>Kt.stop();const Qr=document.createElement("a").relList.supports?.("ar")??!1,Va=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,fw=Va&&!Qr;let vr=null,Ni=null,Si=0,os="",hi=null;const Xo=matchMedia("(prefers-reduced-motion: reduce)").matches,Tn={grunge:!Xo,wiggle:!Xo,particles:!Xo,shadow:!0};let Vh=null;const Tc=()=>!Tn.grunge||!hi?Promise.resolve(null):(Vh??=pw().catch(()=>(Vh=null,null))).then(t=>t&&{...t,level:hi.grunge});async function pw(){const t=new Image;t.crossOrigin="anonymous",t.src=dw,await new Promise((i,r)=>{t.onload=i,t.onerror=r,setTimeout(r,8e3)});const e=document.createElement("canvas"),n=2048/t.width;return e.width=2048,e.height=Math.round(t.height*n),e.getContext("2d").drawImage(t,0,0,e.width,e.height),{picture:e,level:0}}const sr=t=>{Gh.textContent=t,Gh.hidden=!t};async function pp(t,e){const n=++Si;sr("Abriendo el dibujo…"),qn.disabled=bi.disabled=!0;try{const i=await Ay(await t);if(n!==Si)return;sr("Recortando las capas…");const r=await Jd(i);if(n!==Si)return;vr=r,Ni=null,hi=Iy(i),Kt.setSize(Number(Jr.value)/100,Number(Ia.value)/100),Kt.setScene(r),bi.disabled=!1;const s=await Tc();if(n!==Si)return;if(Kt.setFx(Tn,hi,s),Va){if(!await mp(n))return}else qn.disabled=!1;document.title=`${e} · tu dibujo sobre la mesa`,sr("")}catch(i){if(n!==Si)return;console.error(i),sr(i.message==="vacío"?"Este dibujo no tiene ninguna capa visible.":"No se ha podido abrir. ¿Es un archivo .dior?")}}async function mp(t){sr("Preparándolo para la mesa…"),qn.disabled=yr.disabled=!0,Ni=null;const e=[],n=await Tc();for(const i of vr.layers)if(e.push(await sf(i,vr.box,n)),t!==Si)return!1;return Ni=e,await Wa(),!0}let Wh=0;async function Wa(){if(!Ni)return;const t=++Wh;qn.disabled=yr.disabled=!0;const e=Kt.layout(),n=vr,i=await hf(Ni,e,{wiggle:Tn.wiggle,layerIndex:r=>n.layers[r].index,motes:Tn.particles?ef(e,hi.motes,nf(hi.motes)):[],buttons:jr.getAttribute("aria-pressed")==="true"&&e.planes.length>1&&e.depth>0,shadow:Tn.shadow?r=>af(n,lf(e,r),512):null});t===Wh&&(URL.revokeObjectURL(os),os=URL.createObjectURL(i),qn.disabled=yr.disabled=!1)}function mw(){const t=document.createElement("a");t.rel="ar",t.href=os,t.download="diorama.usdz",t.append(document.createElement("img")),t.style.display="none",document.body.append(t),t.click(),setTimeout(()=>t.remove(),1e3)}const jr=Rt("mandos-mesa");jr.onclick=()=>{jr.setAttribute("aria-pressed",String(jr.getAttribute("aria-pressed")!=="true")),Wa()};for(const t of document.querySelectorAll("[data-fx]")){const e=t.dataset.fx;t.setAttribute("aria-pressed",String(Tn[e])),t.onclick=async()=>{Tn[e]=!Tn[e],t.setAttribute("aria-pressed",String(Tn[e])),!(!vr||!hi)&&(Kt.setFx(Tn,hi,await Tc()),(Ni||Va)&&(e==="grunge"?await mp(++Si)&&sr(""):await Wa()))}}const Vl=Rt("ar-lado"),Wl=Rt("ar-fondo");function gw(){Vl.value=String(Kt.live.sizeNow()*100),Wl.value=String(Kt.live.spreadNow()*100)}Vl.oninput=()=>Kt.live.size(Number(Vl.value)/100);Wl.oninput=()=>Kt.live.spread(Number(Wl.value)/100);const Xh=t=>t>=100?`${(t/100).toFixed(2).replace(".",",")} m`:`${t} cm`;let Yh=0;function gp(){Rt("lado-v").textContent=Xh(Number(Jr.value)),Rt("fondo-v").textContent=Xh(Math.round(Number(Jr.value)*Number(Ia.value)/100)),Kt.setSize(Number(Jr.value)/100,Number(Ia.value)/100),Ni&&(qn.disabled=yr.disabled=!0,clearTimeout(Yh),Yh=window.setTimeout(Wa,250))}Jr.oninput=Ia.oninput=gp;gp();yr.onclick=async()=>{const t=new File([await(await fetch(os)).blob()],"diorama.usdz",{type:"model/vnd.usdz+zip"});if(navigator.canShare?.({files:[t]})){await navigator.share({files:[t]}).catch(()=>{});return}const e=document.createElement("a");e.href=os,e.download="diorama.usdz",document.body.append(e),e.click(),e.remove()};Rt("copiar").onclick=async t=>{const e=t.currentTarget;try{await navigator.clipboard.writeText(location.href),e.textContent="Copiada"}catch{e.textContent=location.host+location.pathname}};qn.onclick=()=>Qr?mw():Kt.start("ar").catch(_p);bi.onclick=()=>Kt.start("vr").catch(_p);function _p(t){console.error(t),Vr.textContent=`No se ha podido abrir la cámara (${t.name}). Mira si el navegador tiene permiso para usarla.`}const Da=[...document.querySelectorAll("[data-escena]")],xp=t=>Da.forEach(e=>e.setAttribute("aria-pressed",String(e===t)));for(const t of Da)t.onclick=()=>{xp(t),pp(fetch(hw(t.dataset.escena)).then(e=>{if(!e.ok)throw new Error(String(e.status));return e.arrayBuffer()}),t.textContent)};Rt("archivo").onchange=t=>{const e=t.target.files?.[0];e&&(xp(null),pp(e.arrayBuffer(),e.name.replace(/\.dior(\.json)?$|\.json$/i,"")),t.target.value="")};(async()=>{const t=i=>navigator.xr?.isSessionSupported(i).catch(()=>!1)??Promise.resolve(!1),[e,n]=await Promise.all([Qr?!1:t("immersive-ar"),t("immersive-vr")]);qn.hidden=!(Qr||e),bi.hidden=!n,n&&matchMedia("(pointer: coarse)").matches&&/Android.*Mobile/.test(navigator.userAgent)&&!/Quest|OculusBrowser/.test(navigator.userAgent)&&(bi.hidden=!0),qn.hidden&&bi.hidden&&(Vr.textContent=isSecureContext?"Abre esta misma página en el iPad o en el móvil para ponerlo en la mesa. Aquí puedes rodearlo con el ratón.":"Esta dirección no es segura (https) y el navegador no deja usar la cámara."),jr.hidden=!Va,Qr&&(Vr.textContent="En la mesa: pellizca para el tamaño y toca la pastilla blanca para separar las capas. Si solo lo ves en 3D, pulsa AR arriba."),fw&&(Rt("safari").hidden=yr.hidden=!1,Rt("ir-safari").href=`x-safari-${location.href}`,Vr.textContent="Este navegador no deja poner cosas en la mesa: en el iPad y el iPhone solo lo hace Safari. Si el botón no te lleva, copia la dirección y pégala allí."),bi.hidden||(Vr.textContent="En la mesa: apunta con el mando derecho y aprieta el gatillo. Su palanca gira el dibujo y cambia el tamaño; la izquierda separa las capas. Dentro: la palanca izquierda anda y la derecha gira.")})();const _w=Da.find(t=>t.dataset.escena===new URLSearchParams(location.search).get("dibujo"))??Da[0];_w.click();Object.assign(window,{__ar:{stage:Kt,buildUsdz:hf,filesOf:sf,bakeForAr:Jd,scene:()=>vr}});
