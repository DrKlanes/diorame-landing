(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const Up=2048,Fp=10,rd="diorame:image-decoded",el=new Map;function sd(t,e){const n=el.get(t);if(n&&n.src===e.src)return n;const i=new Image,r={src:e.src,img:i,ready:!1,done:Promise.resolve()};return r.done=new Promise(s=>{i.onload=()=>{if(Math.max(i.naturalWidth,i.naturalHeight)>Up){s();return}const a=()=>{r.ready=!0,typeof window<"u"&&window.dispatchEvent(new Event(rd)),s()};i.decode?i.decode().then(a,a):a()},i.onerror=()=>s()}),i.src=e.src,el.set(t,r),r}function Bp(t,e){if(!e)return null;const n=sd(t,e);return n.ready?n.img:null}function kp(t){const e=el.get(t);return e?.ready?e.img:null}function zp(t){return t?Promise.all(Object.entries(t).map(([e,n])=>sd(e,n).done)).then(()=>{}):Promise.resolve()}const Gp=""+new URL("inter-latin-700-normal-Yt3aPRUw.woff2",import.meta.url).href,Hp=""+new URL("courier-prime-latin-700-normal-D1YCjmaD.woff2",import.meta.url).href,Vp=""+new URL("cinzel-latin-700-normal-Dkw14w9r.woff2",import.meta.url).href,Wp=""+new URL("bangers-latin-400-normal-DeHY8Ncq.woff2",import.meta.url).href,Xp=""+new URL("inknut-antiqua-latin-700-normal-CzrtjrSc.woff2",import.meta.url).href,Yp=4e-4,qp=1.5,Zp=8,$p=8,rn=1e4,Aa=50,tc=[{hex:"#000000",nameKey:"palette.color.black",isDark:!0},{hex:"#2f2f30",nameKey:"palette.color.charcoal",isDark:!0},{hex:"#d0ddd9",nameKey:"palette.color.silver",isDark:!1},{hex:"#FFFFFF",nameKey:"palette.color.white",isDark:!1},{hex:"#2B5735",nameKey:"palette.color.forest",isDark:!0},{hex:"#3E7A66",nameKey:"palette.color.pine",isDark:!0},{hex:"#42AA6C",nameKey:"palette.color.sage",isDark:!1},{hex:"#6FD452",nameKey:"palette.color.lime",isDark:!1},{hex:"#8BF989",nameKey:"palette.color.mint",isDark:!1},{hex:"#223d57",nameKey:"palette.color.navy",isDark:!0},{hex:"#4261a1",nameKey:"palette.color.cobalt",isDark:!0},{hex:"#387fba",nameKey:"palette.color.blue",isDark:!1},{hex:"#5ba3d3",nameKey:"palette.color.sky",isDark:!1},{hex:"#8bcfd0",nameKey:"palette.color.teal",isDark:!1},{hex:"#80355b",nameKey:"palette.color.plum",isDark:!0},{hex:"#8569cd",nameKey:"palette.color.lavender",isDark:!1},{hex:"#bd301e",nameKey:"palette.color.brick",isDark:!0},{hex:"#e73d3d",nameKey:"palette.color.red",isDark:!1},{hex:"#E66FB1",nameKey:"palette.color.rose",isDark:!1},{hex:"#F2BDC1",nameKey:"palette.color.blush",isDark:!1},{hex:"#BD9357",nameKey:"palette.color.sand",isDark:!1},{hex:"#ed8d51",nameKey:"palette.color.peach",isDark:!1},{hex:"#F5DB6A",nameKey:"palette.color.butter",isDark:!1},{hex:"#FDEAC9",nameKey:"palette.color.cream",isDark:!1}],nc=[{hex:"#120F16",nameKey:"palette.colorAlt.black",isDark:!0},{hex:"#2A2F38",nameKey:"palette.colorAlt.darkGrey",isDark:!0},{hex:"#D0D0C8",nameKey:"palette.colorAlt.lightGrey",isDark:!1},{hex:"#F2F0EA",nameKey:"palette.colorAlt.offWhite",isDark:!1},{hex:"#2F3D1E",nameKey:"palette.colorAlt.darkGreen",isDark:!0},{hex:"#355A1E",nameKey:"palette.colorAlt.green",isDark:!0},{hex:"#6E7B3F",nameKey:"palette.colorAlt.olive",isDark:!1},{hex:"#9DBA7A",nameKey:"palette.colorAlt.lightGreen",isDark:!1},{hex:"#c0af8a",nameKey:"palette.colorAlt.beige",isDark:!1},{hex:"#27454A",nameKey:"palette.colorAlt.darkTeal",isDark:!0},{hex:"#4E5F78",nameKey:"palette.colorAlt.blueGrey",isDark:!0},{hex:"#5F7FA6",nameKey:"palette.colorAlt.blue",isDark:!1},{hex:"#5C8F8C",nameKey:"palette.colorAlt.teal",isDark:!1},{hex:"#8FA9C4",nameKey:"palette.colorAlt.lightBlue",isDark:!1},{hex:"#422c50",nameKey:"palette.colorAlt.darkPurple",isDark:!0},{hex:"#7476db",nameKey:"palette.colorAlt.greyBlue",isDark:!1},{hex:"#661e40",nameKey:"palette.colorAlt.darkMaroon",isDark:!0},{hex:"#a53729",nameKey:"palette.colorAlt.rust",isDark:!0},{hex:"#C94A4A",nameKey:"palette.colorAlt.red",isDark:!1},{hex:"#dabec4",nameKey:"palette.colorAlt.pink",isDark:!1},{hex:"#8A5231",nameKey:"palette.colorAlt.brown",isDark:!0},{hex:"#D07A2D",nameKey:"palette.colorAlt.orange",isDark:!1},{hex:"#C2B84D",nameKey:"palette.colorAlt.yellowGreen",isDark:!1},{hex:"#e9dd71",nameKey:"palette.colorAlt.yellow",isDark:!1}],Ut={angle:90,intensity:.2,gradType:"solid"};[...tc.filter(t=>t.isDark).map(t=>t.hex),...nc.filter(t=>t.isDark).map(t=>t.hex)];new Map([...tc.map(t=>[t.hex,t.nameKey]),...nc.map(t=>[t.hex,t.nameKey])]);const ys=tc.map(t=>t.hex),qa=nc.map(t=>t.hex),Ie=150,Pr=10,qc=50;function ad(t,e){const n=e*-Ie;return!t.shapes.some(i=>i.zIndex===n&&!i.isEraser)}function ic(t){const e=[];for(let n=0;n<t.totalLayers;n++)!ad(t,n)&&!t.hiddenLayers.includes(n)&&!t.locked3DLayers.includes(n)&&e.push(n);return e}function Kp(t){const e=ic(t);if(e.length===0)return{prev:null,next:null};const n=t.currentLayerIndex,i=e.indexOf(n);if(i!==-1)return{prev:i>0?e[i-1]:null,next:i<e.length-1?e[i+1]:null};let r=null,s=null;for(const a of e)if(a<n)r=a;else if(a>n){s=a;break}return{prev:r,next:s}}const vs=t=>{if(t.textMatrix)return t.textMatrix;const e=t.rotation||0;return[Math.cos(e),Math.sin(e),-Math.sin(e),Math.cos(e)]},od=t=>({textMatrix:t,rotation:Math.atan2(t[1],t[0])}),rc=(t,e)=>{const n=t.fontSize||40;if(!e.nonUniform&&!t.textMatrix)return{fontSize:n*e.scale,rotation:(t.rotation||0)+e.rotation};const[i,r,s,a]=vs(t),o=Math.cos(e.rotation),l=Math.sin(e.rotation),c=e.nonUniform?e.sx:1,u=e.nonUniform?e.sy:1,f=c*o,h=-c*l,d=u*l,p=u*o;return{fontSize:e.nonUniform?n:n*e.scale,...od([f*i+h*r,d*i+p*r,f*s+h*a,d*s+p*a])}},Jp=(t,e)=>{const[n,i,r,s]=vs(t);return od(e==="horizontal"?[-n,i,-r,s]:[n,-i,r,-s])},ld=1,cd=70,Qp=(t,e=20)=>{if(t.length<2)return t;const n=[],i=[],r=t.length;for(let s=0;s<r;s++){const a=t[s];let o=0,l=0;if(s===0){const x=t[s+1];o=x.x-a.x,l=x.y-a.y}else if(s===r-1){const x=t[s-1];o=a.x-x.x,l=a.y-x.y}else{const x=t[s-1],m=t[s+1];o=m.x-x.x,l=m.y-x.y}const c=Math.hypot(o,l);if(c===0)continue;const u=-l/c,f=o/c,h=s/(r-1),d=Math.sin(h*Math.PI),p=e/2*d;n.push({x:a.x+u*p,y:a.y+f*p}),i.push({x:a.x-u*p,y:a.y-f*p})}return[...n,...i.reverse()]},jp=(t,e=20)=>{if(t.length<2)return t;const n=[],i=Math.max(e/4,2);for(let f=0;f<t.length-1;f++){const h=t[f],d=t[f+1],p=d.x-h.x,x=d.y-h.y,m=Math.hypot(p,x);if(n.push(h),m>i){const g=Math.ceil(m/i);for(let y=1;y<g;y++){const M=y/g;n.push({x:h.x+p*M,y:h.y+x*M})}}}n.push(t[t.length-1]);let r=[...n];const s=3,a=.3;for(let f=0;f<s;f++){const h=[];for(let d=0;d<r.length;d++)if(d===0||d===r.length-1)h.push(r[d]);else{const p=r[d-1],x=r[d],m=r[d+1];h.push({x:x.x*(1-a)+(p.x+m.x)*a*.5,y:x.y*(1-a)+(p.y+m.y)*a*.5})}r=h}const o=[],l=[],c=r.length,u=e/2;for(let f=0;f<c;f++){const h=r[f];let d=0,p=0;if(f===0&&c>1){const y=r[f+1];d=y.x-h.x,p=y.y-h.y}else if(f>0){const y=r[f-1];d=h.x-y.x,p=h.y-y.y}const x=Math.hypot(d,p);if(x===0)continue;const m=-p/x,g=d/x;o.push({x:h.x+m*u,y:h.y+g*u}),l.push({x:h.x-m*u,y:h.y-g*u})}return[...o,...l.reverse()]},ud=t=>(t=t+2654435769|0,t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^t>>>16)>>>0),wa=(t,e)=>ud(t^e*2654435761)/4294967295*2-1,Vi=(t,e)=>{const n=Math.floor(e),i=e-n,r=wa(t,n),s=wa(t,n+1),a=i*i*(3-2*i);return r+(s-r)*a},tl=t=>{if(t.length===0)return 0;const e=t[0],n=t[Math.min(1,t.length-1)],i=t[t.length-1];return ud(Math.round(e.x*100)^Math.round(e.y*73)^Math.round(n.x*51)^Math.round(i.y*37)^t.length*7919)},em=(t,e,n,i,r)=>{const s=Math.hypot(n.x-e.x,n.y-e.y);(!t||Math.hypot(e.x-t.x,e.y-t.y)<1e-6)&&(t={x:2*e.x-n.x,y:2*e.y-n.y}),(!i||Math.hypot(i.x-n.x,i.y-n.y)<1e-6)&&(i={x:2*n.x-e.x,y:2*n.y-e.y});const a=Math.sqrt(Math.hypot(e.x-t.x,e.y-t.y)),o=a+Math.sqrt(s),l=o+Math.sqrt(Math.hypot(i.x-n.x,i.y-n.y)),c=a+(o-a)*r,u=(m,g,y,M)=>{const v=(c-y)/(M-y);return{x:m.x+(g.x-m.x)*v,y:m.y+(g.y-m.y)*v}},f=u(t,e,0,a),h=u(e,n,a,o),d=u(n,i,o,l),p=u(f,h,0,o),x=u(h,d,a,l);return u(p,x,a,o)},tm=(t,e)=>{const n=[];for(let i=0;i<t.length-1;i++){const r=t[i],s=t[i+1],a=s.x-r.x,o=s.y-r.y,l=Math.hypot(a,o);if(n.push(r),l>e){const c=Math.ceil(l/e);for(let u=1;u<c;u++)n.push(em(t[i-1],r,s,t[i+2],u/c))}}return n.push(t[t.length-1]),n},nm=(t,e)=>{const n=new Array(t.length);n[0]=t[0],n[t.length-1]=t[t.length-1];for(let i=1;i<t.length-1;i++){const r=t[i-1],s=t[i],a=t[i+1];n[i]={x:s.x*(1-e)+(r.x+a.x)*e*.5,y:s.y*(1-e)+(r.y+a.y)*e*.5}}return n},hd=t=>tl(t),dd=(t,e=20,n,i)=>{if(t.length<2)return t;if(i){const m=g=>({x:-g.x,y:g.y});return dd(t.map(m),e,n??tl(t)).map(m)}const r=n??tl(t),s=Math.max(e/5,1.5);let a=tm(t,s);for(let m=0;m<3;m++)a=nm(a,.3);const o=e*.1,l=.05;for(let m=1;m<a.length-1;m++){const g=a[m-1],y=a[Math.min(m+1,a.length-1)],M=y.x-g.x,v=y.y-g.y,T=Math.hypot(M,v);if(T===0)continue;const S=-v/T,_=M/T,b=wa(r,Math.round(m*l*1e3))+.5*wa(r+9991,Math.round(m*l*2e3));a[m]={x:a[m].x+S*b*o,y:a[m].y+_*b*o}}const c=new Array(a.length);c[0]=0;for(let m=1;m<a.length;m++){const g=a[m].x-a[m-1].x,y=a[m].y-a[m-1].y;c[m]=c[m-1]+Math.hypot(g,y)}c[a.length-1];const u=e/2,f=[],h=[];for(let m=0;m<a.length;m++){const g=a[m];let y=0,M=0;m===0?(y=a[1].x-g.x,M=a[1].y-g.y):m===a.length-1?(y=g.x-a[m-1].x,M=g.y-a[m-1].y):(y=a[m+1].x-a[m-1].x,M=a[m+1].y-a[m-1].y);const v=Math.hypot(y,M);if(v===0)continue;const T=-M/v,S=y/v,_=c[m]/(e*4),b=1+.22*Vi(r+4441,_)+.1*Vi(r+5557,_*2.2),w=u*b,R=Math.max(e*5,35),L=c[m]/R,I=1+.15*Vi(r+7727,L)+.08*Vi(r+1123,L*2.5),C=1+.15*Vi(r+8839,L+.5)+.08*Vi(r+2237,L*2.5+.5);f.push({x:g.x+T*w*I,y:g.y+S*w*I}),h.push({x:g.x-T*w*C,y:g.y-S*w*C})}const d=8,p=[],x=[];if(f.length>0&&h.length>0){const m=h[0],g=f[0],y=a[0],M={x:a[1].x-y.x,y:a[1].y-y.y},v=Math.hypot(M.x,M.y)||1,T=M.x/v,S=M.y/v,_=(g.x+m.x)/2,b=(g.y+m.y)/2,w=Math.hypot(g.x-m.x,g.y-m.y)/2,R=g.x-_,L=g.y-b,I=-T*w,C=-S*w;for(let de=1;de<d;de++){const Be=Math.PI*(1-de/d);p.push({x:_+R*Math.cos(Be)+I*Math.sin(Be),y:b+L*Math.cos(Be)+C*Math.sin(Be)})}const N=f[f.length-1],U=h[h.length-1],V=a[a.length-1],k=Math.max(0,a.length-2),X={x:V.x-a[k].x,y:V.y-a[k].y},H=Math.hypot(X.x,X.y)||1,q=X.x/H,ie=X.y/H,ne=(N.x+U.x)/2,Pe=(N.y+U.y)/2,Z=Math.hypot(N.x-U.x,N.y-U.y)/2,le=N.x-ne,ce=N.y-Pe,me=q*Z,se=ie*Z;for(let de=1;de<d;de++){const Be=Math.PI*(de/d);x.push({x:ne+le*Math.cos(Be)+me*Math.sin(Be),y:Pe+ce*Math.cos(Be)+se*Math.sin(Be)})}}return[...p,...f,...x,...h.reverse()]},im=(t,e,n,i,r)=>t==="tapered"?Qp(e,n):t==="ink"?dd(e,n,i,r):jp(e,n),Za=t=>!!t.originalPoints&&t.originalPoints.length>0,di=t=>t.brushMode==="ink"&&t.inkSeed===void 0&&Za(t)?{...t,inkSeed:hd(t.originalPoints)}:t;function Cn(t,e,n){const i=e*-Ie;let r;for(const s of t)if(!(s.zIndex!==i||!Za(s)||s.brushThickness===void 0)){if(n&&s.brushThickness===n.thickness&&(s.brushMode??n.mode)===n.mode)return n;r=s}return r?{thickness:r.brushThickness,mode:r.brushMode??n?.mode??"tapered"}:n}function fd(t,e){const n=t.totalLayers===e.totalLayers&&rm(t.shapes,e.shapes),i={};for(let r=0;r<e.totalLayers;r++){const s=e.layerBrushSettings[r],a=n&&t.layerBrushSettings[r]||s;let o=Cn(e.shapes,r,a);o!==a&&s&&s!==a&&(o=Cn(e.shapes,r,s)),o&&(i[r]=o)}return i}function rm(t,e){const n=new Map;for(const i of t)i.id&&n.set(i.id,i.zIndex);for(const i of e){if(!i.id)continue;const r=n.get(i.id);if(r!==void 0&&r!==i.zIndex)return!1}return!0}const sm=t=>t<1?Math.max(.1,Math.round(t*10)/10):Math.round(t);function Zc(t,e){const n=e*-Ie;let i=1/0,r=-1/0;for(const s of t){if(s.zIndex!==n||!Za(s)||s.brushThickness===void 0)continue;const a=sm(s.brushThickness);a<i&&(i=a),a>r&&(r=a)}return r===-1/0?null:{min:i,max:r,mixed:i!==r}}function am(t,e){const n=e*-Ie;let i=1/0,r=-1/0;for(const s of t)s.zIndex!==n||!Za(s)||s.brushThickness===void 0||(s.brushThickness<i&&(i=s.brushThickness),s.brushThickness>r&&(r=s.brushThickness));return r===-1/0?{kMin:1,kMax:1}:{kMin:Math.min(1,Math.ceil(ld/i*10-1e-9)/10),kMax:Math.max(1,Math.floor(cd/r*10+1e-9)/10)}}const ni=t=>t*-Ie,$c=t=>Math.round(t.zIndex/-Ie),om=t=>{const e=t.currentLayerIndex;return e>0&&!ad(t,e)&&!t.hiddenLayers.includes(e)&&!t.hiddenLayers.includes(e-1)&&!t.textSession.isActive&&!t.isDrawing&&!(t.isAnimationMode&&t.isAnimationPlaying)},Kc=(t,e,n)=>(rn+e-n)/(rn+t-n),Jc=(t,e,n)=>{const i=di(t),r=a=>({...a,x:a.x*n,y:a.y*n}),s={...i,zIndex:e,points:i.points.map(r)};return i.originalPoints&&(s.originalPoints=i.originalPoints.map(r)),i.eraserPolygon&&(s.eraserPolygon=i.eraserPolygon.map(r)),i.brushThickness!==void 0&&(s.brushThickness=i.brushThickness*n),i.type==="text"&&Object.assign(s,rc(i,{rotation:0,scale:n,sx:n,sy:n,nonUniform:!0})),s},Nr=(t,e)=>{const n={};for(const i of Object.keys(t)){const r=Number(i);r!==e&&(n[r>e?r-1:r]=t[r])}return n},Qc=(t,e)=>t.filter(n=>n!==e).map(n=>n>e?n-1:n),lm=(t,e)=>{if(!om(t))return t;const n=t.currentLayerIndex,i=n-1,r=ni(i),s=ni(n),a=t.shapes.map((S,_)=>S.t===void 0?{...S,t:_-t.shapes.length}:S),o=a.filter(S=>$c(S)===n),l=o.some(S=>S.isEraser||S.isDrawInside||S.isDrawBehind),c=`g${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,u=Kc(ni(n),ni(i),s),f=o.map(S=>{const _=Jc(S,ni(i),u);return l?{..._,group:[c,...S.group??[]]}:_}),h=a.flatMap(S=>{const _=$c(S);return _===n?[]:_<n?[S]:[Jc(S,ni(_-1),Kc(ni(_),ni(_-1),s))]}),d=Nr(t.layerRenderModes,n),p=Nr(t.layerGradParams,n),x=Nr(t.layerBrushSettings,n),m=Cn([...h,...f],i,x[i])||{thickness:t.currentBrushThickness,mode:t.brushMode},g=t.paletteApplyToAllSnapshot,y=t.postProcessing.focusTargetLayer,M={...t,shapes:[...h,...f],totalLayers:t.totalLayers-1,currentLayerIndex:i,isLayerSelected:!0,camera:{...t.camera,z:r,rotation:0},hiddenLayers:Qc(t.hiddenLayers,n),locked3DLayers:Qc(t.locked3DLayers,n),layerRenderModes:d,layerGradParams:p,layerBrushSettings:x,paletteApplyToAllSnapshot:g&&{layerRenderModes:Nr(g.layerRenderModes,n),layerGradParams:Nr(g.layerGradParams,n)},paletteMode:d[i]||"flat",currentBrushThickness:m.thickness,brushMode:m.mode,postProcessing:y>=n?{...t.postProcessing,focusTargetLayer:y-1}:t.postProcessing,isDirty:!0},{history:v,index:T}=e(M);return{...M,history:v,historyIndex:T}},jc=t=>Math.round(Math.abs(t.zIndex)/Ie),us=(t,e,n,i)=>{if(t.length===0)return[];const r=new Map;for(const a of n)r.set(a.id,jc(a));const s=new Set;for(const a of t){let o=!1;for(const l of e){if(jc(l)!==a)continue;const c=r.get(l.id);c!==void 0&&(s.add(c),o=!0)}!o&&a<i&&s.add(a)}return[...s].sort((a,o)=>a-o)},pd=(t,e,n,i)=>t<0?t:us([t],e,n,i)[0]??-1,sc=(t,e,n)=>t<0?t:n===1?t>=e?t+1:t:t===e?-1:t>e?t-1:t;function md(t,e,n){return e?(e.mode??t.mode)===t.mode?{format:e[n]}:{otherFormat:e[n]}:{}}function gd(t,e,n){const i=t.pointOfInterest,r=e?.[n==="before"?"after":"before"];return e&&i&&r&&i.x===r.x&&i.y===r.y&&i.z===r.z?{pointOfInterest:e[n]}:{}}function xt(t,e,n){let i=t.slice(0,e+1);return i.push(n),i.length>qc&&(i=i.slice(i.length-qc)),{history:i,index:i.length-1}}function yt(t){return{shapes:t.shapes,totalLayers:t.totalLayers,layerRenderModes:t.layerRenderModes,layerGradParams:t.layerGradParams,layerBrushSettings:t.layerBrushSettings[t.currentLayerIndex]?t.layerBrushSettings:{...t.layerBrushSettings,[t.currentLayerIndex]:{thickness:t.currentBrushThickness,mode:t.brushMode}},activePaletteId:t.activePaletteId}}function Oi(t,e,n){const i=t.slice();return i[e]={...i[e],...n},i}function cm(t){if(t.historyIndex<=0)return t;const e=t.historyIndex-1,n=t.history[e],i=n.totalLayers!==t.totalLayers?Math.min(t.currentLayerIndex,n.totalLayers-1):t.currentLayerIndex,r=i*-Ie,s=n.shapes.some(l=>l.zIndex===r),a=fd(t,n),o=a[i]||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,shapes:n.shapes,totalLayers:n.totalLayers,currentLayerIndex:i,camera:{...t.camera,z:i*-Ie,rotation:0},layerRenderModes:n.layerRenderModes,paletteMode:n.layerRenderModes[i]||"flat",layerGradParams:n.layerGradParams,layerBrushSettings:a,activePaletteId:n.activePaletteId,palette:n.activePaletteId==="alternative"?qa:ys,currentBrushThickness:o.thickness,brushMode:o.mode,hiddenLayers:us(t.hiddenLayers,t.shapes,n.shapes,n.totalLayers),locked3DLayers:us(t.locked3DLayers,t.shapes,n.shapes,n.totalLayers),postProcessing:{...t.postProcessing,focusTargetLayer:pd(t.postProcessing.focusTargetLayer,t.shapes,n.shapes,n.totalLayers)},historyIndex:e,isDrawInside:s?t.isDrawInside:!1,isDrawBehind:s?t.isDrawBehind:!1,...md(t,t.history[t.historyIndex].formatChange,"before"),...gd(t,t.history[t.historyIndex].poiChange,"before"),isDirty:!0}}function um(t){if(t.historyIndex>=t.history.length-1)return t;const e=t.historyIndex+1,n=t.history[e],i=n.totalLayers!==t.totalLayers?Math.min(t.currentLayerIndex,n.totalLayers-1):t.currentLayerIndex,r=i*-Ie,s=n.shapes.some(l=>l.zIndex===r),a=fd(t,n),o=a[i]||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,shapes:n.shapes,totalLayers:n.totalLayers,currentLayerIndex:i,camera:{...t.camera,z:i*-Ie,rotation:0},layerRenderModes:n.layerRenderModes,paletteMode:n.layerRenderModes[i]||"flat",layerGradParams:n.layerGradParams,layerBrushSettings:a,activePaletteId:n.activePaletteId,palette:n.activePaletteId==="alternative"?qa:ys,currentBrushThickness:o.thickness,brushMode:o.mode,hiddenLayers:us(t.hiddenLayers,t.shapes,n.shapes,n.totalLayers),locked3DLayers:us(t.locked3DLayers,t.shapes,n.shapes,n.totalLayers),postProcessing:{...t.postProcessing,focusTargetLayer:pd(t.postProcessing.focusTargetLayer,t.shapes,n.shapes,n.totalLayers)},historyIndex:e,isDrawInside:s?t.isDrawInside:!1,isDrawBehind:s?t.isDrawBehind:!1,...md(t,n.formatChange,"after"),...gd(t,n.poiChange,"after"),isDirty:!0}}const hm={copy:{paper:"#f6f6f2",fibers:.08,paperTex:.1},recycled:{paper:"#e8e3d6",fibers:.45,paperTex:.3},fpink:{paper:"#ff8cc0",fibers:.1,paperTex:.12},fyellow:{paper:"#f8f05c",fibers:.1,paperTex:.12},fgreen:{paper:"#bdf274",fibers:.1,paperTex:.12},forange:{paper:"#ffaa5c",fibers:.1,paperTex:.12},blue:{paper:"#c6e0ef",fibers:.12,paperTex:.12}},dm=["copy","recycled","fpink","fyellow","fgreen","forange","blue"],fm={water:{rows:[[["lemonYellow","#f2e34c"],["cadmiumYellow","#f5b400"],["cadmiumOrange","#f07a1f"],["cadmiumRed","#e03c31"],["quinRose","#e8709a"],["alizarin","#b0203a"],["dioxazine","#5b3a8e"],["ultramarine","#2d3fa8"]],[["cerulean","#2a86c0"],["permGreenLight","#78c25a"],["sapGreen","#5a7d2a"],["viridian","#2f8c7a"],["yellowOchre","#c99a3c"],["burntSienna","#a0522d"],["burntUmber","#6b4226"],["paynesGray","#4a5560"]]]}};fm.water.rows.flat().filter(t=>t[0]!=="quinRose"&&t[0]!=="permGreenLight");const pm={flyer:{mode:"line",dark:.55,toner:.85,gens:2,dirt:.55,hand:"none",paper:"copy"},zine:{mode:"line",dark:.5,gens:2,dirt:.4,hand:"marker",pal:"kit",n:3,sloppy:.55,paper:"copy"},water:{mode:"line",dark:.45,gens:1,dirt:.3,hand:"water",pal:"own",n:4,sloppy:.4,paper:"copy"},fluor:{mode:"line",dark:.55,gens:2,dirt:.45,hand:"none",paper:"fpink"},degen:{mode:"line",dark:.6,toner:.5,gens:5,dirt:.85,hand:"none",paper:"recycled"},photo:{mode:"photo",screenSize:.25,dark:.5,gens:1,dirt:.35,hand:"none",paper:"copy"},grain:{mode:"grain",dark:.6,gens:1,dirt:.4,screenSize:.37,hand:"none",paper:"copy"},munari:{mode:"line",dark:.5,gens:1,dirt:.3,hand:"none",paper:"copy",fine:{motion:10}},lid:{mode:"line",dark:.55,gens:2,dirt:.5,hand:"marker",pal:"kit",n:2,sloppy:.6,paper:"copy",fine:{lid:1}}},mm=["flyer","zine","water","fluor","degen","photo","grain","munari","lid"],eu=[0,15,45,75,90,135];function gm(t){const e=typeof t=="number"&&Number.isFinite(t)?t:45;return eu.reduce((n,i)=>{const r=Math.abs(i-e)-Math.abs(n-e);return r<0||r===0&&Math.abs(i-45)<Math.abs(n-45)?i:n},eu[0])}const _m={hollow:[0,1],thr:[.3,.6],grain:[.02,.2],genSpread:[.01,.15],dust:[0,1.5],hairs:[0,1.5],scratch:[0,1.5],prints:[0,1.5],smear:[0,1.5],fog:[0,1.5],streak:[0,1.5],band:[0,1],lid:[0,1],motion:[0,30],lpi:[5,80],offset:[0,4],sloppy:[0,2],wobble:[0,1.2],cover:[.3,1],slop:[0,1.5],dry:[0,1],fast:[0,1],stroke:[1.5,10],strokeAng:[0,180],overlap:[.05,.5],strength:[.4,1.6],wobMm:[0,2.5],bloom:[0,1.5],gran:[0,1.5],dryB:[0,1],scanNoise:[0,1.5]},_d=.3,xd={style:"zine",gv:4,rv:2,mode:"line",screenSize:.35,scan:_d,photoAng:45,dark:.5,toner:.75,gens:2,dirt:.4,hand:"marker",what:"auto",pal:"kit",n:3,over:{},box:[],sloppy:.55,paper:"copy",paperHex:"#f6f6f2",fillCover:.85,fillSeed:1,fine:{}},ui=(t,e,n,i)=>typeof t=="number"&&Number.isFinite(t)?Math.min(n,Math.max(e,t)):i,no=(t,e,n,i)=>Math.round(ui(t,e,n,i)),Wi=(t,e,n)=>e.includes(t)?t:n,Ra=t=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t),xm=t=>Array.isArray(t)?t.filter(Ra).map(e=>e.toLowerCase()).slice(0,6):[];function ym(t){const e={};if(t&&typeof t=="object")for(const[n,i]of Object.entries(t))Ra(n)&&Ra(i)&&(e[n.toLowerCase()]=i.toLowerCase());return e}function yd(t){const e=t&&typeof t=="object"?t:{},n=xd,i={};if(e.fine&&typeof e.fine=="object")for(const[r,s]of Object.entries(e.fine)){const a=_m[r];a&&typeof s=="number"&&Number.isFinite(s)&&(i[r]=Math.min(a[1],Math.max(a[0],s)))}return{style:e.style===""?"":Wi(e.style,mm,n.style),gv:e.gv===4||!Object.keys(e).length?4:e.gv===3?3:0,rv:e.rv===2||!Object.keys(e).length?2:1,mode:Wi(e.mode,["line","photo","grain"],n.mode),screenSize:ui(e.screenSize,0,1,n.screenSize),scan:ui(e.scan,0,1,n.scan),photoAng:gm(e.photoAng),dark:ui(e.dark,0,1,n.dark),toner:ui(e.toner,0,1,n.toner),gens:no(e.gens,1,6,n.gens),dirt:ui(e.dirt,0,1,n.dirt),hand:Wi(e.hand,["none","marker","water"],n.hand),what:Wi(e.what,["auto","color","fill"],n.what),pal:Wi(e.pal??(e.colors==="own"?"own":e.colors?"kit":void 0),["own","kit"],n.pal),n:no(e.n,1,6,n.n),over:ym(e.over),box:xm(e.box??(e.what==="fill"?e.manual:void 0)),sloppy:ui(e.sloppy,0,1,n.sloppy),paper:Wi(e.paper,[...dm,"custom"],n.paper),paperHex:Ra(e.paperHex)?e.paperHex.toLowerCase():n.paperHex,fillCover:ui(e.fillCover,.2,1,n.fillCover),fillSeed:no(e.fillSeed,1,1e6,n.fillSeed),fine:i}}function vm(t,e){const n=pm[e],i=yd({...t,fine:{},toner:.75,over:{},what:"auto",gv:4,rv:2,photoAng:45,scan:_d,...n,style:e});return i.paper!=="custom"&&(i.paperHex=hm[i.paper].paper),i}const Pa={wall:{type:1,hex:"#c9c6bf",tex:.75},wallw:{type:1,hex:"#ecebe6",tex:.6},dark:{type:1,hex:"#3d3c3a",tex:.6},card:{type:2,hex:"#c39d6c",tex:.75},canvas:{type:3,hex:"#efece4",tex:.6},wood:{type:4,hex:"#c9a37a",tex:.7},paper:{type:0,hex:"#f6f5f1",tex:.4}},Sm=["wall","wallw","dark","card","canvas","wood","paper"],ac=t=>t==="custom"?.4:Pa[t].tex/1.5,Mm=.6/2.6,Em={banksy:{mode:"tone",n:1,dark:.5,cut:.3,bridges:!1,load:.7,lift:.35,over:.25,drips:.12,splat:.05,sloppy:.25,accent:!1,cloud:"white",sup:"card"},canvas:{mode:"tone",n:1,dark:.5,cut:.25,bridges:!1,load:.75,lift:.15,over:.15,drips:0,splat:0,sloppy:.15,accent:!1,cloud:"none",sup:"canvas"},wall:{mode:"tone",n:1,dark:.5,cut:.35,bridges:!1,load:.75,lift:.55,over:.45,drips:.6,splat:.15,sloppy:.35,accent:!1,cloud:"none",sup:"wall"},layers:{mode:"tone",n:3,dark:.5,cut:.35,bridges:!1,load:.7,lift:.35,over:.3,drips:.25,splat:.1,sloppy:.45,accent:!1,cloud:"none",sup:"wallw"},accent:{mode:"tone",n:1,dark:.5,cut:.3,bridges:!1,load:.75,lift:.2,over:.2,drips:.05,splat:0,sloppy:.2,accent:!0,cloud:"none",sup:"paper"},color:{mode:"color",n:3,dark:.5,cut:.35,bridges:!1,load:.75,lift:.3,over:.3,drips:.3,splat:.2,sloppy:.4,accent:!1,cloud:"none",sup:"wallw"},street:{mode:"tone",n:2,dark:.55,cut:.4,bridges:!1,load:.65,lift:.85,over:.7,drips:.75,splat:.7,sloppy:.7,accent:!1,cloud:"color",cloudHex:"#16a3a3",sup:"wall"},bridges:{mode:"tone",n:1,dark:.5,cut:.2,bridges:!0,load:.8,lift:.25,over:.2,drips:.1,splat:0,sloppy:.2,accent:!1,cloud:"none",sup:"paper"}},bm=["banksy","canvas","wall","layers","accent","color","street","bridges"],vd={style:"banksy",mode:"tone",n:1,dark:.5,cut:.3,bridges:!1,load:.7,lift:.35,over:.25,drips:.12,splat:.05,sloppy:.25,colors:"spray",sg:2,manual:[],accent:!1,cloud:"white",cloudHex:"#16a3a3",sup:"card",supHex:"#c39d6c",supType:2,supTex:ac("card"),dropSize:Mm},an=(t,e,n,i)=>typeof t=="number"&&Number.isFinite(t)?Math.min(n,Math.max(e,t)):i,Or=(t,e,n)=>e.includes(t)?t:n,io=t=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t);function Sd(t){const e=t&&typeof t=="object"?t:{},n=vd,i=Or(e.mode,["tone","color"],n.mode),r=Or(e.sup,[...Sm,"custom"],n.sup);return{style:e.style===""?"":Or(e.style,bm,n.style),mode:i,n:Math.round(an(e.n,1,i==="color"?3:4,n.n)),dark:an(e.dark,0,1,n.dark),cut:an(e.cut,0,1,n.cut),bridges:typeof e.bridges=="boolean"?e.bridges:n.bridges,load:an(e.load,0,1,n.load),lift:an(e.lift,0,1,n.lift),over:an(e.over,0,1,n.over),drips:an(e.drips,0,1,n.drips),splat:an(e.splat,0,1,n.splat),sloppy:an(e.sloppy,0,1,n.sloppy),colors:Or(e.colors,["spray","own"],n.colors),sg:e.sg===2||!Object.keys(e).length?2:1,manual:Array.isArray(e.manual)?e.manual.filter(io).map(s=>s.toLowerCase()).slice(0,5):[],accent:typeof e.accent=="boolean"?e.accent:n.accent,cloud:Or(e.cloud,["none","white","color"],n.cloud),cloudHex:io(e.cloudHex)?e.cloudHex.toLowerCase():n.cloudHex,sup:r,supHex:io(e.supHex)?e.supHex.toLowerCase():r==="custom"?n.supHex:Pa[r].hex,supType:Math.round(an(e.supType,0,4,r==="custom"?n.supType:Pa[r].type)),supTex:an(e.supTex,0,1,ac(r)),dropSize:an(e.dropSize,0,1,n.dropSize)}}function Tm(t,e){const n=Sd({...t,manual:[],colors:"spray",sg:2,...Em[e],style:e});if(n.sup!=="custom"){const i=Pa[n.sup];n.supHex=i.hex,n.supType=i.type,n.supTex=ac(n.sup)}return n}const Am=["white","natural","recycled","cream"],wm=[0,4,6,8,12],Rm={inkSet:"own",maxInks:6,paper:"natural",screen:"grain",screenSize:.5,imperfection:.4,resolution:.7,reprintFps:0},oc={clean:{label:"Taller limpio",panel:{inkSet:"own",maxInks:6,paper:"white",screen:"grain",screenSize:.35,imperfection:.2,resolution:.85}},zine:{label:"Fanzine",panel:{inkSet:"dpal",maxInks:4,paper:"recycled",screen:"grain",screenSize:.65,imperfection:.75,resolution:.6}},lofi:{label:"Lo-fi",panel:{inkSet:"own",maxInks:4,paper:"natural",screen:"grain",screenSize:.8,imperfection:.55,resolution:.1}},cmyk:{label:"Cuatricromía",panel:{inkSet:"cmyk",maxInks:4,paper:"white",screen:"dots",screenSize:.45,imperfection:.45,resolution:.7}}},Md={...Rm,...oc.clean.panel,style:"clean",fullQuality:!1,technique:"riso",xerox:xd,stencil:vd},ro=(t,e)=>typeof t=="number"&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):e,Xi=(t,e,n)=>e.includes(t)?t:n;function lc(t){const e=t&&typeof t=="object"?t:{},n=Md,i=typeof e.maxInks=="number"&&Number.isFinite(e.maxInks)?Math.round(Math.min(8,Math.max(1,e.maxInks))):n.maxInks;return{style:Xi(e.style,Object.keys(oc),n.style),inkSet:Xi(e.inkSet,["own","cmyk","dpal"],n.inkSet),maxInks:i,paper:Xi(e.paper,Am,n.paper),screen:Xi(e.screen,["grain","dots"],n.screen),screenSize:ro(e.screenSize,n.screenSize),imperfection:ro(e.imperfection,n.imperfection),resolution:ro(e.resolution,n.resolution),reprintFps:Xi(e.reprintFps,wm,n.reprintFps),fullQuality:typeof e.fullQuality=="boolean"?e.fullQuality:n.fullQuality,technique:Xi(e.technique,["riso","xerox","stencil"],n.technique),xerox:yd(e.xerox),stencil:Sd(e.stencil)}}function Pm(t,e){return lc({...t,...e,xerox:e.xerox?{...t.xerox,...e.xerox}:t.xerox,stencil:e.stencil?{...t.stencil,...e.stencil}:t.stencil})}function Lm(t,e){return t.technique==="stencil"?{...t,stencil:Tm(t.stencil,e)}:t.technique==="xerox"?{...t,xerox:vm(t.xerox,e)}:lc({...t,...oc[e].panel,style:e})}const Ed="__UNTITLED__";function Ss(t=null){return{projectId:crypto.randomUUID(),version:0,createdAt:new Date().toISOString(),updatedAt:null,derivedFrom:t}}function bd(t){if(!t||typeof t!="object")return null;const e=t;if(typeof e.projectId!="string"||e.projectId.length===0||e.projectId.length>64)return null;const n=i=>typeof i=="string"&&!Number.isNaN(Date.parse(i))?i:null;return{projectId:e.projectId,version:typeof e.version=="number"&&Number.isInteger(e.version)&&e.version>=0?e.version:0,createdAt:n(e.createdAt)??new Date().toISOString(),updatedAt:n(e.updatedAt),derivedFrom:typeof e.derivedFrom=="string"&&e.derivedFrom.length<=64?e.derivedFrom:null}}const Td="diorame-quickshape-enabled",Cm=()=>{try{return typeof window>"u"||window.localStorage?.getItem(Td)!=="false"}catch{return!0}},Im=t=>{try{window.localStorage.setItem(Td,String(t))}catch{}},Ad="diorame-quickshape-perfect",Dm=()=>{try{return typeof window<"u"&&window.localStorage?.getItem(Ad)==="true"}catch{return!1}},Nm=t=>{try{window.localStorage.setItem(Ad,String(t))}catch{}},wt={shapes:[],palette:ys,activePaletteId:"primary",currentColorIndex:0,mode:"drawing",tool:"blob",textSession:{isActive:!1,x:0,y:0,content:"",font:"noir",align:"left"},cinematicType:"forward",camera:{x:0,y:0,z:0,rotation:0},currentLayerIndex:0,totalLayers:1,focalLength:800,viewZoomOffset:-600,drawingZoom:1,drawingPan:{x:0,y:0},flatFrameView:null,flatCamera:null,isDarkMode:!1,layerSpacingFactor:1,postProcessing:{grain:.5,vignette:.5,distortion:-.3,dof:.5,focusDist:800,focusTargetLayer:-1,focusSweep:0,focusSweepHold:3,chromaticAberration:.5,fog:.5,particles:.5,particleType:"circle",particleSize:1,wiggle:.5,glow:.5,riso:.5,pixelArtSize:4,pixelArtDepth:4,pixelArtDither:0,grungeIntensity:.5,superRiso:Md},postProcessingEnabled:{grain:!1,vignette:!1,distortion:!1,dof:!1,wiggle:!1,chromaticAberration:!1,fog:!1,particles:!1,glow:!1,riso:!1,pixelArt:!1,grunge:!1,superRiso:!1},fxMasterEnabled:!0,postProcessingSnapshot:null,history:[{shapes:[],totalLayers:1,layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},activePaletteId:"primary"}],historyIndex:0,exportRequest:null,isExporting:!1,hiddenLayers:[],locked3DLayers:[],isLayerSelected:!0,moveAllLayers:!1,isWelcomeModalOpen:!0,isOnboardingVisible:!0,isUIHidden:!1,isDrawing:!1,projectWasLoaded:!1,cinemaViewInitialized:!1,isSymmetryEnabled:!1,gridEnabled:typeof window<"u"&&window.localStorage?.getItem("diorame-grid-enabled")==="true",paletteMode:"flat",layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},pointOfInterest:null,orbitView:null,images:{},format:null,otherFormat:null,viewportSize:{w:0,h:0},cinematicSpeed:1,isDrawBehind:!1,isDrawInside:!1,isOrganicMode:!1,blobSmoothing:!1,quickShapeEnabled:Cm(),quickShapePerfect:Dm(),currentBrushThickness:25,brushThicknessBeforePreview:null,brushScaleGesture:null,brushScaleProportional:!0,gradParamsPendingCommit:!1,isHandheldEnabled:!1,handheldIntensity:"medium",brushMode:"tapered",projectName:Ed,projectMeta:Ss(),paletteApplyToAllActive:!1,paletteApplyToAllSnapshot:null,isDirty:!1,soundsEnabled:!1,shouldFitToView:!1,isAnimationMode:!1,isAnimationPlaying:!1,animationFramerate:6,animationExportLoops:1,gifExportScale:1,isOnionSkinEnabled:!1,isAnimationFlatZ:!1,layerIndexBeforeAnimation:null,animationPlaybackMode:"loop",animationDirection:1},Rs={focalLength:3840,viewZoomOffset:-2500,layerSpacingFactor:1,cinematicType:"forward"},Om=t=>rn/(rn-t),Um=(t,e)=>e?1:Om(t),Fm=(t,e)=>({x:t.x*e,y:t.y*e,w:t.w*e,h:t.h*e}),$a=(t,e,n)=>Fm(t.rect,Um(e,n)),Bm=["A","16:9","4:3","4:5","1:1"],km=.5,zm=3,tu=1500,nu=.06,iu=16,ru=2e4,su=2e4;function wd(t,e){return t==="4:5"||t==="1:1"?"portrait":e}function Gm(t,e){const n=wd(t,e),i=t==="A"?Math.SQRT2:t==="16:9"?16/9:t==="4:3"?4/3:t==="4:5"?5/4:1;return n==="landscape"?i:1/i}function Hm(t,e,n){const i=Math.min(e*(1-2*nu)/t.w,n*(1-2*nu)/t.h),r=Math.min(zm,Math.max(km,i)),s=l=>Math.max(-tu,Math.min(tu,l)),a=s(t.x+t.w/2),o=s(t.y+t.h/2);return{zoom:r,pan:{x:-a*r,y:-o*r}}}function au(t){if(!t||typeof t!="object")return null;const e=t,n=e.type,i=n==="custom";if(!i&&!Bm.includes(n))return null;const r=e.rect;if(!r||typeof r!="object")return null;const{x:s,y:a,w:o}=r;if(typeof s!="number"||typeof a!="number"||typeof o!="number"||![s,a,o].every(Number.isFinite)||o<iu||o>ru||i&&(typeof r.h!="number"||!Number.isFinite(r.h)))return null;const l=i?r.h>o?"portrait":"landscape":wd(n,e.orientation==="landscape"?"landscape":"portrait"),c=i?r.h:o/Gm(n,l);return c<iu||c>ru||Math.abs(s)>su||Math.abs(a)>su?null:{type:n,orientation:l,rect:{x:s,y:a,w:o,h:c}}}const fi=t=>t.mode==="cinematic"&&t.cinematicType==="flat",cc=t=>({x:0,y:0,z:t.currentLayerIndex*-Ie,rotation:0}),Vm=(t,e,n)=>t&&e!==0&&!n,Wm=(t,e,n,i,r,s,a)=>{if(!t)return{cx:s,cy:a,hx:s,hy:a};const o=$a(t,e,n);return{cx:s+(o.x+o.w/2)*i+r.x,cy:a+(o.y+o.h/2)*i+r.y,hx:o.w/2*i,hy:o.h/2*i}},Ka=t=>t.mode==="cinematic"&&!!t.format&&(!fi(t)||!!t.flatFrameView);function Xm(t){return fi(t)&&t.flatFrameView?t.flatFrameView:{zoom:t.drawingZoom||1,pan:t.drawingPan||{x:0,y:0}}}function Rd(t){if(!t.format)return null;const e=$a(t.format,cc(t).z,t.isAnimationMode),{zoom:n,pan:i}=Xm(t);return{x:e.x*n+i.x,y:e.y*n+i.y,w:e.w*n,h:e.h*n}}function Pd(t){const e=Ka(t)&&!fi(t)?Rd(t):null;return e?{x:-(e.x+e.w/2),y:-(e.y+e.h/2)}:null}function Ym(t,e){const n=Rd({...t,flatFrameView:e});return{zoom:e.zoom,pan:{x:e.pan.x-(n.x+n.w/2),y:e.pan.y-(n.y+n.h/2)}}}function qm(t,e){const n=Pd(t);return n&&e?{x:-n.x/e,y:-n.y/e}:null}const Ps=t=>typeof t=="number"&&Number.isFinite(t);function Zm(t){const e=t;return e&&typeof e=="object"&&Ps(e.azimuth)&&Ps(e.elevation)&&Ps(e.panX)&&Ps(e.panY)?{azimuth:e.azimuth,elevation:e.elevation,panX:e.panX,panY:e.panY}:null}const $m=1e7,ou=t=>typeof t=="number"&&Math.abs(t)<=$m,Km=t=>!!t&&typeof t=="object"&&ou(t.x)&&ou(t.y),fa=t=>Array.isArray(t)&&t.every(Km),Jm=t=>Array.isArray(t)?t.filter(e=>!!e&&typeof e=="object"&&fa(e.points)&&e.points.length>0&&Number.isFinite(e.zIndex)):[],hr=t=>typeof t=="number"&&Number.isFinite(t),Ur=(t,e,n,i)=>hr(t)?Math.min(n,Math.max(e,t)):i,Qm=t=>typeof t=="string"&&/^[#\w(),.%\s-]{1,64}$/.test(t)?t:"#000000";function jm(t){const n=Math.min(Pr-1,Math.round(Math.abs(t/Ie)))*-Ie||0;return t===n?t:n}function lu(t,e){const n={...t};for(const[i,r]of Object.entries(e))typeof r=="number"&&!hr(n[i])&&(n[i]=r);return n}function eg(t){const e=(n,i)=>{n in t&&!i(t[n])&&delete t[n]};e("text",n=>typeof n=="string"),e("fontSize",n=>hr(n)&&n>0&&n<=1e5),e("rotation",hr),e("brushThickness",n=>hr(n)&&n>0),e("textMatrix",n=>Array.isArray(n)&&n.length===4&&n.every(i=>hr(i)&&Math.abs(i)<=1e4)&&Math.abs(n[0]*n[3]-n[1]*n[2])>1e-12)}const tg={click:"/sounds/ui-click.mp3",success:"/sounds/ui-success.mp3",brushStroke:["/sounds/ui-brush-stroke.mp3","/sounds/ui-brush-stroke-2.mp3","/sounds/ui-brush-stroke-3.mp3","/sounds/ui-brush-stroke-4.mp3","/sounds/ui-brush-stroke-5.mp3","/sounds/ui-brush-stroke-6.mp3"],modeSwitch:"/sounds/ui-mode-switch.mp3"},ng={click:.5,success:.6,brushStroke:.3,modeSwitch:.5},so=new Map,cu=new Map;let Ld=!1;function ig(t){Ld=t}function rg(t,e){if(e===1)return 0;const n=cu.get(t)??-1;let i;return n===-1?i=Math.floor(Math.random()*e):(i=Math.floor(Math.random()*(e-1)),i>=n&&i++),cu.set(t,i),i}function sg(t){if(typeof window>"u")return null;const e=so.get(t);if(e)return e;try{const n=tg[t],i=ng[t];if(Array.isArray(n)){const r=n.map(s=>{const a=new Audio(s);return a.preload="auto",a.volume=i,a});return so.set(t,r),r}else{const r=new Audio(n);return r.preload="auto",r.volume=i,so.set(t,r),r}}catch(n){return console.warn(`[sound] failed to create audio for ${t}:`,n),null}}function Ft(t){if(!Ld)return;const e=sg(t);if(!e)return;let n;if(Array.isArray(e)){const i=rg(t,e.length);n=e[i]}else n=e;try{n.currentTime=0;const i=n.play();i&&i.catch(()=>{})}catch{}}const ag="diorame-sounds-enabled";function og(t){try{localStorage.setItem(ag,String(t))}catch{}}function lg(t){if(t.currentLayerIndex<t.totalLayers-1){const e=t.currentLayerIndex+1,n=e*-Ie,i=t.shapes.some(s=>s.zIndex===n),r=Cn(t.shapes,e,t.layerBrushSettings[e])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:e,isLayerSelected:!0,camera:{...t.camera,z:n,rotation:0},isDrawInside:i?t.isDrawInside:!1,isDrawBehind:i?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[e]||"flat",currentBrushThickness:r.thickness,brushMode:r.mode}}else if(t.totalLayers<Pr){const e=t.currentLayerIndex+1,n=e*-Ie,i=t.layerRenderModes[t.currentLayerIndex]??"flat",r=t.layerGradParams[t.currentLayerIndex]??Ut,s=t.paletteApplyToAllActive?i:"flat",a=t.paletteApplyToAllActive?{...t.layerRenderModes,[e]:i}:t.layerRenderModes,o=t.paletteApplyToAllActive?{...t.layerGradParams,[e]:{...r}}:t.layerGradParams,l=t.paletteApplyToAllActive&&t.paletteApplyToAllSnapshot?{layerRenderModes:{...t.paletteApplyToAllSnapshot.layerRenderModes,[e]:"flat"},layerGradParams:{...t.paletteApplyToAllSnapshot.layerGradParams,[e]:{...Ut}}}:t.paletteApplyToAllSnapshot,c={...t,currentLayerIndex:e,isLayerSelected:!0,totalLayers:t.totalLayers+1,camera:{...t.camera,z:n,rotation:0},isDrawInside:!1,isDrawBehind:!1,paletteMode:s,layerRenderModes:a,layerGradParams:o,paletteApplyToAllSnapshot:l,currentBrushThickness:t.currentBrushThickness,brushMode:t.brushMode,layerBrushSettings:{...t.layerBrushSettings,[e]:{thickness:t.currentBrushThickness,mode:t.brushMode}},isDirty:!0},{history:u,index:f}=xt(t.history,t.historyIndex,yt(c));return{...c,history:u,historyIndex:f}}return t}function cg(t){if(t.currentLayerIndex>0){const e=t.currentLayerIndex-1,n=e*-Ie,i=t.shapes.some(s=>s.zIndex===n),r=Cn(t.shapes,e,t.layerBrushSettings[e])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:e,isLayerSelected:!0,camera:{...t.camera,z:n,rotation:0},isDrawInside:i?t.isDrawInside:!1,isDrawBehind:i?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[e]||"flat",currentBrushThickness:r.thickness,brushMode:r.mode}}return t}function Cd(t){if(t.totalLayers>=Pr)return t;const e=t.currentLayerIndex+1,n=e*-Ie,i=t.shapes.map(g=>g.zIndex<=n?{...g,zIndex:g.zIndex-Ie}:g),r=t.hiddenLayers.map(g=>g>=e?g+1:g),s=t.locked3DLayers.map(g=>g>=e?g+1:g),a={...t.layerRenderModes},o={...t.layerGradParams},l={...t.layerBrushSettings};for(let g=t.totalLayers-1;g>=e;g--)a[g+1]=a[g],o[g+1]=o[g],l[g+1]=l[g];const c=t.layerRenderModes[t.currentLayerIndex]??"flat",u=t.layerGradParams[t.currentLayerIndex]??Ut,f=t.paletteApplyToAllActive?c:"flat",h=t.paletteApplyToAllActive?u:Ut;a[e]=f,o[e]={...h},l[e]={thickness:t.currentBrushThickness,mode:t.brushMode};let d=t.paletteApplyToAllSnapshot;if(t.paletteApplyToAllActive&&t.paletteApplyToAllSnapshot){const g={...t.paletteApplyToAllSnapshot.layerRenderModes},y={...t.paletteApplyToAllSnapshot.layerGradParams};for(let M=t.totalLayers-1;M>=e;M--)g[M+1]=g[M],y[M+1]=y[M];g[e]="flat",y[e]={...Ut},d={layerRenderModes:g,layerGradParams:y}}const p={...t,shapes:i,totalLayers:t.totalLayers+1,currentLayerIndex:e,camera:{...t.camera,z:n,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:sc(t.postProcessing.focusTargetLayer,e,1)},hiddenLayers:r,locked3DLayers:s,layerRenderModes:a,layerGradParams:o,layerBrushSettings:l,paletteApplyToAllSnapshot:d,isDrawInside:!1,isDrawBehind:!1,paletteMode:f,currentBrushThickness:t.currentBrushThickness,brushMode:t.brushMode,isDirty:!0},{history:x,index:m}=xt(t.history,t.historyIndex,yt(p));return{...p,history:x,historyIndex:m}}function ug(t,e){return t.isLayerSelected===e.payload?t:{...t,isLayerSelected:e.payload}}function hg(t,e){const n=e.payload;if(n===t.currentLayerIndex)return t.moveAllLayers?{...t,moveAllLayers:!1}:t;if(n<0||n>=t.totalLayers)return t;Ft("click");const i=n*-Ie,r=t.shapes.some(a=>a.zIndex===i),s=Cn(t.shapes,n,t.layerBrushSettings[n])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:n,isLayerSelected:!0,camera:{...t.camera,z:i,rotation:0},isDrawInside:r?t.isDrawInside:!1,isDrawBehind:r?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[n]||"flat",currentBrushThickness:s.thickness,brushMode:s.mode}}function dg(t){if(t.totalLayers<=1)return t;const e=t.currentLayerIndex,n=e*-Ie;let i=t.shapes.filter(p=>p.zIndex!==n);for(let p=e+1;p<t.totalLayers;p++){const x=p*-Ie,m=(p-1)*-Ie;i=i.map(g=>g.zIndex===x?{...g,zIndex:m}:g)}const r=t.hiddenLayers.filter(p=>p!==e).map(p=>p>e?p-1:p),s=t.locked3DLayers.filter(p=>p!==e).map(p=>p>e?p-1:p),a={...t.layerRenderModes},o={...t.layerGradParams},l={...t.layerBrushSettings};for(let p=e;p<t.totalLayers-1;p++)a[p]=a[p+1],o[p]=o[p+1],l[p]=l[p+1];delete a[t.totalLayers-1],delete o[t.totalLayers-1],delete l[t.totalLayers-1];const c=Math.min(t.currentLayerIndex,t.totalLayers-2),u=l[c]||{thickness:t.currentBrushThickness,mode:t.brushMode},f={...t,shapes:i,totalLayers:t.totalLayers-1,currentLayerIndex:c,camera:{...t.camera,z:c*-Ie,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:sc(t.postProcessing.focusTargetLayer,e,-1)},hiddenLayers:r,locked3DLayers:s,layerRenderModes:a,layerGradParams:o,layerBrushSettings:l,paletteMode:a[c]||"flat",currentBrushThickness:u.thickness,brushMode:u.mode,isDirty:!0},{history:h,index:d}=xt(t.history,t.historyIndex,yt(f));return{...f,history:h,historyIndex:d}}function fg(t,e){Ft("click");const n=e.payload,i=t.hiddenLayers.includes(n);return{...t,hiddenLayers:i?t.hiddenLayers.filter(r=>r!==n):[...t.hiddenLayers,n],isDirty:!0}}function pg(t,e){Ft("click");const n=e.payload,i=t.locked3DLayers.includes(n);return{...t,locked3DLayers:i?t.locked3DLayers.filter(r=>r!==n):[...t.locked3DLayers,n],isDirty:!0}}const mg=t=>!t.shapes.some(e=>e.zIndex===t.currentLayerIndex*-Ie)||t.totalLayers<Pr;function Id(t,e,n){if(!n.image||!mg(t))return t;const r=!t.shapes.some(a=>a.zIndex===t.currentLayerIndex*-Ie)?t:Cd({...t,currentLayerIndex:t.totalLayers-1}),s=[...r.shapes,{...n,zIndex:r.currentLayerIndex*-Ie||0,t:Date.now()}];return{...r,shapes:s,images:{...r.images,[n.image.id]:e}}}function Dd(t,e){if(e===t)return t;const{history:n,index:i}=xt(t.history,t.historyIndex,yt(e));return{...e,history:n,historyIndex:i,isLayerSelected:!0,isDirty:!0}}function gg(t,e){return Dd(t,Id(t,e.payload.asset,e.payload.shape))}function _g(t,e){let n=t;for(const{asset:i,shape:r}of e.payload.items)n=Id(n,i,r);return Dd(t,n)}function xg(t,e){const{shapeId:n,id:i,asset:r,inks:s,points:a}=e.payload;if(!t.shapes.some(f=>f.id===n&&f.type==="image"))return t;const o=a&&a.length===4?a:null,l=t.shapes.map(f=>f.id===n?{...f,color:s[0]?.[0]??f.color,image:{id:i,inks:s},...o?{points:o}:{}}:f),{history:c,index:u}=xt(t.history,t.historyIndex,yt({...t,shapes:l}));return{...t,shapes:l,images:{...t.images,[i]:r},history:c,historyIndex:u,isDirty:!0}}const yg=t=>!!t&&typeof t=="object"&&typeof t.src=="string"&&/^data:image\/(png|jpeg|webp);base64,/.test(t.src)&&Number.isFinite(t.w)&&t.w>0&&Number.isFinite(t.h)&&t.h>0,vg=t=>Array.isArray(t)&&t.every(e=>Array.isArray(e)&&e.length===2&&typeof e[0]=="string"&&/^#[0-9a-f]{6}$/i.test(e[0])&&Number.isFinite(e[1])&&e[1]>=0),Sg=Fp*4;function Mg(t,e){const n=e&&typeof e=="object"&&!Array.isArray(e)?e:{},i={},r=t.filter(s=>{if(s.type!=="image")return!0;const a=s.image?.id,o=typeof a=="string"?n[a]:void 0;return!a||s.points.length!==4||!vg(s.image.inks)||!yg(o)||!i[a]&&Object.keys(i).length>=Sg?!1:(i[a]={src:o.src,w:o.w,h:o.h},!0)});return{shapes:r.length===t.length?t:r,images:i}}function Eg(t,e){const n=e.payload.postProcessing||{},i=lu({...wt.postProcessing,...n},wt.postProcessing);delete i.risoInkBlend,i.superRiso=lc(n.superRiso);const r=e.payload.postProcessingEnabled||{},s={...wt.postProcessingEnabled,...r,grunge:r.grunge??r.grungeOverlay??!1};delete s.grungeOverlay,typeof s.superRiso!="boolean"&&(s.superRiso=wt.postProcessingEnabled.superRiso);const a=e.payload.postProcessingSnapshot;let o=null;if(e.payload.fxMasterEnabled===!1&&a&&typeof a=="object"&&!Array.isArray(a)){const Ce=Object.fromEntries(Object.keys(wt.postProcessingEnabled).map(Te=>[Te,a[Te]===!0]));Object.values(Ce).some(Te=>Te)&&(o=Ce)}const l=e.payload.layerRenderModes,c=Object.fromEntries(Object.entries(l&&typeof l=="object"?l:{}).filter(([Ce,Te])=>/^\d+$/.test(Ce)&&(Te==="flat"||Te==="grad"))),u=e.payload.layerGradParams||{},f=Object.fromEntries(Object.entries(u).map(([Ce,Te])=>[Ce,lu({...Ut,...Te},Ut)])),h=e.payload.activePaletteId==="alternative"?"alternative":"primary",d=h==="alternative"?qa:ys,x=Jm(e.payload.shapes).map(Ce=>{const Te=Ce.brushMode??Ce.lineMode,Ae=Ce.brushThickness??Ce.lineThickness,{lineMode:ze,lineThickness:He,...Ye}=Ce,Oe={...Ye};return Te!==void 0&&(Oe.brushMode=Te),Ae!==void 0&&(Oe.brushThickness=Ae),Oe.color=Qm(Oe.color),Oe.zIndex=jm(Oe.zIndex),eg(Oe),"t"in Oe&&!(typeof Oe.t=="number"&&Number.isFinite(Oe.t))&&delete Oe.t,Oe.originalPoints!=null&&!fa(Oe.originalPoints)&&delete Oe.originalPoints,Oe.eraserPolygon!=null&&!fa(Oe.eraserPolygon)&&delete Oe.eraserPolygon,Oe}),{shapes:m,images:g}=Mg(x,e.payload.images),y=Math.floor(Ur(e.payload.totalLayers,1,Pr,1)),M=Ce=>Array.isArray(Ce)?[...new Set(Ce.filter(Te=>Number.isInteger(Te)&&Te>=0&&Te<y))]:[],v=M(e.payload.hiddenLayers),T=M(e.payload.locked3DLayers),S=e.payload.layerBrushSettings,_=Object.fromEntries(Object.entries(S&&typeof S=="object"?S:{}).filter(([Ce,Te])=>/^\d+$/.test(Ce)&&Number(Ce)<y&&!!Te&&typeof Te=="object"&&Number.isFinite(Te.thickness)&&Te.thickness>0&&["tapered","uniform","ink"].includes(Te.mode)).map(([Ce,Te])=>[Ce,Object.fromEntries(Object.entries(Te).filter(([Ae])=>Ae==="thickness"||Ae==="mode"))])),b="brushMode"in e.payload||"currentBrushThickness"in e.payload;let w=e.payload.tool;b||(w==="brush"?w="blob":w==="line"&&(w="brush"));const R=typeof w=="string"&&["blob","eraser","brush","move","text"].includes(w)?w:"blob",L=e.payload.brushMode??e.payload.lineMode,I=typeof L=="string"&&["tapered","uniform","ink"].includes(L)?L:"tapered",C=typeof e.payload.currentBrushThickness=="number"&&e.payload.currentBrushThickness>0?e.payload.currentBrushThickness:typeof e.payload.currentLineThickness=="number"&&e.payload.currentLineThickness>0?e.payload.currentLineThickness:25,N=Cn(m,0,_[0]),U=N?.thickness??Math.min(Math.max(C,ld),cd),V=typeof e.payload.isDarkMode=="boolean"?e.payload.isDarkMode:wt.isDarkMode,k=typeof e.payload.cinematicType=="string"&&["flat","forward","spiral","yoyo","pulse","twist","arc","crane","truck","orbit","zoom","storytelling"].includes(e.payload.cinematicType)?e.payload.cinematicType:Rs.cinematicType,X=typeof e.payload.projectName=="string"?e.payload.projectName.slice(0,100):wt.projectName,H=X==="Untitled Project"?Ed:X,q=Ur(e.payload.focalLength,1,1e6,Rs.focalLength),ie=Ur(e.payload.viewZoomOffset,-1e6,1e6,Rs.viewZoomOffset),ne=Ur(e.payload.layerSpacingFactor,-100,100,Rs.layerSpacingFactor),Pe=Ur(e.payload.cinematicSpeed,-100,100,wt.cinematicSpeed),Z=typeof e.payload.isHandheldEnabled=="boolean"?e.payload.isHandheldEnabled:wt.isHandheldEnabled,le=typeof e.payload.handheldIntensity=="string"&&["low","medium","high"].includes(e.payload.handheldIntensity)?e.payload.handheldIntensity:wt.handheldIntensity,ce=typeof e.payload.fxMasterEnabled=="boolean"?e.payload.fxMasterEnabled:!0,me=typeof e.payload.paletteApplyToAllActive=="boolean"?e.payload.paletteApplyToAllActive:!1,se=e.payload.paletteApplyToAllSnapshot&&typeof e.payload.paletteApplyToAllSnapshot=="object"?e.payload.paletteApplyToAllSnapshot:null,de=e.payload.pointOfInterest,Be=de&&typeof de=="object"&&fa([de])&&Number.isFinite(de.z)?{x:de.x,y:de.y,z:de.z}:null,De={shapes:m,totalLayers:y,layerRenderModes:c,layerGradParams:f,layerBrushSettings:_,activePaletteId:h};return{...t,shapes:m,totalLayers:y,isDarkMode:V,cinematicType:k,projectName:H,projectMeta:bd(e.payload.meta)??Ss(),postProcessing:i,postProcessingEnabled:o?Object.fromEntries(Object.keys(s).map(Ce=>[Ce,!1])):s,fxMasterEnabled:o?!1:ce,postProcessingSnapshot:o,history:[De],historyIndex:0,camera:{x:0,y:0,z:0,rotation:0},currentLayerIndex:0,mode:"drawing",tool:R,hiddenLayers:v,locked3DLayers:T,isLayerSelected:!0,moveAllLayers:!1,drawingZoom:1,drawingPan:{x:0,y:0},flatFrameView:null,flatCamera:null,layerRenderModes:c,layerGradParams:f,layerBrushSettings:_,paletteMode:c[0]||"flat",currentBrushThickness:U,brushMode:N?.mode??I,activePaletteId:h,palette:d,focalLength:q,viewZoomOffset:ie,layerSpacingFactor:ne,cinematicSpeed:Pe,isHandheldEnabled:Z,handheldIntensity:le,shouldFitToView:!0,isDrawing:!1,paletteApplyToAllActive:me,paletteApplyToAllSnapshot:se,pointOfInterest:Be,orbitView:Zm(e.payload.orbitView),format:au(e.payload.format),otherFormat:au("cinemaFormat"in e.payload?e.payload.cinemaFormat:e.payload.format),images:g,isDirty:!1,projectWasLoaded:!0,cinemaViewInitialized:!0}}const Sr=(t,e)=>t.zIndex===e&&!!t.originalPoints&&t.originalPoints.length>0,Ja=(t,e,n)=>{const i=e==="ink"?t.inkSeed??hd(t.originalPoints):t.inkSeed,r={...t,brushThickness:n,brushMode:e,points:im(e,t.originalPoints,n,i,t.inkMirrored)};return i===void 0?r:{...r,inkSeed:i}};function bg(t,e){const n=e.payload,i=t.currentLayerIndex,r=t.layerBrushSettings[i]||{mode:t.brushMode,thickness:t.currentBrushThickness},s={...t.layerBrushSettings,[i]:{...r,thickness:n}},a=i*-Ie,o=t.shapes.map(l=>Sr(l,a)?Ja(l,l.brushMode||r.mode,n):l);return{...t,currentBrushThickness:n,layerBrushSettings:s,shapes:o}}function Tg(t,e){const n=e.payload,i=t.currentLayerIndex,r=t.layerBrushSettings[i]||{mode:t.brushMode,thickness:t.currentBrushThickness},s={...t.layerBrushSettings,[i]:{...r,thickness:n}},a=i*-Ie,o=t.shapes.map(l=>Sr(l,a)?Ja(l,l.brushMode||r.mode,n):l);return{...t,currentBrushThickness:n,layerBrushSettings:s,brushThicknessBeforePreview:t.brushThicknessBeforePreview||t.shapes,shapes:o}}function Ag(t,e){const n=t.currentLayerIndex,i=t.brushThicknessBeforePreview||t.shapes,r=t.layerBrushSettings[n]||{mode:t.brushMode,thickness:t.currentBrushThickness},s=t.brushScaleGesture?.baseThickness??r.thickness,{kMin:a,kMax:o}=am(i,n),l=Math.min(o,Math.max(a,e.payload)),c=s*l,u=n*-Ie,f=i.map(h=>Sr(h,u)?Ja(h,h.brushMode||r.mode,(h.brushThickness??s)*l):h);return{...t,currentBrushThickness:c,layerBrushSettings:{...t.layerBrushSettings,[n]:{...r,thickness:c}},brushThicknessBeforePreview:i,brushScaleGesture:{baseThickness:s,k:l},shapes:f}}function wg(t,e){return{...t,brushScaleProportional:e.payload}}function Rg(t){t.brushScaleGesture&&(t={...t,brushScaleGesture:null});const e=t.brushThicknessBeforePreview;if(e){const n=t.currentLayerIndex*-Ie;if(t.shapes.some(r=>Sr(r,n))){if(t.shapes.length===e.length&&t.shapes.every((o,l)=>o.brushThickness===e[l].brushThickness))return{...t,shapes:e,brushThicknessBeforePreview:null};const{history:s,index:a}=xt(t.history,t.historyIndex,yt(t));return{...t,brushThicknessBeforePreview:null,history:s,historyIndex:a,isDirty:!0}}}return{...t,brushThicknessBeforePreview:null,isDirty:t.isDirty||e!==null,history:Oi(t.history,t.historyIndex,{layerBrushSettings:t.layerBrushSettings})}}function Pg(t,e){const n=e.payload,i=t.currentLayerIndex,r=t.layerBrushSettings[i]||{mode:t.brushMode,thickness:t.currentBrushThickness},s={...t.layerBrushSettings,[i]:{...r,mode:n}},a=r.thickness,o=i*-Ie;if(!t.shapes.some(h=>Sr(h,o)))return{...t,brushMode:n,layerBrushSettings:s,history:Oi(t.history,t.historyIndex,{layerBrushSettings:s}),isDirty:!0};const c=t.shapes.map(h=>Sr(h,o)?Ja(h,n,h.brushThickness??a):h),{history:u,index:f}=xt(t.history,t.historyIndex,yt({...t,shapes:c,layerBrushSettings:s}));return{...t,brushMode:n,layerBrushSettings:s,shapes:c,history:u,historyIndex:f,isDirty:!0}}function Lg(t,e){const{layerIndex:n,deltaX:i,deltaY:r}=e.payload;if(!t.shapes.some(l=>l.zIndex===n*-Ie))return t;const s=t.shapes.map(l=>{if(l.zIndex===n*-Ie){const c=di(l),u={...c,points:c.points.map(f=>({x:f.x+i,y:f.y+r,pressure:f.pressure}))};return c.originalPoints&&(u.originalPoints=c.originalPoints.map(f=>({x:f.x+i,y:f.y+r,pressure:f.pressure}))),c.eraserPolygon&&(u.eraserPolygon=c.eraserPolygon.map(f=>({x:f.x+i,y:f.y+r,pressure:f.pressure}))),u}return l}),{history:a,index:o}=xt(t.history,t.historyIndex,yt({...t,shapes:s}));return{...t,shapes:s,history:a,historyIndex:o,isDirty:!0}}function nl(t,e){const{rotation:n,scale:i,dx:r,dy:s,centerX:a,centerY:o}=e,l=Math.sin(n),c=Math.cos(n),u=di(t),f=e.scaleX!==void 0||e.scaleY!==void 0,h=f?Math.max(.01,e.scaleX??i):i,d=f?Math.max(.01,e.scaleY??i):i,p=u.type==="text"?rc(u,{rotation:n,scale:i,sx:h,sy:d,nonUniform:f}):{},x=g=>{const y=g.x-a,M=g.y-o,v=(y*c-M*l)*h,T=(y*l+M*c)*d;return{x:v+a+r,y:T+o+s,pressure:g.pressure}},m={...u,...p,points:u.points.map(x)};return u.originalPoints&&(m.originalPoints=u.originalPoints.map(x)),u.eraserPolygon&&(m.eraserPolygon=u.eraserPolygon.map(x)),u.brushThickness!==void 0&&(m.brushThickness=u.brushThickness*(f?Math.sqrt(Math.abs(h*d)):Math.abs(i))),m}function Cg(t,e){const{layerIndex:n,transform:i}=e.payload;if(!t.shapes.some(u=>u.zIndex===n*-Ie))return t;const r=t.shapes.map(u=>u.zIndex===n*-Ie?nl(u,i):u),s=Cn(r,n,t.layerBrushSettings[n]),a=s?{...t.layerBrushSettings,[n]:s}:t.layerBrushSettings,o=s&&n===t.currentLayerIndex?{currentBrushThickness:s.thickness,brushMode:s.mode}:{},{history:l,index:c}=xt(t.history,t.historyIndex,yt({...t,shapes:r,layerBrushSettings:a}));return{...t,shapes:r,layerBrushSettings:a,...o,history:l,historyIndex:c,isDirty:!0}}function Nd(t,e,n,i){const r=di(t),s=l=>e==="horizontal"?{...l,x:2*n-l.x}:{...l,y:2*i-l.y},a=r.type==="text"?Jp(r,e):{},o={...r,...a,points:r.points.map(s)};return r.inkSeed!==void 0&&(r.inkMirrored?delete o.inkMirrored:o.inkMirrored=!0),r.originalPoints&&(o.originalPoints=r.originalPoints.map(s)),r.eraserPolygon&&(o.eraserPolygon=r.eraserPolygon.map(s)),o}function Ig(t,e){const{layerIndex:n,direction:i,centerX:r,centerY:s}=e.payload,a=n*-Ie,o=t.shapes.map(u=>u.zIndex===a?Nd(u,i,r,s):u),{history:l,index:c}=xt(t.history,t.historyIndex,yt({...t,shapes:o}));return{...t,shapes:o,history:l,historyIndex:c,isDirty:!0}}function Od(t,e){return t.isAnimationMode&&!t.locked3DLayers.includes(Math.round(Math.abs(e/Ie)))?1:rn/(rn+e+t.currentLayerIndex*Ie)}const Ud=(t,e)=>({...t,centerX:t.centerX/e,centerY:t.centerY/e,dx:t.dx/e,dy:t.dy/e});function Fd(t,e,n,i=1){if(t.shapes.length===0)return t;const r=new Map,s=x=>{let m=r.get(x);return m===void 0&&r.set(x,m=Od(t,x)),m},a=t.shapes.map(x=>e(x,s(x.zIndex))),o={...t.layerBrushSettings};for(let x=0;x<t.totalLayers;x++){if(!Zc(a,x))continue;const m=o[x],g=Cn(a,x,m&&{...m,thickness:m.thickness*i});g&&(o[x]=g)}const l=Zc(a,t.currentLayerIndex)?o[t.currentLayerIndex]:void 0,c=t.pointOfInterest,u=c&&{...c,...n(c.x,c.y,s(c.z))},f={...t,shapes:a,layerBrushSettings:o,pointOfInterest:u,isDirty:!0,...l?{currentBrushThickness:l.thickness,brushMode:l.mode}:{}},h=yt(f);c&&(h.poiChange={before:c,after:u});const{history:d,index:p}=xt(t.history,t.historyIndex,h);return{...f,history:d,historyIndex:p}}function Dg(t,e){const n=e.payload,i=new Map,r=o=>{let l=i.get(o);return l||i.set(o,l=Ud(n,o)),l},a=n.scaleX!==void 0||n.scaleY!==void 0?Math.sqrt(Math.abs(Math.max(.01,n.scaleX??n.scale)*Math.max(.01,n.scaleY??n.scale))):Math.abs(n.scale);return Fd(t,(o,l)=>nl(o,r(l)),(o,l,c)=>{const[u]=nl({id:"",points:[{x:o,y:l}],color:"",zIndex:0},r(c)).points;return{x:u.x,y:u.y}},a)}function Ng(t,e){const{direction:n,centerX:i,centerY:r}=e.payload;return Fd(t,(s,a)=>Nd(s,n,i/a,r/a),(s,a,o)=>n==="horizontal"?{x:2*i/o-s,y:a}:{x:s,y:2*r/o-a})}function Og(t,e){return{...t,moveAllLayers:e.payload,isLayerSelected:!0}}function Ug(t,e){return e.moveAllLayers?e.tool==="move"&&e.currentLayerIndex===t.currentLayerIndex&&e.totalLayers===t.totalLayers&&e.projectMeta.projectId===t.projectMeta.projectId?e:{...e,moveAllLayers:!1}:e}function Fg(t,e){const{fromIndex:n,toIndex:i}=e.payload;if(n===i)return t;const r=n*-Ie,s=i*-Ie,a=t.shapes.map(S=>S.zIndex===r?{...S,zIndex:s}:S.zIndex===s?{...S,zIndex:r}:S),o=t.hiddenLayers.map(S=>S===n?i:S===i?n:S),l=t.locked3DLayers.map(S=>S===n?i:S===i?n:S),c={...t.layerRenderModes},u=c[n],f=c[i];c[n]=f,c[i]=u;const h={...t.layerGradParams},d=h[n],p=h[i];h[n]=p,h[i]=d;const x={...t.layerBrushSettings},m=x[n],g=x[i];x[n]=g,x[i]=m;let y=t.currentLayerIndex;t.currentLayerIndex===n?y=i:t.currentLayerIndex===i&&(y=n);const M={...t,shapes:a,currentLayerIndex:y,camera:{...t.camera,z:y*-Ie,rotation:0},hiddenLayers:o,locked3DLayers:l,layerRenderModes:c,layerGradParams:h,layerBrushSettings:x},{history:v,index:T}=xt(t.history,t.historyIndex,yt(M));return{...M,history:v,historyIndex:T,isDirty:!0}}function Bg(t,e){const{fromIndex:n,toIndex:i}=e.payload;if(n===i||n<0||n>=t.totalLayers||i<0||i>=t.totalLayers)return t;const r=y=>{if(y===n)return i;if(n<i){if(y>n&&y<=i)return y-1}else if(y>=i&&y<n)return y+1;return y},s=t.shapes.map(y=>{const M=Math.round(y.zIndex/-Ie),v=r(M);return v===M?y:{...y,zIndex:v*-Ie}}),a=t.hiddenLayers.map(r),o=t.locked3DLayers.map(r),l=y=>{const M={};for(let v=0;v<t.totalLayers;v++)y[v]!==void 0&&(M[r(v)]=y[v]);return M},c=l(t.layerRenderModes),u=l(t.layerGradParams),f=l(t.layerBrushSettings),h=r(t.currentLayerIndex),d=t.postProcessing.focusTargetLayer,p=typeof d=="number"&&d>=0?r(d):d,x={...t,shapes:s,hiddenLayers:a,locked3DLayers:o,layerRenderModes:c,layerGradParams:u,layerBrushSettings:f,currentLayerIndex:h,camera:{...t.camera,z:h*-Ie,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:p}},{history:m,index:g}=xt(t.history,t.historyIndex,yt(x));return{...x,history:m,historyIndex:g,isDirty:!0}}function kg(t,e){const n=e.payload;if(t.totalLayers>=Pr)return t;const i=n*-Ie,r=n+1,s=r*-Ie,a=t.shapes.map(v=>v.zIndex<=s?{...v,zIndex:v.zIndex-Ie}:v),o=t.shapes.filter(v=>v.zIndex===i),l=Date.now(),c=o.map(v=>({...v,id:Date.now()+Math.random().toString(),zIndex:s,t:l})),u=t.hiddenLayers.map(v=>v>=r?v+1:v),f=t.locked3DLayers.map(v=>v>=r?v+1:v),h={...t.layerRenderModes},d={...t.layerGradParams},p={...t.layerBrushSettings};for(let v=t.totalLayers-1;v>=r;v--)h[v+1]=h[v],d[v+1]=d[v],p[v+1]=p[v];h[r]=h[n],d[r]=d[n],p[r]=p[n]?{...p[n]}:{thickness:t.currentBrushThickness,mode:t.brushMode};const x=p[r];let m=t.paletteApplyToAllSnapshot;if(t.paletteApplyToAllActive&&t.paletteApplyToAllSnapshot){const v={...t.paletteApplyToAllSnapshot.layerRenderModes},T={...t.paletteApplyToAllSnapshot.layerGradParams};for(let S=t.totalLayers-1;S>=r;S--)v[S+1]=v[S],T[S+1]=T[S];v[r]=v[n],T[r]=T[n]?{...T[n]}:{...Ut},m={layerRenderModes:v,layerGradParams:T}}const g={...t,shapes:[...a,...c],totalLayers:t.totalLayers+1,currentLayerIndex:r,camera:{...t.camera,z:r*-Ie,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:sc(t.postProcessing.focusTargetLayer,r,1)},hiddenLayers:u,locked3DLayers:f,layerRenderModes:h,layerGradParams:d,layerBrushSettings:p,paletteApplyToAllSnapshot:m,paletteMode:h[r]||"flat",currentBrushThickness:x.thickness,brushMode:x.mode},{history:y,index:M}=xt(t.history,t.historyIndex,yt(g));return{...g,history:y,historyIndex:M,isDirty:!0}}function zg(t,e){if(Ft("click"),t.paletteApplyToAllActive){const o={};for(let f=0;f<t.totalLayers;f++)o[f]=e.payload;const l={...t,paletteMode:e.payload,layerRenderModes:o,isDirty:!0};if(t.shapes.length===0)return{...l,history:Oi(t.history,t.historyIndex,{layerRenderModes:o})};const{history:c,index:u}=xt(t.history,t.historyIndex,yt(l));return{...l,history:c,historyIndex:u}}const n={...t.layerRenderModes,[t.currentLayerIndex]:e.payload},i={...t,paletteMode:e.payload,layerRenderModes:n,isDirty:!0};if(!t.shapes.some(o=>o.zIndex===t.currentLayerIndex*-Ie))return{...i,history:Oi(t.history,t.historyIndex,{layerRenderModes:n})};const{history:s,index:a}=xt(t.history,t.historyIndex,yt(i));return{...i,history:s,historyIndex:a}}function Gg(t,e){const n=t.layerGradParams[t.currentLayerIndex]||Ut;if(t.paletteApplyToAllActive){const i={};for(let r=0;r<t.totalLayers;r++)i[r]={...t.layerGradParams[r]||Ut,angle:e.payload};return{...t,layerGradParams:i,gradParamsPendingCommit:!0}}return{...t,gradParamsPendingCommit:!0,layerGradParams:{...t.layerGradParams,[t.currentLayerIndex]:{...n,angle:e.payload}}}}function Hg(t,e){const n=t.layerGradParams[t.currentLayerIndex]||Ut;if(t.paletteApplyToAllActive){const i={};for(let r=0;r<t.totalLayers;r++)i[r]={...t.layerGradParams[r]||Ut,intensity:e.payload};return{...t,layerGradParams:i,gradParamsPendingCommit:!0}}return{...t,gradParamsPendingCommit:!0,layerGradParams:{...t.layerGradParams,[t.currentLayerIndex]:{...n,intensity:e.payload}}}}function Vg(t,e){const n=t.layerGradParams[t.currentLayerIndex]||Ut;let i;if(t.paletteApplyToAllActive){i={};for(let r=0;r<t.totalLayers;r++)i[r]={...t.layerGradParams[r]||Ut,gradType:e.payload}}else i={...t.layerGradParams,[t.currentLayerIndex]:{...n,gradType:e.payload}};return{...t,layerGradParams:i,history:Oi(t.history,t.historyIndex,{layerGradParams:i})}}function Wg(t){if(!t.gradParamsPendingCommit)return t;if(t.paletteApplyToAllActive?t.shapes.length>0:t.shapes.some(n=>n.zIndex===t.currentLayerIndex*-Ie)){const{history:n,index:i}=xt(t.history,t.historyIndex,yt(t));return{...t,gradParamsPendingCommit:!1,history:n,historyIndex:i,isDirty:!0}}return{...t,gradParamsPendingCommit:!1,history:Oi(t.history,t.historyIndex,{layerGradParams:t.layerGradParams}),isDirty:!0}}function Xg(t,e){Ft("click");const n=e.payload;if(n===t.activePaletteId)return t;const i=n==="alternative"?qa:ys,r=t.palette;let s=!1;const a=t.shapes.map(c=>{const u=r.indexOf(c.color);return u!==-1&&u<i.length&&i[u]!==c.color?(s=!0,{...c,color:i[u]}):c});if(!s)return{...t,activePaletteId:n,palette:i,history:Oi(t.history,t.historyIndex,{activePaletteId:n}),isDirty:!0};const{history:o,index:l}=xt(t.history,t.historyIndex,yt({...t,shapes:a,activePaletteId:n}));return{...t,activePaletteId:n,palette:i,shapes:a,history:o,historyIndex:l,isDirty:!0}}function Yg(t){if(Ft("click"),t.paletteApplyToAllActive){const e=t.paletteApplyToAllSnapshot,n={...e.layerRenderModes,[t.currentLayerIndex]:t.layerRenderModes[t.currentLayerIndex]},i={...e.layerGradParams,[t.currentLayerIndex]:t.layerGradParams[t.currentLayerIndex]};return{...t,paletteApplyToAllActive:!1,paletteApplyToAllSnapshot:null,layerRenderModes:n,layerGradParams:i,paletteMode:t.layerRenderModes[t.currentLayerIndex]??"flat",isDirty:!0}}else{const e=t.layerRenderModes[t.currentLayerIndex]??"flat",n=t.layerGradParams[t.currentLayerIndex]??Ut,i={},r={};for(let s=0;s<t.totalLayers;s++)i[s]=e,r[s]={...n};return{...t,paletteApplyToAllActive:!0,paletteApplyToAllSnapshot:{layerRenderModes:{...t.layerRenderModes},layerGradParams:{...t.layerGradParams}},layerRenderModes:i,layerGradParams:r,isDirty:!0}}}function qg(t,e){return{...t,currentColorIndex:e.payload}}function Zg(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,[e.payload.fx]:e.payload.value}}}function $g(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,particleType:e.payload}}}function Kg(t,e){Ft("click");const n=!t.postProcessingEnabled[e.payload];return{...t,isDirty:!0,postProcessingEnabled:{...t.postProcessingEnabled,[e.payload]:n},postProcessingSnapshot:null,fxMasterEnabled:!0}}function Jg(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,superRiso:Pm(t.postProcessing.superRiso,e.payload)}}}function Qg(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,superRiso:Lm(t.postProcessing.superRiso,e.payload)}}}function jg(t){Ft("click");const e=t.postProcessingEnabled;if(Object.values(e).some(i=>i)&&t.postProcessingSnapshot===null){const i=Object.fromEntries(Object.keys(e).map(r=>[r,!1]));return{...t,isDirty:!0,postProcessingSnapshot:{...e},postProcessingEnabled:i,fxMasterEnabled:!1}}else return t.postProcessingSnapshot!==null?{...t,isDirty:!0,postProcessingEnabled:t.postProcessingSnapshot,postProcessingSnapshot:null,fxMasterEnabled:Object.values(t.postProcessingSnapshot).some(i=>i)}:t}function e0(t){if(!t.isAnimationMode)return{...t,isAnimationMode:!0,layerIndexBeforeAnimation:t.currentLayerIndex};{const n=t.layerIndexBeforeAnimation,i=n!=null&&n>=0&&n<t.totalLayers?n:t.currentLayerIndex;return{...t,isAnimationMode:!1,isAnimationPlaying:!1,currentLayerIndex:i,layerIndexBeforeAnimation:null}}}function t0(t,e){return{...t,isAnimationPlaying:e.payload}}function n0(t,e){return{...t,animationFramerate:e.payload}}function i0(t,e){return{...t,animationExportLoops:e.payload}}function r0(t,e){return{...t,gifExportScale:e.payload}}function s0(t){return{...t,isOnionSkinEnabled:!t.isOnionSkinEnabled}}function a0(t){return{...t,isAnimationFlatZ:!t.isAnimationFlatZ}}function o0(t){const e=ic(t);if(e.length===0)return t;const n=e.indexOf(t.currentLayerIndex);if(t.animationPlaybackMode!=="pingpong"||e.length<2){const o=n===-1?e[0]:e[(n+1)%e.length];return{...t,currentLayerIndex:o}}const i=t.animationDirection;let s=(n===-1?0:n)+i,a=i;return s>=e.length?(a=-1,s=e.length-2):s<0&&(a=1,s=1),{...t,currentLayerIndex:e[s],animationDirection:a}}function l0(t,e){const n=e.payload,i=ic(t);if(i.length===0)return t;const r=i.indexOf(t.currentLayerIndex),s=r===-1?n>0?0:i.length-1:(r+n+i.length)%i.length,a=i[s],o=a*-Ie,l=t.shapes.some(u=>u.zIndex===o),c=Cn(t.shapes,a,t.layerBrushSettings[a])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:a,camera:{...t.camera,z:o,rotation:0},isDrawInside:l?t.isDrawInside:!1,isDrawBehind:l?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[a]||"flat",currentBrushThickness:c.thickness,brushMode:c.mode}}function c0(t){return{...t,animationPlaybackMode:t.animationPlaybackMode==="loop"?"pingpong":"loop",animationDirection:1}}function u0(t,e){return{...t,textSession:{isActive:!0,x:e.payload.x,y:e.payload.y,content:"",font:"noir",align:"left"}}}function h0(t,e){return{...t,textSession:{...t.textSession,...e.payload}}}function d0(t){if(!t.textSession.isActive||!t.textSession.content.trim())return{...t,textSession:{...t.textSession,isActive:!1}};const e={id:Date.now().toString(),type:"text",points:[{x:t.textSession.x,y:t.textSession.y}],color:t.palette[t.currentColorIndex],zIndex:t.currentLayerIndex*-Ie,text:t.textSession.content,font:t.textSession.font,align:t.textSession.align,fontSize:40,rotation:0,isDrawInside:!1,isDrawBehind:!1,t:Date.now()},n=[...t.shapes,e],{history:i,index:r}=xt(t.history,t.historyIndex,yt({...t,shapes:n}));return{...t,shapes:n,history:i,historyIndex:r,textSession:{...t.textSession,isActive:!1,content:""},isDirty:!0}}function f0(t){return{...t,textSession:{...t.textSession,isActive:!1,content:""}}}function p0(t,e){(t.tool==="blob"||t.tool==="brush")&&Ft("brushStroke");const n=[...t.shapes,di({...e.payload,t:Date.now()})],i=yt({...t,shapes:n}),{history:r,index:s}=xt(t.history,t.historyIndex,i);return{...t,shapes:n,layerBrushSettings:i.layerBrushSettings,history:r,historyIndex:s,isDirty:!0}}function m0(t,e){(t.tool==="blob"||t.tool==="brush")&&Ft("brushStroke");const n=Date.now(),i=[...t.shapes,...e.payload.map(o=>di({...o,t:n}))],r=yt({...t,shapes:i}),{history:s,index:a}=xt(t.history,t.historyIndex,r);return{...t,shapes:i,layerBrushSettings:r.layerBrushSettings,history:s,historyIndex:a,isDirty:!0}}function g0(t,e){(t.tool==="blob"||t.tool==="brush")&&Ft("brushStroke");const n=Date.now(),i=[...t.shapes,...e.payload.hand.map(c=>di({...c,t:n}))],r=xt(t.history,t.historyIndex,yt({...t,shapes:i})),s=[...t.shapes,...e.payload.shape.map(c=>di({...c,t:n}))],a=yt({...t,shapes:s}),{history:o,index:l}=xt(r.history,r.index,a);return{...t,shapes:s,layerBrushSettings:a.layerBrushSettings,history:o,historyIndex:l,isDirty:!0}}function _0(t,e){const n=new Map(e.payload.map(o=>[o.id,o]));if(!t.shapes.some(o=>n.has(o.id)))return t;const i=t.shapes.map(o=>{const l=n.get(o.id);return l?{...o,points:l.points,originalPoints:l.originalPoints}:o}),r=yt({...t,shapes:i}),{history:s,index:a}=xt(t.history,t.historyIndex,r);return{...t,shapes:i,layerBrushSettings:r.layerBrushSettings,history:s,historyIndex:a,isDirty:!0}}const x0=(t,e)=>t===e||!!t&&!!e&&t.type===e.type&&t.orientation===e.orientation&&t.rect.x===e.rect.x&&t.rect.y===e.rect.y&&t.rect.w===e.rect.w&&t.rect.h===e.rect.h;function y0(t,e){return{...t,drawingZoom:e.payload.zoom,drawingPan:e.payload.pan||t.drawingPan}}function v0(t,e){return{...t,flatFrameView:e.payload.view,flatCamera:null,drawingZoom:e.payload.zoom,drawingPan:e.payload.pan}}function Bd(t){const e=t.flatFrameView;return e&&!fi(t)?{...t,drawingZoom:e.zoom,drawingPan:e.pan,flatFrameView:null,flatCamera:{zoom:t.drawingZoom,pan:t.drawingPan}}:t}function S0(t){if(Ka(t)){if(!fi(t)||!t.flatFrameView)return t;const i=Ym(t,t.flatFrameView);return{...t,drawingZoom:i.zoom,drawingPan:i.pan}}const{w:e,h:n}=t.viewportSize;if(t.format&&e>0&&n>0){const i=fi(t)?cc(t).z:t.camera.z,r=Hm($a(t.format,i,t.isAnimationMode),e,n);return{...t,drawingZoom:r.zoom,drawingPan:r.pan}}return{...t,drawingZoom:1,drawingPan:{x:0,y:0}}}function M0(t,e){return{...t,format:e.payload,isDirty:!0}}function E0(t,e){const{before:n,after:i}=e.payload;if(x0(n,i))return t;const r={...yt(t),formatChange:{before:n,after:i,mode:t.mode}},{history:s,index:a}=xt(t.history,t.historyIndex,r);return{...t,format:i,history:s,historyIndex:a,isDirty:!0}}function b0(t,e){return t.viewportSize.w===e.payload.w&&t.viewportSize.h===e.payload.h?t:{...t,viewportSize:e.payload}}function T0(t){return{...t,shouldFitToView:!1}}function A0(t){const e=!t.gridEnabled;try{window.localStorage.setItem("diorame-grid-enabled",String(e))}catch{}return{...t,gridEnabled:e}}function w0(t,e){Ft("modeSwitch");const n=e.payload!==t.mode?{format:t.otherFormat,otherFormat:t.format}:{};return Bd({...t,...n,mode:e.payload})}function R0(t,e){return{...t,camera:{...t.camera,...e.payload}}}function P0(t,e){return Ft("click"),Bd({...t,cinematicType:e.payload,isDirty:t.isDirty||e.payload!==t.cinematicType})}function L0(t,e){return{...t,cinematicSpeed:e.payload,isDirty:t.isDirty||e.payload!==t.cinematicSpeed}}function C0(t,e){return{...t,focalLength:e.payload,isDirty:t.isDirty||e.payload!==t.focalLength}}function I0(t,e){return{...t,viewZoomOffset:e.payload,isDirty:t.isDirty||e.payload!==t.viewZoomOffset}}function D0(t,e){return t.cinemaViewInitialized?t:{...t,cinemaViewInitialized:!0,focalLength:e.payload.focalLength,viewZoomOffset:e.payload.viewZoomOffset,layerSpacingFactor:e.payload.layerSpacingFactor,cinematicType:e.payload.cinematicType}}function N0(t,e){return{...t,layerSpacingFactor:e.payload,isDirty:t.isDirty||e.payload!==t.layerSpacingFactor}}function O0(t){return Ft("click"),{...t,isHandheldEnabled:!t.isHandheldEnabled,isDirty:!0}}function U0(t,e){return{...t,handheldIntensity:e.payload,isDirty:t.isDirty||e.payload!==t.handheldIntensity}}function F0(t,e){return{...t,pointOfInterest:e.payload,isDirty:!0}}function B0(t,e){return{...t,orbitView:e.payload,isDirty:!0}}function k0(t){return Ft("click"),{...t,pointOfInterest:null,isDirty:t.isDirty||t.pointOfInterest!==null}}function z0(t,e){return Ft("click"),e.payload==="move"?{...t,tool:"move",isLayerSelected:!0,isDrawBehind:!1,isDrawInside:!1,isSymmetryEnabled:!1,isOrganicMode:!1}:{...t,tool:e.payload,isDrawBehind:e.payload==="eraser"?!1:t.isDrawBehind,isDrawInside:e.payload==="eraser"?!1:t.isDrawInside,isOrganicMode:e.payload==="brush"?!1:t.isOrganicMode}}function G0(t,e){return{...t,isDrawing:e.payload}}function H0(t){return{...t,isSymmetryEnabled:!t.isSymmetryEnabled}}function V0(t){if(t.tool==="eraser")return t;const e=!t.isDrawBehind;return{...t,isDrawBehind:e,isDrawInside:e?!1:t.isDrawInside}}function W0(t){if(t.tool==="eraser")return t;const e=!t.isDrawInside;return{...t,isDrawInside:e,isDrawBehind:e?!1:t.isDrawBehind}}function X0(t){return!t.isDrawInside&&!t.isDrawBehind?t:{...t,isDrawInside:!1,isDrawBehind:!1}}function Y0(t){return{...t,isOrganicMode:!t.isOrganicMode,blobSmoothing:t.isOrganicMode?t.blobSmoothing:!1}}function q0(t){return{...t,blobSmoothing:!t.blobSmoothing,isOrganicMode:t.blobSmoothing?t.isOrganicMode:!1}}function Z0(t){const e=!t.quickShapeEnabled;return Im(e),{...t,quickShapeEnabled:e}}function $0(t){const e=!t.quickShapePerfect;return Nm(e),{...t,quickShapePerfect:e}}function K0(t){return{...t,isWelcomeModalOpen:!t.isWelcomeModalOpen}}function J0(t){return{...t,isOnboardingVisible:!1}}function Q0(t,e){return ig(e.payload),og(e.payload),{...t,soundsEnabled:e.payload}}function j0(t){return Ft("click"),{...t,isUIHidden:!t.isUIHidden}}function e_(t){return Ft("click"),{...t,isDarkMode:!t.isDarkMode,isDirty:!0}}function t_(t,e){return{...t,exportRequest:e.payload,isExporting:!0}}function n_(t){return{...t,exportRequest:null,isExporting:!1}}function i_(t){return{...t,isDirty:!1}}function r_(t,e){return{...t,projectMeta:e.payload,isDirty:!1}}function s_(t,e){return{...t,projectName:e.payload,isDirty:t.isDirty||e.payload!==t.projectName}}function a_(t,e){return{...t,projectName:e.payload.projectName,projectMeta:Ss(t.projectMeta.projectId),isDirty:!0}}function o_(t){return{...t,projectMeta:Ss(),cinemaViewInitialized:!1,shapes:[],history:[{shapes:[],totalLayers:1,layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},activePaletteId:t.activePaletteId}],historyIndex:0,currentLayerIndex:0,totalLayers:1,camera:{x:0,y:0,z:0,rotation:0},exportRequest:null,isExporting:!1,hiddenLayers:[],locked3DLayers:[],isLayerSelected:!0,moveAllLayers:!1,drawingZoom:1,drawingPan:{x:0,y:0},flatFrameView:null,flatCamera:null,layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},paletteMode:"flat",focalLength:wt.focalLength,viewZoomOffset:wt.viewZoomOffset,layerSpacingFactor:wt.layerSpacingFactor,cinematicSpeed:wt.cinematicSpeed,isHandheldEnabled:wt.isHandheldEnabled,handheldIntensity:wt.handheldIntensity,cinematicType:wt.cinematicType,orbitView:null,postProcessing:wt.postProcessing,postProcessingEnabled:wt.postProcessingEnabled,fxMasterEnabled:wt.fxMasterEnabled,postProcessingSnapshot:null,paletteApplyToAllActive:!1,paletteApplyToAllSnapshot:null,format:null,otherFormat:null,images:{},isDirty:!1}}function l_(t,e){return Ug(t,c_(t,e))}function c_(t,e){switch(e.type){case"TOGGLE_WELCOME_MODAL":return K0(t);case"MARK_CLEAN":return i_(t);case"PROJECT_SAVED":return r_(t,e);case"DUPLICATE_PROJECT":return a_(t,e);case"SET_SOUNDS_ENABLED":return Q0(t,e);case"TOGGLE_UI":return j0(t);case"SET_DRAWING_ACTIVE":return G0(t,e);case"TOGGLE_SYMMETRY":return H0(t);case"TOGGLE_GRID":return A0(t);case"TOGGLE_DRAW_BEHIND":return V0(t);case"TOGGLE_DRAW_INSIDE":return W0(t);case"CLEAR_DRAW_MODES":return X0(t);case"TOGGLE_ORGANIC_MODE":return Y0(t);case"TOGGLE_BLOB_SMOOTHING":return q0(t);case"TOGGLE_QUICKSHAPE":return Z0(t);case"TOGGLE_QUICKSHAPE_PERFECT":return $0(t);case"SET_PALETTE_MODE":return zg(t,e);case"SET_PALETTE_GRADIENT_ANGLE":return Gg(t,e);case"SET_PALETTE_GRADIENT_INTENSITY":return Hg(t,e);case"SET_PALETTE_GRADIENT_TYPE":return Vg(t,e);case"COMMIT_PALETTE_GRADIENT":return Wg(t);case"RESET_DRAWING_VIEW":return S0(t);case"SET_FLAT_FRAME_VIEW":return v0(t,e);case"SET_FORMAT":return M0(t,e);case"COMMIT_FORMAT_EDIT":return E0(t,e);case"SET_VIEWPORT_SIZE":return b0(t,e);case"ADD_SHAPE":return p0(t,e);case"ADD_SHAPES":return m0(t,e);case"ADD_QUICKSHAPE":return g0(t,e);case"PERFECT_QUICKSHAPE":return _0(t,e);case"UNDO":return cm(t);case"REDO":return um(t);case"SET_MODE":return w0(t,e);case"SET_TOOL":return z0(t,e);case"SET_CINEMATIC_TYPE":return P0(t,e);case"SET_COLOR_INDEX":return qg(t,e);case"UPDATE_CAMERA":return R0(t,e);case"NEXT_LAYER":return lg(t);case"PREV_LAYER":return cg(t);case"ADD_LAYER":return Cd(t);case"ADD_IMAGE":return gg(t,e);case"ADD_IMAGES":return _g(t,e);case"REPLACE_IMAGE":return xg(t,e);case"SET_LAYER_SELECTED":return ug(t,e);case"SET_CURRENT_LAYER":return hg(t,e);case"SET_FOCAL_LENGTH":return C0(t,e);case"SET_VIEW_ZOOM_OFFSET":return I0(t,e);case"INIT_CINEMA_VIEW":return D0(t,e);case"SET_DRAWING_ZOOM":return y0(t,e);case"TOGGLE_DARK_MODE":return e_(t);case"SET_FX_INTENSITY":return Zg(t,e);case"SET_PARTICLE_TYPE":return $g(t,e);case"TOGGLE_FX":return Kg(t,e);case"SET_SUPER_RISO":return Jg(t,e);case"APPLY_SUPER_RISO_STYLE":return Qg(t,e);case"TOGGLE_FX_MASTER":return jg(t);case"TOGGLE_PALETTE_APPLY_TO_ALL":return Yg(t);case"REQUEST_EXPORT":return t_(t,e);case"FINISH_EXPORT":return n_(t);case"CLEAR_CANVAS":return o_(t);case"LOAD_PROJECT":return Eg(t,e);case"COMPLETE_FIT_TO_VIEW":return T0(t);case"TOGGLE_LAYER_VISIBILITY":return fg(t,e);case"TOGGLE_3D_LOCK":return pg(t,e);case"MOVE_LAYER":return Lg(t,e);case"TRANSFORM_LAYER":return Cg(t,e);case"FLIP_LAYER":return Ig(t,e);case"TRANSFORM_ALL_LAYERS":return Dg(t,e);case"FLIP_ALL_LAYERS":return Ng(t,e);case"SET_MOVE_ALL_LAYERS":return Og(t,e);case"DELETE_CURRENT_LAYER":return dg(t);case"MERGE_LAYER_DOWN":return lm(t,n=>xt(t.history,t.historyIndex,yt(n)));case"START_TEXT_SESSION":return u0(t,e);case"UPDATE_TEXT_SESSION":return h0(t,e);case"COMMIT_TEXT_SESSION":return d0(t);case"CANCEL_TEXT_SESSION":return f0(t);case"SET_POINT_OF_INTEREST":return F0(t,e);case"SET_ORBIT_VIEW":return B0(t,e);case"CLEAR_POINT_OF_INTEREST":return k0(t);case"SET_CINEMATIC_SPEED":return L0(t,e);case"SET_BRUSH_THICKNESS":return bg(t,e);case"SET_BRUSH_THICKNESS_PREVIEW":return Tg(t,e);case"COMMIT_BRUSH_THICKNESS":return Rg(t);case"SCALE_LAYER_THICKNESS_PREVIEW":return Ag(t,e);case"SET_BRUSH_SCALE_PROPORTIONAL":return wg(t,e);case"TOGGLE_HANDHELD":return O0(t);case"SET_HANDHELD_INTENSITY":return U0(t,e);case"SET_BRUSH_MODE":return Pg(t,e);case"SET_LAYER_SPACING_FACTOR":return N0(t,e);case"SET_PROJECT_NAME":return s_(t,e);case"REORDER_LAYERS":return Fg(t,e);case"MOVE_LAYER_TO":return Bg(t,e);case"DUPLICATE_LAYER":return kg(t,e);case"DISMISS_ONBOARDING":return J0(t);case"SET_ACTIVE_PALETTE":return Xg(t,e);case"TOGGLE_ANIMATION_MODE":return e0(t);case"SET_ANIMATION_PLAYING":return t0(t,e);case"SET_ANIMATION_FRAMERATE":return n0(t,e);case"SET_ANIMATION_EXPORT_LOOPS":return i0(t,e);case"SET_GIF_EXPORT_SCALE":return r0(t,e);case"TOGGLE_ONION_SKIN":return s0(t);case"TOGGLE_ANIMATION_FLAT_Z":return a0(t);case"ADVANCE_ANIMATION_FRAME":return o0(t);case"STEP_ANIMATION_FRAME":return l0(t,e);case"TOGGLE_ANIMATION_PLAYBACK_MODE":return c0(t);default:return t}}const kd={pharma:{family:'"Inter", sans-serif',weight:"bold",letterSpacingEm:0},noir:{family:'"Courier Prime", monospace',weight:"bold",letterSpacingEm:0},mansion:{family:'"Cinzel", serif',weight:"bold",letterSpacingEm:0},comic:{family:'"Bangers", system-ui',weight:"normal",letterSpacingEm:.05},dungeons:{family:'"Inknut Antiqua", serif',weight:"bold",letterSpacingEm:-.04}},u_=1.2,zd=t=>typeof t=="string"&&Object.prototype.hasOwnProperty.call(kd,t)?t:"pharma",uc=(t,e)=>{const n=zd(t.font),i=kd[n],r=(t.text||"").split(`
`),s=e*u_,a=r.length*s,o=-(a/2)+s/2;return{fontKey:n,spec:i,font:`${i.weight} ${e}px ${i.family}`,letterSpacing:i.letterSpacingEm?`${i.letterSpacingEm}em`:"0px",align:t.align||"left",lines:r.map((l,c)=>({text:l,y:o+c*s})),totalHeight:a}};let h_=null;const d_=()=>h_??=document.createElement("canvas").getContext("2d"),f_=(t,e=t.fontSize||40,n=d_())=>{const i=uc(t,e);n.font=i.font,n.letterSpacing=i.letterSpacing,n.textAlign=i.align,n.textBaseline="middle";let r=0,s=null;for(const l of i.lines){const c=n.measureText(l.text);if(r=Math.max(r,c.width),!l.text.trim())continue;const u={x0:-c.actualBoundingBoxLeft,x1:c.actualBoundingBoxRight,y0:l.y-c.actualBoundingBoxAscent,y1:l.y+c.actualBoundingBoxDescent};s=s?{x0:Math.min(s.x0,u.x0),x1:Math.max(s.x1,u.x1),y0:Math.min(s.y0,u.y0),y1:Math.max(s.y1,u.y1)}:u}const a=i.align==="center"?-r/2:i.align==="right"?-r:0,o={x0:a,x1:a+r,y0:-i.totalHeight/2,y1:i.totalHeight/2};return{layout:i,block:o,ink:s??o}},p_=(t,e,[n,i,r,s])=>[[t.x0,t.y0],[t.x1,t.y0],[t.x1,t.y1],[t.x0,t.y1]].map(([a,o])=>({x:e.x+a*n+o*r,y:e.y+a*i+o*s})),m_=[],g_=(t,e)=>{const n=m_[t]??=document.createElement("canvas").getContext("2d"),i=n.canvas;return i.width!==e.width||i.height!==e.height?(i.width=e.width,i.height=e.height):(n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,i.width,i.height),n.globalAlpha=1,n.globalCompositeOperation="source-over"),n},hc=(t,e,n,i=0,r=0,s=e.length)=>{let a=r;for(;a<s;){const o=e[a].group?.[i];if(o===void 0){n(t,e[a]),a++;continue}let l=a+1;for(;l<s&&e[l].group?.[i]===o;)l++;const c=g_(i,t.canvas);hc(c,e,n,i+1,a,l),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.drawImage(c.canvas,0,0),a=l}},__=80,x_=4,y_=12,v_=.3,S_=.25,M_=4;function Gd(t,e,n,i,r=0,s=0,a){const o=e.image?.id,l=o?i?Bp(o,i[o]):kp(o):null;if(!l||n.length<4)return!1;const c=l.naturalWidth,u=l.naturalHeight;t.save(),t.globalCompositeOperation=e.isDrawBehind?"destination-over":e.isDrawInside?"source-atop":"source-over",t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high";const f=a&&a.world.length>=4?E_(n,a):0;if(a&&f>S_){const h=Math.max(Math.hypot(n[2].x-n[0].x,n[2].y-n[0].y),Math.hypot(n[3].x-n[1].x,n[3].y-n[1].y)),d=Math.max(Math.ceil(h/__),Math.ceil(Math.sqrt(f/v_)));T_(t,l,c,u,a,r,s,Math.min(y_,Math.max(x_,d)),h/Math.hypot(c,u),h)}else{const[h,d,p,x]=n,m=(d.x-h.x+(p.x-x.x))/2,g=(d.y-h.y+(p.y-x.y))/2,y=(x.x-h.x+(p.x-d.x))/2,M=(x.y-h.y+(p.y-d.y))/2,v=(h.x+d.x+p.x+x.x)/4+r,T=(h.y+d.y+p.y+x.y)/4+s;t.transform(m/c,g/c,y/u,M/u,v-m/2-y/2,T-g/2-M/2),t.drawImage(l,0,0,c,u)}return t.restore(),!0}function E_(t,e){const n=e.world,i=[[0,1],[1,2],[2,3],[3,0],[0,2]];let r=0;for(const[s,a]of i){const o=e.project((n[s].x+n[a].x)/2,(n[s].y+n[a].y)/2),l=(t[s].x+t[a].x)/2,c=(t[s].y+t[a].y)/2;r=Math.max(r,Math.abs(o.x-l),Math.abs(o.y-c))}return r}const uu=new WeakMap;function b_(t,e){let n=1,i=t,r=0;for(;e<n/2&&Math.min(t.naturalWidth,t.naturalHeight)*n/2>=16;){let s=uu.get(t);if(s||(s=[],uu.set(t,s)),!s[r]){const a=r===0?t:s[r-1],o=document.createElement("canvas");o.width=Math.max(1,Math.round(t.naturalWidth*n/2)),o.height=Math.max(1,Math.round(t.naturalHeight*n/2));const l=o.getContext("2d");if(!l)break;l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high",l.drawImage(a,0,0,o.width,o.height),s[r]=o}i=s[r],n/=2,r++}return{src:i,f:i===t?1:i.width/t.naturalWidth}}let Bt=new Float64Array(0),Rt=new Float64Array(0),dr=new Int32Array(0),Wr=new Int32Array(0);function T_(t,e,n,i,r,s,a,o,l,c){const{src:u,f}=b_(e,l),h=u===e?n:u.width,d=u===e?i:u.height,p=Math.ceil(2/Math.max(.001,l/f))+1,[x,m,,g]=r.world,y=m.x-x.x,M=m.y-x.y,v=g.x-x.x,T=g.y-x.y,S=t.getTransform(),_=o+3;Bt.length<_*_&&(Bt=new Float64Array(_*_),Rt=new Float64Array(_*_));const b=Math.min(1,M_*o*Math.SQRT2/Math.max(1,c));for(let N=-1;N<=o+1;N++)for(let U=-1;U<=o+1;U++){const V=(U<0?-b:U>o?o+b:U)/o,k=(N<0?-b:N>o?o+b:N)/o,X=r.project(x.x+y*V+v*k,x.y+M*V+T*k),H=X.x+s,q=X.y+a,ie=(N+1)*_+U+1;Bt[ie]=S.a*H+S.c*q+S.e,Rt[ie]=S.b*H+S.d*q+S.f}const w=t.canvas.height,R=t.canvas.width,L=h/o,I=d/o;dr.length<w&&(dr=new Int32Array(w),Wr=new Int32Array(w));const C=(N,U)=>(U+1)*_+N+1;for(let N=0;N<o;N++)for(let U=0;U<o;U++){const V=C(U,N),k=V+1,X=V+_,H=X+1,q=U*L,ie=N*I;t.save(),t.setTransform(1,0,0,1,0,0),t.beginPath();let ne=La(t,V,k,X,w,R);N===0&&(ne=ii(t,C(U,-1),_,w,R)||ne),U===0&&(ne=ii(t,C(-1,N),_,w,R)||ne),U===0&&N===0&&(ne=ii(t,C(-1,-1),_,w,R)||ne),N===0&&U===o-1&&(ne=ii(t,C(o,-1),_,w,R)||ne),U===0&&N===o-1&&(ne=ii(t,C(-1,o),_,w,R)||ne),ne&&hu(t,u,h,d,p,q,ie,q+L,ie,q,ie+I,V,k,X,q,ie,L,I),t.restore(),t.save(),t.setTransform(1,0,0,1,0,0),t.beginPath(),ne=La(t,H,X,k,w,R),U===o-1&&(ne=ii(t,C(o,N),_,w,R)||ne),N===o-1&&(ne=ii(t,C(U,o),_,w,R)||ne),U===o-1&&N===o-1&&(ne=ii(t,C(o,o),_,w,R)||ne),ne&&hu(t,u,h,d,p,q+L,ie+I,q,ie+I,q+L,ie,H,X,k,q,ie,L,I),t.restore()}}function ii(t,e,n,i,r){const s=e+1,a=e+n,o=a+1,l=La(t,e,s,a,i,r);return La(t,o,a,s,i,r)||l}function ao(t,e,n){if(Rt[t]>Rt[e]||Rt[t]===Rt[e]&&Bt[t]>Bt[e]){const i=t;t=e,e=i}return Bt[t]+(n-Rt[t])*(Bt[e]-Bt[t])/(Rt[e]-Rt[t])}function La(t,e,n,i,r,s){if(Math.max(Bt[e],Bt[n],Bt[i])<0||Math.min(Bt[e],Bt[n],Bt[i])>s)return!1;let a=e,o=n,l=i,c;Rt[o]<Rt[a]&&(c=a,a=o,o=c),Rt[l]<Rt[o]&&(c=o,o=l,l=c),Rt[o]<Rt[a]&&(c=a,a=o,o=c);const u=Math.max(0,Math.ceil(Rt[a]-.5)),f=Math.min(r,Math.ceil(Rt[l]-.5));if(!(f>u))return!1;for(let d=u;d<f;d++){const p=d+.5,x=ao(a,l,p),m=p<Rt[o]?ao(a,o,p):ao(o,l,p),g=Math.ceil(Math.min(x,m)-.5);dr[d]=g,Wr[d]=Math.max(g,Math.ceil(Math.max(x,m)-.5))}let h=dr[u];t.moveTo(h,u);for(let d=u+1;d<f;d++)dr[d]!==h&&(t.lineTo(h,d),h=dr[d],t.lineTo(h,d));t.lineTo(h,f),h=Wr[f-1],t.lineTo(h,f);for(let d=f-1;d>u;d--)Wr[d-1]!==h&&(t.lineTo(h,d),h=Wr[d-1],t.lineTo(h,d));return t.lineTo(h,u),t.closePath(),!0}function hu(t,e,n,i,r,s,a,o,l,c,u,f,h,d,p,x,m,g){t.clip();const y=(o-s)*(u-a)-(c-s)*(l-a);if(y===0)return;const M=Bt[f],v=Rt[f],T=Bt[h],S=Rt[h],_=Bt[d],b=Rt[d],w=((T-M)*(u-a)-(_-M)*(l-a))/y,R=((_-M)*(o-s)-(T-M)*(c-s))/y,L=((S-v)*(u-a)-(b-v)*(l-a))/y,I=((b-v)*(o-s)-(S-v)*(c-s))/y;t.transform(w,L,R,I,M-w*s-R*a,v-L*s-I*a);const C=Math.max(0,Math.floor(p-r)),N=Math.max(0,Math.floor(x-r)),U=Math.min(n,Math.ceil(p+m+r)),V=Math.min(i,Math.ceil(x+g+r));t.drawImage(e,C,N,U-C,V-N,C,N,U-C,V-N)}const du=(t,e=100)=>{let n=1/0,i=-1/0,r=1/0,s=-1/0;return t.forEach(a=>{if(a.isEraser)return;(a.type==="text"&&a.text&&a.points.length>0?[...a.points,...p_(f_(a).ink,a.points[0],vs(a))]:a.points).forEach(l=>{l.x<n&&(n=l.x),l.x>i&&(i=l.x),l.y<r&&(r=l.y),l.y>s&&(s=l.y)})}),n===1/0?null:{minX:n-e,minY:r-e,maxX:i+e,maxY:s+e}},A_=(t,e,n,i,r)=>{const s=e.points.map(a=>({x:(a.x-n)*r,y:(a.y-i)*r}));if(e.type==="text"&&e.text&&s.length>0){const a=uc(e,e.fontSize||40);t.font=a.font,t.letterSpacing=a.letterSpacing,t.fillStyle=e.color,t.textAlign=a.align,t.textBaseline="middle",e.isEraser?t.globalCompositeOperation="destination-out":e.isDrawBehind?t.globalCompositeOperation="destination-over":e.isDrawInside?t.globalCompositeOperation="source-atop":t.globalCompositeOperation="source-over",t.save();const[o,l,c,u]=vs(e);t.transform(o*r,l*r,c*r,u*r,s[0].x,s[0].y),a.lines.forEach(f=>{t.fillText(f.text,0,f.y)}),t.restore()}else if(!(e.type==="image"&&Gd(t,e,s,null))){if(s.length>0){e.isEraser?(t.globalCompositeOperation="destination-out",t.fillStyle="#000000"):e.isDrawBehind?(t.globalCompositeOperation="destination-over",t.fillStyle=e.color):e.isDrawInside?(t.globalCompositeOperation="source-atop",t.fillStyle=e.color):(t.globalCompositeOperation="source-over",t.fillStyle=e.color),t.beginPath(),t.moveTo(s[0].x,s[0].y);for(let a=1;a<s.length;a++)t.lineTo(s[a].x,s[a].y);t.closePath(),t.fill()}}},w_=4096*4096,R_=32767,P_=1024*1024,fu=(t,e,n,i)=>({minX:t,maxX:n,minY:e,maxY:i,width:n-t,height:i-e,cx:(t+n)/2,cy:(e+i)/2}),L_=(t,e=!1)=>{if(t.length===0)return null;if(e&&!t.some(_=>_.isEraser||_.type==="image")){const _=du(t.filter(b=>!b.isDrawInside),0);return _&&fu(_.minX,_.minY,_.maxX,_.maxY)}const n=du(t);if(!n)return null;const{minX:i,minY:r,maxX:s,maxY:a}=n,o=s-i,l=a-r;if(!Number.isFinite(o*l))return null;const c=Math.min(1,Math.sqrt((e?P_:w_)/(o*l)),R_/Math.max(o,l)),u=document.createElement("canvas");u.width=Math.ceil(o*c),u.height=Math.ceil(l*c);const f=u.getContext("2d",{willReadFrequently:!0});if(!f)return null;hc(f,t,(_,b)=>A_(_,b,i,r,c));const d=f.getImageData(0,0,u.width,u.height).data;let p=u.width,x=0,m=u.height,g=0,y=!1;for(let _=0;_<u.height;_++)for(let b=0;b<u.width;b++){const w=(_*u.width+b)*4;d[w+3]>0&&(y=!0,b<p&&(p=b),b>x&&(x=b),_<m&&(m=_),_>g&&(g=_))}if(!y)return null;const M=p/c+i,v=(x+1)/c-1+i,T=m/c+r,S=(g+1)/c-1+r;return fu(M,T,v,S)},Qa=t=>{let e=t|0;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}},C_=1,I_=2,D_=3,N_=1e3,O_=(t,e,n=100,i=2,r=.45,s=1,a=Math.random)=>{if(t<=0||e<=0)return null;const o=Math.ceil(t/i),l=Math.ceil(e/i),c=document.createElement("canvas");c.width=o,c.height=l;const u=c.getContext("2d");if(!u)return null;const f=u.createImageData(o,l),h=new Uint32Array(f.data.buffer);for(let x=0;x<h.length;x++)a()<r&&(h[x]=n<<24|0);if(u.putImageData(f,0,0),s===1)return c;const d=document.createElement("canvas");d.width=Math.ceil(o*s),d.height=Math.ceil(l*s);const p=d.getContext("2d");return p?(p.imageSmoothingEnabled=!1,p.drawImage(c,0,0,d.width,d.height),d):null},oo=256,U_=9;let Ls=null;const pu=(t,e)=>Float32Array.from({length:t*t},()=>e()),mu=(t,e,n,i)=>{const r=Math.floor(n),s=Math.floor(i),a=n-r,o=i-s,l=a*a*(3-2*a),c=o*o*(3-2*o),u=r%e,f=s%e,h=(u+1)%e,d=(f+1)%e,p=t[f*e+u],x=t[f*e+h],m=t[d*e+u],g=t[d*e+h];return(p+(x-p)*l)*(1-c)+(m+(g-m)*l)*c},gu=(t=1)=>{if(Ls&&Ls.cell===t)return Ls.canvas;const e=Qa(C_),n=oo,i=Math.round(oo/2.5),r=pu(n,e),s=pu(i,e),a=Math.ceil(oo*t),o=document.createElement("canvas");o.width=a,o.height=a;const l=o.getContext("2d");if(!l)return null;const c=l.createImageData(a,a),u=c.data;for(let f=0;f<a;f++){const h=(f+.5)/a;for(let d=0;d<a;d++){const p=(d+.5)/a,x=.65*mu(r,n,p*n,h*n)+.35*mu(s,i,p*i,h*i);u[(f*a+d)*4+3]=Math.round(U_*Math.max(0,Math.min(1,(x-.5)*2.6+.5)))}}return l.putImageData(c,0,0),Ls={cell:t,canvas:o},o},_u=(t,e,n=1)=>O_(t,e,100,2,.45,n,Qa(I_)),Wn=(t,e)=>{if(!(e.length<2)){t.beginPath(),t.moveTo(e[0].x,e[0].y);for(let n=1;n<e.length-1;n++){const i=(e[n].x+e[n+1].x)/2,r=(e[n].y+e[n+1].y)/2;t.quadraticCurveTo(e[n].x,e[n].y,i,r)}t.lineTo(e[e.length-1].x,e[e.length-1].y)}},dc=(t,e)=>{if(!(e.length<2)){t.beginPath(),t.moveTo(e[0].x,e[0].y);for(let n=1;n<e.length;n++)t.lineTo(e[n].x,e[n].y)}},Li=3,F_=(t,e,n,i,r,s,a,o,l,c,u,f,h,d,p=[],x=800,m=0,g=1,y=1e3)=>{const M=n+t*r,v=i+t,T=Math.floor(e/250),S=M,_=2*r,b=o*-Ie*Li;let w={...a},R=null;if(s!=="flat"){if(s==="forward")w.z-=_,w.x=u+Math.sin(S)*50,w.y=f+Math.cos(S*.7)*50,w.z<b-1e3&&(w.z=500);else if(s==="spiral")w.z-=_*1.5,w.x=u+Math.cos(S)*200,w.y=f+Math.sin(S)*200,w.z<b-1e3&&(w.z=500);else if(s==="yoyo")w.z=(500+b)/2+Math.sin(S*.5)*(Math.abs(b)+500)/2,w.x=u+Math.sin(S*2)*20,w.y=f;else if(s==="pulse")w.z-=_*(2+Math.sin(S*3)),w.x=u+Math.sin(S*5)*10,w.y=f+Math.cos(S*5)*10,w.z<b-1e3&&(w.z=500);else if(s==="twist")w.z-=_*1.2,w.x=u,w.y=f,w.rotation=Math.sin(S*.5)*.5,w.z+=Math.sin(S*.25)*400,w.z<b-1e3&&(w.z=500);else if(s==="arc")w.z=h+1200,w.y=f,w.x=u+Math.sin(S*.4)*800;else if(s==="orbit"){d.azimuth+=(d.targetAzimuth-d.azimuth)*.1,d.elevation+=(d.targetElevation-d.elevation)*.1;const I=1200,C=I*Math.sin(d.azimuth)*Math.cos(d.elevation),N=I*Math.sin(d.elevation),U=I*Math.cos(d.azimuth)*Math.cos(d.elevation);w.x=u+C+d.panOffsetX,w.y=f+N+d.panOffsetY,w.z=h+U}else if(s==="crane")w.y=f+Math.sin(S*.3)*400,w.z=h+1200-Math.cos(S*.3)*150,w.x=u+Math.sin(S*.15)*30;else if(s==="truck")w.x=u+Math.sin(S*.2)*400,w.y=f,w.z=h+1200+Math.abs(Math.cos(S*.2))*150;else if(s==="zoom")w.x=u,w.y=f,w.z=h+1200;else if(s==="storytelling"){const Pe=se=>{const de=.7*y/(2*Math.max(se.radius,1)),Be=Math.min(2.6,x/280);return Math.max(.3,Math.min(Be,de))},Z=se=>{const de=Pe(se),Be=x*(1-de)/de;return se.z*g-m-Be},le=se=>({x:se.x,y:se.y,z:Z(se)}),ce=se=>.05*(x/Pe(se)),me=p.length;if(me===0)w.x=u,w.y=f,w.z=h+1200,w.rotation=0;else if(me===1){const se=le(p[0]);w.x=se.x,w.y=se.y,w.z=se.z+Math.sin(S*.5)*ce(p[0]),w.rotation=0,R=p[0].layerIndex}else{const de=.6666666666666667,De=.15*Math.max(0,S-4.5);let Te=(De-de/(2*Math.PI)*Math.sin(2*Math.PI*De))%me;Te<0&&(Te+=me);const Ae=Math.floor(Te),ze=Te-Ae,He=p.map(le),Ye=tt=>He[(tt%me+me)%me],Oe=Ye(Ae-1),at=Ye(Ae),Ke=Ye(Ae+1),je=Ye(Ae+2),mt=(tt,it,nt,fe,ge)=>.5*(2*it+(-tt+nt)*ge+(2*tt-5*it+4*nt-fe)*ge*ge+(-tt+3*it-3*nt+fe)*ge*ge*ge);me===2?(w.x=at.x+(Ke.x-at.x)*ze,w.y=at.y+(Ke.y-at.y)*ze,w.z=at.z+(Ke.z-at.z)*ze):(w.x=mt(Oe.x,at.x,Ke.x,je.x,ze),w.y=mt(Oe.y,at.y,Ke.y,je.y,ze),w.z=mt(Oe.z,at.z,Ke.z,je.z,ze));const At=(1+Math.cos(2*Math.PI*Te))/2,F=(1-ze)*ce(p[Ae])+ze*ce(p[(Ae+1)%me]);w.z+=Math.sin(S*.5)*F*At,w.rotation=0,R=(1-ze)*p[Ae].layerIndex+ze*p[(Ae+1)%me].layerIndex}}}let L={x:0,y:0,z:0};if(l&&s!=="flat"){const I={low:.8,medium:2,high:3.5},C={low:1,medium:1,high:2.5},N=I[c],U=C[c],V=v,k=V*qp*U,X=Math.sin(k)*3+Math.cos(k*1.3)*2,H=Math.cos(k*.9)*3+Math.sin(k*1.4)*2,q=V*Zp*U,ie=Math.sin(q)*.5+Math.cos(q*1.7)*.4,ne=Math.cos(q*1.2)*.5+Math.sin(q*2.3)*.4,Pe=Math.sin(q*1.5)*.5,Z=(X+ie)*N,le=(H+ne)*N,ce=(X*1.5+Pe)*N;w.x+=Z,w.y+=le,w.z+=ce,L={x:Z,y:le,z:ce,r:0};const me=V*U;L.r=(Math.sin(me*1.1)*.005+Math.cos(me*3.7)*.003)*N,w.rotation+=L.r}return{accumulatedTime:M,accumulatedHandheldTime:v,wiggleFrame:T,newCamera:w,newShake:L,focusLayerIndex:R}},B_=(t,e)=>t?e?"#000000":"#050505":e?"#ffffff":"#f8f9fa",k_=(t,e,n,i,r,s)=>{if(t.globalAlpha=1,t.setTransform(1,0,0,1,0,0),t.filter="none",t.globalCompositeOperation="source-over",t.fillStyle=B_(i,r),t.fillRect(0,0,e,n),s&&!r){const a=s,o=Math.max(e/a.width,n/a.height),l=(e-a.width*o)/2,c=(n-a.height*o)/2;t.drawImage(a,0,0,a.width,a.height,l,c,a.width*o,a.height*o),i&&(t.globalCompositeOperation="multiply",t.fillStyle="rgba(5, 5, 5, 0.9)",t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over")}},Hd={purple:"rgb(154, 15, 249)"},z_={controlLabel:{family:"'Manrope', sans-serif"}},Ca=(t,e,n)=>Math.max(e,Math.min(n,t)),Ia=72,G_=(t,e,n,i,r,s)=>{t.save(),t.font=`600 11px ${z_.controlLabel.family}`;const o=t.measureText(e).width+20,l=Ca(n,16,r-o-16),c=Ca(i-22-12,Ia,s-Ia-22);t.fillStyle=Hd.purple,t.beginPath(),t.roundRect(l,c,o,22,22/2),t.fill(),t.fillStyle="#ffffff",t.textBaseline="middle",t.fillText(e,l+10,c+22/2+.5),t.restore()},H_=(t,e,n,i,r,s,a,o,l,c,u,f,h=!0)=>{if(!(i==="drawing"&&r==="move"&&s.layerBB))return u&&(u.style.opacity="0",u.style.pointerEvents="none"),null;const d=s,p=d.layerBB,x=d.isActive?d.currentTransform:{x:0,y:0,scale:1,rotation:0},m=d.centerX,g=d.centerY,y=Math.sin(x.rotation),M=Math.cos(x.rotation),v=x.scaleX!==void 0||x.scaleY!==void 0,T=v?Math.max(.01,x.scaleX??x.scale):x.scale,S=v?Math.max(.01,x.scaleY??x.scale):x.scale,b=a*-150-c,w=rn/(rn+b),R=(de,Be)=>{const De=de-m,Ce=Be-g,Te=(De*M-Ce*y)*T,Ae=(De*y+Ce*M)*S,ze=Te+m+x.x,He=Ae+g+x.y,Ye=ze*w,Oe=He*w,at=e/2+Ye*(o||1)+(l?.x||0),Ke=n/2+Oe*(o||1)+(l?.y||0);return{x:at,y:Ke}},L=R(p.minX,p.minY),I=R(p.maxX,p.minY),C=R(p.maxX,p.maxY),N=R(p.minX,p.maxY),U=R(p.cx,p.minY),V=R(p.cx,p.maxY),k=R(p.minX,p.cy),X=R(p.maxX,p.cy),H=120/w/(o||1),q=R(m,p.minY-H),ie=R(p.cx,p.cy),ne={tl:L,tr:I,br:C,bl:N,rotate:q,center:ie,mt:U,mb:V,ml:k,mr:X};if(!h)return u&&(u.style.opacity="0",u.style.pointerEvents="none"),ne;t.setTransform(1,0,0,1,0,0),t.lineWidth=2;const Pe=d.sceneLabel?Hd.purple:"#3b82f6";t.strokeStyle=Pe,t.beginPath(),t.moveTo(L.x,L.y),t.lineTo(I.x,I.y),t.lineTo(C.x,C.y),t.lineTo(N.x,N.y),t.closePath(),t.stroke();const Z={x:(L.x+I.x)/2,y:(L.y+I.y)/2};t.beginPath(),t.moveTo(Z.x,Z.y),t.lineTo(q.x,q.y),t.stroke(),t.fillStyle="#ffffff",t.lineWidth=1.5;const le=(de,Be)=>{t.beginPath(),t.arc(de.x,de.y,Be==="rotate"?5:6,0,Math.PI*2),t.fill(),t.stroke()},ce=(de,Be)=>{t.save(),t.translate(de.x,de.y),t.rotate(Be);const Ae=-14/2,ze=-4/2;t.beginPath(),t.moveTo(Ae+2,ze),t.arcTo(Ae+14,ze,Ae+14,ze+4,2),t.arcTo(Ae+14,ze+4,Ae,ze+4,2),t.arcTo(Ae,ze+4,Ae,ze,2),t.arcTo(Ae,ze,Ae+14,ze,2),t.closePath(),t.fill(),t.stroke(),t.restore()};le(L,"scale"),le(I,"scale"),le(C,"scale"),le(N,"scale");const me=Math.atan2(I.y-L.y,I.x-L.x),se=Math.atan2(N.y-L.y,N.x-L.x);if(ce(U,me),ce(V,me),ce(k,se),ce(X,se),t.fillStyle=Pe,le(q,"rotate"),d.sceneLabel&&G_(t,d.sceneLabel,Math.min(L.x,I.x,C.x,N.x),Math.min(L.y,I.y,C.y,N.y),e,n),u){const de={x:(N.x+C.x)/2,y:(N.y+C.y)/2};if(d.sceneLabel){const Be=Ca(de.y,Ia,n-Ia-40);de.x=Be===de.y?Ca(de.x,64,e-64):e/2,de.y=Be}u.style.transform=`translate(${de.x}px, ${de.y+16}px) translate(-50%, 0)`,u.style.opacity=d.isActive?"0":"1",u.style.pointerEvents=d.isActive?"none":"auto"}return ne},lo=1800,xu=1200,co=9,V_=4,W_=6,X_=(t,e,n,i,r)=>{const s=r-i;if(s<0||s>=lo+xu)return!1;const a=s<=lo?1:1-(s-lo)/xu;if(a<=0||!Number.isFinite(e)||!Number.isFinite(n))return!1;t.save(),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=a,t.lineCap="round";const o=new Path2D;o.moveTo(e+co,n),o.arc(e,n,co,0,Math.PI*2);const l=co+V_,c=l+W_;return o.moveTo(e+l,n),o.lineTo(e+c,n),o.moveTo(e-l,n),o.lineTo(e-c,n),o.moveTo(e,n+l),o.lineTo(e,n+c),o.moveTo(e,n-l),o.lineTo(e,n-c),t.strokeStyle="rgba(255, 255, 255, 0.9)",t.lineWidth=3.5,t.stroke(o),t.strokeStyle="#9a0ff9",t.lineWidth=1.5,t.stroke(o),t.fillStyle="#9a0ff9",t.beginPath(),t.arc(e,n,1.5,0,Math.PI*2),t.fill(),t.restore(),!0},Y_=(t,e)=>{const n=Vd(t,e);return(i,r)=>{const s={x:0,y:0,scale:0,opacity:0};return n(i,r,s),s}},Vd=(t,e)=>(n,i,r)=>{if(!e.isCinematic){const l=t.z-e.camera.z,c=rn/(rn+l),u=n*c,f=i*c;r.x=e.centerXScreen+u*e.viewZoom+e.viewPan.x,r.y=e.centerYScreen+f*e.viewZoom+e.viewPan.y,r.scale=c*e.viewZoom,r.opacity=1;const h=e.flatDistort;if(h){const d=r.x-h.cx,p=r.y-h.cy,x=d/h.hx,m=p/h.hy,g=x*x+m*m,y=1+h.k*(h.k<0?Math.min(g,1/(-3*h.k)):g);r.x=h.cx+d*y,r.y=h.cy+p*y}return}let s=(n-t.camX)*t.layerScale,a=(i-t.camY)*t.layerScale;if(!t.isLocked3D&&e.camRot!==0){const l=s*e.cosR-a*e.sinR,c=s*e.sinR+a*e.cosR;s=l,a=c}if(e.isArcOrOrbit&&!t.isLocked3D){const l=e.camera.x-e.shake.x,c=e.camera.y-e.shake.y;s+=(l-e.poiX)*e.arcPivotScale,e.cinematicType==="orbit"&&(a+=(c-e.poiY)*e.arcPivotScale)}let o=1;if(e.distortionK!==0&&!t.isLocked3D&&e.distortOrigin){const l=e.distortOrigin,c=s-l.x,u=a-l.y,f=c/e.distortCenterX,h=u/e.distortCenterY;o=1+e.distortionK*(f*f+h*h),s=l.x+c*o,a=l.y+u*o}else if(e.distortionK!==0&&!t.isLocked3D){const l=s/e.distortCenterX,c=a/e.distortCenterY,u=l*l+c*c;o=1+e.distortionK*u,s*=o,a*=o}r.x=e.centerXScreen+s*e.viewZoom+e.viewPan.x,r.y=e.centerYScreen+a*e.viewZoom+e.viewPan.y,r.scale=t.layerScale*e.viewZoom,r.opacity=t.layerOpacity},q_=(t,e,n,i)=>{t.setTransform(1,0,0,1,0,0),t.strokeStyle="rgba(59, 130, 246, 0.3)",t.lineWidth=1,t.setLineDash([5,5]);const r=e/2+i;t.beginPath(),t.moveTo(r,0),t.lineTo(r,n),t.stroke(),t.setLineDash([])},Mn=50,Z_=1,$_=2.5,K_=2,J_="rgba(255, 255, 255, 0.4)",Q_="rgba(255, 255, 255, 0.6)",j_=(t,e,n,i,r,s)=>{if(e===0||n===0)return;const a=Math.min(Z_+Math.max(0,i-1)*.5,$_),o=(0-e/2-r)/i,l=(e-e/2-r)/i,c=(0-n/2-s)/i,u=(n-n/2-s)/i,f=Math.floor(o/Mn)*Mn,h=Math.ceil(l/Mn)*Mn,d=Math.floor(c/Mn)*Mn,p=Math.ceil(u/Mn)*Mn;t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="exclusion",t.fillStyle=J_,t.beginPath();for(let g=f;g<=h;g+=Mn)for(let y=d;y<=p;y+=Mn){if(g===0&&y===0)continue;const M=e/2+g*i+r,v=n/2+y*i+s;t.moveTo(M+a,v),t.arc(M,v,a,0,Math.PI*2)}t.fill();const x=e/2+r,m=n/2+s;x>=-4&&x<=e+4&&m>=-4&&m<=n+4&&(t.fillStyle=Q_,t.beginPath(),t.arc(x,m,K_,0,Math.PI*2),t.fill()),t.restore()},ex="rgba(248, 249, 250, 0.5)",tx="rgba(5, 5, 5, 0.5)",nx="rgba(0, 0, 0, 0.55)",ix="rgba(255, 255, 255, 0.6)",rx=(t,e,n,i,r,s,a)=>{const o=i,l=e/2+s.x*o+r.x,c=n/2+s.y*o+r.y,u=l+s.w*o,f=c+s.h*o;t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",t.fillStyle=a?tx:ex,t.beginPath(),t.rect(0,0,e,n),t.rect(l,c,u-l,f-c),t.fill("evenodd");const h=Math.round(l)+.5,d=Math.round(c)+.5;t.strokeStyle=a?ix:nx,t.lineWidth=1,t.strokeRect(h,d,Math.round(u)-Math.round(l),Math.round(f)-Math.round(c)),t.restore()},sx=(t,e,n,i,r,s,a,o,l,c)=>{if(!n)return{viewZoomOffset:e};const u=r?r.x:0,f=r?r.y:0,h=r?r.z:c(s),d=a,p=t.z+(i?e:0),x=Math.max(10,d+(h-p)),m=Math.max(5,Math.floor(x*(o/(l*.55)))),g=h+Math.round((p-h)/m)*m,y=g-p;i?e+=y:t.z+=y;const M=d+(h-g);if(M>10){const v=d/Math.max(10,d+(h-p)),T=d/M;if(Number.isFinite(v)&&Number.isFinite(T)&&Math.abs(T)>1e-5){const S=(u-t.x)*v,_=(f-t.y)*v,b=Math.round(S/o)*o,w=Math.round(_/o)*o;t.x=u-b/T,t.y=f-w/T}}return{viewZoomOffset:e}},ax=1.5,ox=8,lx=.85,cx=t=>t-lx*Math.sin(2*Math.PI*t)/(2*Math.PI),ux=t=>Math.min(ox,Math.max(ax,t||0)),Yi={hold:0,offset:0};function hx(t,e){return Yi.hold!==0&&Yi.hold!==e&&(Yi.offset+=t/Yi.hold-t/e),Yi.hold=e,t/e+Yi.offset}function dx(t,e){const n=e.length;if(n===0)return null;if(n===1)return{from:e[0],to:e[0],k:0};const i=2*(n-1),r=(t%i+i)%i,s=Math.floor(r),a=o=>e[o<=n-1?o:i-o];return{from:a(s),to:a((s+1)%i),k:cx(r-s)}}const Wd=.68,uo=2,qi=2,fx="diorame-force-blur-compat";let Cs=null;function px(){if(Cs===null)try{Cs=localStorage.getItem(fx)==="true"}catch{Cs=!1}return Cs}const yu=[null,null];function vu(t,e,n){let i=yu[t];return i||(i=document.createElement("canvas"),yu[t]=i),i.width<e&&(i.width=e),i.height<n&&(i.height=n),i.getContext("2d")}const il=(t,e,n,i,r)=>{if(n<.5||i<4||r<4){t.drawImage(e,0,0);return}const s=vu(0,i+qi,r+qi),a=vu(1,i+qi,r+qi);if(!s||!a){t.drawImage(e,0,0);return}const o=[s,a],l=Math.max(0,Math.floor(Math.log2(Math.min(i,r)/uo))-1),c=Math.log2(Math.max(1,n/Wd)),u=Math.min(l,Math.floor(c)),f=Math.min(1,Math.max(0,c-u)),h=S=>[Math.max(uo,Math.round(i/Math.pow(2,S))),Math.max(uo,Math.round(r/Math.pow(2,S)))];let d=e,p=i,x=r,m=0;const g=(S,_)=>{const b=o[m];b.clearRect(0,0,S+qi,_+qi),b.drawImage(d,0,0,p,x,0,0,S,_),d=b.canvas,p=S,x=_,m=1-m};for(let S=1;S<=u;S++)g(...h(S));u===0&&g(i,r);const y=1-m,M=p,v=x;g(...h(u+1));const T=o[y];for(T.save(),T.globalCompositeOperation="destination-out",T.fillStyle=`rgba(0,0,0,${f})`,T.fillRect(0,0,M,v),T.globalCompositeOperation="lighter",T.globalAlpha=f,T.drawImage(d,0,0,p,x,0,0,M,v),T.restore(),d=T.canvas,p=M,x=v,m=1-y;p*4<=i&&x*4<=r;)g(p*2,x*2);t.drawImage(d,0,0,p,x,0,0,i,r)};let Zi=null;function mx(){if(Zi!==null)return Zi;if(typeof window>"u")return!0;try{const t=document.createElement("canvas");t.width=10,t.height=10;const e=t.getContext("2d");return e?(e.fillStyle="rgba(255, 0, 0, 1)",e.fillRect(4,4,2,2),e.clearRect(0,0,10,10),e.filter="blur(2px)",e.fillStyle="rgba(255, 0, 0, 1)",e.fillRect(4,4,2,2),e.filter="none",Zi=e.getImageData(2,2,1,1).data[3]>0,Zi):(Zi=!0,!0)}catch{return Zi=!0,!0}}const Xd=()=>mx()&&!px(),gx="/textures/texture-riso_plus.png",ho=50,Su=170;let fo=null,Fr=!1;function _x(){if(fo)return fo;if(Fr||typeof window>"u")return null;Fr=!0;const t=new Image;return t.src=gx,t.onload=()=>{try{const e=document.createElement("canvas");e.width=t.naturalWidth,e.height=t.naturalHeight;const n=e.getContext("2d");if(!n){Fr=!1;return}n.drawImage(t,0,0);const i=n.getImageData(0,0,e.width,e.height),r=i.data,s=Su-ho;for(let a=0;a<r.length;a+=4){const o=r[a];let l;o<=ho?l=0:o>=Su?l=255:l=Math.round((o-ho)/s*255),r[a]=l,r[a+1]=l,r[a+2]=l,r[a+3]=l}n.putImageData(i,0,0),fo=e}catch{Fr=!1}},t.onerror=()=>{Fr=!1},null}const xx=(t,e,n,i,r,s)=>{if(i<=.01)return;const a=2e3+(1-Math.pow(i,.5))*4e3,o=Yp*i,l=Math.max(0,s-a),c=1-Math.exp(-l*o);c>.01&&(t.globalCompositeOperation="source-atop",t.fillStyle=r?"#050505":"#f8f9fa",t.globalAlpha=Math.min(1,c),t.fillRect(0,0,e,n),t.globalAlpha=1,t.globalCompositeOperation="source-over")},yx=(t,e,n,i,r,s=1)=>{t.save();const a=(r?35:20)*s*n+i;t.globalCompositeOperation=r?"lighter":"source-over",t.globalAlpha=r?1:.3+n*.4,Xd()?(t.filter=`blur(${a}px)`,t.drawImage(e,0,0)):il(t,e,a,e.width,e.height),t.restore()},vx=(t,e,n,i,r,s,a=1)=>{t.save(),t.globalCompositeOperation="destination-out",t.globalAlpha=i*.6,t.drawImage(r,0,0,e,n);const o=_x();o&&(t.globalCompositeOperation="destination-out",t.globalAlpha=i,t.drawImage(o,0,0,e,n)),s.clearRect(0,0,e,n),s.drawImage(t.canvas,0,0),t.globalCompositeOperation="multiply",t.globalAlpha=i*.15,t.drawImage(s.canvas,0,0),t.globalCompositeOperation="screen",t.globalAlpha=i*.08,t.drawImage(s.canvas,2*a,1*a),t.drawImage(s.canvas,-1*a,-2*a),t.restore()},Sx=(t,e,n,i,r,s,a,o)=>{const l=n.getContext("2d"),c=i.getContext("2d");c.clearRect(0,0,r,s),o||(c.fillStyle="#FFFFFF",c.fillRect(0,0,r,s));const u=(d,p,x)=>{l.clearRect(0,0,r,s),o?(l.globalCompositeOperation="source-over",l.drawImage(e,0,0),l.globalCompositeOperation="source-in",l.fillStyle=d,l.fillRect(0,0,r,s),l.globalCompositeOperation="multiply",l.drawImage(e,0,0)):(l.globalCompositeOperation="source-over",l.fillStyle="#FFFFFF",l.fillRect(0,0,r,s),l.drawImage(e,0,0),l.globalCompositeOperation="screen",l.fillStyle=d,l.fillRect(0,0,r,s)),c.globalCompositeOperation=x;const m=(r-r*p)/2,g=(s-s*p)/2;c.drawImage(n,m,g,r*p,s*p)},f=o?["#FF0000","#00FF00","#0000FF"]:["#00FFFF","#FF00FF","#FFFF00"],h=o?"lighten":"multiply";u(f[0],1+.03*a,h),u(f[1],1+.015*a,h),u(f[2],1,h),t.drawImage(i,0,0)},Mx=(t,e,n,i)=>{if(i<=.01)return;const r=t.createRadialGradient(e/2,n/2,n/3,e/2,n/2,n*.8);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,`rgba(0,0,0,${.95*i})`),t.fillStyle=r,t.fillRect(0,0,e,n)},Ex=(t,e,n,i,r,s=Math.random)=>{t.globalCompositeOperation="overlay",t.globalAlpha=r;const a=s()*100-50,o=s()*100-50,l=t.createPattern(e,"repeat");l?(t.fillStyle=l,t.save(),t.translate(a,o),t.fillRect(-a,-o,n+Math.abs(a),i+Math.abs(o)),t.restore()):t.drawImage(e,0,0),t.globalAlpha=1},bx=(t,e,n,i,r,s)=>{const a=s*123.456,o=S=>{const _=Math.sin(a+S)*1e4;return _-Math.floor(_)};t.save(),t.globalCompositeOperation="overlay";const l=r<=.2?.15:r>=.8?.65:.35;t.globalAlpha=l;const c=Math.hypot(n,i),u=.5,f=Math.min(e.width,e.height),h=c*1.05/f,d=Math.max(u,h),p=f*d,m=Math.max(0,p-c)/2,g=o(1)*Math.PI*2,y=(o(2)-.5)*2*(m*.9),M=(o(3)-.5)*2*(m*.9),v=o(4)>.5?1:-1,T=o(5)>.5?1:-1;t.translate(n/2,i/2),t.rotate(g),t.translate(y,M),t.scale(d*v,d*T),t.drawImage(e,-e.width/2,-e.height/2),t.restore()};let ri=null;function Tx(t,e,n,i){ri||(ri=document.createElement("canvas"));const r=e+2*i,s=n+2*i;ri.width<r&&(ri.width=r),ri.height<s&&(ri.height=s);const a=ri.getContext("2d");return a?(a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="copy",a.imageSmoothingEnabled=!1,a.drawImage(t,0,0,e,n,i,i,e,n),a.globalCompositeOperation="source-over",a.drawImage(t,0,0,e,1,i,0,e,i),a.drawImage(t,0,n-1,e,1,i,i+n,e,i),a.drawImage(t,0,0,1,n,0,i,i,n),a.drawImage(t,e-1,0,1,n,i+e,i,i,n),a.drawImage(t,0,0,1,1,0,0,i,i),a.drawImage(t,e-1,0,1,1,i+e,0,i,i),a.drawImage(t,0,n-1,1,1,0,i+n,i,i),a.drawImage(t,e-1,n-1,1,1,i+e,i+n,i,i),a.imageSmoothingEnabled=!0,ri):null}function Ax(t,e=!1){const n=Math.ceil(2*t);if(!e)return n;const i=Math.pow(2,Math.floor(Math.log2(Math.max(1,t/Wd)))+2);return Math.ceil(n/i)*i}const rl=(t,e,n)=>{t.save();const i=Xd(),r=e.width,s=e.height,a=Ax(n,!i),o=n>.5?Tx(e,r,s,a):null;o?(t.translate(-a,-a),i?(t.filter=`blur(${n}px)`,t.drawImage(o,0,0,r+2*a,s+2*a,0,0,r+2*a,s+2*a)):il(t,o,n,r+2*a,s+2*a)):n>.5&&!i?il(t,e,n,r,s):(n>.5&&(t.filter=`blur(${n}px)`),t.drawImage(e,0,0)),t.restore(),t.filter="none"},wx=!(typeof window<"u"&&new URLSearchParams(window.location.search).get("dofprint")==="0"),Rx=()=>wx,hs=3,sl=2,Is=[];function po(t,e){const n=document.createElement("canvas");return n.width=t,n.height=e,n}function Px(t,e){let n=Is.find(s=>s.w===t&&s.h===e);if(n)return n;const i=Math.max(1,Math.ceil(t/sl)),r=Math.max(1,Math.ceil(e/sl));return n={w:t,h:e,masks:Array.from({length:hs},()=>po(i,r)),soft:po(i,r),blur:po(t,e)},Is.unshift(n),Is.length>2&&Is.pop(),n}function Lx(t,e,n){const i=Px(Math.floor(t),Math.floor(e));for(const r of i.masks)r.getContext("2d").clearRect(0,0,r.width,r.height);return{pool:i,rmax:n,used:new Array(hs).fill(!1)}}const Cx=(t,e)=>e<.5||t.rmax<=0?0:Math.max(0,Math.min(hs,e/t.rmax*hs));function Ix(t,e,n){const i=Cx(t,n),r=Math.floor(i),s=i-r;t.pool.masks.forEach((a,o)=>{const l=o+1,c=l===r?1:l===r+1?s:0;if(!t.used[o]&&c===0)return;const u=a.getContext("2d");c<1&&(u.globalCompositeOperation="destination-out",u.drawImage(e,0,0,a.width,a.height)),c>0&&(u.globalCompositeOperation="source-over",u.globalAlpha=c,u.drawImage(e,0,0,a.width,a.height),u.globalAlpha=1,t.used[o]=!0),u.globalCompositeOperation="source-over"})}function Dx(t,e,n){const{blur:i,soft:r,masks:s}=n.pool,a=i.getContext("2d"),o=r.getContext("2d");t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",s.forEach((l,c)=>{if(!n.used[c])return;const u=n.rmax*(c+1)/hs;a.clearRect(0,0,i.width,i.height),rl(a,e,u),o.clearRect(0,0,r.width,r.height),rl(o,l,u/(2*sl)),a.globalCompositeOperation="destination-in",a.drawImage(r,0,0,i.width,i.height),a.globalCompositeOperation="source-over",t.drawImage(i,0,0)}),t.restore()}const Nx=t=>{const e=Qa(D_);return Array.from({length:t}).map(()=>{const n=e(),i=4+Math.floor(n*3),r=[],s=e();for(let a=0;a<i;a++){const o=a/i*Math.PI*2,l=.5+(Math.sin(s*100+a)*.5+.5)*1.5,c=Math.cos(o)*l,u=Math.sin(o)*l*.4;r.push({x:c,y:u})}return{x:(e()-.5)*3e3,y:(e()-.5)*2e3,z:e()*-2500,r:e()*7+2.5,a:e()*.5+.1,vx:(e()-.5)*.45,vy:(e()-.5)*.45,shade:n,rotation:e()*Math.PI*2,rotationSpeed:(e()-.5)*.02,strokeShape:r}})},Ox=(t,e,n,i)=>{let r=!1;const s=i.intensity,a=i.type,o=i.size;return e.forEach(l=>{if(l.x+=l.vx,l.y+=l.vy,l.rotation+=l.rotationSpeed,l.x>1500?l.x=-1500:l.x<-1500&&(l.x=1500),l.y>1e3?l.y=-1e3:l.y<-1e3&&(l.y=1e3),l.z<=i.z+50&&l.z>i.z-Ie+50){const c=n(l.x,l.y);if(c.opacity>.01){const u=Math.min(1,s*1.5*c.opacity),f=l.shade<.5?Math.floor(l.shade*120):195+Math.floor((l.shade-.5)*120);if(t.fillStyle=`rgba(${f}, ${f}, ${f}, ${u})`,a==="circle")t.beginPath(),t.arc(c.x,c.y,l.r*o*c.scale,0,Math.PI*2),t.fill();else{if(t.save(),t.translate(c.x,c.y),t.rotate(l.rotation),a==="square"){const h=l.r*o*c.scale*2;t.fillRect(-h/2,-h/2,h,h)}else{const h=l.r*o*c.scale;if(t.beginPath(),l.strokeShape.length){t.moveTo(l.strokeShape[0].x*h,l.strokeShape[0].y*h);for(let d=1;d<l.strokeShape.length;d++)t.lineTo(l.strokeShape[d].x*h,l.strokeShape[d].y*h)}t.fill()}t.restore()}r=!0}}}),r},Ux=t=>{let e=parseInt(t.slice(1,3),16)/255,n=parseInt(t.slice(3,5),16)/255,i=parseInt(t.slice(5,7),16)/255;const r=Math.max(e,n,i),s=Math.min(e,n,i);let a=0,o=0,l=(r+s)/2;if(r!==s){const c=r-s;switch(o=l>.5?c/(2-r-s):c/(r+s),r){case e:a=(n-i)/c+(n<i?6:0);break;case n:a=(i-e)/c+2;break;case i:a=(e-n)/c+4;break}a/=6}return{h:a*360,s:o*100,l:l*100}},Fx=(t,e,n)=>{n/=100;const i=e*Math.min(n,1-n)/100,r=s=>{const a=(s+t/30)%12,o=n-i*Math.max(Math.min(a-3,9-a,1),-1);return Math.round(255*o).toString(16).padStart(2,"0")};return`#${r(0)}${r(8)}${r(4)}`},Mr=(t,e,n)=>{const i=Ux(t),r=10+e*30;return n==="light"?(i.l=Math.min(92,i.l+r),i.s>0&&(i.s=Math.min(100,i.s+e*10))):(i.l=Math.max(20,i.l-r),i.s>0&&(i.s=Math.min(100,i.s+e*30))),Fx(i.h,i.s,i.l)},Er=(t,e)=>{const n=parseInt(t.slice(1,3),16),i=parseInt(t.slice(3,5),16),r=parseInt(t.slice(5,7),16);return`rgba(${n},${i},${r},${e})`},Bx=(t,e,n,i,r,s,a)=>{if(!n)return!1;let o=!1;const l=e.fontSize||40,c=n.x,u=n.y,f=10,[h,d,p,x]=vs(e),m=i(c,u),g=i(c+f*h,u+f*d),y=i(c+f*p,u+f*x);if(m.opacity>.01){o=!0;const M=(g.x-m.x)/f,v=(g.y-m.y)/f,T=(y.x-m.x)/f,S=(y.y-m.y)/f;t.save(),t.setTransform(M,v,T,S,m.x+r,m.y+s);const _=uc(e,l);t.font=_.font,t.letterSpacing=_.letterSpacing,t.globalAlpha=m.opacity,t.textAlign=_.align,t.textBaseline="middle";const b=_.totalHeight,w=Math.round(Math.abs(e.zIndex/Ie));if((a.layerRenderModes?.[w]||"flat")==="grad"){let L=0;for(const le of _.lines){const ce=t.measureText(le.text).width;ce>L&&(L=ce)}const I=_.align;let C=0,N=L;I==="center"?(C=-L/2,N=L/2):I==="right"&&(C=-L,N=0);const U=-b/2,V=b/2,k=(C+N)/2,X=(U+V)/2,H=a.layerGradParams?.[w]||Ut,q=H.angle*Math.PI/180,ie=Math.hypot(N-C,V-U)/2,ne=t.createLinearGradient(k-Math.cos(q)*ie,X-Math.sin(q)*ie,k+Math.cos(q)*ie,X+Math.sin(q)*ie),Pe=e.color,Z=H.intensity;if(H.gradType==="fade"){const le=Math.max(0,1-(.2+Z*.8));ne.addColorStop(0,Er(Pe,1)),ne.addColorStop(1,Er(Pe,le))}else ne.addColorStop(0,Mr(Pe,Z,"light")),ne.addColorStop(.5,Pe),ne.addColorStop(1,Mr(Pe,Z,"dark"));t.fillStyle=ne}else t.fillStyle=e.color;_.lines.forEach(L=>{t.fillText(L.text,0,L.y)}),t.restore()}return o},kx=(t,e,n,i,r,s,a,o,l,c)=>{const u=e.originalPoints[0],f=e.originalPoints[e.originalPoints.length-1];if(o&&Math.hypot(u.x-f.x,u.y-f.y)<.15){const d=n(u.x,u.y),p=Math.round((d.x+r)/a)*a,x=Math.round((d.y+s)/a)*a;e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const m=Math.max(a,Math.round((e.brushThickness||20)*d.scale/a)*a);t.strokeStyle=e.color,t.lineWidth=m,t.lineCap="round",t.beginPath(),t.moveTo(p,x),t.lineTo(p,x),t.stroke()}else{const d=[];let p=0;e.originalPoints.forEach(v=>{const T=n(v.x,v.y);let S=T.x+r,_=T.y+s;o&&(S=Math.round(S/a)*a,_=Math.round(_/a)*a),d.push({x:S,y:_}),p+=T.scale});let x=d;o&&(x=x.filter((v,T)=>T===0||v.x!==x[T-1].x||v.y!==x[T-1].y));const m=d.length>0?p/d.length:l;e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const g=Math.round(Math.abs(e.zIndex/Ie));if((c.layerRenderModes?.[g]||"flat")==="grad"){let v=1/0,T=-1/0,S=1/0,_=-1/0;for(let V=0;V<x.length;V++){const k=x[V].x,X=x[V].y;k<v&&(v=k),k>T&&(T=k),X<S&&(S=X),X>_&&(_=X)}const b=(v+T)/2,w=(S+_)/2,R=c.layerGradParams?.[g]||Ut,L=R.angle*Math.PI/180,I=Math.hypot(T-v,_-S)/2,C=t.createLinearGradient(b-Math.cos(L)*I,w-Math.sin(L)*I,b+Math.cos(L)*I,w+Math.sin(L)*I),N=e.color,U=R.intensity;if(R.gradType==="fade"){const V=Math.max(0,1-(.2+U*.8));C.addColorStop(0,Er(N,1)),C.addColorStop(1,Er(N,V))}else C.addColorStop(0,Mr(N,U,"light")),C.addColorStop(.5,N),C.addColorStop(1,Mr(N,U,"dark"));t.strokeStyle=C}else t.strokeStyle=e.color;const M=(e.brushThickness||20)*m;t.lineWidth=o?Math.max(M,c.pixelArtSize||4):M,t.lineCap="round",t.lineJoin="round",i?dc(t,x):Wn(t,x),t.stroke()}},zx=(t,e,n)=>{t.globalCompositeOperation="destination-out",t.fillStyle="#000000",t.strokeStyle="#000000",n?dc(t,e):Wn(t,e),t.fill()},Gx=(t,e,n,i,r,s)=>{e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const a=Math.round(Math.abs(e.zIndex/Ie));if((s.layerRenderModes?.[a]||"flat")==="grad"&&!e.isEraser){let l=1/0,c=-1/0,u=1/0,f=-1/0;for(let v=0;v<n.length;v++){const T=n[v].x,S=n[v].y;T<l&&(l=T),T>c&&(c=T),S<u&&(u=S),S>f&&(f=S)}const h=(l+c)/2,d=(u+f)/2,p=s.layerGradParams?.[a]||Ut,x=p.angle*Math.PI/180,m=Math.hypot(c-l,f-u)/2,g=t.createLinearGradient(h-Math.cos(x)*m,d-Math.sin(x)*m,h+Math.cos(x)*m,d+Math.sin(x)*m),y=e.color,M=p.intensity;if(p.gradType==="fade"){const v=Math.max(0,1-(.2+M*.8));g.addColorStop(0,Er(y,1)),g.addColorStop(1,Er(y,v))}else g.addColorStop(0,Mr(y,M,"light")),g.addColorStop(.5,y),g.addColorStop(1,Mr(y,M,"dark"));t.fillStyle=g}else t.fillStyle=e.color;r?dc(t,i):Wn(t,i),t.fill()},si={x:0,y:0,scale:0,opacity:0},Hx=[],$t=[];function Vx(t,e,n,i,r,s,a,o){const{isPixelArt:l,pSize:c,S:u,viewZoom:f}=o,h=n,d=e.originalPoints&&e.originalPoints.length>0&&e.brushMode==="uniform",p=h.length;let x=1;if(d)p>0&&(i(h[0].x,h[0].y,si),si.opacity<x&&(x=si.opacity)),$t.length=0;else{for(let v=0;v<p;v++){const T=h[v];i(T.x,T.y,si);const S=Hx[v]??={x:0,y:0};S.x=si.x+s,S.y=si.y+a,$t[v]=S,si.opacity<x&&(x=si.opacity)}$t.length=p}if(!(p>1&&x>.01))return!1;if(l&&!d&&!e.isEraser&&e.points.length<=3&&$t.length>0)return!0;t.globalAlpha=x;let g=$t,y=!1;const M=e.brushMode==="tapered"&&!e.isEraser&&e.originalPoints!=null&&e.originalPoints.length>=2&&Math.hypot(e.originalPoints[0].x-e.originalPoints[e.originalPoints.length-1].x,e.originalPoints[0].y-e.originalPoints[e.originalPoints.length-1].y)<.15;if(l){y=!0;const v=Math.max(2,o.pixelArtSize||4)*u;g=$t.map(T=>({x:Math.round(T.x/v)*v,y:Math.round(T.y/v)*v})),g=g.filter((T,S)=>S===0||T.x!==g[S-1].x||T.y!==g[S-1].y),g.length<2&&$t.length>=2&&(g=[{x:Math.round($t[0].x/v)*v,y:Math.round($t[0].y/v)*v},{x:Math.round($t[$t.length-1].x/v)*v,y:Math.round($t[$t.length-1].y/v)*v}])}if(d)kx(t,e,r,y,s,a,c,l,f,{layerRenderModes:o.layerRenderModes,layerGradParams:o.layerGradParams,pixelArtSize:o.pixelArtSize});else if(e.isEraser)zx(t,g,y);else if(M){const v=r(e.originalPoints[0].x,e.originalPoints[0].y);let T=v.x+s,S=v.y+a;l&&(T=Math.round(T/c)*c,S=Math.round(S/c)*c),e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const _=l?Math.max(c,Math.round((e.brushThickness||20)*v.scale/c)*c):(e.brushThickness||20)*v.scale;t.strokeStyle=e.color,t.lineWidth=_,t.lineCap="round",t.beginPath(),t.moveTo(T,S),t.lineTo(T,S),t.stroke()}else Gx(t,e,$t,g,y,{layerRenderModes:o.layerRenderModes,layerGradParams:o.layerGradParams});return t.globalCompositeOperation="source-over",t.globalAlpha=1,!0}function Yd(t,e,n,i,r,s,a,o=!1){const l=o?Wx(t):t.charCodeAt(0)+(t.charCodeAt(1)||0),c=Math.sin(l+e*12.9898)*43758.5453,u=Math.cos(l+e*78.233)*43758.5453,f=(n<=.2?2:n>=.8?8:4)*i;let h=(c-Math.floor(c))*f-f/2,d=(u-Math.floor(u))*f-f/2;r&&(h=Math.round(h/s)*s,d=Math.round(d/s)*s),a.x=h,a.y=d}function Wx(t){let e=0;for(let n=0;n<t.length;n++)e=(e*31+t.charCodeAt(n))%9973;return e}function Xx(t,e){const n=e.currentTransform,i=e.centerX,r=e.centerY,s=Math.sin(n.rotation),a=Math.cos(n.rotation),o=n.scaleX!==void 0||n.scaleY!==void 0,l=o?Math.max(.01,n.scaleX??n.scale):n.scale,c=o?Math.max(.01,n.scaleY??n.scale):n.scale;let u=t;return t.type==="text"&&(u={...t,...rc(t,{rotation:n.rotation,scale:n.scale,sx:l,sy:c,nonUniform:o})}),{points:t.points.map(h=>{const d=h.x-i,p=h.y-r,x=(d*a-p*s)*l,m=(d*s+p*a)*c;return{...h,x:x+i+n.x,y:m+r+n.y}}),previewShape:u}}function Yx(t,e,n){const i=e.currentTransform,{centerX:r,centerY:s,dx:a,dy:o}=Ud({rotation:i.rotation,scale:i.scale,dx:i.x,dy:i.y,centerX:e.centerX,centerY:e.centerY},n),l=i.scaleX!==void 0||i.scaleY!==void 0,c=l?Math.max(.01,i.scaleX??i.scale):i.scale,u=l?Math.max(.01,i.scaleY??i.scale):i.scale,f=l?Math.sqrt(Math.abs(c*u)):Math.abs(i.scale),h=Math.cos(i.rotation),d=Math.sin(i.rotation);return(p,x,m)=>{const g=p-r,y=x-s;t((g*h-y*d)*c+r+a,(g*d+y*h)*u+s+o,m),m.scale*=f}}const qx=(t,e,n,i)=>{const{tool:r,palette:s,currentColorIndex:a,currentBrushThickness:o,isDrawBehind:l,isDrawInside:c,isSymmetryEnabled:u,viewZoom:f}=i;let h=!1,d=0;const p=e.map(m=>{const g=n(m.x,m.y);return d+=g.scale,{x:g.x,y:g.y}}),x=p.length>0?d/p.length:f;if(p.length>1&&(h=!0,r==="eraser"?(t.globalCompositeOperation="destination-out",t.fillStyle="#000000",Wn(t,p),t.fill(),t.globalCompositeOperation="source-over",t.strokeStyle="rgba(255,255,255,0.8)",t.lineWidth=1*f,t.setLineDash([5*f,5*f]),t.stroke(),t.setLineDash([])):r==="brush"?(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.strokeStyle=s[a],t.lineWidth=o*x,t.lineCap="round",t.lineJoin="round",Wn(t,p),t.stroke()):(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.fillStyle=s[a],Wn(t,p),t.fill()),t.globalCompositeOperation="source-over"),u){let m=0;const g=e.map(M=>{const v=n(-M.x,M.y);return m+=v.scale,{x:v.x,y:v.y}}),y=g.length>0?m/g.length:f;g.length>1&&(r==="eraser"?(t.globalCompositeOperation="destination-out",t.fillStyle="#000000",Wn(t,g),t.fill(),t.globalCompositeOperation="source-over",t.strokeStyle="rgba(255,255,255,0.8)",t.lineWidth=1*f,t.setLineDash([5*f,5*f]),t.stroke(),t.setLineDash([])):r==="brush"?(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.strokeStyle=s[a],t.lineWidth=o*y,t.lineCap="round",t.lineJoin="round",Wn(t,g),t.stroke()):(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.fillStyle=s[a],Wn(t,g),t.fill()),t.globalCompositeOperation="source-over")}return t.globalCompositeOperation="source-over",h},qd=[[0,32,8,40],[48,16,56,24],[12,44,4,36],[60,28,52,20]],Zd=[[0,0,0],[85,255,255],[255,85,255],[255,255,255]],$d=[[0,0,0],[255,0,0],[0,255,0],[0,0,255],[255,255,0],[0,255,255],[255,0,255],[255,255,255]],Kd=[[0,0,0],[29,43,83],[126,37,83],[0,135,81],[171,82,54],[95,87,79],[194,195,199],[255,241,232],[255,0,77],[255,163,0],[255,236,39],[0,228,54],[41,173,255],[131,118,156],[255,119,168],[255,204,170]],Jd=[[8,24,8],[15,56,15],[30,80,30],[48,98,48],[85,130,35],[139,172,15],[155,188,15],[205,230,80]],Qd=[[20,12,28],[68,36,52],[48,52,109],[78,74,78],[133,76,48],[52,101,36],[208,70,72],[117,113,97],[89,125,206],[210,125,44],[133,149,161],[218,212,94],[83,95,95]],fc=18,mo=new Int32Array(1<<fc).fill(-1),Mu=new Uint8Array(1<<fc);let Eu="";function jd(t,e,n,i,r,s){const a=qd,o=i||4;let l="quantize",c=null,u=4;o<=2?l="1bit":o<=4?(l="palette",c=Zd):o<=6?(l="palette",c=$d):o<=8?(l="palette",c=Kd):o===10?(l="quantize",u=5):o===12?(l="palette",c=Jd):o===14?(l="palette",c=Qd):o>=16&&(l="original");const f=(m,g,y,M)=>{let v=1/0,T=M[0];for(let S=0;S<M.length;S++){const _=M[S],b=(m-_[0])*(m-_[0])+(g-_[1])*(g-_[1])+(y-_[2])*(y-_[2]);b<v&&(v=b,T=_)}return T},h=255/(u-1),d=r??0,p=l==="original"&&d>0&&s?s.map(m=>{const g=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(m);return g?[parseInt(g[1],16),parseInt(g[2],16),parseInt(g[3],16)]:[0,0,0]}):null,x=l==="palette"&&c?c:null;if(x){const m=`${o}|${d}`;m!==Eu&&(mo.fill(-1),Eu=m)}for(let m=0;m<n;m++){const g=d>0?a[m%4]:null,y=a[m%4],M=m%4*4;for(let v=0;v<e;v++){const T=(m*e+v)*4,S=t[T+3];if(S===0)continue;if(S<255){const R=y[v%4]/64;if(S/255>R)t[T+3]=255;else{t[T+3]=0;continue}}let _=t[T],b=t[T+1],w=t[T+2];if(x){const R=(g?M+v%4:0)<<24|_<<16|b<<8|w,L=Math.imul(R,2654435761)>>>32-fc;let I;if(mo[L]===R)I=x[Mu[L]];else{if(g){const C=12.8*d,N=(g[v%4]-31.5)/32*C;_=Math.max(0,Math.min(255,_+N)),b=Math.max(0,Math.min(255,b+N)),w=Math.max(0,Math.min(255,w+N))}I=f(_,b,w,x),mo[L]=R,Mu[L]=x.indexOf(I)}t[T]=I[0],t[T+1]=I[1],t[T+2]=I[2];continue}if(g){const L=(l==="1bit"?64:l==="palette"||l==="original"?32:h)*.4*d,I=(g[v%4]-31.5)/32*L;_=Math.max(0,Math.min(255,_+I)),b=Math.max(0,Math.min(255,b+I)),w=Math.max(0,Math.min(255,w+I))}if(l==="original")if(d>0&&p&&p.length>0){const R=t[T],L=t[T+1],I=t[T+2],C=f(R,L,I,p),N=(R-C[0])*(R-C[0])+(L-C[1])*(L-C[1])+(I-C[2])*(I-C[2]),U=Math.max(0,Math.min(1,(N-20)/780));let V=U*U*(3-2*U);if(V=Math.pow(V,.65),V>.01&&g){const X=12.8*d*V,H=(g[v%4]-31.5)/32*X,q=Math.max(0,Math.min(255,R+H)),ie=Math.max(0,Math.min(255,L+H)),ne=Math.max(0,Math.min(255,I+H)),Pe=f(q,ie,ne,p);t[T]=Pe[0],t[T+1]=Pe[1],t[T+2]=Pe[2]}else t[T]=C[0],t[T+1]=C[1],t[T+2]=C[2]}else d>0&&(t[T]=_,t[T+1]=b,t[T+2]=w);else if(l==="1bit"){const L=.299*_+.587*b+.114*w>128?255:0;t[T]=L,t[T+1]=L,t[T+2]=L}else l==="quantize"&&(t[T]=Math.floor(_/h+.5)*h,t[T+1]=Math.floor(b/h+.5)*h,t[T+2]=Math.floor(w/h+.5)*h)}}}const Zx=(t,e,n,i,r,s,a)=>{tf(t.canvas,e,n,i),rf(t,e,n,i,r,s,a)},ef=t=>t.getContext("2d",{willReadFrequently:!0}),tf=(t,e,n,i)=>{const r=ef(i);r.imageSmoothingEnabled=!1,r.clearRect(0,0,i.width,i.height),r.drawImage(t,0,0,e,n,0,0,i.width,i.height)},nf=(t,e,n,i)=>{t.save(),t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!1,t.drawImage(i,0,0,i.width,i.height,0,0,e,n),t.restore()},rf=(t,e,n,i,r,s,a)=>{const o=ef(i),l=o.getImageData(0,0,i.width,i.height);jd(l.data,i.width,i.height,r,s,a),o.putImageData(l,0,0),nf(t,e,n,i)},sf=typeof window<"u"&&new URLSearchParams(window.location.search).get("pixelgl")!=="0",Da=32,$x=`#version 300 es
void main() { gl_Position = vec4(float((gl_VertexID << 1) & 2) * 2.0 - 1.0, float(gl_VertexID & 2) * 2.0 - 1.0, 0.0, 1.0); }`,Kx=`#version 300 es
precision highp float; precision highp int;
uniform sampler2D uSrc; uniform vec2 uSrcSize; uniform vec2 uDstSize;
uniform vec3 uPal[${Da}]; uniform int uPalN; uniform float uDScale;
out vec4 o;
const float B[16] = float[16](${qd.flat().map(t=>t.toFixed(1)).join(", ")});
void main() {
	float x = floor(gl_FragCoord.x), y = uDstSize.y - 1.0 - floor(gl_FragCoord.y);
	vec4 c = texelFetch(uSrc, ivec2(floor((vec2(x, y) + 0.5) * uSrcSize / uDstSize)), 0);
	float a = floor(c.a * 255.0 + 0.5);
	float bayer = B[int(mod(y, 4.0)) * 4 + int(mod(x, 4.0))];
	if (a == 0.0 || (a < 255.0 && !(a / 255.0 > bayer / 64.0))) { o = vec4(0.0); return; }
	vec3 rgb = floor(clamp(c.rgb * (1.0 / c.a), 0.0, 1.0) * 255.0 + 0.5);
	if (uDScale > 0.0) rgb = clamp(rgb + (bayer - 31.5) / 32.0 * uDScale, 0.0, 255.0);
	float best = 1e20; vec3 pick = uPal[0];
	for (int i = 0; i < ${Da}; i++) {   // no break in loops (ANGLE / D3D, REFERENCE.md §14): a guard instead
		if (i < uPalN) { vec3 d = rgb - uPal[i]; float dist = dot(d, d); if (dist < best) { best = dist; pick = uPal[i]; } }
	}
	o = vec4(pick / 255.0, 1.0);
}`,af=t=>{const e=t||4;return e<=2?null:e<=4?Zd:e<=6?$d:e<=8?Kd:e===12?Jd:e===14?Qd:null};let qt,bu=0;const Jx=2e3;function Qx(){const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;t.addEventListener("webglcontextlost",o=>{o.preventDefault(),qt&&qt.canvas===t&&(qt=void 0)});const n=(o,l)=>{const c=e.createShader(o);return e.shaderSource(c,l),e.compileShader(c),c},i=e.createProgram();if(e.attachShader(i,n(e.VERTEX_SHADER,$x)),e.attachShader(i,n(e.FRAGMENT_SHADER,Kx)),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return console.error("pixelArtGl:",e.getProgramInfoLog(i)),null;e.useProgram(i),e.bindTexture(e.TEXTURE_2D,e.createTexture());for(const o of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,o,e.NEAREST);for(const o of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,o,e.CLAMP_TO_EDGE);e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const r=Object.fromEntries(["uSrc","uSrcSize","uDstSize","uPal","uPalN","uDScale"].map(o=>[o,e.getUniformLocation(i,o)])),s=e.getParameter(e.MAX_VIEWPORT_DIMS),a=Math.min(e.getParameter(e.MAX_TEXTURE_SIZE),s[0],s[1]);return{canvas:t,gl:e,u:r,palette:null,flat:new Float32Array(Da*3),maxSize:a}}const jx=t=>sf&&af(t)!==null;function ey(t,e,n,i,r,s,a){const o=af(s);if(!sf||!o||((qt===void 0||qt===null&&performance.now()>=bu)&&(qt=Qx(),qt||(bu=performance.now()+Jx)),!qt||qt.gl.isContextLost()))return!1;const{canvas:l,gl:c,u,maxSize:f}=qt;return t.canvas.width>f||t.canvas.height>f||i>f||r>f?!1:((l.width!==i||l.height!==r)&&(l.width=i,l.height=r),c.viewport(0,0,i,r),c.uniform1i(u.uSrc,0),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,t.canvas),qt.palette!==o&&(qt.flat=new Float32Array(Da*3),o.forEach((h,d)=>qt.flat.set(h,d*3)),qt.palette=o),c.uniform3fv(u.uPal,qt.flat),c.uniform1i(u.uPalN,o.length),c.uniform2f(u.uSrcSize,e,n),c.uniform2f(u.uDstSize,i,r),c.uniform1f(u.uDScale,a>0?32*.4*a:0),c.drawArrays(c.TRIANGLES,0,3),t.save(),t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!1,t.drawImage(l,0,0,i,r,0,0,e,n),t.restore(),!0)}const ty=(t,e,n,i,r)=>{if(of(t,r),r.isPixelArt&&i){const s=r.postProcessing.pixelArtDepth??4,a=r.postProcessing.pixelArtDither??0;ey(t,r.w,r.h,i.width,i.height,s,a)||Zx(t,r.w,r.h,i,s,a,r.palette)}lf(e,n,r)},of=(t,e)=>{e.shapePattern&&!e.isPixelArt&&(t.globalCompositeOperation="source-atop",t.fillStyle=e.shapePattern,t.fillRect(0,0,e.w,e.h),t.globalCompositeOperation="source-over"),e.fxEnabled&&e.postProcessingEnabled.fog&&xx(t,e.w,e.h,e.postProcessing.fog,e.isDarkMode,e.FL+e.layerAvgZ)},lf=(t,e,n)=>{const i=n.postProcessing.glow,r=n.fxEnabled&&n.postProcessingEnabled.dof?Math.min(Math.abs(n.layerAvgZ-n.fxFocusDist)/1e3*(n.FL/400)*4,30*n.postProcessing.dof)*n.scale:0;n.dofPrint&&Ix(n.dofPrint,e,r);const s=n.dofPrint?0:r;n.fxEnabled&&n.postProcessingEnabled.glow&&i>.01&&yx(t,e,i,s,n.isDarkMode,n.scale),rl(t,e,s)},ny=(t,e,n)=>(t.current||(t.current=document.createElement("canvas")),(t.current.width!==e||t.current.height!==n)&&(t.current.width=e,t.current.height=n),t.current),go={x:0,y:0};function Ds(t,e,n,i,r,s){const a=e.state,o=e.renderScale??1,l=e.isDrawing,c=e.currentPoints,u=i.isCinematic,f=i.fxEnabled,h=i.isPixelArt,d=i.pSize*o,p=i.FL,x=i.fxFocusDist,m=i.effectiveCameraZ,g=i.viewZoom,y=i.viewPan,M=i.centerXScreen,v=i.centerYScreen,T=i.logicalCenterX,S=i.logicalCenterY,_=i.camRot,b=i.cosR,w=i.sinR,R=i.poiX,L=i.poiY,I=i.isArcOrOrbit,C=i.arcPivotScale,N=i.distortionK,U=i.currentCamera,V=i.w,k=i.h,X=i.activeZ,H=i.wiggleFrame,q=i.shapePattern,ie=Math.round(Math.abs(t/Ie));if(a.hiddenLayers.includes(ie))return!1;const ne=fi(a),Pe=u&&!ne,Z=Pe&&a.locked3DLayers.includes(ie),le=e.shapesByZ.get(t)||[],ce=a.isAnimationMode&&(!Pe||a.isAnimationFlatZ),me=ce?0:t*a.layerSpacingFactor,se=ce?0:!Pe||Z?me:me*Li,de=Z?0:U.x,Be=Z?0:U.y,De=ce?Pe?m-U.z:0:Z?0:ne?U.z:m,Ce=se-De,Te=Pe?p:rn;if(Te+Ce<=Aa)return!1;const Ae=Te/(Te+Ce),ze=Te+Ce<250?Math.max(0,(Te+Ce-Aa)/200):1;if(ze<=0)return!1;const He=e.helperCanvasRef.current.getContext("2d");He.clearRect(0,0,V,k),He.globalAlpha=1,He.globalCompositeOperation="source-over";let Ye=!1;const Oe=ne&&a.locked3DLayers.includes(ie);let at=ne?a.isAnimationMode?U.z-m:t*a.layerSpacingFactor*(Oe?1:Li)-(Oe?0:m):Ce;const Ke={z:t,isLocked3D:Z,camX:de,camY:Be,layerScale:Ae,layerOpacity:ze},je={isCinematic:Pe,camera:U,viewZoom:g,viewPan:y,centerXScreen:M,centerYScreen:v,distortCenterX:T,distortCenterY:S,camRot:_,cosR:b,sinR:w,poiX:R,poiY:L,isArcOrOrbit:I,arcPivotScale:C,distortionK:N,distortOrigin:i.distortOrigin,cinematicType:a.cinematicType,shake:e.lastShakeRef.current,flatDistort:Vm(ne,N,Oe)?{...Ka(a)?{cx:M,cy:v,hx:M,hy:v}:Wm(a.format,U.z,a.isAnimationMode,g,y,M,v),k:N}:null},mt=a.mode==="drawing"&&a.tool==="move"&&e.transformState.isActive,At=Vd(Ke,je),F=mt&&a.moveAllLayers?Yx(At,e.transformState,Od(a,t)):At,tt=(ue,xe)=>{const P={x:0,y:0,scale:0,opacity:0};return F(ue,xe,P),P};f&&a.postProcessingEnabled.particles&&a.postProcessing.particles>.01&&Ox(He,e.particles,tt,{z:t,intensity:a.postProcessing.particles,type:a.postProcessing.particleType,size:a.postProcessing.particleSize??1})&&(Ye=!0);const it={isPixelArt:h,pSize:d,S:o,viewZoom:g,pixelArtSize:a.postProcessing.pixelArtSize,layerRenderModes:a.layerRenderModes,layerGradParams:a.layerGradParams},nt=f&&a.postProcessingEnabled.wiggle,fe=mt&&!a.moveAllLayers,ge=a.currentLayerIndex*-Ie;if(s?.ready?(s.drawTo(He),Ye=s.inked):hc(He,le,(ue,xe)=>{if(xe.points.length===0)return;let P=0,E=0;nt&&(Yd(xe.id,H,a.postProcessing.wiggle,o,h,d,go,xe.type==="image"),P=go.x,E=go.y);let z=xe.points,ae=xe;if(fe&&xe.zIndex===ge){const J=Xx(xe,e.transformState);z=J.points,ae=J.previewShape}if(xe.type==="text"&&xe.text){Bx(ue,ae,z[0],tt,P,E,{layerRenderModes:a.layerRenderModes,layerGradParams:a.layerGradParams})&&(Ye=!0);return}if(xe.type==="image"){Gd(ue,xe,z.map(J=>tt(J.x,J.y)),a.images,P,E,{world:z,project:tt})&&(Ye=!0);return}Vx(ue,xe,z,F,tt,P,E,it)&&(Ye=!0)}),s?.keep(He.canvas,Ye),!e.skipLiveStroke&&l&&c.length>0&&t===X&&qx(He,c,tt,{tool:a.tool,palette:a.palette,currentColorIndex:a.currentColorIndex,currentBrushThickness:a.currentBrushThickness,isDrawBehind:a.isDrawBehind,isDrawInside:a.isDrawInside,isSymmetryEnabled:a.isSymmetryEnabled,viewZoom:g})&&(Ye=!0),Ye){const ue=Math.max(2,a.postProcessing.pixelArtSize||4)*o,xe=h?ny(e.pixelCanvasRef,Math.ceil(V/ue),Math.ceil(k/ue)):null,P={w:V,h:k,scale:o,shapePattern:q,isPixelArt:h,fxEnabled:f,FL:p,layerAvgZ:at,fxFocusDist:x,isDarkMode:a.isDarkMode,palette:a.palette,postProcessing:{fog:a.postProcessing.fog,pixelArtSize:a.postProcessing.pixelArtSize,pixelArtDepth:a.postProcessing.pixelArtDepth,pixelArtDither:a.postProcessing.pixelArtDither,glow:a.postProcessing.glow,dof:a.postProcessing.dof},postProcessingEnabled:{fog:a.postProcessingEnabled.fog,glow:a.postProcessingEnabled.glow,dof:a.postProcessingEnabled.dof},dofPrint:i.dofPrint},E=e.helperCanvasRef.current;r&&xe?(of(He,P),r.add(He,V,k,xe,{depth:P.postProcessing.pixelArtDepth??4,dither:P.postProcessing.pixelArtDither??0,palette:P.palette},()=>lf(n,E,P))):ty(He,n,E,xe,P)}return Ye}const iy=new Set(["shapes","history","historyIndex","layerBrushSettings","isDirty","isDrawing"]),ry=2,sy={on:typeof window>"u"||new URLSearchParams(window.location.search).get("drawcache")!=="0"};function ay(t,e){if(t===e)return!0;const n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(i=>t[i]===e[i]||iy.has(i))}function oy(t,e){return t.length===e.length&&t.every((n,i)=>n===e[i]||n.length===e[i].length&&n.every((r,s)=>r===e[i][s]))}class pc{canvas=null;shapes=[];still=0;ready=!1;inked=!1;watch(e){oy(this.shapes,e)?this.still++:(this.still=0,this.ready=!1),this.shapes=e}reset(){this.still=-1,this.ready=!1}drawTo(e){this.inked&&e.drawImage(this.canvas,0,0)}keep(e,n){if(!(this.ready||this.still<ry)){if(n){this.canvas||(this.canvas=document.createElement("canvas"),this.canvas.addEventListener("contextlost",fr),this.canvas.addEventListener("contextrestored",fr));const i=this.canvas;(i.width!==e.width||i.height!==e.height)&&(i.width=e.width,i.height=e.height);const r=i.getContext("2d");if(!r||Tu(r)||Tu(e.getContext("2d")))return;r.globalCompositeOperation="copy",r.drawImage(e,0,0)}this.inked=n,this.ready=!0}}release(){this.canvas&&(this.canvas.width=this.canvas.height=0),this.canvas=null,this.reset()}}const Tu=t=>!t||!!t.isContextLost?.(),Xr=new pc,al=new pc;let Yr=[];const Au=()=>[Xr,al,...Yr];let pa=null;function fr(){pa=null}let wu=!1;function ly(){wu||(wu=!0,window.addEventListener(rd,fr),document.fonts?.addEventListener?.("loadingdone",fr),document.addEventListener("visibilitychange",fr),window.addEventListener("pageshow",fr))}function cy(t,e,n,i,r,s){if(e.skipCinematicOverlays||e.renderZsOverride||(e.renderScale??1)!==1)return!1;const a=e.state;if(a.moveAllLayers&&a.tool==="move"&&e.transformState.isActive)return!1;if(!sy.on||a.mode!=="drawing"||a.isAnimationMode)return Au().forEach(h=>h.release()),Yr=[],pa=null,!1;ly();const o=n.currentCamera,l=pa;(!l||l.canvas!==t.canvas||l.w!==n.w||l.h!==n.h||l.pattern!==n.shapePattern||l.camera.x!==o.x||l.camera.y!==o.y||l.camera.z!==o.z||l.camera.rotation!==o.rotation||!ay(l.state,a))&&Au().forEach(h=>h.reset()),pa={state:a,canvas:t.canvas,camera:{...o},w:n.w,h:n.h,pattern:n.shapePattern};const c=h=>e.shapesByZ.get(h)??[],u=r.filter(h=>h>n.activeZ),f=r.filter(h=>h<n.activeZ);if(Xr.watch(u.map(c)),Xr.ready)Xr.drawTo(i);else{let h=!1;for(const d of u)s(d,null)&&(h=!0);Xr.keep(i.canvas,h)}for(r.includes(n.activeZ)&&(al.watch([c(n.activeZ)]),s(n.activeZ,a.tool==="move"&&e.transformState.isActive?null:al));Yr.length>f.length;)Yr.pop().release();return f.forEach((h,d)=>{const p=Yr[d]??=new pc;p.watch([c(h)]),p.ready?p.drawTo(i):p.keep(e.helperCanvasRef.current,s(h,null))}),!0}const ma=typeof window<"u"?new URLSearchParams(window.location.search).get("pixelbatch"):null,uy=()=>typeof navigator<"u"&&(/^Apple/.test(navigator.vendor)||/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),hy=ma==="1"||ma==="atlas"||ma!=="0"&&!uy(),Ru=new WeakMap,dy=(t,e)=>{if(e===0)return t;let n=Ru.get(t);n||Ru.set(t,n=[]);const i=n[e-1]??(n[e-1]=document.createElement("canvas"));return(i.width!==t.width||i.height!==t.height)&&(i.width=t.width,i.height=t.height),i},Pu=new WeakMap,Ns=8192,fy=12;function py(t){let e=Pu.get(t);e||Pu.set(t,e={gpu:document.createElement("canvas"),cpu:document.createElement("canvas"),cols:0,tiles:0,tile:null});const n=t.width,i=t.height,r=Math.max(1,Math.min(4,Math.floor(Ns/n))),s=Math.max(1,Math.min(Math.ceil(fy/r),Math.floor(Ns/i)));return(e.gpu.width!==r*n||e.gpu.height!==s*i)&&(e.gpu.width=e.cpu.width=r*n,e.gpu.height=e.cpu.height=s*i,e.tile=null),e.cols=r,e.tiles=n>Ns||i>Ns?0:r*s,e}const my=(t,e,n,i,r,s,a)=>{const o=t.gpu.getContext("2d");o.imageSmoothingEnabled=!1,e===0&&o.clearRect(0,0,t.gpu.width,t.gpu.height),o.drawImage(n,0,0,i,r,e%t.cols*s,Math.floor(e/t.cols)*a,s,a)},gy=(t,e,n)=>{const i=t.cpu.getContext("2d",{willReadFrequently:!0});return i.globalCompositeOperation="copy",i.imageSmoothingEnabled=!1,i.drawImage(t.gpu,0,0),i.getImageData(0,0,t.cpu.width,Math.ceil(e/t.cols)*n).data},_y=(t,e,n,i,r,s)=>{const a=t.gpu.width*4,o=n%t.cols*r*4,l=Math.floor(n/t.cols)*s;for(let c=0;c<s;c++){const u=(l+c)*a+o;i.set(e.subarray(u,u+r*4),c*r*4)}},xy=()=>hy;function yy(){const t=[];let e=null,n=null,i=0;return{add(r,s,a,o,l,c){const u=t.length;u===0&&(e=o,n=ma==="atlas"?py(o):null);let f=null;n&&u<n.tiles?(my(n,u,r.canvas,s,a,o.width,o.height),i=u+1):tf(r.canvas,s,a,f=dy(e,u)),t.push({ctx:r,w:s,h:a,buffer:f,alpha:r.globalAlpha,s:l,then:c})},flush(){if(!e||t.length===0)return;const r=e.width,s=e.height,a=n&&i?gy(n,i,s):null;t.forEach((o,l)=>{if(o.ctx.globalAlpha=o.alpha,o.buffer)rf(o.ctx,o.w,o.h,o.buffer,o.s.depth,o.s.dither,o.s.palette);else{const c=n.tile??(n.tile=new ImageData(r,s));_y(n,a,l,c.data,r,s),jd(c.data,r,s,o.s.depth,o.s.dither,o.s.palette),e.getContext("2d",{willReadFrequently:!0}).putImageData(c,0,0),nf(o.ctx,o.w,o.h,e)}o.then()}),t.length=0}}}const vy="modulepreload",Sy=function(t,e){return new URL(t,e).href},Lu={},My=function(e,n,i){let r=Promise.resolve();if(n&&n.length>0){let a=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");r=a(n.map(u=>{if(u=Sy(u,i),u in Lu)return;Lu[u]=!0;const f=u.endsWith(".css"),h=f?'[rel="stylesheet"]':"";if(!!i)for(let x=o.length-1;x>=0;x--){const m=o[x];if(m.href===u&&(!f||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${h}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":vy,f||(p.as="script"),p.crossOrigin="",p.href=u,c&&p.setAttribute("nonce",c),document.head.appendChild(p),f)return new Promise((x,m)=>{p.addEventListener("load",x),p.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};let lr=null;const Ey=new Set,Cu=()=>Ey.forEach(t=>t()),by=()=>lr;function Ty(t,e,n,i=!1){if(lr){i&&!lr.inExport&&(lr={...lr,inExport:!0},Cu());return}lr={kind:t,inExport:i},console.warn(`[SuperRiso] switched off: ${e}`,n??""),Cu()}let Ay=!1;const wy=()=>Ay;let Iu=null,_o=!1,Du=0;function Ry(){return!_o&&performance.now()>=Du&&!by()&&(_o=!0,My(()=>import("./_sin-super-riso-B2dziO2z.js"),[],import.meta.url).then(t=>{Iu=t}).catch(t=>{_o=!1,Du=performance.now()+5e3,Ty("load","the engine module failed to load",t)})),Iu}const Py=.4,Ly=.22,Br=(t,e,n)=>(t.current||(t.current=document.createElement("canvas")),(t.current.width!==Math.floor(e)||t.current.height!==Math.floor(n))&&(t.current.width=e,t.current.height=n),t.current);function Cy(t,e){const n=e.state,i=e.isDrawing,r=e.currentPoints,s=n.mode==="cinematic",a=s&&n.fxMasterEnabled,o=a&&n.postProcessingEnabled.pixelArt,l=fi(n),c=performance.now(),u=c-e.lastRenderTimeRef.current;if(i&&n.mode==="drawing"&&u<$p)return;e.lastRenderTimeRef.current=c;const f=o?Math.max(2,n.postProcessing.pixelArtSize||4):1;let h=l?cc(n):{...e.cameraRef.current},d=n.viewZoomOffset;const p=t.canvas;d=sx(h,d,o&&!l,s,n.pointOfInterest,n.currentLayerIndex,n.focalLength,f,e.w||p.width,e.getActiveZ).viewZoomOffset;const x=h.z+(s?d:0);let m=n.focalLength;if(s&&n.cinematicType==="zoom"){const P=(Math.sin(e.accumulatedTimeRef.current*.4)+1)/2;m=1250*Math.pow(32,P)}let g=s?n.postProcessing.focusDist:800;const y=ge=>{const ue=ge*-Ie*n.layerSpacingFactor,xe=n.locked3DLayers.includes(ge);return(!s||xe?ue:ue*Li)-(xe?0:x)},M=s&&n.postProcessing.focusSweep===1&&n.postProcessingEnabled.dof&&!n.isAnimationMode?e.sortedZs.filter(ge=>(e.shapesByZ.get(ge)?.length??0)>0).map(ge=>Math.round(Math.abs(ge/Ie))).filter(ge=>ge<n.totalLayers&&!n.hiddenLayers.includes(ge)&&!n.locked3DLayers.includes(ge)).sort((ge,ue)=>ge-ue):null,v=ux(n.postProcessing.focusSweepHold),T=M?dx(e.exportFrame?e.accumulatedHandheldTimeRef.current/v:hx(e.accumulatedHandheldTimeRef.current,v),M):null;if(T)g=Math.max(Aa-m,y(T.from)+(y(T.to)-y(T.from))*T.k);else if(s&&n.postProcessing.focusTargetLayer!==void 0&&n.postProcessing.focusTargetLayer!==-1){const ge=n.cinematicType==="storytelling"&&n.postProcessingEnabled.dof?e.storyFocusRef.current:null,ue=ge!==null?ge:n.postProcessing.focusTargetLayer;ue>=0&&ue<n.totalLayers&&(g=y(ue))}s&&n.isAnimationMode&&(n.isAnimationFlatZ||l)&&(g=h.z-x);const S=e.renderScale??1,_=e.w||p.width,b=e.h||p.height,w=_*S,R=b*S,L=a&&n.postProcessingEnabled.grain&&n.postProcessing.grain>.01;if(p.width!==Math.floor(w)||p.height!==Math.floor(R)){if(p.width=w,p.height=R,L){const ue=_u(_,b,S);ue&&(e.noiseCanvasRef.current=ue)}else e.noiseCanvasRef.current=null;const ge=gu(S);ge&&(e.shapePatternRef.current=t.createPattern(ge,"repeat"))}if(Br(e.offscreenCanvasRef,w,R),Br(e.helperCanvasRef,w,R),Br(e.compositionCanvasRef,w,R),Br(e.tempCanvasRef,w,R),Br(e.pixelCanvasRef,Math.ceil(w/4),Math.ceil(R/4)),L&&!e.noiseCanvasRef.current&&(e.noiseCanvasRef.current=_u(_,b,S)),!e.shapePatternRef.current){const ge=gu(S);ge&&(e.shapePatternRef.current=t.createPattern(ge,"repeat"))}const I=e.offscreenCanvasRef.current.getContext("2d"),C=n.postProcessingEnabled.superRiso&&!wy()?Ry():null,N=a?C:null,U=N&&{settings:n.postProcessing.superRiso,isDarkMode:n.isDarkMode,isPixelArt:o,shapes:n.shapes,hiddenLayers:n.hiddenLayers,isLive:!e.skipCinematicOverlays,renderScale:S,exportFrame:e.exportFrame,info:{preset:n.cinematicType,speed:n.cinematicSpeed??1}};N&&U&&N.beginSuperRisoFrame(w,R,U),k_(t,w,R,n.isDarkMode,o,e.paperImg);const V=n.mode==="drawing"||l?n.drawingZoom:1;let k=n.mode==="drawing"||l?n.drawingPan:{x:0,y:0};k||(k={x:0,y:0}),n.mode==="cinematic"&&n.cinematicType==="arc"&&(k={x:Math.sin(e.accumulatedTimeRef.current*.2)*15,y:0});const X=Pd(n);X&&(k={x:k.x+X.x,y:k.y+X.y}),o&&(k={x:Math.round(k.x/f)*f,y:Math.round(k.y/f)*f});const H=w/2,q=R/2,ie=_/2,ne=b/2;I.setTransform(1,0,0,1,0,0),I.clearRect(0,0,w,R);const Pe=e.shapesByZ,Z=e.sortedZs,le=e.getActiveZ(n.currentLayerIndex);let ce=Z;if(i&&r.length>0&&!Pe.has(le)&&(ce=[...ce,le].sort((ge,ue)=>ue-ge)),e.renderZsOverride&&(ce=e.renderZsOverride),n.isAnimationMode){const ge=n.currentLayerIndex*-Ie,ue=new Set(n.locked3DLayers.map(xe=>xe*-Ie));ce=ce.filter(xe=>xe===ge||ue.has(xe))}const me=h.rotation||0,se=me!==0?Math.cos(me):1,de=me!==0?Math.sin(me):0,Be=n.pointOfInterest,De=Be?Be.x:0,Ce=Be?Be.y:0,Te=Be?Be.z*Li:(n.totalLayers-1)/2*-Ie*Li,Ae=(n.cinematicType==="arc"||n.cinematicType==="orbit")&&s,ze=Ae?Te-x:0,He=Ae?m/(m+ze):0;e.drawnFrameRef.current={camera:{x:h.x,y:h.y,z:h.z,rotation:h.rotation||0},viewZoomOffset:d,focalLength:m,isArcOrOrbit:Ae,arcPivotScale:He,pivotPoiX:De,pivotPoiY:Ce,cinematicType:n.cinematicType,shake:{...e.lastShakeRef.current}};const Ye=a&&n.postProcessingEnabled.distortion?n.postProcessing.distortion:0,Oe=Math.abs(Ye)>.01?Ye*-.8*(500/m):0,at=30*n.postProcessing.dof*S,Ke=Rx()&&U&&n.postProcessingEnabled.dof&&at>.5?Lx(w,R,at):null,je={isCinematic:s,fxEnabled:a,isPixelArt:o,pSize:f,currentCamera:h,effectiveCameraZ:x,FL:m,fxFocusDist:g,viewZoom:V*S,viewPan:{x:k.x*S,y:k.y*S},centerXScreen:H,centerYScreen:q,logicalCenterX:ie,logicalCenterY:ne,w,h:R,camRot:me,cosR:se,sinR:de,poiX:De,poiY:Ce,isArcOrOrbit:Ae,arcPivotScale:He,distortionK:Oe,distortOrigin:Oe!==0?qm(n,V):null,activeZ:le,wiggleFrame:e.wiggleFrameRef.current,shapePattern:e.shapePatternRef.current,dofPrint:Ke};if(!s&&n.isAnimationMode&&n.isOnionSkinEnabled&&!n.isExporting){const ge=Kp(n);ge.prev!==null&&(I.globalAlpha=Py,Ds(ge.prev*-Ie,e,I,je),I.globalAlpha=1),ge.next!==null&&(I.globalAlpha=Ly,Ds(ge.next*-Ie,e,I,je),I.globalAlpha=1)}const mt=o&&xy()&&!jx(n.postProcessing.pixelArtDepth??4)?yy():null;if(cy(t,e,je,I,ce,(ge,ue)=>Ds(ge,e,I,je,null,ue))||ce.forEach(ge=>{Ds(ge,e,I,je,mt)}),mt?.flush(),U){const ge=e.cameraRef.current,ue=e.lastShakeRef.current,xe=P=>Math.round(P*1e4)/1e4;U.scene=n,U.motion=[xe(ge.x-ue.x),xe(ge.y-ue.y),xe(ge.z-ue.z),xe((ge.rotation||0)-(ue.r??0)),m,T?T.from+T.k*(T.to-T.from):e.storyFocusRef.current??-1,e.transformState.isActive?c:0],U.anim=[n.postProcessingEnabled.wiggle?je.wiggleFrame:0,n.postProcessingEnabled.particles?c:0,ue.x,ue.y,ue.z,ue.r??0],U.playing=n.isAnimationMode&&n.isAnimationPlaying}const At=N!==null&&U!==null&&N.applySuperRiso(I,w,R,U);a&&n.postProcessingEnabled.riso&&n.postProcessing.riso>.01&&e.risoGrain&&vx(I,w,R,n.postProcessing.riso,e.risoGrain,e.helperCanvasRef.current.getContext("2d"),S),Ke&&Dx(I,e.offscreenCanvasRef.current,Ke);const F=n.postProcessing.chromaticAberration,tt=a&&n.postProcessingEnabled.chromaticAberration&&F>.01;t.globalCompositeOperation=At||n.isDarkMode?"source-over":"multiply",tt?Sx(t,e.offscreenCanvasRef.current,e.helperCanvasRef.current,e.compositionCanvasRef.current,w,R,F,n.isDarkMode):t.drawImage(e.offscreenCanvasRef.current,0,0),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",a&&n.postProcessingEnabled.vignette&&Mx(t,w,R,n.postProcessing.vignette);const it=a&&n.postProcessingEnabled.grain?n.postProcessing.grain:0;if(it>.01&&e.noiseCanvasRef.current&&Ex(t,e.noiseCanvasRef.current,w,R,it,e.skipCinematicOverlays?Qa(N_+(e.exportFrame?.index??0)):Math.random),a&&n.postProcessingEnabled.grunge&&e.grungeImg){const ge=e.skipCinematicOverlays?e.exportFrame?Math.floor(e.exportFrame.index*1e3/(e.exportFrame.fps*350)):0:Math.floor(Date.now()/350);bx(t,e.grungeImg,w,R,n.postProcessing.grungeIntensity??.5,ge)}if(!e.skipCinematicOverlays){if(e.transformHandlesRef.current=H_(t,w,R,n.mode,n.tool,e.transformState,n.currentLayerIndex,n.drawingZoom,n.drawingPan,h.z,e.flipButtonsEl,Ie,n.isLayerSelected&&!n.isExporting),s&&!l&&Be&&e.poiMarkerSetAtRef.current>0){const ge=Be.z*n.layerSpacingFactor*Li,ue=ge-x;if(m+ue>Aa){const P=Y_({z:ge,isLocked3D:!1,camX:h.x,camY:h.y,layerScale:m/(m+ue),layerOpacity:1},{isCinematic:s,camera:h,viewZoom:V,viewPan:k,centerXScreen:H,centerYScreen:q,distortCenterX:ie,distortCenterY:ne,camRot:me,cosR:se,sinR:de,poiX:De,poiY:Ce,isArcOrOrbit:Ae,arcPivotScale:He,distortionK:Oe,distortOrigin:je.distortOrigin,cinematicType:n.cinematicType,shake:e.lastShakeRef.current})(Be.x,Be.y);X_(t,P.x,P.y,e.poiMarkerSetAtRef.current,performance.now())}}n.mode==="drawing"&&n.isSymmetryEnabled&&!n.isExporting&&q_(t,w,R,n.drawingPan?.x||0),n.mode==="drawing"&&n.gridEnabled&&!n.isUIHidden&&!n.isExporting&&j_(t,w,R,n.drawingZoom||1,n.drawingPan?.x||0,n.drawingPan?.y||0),(n.mode==="drawing"||l)&&n.format&&!n.isUIHidden&&!n.isExporting&&!Ka(n)&&rx(t,w,R,n.drawingZoom||1,n.drawingPan||{x:0,y:0},$a(n.format,h.z,n.isAnimationMode),n.isDarkMode)}const nt=Date.now(),fe=Math.min((nt-e.lastTimeRef.current)/1e3,.1);if(e.lastTimeRef.current=nt,s){const ge=F_(fe,nt,e.accumulatedTimeRef.current,e.accumulatedHandheldTimeRef.current,n.cinematicSpeed??1,n.cinematicType,n.camera,n.totalLayers,n.isHandheldEnabled,n.handheldIntensity,De,Ce,Te,e.orbitRef.current,e.waypoints,n.focalLength,n.viewZoomOffset,n.layerSpacingFactor,Math.min(_,b));e.accumulatedTimeRef.current=ge.accumulatedTime,e.accumulatedHandheldTimeRef.current=ge.accumulatedHandheldTime,e.wiggleFrameRef.current=ge.wiggleFrame,e.cameraRef.current=ge.newCamera,e.storyFocusRef.current=ge.focusLayerIndex,e.lastShakeRef.current=ge.newShake}}const Iy=(t,e)=>{const n=document.createElement("canvas"),i=n.getContext("2d",{alpha:!1}),r=document.createElement("canvas"),s=document.createElement("canvas"),a=document.createElement("canvas"),o=document.createElement("canvas");o.width=1,o.height=1;const l={current:t.shapePattern},c={current:t.noiseCanvas},u={current:null};return{render:(d=t)=>{const p={current:null},x={state:t.state,isDrawing:!1,currentPoints:[],shapesByZ:d.shapesByZ,waypoints:[],sortedZs:d.sortedZs,transformState:{isActive:!1,mode:"none",startP:{x:0,y:0},startTransform:{x:0,y:0,scale:1,rotation:0},centerX:0,centerY:0,layerBB:null,currentTransform:{x:0,y:0,scale:1,rotation:0},engaged:!1},cameraRef:{current:{...t.camera}},storyFocusRef:{current:null},lastShakeRef:{current:{x:0,y:0,z:0}},transformHandlesRef:p,poiMarkerSetAtRef:{current:0},drawnFrameRef:{current:null},lastRenderTimeRef:{current:0},orbitRef:{current:{azimuth:0,elevation:.2,targetAzimuth:0,targetElevation:.2,panOffsetX:0,panOffsetY:0}},accumulatedTimeRef:{current:0},accumulatedHandheldTimeRef:{current:0},lastTimeRef:{current:Date.now()},wiggleFrameRef:{current:0},shapePatternRef:l,offscreenCanvasRef:{current:r},helperCanvasRef:{current:s},compositionCanvasRef:{current:a},pixelCanvasRef:{current:o},tempCanvasRef:u,noiseCanvasRef:c,paperImg:t.paperImg,risoGrain:t.risoGrain,grungeImg:t.grungeImg,particles:t.particles,flipButtonsEl:null,w:t.w,h:t.h,getActiveZ:t.getActiveZ,skipLiveStroke:!0,skipCinematicOverlays:!0,renderScale:e};return Cy(i,x),{canvas:n,layers:r}},release:()=>{for(const d of[n,r,s,a,o,u.current])d&&(d.width=d.height=0)}}},Dy=(t,e,n)=>{const i=Iy({...t,state:{...t.state,isOnionSkinEnabled:!1}},e);return t.state.isDarkMode,{render:a=>{const{layers:o}=i.render(a);return o},release:()=>{i.release()}}},Ny={pharma:["Inter","700",Gp],noir:["Courier Prime","700",Hp],mansion:["Cinzel","700",Vp],comic:["Bangers","400",Wp],dungeons:["Inknut Antiqua","700",Xp]},Oy=t=>new URL(t,import.meta.url).href,Nu=new Map;function Uy(t){const e=new Set;for(const n of t)n.type==="text"&&n.text&&e.add(zd(n.font));return Promise.all([...e].map(n=>{let i=Nu.get(n);if(!i){const[r,s,a]=Ny[n];i=new FontFace(r,`url(${Oy(a)})`,{weight:s}).load().then(l=>{document.fonts.add(l)}),Nu.set(n,i)}return i}))}const Ou=new WeakMap;function mc(t){let e=Ou.get(t);if(!e){const n=bd(t.meta)??Ss(),i=l_(wt,{type:"LOAD_PROJECT",payload:{...t,meta:n}}),r=Object.fromEntries(Object.keys(i.postProcessingEnabled).map(s=>[s,!1]));e={...i,mode:"drawing",drawingZoom:1,drawingPan:{x:0,y:0},postProcessingEnabled:r},Ou.set(t,e)}return e}const Fy=t=>{const e=new Map;for(const n of t)e.has(n.zIndex)||e.set(n.zIndex,[]),e.get(n.zIndex).push(n);return e};async function By(t){const e=JSON.parse(new TextDecoder("utf-8").decode(t));if(!e||typeof e!="object"||!Array.isArray(e.shapes))throw new Error("no es un proyecto de Diorame");const n=e;return await Uy(mc(n).shapes),n}const Os=24,Uu=2048,ky=16e6;async function cf(t,e=ky){const n=performance.now(),i={...mc(t),isOnionSkinEnabled:!1,isAnimationMode:!1};await zp(i.images);const r=Fy(i.shapes),s=[...r.keys()].sort((y,M)=>M-y),a=y=>Math.round(Math.abs(y/Ie)),o=i.format?.rect??null,l=[];for(const y of s){if(i.hiddenLayers.includes(a(y)))continue;const M=L_(r.get(y));if(!M)continue;let v=M.minX-Os,T=M.minY-Os,S=M.maxX+Os,_=M.maxY+Os;o&&(v=Math.max(v,o.x),T=Math.max(T,o.y),S=Math.min(S,o.x+o.w),_=Math.min(_,o.y+o.h)),S-v>=1&&_-T>=1&&l.push({z:y,x:v,y:T,w:S-v,h:_-T})}if(!l.length)throw new Error("vacío");const c=Math.sqrt(e/l.reduce((y,M)=>y+M.w*M.h,0)),u=Math.max(...l.map(y=>y.w*y.h)),f=y=>Math.min(c*Math.min(3,(u/(y.w*y.h))**.25),Uu/y.w,Uu/y.h),h=l.reduce((y,M)=>y+M.w*M.h*f(M)**2,0),d=Math.min(1,Math.sqrt(e/h)),p=[];for(const y of l){const M=f(y)*d,v=Math.max(1,Math.round(y.w*M)),T=Math.max(1,Math.round(y.h*M)),S=rn/(rn+y.z),_=v/(y.w*S),b=(v+.5)/_,w=(T+.5)/_,R=Dy({state:{...i,hiddenLayers:[...new Set([...i.hiddenLayers,...s.map(a).filter(I=>I!==a(y.z))])],drawingPan:{x:-b/2-y.x*S,y:-w/2-y.y*S}},shapesByZ:r,sortedZs:s,camera:{x:0,y:0,z:0,rotation:0},w:b,h:w,paperImg:null,risoGrain:null,grungeImg:null,particles:[],noiseCanvas:null,shapePattern:null,getActiveZ:I=>I*-Ie},_),L=document.createElement("canvas");L.width=v,L.height=T,L.getContext("2d").drawImage(R.render(),0,0),R.release(),p.push({index:a(y.z),canvas:L,x:y.x,y:y.y,w:y.w,h:y.h}),await new Promise(I=>setTimeout(I,0))}zy(p);const x=Math.min(...p.map(y=>y.x)),m=Math.min(...p.map(y=>y.y)),g={x,y:m,w:Math.max(...p.map(y=>y.x+y.w))-x,h:Math.max(...p.map(y=>y.y+y.h))-m};return{layers:p,box:g,dark:i.isDarkMode,seconds:(performance.now()-n)/1e3}}function zy(t){for(let e=t.length-1;e>=0;e--){const n=t[e],i=n.canvas.width,r=n.canvas.height,s=n.canvas.getContext("2d").getImageData(0,0,i,r).data;let a=i,o=r,l=-1,c=-1;for(let d=0;d<r;d++)for(let p=0;p<i;p++)s[(d*i+p)*4+3]>12&&(p<a&&(a=p),p>l&&(l=p),d<o&&(o=d),c=d);if(l<0){n.canvas.width=0,t.splice(e,1);continue}a=Math.max(0,a-2),o=Math.max(0,o-2),l=Math.min(i,l+3),c=Math.min(r,c+3);const u=document.createElement("canvas");u.width=l-a,u.height=c-o,u.getContext("2d").drawImage(n.canvas,-a,-o),n.canvas.width=0,n.canvas=u;const f=n.w/i,h=n.h/r;n.x+=a*f,n.y+=o*h,n.w=u.width*f,n.h=u.height*h}}const Gy={grunge:!1,particles:!1,wiggle:!1,vignette:!1};function Hy(t){if(!t.fxMasterEnabled)return Gy;const e=t.postProcessingEnabled,n=t.postProcessing;return{grunge:e.grunge===!0,particles:e.particles===!0&&Number.isFinite(n.particles)&&n.particles>.01,wiggle:e.wiggle===!0,vignette:e.vignette===!0&&Number.isFinite(n.vignette)&&n.vignette>.01}}function Vy(t,e){const n=t.postProcessing,i=Hy(t),r=i.particles?0:.5;return{grunge:n.grungeIntensity??.5,particles:e.particles?{intensity:Number.isFinite(n.particles)&&n.particles>.01?Math.max(r,Math.min(1,n.particles)):.5,type:n.particleType==="circle"||n.particleType==="square"?n.particleType:"stroke",size:typeof n.particleSize=="number"&&Number.isFinite(n.particleSize)&&n.particleSize>0?Math.min(10,n.particleSize):1}:null,wiggle:n.wiggle,vignette:null}}function Wy(t){const e=mc(t),n=Vy(e,{particles:!0});return{grunge:(n.grunge??.5)>=.8?.65:.35,motes:n.particles}}const Pn=12,_r=4,Xy=.4,xo={x:0,y:0};function uf(t,e){return Yd(`layer-${t}`,e%(Pn*_r),.5,1,!1,1,xo,!0),{x:xo.x/800,y:xo.y/800}}function hf(t,e,n,i){const r=f=>{const h=Math.sin((i+n*7)*123.456+f)*1e4;return h-Math.floor(h)},s=Math.hypot(t.w,t.h),a=s*1.3/Math.min(e.width,e.height),o=r(1)*Math.PI*2,l=s*.13,c=a*(r(4)>.5?1:-1),u=a*(r(5)>.5?1:-1);return[Math.cos(o)*c,Math.sin(o)*c,-Math.sin(o)*u,Math.cos(o)*u,t.x+t.w/2+(r(2)-.5)*2*l,t.y+t.h/2+(r(3)-.5)*2*l]}const es=1/14;function df(t,e,n){const i=Math.max(t.width,t.height),r=i/1400,s=t.width+i*.25,a=t.height+i*.12,o=t.depth+i*.35;return Nx(n).map((l,c)=>{const u=l.rotation,f=Math.cos(u),h=Math.sin(u),d=e.type==="circle"?Array.from({length:14},(p,x)=>[Math.cos(x*Math.PI/7),Math.sin(x*Math.PI/7)]):e.type==="square"?[[-1,-1],[1,-1],[1,1],[-1,1]]:l.strokeShape.map(p=>[p.x,p.y]);return{x:l.x/3e3*s,y:a/2+l.y/2e3*a,z:(l.z/2500+.5)*o,dx:l.vx*i*.5,dy:l.vy*i*.5+i*.03,r:l.r*e.size*r,grey:(l.shade<.5?Math.floor(l.shade*4)*30:195+Math.floor((l.shade-.5)*4)*40)/255,phase:c*.618034%1,outline:d.map(([p,x])=>[p*f-x*h,p*h+x*f])}})}function ff(t,e){const n=(e/Pn+t.phase)%1;return{x:t.x+t.dx*(n-.5),y:Math.max(t.r,t.y+t.dy*(n-.5)),size:Math.max(1e-4,Math.min(1,n/es,(1-n)/es))}}function Yy(t){return[0,...[-t.phase+es,1-t.phase-es,1-t.phase-1e-4,1-t.phase,1-t.phase+es].map(n=>n*Pn).filter(n=>n>0&&n<Pn),Pn]}const pf=t=>Math.round(40+70*t.intensity),ts=(t,e)=>{const n=document.createElement("canvas");return n.width=Math.max(1,t),n.height=Math.max(1,e),n},Na=(t,e,n)=>new Promise((i,r)=>t.toBlob(s=>s?i(s):r(new Error("sin memoria para una textura")),e,n));function mf(t){const e=ts(t.width,t.height),n=t.getContext("2d").getImageData(0,0,e.width,e.height),i=n.data;for(let r=0;r<i.length;r+=4)i[r]=i[r+1]=i[r+2]=i[r+3],i[r+3]=255;return e.getContext("2d").putImageData(n,0,0),e}async function gc(t,e,n){const i=t.canvas,r=i.width,s=i.height,a=ts(r,s),o=a.getContext("2d");o.drawImage(i,0,0),o.globalCompositeOperation="destination-over";for(let d=0;d<5;d++)o.drawImage(d?a:i,0,0);let l=i;for(let d=2;d<=256&&Math.min(r,s)/d>=1;d*=2){const p=ts(Math.round(r/d),Math.round(s/d)),x=p.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(l,0,0,p.width,p.height);for(let m=0;m<3;m++){const g=ts(p.width,p.height);g.getContext("2d").drawImage(p,0,0),x.drawImage(g,0,0)}o.drawImage(p,0,0,r,s),l=p}o.fillStyle="#404040",o.fillRect(0,0,r,s),n&&(o.setTransform(r/t.w,0,0,s/t.h,-t.x*r/t.w,-t.y*s/t.h),o.transform(...hf(e,n.picture,t.index,0)),o.globalCompositeOperation="overlay",o.globalAlpha=n.level,o.drawImage(n.picture,-n.picture.width/2,-n.picture.height/2));const c=mf(i),u=c.getContext("2d").getImageData(0,0,r,s).data;let f=!0;for(let d=0;f&&d<u.length;d+=4)f=u[d]>=250;const h={color:await Na(a,"image/jpeg",.93),alpha:f?null:await Na(c,"image/png")};return a.width=c.width=0,h}async function qy(t){const e=ts(t.naturalWidth,t.naturalHeight);e.getContext("2d").drawImage(t,0,0);const n=await gc({index:0,canvas:e,x:0,y:0,w:1,h:1},{x:0,y:0,w:1,h:1},null);return{color:n.color,alpha:n.alpha}}const gf=""+new URL("sello-VRDUv80a.png",import.meta.url).href,Fu=.45,Zy=.575,_c=t=>({x:Math.sin(t*Math.PI/180)*Fu,z:-Math.cos(t*Math.PI/180)*Fu}),$y=[{from:-1,full:0,to:.07,blur:.011,weight:1},{from:0,full:.07,to:.4,blur:.03,weight:.72},{from:.07,full:.4,to:1.5,blur:.065,weight:.5}],qr=(t,e)=>{const n=document.createElement("canvas");return n.width=Math.max(1,Math.round(t)),n.height=Math.max(1,Math.round(e)),n},Bu=new WeakMap;function Ky(t){let e=Bu.get(t);if(!e){const n=Math.min(1,384/Math.max(t.width,t.height));e=qr(t.width*n,t.height*n);const i=e.getContext("2d");i.imageSmoothingQuality="high",i.drawImage(t,0,0,e.width,e.height),i.globalCompositeOperation="source-in",i.fillRect(0,0,e.width,e.height),Bu.set(t,e)}return e}function _f(t,e,n,i,r){const s=Math.max(e.width,e.height),a=s*.2,o=e.planes.map(M=>M.z),l=-e.width/2+Math.min(0,i.x)*e.height-a,c=e.width+Math.abs(i.x)*e.height+a*2,u=Math.min(...o)+Math.min(0,i.z)*e.height-a,f=Math.max(...o)+Math.max(0,i.z)*e.height+a-u,h=n/Math.max(c,f),d=Math.round(c*h),p=Math.round(f*h),x=new Float32Array(d*p).fill(1),m=e.planes.map(()=>r?new Float32Array(d*p):null);for(const M of $y){const v=Math.max(1,Math.round(M.blur*s*h)),T=b=>{const w=b.getImageData(0,0,d,p).data;let R=new Float32Array(d*p);for(let L=0;L<R.length;L++)R[L]=w[L*4+3]/255;for(let L=0;L<3;L++)R=ku(ku(R,d,p,v),p,d,v);return R},S=qr(d,p).getContext("2d",{willReadFrequently:!0});for(const[b,w]of e.planes.entries()){const R=Ky(t.layers[w.layer].canvas),L=qr(R.width,R.height),I=L.getContext("2d"),C=w.cy+w.h/2,N=ne=>(C-ne*s)/w.h*R.height;if((C-w.h)/s>M.to||C/s<M.from)continue;I.drawImage(R,0,0),I.globalCompositeOperation="destination-in";const U=I.createLinearGradient(0,N(M.to),0,N(M.from)),V=(M.to-M.full)/(M.to-M.from);U.addColorStop(0,"rgba(0,0,0,0)"),U.addColorStop(V,"#000"),U.addColorStop(1,M.from<0?"#000":"rgba(0,0,0,0)"),I.fillStyle=U,I.fillRect(0,0,L.width,L.height);const k=w.h/R.height*h,X=[w.w/R.width*h,0,-i.x*k,-i.z*k,(w.cx-w.w/2+i.x*C-l)*h,(w.z+i.z*C-u)*h];S.setTransform(...X),S.drawImage(L,0,0);const H=m[b];if(!H)continue;const q=qr(d,p).getContext("2d",{willReadFrequently:!0});q.setTransform(...X),q.drawImage(L,0,0);const ie=T(q);for(let ne=0;ne<ie.length;ne++)H[ne]+=ie[ne]*M.weight}const _=T(S);for(let b=0;b<_.length;b++)x[b]*=1-_[b]*M.weight*Zy}const g=M=>{const v=qr(d,p),T=v.getContext("2d"),S=T.createImageData(d,p);for(let _=0;_<x.length;_++)S.data[_*4+3]=M(_)*255;return T.putImageData(S,0,0),v},y=g(M=>1-x[M]);if(r){const M=new Float32Array(d*p);for(const v of m)for(let T=0;T<M.length;T++)M[T]+=v[T];for(const v of m)r.push(g(T=>M[T]>0?1-x[T]**(v[T]/M[T]):0))}return{canvas:y,x:l,z:u,w:c,d:f}}function ku(t,e,n,i){const r=new Float32Array(e*n),s=2*i+1;for(let a=0;a<n;a++){let o=0;const l=a*e;for(let c=0;c<=i&&c<e;c++)o+=t[l+c];for(let c=0;c<e;c++)r[c*n+a]=o/s,c+i+1<e&&(o+=t[l+c+i+1]),c-i>=0&&(o-=t[l+c-i])}return r}const cr={Rosa:[230,111,177],Azul:[66,97,161],Acento:[154,15,248]},ga={Rosa:2e-4,Azul:4e-4,Acento:6e-4},Ii=(t,e,n,i,r)=>({ink:t,at:[[e-i/2,n+r/2],[e+i/2,n+r/2],[e+i/2,n-r/2],[e-i/2,n-r/2]]}),Jy=(t,e,n,i)=>({ink:t,at:Array.from({length:20},(r,s)=>[e+Math.cos(s*Math.PI/10)*i,n-Math.sin(s*Math.PI/10)*i])}),Qy=(t,e,n,i,r)=>Array.from({length:28},(s,a)=>{const o=(l,c)=>[e+Math.cos(l*Math.PI/14)*c,n-Math.sin(l*Math.PI/14)*c];return{ink:t,at:[o(a,i-r/2),o(a,i+r/2),o(a+1,i+r/2),o(a+1,i-r/2)]}}),ol=(t,e)=>[...t.map(n=>({ink:"Rosa",at:n.at.map(([i,r])=>[i+e,r+e*.7])})),...t];function xc(t,e,n,i){return[...ol([...Qy("Azul",t,e,n,i),Ii("Azul",t,e,n*3.4,i),Ii("Azul",t,e,i,n*3.4)],i*.9),Jy("Acento",t,e,n*.34)]}function yc(t){const e=Math.max(t.width,t.height),n=e*.07,i=e*.004,r=e*.05,s=e*.018,a=t.width/2+n,o=Math.max(...t.planes.map(u=>u.z))+n,l=(u,f,h)=>[Ii("Azul",u*(a+s+r/2),f,r,i),Ii("Azul",u*a,f+h*(s+r/2),i,r)],c=e*.105;return{front:[...ol([...l(-1,o,1),...l(1,o,1)],i*.9),...xc(a-e*.045,o+e*.045,e*.014,i*.8)],back:ol([...l(-1,-n,-1),...l(1,-n,-1)],i*.9),tick:[-1,1].map(u=>Ii("Azul",u*(a+s+r*.2),0,r*.4,i*.7)),stamp:{x:-a+e*.02+c/2,z:o+e*.048,w:c,h:c*.638,turn:.035},half:a,margin:n}}function jy(t){const e=yc(t),n=Math.min(...t.planes.map(l=>l.z)),i=Math.max(...t.planes.map(l=>l.z)),r=Math.max(t.width,t.height)*.0045,s=r*4.5,a=[];for(let l=-Math.floor(e.half/.05)*.05;l<=e.half;l+=.05)for(let c=-Math.floor((e.margin-n)/.05)*.05;c<=i+e.margin;c+=.05)Math.hypot(l,c)>.03&&a.push(Ii("Azul",l,c,s,r*.7),Ii("Azul",l,c,r*.7,s));const o=l=>({...l,at:l.at.map(([c,u])=>[c,u+n])});return[...a,...e.front.slice(0,8),...e.back.map(o),...xc(0,0,.014,r)]}const ev=Uint32Array.from({length:256},(t,e)=>{let n=e;for(let i=0;i<8;i++)n=n&1?3988292384^n>>>1:n>>>1;return n}),tv=t=>{let e=-1;for(let n=0;n<t.length;n++)e=ev[(e^t[n])&255]^e>>>8;return~e>>>0};function nv(t){const e=[],n=[],i=new TextEncoder;let r=0;const s=(c,u,f,h,d,p,x)=>{const m=new Uint8Array(u+h.length+f),g=new DataView(m.buffer),y=x?2:0;return g.setUint32(0,c,!0),x&&g.setUint16(4,20,!0),g.setUint16(4+y,20,!0),g.setUint16(12+y,23073,!0),g.setUint32(14+y,p,!0),g.setUint32(18+y,d.length,!0),g.setUint32(22+y,d.length,!0),g.setUint16(26+y,h.length,!0),g.setUint16(28+y,f,!0),m.set(h,u),f&&(g.setUint16(u+h.length,6534,!0),g.setUint16(u+h.length+2,f-4,!0)),m};for(const[c,u]of t){const f=i.encode(c),h=tv(u);let d=(64-(r+30+f.length)%64)%64;d&&d<4&&(d+=64);const p=s(67324752,30,d,f,u,h,!1),x=s(33639248,46,0,f,u,h,!0);new DataView(x.buffer).setUint32(42,r,!0),e.push(p,u),n.push(x),r+=p.length+u.length}const a=n.reduce((c,u)=>c+u.length,0),o=new Uint8Array(22),l=new DataView(o.buffer);return l.setUint32(0,101010256,!0),l.setUint16(8,t.length,!0),l.setUint16(10,t.length,!0),l.setUint32(12,a,!0),l.setUint32(16,r,!0),new Blob([...e,...n,o],{type:"model/vnd.usdz+zip"})}const Us=[.35,1,2,3.2],iv=1;function zu(t,e){const n=Math.max(...t.planes.map(i=>i.z));return{...t,planes:t.planes.map(i=>({...i,z:n-(n-i.z)*e}))}}const dt=t=>Number(t.toFixed(6)).toString(),rv=1e-4;function Gu(t,e){const n=-t.w/2,i=t.w/2,r=-t.h/2,s=t.h/2,a=t.cx,o=t.cy-e.height/2,l=e.width/2,c=e.height/2,u=rv,f=[[a+n,o+r],[a+i,o+r],[a+i,o+s],[a+n,o+s]],h=[[-l,-c],[-l+u,-c],[-l,-c+u],[l,c],[l-u,c],[l,c-u]],d=[...f,...f,...h],p=[[0,0],[1,0],[1,1],[0,1],[0,0],[1,0],[1,1],[0,1],...h.map(()=>[0,0])],x=d.map((m,g)=>g>=4&&g<8?"(0, 0, -1)":"(0, 0, 1)");return`def Mesh "Recorte" (
			prepend apiSchemas = ["MaterialBindingAPI"]
		)
		{
			uniform bool doubleSided = 0
			uniform token subdivisionScheme = "none"
			float3[] extent = [(${dt(-l)}, ${dt(-c)}, 0), (${dt(l)}, ${dt(c)}, 0)]
			int[] faceVertexCounts = [3, 3, 3, 3, 3, 3]
			int[] faceVertexIndices = [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 8, 9, 10, 11, 12, 13]
			point3f[] points = [${d.map(m=>`(${dt(m[0])}, ${dt(m[1])}, 0)`).join(", ")}]
			normal3f[] normals = [${x.join(", ")}] (
				interpolation = "vertex"
			)
			texCoord2f[] primvars:st = [${p.map(m=>`(${m[0]}, ${m[1]})`).join(", ")}] (
				interpolation = "vertex"
			)
			rel material:binding = </Diorama/Materiales/M${t.layer}>
		}`}function Fs(t,e,n){const i=`/Diorama/Materiales/${t}`,r=(s,a,o,l)=>`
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
		}`}const ns=60,ll=(t,e,n)=>`${t} ${e}.timeSamples = { ${n.map(([i,r])=>`${dt(i*ns)}: ${r}`).join(", ")} }`;function sv(t,e){const n=[];for(let i=0;i<Pn*_r;i++){const r=uf(t,i),s=`(${dt(r.x*e)}, ${dt(r.y*e)}, 0)`;n.push([i/_r,s],[(i+1)/_r-1/ns,s])}return n}const av=(t,e)=>`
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
		}`,xf=t=>`Mota${Math.round(t*255)}`,ov=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4;function lv(t,e){const n=t.outline.length,i=[...t.outline,...t.outline].map(([a,o])=>`(${dt(a*t.r)}, ${dt(o*t.r)}, 0)`),r=(a,o)=>Array.from({length:n-2},(l,c)=>o?[a,a+c+2,a+c+1]:[a,a+c+1,a+c+2]).flat(),s=Yy(t).map(a=>({t:a,...ff(t,a===Pn?Pn-1e-6:a)}));return`		def Xform "Mota${e}"
		{
			${ll("double3","xformOp:translate",s.map(a=>[a.t,`(${dt(a.x)}, ${dt(a.y)}, ${dt(t.z)})`]))}
			${ll("double3","xformOp:scale",s.map(a=>[a.t,`(${dt(a.size)}, ${dt(a.size)}, ${dt(a.size)})`]))}
			uniform token[] xformOpOrder = ["xformOp:translate", "xformOp:scale"]
			def Mesh "G" (
				prepend apiSchemas = ["MaterialBindingAPI"]
			)
			{
				uniform bool doubleSided = 0
				uniform token subdivisionScheme = "none"
				float3[] extent = [(${dt(-2*t.r)}, ${dt(-2*t.r)}, 0), (${dt(2*t.r)}, ${dt(2*t.r)}, 0)]
				int[] faceVertexCounts = [${Array(2*(n-2)).fill(3).join(", ")}]
				int[] faceVertexIndices = [${[...r(0,!1),...r(n,!0)].join(", ")}]
				point3f[] points = [${i.join(", ")}]
				normal3f[] normals = [${i.map((a,o)=>o<n?"(0, 0, 1)":"(0, 0, -1)").join(", ")}] (
					interpolation = "vertex"
				)
				rel material:binding = </Diorama/Materiales/${xf(t.grey)}>
			}
		}`}const yf={Papel:[255,255,255],Canto:[212,212,212],Tinta:[26,26,26],Gris:[140,140,140],Claro:[205,205,205],Morado:[154,15,249],Lavanda:[241,228,255],...cr},pr=4;function cv(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");return Object.values(yf).forEach((n,i)=>{e.fillStyle=`rgb(${n.join(",")})`,e.fillRect(i%pr*64,Math.floor(i/pr)*64,64,64)}),Na(t,"image/jpeg",1)}function cl(t,e){const n=e.flatMap(o=>o.at),i=o=>`(${o.map(dt).join(", ")})`,r=o=>{const l=Object.keys(yf).indexOf(o);return`(${(l%pr+.5)/pr}, ${1-(Math.floor(l/pr)+.5)/pr})`};let s=0;const a=e.flatMap(o=>{const l=s;return s+=o.at.length,Array.from({length:o.at.length-2},(c,u)=>[l,l+u+1,l+u+2]).flat()});return`			def Mesh "${t}" (
				prepend apiSchemas = ["MaterialBindingAPI"]
			)
			{
				uniform bool doubleSided = 0
				uniform token subdivisionScheme = "none"
				float3[] extent = [${i([0,1,2].map(o=>Math.min(...n.map(l=>l[o]))))}, ${i([0,1,2].map(o=>Math.max(...n.map(l=>l[o]))))}]
				int[] faceVertexCounts = [${Array(a.length/3).fill(3).join(", ")}]
				int[] faceVertexIndices = [${a.join(", ")}]
				point3f[] points = [${n.map(i).join(", ")}]
				normal3f[] normals = [${e.flatMap(o=>o.at.map(()=>i(o.up))).join(", ")}] (
					interpolation = "vertex"
				)
				texCoord2f[] primvars:st = [${e.flatMap(o=>o.at.map(()=>r(o.paint))).join(", ")}] (
					interpolation = "vertex"
				)
				rel material:binding = </Diorama/Materiales/Tintas>
			}`}const Ri=(t,e,n="")=>`		def Xform "${t}"
		{
			double3 xformOp:translate = (${e.map(dt).join(", ")})
			uniform token[] xformOpOrder = ["xformOp:translate"]
${n}
		}`,yo=(t,e=0)=>cl("Tinta",t.map(n=>({paint:n.ink,up:[0,1,0],at:n.at.map(([i,r])=>[i,e+ga[n.ink],r])}))),Bs=(t,e,n,i,r)=>[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].flatMap(([s,a,o])=>Array.from({length:13},(l,c)=>{const u=(o+c/12)*Math.PI/2;return[t+s*(n/2-r)+Math.cos(u)*r,e+a*(i/2-r)+Math.sin(u)*r]}));function Hu(t,e,n){for(const[i,r]of[[e,1],[n,-1]])t=t.flatMap((s,a)=>{const o=t[(a+1)%t.length],l=(s[0]-i)*r>=0,c=(o[0]-i)*r>=0,u=(i-s[0])/(o[0]-s[0]);return[...l?[s]:[],...l!==c?[[i,s[1]+(o[1]-s[1])*u]]:[]]});return t}function uv(t,e){const n=e*.13/2,i=e*.36/2,r=e*.04,s=e*(.085+t*.05);return["Claro","Gris","Tinta"].map((a,o)=>{const l=(o-1)*s,c=(1-o)*s*.12;return{paint:a,up:1.2+o*.3,at:[[l-n,c-i-r],[l+n,c-i+r],[l+n,c+i+r],[l-n,c+i-r]]}})}function hv(t,e,n){const i=Math.max(t.width,t.height),r=Math.min(.05,Math.max(.024,i*.068)),s=r*.08,a=Us.length,o=r+s*2,l=r*a+s*2,c=Math.PI/6,u=Math.cos(c),f=Math.sin(c),h=r*.025,d=o/2+h,p=Math.max(...t.planes.map(b=>b.z))+i*.09+o+(n&&n.half<i*.3?i*.08:0),x=b=>[(b-(a-1)/2)*r,d*f,p-d*u],m=(b,w,R,L=!1)=>({paint:b,up:[0,L?-u:u,L?-f:f],at:(L?[...w].reverse():w).map(([I,C])=>[I,C*f+R/1e3*u,-C*u+R/1e3*f])}),g=b=>{const w=-x(b)[0],R=b?-r/2:-l,L=b<a-1?r/2:l,I=Hu(Bs(w,0,l+h*2,o+h*2,o/2+h),R,L);return cl("G",[m("Canto",I,0),m("Canto",I,0,!0),m("Papel",Hu(Bs(w,0,l,o,o/2),R,L),.3),...uv(b,r).map(C=>m(C.paint,C.at,C.up))])},y=Bs(0,0,r,r,r/2),M=Bs(0,0,r*.88,r*.88,r*.44),v=cl("G",[m("Lavanda",M,.6),...y.map((b,w)=>{const R=(w+1)%y.length;return m("Morado",[b,y[R],M[R],M[w]],.75)})]),T=b=>Math.min(...zu(t,b).planes.map(w=>w.z)),S=[...Us.map((b,w)=>Ri(`Mando${w}`,x(w),g(w))),Ri("Elegido",x(iv),v),...Us.flatMap((b,w)=>[Ri(`Sitio${w}`,x(w)),...n?[Ri(`Meta${w}_Fondo`,[0,0,T(b)])]:[],...zu(t,b).planes.map(R=>Ri(`Meta${w}_${R.layer}`,[0,t.height/2,R.z]))])],_=Us.map((b,w)=>{const R=`${e}/Behaviors/Separar${w}`,L=[...t.planes.map(I=>[`Mover${I.layer}`,`Capa${I.layer}`,`Meta${w}_${I.layer}`,.6]),...n?[["MoverFondo","MarcasFondo",`Meta${w}_Fondo`,.6]]:[],["Elegir","Elegido",`Sitio${w}`,.25]];return`			def Preliminary_Behavior "Separar${w}"
			{
				rel triggers = [<${R}/Toque>]
				rel actions = <${R}/Todas>
				uniform bool exclusive = 1
				def Preliminary_Trigger "Toque"
				{
					rel affectedObjects = <${e}/Mando${w}>
					token info:id = "TapGesture"
				}
				def Preliminary_Action "Todas"
				{
					rel actions = [${L.map(I=>`<${R}/Todas/${I[0]}>`).join(", ")}]
					token info:id = "Group"
					bool loops = 0
					int performCount = 1
					token type = "parallel"
${L.map(([I,C,N,U])=>`					def Preliminary_Action "${I}"
					{
						rel affectedObjects = <${e}/${C}>
						double duration = ${U}
						token easeType = "inout"
						token info:id = "Transform"
						token type = "absolute"
						rel xformTarget = <${e}/${N}>
					}`).join(`
`)}
				}
			}`});return`${S.join(`
`)}
		def Scope "Behaviors"
		{
${_.join(`
`)}
		}`}const vf=9e-4;function Sf(t,e,n,i){const r=[0,1,2].map(a=>dt(Math.min(...n.map(o=>o[a])))),s=[0,1,2].map(a=>dt(Math.max(...n.map(o=>o[a]))));return`			def Mesh "${t}" (
				prepend apiSchemas = ["MaterialBindingAPI"]
			)
			{
				uniform bool doubleSided = 0
				uniform token subdivisionScheme = "none"
				float3[] extent = [(${r.join(", ")}), (${s.join(", ")})]
				int[] faceVertexCounts = [3, 3]
				int[] faceVertexIndices = [0, 1, 2, 0, 2, 3]
				point3f[] points = [${n.map(a=>`(${a.map(dt).join(", ")})`).join(", ")}]
				normal3f[] normals = [(0, 1, 0), (0, 1, 0), (0, 1, 0), (0, 1, 0)] (
					interpolation = "vertex"
				)
				texCoord2f[] primvars:st = [${i.map(a=>`(${a.map(dt).join(", ")})`).join(", ")}] (
					interpolation = "vertex"
				)
				rel material:binding = </Diorama/Materiales/${e}>
			}`}const Mf=t=>{const e=Math.ceil(Math.sqrt(t));return{cols:e,rows:Math.ceil(t/e)}};function dv(t){const e=Mf(t.length),n=t[0].width,i=t[0].height,r=document.createElement("canvas");return r.width=n*e.cols,r.height=i*e.rows,t.forEach((s,a)=>r.getContext("2d").drawImage(s,a%e.cols*n,Math.floor(a/e.cols)*i)),r}function fv(t,e,n,i,r){const s=Mf(n),a=vf-r.height/2+e*5e-5,o=t.z-i.z,l=1/t.canvas.width,c=1/t.canvas.height,u=h=>(e%s.cols+h)/s.cols,f=h=>1-(Math.floor(e/s.cols)+h)/s.rows;return Sf("Sombra","Sombra",[[t.x,a,o+t.d],[t.x+t.w,a,o+t.d],[t.x+t.w,a,o],[t.x,a,o]],[[u(l),f(1-c)],[u(1-l),f(1-c)],[u(1-l),f(c)],[u(l),f(c)]])}function pv(t){const e=Math.cos(t.turn),n=Math.sin(t.turn);return Sf("Sello","Sello",[[-1,1],[1,1],[1,-1],[-1,-1]].map(([i,r])=>{const s=i*t.w/2,a=r*t.h/2;return[t.x+s*e+a*n,vf+6e-4,t.z-s*n+a*e]}),[[0,0],[1,0],[1,1],[0,1]])}async function Ef(t,e,n){const i=Math.max(e.width,e.height),r=n.wiggle||n.motes.length>0,s=n.stamp?yc(e):null,a=Math.min(...e.planes.map(h=>h.z)),o=n.buttons?"/Diorama/Scenes/Scene":"/Diorama",l=`${e.planes.map((h,d)=>`	def Xform "Capa${h.layer}"
	{
		double3 xformOp:translate = (0, ${dt(e.height/2)}, ${dt(h.z)})
		uniform token[] xformOpOrder = ["xformOp:translate"]
		${n.wiggle?`def Xform "Wiggle"
		{
			${ll("double3","xformOp:translate",sv(n.layerIndex(h.layer),i))}
			uniform token[] xformOpOrder = ["xformOp:translate"]
			${Gu(h,e)}
		}`:Gu(h,e)}
${s?yo(s.tick,-e.height/2):""}
${n.shadow?fv(n.shadow.whole,d,e.planes.length,h,e):""}
	}`).join(`
`)}
${n.motes.map(lv).join(`
`)}
${s?Ri("MarcasFrente",[0,0,0],yo(s.front)+`
`+pv(s.stamp))+`
`+Ri("MarcasFondo",[0,0,a],yo(s.back)):""}
${n.buttons?hv(e,o,s):""}`,c=`#usda 1.0
(
	customLayerData = {
		string creator = "Diorame"
	}
	defaultPrim = "Diorama"
	metersPerUnit = 1
	upAxis = "Y"${r?`
	startTimeCode = 0
	endTimeCode = ${Pn*ns}
	timeCodesPerSecond = ${ns}
	framesPerSecond = ${ns}`:""}
)

def Xform "Diorama" (
	kind = "component"
)
{
	def Scope "Materiales"
	{${e.planes.map(h=>Fs(`M${h.layer}`,`color${h.layer}.jpg`,t[h.layer].alpha?`alfa${h.layer}.png`:null)).join("")}${[...new Set(n.motes.map(h=>h.grey))].map(h=>av(xf(h),Array(3).fill(dt(ov(h))).join(", "))).join("")}${n.shadow?Fs("Sombra",null,"sombra.png"):""}${s?Fs("Sello","sello.jpg","sello.png"):""}${s||n.buttons?Fs("Tintas","tintas.jpg",null):""}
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
${l}
		}
	}`:l}
}
`,u=async h=>new Uint8Array(await h.arrayBuffer()),f=[["diorama.usda",new TextEncoder().encode(c)]];for(const h of e.planes){f.push([`texturas/color${h.layer}.jpg`,await u(t[h.layer].color)]);const d=t[h.layer].alpha;d&&f.push([`texturas/alfa${h.layer}.png`,await u(d)])}return n.shadow&&f.push(["texturas/sombra.png",await u(await Na(mf(dv(n.shadow.shares)),"image/png"))]),(n.stamp||n.buttons)&&f.push(["texturas/tintas.jpg",await u(await cv())]),n.stamp&&f.push(["texturas/sello.jpg",await u(n.stamp.color)],["texturas/sello.png",await u(n.stamp.alpha)]),nv(f)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vc="188",xr={ROTATE:0,DOLLY:1,PAN:2},mr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mv=0,Vu=1,gv=2,_a=1,_v=2,Zr=3,Ui=0,jt=1,ln=2,yr=0,is=1,Wu=2,Xu=3,Yu=4,bf=5,ur=100,xv=101,yv=102,vv=103,Sv=104,Mv=200,Tf=201,Ev=202,bv=203,Af=204,Sc=205,Tv=206,Av=207,wv=208,Rv=209,Pv=210,Lv=211,Cv=212,Iv=213,Dv=214,ul=0,hl=1,dl=2,ds=3,fl=4,pl=5,ml=6,gl=7,wf=0,Nv=1,Ov=2,$n=0,Rf=1,Pf=2,Lf=3,Cf=4,If=5,Df=6,Nf=7,Of=300,pi=301,Fi=302,xa=303,ya=304,_l=1e3,qn=1001,Oa=1002,bt=1003,vo=1004,qu=1005,Qt=1006,Uv=1007,Bi=1008,cn=1009,Uf=1010,Ff=1011,fs=1012,Mc=1013,In=1014,xn=1015,Dn=1016,Ec=1017,bc=1018,br=1020,Bf=35902,kf=35899,zf=1021,Gf=1022,Rn=1023,Jn=1026,Yn=1027,Hf=1028,Tc=1029,ki=1030,Ac=1031,wc=1033,va=33776,Sa=33777,Ma=33778,Ea=33779,xl=35840,yl=35841,vl=35842,Sl=35843,Ml=36196,El=37492,bl=37496,Tl=37488,Al=37489,Ua=37490,wl=37491,Rl=37808,Pl=37809,Ll=37810,Cl=37811,Il=37812,Dl=37813,Nl=37814,Ol=37815,Ul=37816,Fl=37817,Bl=37818,kl=37819,zl=37820,Gl=37821,Hl=36492,Vl=36494,Wl=36495,Xl=36283,Yl=36284,Fa=36285,ql=36286,Fv=3200,Zu=0,Bv=1,wn="",Jt="srgb",Ba="srgb-linear",ka="linear",ft="srgb",So=7680,kv=519,zv=512,Gv=513,Hv=514,Vf=515,Vv=516,Wv=517,Wf=518,Xf=519,Xv=35044,$u="300 es",vn=2e3,za=2001;function Yv(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ps(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function qv(){const t=ps("canvas");return t.style.display="block",t}const Ku={};function Ju(...t){const e="THREE."+t.shift();console.log(e,...t)}function Yf(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ze(...t){t=Yf(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ut(...t){t=Yf(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Zn(...t){const e=t.join(" ");e in Ku||(Ku[e]=!0,Ze(...t))}function Zv(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const $v={[ul]:ul,[dl]:ml,[fl]:fl,[ds]:pl,[hl]:hl,[ml]:dl,[gl]:gl,[pl]:ds};class xi{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ba=Math.PI/180,Zl=180/Math.PI;function Lr(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[t&255]+Vt[t>>8&255]+Vt[t>>16&255]+Vt[t>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[n&63|128]+Vt[n>>8&255]+"-"+Vt[n>>16&255]+Vt[n>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function Qe(t,e,n){return Math.max(e,Math.min(n,t))}function Kv(t,e){return(t%e+e)%e}function Mo(t,e,n){return(1-n)*t+n*e}function $l(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Rc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jv(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=Rc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Qv(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=Rc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const jv={DEG2RAD:ba};class Le{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qn{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[a+0],d=s[a+1],p=s[a+2],x=s[a+3];if(f!==x||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+x*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+x*o;const y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],h=s[a+1],d=s[a+2],p=s[a+3];return e[n]=o*p+u*f+l*d-c*h,e[n+1]=l*p+u*h+c*f-o*d,e[n+2]=c*p+u*d+o*h-l*f,e[n+3]=u*p-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),h=l(i/2),d=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],f=n[10],h=i+o+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>f){const d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Qu.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Qu.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*n-s*r),f=2*(s*i-a*n);return this.x=n+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this.z=Qe(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this.z=Qe(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Eo.copy(this).projectOnVector(e),this.sub(Eo)}reflect(e){return this.sub(Eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Eo=new G,Qu=new Qn;class Xe{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],x=r[0],m=r[3],g=r[6],y=r[1],M=r[4],v=r[7],T=r[2],S=r[5],_=r[8];return s[0]=a*x+o*y+l*T,s[3]=a*m+o*M+l*S,s[6]=a*g+o*v+l*_,s[1]=c*x+u*y+f*T,s[4]=c*m+u*M+f*S,s[7]=c*g+u*v+f*_,s[2]=h*x+d*y+p*T,s[5]=h*m+d*M+p*S,s[8]=h*g+d*v+p*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,p=n*f+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=h*x,e[4]=(u*n-r*l)*x,e[5]=(r*s-o*n)*x,e[6]=d*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bo.makeScale(e,n)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bo.makeRotation(-e)),this}translate(e,n){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bo.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bo=new Xe,ju=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eS(){const t={enabled:!0,workingColorSpace:Ba,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(r.r=Kn(r.r),r.g=Kn(r.g),r.b=Kn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wn?ka:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ba]:{primaries:e,whitePoint:i,transfer:ka,toXYZ:ju,fromXYZ:eh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:ju,fromXYZ:eh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),t}const st=eS();function Kn(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function vr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let $i;class tS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$i===void 0&&($i=ps("canvas")),$i.width=e.width,$i.height=e.height;const r=$i.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=$i}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=ps("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Kn(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Kn(n[i]/255)*255):n[i]=Kn(n[i]);return{data:n,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let nS=0;class Pc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nS++}),this.uuid=Lr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(To(r[a].image)):s.push(To(r[a]))}else s=To(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function To(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?tS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let iS=0;const Ao=new G;class kt extends xi{constructor(e=kt.DEFAULT_IMAGE,n=kt.DEFAULT_MAPPING,i=qn,r=qn,s=Qt,a=Bi,o=Rn,l=cn,c=kt.DEFAULT_ANISOTROPY,u=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iS++}),this.uuid=Lr(),this.name="",this.source=new Pc(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ze(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ze(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Of)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _l:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _l:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Of;kt.DEFAULT_ANISOTROPY=1;class Tt{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=Qe(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(c+1)/2,v=(d+1)/2,T=(g+1)/2,S=(u+h)/4,_=(f+x)/4,b=(p+m)/4;return M>v&&M>T?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=S/i,s=_/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=S/r,s=b/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=_/s,r=b/s),this.set(i,r,s,n),this}let y=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this.z=Qe(this.z,e.z,n.z),this.w=Qe(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this.z=Qe(this.z,e,n),this.w=Qe(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rS extends xi{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Tt(0,0,e,n),this.scissorTest=!1,this.viewport=new Tt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new kt({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Pc(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends rS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class qf extends kt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=bt,this.minFilter=bt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sS extends kt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=bt,this.minFilter=bt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Mt{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,s,a,o,l,c,u,f,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,u,f,h,d,p,x,m)}set(e,n,i,r,s,a,o,l,c,u,f,h,d,p,x,m){const g=this.elements;return g[0]=e,g[4]=n,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ki.setFromMatrixColumn(e,0).length(),s=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=a*u,d=a*f,p=o*u,x=o*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=d+p*c,n[5]=h-x*c,n[9]=-o*l,n[2]=x-h*c,n[6]=p+d*c,n[10]=a*l}else if(e.order==="YXZ"){const h=l*u,d=l*f,p=c*u,x=c*f;n[0]=h+x*o,n[4]=p*o-d,n[8]=a*c,n[1]=a*f,n[5]=a*u,n[9]=-o,n[2]=d*o-p,n[6]=x+h*o,n[10]=a*l}else if(e.order==="ZXY"){const h=l*u,d=l*f,p=c*u,x=c*f;n[0]=h-x*o,n[4]=-a*f,n[8]=p+d*o,n[1]=d+p*o,n[5]=a*u,n[9]=x-h*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const h=a*u,d=a*f,p=o*u,x=o*f;n[0]=l*u,n[4]=p*c-d,n[8]=h*c+x,n[1]=l*f,n[5]=x*c+h,n[9]=d*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const h=a*l,d=a*c,p=o*l,x=o*c;n[0]=l*u,n[4]=x-h*f,n[8]=p*f+d,n[1]=f,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=d*f+p,n[10]=h-x*f}else if(e.order==="XZY"){const h=a*l,d=a*c,p=o*l,x=o*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=h*f+x,n[5]=a*u,n[9]=d*f-p,n[2]=p*f-d,n[6]=o*u,n[10]=x*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(aS,e,oS)}lookAt(e,n,i){const r=this.elements;return en.subVectors(e,n),en.lengthSq()===0&&(en.z=1),en.normalize(),ai.crossVectors(i,en),ai.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ai.crossVectors(i,en)),ai.normalize(),ks.crossVectors(en,ai),r[0]=ai.x,r[4]=ks.x,r[8]=en.x,r[1]=ai.y,r[5]=ks.y,r[9]=en.y,r[2]=ai.z,r[6]=ks.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],M=i[7],v=i[11],T=i[15],S=r[0],_=r[4],b=r[8],w=r[12],R=r[1],L=r[5],I=r[9],C=r[13],N=r[2],U=r[6],V=r[10],k=r[14],X=r[3],H=r[7],q=r[11],ie=r[15];return s[0]=a*S+o*R+l*N+c*X,s[4]=a*_+o*L+l*U+c*H,s[8]=a*b+o*I+l*V+c*q,s[12]=a*w+o*C+l*k+c*ie,s[1]=u*S+f*R+h*N+d*X,s[5]=u*_+f*L+h*U+d*H,s[9]=u*b+f*I+h*V+d*q,s[13]=u*w+f*C+h*k+d*ie,s[2]=p*S+x*R+m*N+g*X,s[6]=p*_+x*L+m*U+g*H,s[10]=p*b+x*I+m*V+g*q,s[14]=p*w+x*C+m*k+g*ie,s[3]=y*S+M*R+v*N+T*X,s[7]=y*_+M*L+v*U+T*H,s[11]=y*b+M*I+v*V+T*q,s[15]=y*w+M*C+v*k+T*ie,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*d-c*h,M=o*d-c*f,v=o*h-l*f,T=a*d-c*u,S=a*h-l*u,_=a*f-o*u;return n*(x*y-m*M+g*v)-i*(p*y-m*T+g*S)+r*(p*M-x*T+g*_)-s*(p*v-x*S+m*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return n*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=n*o-i*a,M=n*l-r*a,v=n*c-s*a,T=i*l-r*o,S=i*c-s*o,_=r*c-s*l,b=u*x-f*p,w=u*m-h*p,R=u*g-d*p,L=f*m-h*x,I=f*g-d*x,C=h*g-d*m,N=y*C-M*I+v*L+T*R-S*w+_*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return e[0]=(o*C-l*I+c*L)*U,e[1]=(r*I-i*C-s*L)*U,e[2]=(x*_-m*S+g*T)*U,e[3]=(h*S-f*_-d*T)*U,e[4]=(l*R-a*C-c*w)*U,e[5]=(n*C-r*R+s*w)*U,e[6]=(m*v-p*_-g*M)*U,e[7]=(u*_-h*v+d*M)*U,e[8]=(a*I-o*R+c*b)*U,e[9]=(i*R-n*I-s*b)*U,e[10]=(p*S-x*v+g*y)*U,e[11]=(f*v-u*S-d*y)*U,e[12]=(o*w-a*L-l*b)*U,e[13]=(n*L-i*w+r*b)*U,e[14]=(x*M-p*T-m*y)*U,e[15]=(u*T-f*M+h*y)*U,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,p=s*f,x=a*u,m=a*f,g=o*f,y=l*c,M=l*u,v=l*f,T=i.x,S=i.y,_=i.z;return r[0]=(1-(x+g))*T,r[1]=(d+v)*T,r[2]=(p-M)*T,r[3]=0,r[4]=(d-v)*S,r[5]=(1-(h+g))*S,r[6]=(m+y)*S,r[7]=0,r[8]=(p+M)*_,r[9]=(m-y)*_,r[10]=(1-(h+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Ki.set(r[0],r[1],r[2]).length();const o=Ki.set(r[4],r[5],r[6]).length(),l=Ki.set(r[8],r[9],r[10]).length();s<0&&(a=-a),dn.copy(this);const c=1/a,u=1/o,f=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=f,dn.elements[9]*=f,dn.elements[10]*=f,n.setFromRotationMatrix(dn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=vn,l=!1){const c=this.elements,u=2*s/(n-e),f=2*s/(i-r),h=(n+e)/(n-e),d=(i+r)/(i-r);let p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===vn)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===za)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=vn,l=!1){const c=this.elements,u=2/(n-e),f=2/(i-r),h=-(n+e)/(n-e),d=-(i+r)/(i-r);let p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===vn)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===za)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Ki=new G,dn=new Mt,aS=new G(0,0,0),oS=new G(1,1,1),ai=new G,ks=new G,en=new G,th=new Mt,nh=new Qn;class zi{constructor(e=0,n=0,i=0,r=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(th,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return nh.setFromEuler(this),this.setFromQuaternion(nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class Zf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lS=0;const ih=new G,Ji=new Qn,kn=new Mt,zs=new G,kr=new G,cS=new G,uS=new Qn,rh=new G(1,0,0),sh=new G(0,1,0),ah=new G(0,0,1),oh={type:"added"},hS={type:"removed"},Qi={type:"childadded",child:null},wo={type:"childremoved",child:null};let Ro=!0,Po=!0;class On extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lS++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=On.DEFAULT_UP.clone();const e=new G,n=new zi,i=new Qn,r=new G(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Xe}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Ro,this.matrixWorldAutoUpdate=Po,this.matrixWorldNeedsUpdate=!1,this.layers=new Zf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ji.setFromAxisAngle(e,n),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,n){return Ji.setFromAxisAngle(e,n),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(rh,e)}rotateY(e){return this.rotateOnAxis(sh,e)}rotateZ(e){return this.rotateOnAxis(ah,e)}translateOnAxis(e,n){return ih.copy(e).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(rh,e)}translateY(e){return this.translateOnAxis(sh,e)}translateZ(e){return this.translateOnAxis(ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?zs.copy(e):zs.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(kr,zs,this.up):kn.lookAt(zs,kr,this.up),this.quaternion.setFromRotationMatrix(kn),r&&(kn.extractRotation(r.matrixWorld),Ji.setFromRotationMatrix(kn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oh),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(hS),wo.child=e,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oh),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,cS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,uS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ro}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ro=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Po=e}}On.DEFAULT_UP=new G(0,1,0);class gn extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dS={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=n.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dS)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const $f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},Ei={h:0,s:0,l:0};function Co(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class lt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=st.workingColorSpace){return this.r=e,this.g=n,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=st.workingColorSpace){if(e=Kv(e,1),n=Qe(n,0,1),i=Qe(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Co(a,s,e+1/3),this.g=Co(a,s,e),this.b=Co(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,n=Jt){function i(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Jt){const i=$f[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return st.workingToColorSpace(Wt.copy(this),e),Math.round(Qe(Wt.r*255,0,255))*65536+Math.round(Qe(Wt.g*255,0,255))*256+Math.round(Qe(Wt.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=st.workingColorSpace){st.workingToColorSpace(Wt.copy(this),n);const i=Wt.r,r=Wt.g,s=Wt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=st.workingColorSpace){return st.workingToColorSpace(Wt.copy(this),n),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Jt){st.workingToColorSpace(Wt.copy(this),e);const n=Wt.r,i=Wt.g,r=Wt.b;return e!==Jt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(fn),this.setHSL(fn.h+e,fn.s+n,fn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(fn),e.getHSL(Ei),fn.s===0&&(fn.h=Ei.h),Ei.s===0&&(Ei.h=fn.h);const i=Mo(fn.h,Ei.h,n),r=Mo(fn.s,Ei.s,n),s=Mo(fn.l,Ei.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new lt;lt.NAMES=$f;class fS extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const pn=new G,zn=new G,Io=new G,Gn=new G,ji=new G,er=new G,lh=new G,Do=new G,No=new G,Oo=new G,Uo=new Tt,Fo=new Tt,Bo=new Tt;class hi{constructor(e=new G,n=new G,i=new G){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),pn.subVectors(e,n),r.cross(pn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){pn.subVectors(r,n),zn.subVectors(i,n),Io.subVectors(e,n);const a=pn.dot(pn),o=pn.dot(zn),l=pn.dot(Io),c=zn.dot(zn),u=zn.dot(Io),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Uo.setScalar(0),Fo.setScalar(0),Bo.setScalar(0),Uo.fromBufferAttribute(e,n),Fo.fromBufferAttribute(e,i),Bo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Uo,s.x),a.addScaledVector(Fo,s.y),a.addScaledVector(Bo,s.z),a}static isFrontFacing(e,n,i,r){return pn.subVectors(i,n),zn.subVectors(e,n),pn.cross(zn).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),pn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return hi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return hi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;ji.subVectors(r,i),er.subVectors(s,i),Do.subVectors(e,i);const l=ji.dot(Do),c=er.dot(Do);if(l<=0&&c<=0)return n.copy(i);No.subVectors(e,r);const u=ji.dot(No),f=er.dot(No);if(u>=0&&f<=u)return n.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),n.copy(i).addScaledVector(ji,a);Oo.subVectors(e,s);const d=ji.dot(Oo),p=er.dot(Oo);if(p>=0&&d<=p)return n.copy(s);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(er,o);const m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return lh.subVectors(s,r),o=(f-u)/(f-u+(d-p)),n.copy(r).addScaledVector(lh,o);const g=1/(m+x+h);return a=x*g,o=h*g,n.copy(i).addScaledVector(ji,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ms{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(mn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(mn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=mn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(s,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gs.copy(i.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zr),Hs.subVectors(this.max,zr),tr.subVectors(e.a,zr),nr.subVectors(e.b,zr),ir.subVectors(e.c,zr),!ko(pS,tr,nr,ir,Hs)))return!1;oi.subVectors(nr,tr),li.subVectors(ir,nr),bi.subVectors(tr,ir);let n=[0,-oi.z,oi.y,0,-li.z,li.y,0,-bi.z,bi.y,oi.z,0,-oi.x,li.z,0,-li.x,bi.z,0,-bi.x,-oi.y,oi.x,0,-li.y,li.x,0,-bi.y,bi.x,0];return ko(n,tr,nr,ir,Hs)?(Vs.crossVectors(oi,li),n=[Vs.x,Vs.y,Vs.z],ko(n,tr,nr,ir,Hs)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hn=[new G,new G,new G,new G,new G,new G,new G,new G],mn=new G,Gs=new Ms,tr=new G,nr=new G,ir=new G,oi=new G,li=new G,bi=new G,zr=new G,Hs=new G,Vs=new G,Ti=new G,pS=[1,0,0,0,1,0,0,0,1];function ko(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Ti.fromArray(t,s);const o=r.x*Math.abs(Ti.x)+r.y*Math.abs(Ti.y)+r.z*Math.abs(Ti.z),l=e.dot(Ti),c=n.dot(Ti),u=i.dot(Ti);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Pt=new G,Ws=new Le;let mS=0;class Di extends xi{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Xv,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ws.fromBufferAttribute(this,n),Ws.applyMatrix3(e),this.setXY(n,Ws.x,Ws.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Pt.fromBufferAttribute(this,n),Pt.applyMatrix3(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Pt.fromBufferAttribute(this,n),Pt.applyMatrix4(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Pt.fromBufferAttribute(this,n),Pt.applyNormalMatrix(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Pt.fromBufferAttribute(this,n),Pt.transformDirection(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Jv(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Qv(e,this.array)}}class Kf extends Di{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Jf extends Di{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class nn extends Di{constructor(e,n,i){super(new Float32Array(e),n,i)}}const gS=new Ms,Gr=new G,zo=new G;class Lc{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):gS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);const n=Gr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Gr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(zo)),this.expandByPoint(Gr.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _S=0;const on=new Mt,Go=new On,rr=new G,tn=new Ms,Hr=new Ms,En=new G,Xs=new G,Ys=new G;class jn extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_S++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yv(e)?Jf:Kf)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,n,i){return on.makeTranslation(e,n,i),this.applyMatrix4(on),this}scale(e,n,i){return on.makeScale(e,n,i),this.applyMatrix4(on),this}lookAt(e){return Go.lookAt(e),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xs.addVectors(this.boundingBox.min,tn.min),Ys.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Xs),this.boundingBox.expandByPoint(Ys)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xs.addVectors(tn.min,Hr.min),Ys.addVectors(tn.max,Hr.max),tn.expandByPoint(Xs),tn.expandByPoint(Ys)):(tn.expandByPoint(Hr.min),tn.expandByPoint(Hr.max))}tn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)En.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(En));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)En.fromBufferAttribute(o,c),l&&(rr.fromBufferAttribute(e,c),En.add(rr)),r=Math.max(r,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Di(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let w=0;w<i.count;w++)o[w]=new G,l[w]=new G;const u=new G,f=new G,h=new G,d=new Le,p=new Le,x=new Le,m=new G,g=new G;function y(w,R,L){c[w]=c[R]=c[L]=1,u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,L),d.fromBufferAttribute(s,w),p.fromBufferAttribute(s,R),x.fromBufferAttribute(s,L),f.sub(u),h.sub(u),p.sub(d),x.sub(d);const I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(I),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(I),o[w].add(m),o[R].add(m),o[L].add(m),l[w].add(g),l[R].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,R=M.length;w<R;++w){const L=M[w],I=L.start,C=L.count;for(let N=I,U=Math.min(e.count,I+C);N<U;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const v=new G,T=new G,S=new G,_=new G;function b(w){S.fromBufferAttribute(r,w),_.copy(S);const R=o[w];v.copy(R),v.sub(S.multiplyScalar(S.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),T.crossVectors(_,R);const I=T.dot(l[w])<0?-1:1;a.setXYZW(w,v.x,v.y,v.z,I)}for(let w=0,R=i.count;w<R;++w)c[w]&&b(w);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Di(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new G,s=new G,a=new G,o=new G,l=new G,c=new G,u=new G,f=new G;if(e)for(let h=0,d=e.count;h<d;h+=3){const p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(n,p),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=n.count;h<d;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)En.fromBufferAttribute(e,n),En.normalize(),e.setXYZ(n,En.x,En.y,En.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new Di(h,u,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new jn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=e(h,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ho=new G,xS=new G,yS=new Xe;class Xn{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Ho.subVectors(i,n).cross(xS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Ho),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||yS.getNormalMatrix(e),r=this.coplanarPoint(Ho).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vS=0;class ja extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vS++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=is,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Af,this.blendDst=Sc,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ze(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ze(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Xn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Vn=new G,Vo=new G,qs=new G,Zs=new G;class Qf{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Vn.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,n),Vn.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Vo.copy(e).add(n).multiplyScalar(.5),qs.copy(n).sub(e).normalize(),Zs.copy(this.origin).sub(Vo);const s=e.distanceTo(n)*.5,a=-this.direction.dot(qs),o=Zs.dot(this.direction),l=-Zs.dot(qs),c=Zs.lengthSq(),u=Math.abs(1-a*a);let f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=s*u,f>=0)if(h>=-p)if(h<=p){const x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Vo).addScaledVector(qs,h),d}intersectSphere(e,n){if(e.radius<0)return null;Vn.subVectors(e.center,this.origin);const i=Vn.dot(this.direction),r=Vn.dot(Vn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=n.x-a.x,x=n.y-a.y,m=n.z-a.z,g=i.x-a.x,y=i.y-a.y,M=i.z-a.z,v=Math.abs(l),T=Math.abs(c),S=Math.abs(u);let _,b,w,R,L,I,C,N,U,V,k,X;if(v>=T&&v>=S?(w=l,I=f,U=p,X=g,l>=0?(_=c,b=u,R=h,L=d,C=x,N=m,V=y,k=M):(_=u,b=c,R=d,L=h,C=m,N=x,V=M,k=y)):T>=S?(w=c,I=h,U=x,X=y,c>=0?(_=u,b=l,R=d,L=f,C=m,N=p,V=M,k=g):(_=l,b=u,R=f,L=d,C=p,N=m,V=g,k=M)):(w=u,I=d,U=m,X=M,u>=0?(_=l,b=c,R=f,L=h,C=p,N=x,V=g,k=y):(_=c,b=l,R=h,L=f,C=x,N=p,V=y,k=g)),w===0)return null;const H=_/w,q=b/w,ie=1/w,ne=R-H*I,Pe=L-q*I,Z=C-H*U,le=N-q*U,ce=V-H*X,me=k-q*X,se=ce*le-me*Z,de=ne*me-Pe*ce,Be=Z*Pe-le*ne;if(r){if(se<0||de<0||Be<0)return null}else if((se<0||de<0||Be<0)&&(se>0||de>0||Be>0))return null;const De=se+de+Be;if(De===0)return null;const Ce=ie*(se*I+de*U+Be*X);return(De>0?Ce<0:Ce>0)?null:this.at(Ce/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $r extends ja{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ch=new Mt,Ai=new Qf,$s=new Lc,uh=new G,Ks=new G,Js=new G,Qs=new G,hh=new G,dh=new G,fh=new G,js=new Le,ea=new Le,ta=new Le,Wo=new Tt,na=new Tt,ph=new G,ia=new G;class un extends On{constructor(e=new jn,n=new $r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);const l=this.morphTargetInfluences;if(a&&l){na.setScalar(0);for(let c=0,u=a.length;c<u;c++){const f=l[c];f!==0&&(Wo.fromBufferAttribute(a[c],n),o?na.addScaledVector(Wo,f):na.addScaledVector(Wo.sub(i),f))}i.add(na)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere),$s.applyMatrix4(s),Ai.copy(e.ray).recast(e.near),!($s.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere($s,uh)===null||Ai.origin.distanceToSquared(uh)>(e.far-e.near)**2))&&(ch.copy(s).invert(),Ai.copy(e.ray).applyMatrix4(ch),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Ai)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){const m=h[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,T=M;v<T;v+=3){const S=o.getX(v),_=o.getX(v+1),b=o.getX(v+2);r=ra(this,g,e,i,c,u,f,S,_,b),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const y=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);r=ra(this,a,e,i,c,u,f,y,M,v),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){const m=h[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,T=M;v<T;v+=3){const S=v,_=v+1,b=v+2;r=ra(this,g,e,i,c,u,f,S,_,b),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const y=m,M=m+1,v=m+2;r=ra(this,a,e,i,c,u,f,y,M,v),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function SS(t,e,n,i,r,s,a,o){let l;if(e.side===jt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ui,o),l===null)return null;ia.copy(o),ia.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(ia);return c<n.near||c>n.far?null:{distance:c,point:ia.clone(),object:t}}function ra(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,Ks),t.getVertexAttribute("position",l,Js),t.getVertexAttribute("position",c,Qs);const u=SS(t,e,n,i,Ks,Js,Qs,ph);if(u){const f=new G;hi.getBarycoord(ph,Ks,Js,Qs,f),r&&(t.getVertexAttribute("uv",o,js),t.getVertexAttribute("uv",l,ea),t.getVertexAttribute("uv",c,ta),u.uv=new Le().addScaledVector(js,f.x).addScaledVector(ea,f.y).addScaledVector(ta,f.z)),s&&(t.getVertexAttribute("uv1",o,js),t.getVertexAttribute("uv1",l,ea),t.getVertexAttribute("uv1",c,ta),u.uv1=new Le().addScaledVector(js,f.x).addScaledVector(ea,f.y).addScaledVector(ta,f.z)),a&&(t.getVertexAttribute("normal",o,hh),t.getVertexAttribute("normal",l,dh),t.getVertexAttribute("normal",c,fh),u.normal=new G().addScaledVector(hh,f.x).addScaledVector(dh,f.y).addScaledVector(fh,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new G,materialIndex:0};hi.getNormal(Ks,Js,Qs,h.normal),u.face=h,u.barycoord=f}return u}class MS extends kt{constructor(e=null,n=1,i=1,r,s,a,o,l,c=bt,u=bt,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wi=new Lc,ES=new Le(.5,.5),sa=new G;class Ga{constructor(e=new Xn,n=new Xn,i=new Xn,r=new Xn,s=new Xn,a=new Xn){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=vn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],y=s[12],M=s[13],v=s[14],T=s[15];if(r[0].setComponents(c-a,d-u,g-p,T-y).normalize(),r[1].setComponents(c+a,d+u,g+p,T+y).normalize(),r[2].setComponents(c+o,d+f,g+x,T+M).normalize(),r[3].setComponents(c-o,d-f,g-x,T-M).normalize(),i)r[4].setComponents(l,h,m,v).normalize(),r[5].setComponents(c-l,d-h,g-m,T-v).normalize();else if(r[4].setComponents(c-l,d-h,g-m,T-v).normalize(),n===vn)r[5].setComponents(c+l,d+h,g+m,T+v).normalize();else if(n===za)r[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),wi.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);const n=ES.distanceTo(e.center);return wi.radius=.7071067811865476+n,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(sa.x=r.normal.x>0?e.max.x:e.min.x,sa.y=r.normal.y>0?e.max.y:e.min.y,sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mh=new Mt;class Cc{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];mh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ga),i[r].setFromProjectionMatrix(mh,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Ga),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Cc().copy(this)}}class jf extends kt{constructor(e=[],n=pi,i,r,s,a,o,l,c,u){super(e,n,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xo extends kt{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tr extends kt{constructor(e,n,i=In,r,s,a,o=bt,l=bt,c,u=Jn,f=1){if(u!==Jn&&u!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:f};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class ep extends Tr{constructor(e,n=In,i=pi,r,s,a=bt,o=bt,l,c=Jn){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,n,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class tp extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Es extends jn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,d=0;p("z","y","x",-1,-1,i,n,e,a,s,0),p("z","y","x",1,-1,i,n,-e,a,s,1),p("x","z","y",1,1,e,i,n,r,a,2),p("x","z","y",1,-1,e,i,-n,r,a,3),p("x","y","z",1,-1,e,n,i,r,s,4),p("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new nn(c,3)),this.setAttribute("normal",new nn(u,3)),this.setAttribute("uv",new nn(f,2));function p(x,m,g,y,M,v,T,S,_,b,w){const R=v/_,L=T/b,I=v/2,C=T/2,N=S/2,U=_+1,V=b+1;let k=0,X=0;const H=new G;for(let q=0;q<V;q++){const ie=q*L-C;for(let ne=0;ne<U;ne++){const Pe=ne*R-I;H[x]=Pe*y,H[m]=ie*M,H[g]=N,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[g]=S>0?1:-1,u.push(H.x,H.y,H.z),f.push(ne/_),f.push(1-q/b),k+=1}}for(let q=0;q<b;q++)for(let ie=0;ie<_;ie++){const ne=h+ie+U*q,Pe=h+ie+U*(q+1),Z=h+(ie+1)+U*(q+1),le=h+(ie+1)+U*q;l.push(ne,Pe,le),l.push(Pe,Z,le),X+=6}o.addGroup(d,X,w),d+=X,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],h=i[r+1]-u,d=(a-u)/h;return(r+d)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new Le:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new G,r=[],s=[],a=[],o=new G,l=new Mt;for(let d=0;d<=e;d++){const p=d/e;r[d]=this.getTangentAt(p,new G)}s[0]=new G,a[0]=new G;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Qe(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(r[d],s[d])}if(n===!0){let d=Math.acos(Qe(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ic extends Un{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new Le){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class bS extends Ic{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Dc(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,r(a,o,h,d)},calc:function(s){const a=s*s,o=a*s;return t+e*s+n*a+i*o}}}const gh=new G,_h=new G,Yo=new Dc,qo=new Dc,Zo=new Dc;class TS extends Un{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new G){const i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(_h.subVectors(r[0],r[1]).add(r[0]),c=_h);const f=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(gh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=gh),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Yo.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,x,m),qo.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,x,m),Zo.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Yo.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),qo.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Zo.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Yo.calc(l),qo.calc(l),Zo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function xh(t,e,n,i,r){const s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function AS(t,e){const n=1-t;return n*n*e}function wS(t,e){return 2*(1-t)*t*e}function RS(t,e){return t*t*e}function rs(t,e,n,i){return AS(t,e)+wS(t,n)+RS(t,i)}function PS(t,e){const n=1-t;return n*n*n*e}function LS(t,e){const n=1-t;return 3*n*n*t*e}function CS(t,e){return 3*(1-t)*t*t*e}function IS(t,e){return t*t*t*e}function ss(t,e,n,i,r){return PS(t,e)+LS(t,n)+CS(t,i)+IS(t,r)}class np extends Un{constructor(e=new Le,n=new Le,i=new Le,r=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Le){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ss(e,r.x,s.x,a.x,o.x),ss(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class DS extends Un{constructor(e=new G,n=new G,i=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new G){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ss(e,r.x,s.x,a.x,o.x),ss(e,r.y,s.y,a.y,o.y),ss(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ip extends Un{constructor(e=new Le,n=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Le){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Le){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class NS extends Un{constructor(e=new G,n=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new G){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new G){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rp extends Un{constructor(e=new Le,n=new Le,i=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Le){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(rs(e,r.x,s.x,a.x),rs(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class OS extends Un{constructor(e=new G,n=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new G){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(rs(e,r.x,s.x,a.x),rs(e,r.y,s.y,a.y),rs(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sp extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Le){const i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return i.set(xh(o,l.x,c.x,u.x,f.x),xh(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new Le().fromArray(r))}return this}}var yh=Object.freeze({__proto__:null,ArcCurve:bS,CatmullRomCurve3:TS,CubicBezierCurve:np,CubicBezierCurve3:DS,EllipseCurve:Ic,LineCurve:ip,LineCurve3:NS,QuadraticBezierCurve:rp,QuadraticBezierCurve3:OS,SplineCurve:sp});class US extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yh[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new yh[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class vh extends US{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new ip(this.currentPoint.clone(),new Le(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new rp(this.currentPoint.clone(),new Le(e,n),new Le(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){const o=new np(this.currentPoint.clone(),new Le(e,n),new Le(i,r),new Le(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new sp(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,n+u,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){const c=new Ic(e,n,i,r,s,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ap extends vh{constructor(e){super(e),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new vh().fromJSON(r))}return this}}function FS(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=op(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=HS(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let u=o,f=l;for(let h=n;h<r;h+=n){const d=t[h],p=t[h+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return ms(s,a,n,o,l,c,0),a}function op(t,e,n,i,r){let s;if(r===jS(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=Sh(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=Sh(a/i|0,t[a],t[a+1],s);return s&&Ar(s,s.next)&&(_s(s),s=s.next),s}function Gi(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Ar(n,n.next)||St(n.prev,n,n.next)===0)){if(_s(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function ms(t,e,n,i,r,s,a){if(!t)return;!a&&s&&qS(t,i,r,s);let o=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(s?kS(t,i,r,s):BS(t)){e.push(l.i,t.i,c.i),_s(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=zS(Gi(t),e),ms(t,e,n,i,r,s,2)):a===2&&GS(t,e,n,i,r,s):ms(Gi(t),e,n,i,r,s,1);break}}}function BS(t){const e=t.prev,n=t,i=t.next;if(St(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,u=Math.min(r,s,a),f=Math.min(o,l,c),h=Math.max(r,s,a),d=Math.max(o,l,c);let p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Kr(r,o,s,l,a,c,p.x,p.y)&&St(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function kS(t,e,n,i){const r=t.prev,s=t,a=t.next;if(St(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,f=s.y,h=a.y,d=Math.min(o,l,c),p=Math.min(u,f,h),x=Math.max(o,l,c),m=Math.max(u,f,h),g=Kl(d,p,e,n,i),y=Kl(x,m,e,n,i);let M=t.prevZ,v=t.nextZ;for(;M&&M.z>=g&&v&&v.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==a&&Kr(o,u,l,f,c,h,M.x,M.y)&&St(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==r&&v!==a&&Kr(o,u,l,f,c,h,v.x,v.y)&&St(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==a&&Kr(o,u,l,f,c,h,M.x,M.y)&&St(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==r&&v!==a&&Kr(o,u,l,f,c,h,v.x,v.y)&&St(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function zS(t,e){let n=t;do{const i=n.prev,r=n.next.next;!Ar(i,r)&&cp(i,n,n.next,r)&&gs(i,r)&&gs(r,i)&&(e.push(i.i,n.i,r.i),_s(n),_s(n.next),n=t=r),n=n.next}while(n!==t);return Gi(n)}function GS(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&KS(a,o)){let l=up(a,o);a=Gi(a,a.next),l=Gi(l,l.next),ms(a,e,n,i,r,s,0),ms(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function HS(t,e,n,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=op(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push($S(c))}r.sort(VS);for(let s=0;s<r.length;s++)n=WS(r[s],n);return n}function VS(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function WS(t,e){const n=XS(t,e);if(!n)return e;const i=up(n,t);return Gi(i,i.next),Gi(n,n.next)}function XS(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,a;if(Ar(t,n))return n;do{if(Ar(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const f=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>s&&(s=f,a=n.x<n.next.x?n:n.next,f===i))return a}n=n.next}while(n!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&lp(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const f=Math.abs(r-n.y)/(i-n.x);gs(n,t)&&(f<u||f===u&&(n.x>a.x||n.x===a.x&&YS(a,n)))&&(a=n,u=f)}n=n.next}while(n!==o);return a}function YS(t,e){return St(t.prev,t,e.prev)<0&&St(e.next,t,t.next)<0}function qS(t,e,n,i){let r=t;do r.z===0&&(r.z=Kl(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,ZS(r)}function ZS(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function Kl(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function $S(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function lp(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Kr(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&lp(t,e,n,i,r,s,a,o)}function KS(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!JS(t,e)&&(gs(t,e)&&gs(e,t)&&QS(t,e)&&(St(t.prev,t,e.prev)||St(t,e.prev,e))||Ar(t,e)&&St(t.prev,t,t.next)>0&&St(e.prev,e,e.next)>0)}function St(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ar(t,e){return t.x===e.x&&t.y===e.y}function cp(t,e,n,i){const r=oa(St(t,e,n)),s=oa(St(t,e,i)),a=oa(St(n,i,t)),o=oa(St(n,i,e));return!!(r!==s&&a!==o||r===0&&aa(t,n,e)||s===0&&aa(t,i,e)||a===0&&aa(n,t,i)||o===0&&aa(n,e,i))}function aa(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function oa(t){return t>0?1:t<0?-1:0}function JS(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&cp(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function gs(t,e){return St(t.prev,t,t.next)<0?St(t,e,t.next)>=0&&St(t,t.prev,e)>=0:St(t,e,t.prev)<0||St(t,t.next,e)<0}function QS(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function up(t,e){const n=Jl(t.i,t.x,t.y),i=Jl(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Sh(t,e,n,i){const r=Jl(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function _s(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Jl(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jS(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}class eM{static triangulate(e,n,i=2){return FS(e,n,i)}}class as{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return as.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];Mh(e),Eh(i,e);let a=e.length;n.forEach(Mh);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,Eh(i,n[l]);const o=eM.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Mh(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Eh(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Ni extends jn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=n/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){const y=g*h-a;for(let M=0;M<c;M++){const v=M*f-s;p.push(v,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){const M=y+c*g,v=y+c*(g+1),T=y+1+c*(g+1),S=y+1+c*g;d.push(M,v,S),d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new nn(p,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.widthSegments,e.heightSegments)}}class Nc extends jn{constructor(e=new ap([new Le(0,.5),new Le(-.5,-.5),new Le(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};const i=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new nn(r,3)),this.setAttribute("normal",new nn(s,3)),this.setAttribute("uv",new nn(a,2));function c(u){const f=r.length/3,h=u.extractPoints(n);let d=h.shape;const p=h.holes;as.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const y=p[m];as.isClockWise(y)===!0&&(p[m]=y.reverse())}const x=as.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){const y=d[m];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){const y=x[m],M=y[0]+f,v=y[1]+f,T=y[2]+f;i.push(M,v,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes;return tM(n,e)}static fromJSON(e,n){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=n[e.shapes[r]];i.push(a)}return new Nc(i,e.curveSegments)}}function tM(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const r=t[n];e.shapes.push(r.uuid)}else e.shapes.push(t.uuid);return e}function wr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(bh(r))r.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(bh(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Yt(t){const e={};for(let n=0;n<t.length;n++){const i=wr(t[n]);for(const r in i)e[r]=i[r]}return e}function bh(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function nM(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function hp(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const iM={clone:wr,merge:Yt};var rM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends ja{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rM,this.fragmentShader=sM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=nM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new lt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Le().fromArray(r.value);break;case"v3":this.uniforms[i].value=new G().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class aM extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class oM extends ja{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lM extends ja{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const $o={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(Th(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!Th(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function Th(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class cM{constructor(e,n,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){const d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const uM=new cM;class Oc{constructor(e){this.manager=e!==void 0?e:uM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";const sr=new WeakMap;class hM extends Oc{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=$o.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){n&&n(a),s.manager.itemEnd(e)},0);else{let f=sr.get(a);f===void 0&&(f=[],sr.set(a,f)),f.push({onLoad:n,onError:r})}return a}const o=ps("img");function l(){u(),n&&n(this);const f=sr.get(this)||[];for(let h=0;h<f.length;h++){const d=f[h];d.onLoad&&d.onLoad(this)}sr.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),$o.remove(`image:${e}`);const h=sr.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onError&&p.onError(f)}sr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$o.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class dM extends Oc{constructor(e){super(e)}load(e,n,i,r){const s=new kt,a=new hM(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}}const la=new G,ca=new Qn,bn=new G;class dp extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,bn.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(la,ca,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,bn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const ci=new G,Ah=new Le,wh=new Le;class _n extends dp{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Zl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zl*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,n){return this.getViewBounds(e,Ah,wh),n.subVectors(wh,Ah)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ba*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class fM extends dp{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const ar=-90,or=1;class Uc extends On{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new _n(ar,or,e,n);r.layers=this.layers,this.add(r);const s=new _n(ar,or,e,n);s.layers=this.layers,this.add(s);const a=new _n(ar,or,e,n);a.layers=this.layers,this.add(a);const o=new _n(ar,or,e,n);o.layers=this.layers,this.add(o);const l=new _n(ar,or,e,n);l.layers=this.layers,this.add(l);const c=new _n(ar,or,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===vn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class pM extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Rh{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Qe(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class mM extends xi{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Ph(t,e,n,i){const r=gM(i);switch(n){case zf:return t*e;case Hf:return t*e/r.components*r.byteLength;case Tc:return t*e/r.components*r.byteLength;case ki:return t*e*2/r.components*r.byteLength;case Ac:return t*e*2/r.components*r.byteLength;case Gf:return t*e*3/r.components*r.byteLength;case Rn:return t*e*4/r.components*r.byteLength;case wc:return t*e*4/r.components*r.byteLength;case va:case Sa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Ea:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case yl:case Sl:return Math.max(t,16)*Math.max(e,8)/4;case xl:case vl:return Math.max(t,8)*Math.max(e,8)/2;case Ml:case El:case Tl:case Al:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case bl:case Ua:case wl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Vl:case Wl:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Xl:case Yl:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Fa:case ql:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function gM(t){switch(t){case cn:case Uf:return{byteLength:1,components:1};case fs:case Ff:case Dn:return{byteLength:2,components:1};case Ec:case bc:return{byteLength:2,components:4};case In:case Mc:case xn:return{byteLength:4,components:1};case Bf:case kf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vc}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fp(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function _M(t){const e=new WeakMap;function n(l,c){const u=l.array,f=l.usage,h=u.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){const f=c.array,h=c.updateRanges;if(t.bindBuffer(u,l),h.length===0)t.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let p=1;p<h.length;p++){const x=h[d],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){const m=h[p];t.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var xM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yM=`#ifdef USE_ALPHAHASH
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
#endif`,vM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,SM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,MM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,EM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bM=`#ifdef USE_AOMAP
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
#endif`,TM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,AM=`#ifdef USE_BATCHING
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
#endif`,wM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,RM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,PM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,LM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,CM=`#ifdef USE_IRIDESCENCE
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
#endif`,IM=`#ifdef USE_BUMPMAP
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
#endif`,DM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,NM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,OM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,UM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,FM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,BM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,GM=`#define PI 3.141592653589793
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
} // validated`,HM=`vec3 transformedNormal = objectNormal;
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
#endif`,VM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,WM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,XM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,YM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qM="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$M=`#ifdef USE_ENVMAP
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
#endif`,KM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,JM=`#ifdef USE_ENVMAP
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
#endif`,QM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jM=`#ifdef USE_ENVMAP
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
#endif`,eE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rE=`#ifdef USE_GRADIENTMAP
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
}`,sE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cE=`#ifdef USE_ANISOTROPY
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
#endif`,uE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pE=`PhysicalMaterial material;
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
#endif`,mE=`uniform sampler2D dfgLUT;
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
}`,gE=`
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
#endif`,_E=`#if defined( RE_IndirectDiffuse )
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
#endif`,xE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,SE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ME=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,TE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,AE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wE=`#if defined( USE_POINTS_UV )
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
#endif`,RE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,LE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CE=`#if defined( USE_MORPHCOLORS )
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
#endif`,IE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DE=`#ifdef USE_MORPHTARGETS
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
#endif`,NE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,UE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,FE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zE=`#ifdef USE_NORMALMAP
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
#endif`,GE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,WE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,XE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,YE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$E=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,JE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,QE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nb=`float getShadowMask() {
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
}`,ib=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rb=`#ifdef USE_SKINNING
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
#endif`,sb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ab=`#ifdef USE_SKINNING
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
#endif`,ob=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ub=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hb=`#ifdef USE_TRANSMISSION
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
#endif`,db=`#ifdef USE_TRANSMISSION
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
#endif`,fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _b=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xb=`uniform sampler2D t2D;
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
}`,yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vb=`uniform float backgroundBlurriness;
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
}`,Sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eb=`#include <common>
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
}`,bb=`#if DEPTH_PACKING == 3200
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
}`,Tb=`#define DISTANCE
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
}`,Ab=`#define DISTANCE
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
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`uniform float scale;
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
}`,Lb=`uniform vec3 diffuse;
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
}`,Cb=`#include <common>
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
}`,Ib=`uniform vec3 diffuse;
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
}`,Db=`#define LAMBERT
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
}`,Nb=`#define LAMBERT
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
}`,Ob=`#define MATCAP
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
}`,Ub=`#define MATCAP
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
}`,Fb=`#define NORMAL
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
}`,Bb=`#define NORMAL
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
}`,kb=`#define PHONG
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
}`,zb=`#define PHONG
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
}`,Gb=`#define STANDARD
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
}`,Hb=`#define STANDARD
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
}`,Vb=`#define TOON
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
}`,Wb=`#define TOON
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
}`,Xb=`uniform float size;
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
}`,Yb=`uniform vec3 diffuse;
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
}`,qb=`#include <common>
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
}`,Zb=`uniform vec3 color;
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
}`,$b=`uniform float rotation;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:xM,alphahash_pars_fragment:yM,alphamap_fragment:vM,alphamap_pars_fragment:SM,alphatest_fragment:MM,alphatest_pars_fragment:EM,aomap_fragment:bM,aomap_pars_fragment:TM,batching_pars_vertex:AM,batching_vertex:wM,begin_vertex:RM,beginnormal_vertex:PM,bsdfs:LM,iridescence_fragment:CM,bumpmap_pars_fragment:IM,clipping_planes_fragment:DM,clipping_planes_pars_fragment:NM,clipping_planes_pars_vertex:OM,clipping_planes_vertex:UM,color_fragment:FM,color_pars_fragment:BM,color_pars_vertex:kM,color_vertex:zM,common:GM,defaultnormal_vertex:HM,displacementmap_pars_vertex:VM,displacementmap_vertex:WM,emissivemap_fragment:XM,emissivemap_pars_fragment:YM,colorspace_fragment:qM,colorspace_pars_fragment:ZM,envmap_fragment:$M,envmap_common_pars_fragment:KM,envmap_pars_fragment:JM,envmap_pars_vertex:QM,envmap_physical_pars_fragment:cE,envmap_vertex:jM,fog_vertex:eE,fog_pars_vertex:tE,fog_fragment:nE,fog_pars_fragment:iE,gradientmap_pars_fragment:rE,lightmap_pars_fragment:sE,lights_lambert_fragment:aE,lights_lambert_pars_fragment:oE,lights_pars_begin:lE,lights_toon_fragment:uE,lights_toon_pars_fragment:hE,lights_phong_fragment:dE,lights_phong_pars_fragment:fE,lights_physical_fragment:pE,lights_physical_pars_fragment:mE,lights_fragment_begin:gE,lights_fragment_maps:_E,lights_fragment_end:xE,lightprobes_pars_fragment:yE,logdepthbuf_fragment:vE,logdepthbuf_pars_fragment:SE,logdepthbuf_pars_vertex:ME,logdepthbuf_vertex:EE,map_fragment:bE,map_pars_fragment:TE,map_particle_fragment:AE,map_particle_pars_fragment:wE,metalnessmap_fragment:RE,metalnessmap_pars_fragment:PE,morphinstance_vertex:LE,morphcolor_vertex:CE,morphnormal_vertex:IE,morphtarget_pars_vertex:DE,morphtarget_vertex:NE,normal_fragment_begin:OE,normal_fragment_maps:UE,normal_pars_fragment:FE,normal_pars_vertex:BE,normal_vertex:kE,normalmap_pars_fragment:zE,clearcoat_normal_fragment_begin:GE,clearcoat_normal_fragment_maps:HE,clearcoat_pars_fragment:VE,iridescence_pars_fragment:WE,opaque_fragment:XE,packing:YE,premultiplied_alpha_fragment:qE,project_vertex:ZE,dithering_fragment:$E,dithering_pars_fragment:KE,roughnessmap_fragment:JE,roughnessmap_pars_fragment:QE,shadowmap_pars_fragment:jE,shadowmap_pars_vertex:eb,shadowmap_vertex:tb,shadowmask_pars_fragment:nb,skinbase_vertex:ib,skinning_pars_vertex:rb,skinning_vertex:sb,skinnormal_vertex:ab,specularmap_fragment:ob,specularmap_pars_fragment:lb,tonemapping_fragment:cb,tonemapping_pars_fragment:ub,transmission_fragment:hb,transmission_pars_fragment:db,uv_pars_fragment:fb,uv_pars_vertex:pb,uv_vertex:mb,worldpos_vertex:gb,background_vert:_b,background_frag:xb,backgroundCube_vert:yb,backgroundCube_frag:vb,cube_vert:Sb,cube_frag:Mb,depth_vert:Eb,depth_frag:bb,distance_vert:Tb,distance_frag:Ab,equirect_vert:wb,equirect_frag:Rb,linedashed_vert:Pb,linedashed_frag:Lb,meshbasic_vert:Cb,meshbasic_frag:Ib,meshlambert_vert:Db,meshlambert_frag:Nb,meshmatcap_vert:Ob,meshmatcap_frag:Ub,meshnormal_vert:Fb,meshnormal_frag:Bb,meshphong_vert:kb,meshphong_frag:zb,meshphysical_vert:Gb,meshphysical_frag:Hb,meshtoon_vert:Vb,meshtoon_frag:Wb,points_vert:Xb,points_frag:Yb,shadow_vert:qb,shadow_frag:Zb,sprite_vert:$b,sprite_frag:Kb};class Fc extends Ln{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new jf(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Es(5,5,5),s=new mi({name:"CubemapFromEquirect",uniforms:wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:yr});s.uniforms.tEquirect.value=n;const a=new un(r,s),o=n.minFilter;return n.minFilter===Bi&&(n.minFilter=Qt),new Uc(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}class pp{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Uc(1,10,null),this._boxMesh=new un(new Es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===pi||e.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ha(t,e,n){return new Fc(t,{minFilter:Bi,generateMipmaps:e,type:Dn,colorSpace:Ba,depthBuffer:n})}function Cr(t,e,n){return new mi({name:t,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:n,side:jt,blending:yr,depthTest:!1,depthWrite:!1})}function Lh(t){return Cr(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ch(t){return Cr(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Jb=256,Ih=256,Qb=512;class jb{constructor(e){this._cubeMapGenerator=new pp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max($l(6/s),16),Jb),o=Math.min(2*a,Ih),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ha(a,!1,!1),i.texture.minFilter=Qt);const f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eT());const h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,r=e.mapping===pi||e.mapping===Fi?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max($l(r),Ih),Qb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ha(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function eT(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const we={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},An={basic:{uniforms:Yt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Yt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Yt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Yt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Yt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new lt(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Yt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Yt([we.points,we.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Yt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Yt([we.common,we.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Yt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Yt([we.sprite,we.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Yt([we.common,we.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Yt([we.lights,we.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};An.physical={uniforms:Yt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const ua={r:0,b:0,g:0},tT=new Mt,mp=new Xe;mp.set(-1,0,0,0,1,0,0,0,1);function nT(t,e,n,i,r,s){const a=new lt(0);let o=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function x(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){const _=S.mapping;(_===pi||_===Fi||_===xa||_===ya)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=e.get(S)}return S}function m(T){const S=T.background;let _=d.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(T,_));const b=T.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){const w=S.image;if(!(w&&(S.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;p===null&&(p=new jb(t)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(T){let S=!1;const _=x(T);_===null?M(a,o):_&&_.isColor&&(M(_,1),S=!0);const b=t.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(T,S){const _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new un(new Es(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:wr(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tT.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mp),c.material.toneMapped=st.getTransfer(_.colorSpace)!==ft,(u!==_||f!==_.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=t.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new un(new Ni(2,2),new mi({name:"BackgroundMaterial",uniforms:wr(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==ft,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=t.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,S){T.getRGB(ua,hp(t)),n.buffers.color.setClear(ua.r,ua.g,ua.b,S,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:g,addToRenderList:y,dispose:v}}function iT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(L,I,C,N,U){let V=!1;const k=f(L,N,C,I);s!==k&&(s=k,c(s.object)),V=d(L,N,C,U),V&&p(L,N,C,U),U!==null&&e.update(U,t.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(L,I,C,N),U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return t.createVertexArray()}function c(L){return t.bindVertexArray(L)}function u(L){return t.deleteVertexArray(L)}function f(L,I,C,N){const U=N.wireframe===!0;let V=i[I.id];V===void 0&&(V={},i[I.id]=V);const k=L.isInstancedMesh===!0?L.id:0;let X=V[k];X===void 0&&(X={},V[k]=X);let H=X[C.id];H===void 0&&(H={},X[C.id]=H);let q=H[U];return q===void 0&&(q=h(l()),H[U]=q),q}function h(L){const I=[],C=[],N=[];for(let U=0;U<n;U++)I[U]=0,C[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:N,object:L,attributes:{},index:null}}function d(L,I,C,N){const U=s.attributes,V=I.attributes;let k=0;const X=C.getAttributes();for(const H in X)if(X[H].location>=0){const ie=U[H];let ne=V[H];if(ne===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),ie===void 0||ie.attribute!==ne||ne&&ie.data!==ne.data)return!0;k++}return s.attributesNum!==k||s.index!==N}function p(L,I,C,N){const U={},V=I.attributes;let k=0;const X=C.getAttributes();for(const H in X)if(X[H].location>=0){let ie=V[H];ie===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor));const ne={};ne.attribute=ie,ie&&ie.data&&(ne.data=ie.data),U[H]=ne,k++}s.attributes=U,s.attributesNum=k,s.index=N}function x(){const L=s.newAttributes;for(let I=0,C=L.length;I<C;I++)L[I]=0}function m(L){g(L,0)}function g(L,I){const C=s.newAttributes,N=s.enabledAttributes,U=s.attributeDivisors;C[L]=1,N[L]===0&&(t.enableVertexAttribArray(L),N[L]=1),U[L]!==I&&(t.vertexAttribDivisor(L,I),U[L]=I)}function y(){const L=s.newAttributes,I=s.enabledAttributes;for(let C=0,N=I.length;C<N;C++)I[C]!==L[C]&&(t.disableVertexAttribArray(C),I[C]=0)}function M(L,I,C,N,U,V,k){k===!0?t.vertexAttribIPointer(L,I,C,U,V):t.vertexAttribPointer(L,I,C,N,U,V)}function v(L,I,C,N){x();const U=N.attributes,V=C.getAttributes(),k=I.defaultAttributeValues;for(const X in V){const H=V[X];if(H.location>=0){let q=U[X];if(q===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){const ie=q.normalized,ne=q.itemSize,Pe=e.get(q);if(Pe===void 0)continue;const Z=Pe.buffer,le=Pe.type,ce=Pe.bytesPerElement,me=le===t.INT||le===t.UNSIGNED_INT||q.gpuType===Mc;if(q.isInterleavedBufferAttribute){const se=q.data,de=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Be=q.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let De=0;De<H.locationSize;De++)g(H.location+De,se.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let De=0;De<H.locationSize;De++)m(H.location+De);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let De=0;De<H.locationSize;De++)M(H.location+De,ne/H.locationSize,le,ie,de*ce,(Be+ne/H.locationSize*De)*ce,me)}else{if(q.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)g(H.location+se,q.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let se=0;se<H.locationSize;se++)m(H.location+se);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let se=0;se<H.locationSize;se++)M(H.location+se,ne/H.locationSize,le,ie,ne*ce,ne/H.locationSize*se*ce,me)}}else if(k!==void 0){const ie=k[X];if(ie!==void 0)switch(ie.length){case 2:t.vertexAttrib2fv(H.location,ie);break;case 3:t.vertexAttrib3fv(H.location,ie);break;case 4:t.vertexAttrib4fv(H.location,ie);break;default:t.vertexAttrib1fv(H.location,ie)}}}}y()}function T(){w();for(const L in i){const I=i[L];for(const C in I){const N=I[C];for(const U in N){const V=N[U];for(const k in V)u(V[k].object),delete V[k];delete N[U]}}delete i[L]}}function S(L){if(i[L.id]===void 0)return;const I=i[L.id];for(const C in I){const N=I[C];for(const U in N){const V=N[U];for(const k in V)u(V[k].object),delete V[k];delete N[U]}}delete i[L.id]}function _(L){for(const I in i){const C=i[I];for(const N in C){const U=C[N];if(U[L.id]===void 0)continue;const V=U[L.id];for(const k in V)u(V[k].object),delete V[k];delete U[L.id]}}}function b(L){for(const I in i){const C=i[I],N=L.isInstancedMesh===!0?L.id:0,U=C[N];if(U!==void 0){for(const V in U){const k=U[V];for(const X in k)u(k[X].object),delete k[X];delete U[V]}delete C[N],Object.keys(C).length===0&&delete i[I]}}}function w(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function rT(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function sT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Rn&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==cn&&_!==xn&&!b&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),S=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:S}}function aT(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Xn,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){n=u(f,h,0)},this.setState=function(f,h,d){const p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=t.get(f);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{const y=s?0:i,M=y*4;let v=g.clippingState||null;l.value=v,v=u(p,h,M,d);for(let T=0;T!==M;++T)v[T]=n[T];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,p){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=d+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=d;M!==x;++M,v+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const Dh=256,oT=3,lT=20,gp=256,_p=16,cT=3,uT=new G,hT=new lt;class Va{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=uT}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(hT));const m=new Uc(i,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Dh,$l(e))}_fromTexture(e,n){e.mapping===pi||e.mapping===Fi?this._setSize(e.image.length===0?Dh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Ha(e,!1,!1),i=Math.log2(e)-oT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ha(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dT(),this._integrationMaterial=fT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/_p);for(let a=0;a<=i;a++){const o=Va.lodToRoughness(a,i);if(a>i-cT)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=pT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function dT(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function fT(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_p}},`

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
	`)}function pT(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lT}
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
	`)}function mT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===xa||d===ya)if(e.has(h)){const p=e.get(h).texture;return o(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const x=new Fc(p.height);return x.fromEquirectangularTexture(t,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,p=d===xa||d===ya,x=d===pi||d===Fi;if(p||x){let m=n.get(h);const g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Va(t)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture;if(m!==void 0)return m.texture;{const y=h.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Va(t)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===xa?h.mapping=pi:d===ya&&(h.mapping=Fi),h}function l(h){let d=0;const p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){const d=h.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){const d=h.target;d.removeEventListener("dispose",u);const p=n.get(d);p!==void 0&&(n.delete(d),p.dispose())}function f(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function gT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Zn("WebGLRenderer: "+i+" extension not supported."),r}}}function _T(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);const x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function u(p){const x=p.attributes;for(const m in x)e.update(x[m],t.ARRAY_BUFFER)}function f(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=x!==null?x.count:m.count-1,M=m.count>=65535?Jf:Kf,v=new M(Math.ceil(y/3)*6,1),T=v.array;if(x!==null){const _=x.array;g=x.version;for(let b=0,w=0;b<y;b+=3){const R=_[b+0],L=_[b+1],I=_[b+2];T[w++]=R,T[w++]=L,T[w++]=L,T[w++]=I,T[w++]=I,T[w++]=R}}else{g=m.version;for(let _=0,b=0;_<y;_+=3){const w=_+0,R=_+1,L=_+2;T[b++]=w,T[b++]=R,T[b++]=R,T[b++]=L,T[b++]=L,T[b++]=w}}v.version=g;const S=s.get(p);S&&e.remove(S),s.set(p,v)}function h(p){const x=s.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(const p in r){const x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function xT(t,e,n){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){t.drawElements(i,h,s,f*a),n.update(h,i,1)}function c(f,h,d){d!==0&&(t.drawElementsInstanced(i,h,s,f*a,d),n.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];n.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function vT(t,e,n){const i=new WeakMap,r=new Tt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let w=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const S=new Float32Array(v*T*4*f),_=new qf(S,v,T,f);_.type=xn,_.needsUpdate=!0;const b=M*4;for(let R=0;R<f;R++){const L=m[R],I=g[R],C=y[R],N=v*T*4*R;for(let U=0;U<L.count;U++){const V=U*b;d===!0&&(r.fromBufferAttribute(L,U),S[N+V+0]=r.x,S[N+V+1]=r.y,S[N+V+2]=r.z,S[N+V+3]=0),p===!0&&(r.fromBufferAttribute(I,U),S[N+V+4]=r.x,S[N+V+5]=r.y,S[N+V+6]=r.z,S[N+V+7]=0),x===!0&&(r.fromBufferAttribute(C,U),S[N+V+8]=r.x,S[N+V+9]=r.y,S[N+V+10]=r.z,S[N+V+11]=C.itemSize===4?r.w:1)}}h={count:f,texture:_,size:new Le(v,T)},i.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function ST(t,e,n,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}const MT={[Rf]:"LINEAR_TONE_MAPPING",[Pf]:"REINHARD_TONE_MAPPING",[Lf]:"CINEON_TONE_MAPPING",[Cf]:"ACES_FILMIC_TONE_MAPPING",[Df]:"AGX_TONE_MAPPING",[Nf]:"NEUTRAL_TONE_MAPPING",[If]:"CUSTOM_TONE_MAPPING"};function ET(t,e,n,i,r,s){const a=new Ln(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new jn;u.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new nn([0,2,0,0,2,0],2));const f=new aM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new un(u,f),d=new fM(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,y=null,M=[],v=!1,T=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<M.length;b++){const w=M[b];w.setSize&&w.setSize(S,_)}},this.setEffects=function(S){M=S,v=M.length>0&&M[0].isRenderPass===!0;const _=a.width,b=a.height;M.length>0&&o===null&&(o=new Ln(_,b,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(_,b,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&M.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Tr(_,b),s===!0&&(c.format=Yn,c.type=br)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<M.length;R++){const L=M[R];L.setSize&&L.setSize(_,b),w&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===$n&&M.length===0)return!1;if(y=_,_!==null){const b=_.width,w=_.height;(a.width!==b||a.height!==w)&&this.setSize(b,w)}return v===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=$n,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=g,m=!0;const _=performance.now(),b=(_-T)/1e3;T=_;let w=a,R=o;for(let L=0;L<M.length;L++){const I=M[L];I.enabled!==!1&&(I.render(S,R,w,b),I.needsSwap!==!1&&(w=R,R=R===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,f.defines={},st.getTransfer(p)===ft&&(f.defines.SRGB_TRANSFER="");const L=MT[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,S.setRenderTarget(y),S.render(h,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const xp=new kt,yp=new Tr(1,1),vp=new ep(1),Sp=new qf,Mp=new sS,Ep=new jf,Nh=[],Oh=[],Uh=new Float32Array(16),Fh=new Float32Array(9),Bh=new Float32Array(4);function Ir(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Nh[r];if(s===void 0&&(s=new Float32Array(r),Nh[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Dt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Nt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function eo(t,e){let n=Oh[e];n===void 0&&(n=new Int32Array(e),Oh[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function bT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function TT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Dt(n,e))return;t.uniform2fv(this.addr,e),Nt(n,e)}}function AT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Dt(n,e))return;t.uniform3fv(this.addr,e),Nt(n,e)}}function wT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Dt(n,e))return;t.uniform4fv(this.addr,e),Nt(n,e)}}function RT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Dt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Nt(n,e)}else{if(Dt(n,i))return;Bh.set(i),t.uniformMatrix2fv(this.addr,!1,Bh),Nt(n,i)}}function PT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Dt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Nt(n,e)}else{if(Dt(n,i))return;Fh.set(i),t.uniformMatrix3fv(this.addr,!1,Fh),Nt(n,i)}}function LT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Dt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Nt(n,e)}else{if(Dt(n,i))return;Uh.set(i),t.uniformMatrix4fv(this.addr,!1,Uh),Nt(n,i)}}function CT(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function IT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Dt(n,e))return;t.uniform2iv(this.addr,e),Nt(n,e)}}function DT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Dt(n,e))return;t.uniform3iv(this.addr,e),Nt(n,e)}}function NT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Dt(n,e))return;t.uniform4iv(this.addr,e),Nt(n,e)}}function OT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function UT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Dt(n,e))return;t.uniform2uiv(this.addr,e),Nt(n,e)}}function FT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Dt(n,e))return;t.uniform3uiv(this.addr,e),Nt(n,e)}}function BT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Dt(n,e))return;t.uniform4uiv(this.addr,e),Nt(n,e)}}function to(t){return t.version===0&&(t.compareFunction=Xf,t.needsUpdate=!0),t}function kT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=to(yp):s=xp,n.setTexture2D(e||s,r)}function zT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Mp,r)}function GT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=to(vp):s=Ep,n.setTextureCube(e||s,r)}function HT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Sp,r)}function VT(t){switch(t){case 5126:return bT;case 35664:return TT;case 35665:return AT;case 35666:return wT;case 35674:return RT;case 35675:return PT;case 35676:return LT;case 5124:case 35670:return CT;case 35667:case 35671:return IT;case 35668:case 35672:return DT;case 35669:case 35673:return NT;case 5125:return OT;case 36294:return UT;case 36295:return FT;case 36296:return BT;case 35678:case 36198:case 36298:case 36306:case 35682:return kT;case 35679:case 36299:case 36307:return zT;case 35680:case 36300:case 36308:case 36293:return GT;case 36289:case 36303:case 36311:case 36292:return HT}}function WT(t,e){t.uniform1fv(this.addr,e)}function XT(t,e){const n=Ir(e,this.size,2);t.uniform2fv(this.addr,n)}function YT(t,e){const n=Ir(e,this.size,3);t.uniform3fv(this.addr,n)}function qT(t,e){const n=Ir(e,this.size,4);t.uniform4fv(this.addr,n)}function ZT(t,e){const n=Ir(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function $T(t,e){const n=Ir(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function KT(t,e){const n=Ir(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function JT(t,e){t.uniform1iv(this.addr,e)}function QT(t,e){t.uniform2iv(this.addr,e)}function jT(t,e){t.uniform3iv(this.addr,e)}function eA(t,e){t.uniform4iv(this.addr,e)}function tA(t,e){t.uniform1uiv(this.addr,e)}function nA(t,e){t.uniform2uiv(this.addr,e)}function iA(t,e){t.uniform3uiv(this.addr,e)}function rA(t,e){t.uniform4uiv(this.addr,e)}function sA(t,e,n){const i=this.cache,r=e.length,s=eo(n,r);Dt(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=to(yp):a=xp;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function aA(t,e,n){const i=this.cache,r=e.length,s=eo(n,r);Dt(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Mp,s[a])}function oA(t,e,n){const i=this.cache,r=e.length,s=eo(n,r);Dt(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=to(vp):a=Ep;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function lA(t,e,n){const i=this.cache,r=e.length,s=eo(n,r);Dt(i,s)||(t.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Sp,s[a])}function cA(t){switch(t){case 5126:return WT;case 35664:return XT;case 35665:return YT;case 35666:return qT;case 35674:return ZT;case 35675:return $T;case 35676:return KT;case 5124:case 35670:return JT;case 35667:case 35671:return QT;case 35668:case 35672:return jT;case 35669:case 35673:return eA;case 5125:return tA;case 36294:return nA;case 36295:return iA;case 36296:return rA;case 35678:case 36198:case 36298:case 36306:case 35682:return sA;case 35679:case 36299:case 36307:return aA;case 35680:case 36300:case 36308:case 36293:return oA;case 36289:case 36303:case 36311:case 36292:return lA}}class uA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=VT(n.type)}}class hA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=cA(n.type)}}class dA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Ko=/(\w+)(\])?(\[|\.)?/g;function kh(t,e){t.seq.push(e),t.map[e.id]=e}function fA(t,e,n){const i=t.name,r=i.length;for(Ko.lastIndex=0;;){const s=Ko.exec(i),a=Ko.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){kh(n,c===void 0?new uA(o,t,e):new hA(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new dA(o),kh(n,f)),n=f}}}class Ta{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);fA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function zh(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const pA=37297;let mA=0;function gA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Gh=new Xe;function _A(t){st._getMatrix(Gh,st.workingColorSpace,t);const e=`mat3( ${Gh.elements.map(n=>n.toFixed(4))} )`;switch(st.getTransfer(t)){case ka:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Hh(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+gA(t.getShaderSource(e),o)}else return s}function xA(t,e){const n=_A(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const yA={[Rf]:"Linear",[Pf]:"Reinhard",[Lf]:"Cineon",[Cf]:"ACESFilmic",[Df]:"AgX",[Nf]:"Neutral",[If]:"Custom"};function vA(t,e){const n=yA[e];return n===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ha=new G;function SA(){st.getLuminanceCoefficients(ha);const t=ha.x.toFixed(4),e=ha.y.toFixed(4),n=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function EA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function bA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Jr(t){return t!==""}function Vh(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wh(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const TA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(t){return t.replace(TA,AA)}function AA(t,e){const n=Je[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ql(n)}const wA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(t){return t.replace(wA,RA)}function RA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yh(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const PA={[_a]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function LA(t){return PA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const CA={[Fi]:"ENVMAP_MODE_REFRACTION"};function IA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":CA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const DA={[wf]:"ENVMAP_BLENDING_MULTIPLY",[Nv]:"ENVMAP_BLENDING_MIX",[Ov]:"ENVMAP_BLENDING_ADD"};function NA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":DA[t.combine]||"ENVMAP_BLENDING_NONE"}function OA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=LA(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=IA(n),f=NA(n),h=MA(n),d=EA(s),p=r.createProgram();let x,m,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Jr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Jr).join(`
`),m.length>0&&(m+=`
`)):(x=[Yh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),m=[Yh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==$n?"#define TONE_MAPPING":"",n.toneMapping!==$n?Je.tonemapping_pars_fragment:"",n.toneMapping!==$n?vA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,xA("linearToOutputTexel",n.outputColorSpace),SA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Jr).join(`
`)),a=Ql(a),a=Vh(a,n),a=Wh(a,n),o=Ql(o),o=Vh(o,n),o=Wh(o,n),a=Xh(a),o=Xh(o),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+x+a,M=g+m+o,v=zh(r,r.VERTEX_SHADER,y),T=zh(r,r.FRAGMENT_SHADER,M);r.attachShader(p,v),r.attachShader(p,T),n.index0AttributeName!==void 0?r.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function S(R){if(t.debug.checkShaderErrors){const L=r.getProgramInfoLog(p)||"",I=r.getShaderInfoLog(v)||"",C=r.getShaderInfoLog(T)||"",N=L.trim(),U=I.trim(),V=C.trim();let k=!0,X=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,p,v,T);else{const H=Hh(r,v,"vertex"),q=Hh(r,T,"fragment");ut("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+H+`
`+q)}else N!==""?Ze("WebGLProgram: Program Info Log:",N):(U===""||V==="")&&(X=!1);X&&(R.diagnostics={runnable:k,programLog:N,vertexShader:{log:U,prefix:x},fragmentShader:{log:V,prefix:m}})}r.deleteShader(v),r.deleteShader(T),_=new Ta(r,p),b=bA(r,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(p,pA)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mA++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}let UA=0;class FA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new BA(e),n.set(e,i)),i}}class BA{constructor(e){this.id=UA++,this.code=e,this.usedTimes=0}}function kA(t){return t===ki||t===Ua||t===Fa}function zA(t,e,n,i,r,s){const a=new Zf,o=new FA,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,w,R,L,I){const C=R.fog,N=L.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||U,V),X=h[_.type];let H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&Ze("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));const q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ie=q!==void 0?q.length:0;let ne=0;N.morphAttributes.position!==void 0&&(ne=1),N.morphAttributes.normal!==void 0&&(ne=2),N.morphAttributes.color!==void 0&&(ne=3);let Pe,Z,le,ce;if(X){const ee=An[X];Pe=ee.vertexShader,Z=ee.fragmentShader}else{Pe=_.vertexShader,Z=_.fragmentShader;const ee=o.getVertexShaderStage(_),ve=o.getFragmentShaderStage(_);o.update(_,ee,ve),le=ee.id,ce=ve.id}const me=t.getRenderTarget(),se=t.state.buffers.depth.getReversed(),de=L.isInstancedMesh===!0,Be=L.isBatchedMesh===!0,De=!!_.map,Ce=!!_.matcap,Te=!!k,Ae=Te&&k.isPMREMTexture===!0,ze=!!_.aoMap,He=!!_.lightMap,Ye=!!_.bumpMap&&_.wireframe===!1,Oe=!!_.normalMap,at=!!_.displacementMap,Ke=!!_.emissiveMap,je=!!_.metalnessMap,mt=!!_.roughnessMap,At=_.anisotropy>0,F=_.clearcoat>0,tt=_.diffuseRoughness>0,it=_.dispersion>0,nt=_.retroreflectivity>0,fe=_.iridescence>0,ge=_.sheen>0,ue=_.transmission>0,xe=At&&!!_.anisotropyMap,P=F&&!!_.clearcoatMap,E=F&&!!_.clearcoatNormalMap,z=F&&!!_.clearcoatRoughnessMap,ae=tt&&!!_.diffuseRoughnessMap,J=fe&&!!_.iridescenceMap,pe=fe&&!!_.iridescenceThicknessMap,ye=ge&&!!_.sheenColorMap,j=ge&&!!_.sheenRoughnessMap,te=!!_.specularMap,_e=!!_.specularColorMap,Ne=!!_.specularIntensityMap,D=ue&&!!_.transmissionMap,Q=ue&&!!_.thicknessMap,oe=!!_.gradientMap,he=!!_.alphaMap,Se=_.alphaTest>0,be=!!_.alphaHash,Ve=!!_.extensions;let O=$n;_.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(O=t.toneMapping);const re=Ae?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,K={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Pe,fragmentShader:Z,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Be,batchingColor:Be&&L._colorsTexture!==null,instancing:de,instancingColor:de&&L.instanceColor!==null,instancingMorph:de&&L.morphTexture!==null,outputColorSpace:me===null?t.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:De,matcap:Ce,envMap:Te,envMapMode:Te&&k.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?re.length-1:null,envMapSize:Ae?re[0].width:null,aoMap:ze,lightMap:He,bumpMap:Ye,normalMap:Oe,displacementMap:at,emissiveMap:Ke,normalMapObjectSpace:Oe&&_.normalMapType===Bv,normalMapTangentSpace:Oe&&_.normalMapType===Zu,packedNormalMap:Oe&&_.normalMapType===Zu&&kA(_.normalMap.format),metalnessMap:je,roughnessMap:mt,anisotropy:At,anisotropyMap:xe,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:tt,diffuseRoughnessMap:ae,dispersion:it,retroreflection:nt,iridescence:fe,iridescenceMap:J,iridescenceThicknessMap:pe,sheen:ge,sheenColorMap:ye,sheenRoughnessMap:j,specularMap:te,specularColorMap:_e,specularIntensityMap:Ne,transmission:ue,transmissionMap:D,thicknessMap:Q,gradientMap:oe,opaque:_.transparent===!1&&_.blending===is&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:Se,alphaHash:be,combine:_.combine,mapUv:De&&d(_.map.channel),aoMapUv:ze&&d(_.aoMap.channel),lightMapUv:He&&d(_.lightMap.channel),bumpMapUv:Ye&&d(_.bumpMap.channel),normalMapUv:Oe&&d(_.normalMap.channel),displacementMapUv:at&&d(_.displacementMap.channel),emissiveMapUv:Ke&&d(_.emissiveMap.channel),metalnessMapUv:je&&d(_.metalnessMap.channel),roughnessMapUv:mt&&d(_.roughnessMap.channel),anisotropyMapUv:xe&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(_.sheenRoughnessMap.channel),specularMapUv:te&&d(_.specularMap.channel),specularColorMapUv:_e&&d(_.specularColorMap.channel),specularIntensityMapUv:Ne&&d(_.specularIntensityMap.channel),transmissionMapUv:D&&d(_.transmissionMap.channel),thicknessMapUv:Q&&d(_.thicknessMap.channel),alphaMapUv:he&&d(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Oe||At),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(De||he),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Oe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ne,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(ee=>ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&w.length>0,shadowMapType:t.shadowMap.type,toneMapping:O,decodeVideoTexture:De&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===ft,decodeVideoTextureEmissive:Ke&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return K.vertexUv1s=l.has(1),K.vertexUv2s=l.has(2),K.vertexUv3s=l.has(3),l.clear(),K}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const w in _.defines)b.push(w),b.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){const b=h[_.type];let w;if(b){const R=An[b];w=iM.clone(R.uniforms)}else w=_.uniforms;return w}function M(_,b){let w=u.get(b);return w!==void 0?++w.usedTimes:(w=new OA(t,b,_,r),c.push(w),u.set(b,w)),w}function v(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:S}}function GA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function HA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function qh(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Zh(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,m,g){let y=t[e];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},t[e]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=g),e++,y}function l(h,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);const M=o(h,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?r.push(M):n.push(M)}function c(h,d,p,x,m,g){const y=o(h,d,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?r.unshift(y):n.unshift(y)}function u(h,d){n.length>1&&n.sort(h||HA),i.length>1&&i.sort(d||qh),r.length>1&&r.sort(d||qh)}function f(){for(let h=e,d=t.length;h<d;h++){const p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function VA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new Zh,t.set(i,[a])):r>=s.length?(a=new Zh,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function WA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new G,color:new lt};break;case"SpotLight":n={position:new G,direction:new G,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new lt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":n={color:new lt,position:new G,halfWidth:new G,halfHeight:new G};break}return t[e.id]=n,n}}}function XA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let YA=0;function qA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ZA(t){const e=new WA,n=XA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new G,s=new Mt,a=new Mt;function o(c){let u=0,f=0,h=0,d=0,p=0,x=0,m=0,g=0,y=0,M=0,v=0,T=0,S=0,_=0,b=0,w=0;c.sort(qA);for(let L=0,I=c.length;L<I;L++){const C=c[L],N=C.color,U=C.intensity,V=C.distance;let k=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ki?k=C.shadow.map.texture:k=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*U,f+=N.g*U,h+=N.b*U;else if(C.isSunLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const H=C.shadow,q=n.get(C);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=k;const ie=H.getViewportCount();for(let ne=0;ne<ie;ne++)i.sunShadowMatrix[x+ne]=H.getMatrix(ne),i.sunShadowCascade[x+ne]=H._cascadeData[ne];x+=ie,p++}i.sun[d]=X,d++}else if(C.isDirectionalLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const H=C.shadow,q=n.get(C);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=C.shadow.matrix,T++}i.directional[m]=X,m++}else if(C.isSpotLight){const X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(N).multiplyScalar(U),X.distance=V,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[y]=X;const H=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,H.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[y]=H.matrix,C.castShadow){const q=n.get(C);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=k,_++}y++}else if(C.isRectAreaLight){const X=e.get(C);X.color.copy(N).multiplyScalar(U),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=X,M++}else if(C.isPointLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const H=C.shadow,q=n.get(C);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=X,g++}else if(C.isHemisphereLight){const X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(U),X.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[v]=X,v++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==v||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==_||R.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=v,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=_,R.numSpotMaps=b,i.version=YA++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,m=0;const g=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){const v=c[y];if(v.isSunLight){const T=i.sun[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),f++}else if(v.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),h++}else if(v.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),p++}else if(v.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(v.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function $h(t){const e=new ZA(t),n=[],i=[],r=[];function s(f){u.camera=f,n.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):n.push(f)}function o(f){i.push(f)}function l(){e.setup(n),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(n,f)}const u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $A(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new $h(t),e.set(r,[o])):s>=a.length?(o=new $h(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const KA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JA=`uniform sampler2D shadow_pass;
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
}`,QA=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],jA=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Kh=new Mt,Vr=new G,Jo=new G;function ew(t,e,n){let i=new Ga;const r=new Le,s=new Le,a=new Tt,o=new oM,l=new lM,c={},u=n.maxTextureSize,f={[Ui]:jt,[jt]:Ui,[ln]:ln},h=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:KA,fragmentShader:JA}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new jn;p.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new un(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let g=this.type;this.render=function(S,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===_v&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);const w=t.getRenderTarget(),R=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),I=t.state;I.setBlending(yr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const C=g!==this.type;C&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=S.length;N<U;N++){const V=S[N],k=V.shadow;if(k===void 0){Ze("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const X=k.getFrameExtents();r.multiply(X),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/X.x),r.x=s.x*X.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/X.y),r.y=s.y*X.y,k.mapSize.y=s.y));const H=t.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||C===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Zr){if(V.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ln(r.x,r.y,{format:ki,type:Dn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Tr(r.x,r.y,xn),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=Jn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=bt,k.map.depthTexture.magFilter=bt}else V.isPointLight?(k.map=new Fc(r.x),k.map.depthTexture=new ep(r.x,In)):(k.map=new Ln(r.x,r.y),k.map.depthTexture=new Tr(r.x,r.y,In)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=Jn,this.type===_a?(k.map.depthTexture.compareFunction=H?Wf:Vf,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=bt,k.map.depthTexture.magFilter=bt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,b);const ie=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let ne=0;ne<q;ne++){const Pe=k.getCamera(ne);if(V.isPointLight){const Z=k.camera,le=k.matrix,ce=V.distance||Z.far;ce!==Z.far&&(Z.far=ce,Z.updateProjectionMatrix()),Vr.setFromMatrixPosition(V.matrixWorld),Z.position.copy(Vr),Jo.copy(Z.position),Jo.add(QA[ne]),Z.up.copy(jA[ne]),Z.lookAt(Jo),Z.updateMatrixWorld(),le.makeTranslation(-Vr.x,-Vr.y,-Vr.z),Kh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Kh,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)t.setRenderTarget(k.map,ne),t.clear();else{ne===0&&(t.setRenderTarget(k.map),t.clear());const Z=k.getViewport(ne);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),I.viewport(a)}i=k.getFrustum(ne),v(_,b,Pe,V,ie,this.type)}k.isPointLightShadow!==!0&&this.type===Zr&&y(k,b),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,t.setRenderTarget(w,R,L)};function y(S,_){const b=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ln(r.x,r.y,{format:ki,type:Dn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(_,null,b,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(_,null,b,d,x,null)}function M(S,_,b,w){let R=null;const L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=b.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const I=R.uuid,C=_.uuid;let N=c[I];N===void 0&&(N={},c[I]=N);let U=N[C];U===void 0&&(U=R.clone(),N[C]=U,_.addEventListener("dispose",T)),R=U}if(R.visible=_.visible,R.wireframe=_.wireframe,w===Zr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const I=t.properties.get(R);I.light=b}return R}function v(S,_,b,w,R,L){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Zr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);const N=e.update(S),U=S.material;if(Array.isArray(U)){const V=N.groups;for(let k=0,X=V.length;k<X;k++){const H=V[k],q=U[H.materialIndex];if(q&&q.visible){const ie=M(S,q,w,L);S.onBeforeShadow(t,S,_,b,N,ie,H),t.renderBufferDirect(b,null,N,ie,S,H),S.onAfterShadow(t,S,_,b,N,ie,H)}}}else if(U.visible){const V=M(S,U,w,L);S.onBeforeShadow(t,S,_,b,N,V,null),t.renderBufferDirect(b,null,N,V,S,null),S.onAfterShadow(t,S,_,b,N,V,null)}}const C=S.children;for(let N=0,U=C.length;N<U;N++)v(C[N],_,b,w,R,L)}function T(S){S.target.removeEventListener("dispose",T);for(const b in c){const w=c[b],R=S.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function tw(t,e){function n(){let D=!1;const Q=new Tt;let oe=null;const he=new Tt(0,0,0,0);return{setMask:function(Se){oe!==Se&&!D&&(t.colorMask(Se,Se,Se,Se),oe=Se)},setLocked:function(Se){D=Se},setClear:function(Se,be,Ve,O,re){re===!0&&(Se*=O,be*=O,Ve*=O),Q.set(Se,be,Ve,O),he.equals(Q)===!1&&(t.clearColor(Se,be,Ve,O),he.copy(Q))},reset:function(){D=!1,oe=null,he.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,oe=null,he=null,Se=null;return{setReversed:function(be){if(Q!==be){const Ve=e.get("EXT_clip_control");be?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Q=be;const O=Se;Se=null,this.setClear(O)}},getReversed:function(){return Q},setTest:function(be){be?se(t.DEPTH_TEST):de(t.DEPTH_TEST)},setMask:function(be){oe!==be&&!D&&(t.depthMask(be),oe=be)},setFunc:function(be){if(Q&&(be=$v[be]),he!==be){switch(be){case ul:t.depthFunc(t.NEVER);break;case hl:t.depthFunc(t.ALWAYS);break;case dl:t.depthFunc(t.LESS);break;case ds:t.depthFunc(t.LEQUAL);break;case fl:t.depthFunc(t.EQUAL);break;case pl:t.depthFunc(t.GEQUAL);break;case ml:t.depthFunc(t.GREATER);break;case gl:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=be}},setLocked:function(be){D=be},setClear:function(be){Se!==be&&(Se=be,Q&&(be=1-be),t.clearDepth(be))},reset:function(){D=!1,oe=null,he=null,Se=null,Q=!1}}}function r(){let D=!1,Q=null,oe=null,he=null,Se=null,be=null,Ve=null,O=null,re=null;return{setTest:function(K){D||(K?se(t.STENCIL_TEST):de(t.STENCIL_TEST))},setMask:function(K){Q!==K&&!D&&(t.stencilMask(K),Q=K)},setFunc:function(K,ee,ve){(oe!==K||he!==ee||Se!==ve)&&(t.stencilFunc(K,ee,ve),oe=K,he=ee,Se=ve)},setOp:function(K,ee,ve){(be!==K||Ve!==ee||O!==ve)&&(t.stencilOp(K,ee,ve),be=K,Ve=ee,O=ve)},setLocked:function(K){D=K},setClear:function(K){re!==K&&(t.clearStencil(K),re=K)},reset:function(){D=!1,Q=null,oe=null,he=null,Se=null,be=null,Ve=null,O=null,re=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let u={},f={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,v=null,T=null,S=null,_=null,b=new lt(0,0,0),w=0,R=!1,L=null,I=null,C=null,N=null,U=null;const V=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,X=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=X>=2);let q=null,ie={};const ne=t.getParameter(t.SCISSOR_BOX),Pe=t.getParameter(t.VIEWPORT),Z=new Tt().fromArray(ne),le=new Tt().fromArray(Pe);function ce(D,Q,oe,he){const Se=new Uint8Array(4),be=t.createTexture();t.bindTexture(D,be),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ve=0;Ve<oe;Ve++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(Q,0,t.RGBA,1,1,he,0,t.RGBA,t.UNSIGNED_BYTE,Se):t.texImage2D(Q+Ve,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Se);return be}const me={};me[t.TEXTURE_2D]=ce(t.TEXTURE_2D,t.TEXTURE_2D,1),me[t.TEXTURE_CUBE_MAP]=ce(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[t.TEXTURE_2D_ARRAY]=ce(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),me[t.TEXTURE_3D]=ce(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(t.DEPTH_TEST),a.setFunc(ds),Oe(!1),at(Vu),se(t.CULL_FACE),He(yr);function se(D){u[D]!==!0&&(t.enable(D),u[D]=!0)}function de(D){u[D]!==!1&&(t.disable(D),u[D]=!1)}function Be(D,Q){return D===t.FRAMEBUFFER?h[t.DRAW_FRAMEBUFFER]===Q&&h[t.READ_FRAMEBUFFER]===Q?!1:(t.bindFramebuffer(t.FRAMEBUFFER,Q),h[t.DRAW_FRAMEBUFFER]=Q,h[t.READ_FRAMEBUFFER]=Q,!0):h[D]===Q?!1:(t.bindFramebuffer(D,Q),h[D]=Q,!0)}function De(D){return D===t.FRAMEBUFFER&&(D=t.DRAW_FRAMEBUFFER),h[D]||null}function Ce(D,Q){let oe=p,he=!1;if(D){oe=d.get(Q),oe===void 0&&(oe=[],d.set(Q,oe));const Se=D.textures;if(oe.length!==Se.length||oe[0]!==t.COLOR_ATTACHMENT0){for(let be=0,Ve=Se.length;be<Ve;be++)oe[be]=t.COLOR_ATTACHMENT0+be;oe.length=Se.length,he=!0}}else oe[0]!==t.BACK&&(oe[0]=t.BACK,he=!0);he&&t.drawBuffers(oe)}function Te(D){return x!==D?(t.useProgram(D),x=D,!0):!1}const Ae={[ur]:t.FUNC_ADD,[xv]:t.FUNC_SUBTRACT,[yv]:t.FUNC_REVERSE_SUBTRACT};Ae[vv]=t.MIN,Ae[Sv]=t.MAX;const ze={[Mv]:t.ZERO,[Tf]:t.ONE,[Ev]:t.SRC_COLOR,[Af]:t.SRC_ALPHA,[Pv]:t.SRC_ALPHA_SATURATE,[wv]:t.DST_COLOR,[Tv]:t.DST_ALPHA,[bv]:t.ONE_MINUS_SRC_COLOR,[Sc]:t.ONE_MINUS_SRC_ALPHA,[Rv]:t.ONE_MINUS_DST_COLOR,[Av]:t.ONE_MINUS_DST_ALPHA,[Lv]:t.CONSTANT_COLOR,[Cv]:t.ONE_MINUS_CONSTANT_COLOR,[Iv]:t.CONSTANT_ALPHA,[Dv]:t.ONE_MINUS_CONSTANT_ALPHA};function He(D,Q,oe,he,Se,be,Ve,O,re,K){if(D===yr){m===!0&&(de(t.BLEND),m=!1);return}if(m===!1&&(se(t.BLEND),m=!0),D!==bf){if(D!==g||K!==R){if((y!==ur||T!==ur)&&(t.blendEquation(t.FUNC_ADD),y=ur,T=ur),K)switch(D){case is:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Wu:t.blendFunc(t.ONE,t.ONE);break;case Xu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Yu:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ut("WebGLState: Invalid blending: ",D);break}else switch(D){case is:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Wu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Xu:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",D);break}M=null,v=null,S=null,_=null,b.set(0,0,0),w=0,g=D,R=K}return}Se=Se||Q,be=be||oe,Ve=Ve||he,(Q!==y||Se!==T)&&(t.blendEquationSeparate(Ae[Q],Ae[Se]),y=Q,T=Se),(oe!==M||he!==v||be!==S||Ve!==_)&&(t.blendFuncSeparate(ze[oe],ze[he],ze[be],ze[Ve]),M=oe,v=he,S=be,_=Ve),(O.equals(b)===!1||re!==w)&&(t.blendColor(O.r,O.g,O.b,re),b.copy(O),w=re),g=D,R=!1}function Ye(D,Q){D.side===ln?de(t.CULL_FACE):se(t.CULL_FACE);let oe=D.side===jt;Q&&(oe=!oe),Oe(oe),D.blending===is&&D.transparent===!1?He(yr):He(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),je(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?se(t.SAMPLE_ALPHA_TO_COVERAGE):de(t.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(D){L!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),L=D)}function at(D){D!==mv?(se(t.CULL_FACE),D!==I&&(D===Vu?t.cullFace(t.BACK):D===gv?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):de(t.CULL_FACE),I=D}function Ke(D){D!==C&&(k&&t.lineWidth(D),C=D)}function je(D,Q,oe){D?(se(t.POLYGON_OFFSET_FILL),(N!==Q||U!==oe)&&(N=Q,U=oe,a.getReversed()&&(Q=-Q,oe=-oe),t.polygonOffset(Q,oe))):de(t.POLYGON_OFFSET_FILL)}function mt(D){D?se(t.SCISSOR_TEST):de(t.SCISSOR_TEST)}function At(D){D===void 0&&(D=t.TEXTURE0+V-1),q!==D&&(t.activeTexture(D),q=D)}function F(D,Q,oe){oe===void 0&&(q===null?oe=t.TEXTURE0+V-1:oe=q);let he=ie[oe];he===void 0&&(he={type:void 0,texture:void 0},ie[oe]=he),(he.type!==D||he.texture!==Q)&&(q!==oe&&(t.activeTexture(oe),q=oe),t.bindTexture(D,Q||me[D]),he.type=D,he.texture=Q)}function tt(){const D=ie[q];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function it(){try{t.compressedTexImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function nt(){try{t.compressedTexImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function fe(){try{t.texSubImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function ge(){try{t.texSubImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function ue(){try{t.compressedTexSubImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function xe(){try{t.compressedTexSubImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function P(){try{t.texStorage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function E(){try{t.texStorage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function z(){try{t.texImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function ae(){try{t.texImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function J(D){return f[D]!==void 0?f[D]:t.getParameter(D)}function pe(D,Q){f[D]!==Q&&(t.pixelStorei(D,Q),f[D]=Q)}function ye(D){Z.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function j(D){le.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),le.copy(D))}function te(D,Q){let oe=c.get(Q);oe===void 0&&(oe=new WeakMap,c.set(Q,oe));let he=oe.get(D);he===void 0&&(he=t.getUniformBlockIndex(Q,D.name),t.uniformBlockBinding(Q,he,he),oe.set(D,he))}function _e(D,Q,oe){const Se=c.get(Q).get(D);l[Se]!==oe&&(t.bindBufferBase(t.UNIFORM_BUFFER,Se,oe),l[Se]=oe)}function Ne(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},f={},q=null,ie={},h={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,v=null,T=null,S=null,_=null,b=new lt(0,0,0),w=0,R=!1,L=null,I=null,C=null,N=null,U=null,Z.set(0,0,t.canvas.width,t.canvas.height),le.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:se,disable:de,bindFramebuffer:Be,getBoundFramebuffer:De,drawBuffers:Ce,useProgram:Te,setBlending:He,setMaterial:Ye,setFlipSided:Oe,setCullFace:at,setLineWidth:Ke,setPolygonOffset:je,setScissorTest:mt,activeTexture:At,bindTexture:F,unbindTexture:tt,compressedTexImage2D:it,compressedTexImage3D:nt,texImage2D:z,texImage3D:ae,pixelStorei:pe,getParameter:J,updateUBOMapping:te,uniformBlockBinding:_e,texStorage2D:P,texStorage3D:E,texSubImage2D:fe,texSubImage3D:ge,compressedTexSubImage2D:ue,compressedTexSubImage3D:xe,scissor:ye,viewport:j,reset:Ne}}function nw(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,u=new WeakMap,f=new Set;let h;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):ps("canvas")}function y(P,E,z){let ae=1;const J=xe(P);if((J.width>z||J.height>z)&&(ae=z/Math.max(J.width,J.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const pe=Math.floor(ae*J.width),ye=Math.floor(ae*J.height);h===void 0&&(h=g(pe,ye));const j=E?g(pe,ye):h;return j.width=pe,j.height=ye,j.getContext("2d").drawImage(P,0,0,pe,ye),Ze("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+pe+"x"+ye+")."),j}else return"data"in P&&Ze("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function M(P){return P.type===xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){t.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(P,E,z,ae,J,pe=!1){if(P!==null){if(t[P]!==void 0)return t[P];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ye;ae&&(ye=e.get("EXT_texture_norm16"),ye||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===t.RED&&(z===t.FLOAT&&(j=t.R32F),z===t.HALF_FLOAT&&(j=t.R16F),z===t.UNSIGNED_BYTE&&(j=t.R8),z===t.UNSIGNED_SHORT&&ye&&(j=ye.R16_EXT),z===t.SHORT&&ye&&(j=ye.R16_SNORM_EXT)),E===t.RED_INTEGER&&(z===t.UNSIGNED_BYTE&&(j=t.R8UI),z===t.UNSIGNED_SHORT&&(j=t.R16UI),z===t.UNSIGNED_INT&&(j=t.R32UI),z===t.BYTE&&(j=t.R8I),z===t.SHORT&&(j=t.R16I),z===t.INT&&(j=t.R32I)),E===t.RG&&(z===t.FLOAT&&(j=t.RG32F),z===t.HALF_FLOAT&&(j=t.RG16F),z===t.UNSIGNED_BYTE&&(j=t.RG8),z===t.UNSIGNED_SHORT&&ye&&(j=ye.RG16_EXT),z===t.SHORT&&ye&&(j=ye.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(z===t.UNSIGNED_BYTE&&(j=t.RG8UI),z===t.UNSIGNED_SHORT&&(j=t.RG16UI),z===t.UNSIGNED_INT&&(j=t.RG32UI),z===t.BYTE&&(j=t.RG8I),z===t.SHORT&&(j=t.RG16I),z===t.INT&&(j=t.RG32I)),E===t.RGB_INTEGER&&(z===t.UNSIGNED_BYTE&&(j=t.RGB8UI),z===t.UNSIGNED_SHORT&&(j=t.RGB16UI),z===t.UNSIGNED_INT&&(j=t.RGB32UI),z===t.BYTE&&(j=t.RGB8I),z===t.SHORT&&(j=t.RGB16I),z===t.INT&&(j=t.RGB32I)),E===t.RGBA_INTEGER&&(z===t.UNSIGNED_BYTE&&(j=t.RGBA8UI),z===t.UNSIGNED_SHORT&&(j=t.RGBA16UI),z===t.UNSIGNED_INT&&(j=t.RGBA32UI),z===t.BYTE&&(j=t.RGBA8I),z===t.SHORT&&(j=t.RGBA16I),z===t.INT&&(j=t.RGBA32I)),E===t.RGB&&(z===t.UNSIGNED_SHORT&&ye&&(j=ye.RGB16_EXT),z===t.SHORT&&ye&&(j=ye.RGB16_SNORM_EXT),z===t.UNSIGNED_INT_5_9_9_9_REV&&(j=t.RGB9_E5),z===t.UNSIGNED_INT_10F_11F_11F_REV&&(j=t.R11F_G11F_B10F)),E===t.RGBA){const te=pe?ka:st.getTransfer(J);z===t.FLOAT&&(j=t.RGBA32F),z===t.HALF_FLOAT&&(j=t.RGBA16F),z===t.UNSIGNED_BYTE&&(j=te===ft?t.SRGB8_ALPHA8:t.RGBA8),z===t.UNSIGNED_SHORT&&ye&&(j=ye.RGBA16_EXT),z===t.SHORT&&ye&&(j=ye.RGBA16_SNORM_EXT),z===t.UNSIGNED_SHORT_4_4_4_4&&(j=t.RGBA4),z===t.UNSIGNED_SHORT_5_5_5_1&&(j=t.RGB5_A1)}return(j===t.R16F||j===t.R32F||j===t.RG16F||j===t.RG32F||j===t.RGBA16F||j===t.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(P,E){let z;return P?E===null||E===In||E===br?z=t.DEPTH24_STENCIL8:E===xn?z=t.DEPTH32F_STENCIL8:E===fs&&(z=t.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===In||E===br?z=t.DEPTH_COMPONENT24:E===xn?z=t.DEPTH_COMPONENT32F:E===fs&&(z=t.DEPTH_COMPONENT16),z}function b(P,E){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==bt&&P.minFilter!==Qt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function w(P){const E=new WeakRef(P);i.get(P).__ref=E,p.add(E),x.register(P,E,E)}function R(P){const E=i.get(P).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function L(P){C(P.target)}function I(P){N(P.target)}function C(P){P.removeEventListener("dispose",L),R(P),V(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function N(P){P.removeEventListener("dispose",I),R(P),X(P)}function U(){for(const P of p){const E=P.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):C(E))}p.clear(),f.clear()}function V(P){const E=i.get(P);if(E.__webglInit===void 0)return;const z=P.source,ae=d.get(z);if(ae){const J=ae[E.__cacheKey];J.usedTimes--,J.usedTimes===0&&k(P),Object.keys(ae).length===0&&d.delete(z)}i.remove(P)}function k(P){const E=i.get(P);t.deleteTexture(E.__webglTexture);const z=P.source,ae=d.get(z);delete ae[E.__cacheKey],a.memory.textures--}function X(P){const E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();const z=P.depthTexture;if(z&&z.renderTarget===P&&C(z),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let pe=0;pe<E.__webglFramebuffer[J].length;pe++)t.deleteFramebuffer(E.__webglFramebuffer[J][pe]);else t.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)t.deleteFramebuffer(E.__webglFramebuffer[J]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ae=P.textures;for(let J=0,pe=ae.length;J<pe;J++){const ye=i.get(ae[J]);ye.__webglTexture&&(t.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(ae[J])}i.remove(P)}let H=0;function q(){H=0}function ie(){return H}function ne(P){H=P}function Pe(){const P=H;return P>=r.maxTextures&&Ze("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,P}function Z(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function le(P,E){const z=i.get(P);if(P.isVideoTexture&&ge(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){const ae=P.image;if(ae===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{He(z,P,E);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+E)}function ce(P,E){const z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){He(z,P,E);return}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+E)}function me(P,E){const z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){He(z,P,E);return}n.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+E)}function se(P,E){const z=i.get(P);if(P.version>0&&z.__version!==P.version){Ye(z,P,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+E)}const de={[_l]:t.REPEAT,[qn]:t.CLAMP_TO_EDGE,[Oa]:t.MIRRORED_REPEAT},Be={[bt]:t.NEAREST,[vo]:t.NEAREST_MIPMAP_NEAREST,[qu]:t.NEAREST_MIPMAP_LINEAR,[Qt]:t.LINEAR,[Uv]:t.LINEAR_MIPMAP_NEAREST,[Bi]:t.LINEAR_MIPMAP_LINEAR},De={[zv]:t.NEVER,[Xf]:t.ALWAYS,[Gv]:t.LESS,[Vf]:t.LEQUAL,[Hv]:t.EQUAL,[Wf]:t.GEQUAL,[Vv]:t.GREATER,[Wv]:t.NOTEQUAL};function Ce(P,E){let z=E.magFilter,ae=E.minFilter;if(E.type===xn&&E.format!==Jn&&E.format!==Yn&&e.has("OES_texture_float_linear")===!1&&((z!==bt||ae!==bt&&ae!==vo)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=bt,ae=ae!==bt&&ae!==Qt&&E.mipmaps.length>0?vo:bt),t.texParameteri(P,t.TEXTURE_WRAP_S,de[E.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,de[E.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,de[E.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,Be[z]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,Be[ae]),E.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,De[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===bt||E.minFilter!==qu&&E.minFilter!==Bi||E.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Te(P,E){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",L),w(E));const ae=E.source;let J=d.get(ae);J===void 0&&(J={},d.set(ae,J));const pe=Z(E);if(pe!==P.__cacheKey){J[pe]===void 0&&(J[pe]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[pe].usedTimes++;const ye=J[P.__cacheKey];ye!==void 0&&(J[P.__cacheKey].usedTimes--,ye.usedTimes===0&&k(E)),P.__cacheKey=pe,P.__webglTexture=J[pe].texture}return z}function Ae(P,E,z){return Math.floor(Math.floor(P/z)/E)}function ze(P,E,z,ae){const pe=P.updateRanges;if(pe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,z,ae,E.data);else{pe.sort((Ne,D)=>Ne.start-D.start);let ye=0;for(let Ne=1;Ne<pe.length;Ne++){const D=pe[ye],Q=pe[Ne],oe=D.start+D.count,he=Ae(Q.start,E.width,4),Se=Ae(D.start,E.width,4);Q.start<=oe+1&&he===Se&&Ae(Q.start+Q.count-1,E.width,4)===he?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++ye,pe[ye]=Q)}pe.length=ye+1;const j=n.getParameter(t.UNPACK_ROW_LENGTH),te=n.getParameter(t.UNPACK_SKIP_PIXELS),_e=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let Ne=0,D=pe.length;Ne<D;Ne++){const Q=pe[Ne],oe=Math.floor(Q.start/4),he=Math.ceil(Q.count/4),Se=oe%E.width,be=Math.floor(oe/E.width),Ve=he,O=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(t.UNPACK_SKIP_ROWS,be),n.texSubImage2D(t.TEXTURE_2D,0,Se,be,Ve,O,z,ae,E.data)}P.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,j),n.pixelStorei(t.UNPACK_SKIP_PIXELS,te),n.pixelStorei(t.UNPACK_SKIP_ROWS,_e)}}function He(P,E,z){let ae=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=t.TEXTURE_3D);const J=Te(P,E),pe=E.source;n.bindTexture(ae,P.__webglTexture,t.TEXTURE0+z);const ye=i.get(pe);if(pe.version!==ye.__version||J===!0){if(n.activeTexture(t.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const O=st.getPrimaries(st.workingColorSpace),re=E.colorSpace===wn?null:st.getPrimaries(E.colorSpace),K=E.colorSpace===wn||O===re?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,K)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let te=y(E.image,!1,r.maxTextureSize);te=ue(E,te);const _e=s.convert(E.format,E.colorSpace),Ne=s.convert(E.type);let D=S(E.internalFormat,_e,Ne,E.normalized,E.colorSpace,E.isVideoTexture);Ce(ae,E);let Q;const oe=E.mipmaps,he=E.isVideoTexture!==!0,Se=ye.__version===void 0||J===!0,be=pe.dataReady,Ve=b(E,te);if(E.isDepthTexture)D=_(E.format===Yn,E.type),Se&&(he?n.texStorage2D(t.TEXTURE_2D,1,D,te.width,te.height):n.texImage2D(t.TEXTURE_2D,0,D,te.width,te.height,0,_e,Ne,null));else if(E.isDataTexture)if(oe.length>0){he&&Se&&n.texStorage2D(t.TEXTURE_2D,Ve,D,oe[0].width,oe[0].height);for(let O=0,re=oe.length;O<re;O++)Q=oe[O],he?be&&n.texSubImage2D(t.TEXTURE_2D,O,0,0,Q.width,Q.height,_e,Ne,Q.data):n.texImage2D(t.TEXTURE_2D,O,D,Q.width,Q.height,0,_e,Ne,Q.data);E.generateMipmaps=!1}else he?(Se&&n.texStorage2D(t.TEXTURE_2D,Ve,D,te.width,te.height),be&&ze(E,te,_e,Ne)):n.texImage2D(t.TEXTURE_2D,0,D,te.width,te.height,0,_e,Ne,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&Se&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ve,D,oe[0].width,oe[0].height,te.depth);for(let O=0,re=oe.length;O<re;O++)if(Q=oe[O],E.format!==Rn)if(_e!==null)if(he){if(be)if(E.layerUpdates.size>0){const K=Ph(Q.width,Q.height,E.format,E.type);for(const ee of E.layerUpdates){const ve=Q.data.subarray(ee*K/Q.data.BYTES_PER_ELEMENT,(ee+1)*K/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,O,0,0,ee,Q.width,Q.height,1,_e,ve)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,O,0,0,0,Q.width,Q.height,te.depth,_e,Q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,O,D,Q.width,Q.height,te.depth,0,Q.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?be&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,O,0,0,0,Q.width,Q.height,te.depth,_e,Ne,Q.data):n.texImage3D(t.TEXTURE_2D_ARRAY,O,D,Q.width,Q.height,te.depth,0,_e,Ne,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{he&&Se&&n.texStorage2D(t.TEXTURE_2D,Ve,D,oe[0].width,oe[0].height);for(let O=0,re=oe.length;O<re;O++)Q=oe[O],E.format!==Rn?_e!==null?he?be&&n.compressedTexSubImage2D(t.TEXTURE_2D,O,0,0,Q.width,Q.height,_e,Q.data):n.compressedTexImage2D(t.TEXTURE_2D,O,D,Q.width,Q.height,0,Q.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?be&&n.texSubImage2D(t.TEXTURE_2D,O,0,0,Q.width,Q.height,_e,Ne,Q.data):n.texImage2D(t.TEXTURE_2D,O,D,Q.width,Q.height,0,_e,Ne,Q.data)}else if(E.isDataArrayTexture)if(he){if(Se&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ve,D,te.width,te.height,te.depth),be)if(E.layerUpdates.size>0){const O=Ph(te.width,te.height,E.format,E.type);for(const re of E.layerUpdates){const K=te.data.subarray(re*O/te.data.BYTES_PER_ELEMENT,(re+1)*O/te.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,re,te.width,te.height,1,_e,Ne,K)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,_e,Ne,te.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,D,te.width,te.height,te.depth,0,_e,Ne,te.data);else if(E.isData3DTexture)he?(Se&&n.texStorage3D(t.TEXTURE_3D,Ve,D,te.width,te.height,te.depth),be&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,_e,Ne,te.data)):n.texImage3D(t.TEXTURE_3D,0,D,te.width,te.height,te.depth,0,_e,Ne,te.data);else if(E.isFramebufferTexture){if(Se)if(he)n.texStorage2D(t.TEXTURE_2D,Ve,D,te.width,te.height);else{let O=te.width,re=te.height;for(let K=0;K<Ve;K++)n.texImage2D(t.TEXTURE_2D,K,D,O,re,0,_e,Ne,null),O>>=1,re>>=1}}else if(E.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const O=t.canvas;if(O.getAttribute("content")!=="drawable"&&O.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==O){O.appendChild(te),f.add(E),O.onpaint=ve=>{const qe=ve.changedElements;for(const $e of f)qe.includes($e.image)&&($e.needsUpdate=!0)},O.requestPaint();return}let re;try{re=O.getElementImageDefaultSize(te)}catch(ve){if(ve.name!=="InvalidStateError")throw ve;O.requestPaint();return}const K=Math.ceil(re.width),ee=Math.ceil(re.height);if(K===0||ee===0)return;(Se||P.__width!==K||P.__height!==ee)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,K,ee,0,t.RGBA,t.UNSIGNED_BYTE,null),P.__width=K,P.__height=ee),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,te,{width:K,height:ee}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(oe.length>0){if(he&&Se){const O=xe(oe[0]);n.texStorage2D(t.TEXTURE_2D,Ve,D,O.width,O.height)}for(let O=0,re=oe.length;O<re;O++)Q=oe[O],he?be&&n.texSubImage2D(t.TEXTURE_2D,O,0,0,_e,Ne,Q):n.texImage2D(t.TEXTURE_2D,O,D,_e,Ne,Q);E.generateMipmaps=!1}else if(he){if(Se){const O=xe(te);n.texStorage2D(t.TEXTURE_2D,Ve,D,O.width,O.height)}be&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,Ne,te)}else n.texImage2D(t.TEXTURE_2D,0,D,_e,Ne,te);M(E)&&E.mipmapsAutoUpdate===!0&&v(ae),ye.__version=pe.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ye(P,E,z){if(E.image.length!==6)return;const ae=Te(P,E),J=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+z);const pe=i.get(J);if(J.version!==pe.__version||ae===!0){n.activeTexture(t.TEXTURE0+z);const ye=st.getPrimaries(st.workingColorSpace),j=E.colorSpace===wn?null:st.getPrimaries(E.colorSpace),te=E.colorSpace===wn||ye===j?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const _e=E.isCompressedTexture||E.image[0].isCompressedTexture,Ne=E.image[0]&&E.image[0].isDataTexture,D=[];for(let ee=0;ee<6;ee++)!_e&&!Ne?D[ee]=y(E.image[ee],!0,r.maxCubemapSize):D[ee]=Ne?E.image[ee].image:E.image[ee],D[ee]=ue(E,D[ee]);const Q=D[0],oe=s.convert(E.format,E.colorSpace),he=s.convert(E.type);let Se=S(E.internalFormat,oe,he,E.normalized,E.colorSpace);const be=E.isVideoTexture!==!0,Ve=pe.__version===void 0||ae===!0,O=J.dataReady;let re=b(E,Q);Ce(t.TEXTURE_CUBE_MAP,E);let K;if(E.isDepthTexture){if(Se=_(E.format===Yn,E.type),Ve)if(be)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Se,Q.width,Q.height);else for(let ee=0;ee<6;ee++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Se,Q.width,Q.height,0,oe,he,null)}else if(_e){be&&Ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,re,Se,Q.width,Q.height);for(let ee=0;ee<6;ee++){K=D[ee].mipmaps;for(let ve=0;ve<K.length;ve++){const qe=K[ve];E.format!==Rn?oe!==null?be?O&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,0,0,qe.width,qe.height,oe,qe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,Se,qe.width,qe.height,0,qe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?O&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,0,0,qe.width,qe.height,oe,he,qe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,Se,qe.width,qe.height,0,oe,he,qe.data)}}}else{if(K=E.mipmaps,be&&Ve){K.length>0&&re++;const ee=xe(D[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,re,Se,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(Ne){be?O&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,D[ee].width,D[ee].height,oe,he,D[ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Se,D[ee].width,D[ee].height,0,oe,he,D[ee].data);for(let ve=0;ve<K.length;ve++){const $e=K[ve].image[ee].image;be?O&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,0,0,$e.width,$e.height,oe,he,$e.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,Se,$e.width,$e.height,0,oe,he,$e.data)}}else{be?O&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,oe,he,D[ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Se,oe,he,D[ee]);for(let ve=0;ve<K.length;ve++){const qe=K[ve];be?O&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,0,0,oe,he,qe.image[ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,Se,oe,he,qe.image[ee])}}}M(E)&&E.mipmapsAutoUpdate===!0&&v(t.TEXTURE_CUBE_MAP),pe.__version=J.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Oe(P,E,z,ae,J,pe){const ye=s.convert(z.format,z.colorSpace),j=s.convert(z.type),te=S(z.internalFormat,ye,j,z.normalized,z.colorSpace),_e=i.get(E),Ne=i.get(z);if(Ne.__renderTarget=E,!_e.__hasExternalTextures){const D=Math.max(1,E.width>>pe),Q=Math.max(1,E.height>>pe);J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?n.texImage3D(J,pe,te,D,Q,E.depth,0,ye,j,null):n.texImage2D(J,pe,te,D,Q,0,ye,j,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),fe(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ae,J,Ne.__webglTexture,0,nt(E)):(J===t.TEXTURE_2D||J>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ae,J,Ne.__webglTexture,pe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function at(P,E,z){if(t.bindRenderbuffer(t.RENDERBUFFER,P),E.depthBuffer){const ae=E.depthTexture,J=ae&&ae.isDepthTexture?ae.type:null,pe=_(E.stencilBuffer,J),ye=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;fe(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,nt(E),pe,E.width,E.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,nt(E),pe,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,pe,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ye,t.RENDERBUFFER,P)}else{const ae=E.textures;for(let J=0;J<ae.length;J++){const pe=ae[J],ye=s.convert(pe.format,pe.colorSpace),j=s.convert(pe.type),te=S(pe.internalFormat,ye,j,pe.normalized,pe.colorSpace);fe(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,nt(E),te,E.width,E.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,nt(E),te,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,te,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ke(P,E,z){const ae=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(E.depthTexture);J.__renderTarget=E;const pe=ae?E.depthTexture.image[0]:E.depthTexture.image;(!J.__webglTexture||pe.width!==E.width||pe.height!==E.height)&&(pe.width=E.width,pe.height=E.height,E.depthTexture.needsUpdate=!0),ae?se(E.depthTexture,0):le(E.depthTexture,0);const ye=J.__webglTexture,j=nt(E),te=ae?t.TEXTURE_CUBE_MAP_POSITIVE_X+z:t.TEXTURE_2D,_e=E.depthTexture.format===Yn?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===Jn)fe(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,te,ye,0,j):t.framebufferTexture2D(t.FRAMEBUFFER,_e,te,ye,0);else if(E.depthTexture.format===Yn)fe(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,te,ye,0,j):t.framebufferTexture2D(t.FRAMEBUFFER,_e,te,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(P){const E=i.get(P),z=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const ae=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ae){const J=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ae.removeEventListener("dispose",J)};ae.addEventListener("dispose",J),E.__depthDisposeCallback=J}E.__boundDepthTexture=ae}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let ae=0;ae<6;ae++)Ke(E.__webglFramebuffer[ae],P,ae);else P.texture.mipmaps.length>0?Ke(E.__webglFramebuffer[0],P,0):Ke(E.__webglFramebuffer,P,0);else if(z){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]===void 0)E.__webglDepthbuffer[ae]=t.createRenderbuffer(),at(E.__webglDepthbuffer[ae],P,!1);else{const J=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer[ae];t.bindRenderbuffer(t.RENDERBUFFER,pe),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,pe)}}else if(P.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),at(E.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,pe),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,pe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function mt(P,E,z){const ae=i.get(P);E!==void 0&&Oe(ae.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),z!==void 0&&je(P)}function At(P){const E=P.texture,z=i.get(P),ae=i.get(E);P.addEventListener("dispose",I),w(P);const J=P.textures,pe=P.isWebGLCubeRenderTarget===!0,ye=J.length>1;if(ye||(ae.__webglTexture===void 0&&(ae.__webglTexture=t.createTexture()),ae.__version=E.version,a.memory.textures++),pe){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let te=0;te<E.mipmaps.length;te++)z.__webglFramebuffer[j][te]=t.createFramebuffer()}else z.__webglFramebuffer[j]=t.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)z.__webglFramebuffer[j]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(ye)for(let j=0,te=J.length;j<te;j++){const _e=i.get(J[j]);_e.__webglTexture===void 0&&(_e.__webglTexture=t.createTexture(),a.memory.textures++)}if(P.samples>0&&fe(P)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<J.length;j++){const te=J[j];z.__webglColorRenderbuffer[j]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[j]);const _e=s.convert(te.format,te.colorSpace),Ne=s.convert(te.type),D=S(te.internalFormat,_e,Ne,te.normalized,te.colorSpace,P.isXRRenderTarget===!0),Q=nt(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,D,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+j,t.RENDERBUFFER,z.__webglColorRenderbuffer[j])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=t.createRenderbuffer(),at(z.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(pe){n.bindTexture(t.TEXTURE_CUBE_MAP,ae.__webglTexture),Ce(t.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)Oe(z.__webglFramebuffer[j][te],P,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,te);else Oe(z.__webglFramebuffer[j],P,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(E)?v(t.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(ye){for(let j=0,te=J.length;j<te;j++){const _e=J[j],Ne=i.get(_e);let D=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(D,Ne.__webglTexture),Ce(D,_e),Oe(z.__webglFramebuffer,P,_e,t.COLOR_ATTACHMENT0+j,D,0),M(_e)&&v(D)}n.unbindTexture()}else{let j=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(j,ae.__webglTexture),Ce(j,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)Oe(z.__webglFramebuffer[te],P,E,t.COLOR_ATTACHMENT0,j,te);else Oe(z.__webglFramebuffer,P,E,t.COLOR_ATTACHMENT0,j,0);M(E)?v(j):E.mipmaps.length>0&&t.texParameteri(j,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}P.depthBuffer&&je(P)}function F(P){const E=P.textures;for(let z=0,ae=E.length;z<ae;z++){const J=E[z];if(M(J)&&J.mipmapsAutoUpdate===!0){const pe=T(P),ye=i.get(J).__webglTexture;n.bindTexture(pe,ye),v(pe),n.unbindTexture()}}}const tt=[];function it(P){if(P.samples>0){if(fe(P)===!1){const E=P.textures,z=P.width,ae=P.height;let J=t.COLOR_BUFFER_BIT;const pe=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=i.get(P),j=E.length>1;if(j)for(let _e=0;_e<E.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let _e=0;_e<E.length;_e++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=t.STENCIL_BUFFER_BIT)),j){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);const Ne=i.get(E[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ne,0)}t.blitFramebuffer(0,0,z,ae,0,0,z,ae,J,t.NEAREST),l===!0&&(tt.length=0,tt.push(t.COLOR_ATTACHMENT0+_e),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&tt.push(pe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),j)for(let _e=0;_e<E.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);const Ne=i.get(E[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,Ne,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const E=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function nt(P){return Math.min(r.maxSamples,P.samples)}function fe(P){const E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ge(P){const E=a.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function ue(P,E){const z=P.colorSpace,ae=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Ba&&z!==wn&&(st.getTransfer(z)===ft?(ae!==Rn||J!==cn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",z)),E}function xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=q,this.getTextureUnits=ie,this.setTextureUnits=ne,this.setTexture2D=le,this.setTexture2DArray=ce,this.setTexture3D=me,this.setTextureCube=se,this.rebindTextures=mt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=fe,this.dispose=U}function iw(t,e){function n(i,r=wn){let s;const a=st.getTransfer(r);if(i===cn)return t.UNSIGNED_BYTE;if(i===Ec)return t.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Bf)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===kf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uf)return t.BYTE;if(i===Ff)return t.SHORT;if(i===fs)return t.UNSIGNED_SHORT;if(i===Mc)return t.INT;if(i===In)return t.UNSIGNED_INT;if(i===xn)return t.FLOAT;if(i===Dn)return t.HALF_FLOAT;if(i===zf)return t.ALPHA;if(i===Gf)return t.RGB;if(i===Rn)return t.RGBA;if(i===Jn)return t.DEPTH_COMPONENT;if(i===Yn)return t.DEPTH_STENCIL;if(i===Hf)return t.RED;if(i===Tc)return t.RED_INTEGER;if(i===ki)return t.RG;if(i===Ac)return t.RG_INTEGER;if(i===wc)return t.RGBA_INTEGER;if(i===va||i===Sa||i===Ma||i===Ea)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xl||i===yl||i===vl||i===Sl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===El||i===bl||i===Tl||i===Al||i===Ua||i===wl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ml||i===El)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===bl)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tl)return s.COMPRESSED_R11_EAC;if(i===Al)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ua)return s.COMPRESSED_RG11_EAC;if(i===wl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rl||i===Pl||i===Ll||i===Cl||i===Il||i===Dl||i===Nl||i===Ol||i===Ul||i===Fl||i===Bl||i===kl||i===zl||i===Gl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Rl)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pl)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Il)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dl)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nl)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ol)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ul)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fl)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kl)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gl)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hl||i===Vl||i===Wl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Hl)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xl||i===Yl||i===Fa||i===ql)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Yl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ql)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const rw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sw=`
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

}`;class aw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new tp(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new mi({vertexShader:rw,fragmentShader:sw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new un(new Ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ow extends xi{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new aw,g={},y=n.getContextAttributes();let M=null,v=null;const T=[],S=[],_=new Le;let b=null,w=null;const R=new _n;R.viewport=new Tt;const L=new _n;L.viewport=new Tt;const I=[R,L],C=new pM;let N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let le=T[Z];return le===void 0&&(le=new Lo,T[Z]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Z){let le=T[Z];return le===void 0&&(le=new Lo,T[Z]=le),le.getGripSpace()},this.getHand=function(Z){let le=T[Z];return le===void 0&&(le=new Lo,T[Z]=le),le.getHandSpace()};function V(Z){const le=S.indexOf(Z.inputSource);if(le===-1)return;const ce=T[le];ce!==void 0&&(ce.update(Z.inputSource,Z.frame,c||a),ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",X);for(let Z=0;Z<T.length;Z++){const le=S[Z];le!==null&&(S[Z]=null,T[Z].disconnect(le))}N=null,U=null,m.reset();for(const Z in g)delete g[Z];if(e.setRenderTarget(M),d=null,h=null,f=null,r=null,v=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),w!==null){const Z=w.camera;Z.fov=w.fov,Z.zoom=w.zoom,Z.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",k),r.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,me=null,se=null;y.depth&&(se=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ce=y.stencil?Yn:Jn,me=y.stencil?br:In);const de={colorFormat:n.RGBA8,depthFormat:se,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(de),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new Ln(h.textureWidth,h.textureHeight,{format:Rn,type:cn,depthTexture:new Tr(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,ce),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ln(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Z){for(let le=0;le<Z.removed.length;le++){const ce=Z.removed[le],me=S.indexOf(ce);me>=0&&(S[me]=null,T[me].disconnect(ce))}for(let le=0;le<Z.added.length;le++){const ce=Z.added[le];let me=S.indexOf(ce);if(me===-1){for(let de=0;de<T.length;de++)if(de>=S.length){S.push(ce),me=de;break}else if(S[de]===null){S[de]=ce,me=de;break}if(me===-1)break}const se=T[me];se&&se.connect(ce)}}function H(Z,le){le===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(le.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let le=Z.near,ce=Z.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),C.near=L.near=R.near=le,C.far=L.far=R.far=ce,(N!==C.near||U!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,U=C.far),C.layers.mask=Z.layers.mask|6,R.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;const me=Z.parent,se=C.cameras;H(C,me);for(let de=0;de<se.length;de++)H(se[de],me);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),w===null&&Z.isPerspectiveCamera&&(w={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,C,me)};function q(Z,le,ce){ce===null?Z.matrix.copy(le.matrixWorld):(Z.matrix.copy(ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(le.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Zl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Z){return g[Z]};let ie=null;function ne(Z,le){if(u=le.getViewerPose(c||a),p=le,u!==null){const ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let me=!1;ce.length!==C.cameras.length&&(C.cameras.length=0,me=!0);for(let De=0;De<ce.length;De++){const Ce=ce[De];let Te=null;if(d!==null)Te=d.getViewport(Ce);else{const ze=f.getViewSubImage(h,Ce);Te=ze.viewport,De===0&&(e.setRenderTargetTextures(v,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(v))}let Ae=I[De];Ae===void 0&&(Ae=new _n,Ae.layers.enable(De),Ae.viewport=new Tt,I[De]=Ae),Ae.matrix.fromArray(Ce.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Ce.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Te.x,Te.y,Te.width,Te.height),De===0&&(C.matrix.copy(Ae.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),me===!0&&C.cameras.push(Ae)}const se=r.enabledFeatures;if(se&&se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const De=f.getDepthInformation(ce[0]);De&&De.isValid&&De.texture&&m.init(De,r.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let De=0;De<ce.length;De++){const Ce=ce[De].camera;if(Ce){let Te=g[Ce];Te||(Te=new tp,g[Ce]=Te);const Ae=f.getCameraImage(Ce);Te.sourceTexture=Ae}}}}for(let ce=0;ce<T.length;ce++){const me=S[ce],se=T[ce];me!==null&&se!==void 0&&se.update(me,le,c||a)}ie&&ie(Z,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),p=null}const Pe=new fp;Pe.setAnimationLoop(ne),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}}const lw=new Mt,bp=new Xe;bp.set(-1,0,0,0,1,0,0,0,1);function cw(t,e){function n(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,hp(t)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,y,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,n(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===jt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,n(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===jt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,n(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,n(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(lw.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,n(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function uw(t,e,n,i){let r={},s={};function a(y,M){const v=M.program;i.uniformBlockBinding(y,v,r[y.id])}function o(y,M){let v=r[y.id];v===void 0&&(p(y),v=l(y),r[y.id]=v,y.addEventListener("dispose",m));const T=M.program;i.updateUBOMapping(y,T);const S=e.render.frame;s[y.id]!==S&&(c(y),s[y.id]=S)}function l(y){const M=t.createBuffer(),v=y.__size,T=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,v,T),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function c(y){const M=r[y.id],v=y.uniforms,T=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let S=0,_=v.length;S<_;S++){const b=v[S];if(Array.isArray(b))for(let w=0,R=b.length;w<R;w++)u(b[w],S,w,T);else u(b,S,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(y,M,v,T){if(h(y,M,v,T)===!0){const S=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let w=0;w<_.length;w++){const R=_[w],L=x(R,!0);f(R,y.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,S,y.__data)}}function f(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function h(y,M,v,T){const S=y.value,_=M+"_"+v;if(Array.isArray(S)){T[_]===void 0&&(T[_]=[]);const b=T[_];let w=!1;for(let R=0;R<S.length;R++)d(S[R],b,R)===!0&&(w=!0);return w}return d(S,T,_)}function d(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{const T=M[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){const M=y.uniforms;let v=0;const T=16;for(let _=0,b=M.length;_<b;_++){const w=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,L=w.length;R<L;R++){const I=w[R],C=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(M[_])||Array.isArray(I.value);let U=v;for(let k=0,X=C.length;k<X;k++){const H=C[k],q=x(H,N),ie=v%T,ne=ie%q.boundary,Pe=ie+ne;v+=ne,Pe!==0&&T-Pe<q.storage&&(v+=T-Pe),k===0&&(U=v),v+=q.storage}const V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((v-U)/Float32Array.BYTES_PER_ELEMENT),I.__offset=U}}const S=v%T;return S>0&&(v+=T-S),y.__size=v,y.__cache={},this}function x(y,M){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){const M=y.target;M.removeEventListener("dispose",m),t.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(const y in r)t.deleteBuffer(r[y]);r={},s={}}return{bind:a,update:o,dispose:g}}const hw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Tn=null;function dw(){return Tn===null&&(Tn=new MS(hw,16,16,ki,Dn),Tn.name="DFG_LUT",Tn.minFilter=Qt,Tn.magFilter=Qt,Tn.wrapS=qn,Tn.wrapT=qn,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}class fw{constructor(e={}){const{canvas:n=qv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=cn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const x=d,m=new Set([wc,Ac,Tc]),g=new Set([cn,In,fs,br,Ec,bc]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,S=null;const _=[],b=[];let w=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,I=null,C=null,N=null,U=null;this._outputColorSpace=Jt;let V=0,k=0,X=null,H=-1,q=null;const ie=new Tt,ne=new Tt;let Pe=null;const Z=new lt(0);let le=0,ce=n.width,me=n.height,se=1,de=null,Be=null;const De=new Tt(0,0,ce,me),Ce=new Tt(0,0,ce,me);let Te=!1;const Ae=new Ga,ze=new Cc;let He=!1,Ye=!1;const Oe=new Mt,at=new G,Ke=new Tt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function At(){return X===null?se:1}let F=i;function tt(A,B){return n.getContext(A,B)}let it,nt,fe,ge,ue,xe,P,E,z,ae,J,pe,ye,j,te,_e,Ne,D,Q,oe,he,Se,be;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${vc}`),n.addEventListener("webglcontextlost",re,!1),n.addEventListener("webglcontextrestored",K,!1),n.addEventListener("webglcontextcreationerror",ee,!1),F===null){const B="webgl2";if(F=tt(B,A),F===null)throw tt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(A){throw n.removeEventListener("webglcontextlost",re,!1),n.removeEventListener("webglcontextrestored",K,!1),n.removeEventListener("webglcontextcreationerror",ee,!1),ut("WebGLRenderer: "+A.message),A}function Ve(){it=new gT(F),it.init(),he=new iw(F,it),nt=new sT(F,it,e,he),fe=new tw(F,it),nt.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),C=F.createFramebuffer(),N=F.createFramebuffer(),U=F.createFramebuffer(),ge=new yT(F),ue=new GA,xe=new nw(F,it,fe,ue,nt,he,ge),P=new mT(R),E=new _M(F),Se=new iT(F,E),z=new _T(F,E,ge,Se),ae=new ST(F,z,E,Se,ge),D=new vT(F,nt,xe),te=new aT(ue),J=new zA(R,P,it,nt,Se,te),pe=new cw(R,ue),ye=new VA,j=new $A(it),Ne=new nT(R,P,fe,ae,p,l),_e=new ew(R,ae,nt),be=new uw(F,ge,nt,fe),Q=new rT(F,it,ge),oe=new xT(F,it,ge),ge.programs=J.programs,R.capabilities=nt,R.extensions=it,R.properties=ue,R.renderLists=ye,R.shadowMap=_e,R.state=fe,R.info=ge}x!==cn&&(w=new ET(x,n.width,n.height,o,r,s));const O=new ow(R,F);this.xr=O,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=it.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=it.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(A){A===void 0||A===se||(se=A,this.setSize(ce,me,!1))},this.getSize=function(A){return A.set(ce,me)},this.setSize=function(A,B,$=!0){if(O.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=A,me=B,n.width=Math.floor(A*se),n.height=Math.floor(B*se),$===!0&&(n.style.width=A+"px",n.style.height=B+"px"),w!==null&&w.setSize(n.width,n.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(ce*se,me*se).floor()},this.setDrawingBufferSize=function(A,B,$){ce=A,me=B,se=$,n.width=Math.floor(A*$),n.height=Math.floor(B*$),w!==null&&w.setSize(n.width,n.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(x===cn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ie)},this.getViewport=function(A){return A.copy(De)},this.setViewport=function(A,B,$,W){A.isVector4?De.set(A.x,A.y,A.z,A.w):De.set(A,B,$,W),fe.viewport(ie.copy(De).multiplyScalar(At()).round())},this.getScissor=function(A){return A.copy(Ce)},this.setScissor=function(A,B,$,W){A.isVector4?Ce.set(A.x,A.y,A.z,A.w):Ce.set(A,B,$,W),fe.scissor(ne.copy(Ce).multiplyScalar(At()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(A){fe.setScissorTest(Te=A)},this.setOpaqueSort=function(A){de=A},this.setTransparentSort=function(A){Be=A},this.getClearColor=function(A){return A.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,$=!0){let W=0;if(A){let Y=!1;if(X!==null){const Me=X.texture.format;Y=m.has(Me)}if(Y){const Me=X.texture.type,Ue=g.has(Me),Ee=Ne.getClearColor(),Re=Ne.getClearAlpha(),Ge=Ee.r,We=Ee.g,rt=Ee.b;Ue?(y[0]=Ge,y[1]=We,y[2]=rt,y[3]=Re,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=Ge,M[1]=We,M[2]=rt,M[3]=Re,F.clearBufferiv(F.COLOR,0,M))}else W|=F.COLOR_BUFFER_BIT}B&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){n.removeEventListener("webglcontextlost",re,!1),n.removeEventListener("webglcontextrestored",K,!1),n.removeEventListener("webglcontextcreationerror",ee,!1),w!==null&&w.dispose(),Ne.dispose(),ye.dispose(),j.dispose(),xe.dispose(),ue.dispose(),P.dispose(),ae.dispose(),z.dispose(),Se.dispose(),be.dispose(),J.dispose(),O.dispose(),O.removeEventListener("sessionstart",Fn),O.removeEventListener("sessionend",Bn),sn.stop()};function re(A){A.preventDefault(),Ju("WebGLRenderer: Context Lost."),L=!0}function K(){Ju("WebGLRenderer: Context Restored."),L=!1;const A=ge.autoReset,B=_e.enabled,$=_e.autoUpdate,W=_e.needsUpdate,Y=_e.type;Ve(),ge.autoReset=A,_e.enabled=B,_e.autoUpdate=$,_e.needsUpdate=W,_e.type=Y}function ee(A){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ve(A){const B=A.target;B.removeEventListener("dispose",ve),qe(B)}function qe(A){$e(A),ue.remove(A)}function $e(A){const B=ue.get(A).programs;B!==void 0&&(B.forEach(function($){J.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&J.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,$,W,Y,Me){B===null&&(B=je);const Ue=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ee=Dp(A,B,$,W,Y);fe.setMaterial(W,Ue);let Re=$.index,Ge=1;if(W.wireframe===!0){if(Re=z.getWireframeAttribute($),Re===void 0)return;Ge=2}const We=$.drawRange,rt=$.attributes.position;let ke=We.start*Ge,et=(We.start+We.count)*Ge;Me!==null&&(ke=Math.max(ke,Me.start*Ge),et=Math.min(et,(Me.start+Me.count)*Ge)),Re!==null?(ke=Math.max(ke,0),et=Math.min(et,Re.count)):rt!=null&&(ke=Math.max(ke,0),et=Math.min(et,rt.count));const Et=et-ke;if(Et<0||Et===1/0)return;Se.setup(Y,W,Ee,$,Re);let gt,pt=Q;if(Re!==null&&(gt=E.get(Re),pt=oe,pt.setIndex(gt)),Y.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*At()),pt.setMode(F.LINES)):pt.setMode(F.TRIANGLES);else if(Y.isLine){let Gt=W.linewidth;Gt===void 0&&(Gt=1),fe.setLineWidth(Gt*At()),Y.isLineSegments?pt.setMode(F.LINES):Y.isLineLoop?pt.setMode(F.LINE_LOOP):pt.setMode(F.LINE_STRIP)}else Y.isPoints?pt.setMode(F.POINTS):Y.isSprite&&pt.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(it.get("WEBGL_multi_draw"))pt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Gt=Y._multiDrawStarts,Fe=Y._multiDrawCounts,Xt=Y._multiDrawCount,ct=Re?E.get(Re).bytesPerElement:1,Si=ue.get(W).currentProgram.getUniforms();for(let Ht=0;Ht<Xt;Ht++)Si.setValue(F,"_gl_DrawID",Ht),pt.render(Gt[Ht]/ct,Fe[Ht])}else if(Y.isInstancedMesh)pt.renderInstances(ke,Et,Y.count);else if($.isInstancedBufferGeometry){const Gt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Fe=Math.min($.instanceCount,Gt);pt.renderInstances(ke,Et,Fe)}else pt.render(ke,Et)};function Lt(A,B,$,W){I!==null&&A.isNodeMaterial&&I.setObject(W,A),He===!0&&te.setState(A,$,!1),A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=jt,A.needsUpdate=!0,Dr(A,B,W),A.side=Ui,A.needsUpdate=!0,Dr(A,B,W),A.side=ln):Dr(A,B,W)}this.compile=function(A,B,$=null){$===null&&($=A),I!==null&&I.renderStart(A,B,$),S=j.get($),S.init(B),b.push(S),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),A!==$&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Ye=this.localClippingEnabled,He=te.init(this.clippingPlanes,Ye),He===!0&&te.setGlobalState(this.clippingPlanes,B),I!==null&&_e.render(S.state.shadowsArray,$,B);const W=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Me=Y.material;if(Me)if(Array.isArray(Me))for(let Ue=0;Ue<Me.length;Ue++){const Ee=Me[Ue];Lt(Ee,$,B,Y),W.add(Ee)}else Lt(Me,$,B,Y),W.add(Me)}),S=b.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(A,B,$=null){const W=this.compile(A,B,$);return new Promise(Y=>{function Me(){if(W.forEach(function(Ue){const Re=ue.get(Ue).currentProgram;(Re===void 0||Re.isReady())&&W.delete(Ue)}),W.size===0){Y(A);return}setTimeout(Me,10)}it.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let zt=null;function yi(A){zt&&zt(A)}function Fn(){sn.stop()}function Bn(){sn.start()}const sn=new fp;sn.setAnimationLoop(yi),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(A){zt=A,O.setAnimationLoop(A),A===null?sn.stop():sn.start()},O.addEventListener("sessionstart",Fn),O.addEventListener("sessionend",Bn),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(A,B);const $=O.enabled===!0&&O.isPresenting===!0,W=w!==null&&(X===null||$)&&w.begin(R,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(O.cameraAutoUpdate===!0&&O.updateCamera(B),B=O.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,B,X),S=j.get(A,b.length),S.init(B),S.state.textureUnits=xe.getTextureUnits(),b.push(S),Oe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ze.setFromArrayCamera(B):Ae.setFromProjectionMatrix(Oe,vn,B.reversedDepth),Ye=this.localClippingEnabled,He=te.init(this.clippingPlanes,Ye),T=ye.get(A,_.length),T.init(),_.push(T),this.info.render.frame++,O.enabled===!0&&O.isPresenting===!0){const Ue=R.xr.getDepthSensingMesh();Ue!==null&&ei(Ue,B,-1/0,R.sortObjects)}ei(A,B,0,R.sortObjects),T.finish(),I!==null&&I.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(de,Be),mt=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,mt&&Ne.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),He===!0&&te.beginShadows();const Y=S.state.shadowsArray;if(_e.render(Y,A,B),He===!0&&te.endShadows(),(W&&w.hasRenderPass())===!1){const Ue=T.opaque,Ee=T.transmissive;if(S.setupLights(),B.isArrayCamera){const Re=B.cameras;if(Ee.length>0)for(let Ge=0,We=Re.length;Ge<We;Ge++){const rt=Re[Ge];zc(Ue,Ee,A,rt)}mt&&Ne.render(A);for(let Ge=0,We=Re.length;Ge<We;Ge++){const rt=Re[Ge];vi(T,A,rt,rt.viewport)}}else Ee.length>0&&zc(Ue,Ee,A,B),mt&&Ne.render(A),vi(T,A,B)}X!==null&&k===0&&(xe.updateMultisampleRenderTarget(X),xe.updateRenderTargetMipmap(X)),W&&w.end(R),A.isScene===!0&&A.onAfterRender(R,A,B),Se.resetDefaultState(),H=-1,q=null,b.pop(),b.length>0?(S=b[b.length-1],xe.setTextureUnits(S.state.textureUnits),He===!0&&te.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,I!==null&&I.renderEnd()};function ei(A,B,$,W){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){const Ue=B.isArrayCamera?ze:Ae;if(!A.frustumCulled||A.intersectsFrustum(Ue)){W&&Ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Oe);const Ee=ae.update(A),Re=A.material;Re.visible&&T.push(A,Ee,Re,$,Ke.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const Ue=B.isArrayCamera?ze:Ae;if(!A.frustumCulled||A.intersectsFrustum(Ue)){const Ee=ae.update(A),Re=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ke.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ke.copy(Ee.boundingSphere.center)),Ke.applyMatrix4(A.matrixWorld).applyMatrix4(Oe)),Array.isArray(Re)){const Ge=Ee.groups;for(let We=0,rt=Ge.length;We<rt;We++){const ke=Ge[We],et=Re[ke.materialIndex];et&&et.visible&&T.push(A,Ee,et,$,Ke.z,ke,B)}}else Re.visible&&T.push(A,Ee,Re,$,Ke.z,null,B)}}}const Me=A.children;for(let Ue=0,Ee=Me.length;Ue<Ee;Ue++)ei(Me[Ue],B,$,W)}function vi(A,B,$,W){const{opaque:Y,transmissive:Me,transparent:Ue}=A;S.setupLightsView($),He===!0&&te.setGlobalState(R.clippingPlanes,$),W&&fe.viewport(ie.copy(W)),Y.length>0&&As(Y,B,$),Me.length>0&&As(Me,B,$),Ue.length>0&&As(Ue,B,$),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function zc(A,B,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){const ke=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Ln(1,1,{generateMipmaps:!0,type:ke?Dn:cn,minFilter:Bi,samples:Math.max(4,nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const Me=S.state.transmissionRenderTarget[W.id],Ue=W.viewport||ie;Me.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);const Ee=R.getRenderTarget(),Re=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor(Z),le=R.getClearAlpha(),le<1&&R.setClearColor(16777215,.5),R.clear(),mt&&Ne.render($);const We=R.toneMapping;R.toneMapping=$n;const rt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),He===!0&&te.setGlobalState(R.clippingPlanes,W),As(A,$,W),xe.updateMultisampleRenderTarget(Me),xe.updateRenderTargetMipmap(Me),it.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let et=0,Et=B.length;et<Et;et++){const gt=B[et],{object:pt,geometry:Gt,material:Fe,group:Xt}=gt;if(Fe.side===ln&&pt.layers.test(W.layers)){const ct=Fe.side;Fe.side=jt,Fe.needsUpdate=!0,Gc(pt,$,W,Gt,Fe,Xt),Fe.side=ct,Fe.needsUpdate=!0,ke=!0}}ke===!0&&(xe.updateMultisampleRenderTarget(Me),xe.updateRenderTargetMipmap(Me))}R.setRenderTarget(Ee,Re,Ge),R.setClearColor(Z,le),rt!==void 0&&(W.viewport=rt),R.toneMapping=We}function As(A,B,$){const W=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Me=A.length;Y<Me;Y++){const Ue=A[Y],{object:Ee,geometry:Re,group:Ge}=Ue;let We=Ue.material;We.allowOverride===!0&&W!==null&&(We=W),Ee.layers.test($.layers)&&Gc(Ee,B,$,Re,We,Ge)}}function Gc(A,B,$,W,Y,Me){I!==null&&Y.isNodeMaterial&&I.setObject(A,Y),A.onBeforeRender(R,B,$,W,Y,Me),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(R,B,$,W,A,Me),Y.transparent===!0&&Y.side===ln&&Y.forceSinglePass===!1?(Y.side=jt,Y.needsUpdate=!0,R.renderBufferDirect($,B,W,Y,A,Me),Y.side=Ui,Y.needsUpdate=!0,R.renderBufferDirect($,B,W,Y,A,Me),Y.side=ln):R.renderBufferDirect($,B,W,Y,A,Me),A.onAfterRender(R,B,$,W,Y,Me)}function Hc(A){let B=0;for(const $ of A)$.texture!==null&&B++;return B}function Dr(A,B,$){B.isScene!==!0&&(B=je);const W=ue.get(A),Y=S.state.lights,Me=S.state.shadowsArray,Ue=Y.state.version,Ee=J.getParameters(A,Y.state,Me,B,$,S.state.lightProbeGridArray),Re=J.getProgramCacheKey(Ee);let Ge=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;const We=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=P.get(A.envMap||W.environment,We),W.envMapRotation=W.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",ve),Ge=new Map,W.programs=Ge,W.programVariants=new Map);let rt=Ge.get(Re);if(rt!==void 0){if(W.currentProgram===rt&&W.lightsStateVersion===Ue)return Wc(A,Ee),rt}else Ee.uniforms=J.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,$,Ee),A.onBeforeCompile(Ee,R),rt=J.acquireProgram(Ee,Re),Ge.set(Re,rt),W.uniforms=Ee.uniforms;const ke=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=te.uniform),Wc(A,Ee),W.needsLights=Op(A),W.lightsStateVersion=Ue,W.needsLights&&(ke.ambientLightColor.value=Y.state.ambient,ke.sunLights.value=Y.state.sun,ke.sunLightShadows.value=Y.state.sunShadow,ke.directionalLights.value=Y.state.directional,ke.directionalLightShadows.value=Y.state.directionalShadow,ke.spotLights.value=Y.state.spot,ke.spotLightShadows.value=Y.state.spotShadow,ke.rectAreaLights.value=Y.state.rectArea,ke.ltc_1.value=Y.state.rectAreaLTC1,ke.ltc_2.value=Y.state.rectAreaLTC2,ke.pointLights.value=Y.state.point,ke.pointLightShadows.value=Y.state.pointShadow,ke.hemisphereLights.value=Y.state.hemi,ke.sunShadowMatrix.value=Y.state.sunShadowMatrix,ke.sunShadowCascade.value=Y.state.sunShadowCascade,ke.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ke.spotLightMatrix.value=Y.state.spotLightMatrix,ke.spotLightMap.value=Y.state.spotLightMap,ke.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=Hc(S.state.lightProbeGridArray),W.currentProgram=rt,W.uniformsList=null,rt}function Ip(A,B,$,W,Y){const Me=ue.get(A),Ue=Me.currentProgram.id+","+W+","+Y;let Ee=Me.programVariants.get(Ue);return Ee===void 0?(Ee=Dr(A,B,$),Me.programVariants.set(Ue,Ee)):(Me.currentProgram=Ee,Me.uniformsList=null,Me.outputColorSpace=W,Me.toneMapping=Y),Ee}function Vc(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Ta.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Wc(A,B){const $=ue.get(A);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Dp(A,B,$,W,Y){B.isScene!==!0&&(B=je),xe.resetTextureUnits();const Me=B.fog,Ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,Ee=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:st.workingColorSpace,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ge=P.get(W.envMap||Ue,Re),We=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,rt=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ke=!!$.morphAttributes.position,et=!!$.morphAttributes.normal,Et=!!$.morphAttributes.color;let gt=$n;W.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(gt=R.toneMapping);const pt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Gt=pt!==void 0?pt.length:0,Fe=ue.get(W),Xt=S.state.lights;if(He===!0&&(Ye===!0||A!==q)){const vt=A===q&&W.id===H;te.setState(W,A,vt)}let ct=!1,Si=!1;W.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Xt.state.version||Y.isBatchedMesh&&Fe.batching===!1||!Y.isBatchedMesh&&Fe.batching===!0||Y.isBatchedMesh&&Fe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Fe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Fe.instancing===!1||!Y.isInstancedMesh&&Fe.instancing===!0||Y.isSkinnedMesh&&Fe.skinning===!1||!Y.isSkinnedMesh&&Fe.skinning===!0||Y.isInstancedMesh&&Fe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Fe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Fe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Fe.instancingMorph===!1&&Y.morphTexture!==null||Fe.envMap!==Ge||W.fog===!0&&Fe.fog!==Me||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==te.numPlanes||Fe.numIntersection!==te.numIntersection)||Fe.vertexAlphas!==We||Fe.vertexTangents!==rt||Fe.morphTargets!==ke||Fe.morphNormals!==et||Fe.morphColors!==Et||Fe.morphTargetsCount!==Gt||Fe.numLightProbeGrids!==Hc(S.state.lightProbeGridArray)?ct=!0:(Fe.outputColorSpace!==Ee||Fe.toneMapping!==gt)&&(Si=!0):(ct=!0,Fe.__version=W.version);let Ht=Fe.currentProgram;(ct===!0||Si===!0)&&(Ht=Si===!0?Ip(W,B,Y,Ee,gt):Dr(W,B,Y),I&&W.isNodeMaterial&&I.onUpdateProgram(W,Ht,Fe));let ws=!1,ti=!1,Mi=!1;const ot=Ht.getUniforms(),Ot=Fe.uniforms;if(fe.useProgram(Ht.program)&&(ws=!0,ti=!0,Mi=!0),W.id!==H&&(H=W.id,ti=!0),ws||q!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ot.setValue(F,"projectionMatrix",A.projectionMatrix),ot.setValue(F,"viewMatrix",A.matrixWorldInverse);const Ct=ot.map.cameraPosition;Ct!==void 0&&Ct.setValue(F,at.setFromMatrixPosition(A.matrixWorld)),nt.logarithmicDepthBuffer&&ot.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ot.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,ti=!0,Mi=!0)}if(Fe.needsLights&&(Xt.state.sunShadowMap.length>0&&ot.setValue(F,"sunShadowMap",Xt.state.sunShadowMap,xe),Xt.state.directionalShadowMap.length>0&&ot.setValue(F,"directionalShadowMap",Xt.state.directionalShadowMap,xe),Xt.state.spotShadowMap.length>0&&ot.setValue(F,"spotShadowMap",Xt.state.spotShadowMap,xe),Xt.state.pointShadowMap.length>0&&ot.setValue(F,"pointShadowMap",Xt.state.pointShadowMap,xe)),Y.isSkinnedMesh){ot.setOptional(F,Y,"bindMatrix"),ot.setOptional(F,Y,"bindMatrixInverse");const vt=Y.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),ot.setValue(F,"boneTexture",vt.boneTexture,xe))}Y.isBatchedMesh&&(ot.setOptional(F,Y,"batchingTexture"),ot.setValue(F,"batchingTexture",Y._matricesTexture,xe),ot.setOptional(F,Y,"batchingIdTexture"),ot.setValue(F,"batchingIdTexture",Y._indirectTexture,xe),ot.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ot.setValue(F,"batchingColorTexture",Y._colorsTexture,xe));const hn=$.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&D.update(Y,$,Ht),(ti||Fe.receiveShadow!==Y.receiveShadow)&&(Fe.receiveShadow=Y.receiveShadow,ot.setValue(F,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Ot.envMapIntensity.value=B.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=dw()),ti){if(ot.setValue(F,"toneMappingExposure",R.toneMappingExposure),Fe.needsLights&&Np(Ot,Mi),Me&&W.fog===!0&&pe.refreshFogUniforms(Ot,Me),pe.refreshMaterialUniforms(Ot,W,se,me,S.state.transmissionRenderTarget[A.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const vt=v;let Ct=0;for(const Sn of S.state.lightProbeGridArray)Sn.texture!==null&&(vt.textures[Ct]=Sn.texture,vt.min[Ct]=Sn.boundingBox.min,vt.max[Ct]=Sn.boundingBox.max,vt.resolution[Ct]=Sn.resolution,vt.intensity[Ct]=Sn.intensity,Ct++);for(const Sn in vt)vt[Sn].length=Ct;Ot.probesSH.value=vt.textures,Ot.probesMin.value=vt.min,Ot.probesMax.value=vt.max,Ot.probesResolution.value=vt.resolution,Ot.probesIntensity.value=vt.intensity}Ta.upload(F,Vc(Fe),Ot,xe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ta.upload(F,Vc(Fe),Ot,xe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ot.setValue(F,"center",Y.center),ot.setValue(F,"modelViewMatrix",Y.modelViewMatrix),ot.setValue(F,"normalMatrix",Y.normalMatrix),ot.setValue(F,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){const vt=W.uniformsGroups;for(let Ct=0,Sn=vt.length;Ct<Sn;Ct++){const Yc=vt[Ct];be.update(Yc,Ht),be.bind(Yc,Ht)}}return Ht}function Np(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Op(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,B,$){const W=ue.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ue.get(A.texture).__webglTexture=B,ue.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const $=ue.get(A);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,$=0){X=A,V=B,k=$;let W=null,Y=!1,Me=!1;if(A){const Ee=ue.get(A);if(Ee.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(F.FRAMEBUFFER,Ee.__webglFramebuffer),ie.copy(A.viewport),ne.copy(A.scissor),Pe=A.scissorTest,fe.viewport(ie),fe.scissor(ne),fe.setScissorTest(Pe),H=-1;return}else if(Ee.__webglFramebuffer===void 0)xe.setupRenderTarget(A);else if(Ee.__hasExternalTextures)xe.rebindTextures(A,ue.get(A.texture).__webglTexture,ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const We=A.depthTexture;if(Ee.__boundDepthTexture!==We){if(We!==null&&ue.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(A)}}const Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Me=!0);const Ge=ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[B])?W=Ge[B][$]:W=Ge[B],Y=!0):A.samples>0&&xe.useMultisampledRTT(A)===!1?W=ue.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?W=Ge[$]:W=Ge,ie.copy(A.viewport),ne.copy(A.scissor),Pe=A.scissorTest}else ie.copy(De).multiplyScalar(se).round(),ne.copy(Ce).multiplyScalar(se).round(),Pe=Te;if($!==0&&(W=C),fe.bindFramebuffer(F.FRAMEBUFFER,W)&&fe.drawBuffers(A,W),fe.viewport(ie),fe.scissor(ne),fe.setScissorTest(Pe),Y){const Ee=ue.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,$)}else if(Me){const Ee=B;for(let Re=0;Re<A.textures.length;Re++){const Ge=ue.get(A.textures[Re]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Re,Ge.__webglTexture,$,Ee)}}else if(A!==null&&$!==0){const Ee=ue.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,$)}H=-1};function Xc(A){const B=ue.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=nt.textureFormatReadable(A.format),B.__typeReadable=nt.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,$,W,Y,Me,Ue,Ee=0){if(!(A&&A.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Re=Re[Ue]),Array.isArray(Re)&&(Re=Re[0]),Re){const Ge=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Re);try{const We=A.textures[Ee],rt=We.format,ke=We.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee);const et=Xc(We);if(et.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-W&&$>=0&&$<=A.height-Y&&F.readPixels(B,$,W,Y,he.convert(rt),he.convert(ke),Me)}finally{fe.bindFramebuffer(F.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,B,$,W,Y,Me,Ue,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Re=Re[Ue]),Array.isArray(Re)&&(Re=Re[0]),Re)if(B>=0&&B<=A.width-W&&$>=0&&$<=A.height-Y){const Ge=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Re);const We=A.textures[Ee],rt=We.format,ke=We.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee);const et=Xc(We);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.bufferData(F.PIXEL_PACK_BUFFER,Me.byteLength,F.STREAM_READ),F.readPixels(B,$,W,Y,he.convert(rt),he.convert(ke),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(F.READ_FRAMEBUFFER,Ge);const gt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Zv(F,gt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Et),F.deleteSync(gt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,$=0){const W=Math.pow(2,-$),Y=Math.floor(A.image.width*W),Me=Math.floor(A.image.height*W),Ue=B!==null?B.x:0,Ee=B!==null?B.y:0;xe.setTexture2D(A,0),fe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Ue,Ee,Y,Me),fe.unbindTexture()},this.copyTextureToTexture=function(A,B,$=null,W=null,Y=0,Me=0){let Ue,Ee,Re,Ge,We,rt,ke,et,Et;const gt=A.isCompressedTexture?A.mipmaps[Me]:A.image;if($!==null)Ue=$.max.x-$.min.x,Ee=$.max.y-$.min.y,Re=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,We=$.min.y,rt=$.isBox3?$.min.z:0;else{const ot=Math.pow(2,-Y);Ue=Math.floor(A.width*ot),Ee=Math.floor(A.height*ot),A.isDataArrayTexture?Re=gt.depth:A.isData3DTexture?Re=Math.floor(gt.depth*ot):Re=1,Ge=0,We=0,rt=0}W!==null?(ke=W.x,et=W.y,Et=W.z):(ke=0,et=0,Et=0);const pt=he.convert(B.format),Gt=he.convert(B.type);let Fe;B.isData3DTexture?(xe.setTexture3D(B,0),Fe=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(xe.setTexture2DArray(B,0),Fe=F.TEXTURE_2D_ARRAY):(xe.setTexture2D(B,0),Fe=F.TEXTURE_2D),fe.activeTexture(F.TEXTURE0),fe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),fe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),fe.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);const Xt=fe.getParameter(F.UNPACK_ROW_LENGTH),ct=fe.getParameter(F.UNPACK_IMAGE_HEIGHT),Si=fe.getParameter(F.UNPACK_SKIP_PIXELS),Ht=fe.getParameter(F.UNPACK_SKIP_ROWS),ws=fe.getParameter(F.UNPACK_SKIP_IMAGES);fe.pixelStorei(F.UNPACK_ROW_LENGTH,gt.width),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,gt.height),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),fe.pixelStorei(F.UNPACK_SKIP_ROWS,We),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,rt);const ti=A.isDataArrayTexture||A.isData3DTexture,Mi=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const ot=ue.get(A),Ot=ue.get(B),hn=ue.get(ot.__renderTarget),vt=ue.get(Ot.__renderTarget);fe.bindFramebuffer(F.READ_FRAMEBUFFER,hn.__webglFramebuffer),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Ct=0;Ct<Re;Ct++)ti&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.get(A).__webglTexture,Y,rt+Ct),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.get(B).__webglTexture,Me,Et+Ct)),F.blitFramebuffer(Ge,We,Ge+Ue,We+Ee,ke,et,ke+Ue,et+Ee,F.DEPTH_BUFFER_BIT,F.NEAREST);fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||ue.has(A)){const ot=ue.get(A),Ot=ue.get(B);fe.bindFramebuffer(F.READ_FRAMEBUFFER,N),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let hn=0;hn<Re;hn++)ti?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ot.__webglTexture,Y,rt+hn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ot.__webglTexture,Y),Mi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.__webglTexture,Me,Et+hn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ot.__webglTexture,Me),Y!==0?F.blitFramebuffer(Ge,We,Ge+Ue,We+Ee,ke,et,ke+Ue,et+Ee,F.COLOR_BUFFER_BIT,F.NEAREST):Mi?F.copyTexSubImage3D(Fe,Me,ke,et,Et+hn,Ge,We,Ue,Ee):F.copyTexSubImage2D(Fe,Me,ke,et,Ge,We,Ue,Ee);fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Mi?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Fe,Me,ke,et,Et,Ue,Ee,Re,pt,Gt,gt.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Fe,Me,ke,et,Et,gt.width,gt.height,Re,pt,gt.data):F.texSubImage3D(Fe,Me,ke,et,Et,Ue,Ee,Re,pt,Gt,gt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Me,ke,et,Ue,Ee,pt,Gt,gt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Me,ke,et,gt.width,gt.height,pt,gt.data):F.texSubImage2D(F.TEXTURE_2D,Me,ke,et,Ue,Ee,pt,Gt,gt);fe.pixelStorei(F.UNPACK_ROW_LENGTH,Xt),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,Si),fe.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,ws),Me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(Fe),fe.unbindTexture()},this.initRenderTarget=function(A){ue.get(A).__webglFramebuffer===void 0&&xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?xe.setTextureCube(A,0):A.isData3DTexture?xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?xe.setTexture2DArray(A,0):xe.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){V=0,k=0,X=null,fe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),n.unpackColorSpace=st._getUnpackColorSpace()}}const Jh={type:"change"},Bc={type:"start"},Tp={type:"end"},da=new Qf,Qh=new Xn,pw=Math.cos(70*jv.DEG2RAD),It=new G,Kt=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qo=1e-6;class mw extends mM{constructor(e,n=null){super(e,n),this.state=ht.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xr.ROTATE,MIDDLE:xr.DOLLY,RIGHT:xr.PAN},this.touches={ONE:mr.ROTATE,TWO:mr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new Qn,this._lastTargetPosition=new G,this._quat=new Qn().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rh,this._sphericalDelta=new Rh,this._scale=1,this._panOffset=new G,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new G,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_w.bind(this),this._onPointerDown=gw.bind(this),this._onPointerUp=xw.bind(this),this._onContextMenu=Tw.bind(this),this._onMouseWheel=Sw.bind(this),this._onKeyDown=Mw.bind(this),this._onTouchStart=Ew.bind(this),this._onTouchMove=bw.bind(this),this._onMouseDown=yw.bind(this),this._onMouseMove=vw.bind(this),this._interceptControlDown=Aw.bind(this),this._interceptControlUp=ww.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ht.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Jh),this.update(),this.state=ht.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;It.copy(n).sub(this.target),It.applyQuaternion(this._quat),this._spherical.setFromVector3(It),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Kt:i>Math.PI&&(i-=Kt),r<-Math.PI?r+=Kt:r>Math.PI&&(r-=Kt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(It.setFromSpherical(this._spherical),It.applyQuaternion(this._quatInverse),n.copy(this.target).add(It),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=It.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new G(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=It.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(da.origin.copy(this.object.position),da.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(da.direction))<pw?this.object.lookAt(this.target):(Qh.setFromNormalAndCoplanarPoint(this.object.up,this.target),da.intersectPlane(Qh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Qo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qo||this._lastTargetPosition.distanceToSquared(this.target)>Qo?(this.dispatchEvent(Jh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Kt/60*this.autoRotateSpeed*e:Kt/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){It.setFromMatrixColumn(n,0),It.multiplyScalar(-e),this._panOffset.add(It)}_panUp(e,n){this.screenSpacePanning===!0?It.setFromMatrixColumn(n,1):(It.setFromMatrixColumn(n,0),It.crossVectors(this.object.up,It)),It.multiplyScalar(e),this._panOffset.add(It)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;It.copy(r).sub(this.target);let s=It.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/n.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Kt*this._rotateDelta.x/n.clientHeight),this._rotateUp(Kt*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Le,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function gw(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function _w(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function xw(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tp),this.state=ht.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function yw(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=ht.DOLLY;break;case xr.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=ht.ROTATE}break;case xr.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Bc)}function vw(t){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function Sw(t){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(t.preventDefault(),this.dispatchEvent(Bc),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Tp))}function Mw(t){this.enabled!==!1&&this._handleKeyDown(t)}function Ew(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case mr.ROTATE:if(this.enableRotate===!1){this.state=ht.NONE;break}this._handleTouchStartRotate(t),this.state=ht.TOUCH_ROTATE;break;case mr.PAN:if(this.enablePan===!1){this.state=ht.NONE;break}this._handleTouchStartPan(t),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case mr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=ht.TOUCH_DOLLY_PAN;break;case mr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Bc)}function bw(t){switch(this._trackPointer(t),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=ht.NONE}}function Tw(t){this.enabled!==!1&&t.preventDefault()}function Aw(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ww(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Rw(t,e,n){const i=e/Math.max(t.box.w,t.box.h),r=t.layers.map(c=>c.index),s=Math.min(...r),a=Math.max(...r)-s,o=a?n*e:0;return{planes:t.layers.map((c,u)=>({layer:u,cx:(c.x+c.w/2-t.box.x-t.box.w/2)*i,cy:(t.box.y+t.box.h-c.y-c.h/2)*i,z:a?((c.index-s)/a-.5)*o:0,w:c.w*i,h:c.h*i})),width:t.box.w*i,height:t.box.h*i,depth:o}}const Pw=t=>new mi({uniforms:{map:{value:t},grunge:{value:null},level:{value:0},place:{value:new Xe}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D map, grunge; uniform float level; uniform mat3 place; varying vec2 vUv;
		void main(){
			vec4 c = texture2D(map, vUv); if (c.a < 0.004) discard;
			vec4 g = texture2D(grunge, (place * vec3(vUv, 1.0)).xy);
			vec3 b = c.rgb / c.a, o = mix(2.0 * b * g.rgb, 1.0 - 2.0 * (1.0 - b) * (1.0 - g.rgb), step(0.5, b));
			gl_FragColor = vec4(mix(b, o, level * g.a) * c.a, c.a);
		}`,side:ln,transparent:!0,depthWrite:!1,blending:bf,blendSrc:Tf,blendDst:Sc,premultipliedAlpha:!0}),Lw=4,Cw=1.4;function Iw(t,e,n,i,r){const s=new fw({canvas:t,antialias:!0,alpha:!0});s.setPixelRatio(Math.min(2,devicePixelRatio)),s.xr.enabled=!0;const a=new fS,o=new _n(32,1,.01,60),l=new mw(o,t);l.enableDamping=!0,l.enablePan=!1;const c=new gn,u=new gn;c.add(u),a.add(c);const f=new un(new Ni(1,1),new $r({transparent:!0,depthWrite:!1,toneMapped:!1}));f.rotation.x=-Math.PI/2,f.position.y=.001,f.renderOrder=-1e3,c.add(f);let h=null,d=null,p=.45,x=.5;const m=[];let g={grunge:!1,wiggle:!1,particles:!1,shadow:!0,marks:!0},y=null,M=[],v=0,T=null;const S=new gn;u.add(S);const _=[];function b(O,re,K){if(g=O,y=re,K&&!T){const ee=new Xo(K.picture);ee.colorSpace=wn,ee.flipY=!1,ee.wrapS=ee.wrapT=Oa,T={texture:ee,width:K.picture.width,height:K.picture.height}}w(),k(384),Pe()}function w(){for(const O of _)S.remove(O),O.geometry.dispose(),O.material.dispose();if(_.length=0,M=[],!(!g.particles||!y||!d||!h)){M=df(d,y.motes,pf(y.motes));for(const O of M){const re=new Nc(new ap(O.outline.map(([ee,ve])=>new Le(ee*O.r,ve*O.r)))),K=new un(re,new $r({color:new lt(O.grey,O.grey,O.grey),side:ln,toneMapped:!1,transparent:!0}));K.position.z=O.z,S.add(K),_.push(K)}}}const R=new Xe,L=new Xe,I=new Xe;function C(O){if(v=O,!h||!d)return;const re=Math.max(d.width,d.height),K=Math.floor(O*_r),ee=Math.floor(O/Xy);d.planes.forEach((ve,qe)=>{const $e=h.layers[qe],Lt=g.wiggle?uf($e.index,K):null,zt=m[qe].material.uniforms;if(m[qe].position.set(ve.cx+(Lt?Lt.x*re:0),ve.cy+(Lt?Lt.y*re:0),ve.z),zt.level.value=g.grunge&&T&&y?y.grunge:0,zt.level.value&&T){const[yi,Fn,Bn,sn,ei,vi]=hf(h.box,T,$e.index,ee);L.set($e.w,0,$e.x,0,-$e.h,$e.y+$e.h,0,0,1),R.set(yi,Bn,ei,Fn,sn,vi,0,0,1).invert(),I.set(1/T.width,0,.5,0,1/T.height,.5,0,0,1),zt.place.value.copy(I).multiply(R).multiply(L),zt.grunge.value=T.texture}}),M.forEach((ve,qe)=>{const $e=ff(ve,O%Pn);_[qe].position.set($e.x,$e.y,ve.z),_[qe].scale.setScalar($e.size)})}let N=_c(20),U=N;function V(O){N=U=O,k(384)}function k(O){if(f.visible=g.shadow&&ze!=="vr",!h||!d||!f.visible)return;const re=_f(h,d,O,U),K=f.material;K.map?.dispose(),K.map=new Xo(re.canvas),K.needsUpdate=!0,f.scale.set(re.w,re.d,1),f.position.set(re.x+re.w/2,.001,re.z+re.d/2)}const X=new gn,H=new gn;c.add(X);const q=Object.fromEntries(Object.keys(cr).map(O=>[O,new $r({color:new lt().setRGB(cr[O][0]/255,cr[O][1]/255,cr[O][2]/255,Jt),toneMapped:!1,side:ln})])),ie=new un(new Ni(1,1).rotateX(-Math.PI/2),new $r({transparent:!0,depthWrite:!1,toneMapped:!1}));new dM().load(gf,O=>{O.colorSpace=Jt,O.anisotropy=8,ie.material.map=O,ie.material.needsUpdate=!0}),ie.renderOrder=-999;function ne(O,re){for(const K of[...O.children])O.remove(K),K!==ie&&K.geometry.dispose();for(const K of Object.keys(cr)){const ee=[];for(const qe of re)if(qe.ink===K)for(let $e=1;$e<qe.at.length-1;$e++)for(const Lt of[qe.at[0],qe.at[$e],qe.at[$e+1]])ee.push(Lt[0],0,Lt[1]+(qe.z??0));const ve=new un(new jn().setAttribute("position",new nn(ee,3)),q[K]);ve.name=K,ve.position.y=ga[K],ve.frustumCulled=!1,O.add(ve)}}function Pe(){if(X.visible=g.marks&&ze!=="vr",!d||!X.visible)return;const O=yc(d),re=Math.min(...d.planes.map(K=>K.z));ne(X,[...O.front,...O.back.map(K=>({...K,z:re})),...d.planes.flatMap(K=>O.tick.map(ee=>({...ee,z:K.z})))]),ie.scale.set(O.stamp.w,1,O.stamp.h),ie.position.set(O.stamp.x,.0012,O.stamp.z),ie.rotation.y=O.stamp.turn,X.add(ie)}let Z=-10;function le(O){const re=Math.floor(O*_r),K=(d?Math.max(d.width,d.height):.45)*.012,ee=Math.floor((O-Z)*12),ve=H.getObjectByName("Rosa"),qe=X.getObjectByName("Rosa");if(ve&&ve.position.set(Math.sin(re*2.4)*K,ga.Rosa,Math.cos(re*1.7)*K),qe){const $e=ee>=0&&ee<5?[1,.7,-.25,.1,0][ee]:0;qe.position.set($e*K,ga.Rosa,$e*K*.7)}}let ce=!1,me=0;function se(O,re=!1){h&&(d=Rw(h,O,x),d.planes.forEach((K,ee)=>{m[ee].position.set(K.cx,K.cy,K.z),m[ee].scale.set(K.w,K.h,1)}),Pe(),re?ce=!0:(k(384),w()),C(v))}function de(){if(!d)return;const O=Math.hypot(d.width,d.height,d.depth)/2,re=Math.min(o.fov,2*Math.atan(Math.tan(o.fov*Math.PI/360)*o.aspect)*180/Math.PI)*Math.PI/360,K=g.marks,ee=O/Math.sin(re)*(K?1.06:.92),ve=d.height*(K?.4:.5);l.target.set(0,ve,0),o.position.set(ee*.3,ve+ee*(K?.3:.12),ee*.93),l.minDistance=ee*.25,l.maxDistance=ee*2.5,l.update()}function Be(O){for(const re of m)u.remove(re),re.geometry.dispose(),re.material.uniforms.map.value.dispose(),re.material.dispose();m.length=0,h=O;for(const re of O.layers){const K=new Xo(re.canvas);K.colorSpace=wn,K.premultiplyAlpha=!0,K.anisotropy=8,K.generateMipmaps=!0,K.minFilter=Bi;const ee=new un(new Ni(1,1),Pw(K));ee.frustumCulled=!1,m.push(ee),u.add(ee)}se(p),de()}let De=x;function Ce(O,re){p=O,x=De=re,se(p),s.xr.isPresenting||de()}const Te=new G;function Ae(O){u.updateWorldMatrix(!0,!1);const re=u.worldToLocal(Te.copy(O)).z;for(const K of m)K.renderOrder=-Math.abs(K.position.z-re);for(const K of _)K.renderOrder=-Math.abs(K.position.z-re)}let ze=null,He=null,Ye=!1,Oe=!1,at=!1,Ke=!1;const je=new gn,mt=new gn;je.add(H,mt),ne(mt,xc(0,0,.012,.0012)),je.matrixAutoUpdate=!1,je.visible=!1,a.add(je);async function At(O){const re=O==="ar"?await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["local-floor"],optionalFeatures:["hit-test","dom-overlay","light-estimation"],domOverlay:{root:e}}):await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]});ze=O,Ye=Oe=!1,He=null,at=!1,Ke=!1,E=z=null,O==="ar"&&re.requestLightProbe?.().then(K=>{E=K}).catch(()=>{}),s.xr.setReferenceSpaceType("local-floor"),re.addEventListener("select",()=>{ze!=="ar"||!Oe||F.moved||(c.position.setFromMatrixPosition(je.matrix),Ye||(s.xr.getCamera().getWorldPosition(Te),c.rotation.y=Math.atan2(Te.x-c.position.x,Te.z-c.position.z)),Ye||(Z=v),Ye=!0,c.visible=!0,r(),i("Rodéalo. Arrastra para girarlo, toca la mesa para moverlo."))}),re.addEventListener("end",()=>{ze=null,He?.cancel?.(),He=null,E=null,U=N,je.visible=!1,c.position.set(0,0,0),c.rotation.set(0,0,0),c.scale.setScalar(1),c.visible=!0,a.background=null,x=De,se(p),he(),de(),n(null)}),O==="ar"?(c.visible=!1,ne(H,jy(d)),i("Apunta a la mesa despacio. Cuando aparezca la huella, toca.")):(se(Lw),c.position.set(0,0,-(d.depth/2+1.8)),a.background=new lt(h.dark?1052690:16316922)),s.xr.setFoveation(0),await s.xr.setSession(re),n(O)}const F={moved:!1,x:0,gap:0,scale:1},tt=new Map,it=()=>{const[O,re]=[...tt.values()];return Math.hypot(O.x-re.x,O.y-re.y)};e.addEventListener("pointerdown",O=>{O.target.closest("button, #mandos")||(tt.size||(F.moved=!1),tt.set(O.pointerId,{x:O.clientX,y:O.clientY}),F.x=O.clientX,tt.size===2&&(F.gap=it(),F.scale=c.scale.x,F.moved=!0))}),e.addEventListener("pointermove",O=>{!tt.has(O.pointerId)||!Ye||(tt.set(O.pointerId,{x:O.clientX,y:O.clientY}),tt.size===2?(c.scale.setScalar(Math.min(12,Math.max(.1,F.scale*it()/F.gap))),r()):(F.moved||Math.abs(O.clientX-F.x)>10)&&(F.moved=!0,c.rotation.y+=(O.clientX-F.x)*.008,F.x=O.clientX))});const nt={size:O=>c.scale.setScalar(O/p),sizeNow:()=>p*c.scale.x,spread:O=>{x=O,se(p,!0)},spreadNow:()=>x},fe=O=>{tt.delete(O.pointerId);const re=[...tt.values()][0];re&&(F.x=re.x)};e.addEventListener("pointerup",fe),e.addEventListener("pointercancel",fe),e.addEventListener("beforexrselect",O=>{O.target.closest("button, #mandos")&&O.preventDefault()});const ge=new Mt,ue=new G,xe=new G;function P(O,re){const K=O.session,ee=[...K.inputSources].filter($e=>$e.targetRayMode==="tracked-pointer"),ve=ee.find($e=>$e.handedness==="right")??ee[0];if(ve&&!Ke&&(Ke=!0,at=!1,He?.cancel?.(),He=null),!at){at=!0;const $e=ve?Promise.resolve(ve.targetRaySpace):K.requestReferenceSpace("viewer"),Lt=Ke;$e.then(zt=>K.requestHitTestSource?.({space:zt})).then(zt=>{Lt===Ke&&ze==="ar"?He=zt??null:zt?.cancel?.()}).catch(()=>{})}const qe=He&&O.getHitTestResults(He)[0]?.getPose(re);if(Oe=!!qe,qe)je.matrix.fromArray(qe.transform.matrix);else if(ve){const $e=O.getPose(ve.targetRaySpace,re);if($e){ge.fromArray($e.transform.matrix),ue.setFromMatrixPosition(ge),xe.set(0,0,-1).transformDirection(ge);const Lt=(.75-ue.y)/xe.y;Lt>.1&&Lt<4&&(Oe=!0,je.matrix.makeTranslation(ue.addScaledVector(xe,Lt)))}}je.visible=Oe&&(!Ye||Ke),H.visible=!Ye,mt.visible=Ye,!Ye&&Oe&&te()}let E=null,z=null,ae=0;const J=new G,pe=new Qn;function ye(O,re,K){if(!E||!Ye||K-ae<400)return;ae=K;const ee=O.getLightEstimate?.(E),ve=ee&&O.getPose(E.probeSpace,re),qe=ee?.primaryLightIntensity;if(ee&&ve&&qe&&Math.max(qe.x,qe.y,qe.z)>0){const Fn=ve.transform.orientation;J.copy(ee.primaryLightDirection).applyQuaternion(pe.set(Fn.x,Fn.y,Fn.z,Fn.w)).normalize();const Bn=Math.hypot(J.x,J.z);if(Bn>.05){const sn=Math.min(.8,Math.max(.15,Bn/Math.max(.2,J.y))),ei=-J.x/Bn*sn,vi=-J.z/Bn*sn;z=z?{x:z.x+(ei-z.x)*.3,z:z.z+(vi-z.z)*.3}:{x:ei,z:vi}}}if(!z)return;const $e=c.rotation.y,Lt=Math.cos($e),zt=Math.sin($e),yi={x:z.x*Lt-z.z*zt,z:z.x*zt+z.z*Lt};Math.hypot(yi.x-U.x,yi.z-U.z)>.04&&(U=yi,k(192))}const j=new G;function te(){s.xr.getCamera().getWorldPosition(Te),j.setFromMatrixPosition(je.matrix),H.rotation.y=Math.atan2(Te.x-j.x,Te.z-j.z)}function _e(O){for(const re of s.xr.getSession()?.inputSources??[]){const K=re.gamepad?.axes;if(!K)continue;const ee=K[2]??0,ve=K[3]??0;if(re.handedness==="left"){Math.abs(ve)>.2&&nt.spread(Math.min(3,Math.max(0,x-ve*O*.8)));continue}Math.abs(ee)>.2&&Math.abs(ee)>Math.abs(ve)?c.rotation.y+=ee*O*1.5:Math.abs(ve)>.2&&(c.scale.setScalar(Math.min(12,Math.max(.1,c.scale.x*Math.exp(-ve*O)))),r())}}const Ne=new G,D=new G;function Q(O){for(const re of s.xr.getSession()?.inputSources??[]){const K=re.gamepad?.axes;if(!K)continue;const ee=K[2]??K[0]??0,ve=K[3]??K[1]??0;if(re.handedness==="right"){oe(Math.abs(ee)>.2?ee*O*1.2:0);continue}Math.hypot(ee,ve)<.15||(s.xr.getCamera().getWorldDirection(D),D.y=0,D.normalize(),Ne.set(-D.z,0,D.x).multiplyScalar(ee).addScaledVector(D,-ve).multiplyScalar(Cw*O),c.position.sub(Ne))}}function oe(O){O&&(s.xr.getCamera().getWorldPosition(Te),c.position.sub(Te).applyAxisAngle(On.DEFAULT_UP,O).add(Te),c.position.y=0,c.rotation.y+=O)}function he(){if(s.xr.isPresenting)return;const O=t.clientWidth,re=t.clientHeight;!O||!re||(s.setSize(O,re,!1),o.aspect=O/re,o.updateProjectionMatrix())}new ResizeObserver(()=>{he(),s.xr.isPresenting||de()}).observe(t);const Se=new G;let be=0;function Ve(O=0,re){const K=Math.min(.1,(O-be)/1e3);if(be=O,C(O/1e3),le(O/1e3),ce&&O-me>160&&(ce=!1,me=O,k(192)),re&&ze){const ee=s.xr.getReferenceSpace(),ve=re.getViewerPose(ee);ze==="ar"&&(P(re,ee),ye(re,ee,O),Ke&&Ye&&_e(K)),ze==="vr"&&Q(K),ve&&Ae(Se.set(ve.transform.position.x,ve.transform.position.y,ve.transform.position.z))}else l.update(),Ae(o.position);s.render(a,o)}return s.setAnimationLoop(Ve),he(),{setScene:Be,setSize:Ce,setFx:b,setLight:V,live:nt,animate:C,start:At,stop:()=>s.xr.getSession()?.end(),layout:()=>d,camera:o,controls:l,meshes:m,diorama:c,draw:Ve,renderer:s}}const Dw=t=>t==="ejemplo"?"https://diorame.dumaker.com/examples/diorame_onboarding.dior":`https://diorame.dumaker.com/viewer/${t}.json`,Nw="https://diorame.dumaker.com/viewer/grunge.webp",_t=t=>document.getElementById(t),jh=_t("espera"),Nn=_t("ar"),Ci=_t("vr"),Qr=_t("nota"),Hi=_t("guardar"),os=_t("lado"),Wa=_t("fondo"),ls=_t("luz"),ed=_t("capa"),Zt=Iw(_t("vista"),ed,t=>{ed.hidden=t!=="ar"},t=>{_t("pista").textContent=t},()=>kw());_t("salir").onclick=()=>Zt.stop();const bs=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Ap=document.createElement("a").relList.supports?.("ar")??!1,jr=Ap||bs&&/CriOS\/|EdgiOS\/|FxiOS\/|GSA\/|DuckDuckGo\//.test(navigator.userAgent),Ow=bs&&!Ap;let Rr=null,gi=null,Pi=0,xs="",_i=null;const jo=matchMedia("(prefers-reduced-motion: reduce)").matches,yn={grunge:!jo,wiggle:!jo,particles:!jo,shadow:!0,marks:!0};let td=null;const kc=()=>!yn.grunge||!_i?Promise.resolve(null):(td??=Fw().catch(()=>(td=null,null))).then(t=>t&&{...t,level:_i.grunge}),Uw=(()=>{const t=new Image;t.src=gf;let e=null;return()=>e??=new Promise((n,i)=>{t.complete&&t.naturalWidth?n():(t.onload=()=>n(),t.onerror=i)}).then(()=>qy(t))})();async function Fw(){const t=new Image;t.crossOrigin="anonymous",t.src=Nw,await new Promise((i,r)=>{t.onload=i,t.onerror=r,setTimeout(r,8e3)});const e=document.createElement("canvas"),n=2048/t.width;return e.width=2048,e.height=Math.round(t.height*n),e.getContext("2d").drawImage(t,0,0,e.width,e.height),{picture:e,level:0}}const gr=t=>{jh.textContent=t,jh.hidden=!t};async function wp(t,e){const n=++Pi;gr("Abriendo el dibujo…"),Nn.disabled=Ci.disabled=!0;try{const i=await By(await t);if(n!==Pi)return;gr("Recortando las capas…");const r=await cf(i);if(n!==Pi)return;Rr=r,gi=null,_i=Wy(i),Zt.setSize(Number(os.value)/100,Number(Wa.value)/100),Zt.setScene(r),Ci.disabled=!1;const s=await kc();if(n!==Pi)return;if(Zt.setFx(yn,_i,s),bs){if(!await Rp(n))return}else Nn.disabled=!1;document.title=`${e} · tu dibujo sobre la mesa`,gr("")}catch(i){if(n!==Pi)return;console.error(i),gr(i.message==="vacío"?"Este dibujo no tiene ninguna capa visible.":"No se ha podido abrir. ¿Es un archivo .dior?")}}async function Rp(t){gr("Preparándolo para la mesa…"),Nn.disabled=Hi.disabled=!0,gi=null;const e=[],n=await kc();for(const i of Rr.layers)if(e.push(await gc(i,Rr.box,n)),t!==Pi)return!1;return gi=e,await Ts(),!0}let nd=0;async function Ts(){if(!gi)return;const t=++nd;Nn.disabled=Hi.disabled=!0;const e=Zt.layout(),n=Rr,i=[],r=yn.shadow?_f(n,e,384,_c(Number(ls.value)),i):null,s=await Ef(gi,e,{wiggle:yn.wiggle,layerIndex:a=>n.layers[a].index,motes:yn.particles?df(e,_i.motes,pf(_i.motes)):[],buttons:cs.getAttribute("aria-pressed")==="true"&&e.planes.length>1&&e.depth>0,stamp:yn.marks?await Uw():null,shadow:r&&{whole:r,shares:i}});t===nd&&(URL.revokeObjectURL(xs),xs=URL.createObjectURL(s),Nn.disabled=Hi.disabled=!1)}function Bw(){const t=document.createElement("a");t.rel="ar",t.href=xs,t.download="diorama.usdz",t.append(document.createElement("img")),t.style.display="none",document.body.append(t),t.click(),setTimeout(()=>t.remove(),1e3)}const cs=_t("mandos-mesa");cs.onclick=()=>{cs.setAttribute("aria-pressed",String(cs.getAttribute("aria-pressed")!=="true")),Ts()};for(const t of document.querySelectorAll("[data-fx]")){const e=t.dataset.fx;t.setAttribute("aria-pressed",String(yn[e])),t.onclick=async()=>{yn[e]=!yn[e],t.setAttribute("aria-pressed",String(yn[e])),!(!Rr||!_i)&&(Zt.setFx(yn,_i,await kc()),(gi||bs)&&(e==="grunge"?await Rp(++Pi)&&gr(""):await Ts()))}}const jl=_t("ar-lado"),ec=_t("ar-fondo");function kw(){jl.value=String(Zt.live.sizeNow()*100),ec.value=String(Zt.live.spreadNow()*100)}jl.oninput=()=>Zt.live.size(Number(jl.value)/100);ec.oninput=()=>Zt.live.spread(Number(ec.value)/100);const id=t=>t>=100?`${(t/100).toFixed(2).replace(".",",")} m`:`${t} cm`;let Xa=0;function Pp(){_t("lado-v").textContent=id(Number(os.value)),_t("fondo-v").textContent=id(Math.round(Number(os.value)*Number(Wa.value)/100)),Zt.setSize(Number(os.value)/100,Number(Wa.value)/100),gi&&(Nn.disabled=Hi.disabled=!0,clearTimeout(Xa),Xa=window.setTimeout(Ts,250))}os.oninput=Wa.oninput=Pp;Pp();ls.oninput=()=>{_t("luz-v").style.rotate=`${ls.value}deg`,Zt.setLight(_c(Number(ls.value))),gi&&(Nn.disabled=Hi.disabled=!0,clearTimeout(Xa),Xa=window.setTimeout(Ts,250))};_t("luz-v").style.rotate=`${ls.value}deg`;Hi.onclick=async()=>{const t=new File([await(await fetch(xs)).blob()],"diorama.usdz",{type:"model/vnd.usdz+zip"});if(navigator.canShare?.({files:[t]})){await navigator.share({files:[t]}).catch(()=>{});return}const e=document.createElement("a");e.href=xs,e.download="diorama.usdz",document.body.append(e),e.click(),e.remove()};_t("copiar").onclick=async t=>{const e=t.currentTarget;try{await navigator.clipboard.writeText(location.href),e.textContent="Copiada"}catch{e.textContent=location.host+location.pathname}};Nn.onclick=()=>jr?Bw():Zt.start("ar").catch(Lp);Ci.onclick=()=>Zt.start("vr").catch(Lp);function Lp(t){console.error(t),Qr.textContent=`No se ha podido abrir la cámara (${t.name}). Mira si el navegador tiene permiso para usarla.`}const Ya=[...document.querySelectorAll("[data-escena]")],Cp=t=>Ya.forEach(e=>e.setAttribute("aria-pressed",String(e===t)));for(const t of Ya)t.onclick=()=>{Cp(t),wp(fetch(Dw(t.dataset.escena)).then(e=>{if(!e.ok)throw new Error(String(e.status));return e.arrayBuffer()}),t.textContent)};_t("archivo").onchange=t=>{const e=t.target.files?.[0];e&&(Cp(null),wp(e.arrayBuffer(),e.name.replace(/\.dior(\.json)?$|\.json$/i,"")),t.target.value="")};(async()=>{const t=i=>navigator.xr?.isSessionSupported(i).catch(()=>!1)??Promise.resolve(!1),[e,n]=await Promise.all([jr?!1:t("immersive-ar"),t("immersive-vr")]);Nn.hidden=!(jr||e),Ci.hidden=!n,n&&matchMedia("(pointer: coarse)").matches&&/Android.*Mobile/.test(navigator.userAgent)&&!/Quest|OculusBrowser/.test(navigator.userAgent)&&(Ci.hidden=!0),Nn.hidden&&Ci.hidden&&(Qr.textContent=isSecureContext?"Abre esta misma página en el iPad o en el móvil para ponerlo en la mesa. Aquí puedes rodearlo con el ratón.":"Esta dirección no es segura (https) y el navegador no deja usar la cámara."),cs.hidden=!bs,jr&&(Qr.textContent="En la mesa: pellizca para el tamaño y toca la pastilla blanca para separar las capas. Si solo lo ves en 3D, pulsa AR arriba."),Ow&&(_t("safari").hidden=Hi.hidden=!1,_t("ir-safari").href=`x-safari-${location.href}`,jr?(_t("ir-safari").className="enlace",_t("ir-safari").textContent="Si no se abre, prueba en Safari",_t("copiar").hidden=!0):Qr.textContent="Este navegador no deja poner cosas en la mesa. Ábrelo en Safari o en Chrome. Si el botón no te lleva, copia la dirección y pégala allí."),Ci.hidden||(Qr.textContent="En la mesa: apunta con el mando derecho y aprieta el gatillo. Su palanca gira el dibujo y cambia el tamaño; la izquierda separa las capas. Dentro: la palanca izquierda anda y la derecha gira.")})();const zw=Ya.find(t=>t.dataset.escena===new URLSearchParams(location.search).get("dibujo"))??Ya[0];zw.click();Object.assign(window,{__ar:{stage:Zt,buildUsdz:Ef,filesOf:gc,bakeForAr:cf,scene:()=>Rr}});
