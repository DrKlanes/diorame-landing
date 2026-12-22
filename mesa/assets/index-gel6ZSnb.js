(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const $h=2048,Jh=10,Bu="diorame:image-decoded",ja=new Map;function ku(t,e){const n=ja.get(t);if(n&&n.src===e.src)return n;const i=new Image,r={src:e.src,img:i,ready:!1,done:Promise.resolve()};return r.done=new Promise(s=>{i.onload=()=>{if(Math.max(i.naturalWidth,i.naturalHeight)>$h){s();return}const a=()=>{r.ready=!0,typeof window<"u"&&window.dispatchEvent(new Event(Bu)),s()};i.decode?i.decode().then(a,a):a()},i.onerror=()=>s()}),i.src=e.src,ja.set(t,r),r}function Qh(t,e){if(!e)return null;const n=ku(t,e);return n.ready?n.img:null}function jh(t){const e=ja.get(t);return e?.ready?e.img:null}function ef(t){return t?Promise.all(Object.entries(t).map(([e,n])=>ku(e,n).done)).then(()=>{}):Promise.resolve()}const tf=""+new URL("inter-latin-700-normal-Yt3aPRUw.woff2",import.meta.url).href,nf=""+new URL("courier-prime-latin-700-normal-D1YCjmaD.woff2",import.meta.url).href,rf=""+new URL("cinzel-latin-700-normal-Dkw14w9r.woff2",import.meta.url).href,sf=""+new URL("bangers-latin-400-normal-DeHY8Ncq.woff2",import.meta.url).href,af=""+new URL("inknut-antiqua-latin-700-normal-CzrtjrSc.woff2",import.meta.url).href,of=4e-4,lf=1.5,cf=8,uf=8,Kt=1e4,Us=50,jo=[{hex:"#000000",nameKey:"palette.color.black",isDark:!0},{hex:"#2f2f30",nameKey:"palette.color.charcoal",isDark:!0},{hex:"#d0ddd9",nameKey:"palette.color.silver",isDark:!1},{hex:"#FFFFFF",nameKey:"palette.color.white",isDark:!1},{hex:"#2B5735",nameKey:"palette.color.forest",isDark:!0},{hex:"#3E7A66",nameKey:"palette.color.pine",isDark:!0},{hex:"#42AA6C",nameKey:"palette.color.sage",isDark:!1},{hex:"#6FD452",nameKey:"palette.color.lime",isDark:!1},{hex:"#8BF989",nameKey:"palette.color.mint",isDark:!1},{hex:"#223d57",nameKey:"palette.color.navy",isDark:!0},{hex:"#4261a1",nameKey:"palette.color.cobalt",isDark:!0},{hex:"#387fba",nameKey:"palette.color.blue",isDark:!1},{hex:"#5ba3d3",nameKey:"palette.color.sky",isDark:!1},{hex:"#8bcfd0",nameKey:"palette.color.teal",isDark:!1},{hex:"#80355b",nameKey:"palette.color.plum",isDark:!0},{hex:"#8569cd",nameKey:"palette.color.lavender",isDark:!1},{hex:"#bd301e",nameKey:"palette.color.brick",isDark:!0},{hex:"#e73d3d",nameKey:"palette.color.red",isDark:!1},{hex:"#E66FB1",nameKey:"palette.color.rose",isDark:!1},{hex:"#F2BDC1",nameKey:"palette.color.blush",isDark:!1},{hex:"#BD9357",nameKey:"palette.color.sand",isDark:!1},{hex:"#ed8d51",nameKey:"palette.color.peach",isDark:!1},{hex:"#F5DB6A",nameKey:"palette.color.butter",isDark:!1},{hex:"#FDEAC9",nameKey:"palette.color.cream",isDark:!1}],el=[{hex:"#120F16",nameKey:"palette.colorAlt.black",isDark:!0},{hex:"#2A2F38",nameKey:"palette.colorAlt.darkGrey",isDark:!0},{hex:"#D0D0C8",nameKey:"palette.colorAlt.lightGrey",isDark:!1},{hex:"#F2F0EA",nameKey:"palette.colorAlt.offWhite",isDark:!1},{hex:"#2F3D1E",nameKey:"palette.colorAlt.darkGreen",isDark:!0},{hex:"#355A1E",nameKey:"palette.colorAlt.green",isDark:!0},{hex:"#6E7B3F",nameKey:"palette.colorAlt.olive",isDark:!1},{hex:"#9DBA7A",nameKey:"palette.colorAlt.lightGreen",isDark:!1},{hex:"#c0af8a",nameKey:"palette.colorAlt.beige",isDark:!1},{hex:"#27454A",nameKey:"palette.colorAlt.darkTeal",isDark:!0},{hex:"#4E5F78",nameKey:"palette.colorAlt.blueGrey",isDark:!0},{hex:"#5F7FA6",nameKey:"palette.colorAlt.blue",isDark:!1},{hex:"#5C8F8C",nameKey:"palette.colorAlt.teal",isDark:!1},{hex:"#8FA9C4",nameKey:"palette.colorAlt.lightBlue",isDark:!1},{hex:"#422c50",nameKey:"palette.colorAlt.darkPurple",isDark:!0},{hex:"#7476db",nameKey:"palette.colorAlt.greyBlue",isDark:!1},{hex:"#661e40",nameKey:"palette.colorAlt.darkMaroon",isDark:!0},{hex:"#a53729",nameKey:"palette.colorAlt.rust",isDark:!0},{hex:"#C94A4A",nameKey:"palette.colorAlt.red",isDark:!1},{hex:"#dabec4",nameKey:"palette.colorAlt.pink",isDark:!1},{hex:"#8A5231",nameKey:"palette.colorAlt.brown",isDark:!0},{hex:"#D07A2D",nameKey:"palette.colorAlt.orange",isDark:!1},{hex:"#C2B84D",nameKey:"palette.colorAlt.yellowGreen",isDark:!1},{hex:"#e9dd71",nameKey:"palette.colorAlt.yellow",isDark:!1}],It={angle:90,intensity:.2,gradType:"solid"};[...jo.filter(t=>t.isDark).map(t=>t.hex),...el.filter(t=>t.isDark).map(t=>t.hex)];new Map([...jo.map(t=>[t.hex,t.nameKey]),...el.map(t=>[t.hex,t.nameKey])]);const Nr=jo.map(t=>t.hex),ea=el.map(t=>t.hex),Ae=150,sr=10,Gl=50;function zu(t,e){const n=e*-Ae;return!t.shapes.some(i=>i.zIndex===n&&!i.isEraser)}function tl(t){const e=[];for(let n=0;n<t.totalLayers;n++)!zu(t,n)&&!t.hiddenLayers.includes(n)&&!t.locked3DLayers.includes(n)&&e.push(n);return e}function df(t){const e=tl(t);if(e.length===0)return{prev:null,next:null};const n=t.currentLayerIndex,i=e.indexOf(n);if(i!==-1)return{prev:i>0?e[i-1]:null,next:i<e.length-1?e[i+1]:null};let r=null,s=null;for(const a of e)if(a<n)r=a;else if(a>n){s=a;break}return{prev:r,next:s}}const Ur=t=>{if(t.textMatrix)return t.textMatrix;const e=t.rotation||0;return[Math.cos(e),Math.sin(e),-Math.sin(e),Math.cos(e)]},Gu=t=>({textMatrix:t,rotation:Math.atan2(t[1],t[0])}),nl=(t,e)=>{const n=t.fontSize||40;if(!e.nonUniform&&!t.textMatrix)return{fontSize:n*e.scale,rotation:(t.rotation||0)+e.rotation};const[i,r,s,a]=Ur(t),o=Math.cos(e.rotation),l=Math.sin(e.rotation),c=e.nonUniform?e.sx:1,u=e.nonUniform?e.sy:1,f=c*o,d=-c*l,h=u*l,g=u*o;return{fontSize:e.nonUniform?n:n*e.scale,...Gu([f*i+d*r,h*i+g*r,f*s+d*a,h*s+g*a])}},hf=(t,e)=>{const[n,i,r,s]=Ur(t);return Gu(e==="horizontal"?[-n,i,-r,s]:[n,-i,r,-s])},Hu=1,Vu=70,ff=(t,e=20)=>{if(t.length<2)return t;const n=[],i=[],r=t.length;for(let s=0;s<r;s++){const a=t[s];let o=0,l=0;if(s===0){const x=t[s+1];o=x.x-a.x,l=x.y-a.y}else if(s===r-1){const x=t[s-1];o=a.x-x.x,l=a.y-x.y}else{const x=t[s-1],p=t[s+1];o=p.x-x.x,l=p.y-x.y}const c=Math.hypot(o,l);if(c===0)continue;const u=-l/c,f=o/c,d=s/(r-1),h=Math.sin(d*Math.PI),g=e/2*h;n.push({x:a.x+u*g,y:a.y+f*g}),i.push({x:a.x-u*g,y:a.y-f*g})}return[...n,...i.reverse()]},pf=(t,e=20)=>{if(t.length<2)return t;const n=[],i=Math.max(e/4,2);for(let f=0;f<t.length-1;f++){const d=t[f],h=t[f+1],g=h.x-d.x,x=h.y-d.y,p=Math.hypot(g,x);if(n.push(d),p>i){const m=Math.ceil(p/i);for(let y=1;y<m;y++){const A=y/m;n.push({x:d.x+g*A,y:d.y+x*A})}}}n.push(t[t.length-1]);let r=[...n];const s=3,a=.3;for(let f=0;f<s;f++){const d=[];for(let h=0;h<r.length;h++)if(h===0||h===r.length-1)d.push(r[h]);else{const g=r[h-1],x=r[h],p=r[h+1];d.push({x:x.x*(1-a)+(g.x+p.x)*a*.5,y:x.y*(1-a)+(g.y+p.y)*a*.5})}r=d}const o=[],l=[],c=r.length,u=e/2;for(let f=0;f<c;f++){const d=r[f];let h=0,g=0;if(f===0&&c>1){const y=r[f+1];h=y.x-d.x,g=y.y-d.y}else if(f>0){const y=r[f-1];h=d.x-y.x,g=d.y-y.y}const x=Math.hypot(h,g);if(x===0)continue;const p=-g/x,m=h/x;o.push({x:d.x+p*u,y:d.y+m*u}),l.push({x:d.x-p*u,y:d.y-m*u})}return[...o,...l.reverse()]},Wu=t=>(t=t+2654435769|0,t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^t>>>16)>>>0),Os=(t,e)=>Wu(t^e*2654435761)/4294967295*2-1,Ei=(t,e)=>{const n=Math.floor(e),i=e-n,r=Os(t,n),s=Os(t,n+1),a=i*i*(3-2*i);return r+(s-r)*a},eo=t=>{if(t.length===0)return 0;const e=t[0],n=t[Math.min(1,t.length-1)],i=t[t.length-1];return Wu(Math.round(e.x*100)^Math.round(e.y*73)^Math.round(n.x*51)^Math.round(i.y*37)^t.length*7919)},mf=(t,e,n,i,r)=>{const s=Math.hypot(n.x-e.x,n.y-e.y);(!t||Math.hypot(e.x-t.x,e.y-t.y)<1e-6)&&(t={x:2*e.x-n.x,y:2*e.y-n.y}),(!i||Math.hypot(i.x-n.x,i.y-n.y)<1e-6)&&(i={x:2*n.x-e.x,y:2*n.y-e.y});const a=Math.sqrt(Math.hypot(e.x-t.x,e.y-t.y)),o=a+Math.sqrt(s),l=o+Math.sqrt(Math.hypot(i.x-n.x,i.y-n.y)),c=a+(o-a)*r,u=(p,m,y,A)=>{const M=(c-y)/(A-y);return{x:p.x+(m.x-p.x)*M,y:p.y+(m.y-p.y)*M}},f=u(t,e,0,a),d=u(e,n,a,o),h=u(n,i,o,l),g=u(f,d,0,o),x=u(d,h,a,l);return u(g,x,a,o)},gf=(t,e)=>{const n=[];for(let i=0;i<t.length-1;i++){const r=t[i],s=t[i+1],a=s.x-r.x,o=s.y-r.y,l=Math.hypot(a,o);if(n.push(r),l>e){const c=Math.ceil(l/e);for(let u=1;u<c;u++)n.push(mf(t[i-1],r,s,t[i+2],u/c))}}return n.push(t[t.length-1]),n},_f=(t,e)=>{const n=new Array(t.length);n[0]=t[0],n[t.length-1]=t[t.length-1];for(let i=1;i<t.length-1;i++){const r=t[i-1],s=t[i],a=t[i+1];n[i]={x:s.x*(1-e)+(r.x+a.x)*e*.5,y:s.y*(1-e)+(r.y+a.y)*e*.5}}return n},Xu=t=>eo(t),Yu=(t,e=20,n,i)=>{if(t.length<2)return t;if(i){const p=m=>({x:-m.x,y:m.y});return Yu(t.map(p),e,n??eo(t)).map(p)}const r=n??eo(t),s=Math.max(e/5,1.5);let a=gf(t,s);for(let p=0;p<3;p++)a=_f(a,.3);const o=e*.1,l=.05;for(let p=1;p<a.length-1;p++){const m=a[p-1],y=a[Math.min(p+1,a.length-1)],A=y.x-m.x,M=y.y-m.y,T=Math.hypot(A,M);if(T===0)continue;const S=-M/T,_=A/T,b=Os(r,Math.round(p*l*1e3))+.5*Os(r+9991,Math.round(p*l*2e3));a[p]={x:a[p].x+S*b*o,y:a[p].y+_*b*o}}const c=new Array(a.length);c[0]=0;for(let p=1;p<a.length;p++){const m=a[p].x-a[p-1].x,y=a[p].y-a[p-1].y;c[p]=c[p-1]+Math.hypot(m,y)}c[a.length-1];const u=e/2,f=[],d=[];for(let p=0;p<a.length;p++){const m=a[p];let y=0,A=0;p===0?(y=a[1].x-m.x,A=a[1].y-m.y):p===a.length-1?(y=m.x-a[p-1].x,A=m.y-a[p-1].y):(y=a[p+1].x-a[p-1].x,A=a[p+1].y-a[p-1].y);const M=Math.hypot(y,A);if(M===0)continue;const T=-A/M,S=y/M,_=c[p]/(e*4),b=1+.22*Ei(r+4441,_)+.1*Ei(r+5557,_*2.2),w=u*b,P=Math.max(e*5,35),I=c[p]/P,D=1+.15*Ei(r+7727,I)+.08*Ei(r+1123,I*2.5),L=1+.15*Ei(r+8839,I+.5)+.08*Ei(r+2237,I*2.5+.5);f.push({x:m.x+T*w*D,y:m.y+S*w*D}),d.push({x:m.x-T*w*L,y:m.y-S*w*L})}const h=8,g=[],x=[];if(f.length>0&&d.length>0){const p=d[0],m=f[0],y=a[0],A={x:a[1].x-y.x,y:a[1].y-y.y},M=Math.hypot(A.x,A.y)||1,T=A.x/M,S=A.y/M,_=(m.x+p.x)/2,b=(m.y+p.y)/2,w=Math.hypot(m.x-p.x,m.y-p.y)/2,P=m.x-_,I=m.y-b,D=-T*w,L=-S*w;for(let ce=1;ce<h;ce++){const Ie=Math.PI*(1-ce/h);g.push({x:_+P*Math.cos(Ie)+D*Math.sin(Ie),y:b+I*Math.cos(Ie)+L*Math.sin(Ie)})}const N=f[f.length-1],U=d[d.length-1],G=a[a.length-1],F=Math.max(0,a.length-2),Y={x:G.x-a[F].x,y:G.y-a[F].y},V=Math.hypot(Y.x,Y.y)||1,q=Y.x/V,ie=Y.y/V,te=(N.x+U.x)/2,be=(N.y+U.y)/2,B=Math.hypot(N.x-U.x,N.y-U.y)/2,K=N.x-te,ee=N.y-be,oe=q*B,ne=ie*B;for(let ce=1;ce<h;ce++){const Ie=Math.PI*(ce/h);x.push({x:te+K*Math.cos(Ie)+oe*Math.sin(Ie),y:be+ee*Math.cos(Ie)+ne*Math.sin(Ie)})}}return[...g,...f,...x,...d.reverse()]},xf=(t,e,n,i,r)=>t==="tapered"?ff(e,n):t==="ink"?Yu(e,n,i,r):pf(e,n),ta=t=>!!t.originalPoints&&t.originalPoints.length>0,Jn=t=>t.brushMode==="ink"&&t.inkSeed===void 0&&ta(t)?{...t,inkSeed:Xu(t.originalPoints)}:t;function Mn(t,e,n){const i=e*-Ae;let r;for(const s of t)if(!(s.zIndex!==i||!ta(s)||s.brushThickness===void 0)){if(n&&s.brushThickness===n.thickness&&(s.brushMode??n.mode)===n.mode)return n;r=s}return r?{thickness:r.brushThickness,mode:r.brushMode??n?.mode??"tapered"}:n}function qu(t,e){const n=t.totalLayers===e.totalLayers&&yf(t.shapes,e.shapes),i={};for(let r=0;r<e.totalLayers;r++){const s=e.layerBrushSettings[r],a=n&&t.layerBrushSettings[r]||s;let o=Mn(e.shapes,r,a);o!==a&&s&&s!==a&&(o=Mn(e.shapes,r,s)),o&&(i[r]=o)}return i}function yf(t,e){const n=new Map;for(const i of t)i.id&&n.set(i.id,i.zIndex);for(const i of e){if(!i.id)continue;const r=n.get(i.id);if(r!==void 0&&r!==i.zIndex)return!1}return!0}const Sf=t=>t<1?Math.max(.1,Math.round(t*10)/10):Math.round(t);function Hl(t,e){const n=e*-Ae;let i=1/0,r=-1/0;for(const s of t){if(s.zIndex!==n||!ta(s)||s.brushThickness===void 0)continue;const a=Sf(s.brushThickness);a<i&&(i=a),a>r&&(r=a)}return r===-1/0?null:{min:i,max:r,mixed:i!==r}}function Mf(t,e){const n=e*-Ae;let i=1/0,r=-1/0;for(const s of t)s.zIndex!==n||!ta(s)||s.brushThickness===void 0||(s.brushThickness<i&&(i=s.brushThickness),s.brushThickness>r&&(r=s.brushThickness));return r===-1/0?{kMin:1,kMax:1}:{kMin:Math.min(1,Math.ceil(Hu/i*10-1e-9)/10),kMax:Math.max(1,Math.floor(Vu/r*10+1e-9)/10)}}const zn=t=>t*-Ae,Vl=t=>Math.round(t.zIndex/-Ae),vf=t=>{const e=t.currentLayerIndex;return e>0&&!zu(t,e)&&!t.hiddenLayers.includes(e)&&!t.hiddenLayers.includes(e-1)&&!t.textSession.isActive&&!t.isDrawing&&!(t.isAnimationMode&&t.isAnimationPlaying)},Wl=(t,e,n)=>(Kt+e-n)/(Kt+t-n),Xl=(t,e,n)=>{const i=Jn(t),r=a=>({...a,x:a.x*n,y:a.y*n}),s={...i,zIndex:e,points:i.points.map(r)};return i.originalPoints&&(s.originalPoints=i.originalPoints.map(r)),i.eraserPolygon&&(s.eraserPolygon=i.eraserPolygon.map(r)),i.brushThickness!==void 0&&(s.brushThickness=i.brushThickness*n),i.type==="text"&&Object.assign(s,nl(i,{rotation:0,scale:n,sx:n,sy:n,nonUniform:!0})),s},cr=(t,e)=>{const n={};for(const i of Object.keys(t)){const r=Number(i);r!==e&&(n[r>e?r-1:r]=t[r])}return n},Yl=(t,e)=>t.filter(n=>n!==e).map(n=>n>e?n-1:n),Ef=(t,e)=>{if(!vf(t))return t;const n=t.currentLayerIndex,i=n-1,r=zn(i),s=zn(n),a=t.shapes.map((S,_)=>S.t===void 0?{...S,t:_-t.shapes.length}:S),o=a.filter(S=>Vl(S)===n),l=o.some(S=>S.isEraser||S.isDrawInside||S.isDrawBehind),c=`g${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,u=Wl(zn(n),zn(i),s),f=o.map(S=>{const _=Xl(S,zn(i),u);return l?{..._,group:[c,...S.group??[]]}:_}),d=a.flatMap(S=>{const _=Vl(S);return _===n?[]:_<n?[S]:[Xl(S,zn(_-1),Wl(zn(_),zn(_-1),s))]}),h=cr(t.layerRenderModes,n),g=cr(t.layerGradParams,n),x=cr(t.layerBrushSettings,n),p=Mn([...d,...f],i,x[i])||{thickness:t.currentBrushThickness,mode:t.brushMode},m=t.paletteApplyToAllSnapshot,y=t.postProcessing.focusTargetLayer,A={...t,shapes:[...d,...f],totalLayers:t.totalLayers-1,currentLayerIndex:i,isLayerSelected:!0,camera:{...t.camera,z:r,rotation:0},hiddenLayers:Yl(t.hiddenLayers,n),locked3DLayers:Yl(t.locked3DLayers,n),layerRenderModes:h,layerGradParams:g,layerBrushSettings:x,paletteApplyToAllSnapshot:m&&{layerRenderModes:cr(m.layerRenderModes,n),layerGradParams:cr(m.layerGradParams,n)},paletteMode:h[i]||"flat",currentBrushThickness:p.thickness,brushMode:p.mode,postProcessing:y>=n?{...t.postProcessing,focusTargetLayer:y-1}:t.postProcessing,isDirty:!0},{history:M,index:T}=e(A);return{...A,history:M,historyIndex:T}},ql=t=>Math.round(Math.abs(t.zIndex)/Ae),Pr=(t,e,n,i)=>{if(t.length===0)return[];const r=new Map;for(const a of n)r.set(a.id,ql(a));const s=new Set;for(const a of t){let o=!1;for(const l of e){if(ql(l)!==a)continue;const c=r.get(l.id);c!==void 0&&(s.add(c),o=!0)}!o&&a<i&&s.add(a)}return[...s].sort((a,o)=>a-o)},Zu=(t,e,n,i)=>t<0?t:Pr([t],e,n,i)[0]??-1,il=(t,e,n)=>t<0?t:n===1?t>=e?t+1:t:t===e?-1:t>e?t-1:t;function Ku(t,e,n){return e?(e.mode??t.mode)===t.mode?{format:e[n]}:{otherFormat:e[n]}:{}}function $u(t,e,n){const i=t.pointOfInterest,r=e?.[n==="before"?"after":"before"];return e&&i&&r&&i.x===r.x&&i.y===r.y&&i.z===r.z?{pointOfInterest:e[n]}:{}}function ft(t,e,n){let i=t.slice(0,e+1);return i.push(n),i.length>Gl&&(i=i.slice(i.length-Gl)),{history:i,index:i.length-1}}function pt(t){return{shapes:t.shapes,totalLayers:t.totalLayers,layerRenderModes:t.layerRenderModes,layerGradParams:t.layerGradParams,layerBrushSettings:t.layerBrushSettings[t.currentLayerIndex]?t.layerBrushSettings:{...t.layerBrushSettings,[t.currentLayerIndex]:{thickness:t.currentBrushThickness,mode:t.brushMode}},activePaletteId:t.activePaletteId}}function _i(t,e,n){const i=t.slice();return i[e]={...i[e],...n},i}function bf(t){if(t.historyIndex<=0)return t;const e=t.historyIndex-1,n=t.history[e],i=n.totalLayers!==t.totalLayers?Math.min(t.currentLayerIndex,n.totalLayers-1):t.currentLayerIndex,r=i*-Ae,s=n.shapes.some(l=>l.zIndex===r),a=qu(t,n),o=a[i]||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,shapes:n.shapes,totalLayers:n.totalLayers,currentLayerIndex:i,camera:{...t.camera,z:i*-Ae,rotation:0},layerRenderModes:n.layerRenderModes,paletteMode:n.layerRenderModes[i]||"flat",layerGradParams:n.layerGradParams,layerBrushSettings:a,activePaletteId:n.activePaletteId,palette:n.activePaletteId==="alternative"?ea:Nr,currentBrushThickness:o.thickness,brushMode:o.mode,hiddenLayers:Pr(t.hiddenLayers,t.shapes,n.shapes,n.totalLayers),locked3DLayers:Pr(t.locked3DLayers,t.shapes,n.shapes,n.totalLayers),postProcessing:{...t.postProcessing,focusTargetLayer:Zu(t.postProcessing.focusTargetLayer,t.shapes,n.shapes,n.totalLayers)},historyIndex:e,isDrawInside:s?t.isDrawInside:!1,isDrawBehind:s?t.isDrawBehind:!1,...Ku(t,t.history[t.historyIndex].formatChange,"before"),...$u(t,t.history[t.historyIndex].poiChange,"before"),isDirty:!0}}function Tf(t){if(t.historyIndex>=t.history.length-1)return t;const e=t.historyIndex+1,n=t.history[e],i=n.totalLayers!==t.totalLayers?Math.min(t.currentLayerIndex,n.totalLayers-1):t.currentLayerIndex,r=i*-Ae,s=n.shapes.some(l=>l.zIndex===r),a=qu(t,n),o=a[i]||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,shapes:n.shapes,totalLayers:n.totalLayers,currentLayerIndex:i,camera:{...t.camera,z:i*-Ae,rotation:0},layerRenderModes:n.layerRenderModes,paletteMode:n.layerRenderModes[i]||"flat",layerGradParams:n.layerGradParams,layerBrushSettings:a,activePaletteId:n.activePaletteId,palette:n.activePaletteId==="alternative"?ea:Nr,currentBrushThickness:o.thickness,brushMode:o.mode,hiddenLayers:Pr(t.hiddenLayers,t.shapes,n.shapes,n.totalLayers),locked3DLayers:Pr(t.locked3DLayers,t.shapes,n.shapes,n.totalLayers),postProcessing:{...t.postProcessing,focusTargetLayer:Zu(t.postProcessing.focusTargetLayer,t.shapes,n.shapes,n.totalLayers)},historyIndex:e,isDrawInside:s?t.isDrawInside:!1,isDrawBehind:s?t.isDrawBehind:!1,...Ku(t,n.formatChange,"after"),...$u(t,n.poiChange,"after"),isDirty:!0}}const Af={copy:{paper:"#f6f6f2",fibers:.08,paperTex:.1},recycled:{paper:"#e8e3d6",fibers:.45,paperTex:.3},fpink:{paper:"#ff8cc0",fibers:.1,paperTex:.12},fyellow:{paper:"#f8f05c",fibers:.1,paperTex:.12},fgreen:{paper:"#bdf274",fibers:.1,paperTex:.12},forange:{paper:"#ffaa5c",fibers:.1,paperTex:.12},blue:{paper:"#c6e0ef",fibers:.12,paperTex:.12}},wf=["copy","recycled","fpink","fyellow","fgreen","forange","blue"],Rf={water:{rows:[[["lemonYellow","#f2e34c"],["cadmiumYellow","#f5b400"],["cadmiumOrange","#f07a1f"],["cadmiumRed","#e03c31"],["quinRose","#e8709a"],["alizarin","#b0203a"],["dioxazine","#5b3a8e"],["ultramarine","#2d3fa8"]],[["cerulean","#2a86c0"],["permGreenLight","#78c25a"],["sapGreen","#5a7d2a"],["viridian","#2f8c7a"],["yellowOchre","#c99a3c"],["burntSienna","#a0522d"],["burntUmber","#6b4226"],["paynesGray","#4a5560"]]]}};Rf.water.rows.flat().filter(t=>t[0]!=="quinRose"&&t[0]!=="permGreenLight");const Pf={flyer:{mode:"line",dark:.55,toner:.85,gens:2,dirt:.55,hand:"none",paper:"copy"},zine:{mode:"line",dark:.5,gens:2,dirt:.4,hand:"marker",pal:"kit",n:3,sloppy:.55,paper:"copy"},water:{mode:"line",dark:.45,gens:1,dirt:.3,hand:"water",pal:"own",n:4,sloppy:.4,paper:"copy"},fluor:{mode:"line",dark:.55,gens:2,dirt:.45,hand:"none",paper:"fpink"},degen:{mode:"line",dark:.6,toner:.5,gens:5,dirt:.85,hand:"none",paper:"recycled"},photo:{mode:"photo",screenSize:.25,dark:.5,gens:1,dirt:.35,hand:"none",paper:"copy"},grain:{mode:"grain",dark:.6,gens:1,dirt:.4,screenSize:.37,hand:"none",paper:"copy"},munari:{mode:"line",dark:.5,gens:1,dirt:.3,hand:"none",paper:"copy",fine:{motion:10}},lid:{mode:"line",dark:.55,gens:2,dirt:.5,hand:"marker",pal:"kit",n:2,sloppy:.6,paper:"copy",fine:{lid:1}}},Lf=["flyer","zine","water","fluor","degen","photo","grain","munari","lid"],Zl=[0,15,45,75,90,135];function If(t){const e=typeof t=="number"&&Number.isFinite(t)?t:45;return Zl.reduce((n,i)=>{const r=Math.abs(i-e)-Math.abs(n-e);return r<0||r===0&&Math.abs(i-45)<Math.abs(n-45)?i:n},Zl[0])}const Df={hollow:[0,1],thr:[.3,.6],grain:[.02,.2],genSpread:[.01,.15],dust:[0,1.5],hairs:[0,1.5],scratch:[0,1.5],prints:[0,1.5],smear:[0,1.5],fog:[0,1.5],streak:[0,1.5],band:[0,1],lid:[0,1],motion:[0,30],lpi:[5,80],offset:[0,4],sloppy:[0,2],wobble:[0,1.2],cover:[.3,1],slop:[0,1.5],dry:[0,1],fast:[0,1],stroke:[1.5,10],strokeAng:[0,180],overlap:[.05,.5],strength:[.4,1.6],wobMm:[0,2.5],bloom:[0,1.5],gran:[0,1.5],dryB:[0,1],scanNoise:[0,1.5]},Ju=.3,Qu={style:"zine",gv:4,rv:2,mode:"line",screenSize:.35,scan:Ju,photoAng:45,dark:.5,toner:.75,gens:2,dirt:.4,hand:"marker",what:"auto",pal:"kit",n:3,over:{},box:[],sloppy:.55,paper:"copy",paperHex:"#f6f6f2",fillCover:.85,fillSeed:1,fine:{}},Zn=(t,e,n,i)=>typeof t=="number"&&Number.isFinite(t)?Math.min(n,Math.max(e,t)):i,ua=(t,e,n,i)=>Math.round(Zn(t,e,n,i)),bi=(t,e,n)=>e.includes(t)?t:n,Fs=t=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t),Cf=t=>Array.isArray(t)?t.filter(Fs).map(e=>e.toLowerCase()).slice(0,6):[];function Nf(t){const e={};if(t&&typeof t=="object")for(const[n,i]of Object.entries(t))Fs(n)&&Fs(i)&&(e[n.toLowerCase()]=i.toLowerCase());return e}function ju(t){const e=t&&typeof t=="object"?t:{},n=Qu,i={};if(e.fine&&typeof e.fine=="object")for(const[r,s]of Object.entries(e.fine)){const a=Df[r];a&&typeof s=="number"&&Number.isFinite(s)&&(i[r]=Math.min(a[1],Math.max(a[0],s)))}return{style:e.style===""?"":bi(e.style,Lf,n.style),gv:e.gv===4||!Object.keys(e).length?4:e.gv===3?3:0,rv:e.rv===2||!Object.keys(e).length?2:1,mode:bi(e.mode,["line","photo","grain"],n.mode),screenSize:Zn(e.screenSize,0,1,n.screenSize),scan:Zn(e.scan,0,1,n.scan),photoAng:If(e.photoAng),dark:Zn(e.dark,0,1,n.dark),toner:Zn(e.toner,0,1,n.toner),gens:ua(e.gens,1,6,n.gens),dirt:Zn(e.dirt,0,1,n.dirt),hand:bi(e.hand,["none","marker","water"],n.hand),what:bi(e.what,["auto","color","fill"],n.what),pal:bi(e.pal??(e.colors==="own"?"own":e.colors?"kit":void 0),["own","kit"],n.pal),n:ua(e.n,1,6,n.n),over:Nf(e.over),box:Cf(e.box??(e.what==="fill"?e.manual:void 0)),sloppy:Zn(e.sloppy,0,1,n.sloppy),paper:bi(e.paper,[...wf,"custom"],n.paper),paperHex:Fs(e.paperHex)?e.paperHex.toLowerCase():n.paperHex,fillCover:Zn(e.fillCover,.2,1,n.fillCover),fillSeed:ua(e.fillSeed,1,1e6,n.fillSeed),fine:i}}function Uf(t,e){const n=Pf[e],i=ju({...t,fine:{},toner:.75,over:{},what:"auto",gv:4,rv:2,photoAng:45,scan:Ju,...n,style:e});return i.paper!=="custom"&&(i.paperHex=Af[i.paper].paper),i}const Bs={wall:{type:1,hex:"#c9c6bf",tex:.75},wallw:{type:1,hex:"#ecebe6",tex:.6},dark:{type:1,hex:"#3d3c3a",tex:.6},card:{type:2,hex:"#c39d6c",tex:.75},canvas:{type:3,hex:"#efece4",tex:.6},wood:{type:4,hex:"#c9a37a",tex:.7},paper:{type:0,hex:"#f6f5f1",tex:.4}},Of=["wall","wallw","dark","card","canvas","wood","paper"],rl=t=>t==="custom"?.4:Bs[t].tex/1.5,Ff=.6/2.6,Bf={banksy:{mode:"tone",n:1,dark:.5,cut:.3,bridges:!1,load:.7,lift:.35,over:.25,drips:.12,splat:.05,sloppy:.25,accent:!1,cloud:"white",sup:"card"},canvas:{mode:"tone",n:1,dark:.5,cut:.25,bridges:!1,load:.75,lift:.15,over:.15,drips:0,splat:0,sloppy:.15,accent:!1,cloud:"none",sup:"canvas"},wall:{mode:"tone",n:1,dark:.5,cut:.35,bridges:!1,load:.75,lift:.55,over:.45,drips:.6,splat:.15,sloppy:.35,accent:!1,cloud:"none",sup:"wall"},layers:{mode:"tone",n:3,dark:.5,cut:.35,bridges:!1,load:.7,lift:.35,over:.3,drips:.25,splat:.1,sloppy:.45,accent:!1,cloud:"none",sup:"wallw"},accent:{mode:"tone",n:1,dark:.5,cut:.3,bridges:!1,load:.75,lift:.2,over:.2,drips:.05,splat:0,sloppy:.2,accent:!0,cloud:"none",sup:"paper"},color:{mode:"color",n:3,dark:.5,cut:.35,bridges:!1,load:.75,lift:.3,over:.3,drips:.3,splat:.2,sloppy:.4,accent:!1,cloud:"none",sup:"wallw"},street:{mode:"tone",n:2,dark:.55,cut:.4,bridges:!1,load:.65,lift:.85,over:.7,drips:.75,splat:.7,sloppy:.7,accent:!1,cloud:"color",cloudHex:"#16a3a3",sup:"wall"},bridges:{mode:"tone",n:1,dark:.5,cut:.2,bridges:!0,load:.8,lift:.25,over:.2,drips:.1,splat:0,sloppy:.2,accent:!1,cloud:"none",sup:"paper"}},kf=["banksy","canvas","wall","layers","accent","color","street","bridges"],ed={style:"banksy",mode:"tone",n:1,dark:.5,cut:.3,bridges:!1,load:.7,lift:.35,over:.25,drips:.12,splat:.05,sloppy:.25,colors:"spray",sg:2,manual:[],accent:!1,cloud:"white",cloudHex:"#16a3a3",sup:"card",supHex:"#c39d6c",supType:2,supTex:rl("card"),dropSize:Ff},$t=(t,e,n,i)=>typeof t=="number"&&Number.isFinite(t)?Math.min(n,Math.max(e,t)):i,ur=(t,e,n)=>e.includes(t)?t:n,da=t=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t);function td(t){const e=t&&typeof t=="object"?t:{},n=ed,i=ur(e.mode,["tone","color"],n.mode),r=ur(e.sup,[...Of,"custom"],n.sup);return{style:e.style===""?"":ur(e.style,kf,n.style),mode:i,n:Math.round($t(e.n,1,i==="color"?3:4,n.n)),dark:$t(e.dark,0,1,n.dark),cut:$t(e.cut,0,1,n.cut),bridges:typeof e.bridges=="boolean"?e.bridges:n.bridges,load:$t(e.load,0,1,n.load),lift:$t(e.lift,0,1,n.lift),over:$t(e.over,0,1,n.over),drips:$t(e.drips,0,1,n.drips),splat:$t(e.splat,0,1,n.splat),sloppy:$t(e.sloppy,0,1,n.sloppy),colors:ur(e.colors,["spray","own"],n.colors),sg:e.sg===2||!Object.keys(e).length?2:1,manual:Array.isArray(e.manual)?e.manual.filter(da).map(s=>s.toLowerCase()).slice(0,5):[],accent:typeof e.accent=="boolean"?e.accent:n.accent,cloud:ur(e.cloud,["none","white","color"],n.cloud),cloudHex:da(e.cloudHex)?e.cloudHex.toLowerCase():n.cloudHex,sup:r,supHex:da(e.supHex)?e.supHex.toLowerCase():r==="custom"?n.supHex:Bs[r].hex,supType:Math.round($t(e.supType,0,4,r==="custom"?n.supType:Bs[r].type)),supTex:$t(e.supTex,0,1,rl(r)),dropSize:$t(e.dropSize,0,1,n.dropSize)}}function zf(t,e){const n=td({...t,manual:[],colors:"spray",sg:2,...Bf[e],style:e});if(n.sup!=="custom"){const i=Bs[n.sup];n.supHex=i.hex,n.supType=i.type,n.supTex=rl(n.sup)}return n}const Gf=["white","natural","recycled","cream"],Hf=[0,4,6,8,12],Vf={inkSet:"own",maxInks:6,paper:"natural",screen:"grain",screenSize:.5,imperfection:.4,resolution:.7,reprintFps:0},sl={clean:{label:"Taller limpio",panel:{inkSet:"own",maxInks:6,paper:"white",screen:"grain",screenSize:.35,imperfection:.2,resolution:.85}},zine:{label:"Fanzine",panel:{inkSet:"dpal",maxInks:4,paper:"recycled",screen:"grain",screenSize:.65,imperfection:.75,resolution:.6}},lofi:{label:"Lo-fi",panel:{inkSet:"own",maxInks:4,paper:"natural",screen:"grain",screenSize:.8,imperfection:.55,resolution:.1}},cmyk:{label:"Cuatricromía",panel:{inkSet:"cmyk",maxInks:4,paper:"white",screen:"dots",screenSize:.45,imperfection:.45,resolution:.7}}},nd={...Vf,...sl.clean.panel,style:"clean",fullQuality:!1,technique:"riso",xerox:Qu,stencil:ed},ha=(t,e)=>typeof t=="number"&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):e,Ti=(t,e,n)=>e.includes(t)?t:n;function al(t){const e=t&&typeof t=="object"?t:{},n=nd,i=typeof e.maxInks=="number"&&Number.isFinite(e.maxInks)?Math.round(Math.min(8,Math.max(1,e.maxInks))):n.maxInks;return{style:Ti(e.style,Object.keys(sl),n.style),inkSet:Ti(e.inkSet,["own","cmyk","dpal"],n.inkSet),maxInks:i,paper:Ti(e.paper,Gf,n.paper),screen:Ti(e.screen,["grain","dots"],n.screen),screenSize:ha(e.screenSize,n.screenSize),imperfection:ha(e.imperfection,n.imperfection),resolution:ha(e.resolution,n.resolution),reprintFps:Ti(e.reprintFps,Hf,n.reprintFps),fullQuality:typeof e.fullQuality=="boolean"?e.fullQuality:n.fullQuality,technique:Ti(e.technique,["riso","xerox","stencil"],n.technique),xerox:ju(e.xerox),stencil:td(e.stencil)}}function Wf(t,e){return al({...t,...e,xerox:e.xerox?{...t.xerox,...e.xerox}:t.xerox,stencil:e.stencil?{...t.stencil,...e.stencil}:t.stencil})}function Xf(t,e){return t.technique==="stencil"?{...t,stencil:zf(t.stencil,e)}:t.technique==="xerox"?{...t,xerox:Uf(t.xerox,e)}:al({...t,...sl[e].panel,style:e})}const id="__UNTITLED__";function Or(t=null){return{projectId:crypto.randomUUID(),version:0,createdAt:new Date().toISOString(),updatedAt:null,derivedFrom:t}}function rd(t){if(!t||typeof t!="object")return null;const e=t;if(typeof e.projectId!="string"||e.projectId.length===0||e.projectId.length>64)return null;const n=i=>typeof i=="string"&&!Number.isNaN(Date.parse(i))?i:null;return{projectId:e.projectId,version:typeof e.version=="number"&&Number.isInteger(e.version)&&e.version>=0?e.version:0,createdAt:n(e.createdAt)??new Date().toISOString(),updatedAt:n(e.updatedAt),derivedFrom:typeof e.derivedFrom=="string"&&e.derivedFrom.length<=64?e.derivedFrom:null}}const sd="diorame-quickshape-enabled",Yf=()=>{try{return typeof window>"u"||window.localStorage?.getItem(sd)!=="false"}catch{return!0}},qf=t=>{try{window.localStorage.setItem(sd,String(t))}catch{}},ad="diorame-quickshape-perfect",Zf=()=>{try{return typeof window<"u"&&window.localStorage?.getItem(ad)==="true"}catch{return!1}},Kf=t=>{try{window.localStorage.setItem(ad,String(t))}catch{}},St={shapes:[],palette:Nr,activePaletteId:"primary",currentColorIndex:0,mode:"drawing",tool:"blob",textSession:{isActive:!1,x:0,y:0,content:"",font:"noir",align:"left"},cinematicType:"forward",camera:{x:0,y:0,z:0,rotation:0},currentLayerIndex:0,totalLayers:1,focalLength:800,viewZoomOffset:-600,drawingZoom:1,drawingPan:{x:0,y:0},flatFrameView:null,flatCamera:null,isDarkMode:!1,layerSpacingFactor:1,postProcessing:{grain:.5,vignette:.5,distortion:-.3,dof:.5,focusDist:800,focusTargetLayer:-1,focusSweep:0,focusSweepHold:3,chromaticAberration:.5,fog:.5,particles:.5,particleType:"circle",particleSize:1,wiggle:.5,glow:.5,riso:.5,pixelArtSize:4,pixelArtDepth:4,pixelArtDither:0,grungeIntensity:.5,superRiso:nd},postProcessingEnabled:{grain:!1,vignette:!1,distortion:!1,dof:!1,wiggle:!1,chromaticAberration:!1,fog:!1,particles:!1,glow:!1,riso:!1,pixelArt:!1,grunge:!1,superRiso:!1},fxMasterEnabled:!0,postProcessingSnapshot:null,history:[{shapes:[],totalLayers:1,layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},activePaletteId:"primary"}],historyIndex:0,exportRequest:null,isExporting:!1,hiddenLayers:[],locked3DLayers:[],isLayerSelected:!0,moveAllLayers:!1,isWelcomeModalOpen:!0,isOnboardingVisible:!0,isUIHidden:!1,isDrawing:!1,projectWasLoaded:!1,cinemaViewInitialized:!1,isSymmetryEnabled:!1,gridEnabled:typeof window<"u"&&window.localStorage?.getItem("diorame-grid-enabled")==="true",paletteMode:"flat",layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},pointOfInterest:null,orbitView:null,images:{},format:null,otherFormat:null,viewportSize:{w:0,h:0},cinematicSpeed:1,isDrawBehind:!1,isDrawInside:!1,isOrganicMode:!1,blobSmoothing:!1,quickShapeEnabled:Yf(),quickShapePerfect:Zf(),currentBrushThickness:25,brushThicknessBeforePreview:null,brushScaleGesture:null,brushScaleProportional:!0,gradParamsPendingCommit:!1,isHandheldEnabled:!1,handheldIntensity:"medium",brushMode:"tapered",projectName:id,projectMeta:Or(),paletteApplyToAllActive:!1,paletteApplyToAllSnapshot:null,isDirty:!1,soundsEnabled:!1,shouldFitToView:!1,isAnimationMode:!1,isAnimationPlaying:!1,animationFramerate:6,animationExportLoops:1,gifExportScale:1,isOnionSkinEnabled:!1,isAnimationFlatZ:!1,layerIndexBeforeAnimation:null,animationPlaybackMode:"loop",animationDirection:1},Hr={focalLength:3840,viewZoomOffset:-2500,layerSpacingFactor:1,cinematicType:"forward"},$f=t=>Kt/(Kt-t),Jf=(t,e)=>e?1:$f(t),Qf=(t,e)=>({x:t.x*e,y:t.y*e,w:t.w*e,h:t.h*e}),na=(t,e,n)=>Qf(t.rect,Jf(e,n)),jf=["A","16:9","4:3","4:5","1:1"],ep=.5,tp=3,Kl=1500,$l=.06,Jl=16,Ql=2e4,jl=2e4;function od(t,e){return t==="4:5"||t==="1:1"?"portrait":e}function np(t,e){const n=od(t,e),i=t==="A"?Math.SQRT2:t==="16:9"?16/9:t==="4:3"?4/3:t==="4:5"?5/4:1;return n==="landscape"?i:1/i}function ip(t,e,n){const i=Math.min(e*(1-2*$l)/t.w,n*(1-2*$l)/t.h),r=Math.min(tp,Math.max(ep,i)),s=l=>Math.max(-Kl,Math.min(Kl,l)),a=s(t.x+t.w/2),o=s(t.y+t.h/2);return{zoom:r,pan:{x:-a*r,y:-o*r}}}function ec(t){if(!t||typeof t!="object")return null;const e=t,n=e.type,i=n==="custom";if(!i&&!jf.includes(n))return null;const r=e.rect;if(!r||typeof r!="object")return null;const{x:s,y:a,w:o}=r;if(typeof s!="number"||typeof a!="number"||typeof o!="number"||![s,a,o].every(Number.isFinite)||o<Jl||o>Ql||i&&(typeof r.h!="number"||!Number.isFinite(r.h)))return null;const l=i?r.h>o?"portrait":"landscape":od(n,e.orientation==="landscape"?"landscape":"portrait"),c=i?r.h:o/np(n,l);return c<Jl||c>Ql||Math.abs(s)>jl||Math.abs(a)>jl?null:{type:n,orientation:l,rect:{x:s,y:a,w:o,h:c}}}const Qn=t=>t.mode==="cinematic"&&t.cinematicType==="flat",ol=t=>({x:0,y:0,z:t.currentLayerIndex*-Ae,rotation:0}),rp=(t,e,n)=>t&&e!==0&&!n,sp=(t,e,n,i,r,s,a)=>{if(!t)return{cx:s,cy:a,hx:s,hy:a};const o=na(t,e,n);return{cx:s+(o.x+o.w/2)*i+r.x,cy:a+(o.y+o.h/2)*i+r.y,hx:o.w/2*i,hy:o.h/2*i}},ia=t=>t.mode==="cinematic"&&!!t.format&&(!Qn(t)||!!t.flatFrameView);function ap(t){return Qn(t)&&t.flatFrameView?t.flatFrameView:{zoom:t.drawingZoom||1,pan:t.drawingPan||{x:0,y:0}}}function ld(t){if(!t.format)return null;const e=na(t.format,ol(t).z,t.isAnimationMode),{zoom:n,pan:i}=ap(t);return{x:e.x*n+i.x,y:e.y*n+i.y,w:e.w*n,h:e.h*n}}function cd(t){const e=ia(t)&&!Qn(t)?ld(t):null;return e?{x:-(e.x+e.w/2),y:-(e.y+e.h/2)}:null}function op(t,e){const n=ld({...t,flatFrameView:e});return{zoom:e.zoom,pan:{x:e.pan.x-(n.x+n.w/2),y:e.pan.y-(n.y+n.h/2)}}}function lp(t,e){const n=cd(t);return n&&e?{x:-n.x/e,y:-n.y/e}:null}const Vr=t=>typeof t=="number"&&Number.isFinite(t);function cp(t){const e=t;return e&&typeof e=="object"&&Vr(e.azimuth)&&Vr(e.elevation)&&Vr(e.panX)&&Vr(e.panY)?{azimuth:e.azimuth,elevation:e.elevation,panX:e.panX,panY:e.panY}:null}const up=1e7,tc=t=>typeof t=="number"&&Math.abs(t)<=up,dp=t=>!!t&&typeof t=="object"&&tc(t.x)&&tc(t.y),Es=t=>Array.isArray(t)&&t.every(dp),hp=t=>Array.isArray(t)?t.filter(e=>!!e&&typeof e=="object"&&Es(e.points)&&e.points.length>0&&Number.isFinite(e.zIndex)):[],Vi=t=>typeof t=="number"&&Number.isFinite(t),dr=(t,e,n,i)=>Vi(t)?Math.min(n,Math.max(e,t)):i,fp=t=>typeof t=="string"&&/^[#\w(),.%\s-]{1,64}$/.test(t)?t:"#000000";function pp(t){const n=Math.min(sr-1,Math.round(Math.abs(t/Ae)))*-Ae||0;return t===n?t:n}function nc(t,e){const n={...t};for(const[i,r]of Object.entries(e))typeof r=="number"&&!Vi(n[i])&&(n[i]=r);return n}function mp(t){const e=(n,i)=>{n in t&&!i(t[n])&&delete t[n]};e("text",n=>typeof n=="string"),e("fontSize",n=>Vi(n)&&n>0&&n<=1e5),e("rotation",Vi),e("brushThickness",n=>Vi(n)&&n>0),e("textMatrix",n=>Array.isArray(n)&&n.length===4&&n.every(i=>Vi(i)&&Math.abs(i)<=1e4)&&Math.abs(n[0]*n[3]-n[1]*n[2])>1e-12)}const gp={click:"/sounds/ui-click.mp3",success:"/sounds/ui-success.mp3",brushStroke:["/sounds/ui-brush-stroke.mp3","/sounds/ui-brush-stroke-2.mp3","/sounds/ui-brush-stroke-3.mp3","/sounds/ui-brush-stroke-4.mp3","/sounds/ui-brush-stroke-5.mp3","/sounds/ui-brush-stroke-6.mp3"],modeSwitch:"/sounds/ui-mode-switch.mp3"},_p={click:.5,success:.6,brushStroke:.3,modeSwitch:.5},fa=new Map,ic=new Map;let ud=!1;function xp(t){ud=t}function yp(t,e){if(e===1)return 0;const n=ic.get(t)??-1;let i;return n===-1?i=Math.floor(Math.random()*e):(i=Math.floor(Math.random()*(e-1)),i>=n&&i++),ic.set(t,i),i}function Sp(t){if(typeof window>"u")return null;const e=fa.get(t);if(e)return e;try{const n=gp[t],i=_p[t];if(Array.isArray(n)){const r=n.map(s=>{const a=new Audio(s);return a.preload="auto",a.volume=i,a});return fa.set(t,r),r}else{const r=new Audio(n);return r.preload="auto",r.volume=i,fa.set(t,r),r}}catch(n){return console.warn(`[sound] failed to create audio for ${t}:`,n),null}}function Dt(t){if(!ud)return;const e=Sp(t);if(!e)return;let n;if(Array.isArray(e)){const i=yp(t,e.length);n=e[i]}else n=e;try{n.currentTime=0;const i=n.play();i&&i.catch(()=>{})}catch{}}const Mp="diorame-sounds-enabled";function vp(t){try{localStorage.setItem(Mp,String(t))}catch{}}function Ep(t){if(t.currentLayerIndex<t.totalLayers-1){const e=t.currentLayerIndex+1,n=e*-Ae,i=t.shapes.some(s=>s.zIndex===n),r=Mn(t.shapes,e,t.layerBrushSettings[e])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:e,isLayerSelected:!0,camera:{...t.camera,z:n,rotation:0},isDrawInside:i?t.isDrawInside:!1,isDrawBehind:i?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[e]||"flat",currentBrushThickness:r.thickness,brushMode:r.mode}}else if(t.totalLayers<sr){const e=t.currentLayerIndex+1,n=e*-Ae,i=t.layerRenderModes[t.currentLayerIndex]??"flat",r=t.layerGradParams[t.currentLayerIndex]??It,s=t.paletteApplyToAllActive?i:"flat",a=t.paletteApplyToAllActive?{...t.layerRenderModes,[e]:i}:t.layerRenderModes,o=t.paletteApplyToAllActive?{...t.layerGradParams,[e]:{...r}}:t.layerGradParams,l=t.paletteApplyToAllActive&&t.paletteApplyToAllSnapshot?{layerRenderModes:{...t.paletteApplyToAllSnapshot.layerRenderModes,[e]:"flat"},layerGradParams:{...t.paletteApplyToAllSnapshot.layerGradParams,[e]:{...It}}}:t.paletteApplyToAllSnapshot,c={...t,currentLayerIndex:e,isLayerSelected:!0,totalLayers:t.totalLayers+1,camera:{...t.camera,z:n,rotation:0},isDrawInside:!1,isDrawBehind:!1,paletteMode:s,layerRenderModes:a,layerGradParams:o,paletteApplyToAllSnapshot:l,currentBrushThickness:t.currentBrushThickness,brushMode:t.brushMode,layerBrushSettings:{...t.layerBrushSettings,[e]:{thickness:t.currentBrushThickness,mode:t.brushMode}},isDirty:!0},{history:u,index:f}=ft(t.history,t.historyIndex,pt(c));return{...c,history:u,historyIndex:f}}return t}function bp(t){if(t.currentLayerIndex>0){const e=t.currentLayerIndex-1,n=e*-Ae,i=t.shapes.some(s=>s.zIndex===n),r=Mn(t.shapes,e,t.layerBrushSettings[e])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:e,isLayerSelected:!0,camera:{...t.camera,z:n,rotation:0},isDrawInside:i?t.isDrawInside:!1,isDrawBehind:i?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[e]||"flat",currentBrushThickness:r.thickness,brushMode:r.mode}}return t}function dd(t){if(t.totalLayers>=sr)return t;const e=t.currentLayerIndex+1,n=e*-Ae,i=t.shapes.map(m=>m.zIndex<=n?{...m,zIndex:m.zIndex-Ae}:m),r=t.hiddenLayers.map(m=>m>=e?m+1:m),s=t.locked3DLayers.map(m=>m>=e?m+1:m),a={...t.layerRenderModes},o={...t.layerGradParams},l={...t.layerBrushSettings};for(let m=t.totalLayers-1;m>=e;m--)a[m+1]=a[m],o[m+1]=o[m],l[m+1]=l[m];const c=t.layerRenderModes[t.currentLayerIndex]??"flat",u=t.layerGradParams[t.currentLayerIndex]??It,f=t.paletteApplyToAllActive?c:"flat",d=t.paletteApplyToAllActive?u:It;a[e]=f,o[e]={...d},l[e]={thickness:t.currentBrushThickness,mode:t.brushMode};let h=t.paletteApplyToAllSnapshot;if(t.paletteApplyToAllActive&&t.paletteApplyToAllSnapshot){const m={...t.paletteApplyToAllSnapshot.layerRenderModes},y={...t.paletteApplyToAllSnapshot.layerGradParams};for(let A=t.totalLayers-1;A>=e;A--)m[A+1]=m[A],y[A+1]=y[A];m[e]="flat",y[e]={...It},h={layerRenderModes:m,layerGradParams:y}}const g={...t,shapes:i,totalLayers:t.totalLayers+1,currentLayerIndex:e,camera:{...t.camera,z:n,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:il(t.postProcessing.focusTargetLayer,e,1)},hiddenLayers:r,locked3DLayers:s,layerRenderModes:a,layerGradParams:o,layerBrushSettings:l,paletteApplyToAllSnapshot:h,isDrawInside:!1,isDrawBehind:!1,paletteMode:f,currentBrushThickness:t.currentBrushThickness,brushMode:t.brushMode,isDirty:!0},{history:x,index:p}=ft(t.history,t.historyIndex,pt(g));return{...g,history:x,historyIndex:p}}function Tp(t,e){return t.isLayerSelected===e.payload?t:{...t,isLayerSelected:e.payload}}function Ap(t,e){const n=e.payload;if(n===t.currentLayerIndex)return t.moveAllLayers?{...t,moveAllLayers:!1}:t;if(n<0||n>=t.totalLayers)return t;Dt("click");const i=n*-Ae,r=t.shapes.some(a=>a.zIndex===i),s=Mn(t.shapes,n,t.layerBrushSettings[n])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:n,isLayerSelected:!0,camera:{...t.camera,z:i,rotation:0},isDrawInside:r?t.isDrawInside:!1,isDrawBehind:r?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[n]||"flat",currentBrushThickness:s.thickness,brushMode:s.mode}}function wp(t){if(t.totalLayers<=1)return t;const e=t.currentLayerIndex,n=e*-Ae;let i=t.shapes.filter(g=>g.zIndex!==n);for(let g=e+1;g<t.totalLayers;g++){const x=g*-Ae,p=(g-1)*-Ae;i=i.map(m=>m.zIndex===x?{...m,zIndex:p}:m)}const r=t.hiddenLayers.filter(g=>g!==e).map(g=>g>e?g-1:g),s=t.locked3DLayers.filter(g=>g!==e).map(g=>g>e?g-1:g),a={...t.layerRenderModes},o={...t.layerGradParams},l={...t.layerBrushSettings};for(let g=e;g<t.totalLayers-1;g++)a[g]=a[g+1],o[g]=o[g+1],l[g]=l[g+1];delete a[t.totalLayers-1],delete o[t.totalLayers-1],delete l[t.totalLayers-1];const c=Math.min(t.currentLayerIndex,t.totalLayers-2),u=l[c]||{thickness:t.currentBrushThickness,mode:t.brushMode},f={...t,shapes:i,totalLayers:t.totalLayers-1,currentLayerIndex:c,camera:{...t.camera,z:c*-Ae,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:il(t.postProcessing.focusTargetLayer,e,-1)},hiddenLayers:r,locked3DLayers:s,layerRenderModes:a,layerGradParams:o,layerBrushSettings:l,paletteMode:a[c]||"flat",currentBrushThickness:u.thickness,brushMode:u.mode,isDirty:!0},{history:d,index:h}=ft(t.history,t.historyIndex,pt(f));return{...f,history:d,historyIndex:h}}function Rp(t,e){Dt("click");const n=e.payload,i=t.hiddenLayers.includes(n);return{...t,hiddenLayers:i?t.hiddenLayers.filter(r=>r!==n):[...t.hiddenLayers,n],isDirty:!0}}function Pp(t,e){Dt("click");const n=e.payload,i=t.locked3DLayers.includes(n);return{...t,locked3DLayers:i?t.locked3DLayers.filter(r=>r!==n):[...t.locked3DLayers,n],isDirty:!0}}const Lp=t=>!t.shapes.some(e=>e.zIndex===t.currentLayerIndex*-Ae)||t.totalLayers<sr;function hd(t,e,n){if(!n.image||!Lp(t))return t;const r=!t.shapes.some(a=>a.zIndex===t.currentLayerIndex*-Ae)?t:dd({...t,currentLayerIndex:t.totalLayers-1}),s=[...r.shapes,{...n,zIndex:r.currentLayerIndex*-Ae||0,t:Date.now()}];return{...r,shapes:s,images:{...r.images,[n.image.id]:e}}}function fd(t,e){if(e===t)return t;const{history:n,index:i}=ft(t.history,t.historyIndex,pt(e));return{...e,history:n,historyIndex:i,isLayerSelected:!0,isDirty:!0}}function Ip(t,e){return fd(t,hd(t,e.payload.asset,e.payload.shape))}function Dp(t,e){let n=t;for(const{asset:i,shape:r}of e.payload.items)n=hd(n,i,r);return fd(t,n)}function Cp(t,e){const{shapeId:n,id:i,asset:r,inks:s,points:a}=e.payload;if(!t.shapes.some(f=>f.id===n&&f.type==="image"))return t;const o=a&&a.length===4?a:null,l=t.shapes.map(f=>f.id===n?{...f,color:s[0]?.[0]??f.color,image:{id:i,inks:s},...o?{points:o}:{}}:f),{history:c,index:u}=ft(t.history,t.historyIndex,pt({...t,shapes:l}));return{...t,shapes:l,images:{...t.images,[i]:r},history:c,historyIndex:u,isDirty:!0}}const Np=t=>!!t&&typeof t=="object"&&typeof t.src=="string"&&/^data:image\/(png|jpeg|webp);base64,/.test(t.src)&&Number.isFinite(t.w)&&t.w>0&&Number.isFinite(t.h)&&t.h>0,Up=t=>Array.isArray(t)&&t.every(e=>Array.isArray(e)&&e.length===2&&typeof e[0]=="string"&&/^#[0-9a-f]{6}$/i.test(e[0])&&Number.isFinite(e[1])&&e[1]>=0),Op=Jh*4;function Fp(t,e){const n=e&&typeof e=="object"&&!Array.isArray(e)?e:{},i={},r=t.filter(s=>{if(s.type!=="image")return!0;const a=s.image?.id,o=typeof a=="string"?n[a]:void 0;return!a||s.points.length!==4||!Up(s.image.inks)||!Np(o)||!i[a]&&Object.keys(i).length>=Op?!1:(i[a]={src:o.src,w:o.w,h:o.h},!0)});return{shapes:r.length===t.length?t:r,images:i}}function Bp(t,e){const n=e.payload.postProcessing||{},i=nc({...St.postProcessing,...n},St.postProcessing);delete i.risoInkBlend,i.superRiso=al(n.superRiso);const r=e.payload.postProcessingEnabled||{},s={...St.postProcessingEnabled,...r,grunge:r.grunge??r.grungeOverlay??!1};delete s.grungeOverlay,typeof s.superRiso!="boolean"&&(s.superRiso=St.postProcessingEnabled.superRiso);const a=e.payload.postProcessingSnapshot;let o=null;if(e.payload.fxMasterEnabled===!1&&a&&typeof a=="object"&&!Array.isArray(a)){const we=Object.fromEntries(Object.keys(St.postProcessingEnabled).map(Re=>[Re,a[Re]===!0]));Object.values(we).some(Re=>Re)&&(o=we)}const l=e.payload.layerRenderModes,c=Object.fromEntries(Object.entries(l&&typeof l=="object"?l:{}).filter(([we,Re])=>/^\d+$/.test(we)&&(Re==="flat"||Re==="grad"))),u=e.payload.layerGradParams||{},f=Object.fromEntries(Object.entries(u).map(([we,Re])=>[we,nc({...It,...Re},It)])),d=e.payload.activePaletteId==="alternative"?"alternative":"primary",h=d==="alternative"?ea:Nr,x=hp(e.payload.shapes).map(we=>{const Re=we.brushMode??we.lineMode,Te=we.brushThickness??we.lineThickness,{lineMode:ze,lineThickness:Ve,...Qe}=we,Oe={...Qe};return Re!==void 0&&(Oe.brushMode=Re),Te!==void 0&&(Oe.brushThickness=Te),Oe.color=fp(Oe.color),Oe.zIndex=pp(Oe.zIndex),mp(Oe),"t"in Oe&&!(typeof Oe.t=="number"&&Number.isFinite(Oe.t))&&delete Oe.t,Oe.originalPoints!=null&&!Es(Oe.originalPoints)&&delete Oe.originalPoints,Oe.eraserPolygon!=null&&!Es(Oe.eraserPolygon)&&delete Oe.eraserPolygon,Oe}),{shapes:p,images:m}=Fp(x,e.payload.images),y=Math.floor(dr(e.payload.totalLayers,1,sr,1)),A=we=>Array.isArray(we)?[...new Set(we.filter(Re=>Number.isInteger(Re)&&Re>=0&&Re<y))]:[],M=A(e.payload.hiddenLayers),T=A(e.payload.locked3DLayers),S=e.payload.layerBrushSettings,_=Object.fromEntries(Object.entries(S&&typeof S=="object"?S:{}).filter(([we,Re])=>/^\d+$/.test(we)&&Number(we)<y&&!!Re&&typeof Re=="object"&&Number.isFinite(Re.thickness)&&Re.thickness>0&&["tapered","uniform","ink"].includes(Re.mode)).map(([we,Re])=>[we,Object.fromEntries(Object.entries(Re).filter(([Te])=>Te==="thickness"||Te==="mode"))])),b="brushMode"in e.payload||"currentBrushThickness"in e.payload;let w=e.payload.tool;b||(w==="brush"?w="blob":w==="line"&&(w="brush"));const P=typeof w=="string"&&["blob","eraser","brush","move","text"].includes(w)?w:"blob",I=e.payload.brushMode??e.payload.lineMode,D=typeof I=="string"&&["tapered","uniform","ink"].includes(I)?I:"tapered",L=typeof e.payload.currentBrushThickness=="number"&&e.payload.currentBrushThickness>0?e.payload.currentBrushThickness:typeof e.payload.currentLineThickness=="number"&&e.payload.currentLineThickness>0?e.payload.currentLineThickness:25,N=Mn(p,0,_[0]),U=N?.thickness??Math.min(Math.max(L,Hu),Vu),G=typeof e.payload.isDarkMode=="boolean"?e.payload.isDarkMode:St.isDarkMode,F=typeof e.payload.cinematicType=="string"&&["flat","forward","spiral","yoyo","pulse","twist","arc","crane","truck","orbit","zoom","storytelling"].includes(e.payload.cinematicType)?e.payload.cinematicType:Hr.cinematicType,Y=typeof e.payload.projectName=="string"?e.payload.projectName.slice(0,100):St.projectName,V=Y==="Untitled Project"?id:Y,q=dr(e.payload.focalLength,1,1e6,Hr.focalLength),ie=dr(e.payload.viewZoomOffset,-1e6,1e6,Hr.viewZoomOffset),te=dr(e.payload.layerSpacingFactor,-100,100,Hr.layerSpacingFactor),be=dr(e.payload.cinematicSpeed,-100,100,St.cinematicSpeed),B=typeof e.payload.isHandheldEnabled=="boolean"?e.payload.isHandheldEnabled:St.isHandheldEnabled,K=typeof e.payload.handheldIntensity=="string"&&["low","medium","high"].includes(e.payload.handheldIntensity)?e.payload.handheldIntensity:St.handheldIntensity,ee=typeof e.payload.fxMasterEnabled=="boolean"?e.payload.fxMasterEnabled:!0,oe=typeof e.payload.paletteApplyToAllActive=="boolean"?e.payload.paletteApplyToAllActive:!1,ne=e.payload.paletteApplyToAllSnapshot&&typeof e.payload.paletteApplyToAllSnapshot=="object"?e.payload.paletteApplyToAllSnapshot:null,ce=e.payload.pointOfInterest,Ie=ce&&typeof ce=="object"&&Es([ce])&&Number.isFinite(ce.z)?{x:ce.x,y:ce.y,z:ce.z}:null,Pe={shapes:p,totalLayers:y,layerRenderModes:c,layerGradParams:f,layerBrushSettings:_,activePaletteId:d};return{...t,shapes:p,totalLayers:y,isDarkMode:G,cinematicType:F,projectName:V,projectMeta:rd(e.payload.meta)??Or(),postProcessing:i,postProcessingEnabled:o?Object.fromEntries(Object.keys(s).map(we=>[we,!1])):s,fxMasterEnabled:o?!1:ee,postProcessingSnapshot:o,history:[Pe],historyIndex:0,camera:{x:0,y:0,z:0,rotation:0},currentLayerIndex:0,mode:"drawing",tool:P,hiddenLayers:M,locked3DLayers:T,isLayerSelected:!0,moveAllLayers:!1,drawingZoom:1,drawingPan:{x:0,y:0},flatFrameView:null,flatCamera:null,layerRenderModes:c,layerGradParams:f,layerBrushSettings:_,paletteMode:c[0]||"flat",currentBrushThickness:U,brushMode:N?.mode??D,activePaletteId:d,palette:h,focalLength:q,viewZoomOffset:ie,layerSpacingFactor:te,cinematicSpeed:be,isHandheldEnabled:B,handheldIntensity:K,shouldFitToView:!0,isDrawing:!1,paletteApplyToAllActive:oe,paletteApplyToAllSnapshot:ne,pointOfInterest:Ie,orbitView:cp(e.payload.orbitView),format:ec(e.payload.format),otherFormat:ec("cinemaFormat"in e.payload?e.payload.cinemaFormat:e.payload.format),images:m,isDirty:!1,projectWasLoaded:!0,cinemaViewInitialized:!0}}const Qi=(t,e)=>t.zIndex===e&&!!t.originalPoints&&t.originalPoints.length>0,ra=(t,e,n)=>{const i=e==="ink"?t.inkSeed??Xu(t.originalPoints):t.inkSeed,r={...t,brushThickness:n,brushMode:e,points:xf(e,t.originalPoints,n,i,t.inkMirrored)};return i===void 0?r:{...r,inkSeed:i}};function kp(t,e){const n=e.payload,i=t.currentLayerIndex,r=t.layerBrushSettings[i]||{mode:t.brushMode,thickness:t.currentBrushThickness},s={...t.layerBrushSettings,[i]:{...r,thickness:n}},a=i*-Ae,o=t.shapes.map(l=>Qi(l,a)?ra(l,l.brushMode||r.mode,n):l);return{...t,currentBrushThickness:n,layerBrushSettings:s,shapes:o}}function zp(t,e){const n=e.payload,i=t.currentLayerIndex,r=t.layerBrushSettings[i]||{mode:t.brushMode,thickness:t.currentBrushThickness},s={...t.layerBrushSettings,[i]:{...r,thickness:n}},a=i*-Ae,o=t.shapes.map(l=>Qi(l,a)?ra(l,l.brushMode||r.mode,n):l);return{...t,currentBrushThickness:n,layerBrushSettings:s,brushThicknessBeforePreview:t.brushThicknessBeforePreview||t.shapes,shapes:o}}function Gp(t,e){const n=t.currentLayerIndex,i=t.brushThicknessBeforePreview||t.shapes,r=t.layerBrushSettings[n]||{mode:t.brushMode,thickness:t.currentBrushThickness},s=t.brushScaleGesture?.baseThickness??r.thickness,{kMin:a,kMax:o}=Mf(i,n),l=Math.min(o,Math.max(a,e.payload)),c=s*l,u=n*-Ae,f=i.map(d=>Qi(d,u)?ra(d,d.brushMode||r.mode,(d.brushThickness??s)*l):d);return{...t,currentBrushThickness:c,layerBrushSettings:{...t.layerBrushSettings,[n]:{...r,thickness:c}},brushThicknessBeforePreview:i,brushScaleGesture:{baseThickness:s,k:l},shapes:f}}function Hp(t,e){return{...t,brushScaleProportional:e.payload}}function Vp(t){t.brushScaleGesture&&(t={...t,brushScaleGesture:null});const e=t.brushThicknessBeforePreview;if(e){const n=t.currentLayerIndex*-Ae;if(t.shapes.some(r=>Qi(r,n))){if(t.shapes.length===e.length&&t.shapes.every((o,l)=>o.brushThickness===e[l].brushThickness))return{...t,shapes:e,brushThicknessBeforePreview:null};const{history:s,index:a}=ft(t.history,t.historyIndex,pt(t));return{...t,brushThicknessBeforePreview:null,history:s,historyIndex:a,isDirty:!0}}}return{...t,brushThicknessBeforePreview:null,isDirty:t.isDirty||e!==null,history:_i(t.history,t.historyIndex,{layerBrushSettings:t.layerBrushSettings})}}function Wp(t,e){const n=e.payload,i=t.currentLayerIndex,r=t.layerBrushSettings[i]||{mode:t.brushMode,thickness:t.currentBrushThickness},s={...t.layerBrushSettings,[i]:{...r,mode:n}},a=r.thickness,o=i*-Ae;if(!t.shapes.some(d=>Qi(d,o)))return{...t,brushMode:n,layerBrushSettings:s,history:_i(t.history,t.historyIndex,{layerBrushSettings:s}),isDirty:!0};const c=t.shapes.map(d=>Qi(d,o)?ra(d,n,d.brushThickness??a):d),{history:u,index:f}=ft(t.history,t.historyIndex,pt({...t,shapes:c,layerBrushSettings:s}));return{...t,brushMode:n,layerBrushSettings:s,shapes:c,history:u,historyIndex:f,isDirty:!0}}function Xp(t,e){const{layerIndex:n,deltaX:i,deltaY:r}=e.payload;if(!t.shapes.some(l=>l.zIndex===n*-Ae))return t;const s=t.shapes.map(l=>{if(l.zIndex===n*-Ae){const c=Jn(l),u={...c,points:c.points.map(f=>({x:f.x+i,y:f.y+r,pressure:f.pressure}))};return c.originalPoints&&(u.originalPoints=c.originalPoints.map(f=>({x:f.x+i,y:f.y+r,pressure:f.pressure}))),c.eraserPolygon&&(u.eraserPolygon=c.eraserPolygon.map(f=>({x:f.x+i,y:f.y+r,pressure:f.pressure}))),u}return l}),{history:a,index:o}=ft(t.history,t.historyIndex,pt({...t,shapes:s}));return{...t,shapes:s,history:a,historyIndex:o,isDirty:!0}}function to(t,e){const{rotation:n,scale:i,dx:r,dy:s,centerX:a,centerY:o}=e,l=Math.sin(n),c=Math.cos(n),u=Jn(t),f=e.scaleX!==void 0||e.scaleY!==void 0,d=f?Math.max(.01,e.scaleX??i):i,h=f?Math.max(.01,e.scaleY??i):i,g=u.type==="text"?nl(u,{rotation:n,scale:i,sx:d,sy:h,nonUniform:f}):{},x=m=>{const y=m.x-a,A=m.y-o,M=(y*c-A*l)*d,T=(y*l+A*c)*h;return{x:M+a+r,y:T+o+s,pressure:m.pressure}},p={...u,...g,points:u.points.map(x)};return u.originalPoints&&(p.originalPoints=u.originalPoints.map(x)),u.eraserPolygon&&(p.eraserPolygon=u.eraserPolygon.map(x)),u.brushThickness!==void 0&&(p.brushThickness=u.brushThickness*(f?Math.sqrt(Math.abs(d*h)):Math.abs(i))),p}function Yp(t,e){const{layerIndex:n,transform:i}=e.payload;if(!t.shapes.some(u=>u.zIndex===n*-Ae))return t;const r=t.shapes.map(u=>u.zIndex===n*-Ae?to(u,i):u),s=Mn(r,n,t.layerBrushSettings[n]),a=s?{...t.layerBrushSettings,[n]:s}:t.layerBrushSettings,o=s&&n===t.currentLayerIndex?{currentBrushThickness:s.thickness,brushMode:s.mode}:{},{history:l,index:c}=ft(t.history,t.historyIndex,pt({...t,shapes:r,layerBrushSettings:a}));return{...t,shapes:r,layerBrushSettings:a,...o,history:l,historyIndex:c,isDirty:!0}}function pd(t,e,n,i){const r=Jn(t),s=l=>e==="horizontal"?{...l,x:2*n-l.x}:{...l,y:2*i-l.y},a=r.type==="text"?hf(r,e):{},o={...r,...a,points:r.points.map(s)};return r.inkSeed!==void 0&&(r.inkMirrored?delete o.inkMirrored:o.inkMirrored=!0),r.originalPoints&&(o.originalPoints=r.originalPoints.map(s)),r.eraserPolygon&&(o.eraserPolygon=r.eraserPolygon.map(s)),o}function qp(t,e){const{layerIndex:n,direction:i,centerX:r,centerY:s}=e.payload,a=n*-Ae,o=t.shapes.map(u=>u.zIndex===a?pd(u,i,r,s):u),{history:l,index:c}=ft(t.history,t.historyIndex,pt({...t,shapes:o}));return{...t,shapes:o,history:l,historyIndex:c,isDirty:!0}}function md(t,e){return t.isAnimationMode&&!t.locked3DLayers.includes(Math.round(Math.abs(e/Ae)))?1:Kt/(Kt+e+t.currentLayerIndex*Ae)}const gd=(t,e)=>({...t,centerX:t.centerX/e,centerY:t.centerY/e,dx:t.dx/e,dy:t.dy/e});function _d(t,e,n,i=1){if(t.shapes.length===0)return t;const r=new Map,s=x=>{let p=r.get(x);return p===void 0&&r.set(x,p=md(t,x)),p},a=t.shapes.map(x=>e(x,s(x.zIndex))),o={...t.layerBrushSettings};for(let x=0;x<t.totalLayers;x++){if(!Hl(a,x))continue;const p=o[x],m=Mn(a,x,p&&{...p,thickness:p.thickness*i});m&&(o[x]=m)}const l=Hl(a,t.currentLayerIndex)?o[t.currentLayerIndex]:void 0,c=t.pointOfInterest,u=c&&{...c,...n(c.x,c.y,s(c.z))},f={...t,shapes:a,layerBrushSettings:o,pointOfInterest:u,isDirty:!0,...l?{currentBrushThickness:l.thickness,brushMode:l.mode}:{}},d=pt(f);c&&(d.poiChange={before:c,after:u});const{history:h,index:g}=ft(t.history,t.historyIndex,d);return{...f,history:h,historyIndex:g}}function Zp(t,e){const n=e.payload,i=new Map,r=o=>{let l=i.get(o);return l||i.set(o,l=gd(n,o)),l},a=n.scaleX!==void 0||n.scaleY!==void 0?Math.sqrt(Math.abs(Math.max(.01,n.scaleX??n.scale)*Math.max(.01,n.scaleY??n.scale))):Math.abs(n.scale);return _d(t,(o,l)=>to(o,r(l)),(o,l,c)=>{const[u]=to({id:"",points:[{x:o,y:l}],color:"",zIndex:0},r(c)).points;return{x:u.x,y:u.y}},a)}function Kp(t,e){const{direction:n,centerX:i,centerY:r}=e.payload;return _d(t,(s,a)=>pd(s,n,i/a,r/a),(s,a,o)=>n==="horizontal"?{x:2*i/o-s,y:a}:{x:s,y:2*r/o-a})}function $p(t,e){return{...t,moveAllLayers:e.payload,isLayerSelected:!0}}function Jp(t,e){return e.moveAllLayers?e.tool==="move"&&e.currentLayerIndex===t.currentLayerIndex&&e.totalLayers===t.totalLayers&&e.projectMeta.projectId===t.projectMeta.projectId?e:{...e,moveAllLayers:!1}:e}function Qp(t,e){const{fromIndex:n,toIndex:i}=e.payload;if(n===i)return t;const r=n*-Ae,s=i*-Ae,a=t.shapes.map(S=>S.zIndex===r?{...S,zIndex:s}:S.zIndex===s?{...S,zIndex:r}:S),o=t.hiddenLayers.map(S=>S===n?i:S===i?n:S),l=t.locked3DLayers.map(S=>S===n?i:S===i?n:S),c={...t.layerRenderModes},u=c[n],f=c[i];c[n]=f,c[i]=u;const d={...t.layerGradParams},h=d[n],g=d[i];d[n]=g,d[i]=h;const x={...t.layerBrushSettings},p=x[n],m=x[i];x[n]=m,x[i]=p;let y=t.currentLayerIndex;t.currentLayerIndex===n?y=i:t.currentLayerIndex===i&&(y=n);const A={...t,shapes:a,currentLayerIndex:y,camera:{...t.camera,z:y*-Ae,rotation:0},hiddenLayers:o,locked3DLayers:l,layerRenderModes:c,layerGradParams:d,layerBrushSettings:x},{history:M,index:T}=ft(t.history,t.historyIndex,pt(A));return{...A,history:M,historyIndex:T,isDirty:!0}}function jp(t,e){const{fromIndex:n,toIndex:i}=e.payload;if(n===i||n<0||n>=t.totalLayers||i<0||i>=t.totalLayers)return t;const r=y=>{if(y===n)return i;if(n<i){if(y>n&&y<=i)return y-1}else if(y>=i&&y<n)return y+1;return y},s=t.shapes.map(y=>{const A=Math.round(y.zIndex/-Ae),M=r(A);return M===A?y:{...y,zIndex:M*-Ae}}),a=t.hiddenLayers.map(r),o=t.locked3DLayers.map(r),l=y=>{const A={};for(let M=0;M<t.totalLayers;M++)y[M]!==void 0&&(A[r(M)]=y[M]);return A},c=l(t.layerRenderModes),u=l(t.layerGradParams),f=l(t.layerBrushSettings),d=r(t.currentLayerIndex),h=t.postProcessing.focusTargetLayer,g=typeof h=="number"&&h>=0?r(h):h,x={...t,shapes:s,hiddenLayers:a,locked3DLayers:o,layerRenderModes:c,layerGradParams:u,layerBrushSettings:f,currentLayerIndex:d,camera:{...t.camera,z:d*-Ae,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:g}},{history:p,index:m}=ft(t.history,t.historyIndex,pt(x));return{...x,history:p,historyIndex:m,isDirty:!0}}function em(t,e){const n=e.payload;if(t.totalLayers>=sr)return t;const i=n*-Ae,r=n+1,s=r*-Ae,a=t.shapes.map(M=>M.zIndex<=s?{...M,zIndex:M.zIndex-Ae}:M),o=t.shapes.filter(M=>M.zIndex===i),l=Date.now(),c=o.map(M=>({...M,id:Date.now()+Math.random().toString(),zIndex:s,t:l})),u=t.hiddenLayers.map(M=>M>=r?M+1:M),f=t.locked3DLayers.map(M=>M>=r?M+1:M),d={...t.layerRenderModes},h={...t.layerGradParams},g={...t.layerBrushSettings};for(let M=t.totalLayers-1;M>=r;M--)d[M+1]=d[M],h[M+1]=h[M],g[M+1]=g[M];d[r]=d[n],h[r]=h[n],g[r]=g[n]?{...g[n]}:{thickness:t.currentBrushThickness,mode:t.brushMode};const x=g[r];let p=t.paletteApplyToAllSnapshot;if(t.paletteApplyToAllActive&&t.paletteApplyToAllSnapshot){const M={...t.paletteApplyToAllSnapshot.layerRenderModes},T={...t.paletteApplyToAllSnapshot.layerGradParams};for(let S=t.totalLayers-1;S>=r;S--)M[S+1]=M[S],T[S+1]=T[S];M[r]=M[n],T[r]=T[n]?{...T[n]}:{...It},p={layerRenderModes:M,layerGradParams:T}}const m={...t,shapes:[...a,...c],totalLayers:t.totalLayers+1,currentLayerIndex:r,camera:{...t.camera,z:r*-Ae,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:il(t.postProcessing.focusTargetLayer,r,1)},hiddenLayers:u,locked3DLayers:f,layerRenderModes:d,layerGradParams:h,layerBrushSettings:g,paletteApplyToAllSnapshot:p,paletteMode:d[r]||"flat",currentBrushThickness:x.thickness,brushMode:x.mode},{history:y,index:A}=ft(t.history,t.historyIndex,pt(m));return{...m,history:y,historyIndex:A,isDirty:!0}}function tm(t,e){if(Dt("click"),t.paletteApplyToAllActive){const o={};for(let f=0;f<t.totalLayers;f++)o[f]=e.payload;const l={...t,paletteMode:e.payload,layerRenderModes:o,isDirty:!0};if(t.shapes.length===0)return{...l,history:_i(t.history,t.historyIndex,{layerRenderModes:o})};const{history:c,index:u}=ft(t.history,t.historyIndex,pt(l));return{...l,history:c,historyIndex:u}}const n={...t.layerRenderModes,[t.currentLayerIndex]:e.payload},i={...t,paletteMode:e.payload,layerRenderModes:n,isDirty:!0};if(!t.shapes.some(o=>o.zIndex===t.currentLayerIndex*-Ae))return{...i,history:_i(t.history,t.historyIndex,{layerRenderModes:n})};const{history:s,index:a}=ft(t.history,t.historyIndex,pt(i));return{...i,history:s,historyIndex:a}}function nm(t,e){const n=t.layerGradParams[t.currentLayerIndex]||It;if(t.paletteApplyToAllActive){const i={};for(let r=0;r<t.totalLayers;r++)i[r]={...t.layerGradParams[r]||It,angle:e.payload};return{...t,layerGradParams:i,gradParamsPendingCommit:!0}}return{...t,gradParamsPendingCommit:!0,layerGradParams:{...t.layerGradParams,[t.currentLayerIndex]:{...n,angle:e.payload}}}}function im(t,e){const n=t.layerGradParams[t.currentLayerIndex]||It;if(t.paletteApplyToAllActive){const i={};for(let r=0;r<t.totalLayers;r++)i[r]={...t.layerGradParams[r]||It,intensity:e.payload};return{...t,layerGradParams:i,gradParamsPendingCommit:!0}}return{...t,gradParamsPendingCommit:!0,layerGradParams:{...t.layerGradParams,[t.currentLayerIndex]:{...n,intensity:e.payload}}}}function rm(t,e){const n=t.layerGradParams[t.currentLayerIndex]||It;let i;if(t.paletteApplyToAllActive){i={};for(let r=0;r<t.totalLayers;r++)i[r]={...t.layerGradParams[r]||It,gradType:e.payload}}else i={...t.layerGradParams,[t.currentLayerIndex]:{...n,gradType:e.payload}};return{...t,layerGradParams:i,history:_i(t.history,t.historyIndex,{layerGradParams:i})}}function sm(t){if(!t.gradParamsPendingCommit)return t;if(t.paletteApplyToAllActive?t.shapes.length>0:t.shapes.some(n=>n.zIndex===t.currentLayerIndex*-Ae)){const{history:n,index:i}=ft(t.history,t.historyIndex,pt(t));return{...t,gradParamsPendingCommit:!1,history:n,historyIndex:i,isDirty:!0}}return{...t,gradParamsPendingCommit:!1,history:_i(t.history,t.historyIndex,{layerGradParams:t.layerGradParams}),isDirty:!0}}function am(t,e){Dt("click");const n=e.payload;if(n===t.activePaletteId)return t;const i=n==="alternative"?ea:Nr,r=t.palette;let s=!1;const a=t.shapes.map(c=>{const u=r.indexOf(c.color);return u!==-1&&u<i.length&&i[u]!==c.color?(s=!0,{...c,color:i[u]}):c});if(!s)return{...t,activePaletteId:n,palette:i,history:_i(t.history,t.historyIndex,{activePaletteId:n}),isDirty:!0};const{history:o,index:l}=ft(t.history,t.historyIndex,pt({...t,shapes:a,activePaletteId:n}));return{...t,activePaletteId:n,palette:i,shapes:a,history:o,historyIndex:l,isDirty:!0}}function om(t){if(Dt("click"),t.paletteApplyToAllActive){const e=t.paletteApplyToAllSnapshot,n={...e.layerRenderModes,[t.currentLayerIndex]:t.layerRenderModes[t.currentLayerIndex]},i={...e.layerGradParams,[t.currentLayerIndex]:t.layerGradParams[t.currentLayerIndex]};return{...t,paletteApplyToAllActive:!1,paletteApplyToAllSnapshot:null,layerRenderModes:n,layerGradParams:i,paletteMode:t.layerRenderModes[t.currentLayerIndex]??"flat",isDirty:!0}}else{const e=t.layerRenderModes[t.currentLayerIndex]??"flat",n=t.layerGradParams[t.currentLayerIndex]??It,i={},r={};for(let s=0;s<t.totalLayers;s++)i[s]=e,r[s]={...n};return{...t,paletteApplyToAllActive:!0,paletteApplyToAllSnapshot:{layerRenderModes:{...t.layerRenderModes},layerGradParams:{...t.layerGradParams}},layerRenderModes:i,layerGradParams:r,isDirty:!0}}}function lm(t,e){return{...t,currentColorIndex:e.payload}}function cm(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,[e.payload.fx]:e.payload.value}}}function um(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,particleType:e.payload}}}function dm(t,e){Dt("click");const n=!t.postProcessingEnabled[e.payload];return{...t,isDirty:!0,postProcessingEnabled:{...t.postProcessingEnabled,[e.payload]:n},postProcessingSnapshot:null,fxMasterEnabled:!0}}function hm(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,superRiso:Wf(t.postProcessing.superRiso,e.payload)}}}function fm(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,superRiso:Xf(t.postProcessing.superRiso,e.payload)}}}function pm(t){Dt("click");const e=t.postProcessingEnabled;if(Object.values(e).some(i=>i)&&t.postProcessingSnapshot===null){const i=Object.fromEntries(Object.keys(e).map(r=>[r,!1]));return{...t,isDirty:!0,postProcessingSnapshot:{...e},postProcessingEnabled:i,fxMasterEnabled:!1}}else return t.postProcessingSnapshot!==null?{...t,isDirty:!0,postProcessingEnabled:t.postProcessingSnapshot,postProcessingSnapshot:null,fxMasterEnabled:Object.values(t.postProcessingSnapshot).some(i=>i)}:t}function mm(t){if(!t.isAnimationMode)return{...t,isAnimationMode:!0,layerIndexBeforeAnimation:t.currentLayerIndex};{const n=t.layerIndexBeforeAnimation,i=n!=null&&n>=0&&n<t.totalLayers?n:t.currentLayerIndex;return{...t,isAnimationMode:!1,isAnimationPlaying:!1,currentLayerIndex:i,layerIndexBeforeAnimation:null}}}function gm(t,e){return{...t,isAnimationPlaying:e.payload}}function _m(t,e){return{...t,animationFramerate:e.payload}}function xm(t,e){return{...t,animationExportLoops:e.payload}}function ym(t,e){return{...t,gifExportScale:e.payload}}function Sm(t){return{...t,isOnionSkinEnabled:!t.isOnionSkinEnabled}}function Mm(t){return{...t,isAnimationFlatZ:!t.isAnimationFlatZ}}function vm(t){const e=tl(t);if(e.length===0)return t;const n=e.indexOf(t.currentLayerIndex);if(t.animationPlaybackMode!=="pingpong"||e.length<2){const o=n===-1?e[0]:e[(n+1)%e.length];return{...t,currentLayerIndex:o}}const i=t.animationDirection;let s=(n===-1?0:n)+i,a=i;return s>=e.length?(a=-1,s=e.length-2):s<0&&(a=1,s=1),{...t,currentLayerIndex:e[s],animationDirection:a}}function Em(t,e){const n=e.payload,i=tl(t);if(i.length===0)return t;const r=i.indexOf(t.currentLayerIndex),s=r===-1?n>0?0:i.length-1:(r+n+i.length)%i.length,a=i[s],o=a*-Ae,l=t.shapes.some(u=>u.zIndex===o),c=Mn(t.shapes,a,t.layerBrushSettings[a])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:a,camera:{...t.camera,z:o,rotation:0},isDrawInside:l?t.isDrawInside:!1,isDrawBehind:l?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[a]||"flat",currentBrushThickness:c.thickness,brushMode:c.mode}}function bm(t){return{...t,animationPlaybackMode:t.animationPlaybackMode==="loop"?"pingpong":"loop",animationDirection:1}}function Tm(t,e){return{...t,textSession:{isActive:!0,x:e.payload.x,y:e.payload.y,content:"",font:"noir",align:"left"}}}function Am(t,e){return{...t,textSession:{...t.textSession,...e.payload}}}function wm(t){if(!t.textSession.isActive||!t.textSession.content.trim())return{...t,textSession:{...t.textSession,isActive:!1}};const e={id:Date.now().toString(),type:"text",points:[{x:t.textSession.x,y:t.textSession.y}],color:t.palette[t.currentColorIndex],zIndex:t.currentLayerIndex*-Ae,text:t.textSession.content,font:t.textSession.font,align:t.textSession.align,fontSize:40,rotation:0,isDrawInside:!1,isDrawBehind:!1,t:Date.now()},n=[...t.shapes,e],{history:i,index:r}=ft(t.history,t.historyIndex,pt({...t,shapes:n}));return{...t,shapes:n,history:i,historyIndex:r,textSession:{...t.textSession,isActive:!1,content:""},isDirty:!0}}function Rm(t){return{...t,textSession:{...t.textSession,isActive:!1,content:""}}}function Pm(t,e){(t.tool==="blob"||t.tool==="brush")&&Dt("brushStroke");const n=[...t.shapes,Jn({...e.payload,t:Date.now()})],i=pt({...t,shapes:n}),{history:r,index:s}=ft(t.history,t.historyIndex,i);return{...t,shapes:n,layerBrushSettings:i.layerBrushSettings,history:r,historyIndex:s,isDirty:!0}}function Lm(t,e){(t.tool==="blob"||t.tool==="brush")&&Dt("brushStroke");const n=Date.now(),i=[...t.shapes,...e.payload.map(o=>Jn({...o,t:n}))],r=pt({...t,shapes:i}),{history:s,index:a}=ft(t.history,t.historyIndex,r);return{...t,shapes:i,layerBrushSettings:r.layerBrushSettings,history:s,historyIndex:a,isDirty:!0}}function Im(t,e){(t.tool==="blob"||t.tool==="brush")&&Dt("brushStroke");const n=Date.now(),i=[...t.shapes,...e.payload.hand.map(c=>Jn({...c,t:n}))],r=ft(t.history,t.historyIndex,pt({...t,shapes:i})),s=[...t.shapes,...e.payload.shape.map(c=>Jn({...c,t:n}))],a=pt({...t,shapes:s}),{history:o,index:l}=ft(r.history,r.index,a);return{...t,shapes:s,layerBrushSettings:a.layerBrushSettings,history:o,historyIndex:l,isDirty:!0}}function Dm(t,e){const n=new Map(e.payload.map(o=>[o.id,o]));if(!t.shapes.some(o=>n.has(o.id)))return t;const i=t.shapes.map(o=>{const l=n.get(o.id);return l?{...o,points:l.points,originalPoints:l.originalPoints}:o}),r=pt({...t,shapes:i}),{history:s,index:a}=ft(t.history,t.historyIndex,r);return{...t,shapes:i,layerBrushSettings:r.layerBrushSettings,history:s,historyIndex:a,isDirty:!0}}const Cm=(t,e)=>t===e||!!t&&!!e&&t.type===e.type&&t.orientation===e.orientation&&t.rect.x===e.rect.x&&t.rect.y===e.rect.y&&t.rect.w===e.rect.w&&t.rect.h===e.rect.h;function Nm(t,e){return{...t,drawingZoom:e.payload.zoom,drawingPan:e.payload.pan||t.drawingPan}}function Um(t,e){return{...t,flatFrameView:e.payload.view,flatCamera:null,drawingZoom:e.payload.zoom,drawingPan:e.payload.pan}}function xd(t){const e=t.flatFrameView;return e&&!Qn(t)?{...t,drawingZoom:e.zoom,drawingPan:e.pan,flatFrameView:null,flatCamera:{zoom:t.drawingZoom,pan:t.drawingPan}}:t}function Om(t){if(ia(t)){if(!Qn(t)||!t.flatFrameView)return t;const i=op(t,t.flatFrameView);return{...t,drawingZoom:i.zoom,drawingPan:i.pan}}const{w:e,h:n}=t.viewportSize;if(t.format&&e>0&&n>0){const i=Qn(t)?ol(t).z:t.camera.z,r=ip(na(t.format,i,t.isAnimationMode),e,n);return{...t,drawingZoom:r.zoom,drawingPan:r.pan}}return{...t,drawingZoom:1,drawingPan:{x:0,y:0}}}function Fm(t,e){return{...t,format:e.payload,isDirty:!0}}function Bm(t,e){const{before:n,after:i}=e.payload;if(Cm(n,i))return t;const r={...pt(t),formatChange:{before:n,after:i,mode:t.mode}},{history:s,index:a}=ft(t.history,t.historyIndex,r);return{...t,format:i,history:s,historyIndex:a,isDirty:!0}}function km(t,e){return t.viewportSize.w===e.payload.w&&t.viewportSize.h===e.payload.h?t:{...t,viewportSize:e.payload}}function zm(t){return{...t,shouldFitToView:!1}}function Gm(t){const e=!t.gridEnabled;try{window.localStorage.setItem("diorame-grid-enabled",String(e))}catch{}return{...t,gridEnabled:e}}function Hm(t,e){Dt("modeSwitch");const n=e.payload!==t.mode?{format:t.otherFormat,otherFormat:t.format}:{};return xd({...t,...n,mode:e.payload})}function Vm(t,e){return{...t,camera:{...t.camera,...e.payload}}}function Wm(t,e){return Dt("click"),xd({...t,cinematicType:e.payload,isDirty:t.isDirty||e.payload!==t.cinematicType})}function Xm(t,e){return{...t,cinematicSpeed:e.payload,isDirty:t.isDirty||e.payload!==t.cinematicSpeed}}function Ym(t,e){return{...t,focalLength:e.payload,isDirty:t.isDirty||e.payload!==t.focalLength}}function qm(t,e){return{...t,viewZoomOffset:e.payload,isDirty:t.isDirty||e.payload!==t.viewZoomOffset}}function Zm(t,e){return t.cinemaViewInitialized?t:{...t,cinemaViewInitialized:!0,focalLength:e.payload.focalLength,viewZoomOffset:e.payload.viewZoomOffset,layerSpacingFactor:e.payload.layerSpacingFactor,cinematicType:e.payload.cinematicType}}function Km(t,e){return{...t,layerSpacingFactor:e.payload,isDirty:t.isDirty||e.payload!==t.layerSpacingFactor}}function $m(t){return Dt("click"),{...t,isHandheldEnabled:!t.isHandheldEnabled,isDirty:!0}}function Jm(t,e){return{...t,handheldIntensity:e.payload,isDirty:t.isDirty||e.payload!==t.handheldIntensity}}function Qm(t,e){return{...t,pointOfInterest:e.payload,isDirty:!0}}function jm(t,e){return{...t,orbitView:e.payload,isDirty:!0}}function eg(t){return Dt("click"),{...t,pointOfInterest:null,isDirty:t.isDirty||t.pointOfInterest!==null}}function tg(t,e){return Dt("click"),e.payload==="move"?{...t,tool:"move",isLayerSelected:!0,isDrawBehind:!1,isDrawInside:!1,isSymmetryEnabled:!1,isOrganicMode:!1}:{...t,tool:e.payload,isDrawBehind:e.payload==="eraser"?!1:t.isDrawBehind,isDrawInside:e.payload==="eraser"?!1:t.isDrawInside,isOrganicMode:e.payload==="brush"?!1:t.isOrganicMode}}function ng(t,e){return{...t,isDrawing:e.payload}}function ig(t){return{...t,isSymmetryEnabled:!t.isSymmetryEnabled}}function rg(t){if(t.tool==="eraser")return t;const e=!t.isDrawBehind;return{...t,isDrawBehind:e,isDrawInside:e?!1:t.isDrawInside}}function sg(t){if(t.tool==="eraser")return t;const e=!t.isDrawInside;return{...t,isDrawInside:e,isDrawBehind:e?!1:t.isDrawBehind}}function ag(t){return!t.isDrawInside&&!t.isDrawBehind?t:{...t,isDrawInside:!1,isDrawBehind:!1}}function og(t){return{...t,isOrganicMode:!t.isOrganicMode,blobSmoothing:t.isOrganicMode?t.blobSmoothing:!1}}function lg(t){return{...t,blobSmoothing:!t.blobSmoothing,isOrganicMode:t.blobSmoothing?t.isOrganicMode:!1}}function cg(t){const e=!t.quickShapeEnabled;return qf(e),{...t,quickShapeEnabled:e}}function ug(t){const e=!t.quickShapePerfect;return Kf(e),{...t,quickShapePerfect:e}}function dg(t){return{...t,isWelcomeModalOpen:!t.isWelcomeModalOpen}}function hg(t){return{...t,isOnboardingVisible:!1}}function fg(t,e){return xp(e.payload),vp(e.payload),{...t,soundsEnabled:e.payload}}function pg(t){return Dt("click"),{...t,isUIHidden:!t.isUIHidden}}function mg(t){return Dt("click"),{...t,isDarkMode:!t.isDarkMode,isDirty:!0}}function gg(t,e){return{...t,exportRequest:e.payload,isExporting:!0}}function _g(t){return{...t,exportRequest:null,isExporting:!1}}function xg(t){return{...t,isDirty:!1}}function yg(t,e){return{...t,projectMeta:e.payload,isDirty:!1}}function Sg(t,e){return{...t,projectName:e.payload,isDirty:t.isDirty||e.payload!==t.projectName}}function Mg(t,e){return{...t,projectName:e.payload.projectName,projectMeta:Or(t.projectMeta.projectId),isDirty:!0}}function vg(t){return{...t,projectMeta:Or(),cinemaViewInitialized:!1,shapes:[],history:[{shapes:[],totalLayers:1,layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},activePaletteId:t.activePaletteId}],historyIndex:0,currentLayerIndex:0,totalLayers:1,camera:{x:0,y:0,z:0,rotation:0},exportRequest:null,isExporting:!1,hiddenLayers:[],locked3DLayers:[],isLayerSelected:!0,moveAllLayers:!1,drawingZoom:1,drawingPan:{x:0,y:0},flatFrameView:null,flatCamera:null,layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},paletteMode:"flat",focalLength:St.focalLength,viewZoomOffset:St.viewZoomOffset,layerSpacingFactor:St.layerSpacingFactor,cinematicSpeed:St.cinematicSpeed,isHandheldEnabled:St.isHandheldEnabled,handheldIntensity:St.handheldIntensity,cinematicType:St.cinematicType,orbitView:null,postProcessing:St.postProcessing,postProcessingEnabled:St.postProcessingEnabled,fxMasterEnabled:St.fxMasterEnabled,postProcessingSnapshot:null,paletteApplyToAllActive:!1,paletteApplyToAllSnapshot:null,format:null,otherFormat:null,images:{},isDirty:!1}}function Eg(t,e){return Jp(t,bg(t,e))}function bg(t,e){switch(e.type){case"TOGGLE_WELCOME_MODAL":return dg(t);case"MARK_CLEAN":return xg(t);case"PROJECT_SAVED":return yg(t,e);case"DUPLICATE_PROJECT":return Mg(t,e);case"SET_SOUNDS_ENABLED":return fg(t,e);case"TOGGLE_UI":return pg(t);case"SET_DRAWING_ACTIVE":return ng(t,e);case"TOGGLE_SYMMETRY":return ig(t);case"TOGGLE_GRID":return Gm(t);case"TOGGLE_DRAW_BEHIND":return rg(t);case"TOGGLE_DRAW_INSIDE":return sg(t);case"CLEAR_DRAW_MODES":return ag(t);case"TOGGLE_ORGANIC_MODE":return og(t);case"TOGGLE_BLOB_SMOOTHING":return lg(t);case"TOGGLE_QUICKSHAPE":return cg(t);case"TOGGLE_QUICKSHAPE_PERFECT":return ug(t);case"SET_PALETTE_MODE":return tm(t,e);case"SET_PALETTE_GRADIENT_ANGLE":return nm(t,e);case"SET_PALETTE_GRADIENT_INTENSITY":return im(t,e);case"SET_PALETTE_GRADIENT_TYPE":return rm(t,e);case"COMMIT_PALETTE_GRADIENT":return sm(t);case"RESET_DRAWING_VIEW":return Om(t);case"SET_FLAT_FRAME_VIEW":return Um(t,e);case"SET_FORMAT":return Fm(t,e);case"COMMIT_FORMAT_EDIT":return Bm(t,e);case"SET_VIEWPORT_SIZE":return km(t,e);case"ADD_SHAPE":return Pm(t,e);case"ADD_SHAPES":return Lm(t,e);case"ADD_QUICKSHAPE":return Im(t,e);case"PERFECT_QUICKSHAPE":return Dm(t,e);case"UNDO":return bf(t);case"REDO":return Tf(t);case"SET_MODE":return Hm(t,e);case"SET_TOOL":return tg(t,e);case"SET_CINEMATIC_TYPE":return Wm(t,e);case"SET_COLOR_INDEX":return lm(t,e);case"UPDATE_CAMERA":return Vm(t,e);case"NEXT_LAYER":return Ep(t);case"PREV_LAYER":return bp(t);case"ADD_LAYER":return dd(t);case"ADD_IMAGE":return Ip(t,e);case"ADD_IMAGES":return Dp(t,e);case"REPLACE_IMAGE":return Cp(t,e);case"SET_LAYER_SELECTED":return Tp(t,e);case"SET_CURRENT_LAYER":return Ap(t,e);case"SET_FOCAL_LENGTH":return Ym(t,e);case"SET_VIEW_ZOOM_OFFSET":return qm(t,e);case"INIT_CINEMA_VIEW":return Zm(t,e);case"SET_DRAWING_ZOOM":return Nm(t,e);case"TOGGLE_DARK_MODE":return mg(t);case"SET_FX_INTENSITY":return cm(t,e);case"SET_PARTICLE_TYPE":return um(t,e);case"TOGGLE_FX":return dm(t,e);case"SET_SUPER_RISO":return hm(t,e);case"APPLY_SUPER_RISO_STYLE":return fm(t,e);case"TOGGLE_FX_MASTER":return pm(t);case"TOGGLE_PALETTE_APPLY_TO_ALL":return om(t);case"REQUEST_EXPORT":return gg(t,e);case"FINISH_EXPORT":return _g(t);case"CLEAR_CANVAS":return vg(t);case"LOAD_PROJECT":return Bp(t,e);case"COMPLETE_FIT_TO_VIEW":return zm(t);case"TOGGLE_LAYER_VISIBILITY":return Rp(t,e);case"TOGGLE_3D_LOCK":return Pp(t,e);case"MOVE_LAYER":return Xp(t,e);case"TRANSFORM_LAYER":return Yp(t,e);case"FLIP_LAYER":return qp(t,e);case"TRANSFORM_ALL_LAYERS":return Zp(t,e);case"FLIP_ALL_LAYERS":return Kp(t,e);case"SET_MOVE_ALL_LAYERS":return $p(t,e);case"DELETE_CURRENT_LAYER":return wp(t);case"MERGE_LAYER_DOWN":return Ef(t,n=>ft(t.history,t.historyIndex,pt(n)));case"START_TEXT_SESSION":return Tm(t,e);case"UPDATE_TEXT_SESSION":return Am(t,e);case"COMMIT_TEXT_SESSION":return wm(t);case"CANCEL_TEXT_SESSION":return Rm(t);case"SET_POINT_OF_INTEREST":return Qm(t,e);case"SET_ORBIT_VIEW":return jm(t,e);case"CLEAR_POINT_OF_INTEREST":return eg(t);case"SET_CINEMATIC_SPEED":return Xm(t,e);case"SET_BRUSH_THICKNESS":return kp(t,e);case"SET_BRUSH_THICKNESS_PREVIEW":return zp(t,e);case"COMMIT_BRUSH_THICKNESS":return Vp(t);case"SCALE_LAYER_THICKNESS_PREVIEW":return Gp(t,e);case"SET_BRUSH_SCALE_PROPORTIONAL":return Hp(t,e);case"TOGGLE_HANDHELD":return $m(t);case"SET_HANDHELD_INTENSITY":return Jm(t,e);case"SET_BRUSH_MODE":return Wp(t,e);case"SET_LAYER_SPACING_FACTOR":return Km(t,e);case"SET_PROJECT_NAME":return Sg(t,e);case"REORDER_LAYERS":return Qp(t,e);case"MOVE_LAYER_TO":return jp(t,e);case"DUPLICATE_LAYER":return em(t,e);case"DISMISS_ONBOARDING":return hg(t);case"SET_ACTIVE_PALETTE":return am(t,e);case"TOGGLE_ANIMATION_MODE":return mm(t);case"SET_ANIMATION_PLAYING":return gm(t,e);case"SET_ANIMATION_FRAMERATE":return _m(t,e);case"SET_ANIMATION_EXPORT_LOOPS":return xm(t,e);case"SET_GIF_EXPORT_SCALE":return ym(t,e);case"TOGGLE_ONION_SKIN":return Sm(t);case"TOGGLE_ANIMATION_FLAT_Z":return Mm(t);case"ADVANCE_ANIMATION_FRAME":return vm(t);case"STEP_ANIMATION_FRAME":return Em(t,e);case"TOGGLE_ANIMATION_PLAYBACK_MODE":return bm(t);default:return t}}const yd={pharma:{family:'"Inter", sans-serif',weight:"bold",letterSpacingEm:0},noir:{family:'"Courier Prime", monospace',weight:"bold",letterSpacingEm:0},mansion:{family:'"Cinzel", serif',weight:"bold",letterSpacingEm:0},comic:{family:'"Bangers", system-ui',weight:"normal",letterSpacingEm:.05},dungeons:{family:'"Inknut Antiqua", serif',weight:"bold",letterSpacingEm:-.04}},Tg=1.2,Sd=t=>typeof t=="string"&&Object.prototype.hasOwnProperty.call(yd,t)?t:"pharma",ll=(t,e)=>{const n=Sd(t.font),i=yd[n],r=(t.text||"").split(`
`),s=e*Tg,a=r.length*s,o=-(a/2)+s/2;return{fontKey:n,spec:i,font:`${i.weight} ${e}px ${i.family}`,letterSpacing:i.letterSpacingEm?`${i.letterSpacingEm}em`:"0px",align:t.align||"left",lines:r.map((l,c)=>({text:l,y:o+c*s})),totalHeight:a}};let Ag=null;const wg=()=>Ag??=document.createElement("canvas").getContext("2d"),Rg=(t,e=t.fontSize||40,n=wg())=>{const i=ll(t,e);n.font=i.font,n.letterSpacing=i.letterSpacing,n.textAlign=i.align,n.textBaseline="middle";let r=0,s=null;for(const l of i.lines){const c=n.measureText(l.text);if(r=Math.max(r,c.width),!l.text.trim())continue;const u={x0:-c.actualBoundingBoxLeft,x1:c.actualBoundingBoxRight,y0:l.y-c.actualBoundingBoxAscent,y1:l.y+c.actualBoundingBoxDescent};s=s?{x0:Math.min(s.x0,u.x0),x1:Math.max(s.x1,u.x1),y0:Math.min(s.y0,u.y0),y1:Math.max(s.y1,u.y1)}:u}const a=i.align==="center"?-r/2:i.align==="right"?-r:0,o={x0:a,x1:a+r,y0:-i.totalHeight/2,y1:i.totalHeight/2};return{layout:i,block:o,ink:s??o}},Pg=(t,e,[n,i,r,s])=>[[t.x0,t.y0],[t.x1,t.y0],[t.x1,t.y1],[t.x0,t.y1]].map(([a,o])=>({x:e.x+a*n+o*r,y:e.y+a*i+o*s})),Lg=[],Ig=(t,e)=>{const n=Lg[t]??=document.createElement("canvas").getContext("2d"),i=n.canvas;return i.width!==e.width||i.height!==e.height?(i.width=e.width,i.height=e.height):(n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,i.width,i.height),n.globalAlpha=1,n.globalCompositeOperation="source-over"),n},cl=(t,e,n,i=0,r=0,s=e.length)=>{let a=r;for(;a<s;){const o=e[a].group?.[i];if(o===void 0){n(t,e[a]),a++;continue}let l=a+1;for(;l<s&&e[l].group?.[i]===o;)l++;const c=Ig(i,t.canvas);cl(c,e,n,i+1,a,l),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.drawImage(c.canvas,0,0),a=l}},Dg=80,Cg=4,Ng=12,Ug=.3,Og=.25,Fg=4;function Md(t,e,n,i,r=0,s=0,a){const o=e.image?.id,l=o?i?Qh(o,i[o]):jh(o):null;if(!l||n.length<4)return!1;const c=l.naturalWidth,u=l.naturalHeight;t.save(),t.globalCompositeOperation=e.isDrawBehind?"destination-over":e.isDrawInside?"source-atop":"source-over",t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high";const f=a&&a.world.length>=4?Bg(n,a):0;if(a&&f>Og){const d=Math.max(Math.hypot(n[2].x-n[0].x,n[2].y-n[0].y),Math.hypot(n[3].x-n[1].x,n[3].y-n[1].y)),h=Math.max(Math.ceil(d/Dg),Math.ceil(Math.sqrt(f/Ug)));zg(t,l,c,u,a,r,s,Math.min(Ng,Math.max(Cg,h)),d/Math.hypot(c,u),d)}else{const[d,h,g,x]=n,p=(h.x-d.x+(g.x-x.x))/2,m=(h.y-d.y+(g.y-x.y))/2,y=(x.x-d.x+(g.x-h.x))/2,A=(x.y-d.y+(g.y-h.y))/2,M=(d.x+h.x+g.x+x.x)/4+r,T=(d.y+h.y+g.y+x.y)/4+s;t.transform(p/c,m/c,y/u,A/u,M-p/2-y/2,T-m/2-A/2),t.drawImage(l,0,0,c,u)}return t.restore(),!0}function Bg(t,e){const n=e.world,i=[[0,1],[1,2],[2,3],[3,0],[0,2]];let r=0;for(const[s,a]of i){const o=e.project((n[s].x+n[a].x)/2,(n[s].y+n[a].y)/2),l=(t[s].x+t[a].x)/2,c=(t[s].y+t[a].y)/2;r=Math.max(r,Math.abs(o.x-l),Math.abs(o.y-c))}return r}const rc=new WeakMap;function kg(t,e){let n=1,i=t,r=0;for(;e<n/2&&Math.min(t.naturalWidth,t.naturalHeight)*n/2>=16;){let s=rc.get(t);if(s||(s=[],rc.set(t,s)),!s[r]){const a=r===0?t:s[r-1],o=document.createElement("canvas");o.width=Math.max(1,Math.round(t.naturalWidth*n/2)),o.height=Math.max(1,Math.round(t.naturalHeight*n/2));const l=o.getContext("2d");if(!l)break;l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high",l.drawImage(a,0,0,o.width,o.height),s[r]=o}i=s[r],n/=2,r++}return{src:i,f:i===t?1:i.width/t.naturalWidth}}let Ct=new Float64Array(0),Mt=new Float64Array(0),Wi=new Int32Array(0),Mr=new Int32Array(0);function zg(t,e,n,i,r,s,a,o,l,c){const{src:u,f}=kg(e,l),d=u===e?n:u.width,h=u===e?i:u.height,g=Math.ceil(2/Math.max(.001,l/f))+1,[x,p,,m]=r.world,y=p.x-x.x,A=p.y-x.y,M=m.x-x.x,T=m.y-x.y,S=t.getTransform(),_=o+3;Ct.length<_*_&&(Ct=new Float64Array(_*_),Mt=new Float64Array(_*_));const b=Math.min(1,Fg*o*Math.SQRT2/Math.max(1,c));for(let N=-1;N<=o+1;N++)for(let U=-1;U<=o+1;U++){const G=(U<0?-b:U>o?o+b:U)/o,F=(N<0?-b:N>o?o+b:N)/o,Y=r.project(x.x+y*G+M*F,x.y+A*G+T*F),V=Y.x+s,q=Y.y+a,ie=(N+1)*_+U+1;Ct[ie]=S.a*V+S.c*q+S.e,Mt[ie]=S.b*V+S.d*q+S.f}const w=t.canvas.height,P=t.canvas.width,I=d/o,D=h/o;Wi.length<w&&(Wi=new Int32Array(w),Mr=new Int32Array(w));const L=(N,U)=>(U+1)*_+N+1;for(let N=0;N<o;N++)for(let U=0;U<o;U++){const G=L(U,N),F=G+1,Y=G+_,V=Y+1,q=U*I,ie=N*D;t.save(),t.setTransform(1,0,0,1,0,0),t.beginPath();let te=ks(t,G,F,Y,w,P);N===0&&(te=Gn(t,L(U,-1),_,w,P)||te),U===0&&(te=Gn(t,L(-1,N),_,w,P)||te),U===0&&N===0&&(te=Gn(t,L(-1,-1),_,w,P)||te),N===0&&U===o-1&&(te=Gn(t,L(o,-1),_,w,P)||te),U===0&&N===o-1&&(te=Gn(t,L(-1,o),_,w,P)||te),te&&sc(t,u,d,h,g,q,ie,q+I,ie,q,ie+D,G,F,Y,q,ie,I,D),t.restore(),t.save(),t.setTransform(1,0,0,1,0,0),t.beginPath(),te=ks(t,V,Y,F,w,P),U===o-1&&(te=Gn(t,L(o,N),_,w,P)||te),N===o-1&&(te=Gn(t,L(U,o),_,w,P)||te),U===o-1&&N===o-1&&(te=Gn(t,L(o,o),_,w,P)||te),te&&sc(t,u,d,h,g,q+I,ie+D,q,ie+D,q+I,ie,V,Y,F,q,ie,I,D),t.restore()}}function Gn(t,e,n,i,r){const s=e+1,a=e+n,o=a+1,l=ks(t,e,s,a,i,r);return ks(t,o,a,s,i,r)||l}function pa(t,e,n){if(Mt[t]>Mt[e]||Mt[t]===Mt[e]&&Ct[t]>Ct[e]){const i=t;t=e,e=i}return Ct[t]+(n-Mt[t])*(Ct[e]-Ct[t])/(Mt[e]-Mt[t])}function ks(t,e,n,i,r,s){if(Math.max(Ct[e],Ct[n],Ct[i])<0||Math.min(Ct[e],Ct[n],Ct[i])>s)return!1;let a=e,o=n,l=i,c;Mt[o]<Mt[a]&&(c=a,a=o,o=c),Mt[l]<Mt[o]&&(c=o,o=l,l=c),Mt[o]<Mt[a]&&(c=a,a=o,o=c);const u=Math.max(0,Math.ceil(Mt[a]-.5)),f=Math.min(r,Math.ceil(Mt[l]-.5));if(!(f>u))return!1;for(let h=u;h<f;h++){const g=h+.5,x=pa(a,l,g),p=g<Mt[o]?pa(a,o,g):pa(o,l,g),m=Math.ceil(Math.min(x,p)-.5);Wi[h]=m,Mr[h]=Math.max(m,Math.ceil(Math.max(x,p)-.5))}let d=Wi[u];t.moveTo(d,u);for(let h=u+1;h<f;h++)Wi[h]!==d&&(t.lineTo(d,h),d=Wi[h],t.lineTo(d,h));t.lineTo(d,f),d=Mr[f-1],t.lineTo(d,f);for(let h=f-1;h>u;h--)Mr[h-1]!==d&&(t.lineTo(d,h),d=Mr[h-1],t.lineTo(d,h));return t.lineTo(d,u),t.closePath(),!0}function sc(t,e,n,i,r,s,a,o,l,c,u,f,d,h,g,x,p,m){t.clip();const y=(o-s)*(u-a)-(c-s)*(l-a);if(y===0)return;const A=Ct[f],M=Mt[f],T=Ct[d],S=Mt[d],_=Ct[h],b=Mt[h],w=((T-A)*(u-a)-(_-A)*(l-a))/y,P=((_-A)*(o-s)-(T-A)*(c-s))/y,I=((S-M)*(u-a)-(b-M)*(l-a))/y,D=((b-M)*(o-s)-(S-M)*(c-s))/y;t.transform(w,I,P,D,A-w*s-P*a,M-I*s-D*a);const L=Math.max(0,Math.floor(g-r)),N=Math.max(0,Math.floor(x-r)),U=Math.min(n,Math.ceil(g+p+r)),G=Math.min(i,Math.ceil(x+m+r));t.drawImage(e,L,N,U-L,G-N,L,N,U-L,G-N)}const ac=(t,e=100)=>{let n=1/0,i=-1/0,r=1/0,s=-1/0;return t.forEach(a=>{if(a.isEraser)return;(a.type==="text"&&a.text&&a.points.length>0?[...a.points,...Pg(Rg(a).ink,a.points[0],Ur(a))]:a.points).forEach(l=>{l.x<n&&(n=l.x),l.x>i&&(i=l.x),l.y<r&&(r=l.y),l.y>s&&(s=l.y)})}),n===1/0?null:{minX:n-e,minY:r-e,maxX:i+e,maxY:s+e}},Gg=(t,e,n,i,r)=>{const s=e.points.map(a=>({x:(a.x-n)*r,y:(a.y-i)*r}));if(e.type==="text"&&e.text&&s.length>0){const a=ll(e,e.fontSize||40);t.font=a.font,t.letterSpacing=a.letterSpacing,t.fillStyle=e.color,t.textAlign=a.align,t.textBaseline="middle",e.isEraser?t.globalCompositeOperation="destination-out":e.isDrawBehind?t.globalCompositeOperation="destination-over":e.isDrawInside?t.globalCompositeOperation="source-atop":t.globalCompositeOperation="source-over",t.save();const[o,l,c,u]=Ur(e);t.transform(o*r,l*r,c*r,u*r,s[0].x,s[0].y),a.lines.forEach(f=>{t.fillText(f.text,0,f.y)}),t.restore()}else if(!(e.type==="image"&&Md(t,e,s,null))){if(s.length>0){e.isEraser?(t.globalCompositeOperation="destination-out",t.fillStyle="#000000"):e.isDrawBehind?(t.globalCompositeOperation="destination-over",t.fillStyle=e.color):e.isDrawInside?(t.globalCompositeOperation="source-atop",t.fillStyle=e.color):(t.globalCompositeOperation="source-over",t.fillStyle=e.color),t.beginPath(),t.moveTo(s[0].x,s[0].y);for(let a=1;a<s.length;a++)t.lineTo(s[a].x,s[a].y);t.closePath(),t.fill()}}},Hg=4096*4096,Vg=32767,Wg=1024*1024,oc=(t,e,n,i)=>({minX:t,maxX:n,minY:e,maxY:i,width:n-t,height:i-e,cx:(t+n)/2,cy:(e+i)/2}),Xg=(t,e=!1)=>{if(t.length===0)return null;if(e&&!t.some(_=>_.isEraser||_.type==="image")){const _=ac(t.filter(b=>!b.isDrawInside),0);return _&&oc(_.minX,_.minY,_.maxX,_.maxY)}const n=ac(t);if(!n)return null;const{minX:i,minY:r,maxX:s,maxY:a}=n,o=s-i,l=a-r;if(!Number.isFinite(o*l))return null;const c=Math.min(1,Math.sqrt((e?Wg:Hg)/(o*l)),Vg/Math.max(o,l)),u=document.createElement("canvas");u.width=Math.ceil(o*c),u.height=Math.ceil(l*c);const f=u.getContext("2d",{willReadFrequently:!0});if(!f)return null;cl(f,t,(_,b)=>Gg(_,b,i,r,c));const h=f.getImageData(0,0,u.width,u.height).data;let g=u.width,x=0,p=u.height,m=0,y=!1;for(let _=0;_<u.height;_++)for(let b=0;b<u.width;b++){const w=(_*u.width+b)*4;h[w+3]>0&&(y=!0,b<g&&(g=b),b>x&&(x=b),_<p&&(p=_),_>m&&(m=_))}if(!y)return null;const A=g/c+i,M=(x+1)/c-1+i,T=p/c+r,S=(m+1)/c-1+r;return oc(A,T,M,S)},ul=t=>{let e=t|0;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}},Yg=1,qg=2,Zg=1e3,Kg=(t,e,n=100,i=2,r=.45,s=1,a=Math.random)=>{if(t<=0||e<=0)return null;const o=Math.ceil(t/i),l=Math.ceil(e/i),c=document.createElement("canvas");c.width=o,c.height=l;const u=c.getContext("2d");if(!u)return null;const f=u.createImageData(o,l),d=new Uint32Array(f.data.buffer);for(let x=0;x<d.length;x++)a()<r&&(d[x]=n<<24|0);if(u.putImageData(f,0,0),s===1)return c;const h=document.createElement("canvas");h.width=Math.ceil(o*s),h.height=Math.ceil(l*s);const g=h.getContext("2d");return g?(g.imageSmoothingEnabled=!1,g.drawImage(c,0,0,h.width,h.height),h):null},ma=256,$g=9;let Wr=null;const lc=(t,e)=>Float32Array.from({length:t*t},()=>e()),cc=(t,e,n,i)=>{const r=Math.floor(n),s=Math.floor(i),a=n-r,o=i-s,l=a*a*(3-2*a),c=o*o*(3-2*o),u=r%e,f=s%e,d=(u+1)%e,h=(f+1)%e,g=t[f*e+u],x=t[f*e+d],p=t[h*e+u],m=t[h*e+d];return(g+(x-g)*l)*(1-c)+(p+(m-p)*l)*c},uc=(t=1)=>{if(Wr&&Wr.cell===t)return Wr.canvas;const e=ul(Yg),n=ma,i=Math.round(ma/2.5),r=lc(n,e),s=lc(i,e),a=Math.ceil(ma*t),o=document.createElement("canvas");o.width=a,o.height=a;const l=o.getContext("2d");if(!l)return null;const c=l.createImageData(a,a),u=c.data;for(let f=0;f<a;f++){const d=(f+.5)/a;for(let h=0;h<a;h++){const g=(h+.5)/a,x=.65*cc(r,n,g*n,d*n)+.35*cc(s,i,g*i,d*i);u[(f*a+h)*4+3]=Math.round($g*Math.max(0,Math.min(1,(x-.5)*2.6+.5)))}}return l.putImageData(c,0,0),Wr={cell:t,canvas:o},o},dc=(t,e,n=1)=>Kg(t,e,100,2,.45,n,ul(qg)),Ln=(t,e)=>{if(!(e.length<2)){t.beginPath(),t.moveTo(e[0].x,e[0].y);for(let n=1;n<e.length-1;n++){const i=(e[n].x+e[n+1].x)/2,r=(e[n].y+e[n+1].y)/2;t.quadraticCurveTo(e[n].x,e[n].y,i,r)}t.lineTo(e[e.length-1].x,e[e.length-1].y)}},dl=(t,e)=>{if(!(e.length<2)){t.beginPath(),t.moveTo(e[0].x,e[0].y);for(let n=1;n<e.length;n++)t.lineTo(e[n].x,e[n].y)}},pi=3,Jg=(t,e,n,i,r,s,a,o,l,c,u,f,d,h,g=[],x=800,p=0,m=1,y=1e3)=>{const A=n+t*r,M=i+t,T=Math.floor(e/250),S=A,_=2*r,b=o*-Ae*pi;let w={...a},P=null;if(s!=="flat"){if(s==="forward")w.z-=_,w.x=u+Math.sin(S)*50,w.y=f+Math.cos(S*.7)*50,w.z<b-1e3&&(w.z=500);else if(s==="spiral")w.z-=_*1.5,w.x=u+Math.cos(S)*200,w.y=f+Math.sin(S)*200,w.z<b-1e3&&(w.z=500);else if(s==="yoyo")w.z=(500+b)/2+Math.sin(S*.5)*(Math.abs(b)+500)/2,w.x=u+Math.sin(S*2)*20,w.y=f;else if(s==="pulse")w.z-=_*(2+Math.sin(S*3)),w.x=u+Math.sin(S*5)*10,w.y=f+Math.cos(S*5)*10,w.z<b-1e3&&(w.z=500);else if(s==="twist")w.z-=_*1.2,w.x=u,w.y=f,w.rotation=Math.sin(S*.5)*.5,w.z+=Math.sin(S*.25)*400,w.z<b-1e3&&(w.z=500);else if(s==="arc")w.z=d+1200,w.y=f,w.x=u+Math.sin(S*.4)*800;else if(s==="orbit"){h.azimuth+=(h.targetAzimuth-h.azimuth)*.1,h.elevation+=(h.targetElevation-h.elevation)*.1;const D=1200,L=D*Math.sin(h.azimuth)*Math.cos(h.elevation),N=D*Math.sin(h.elevation),U=D*Math.cos(h.azimuth)*Math.cos(h.elevation);w.x=u+L+h.panOffsetX,w.y=f+N+h.panOffsetY,w.z=d+U}else if(s==="crane")w.y=f+Math.sin(S*.3)*400,w.z=d+1200-Math.cos(S*.3)*150,w.x=u+Math.sin(S*.15)*30;else if(s==="truck")w.x=u+Math.sin(S*.2)*400,w.y=f,w.z=d+1200+Math.abs(Math.cos(S*.2))*150;else if(s==="zoom")w.x=u,w.y=f,w.z=d+1200;else if(s==="storytelling"){const be=ne=>{const ce=.7*y/(2*Math.max(ne.radius,1)),Ie=Math.min(2.6,x/280);return Math.max(.3,Math.min(Ie,ce))},B=ne=>{const ce=be(ne),Ie=x*(1-ce)/ce;return ne.z*m-p-Ie},K=ne=>({x:ne.x,y:ne.y,z:B(ne)}),ee=ne=>.05*(x/be(ne)),oe=g.length;if(oe===0)w.x=u,w.y=f,w.z=d+1200,w.rotation=0;else if(oe===1){const ne=K(g[0]);w.x=ne.x,w.y=ne.y,w.z=ne.z+Math.sin(S*.5)*ee(g[0]),w.rotation=0,P=g[0].layerIndex}else{const ce=.6666666666666667,Pe=.15*Math.max(0,S-4.5);let Re=(Pe-ce/(2*Math.PI)*Math.sin(2*Math.PI*Pe))%oe;Re<0&&(Re+=oe);const Te=Math.floor(Re),ze=Re-Te,Ve=g.map(K),Qe=ut=>Ve[(ut%oe+oe)%oe],Oe=Qe(Te-1),lt=Qe(Te),nt=Qe(Te+1),ct=Qe(Te+2),gt=(ut,et,je,de,pe)=>.5*(2*et+(-ut+je)*pe+(2*ut-5*et+4*je-de)*pe*pe+(-ut+3*et-3*je+de)*pe*pe*pe);oe===2?(w.x=lt.x+(nt.x-lt.x)*ze,w.y=lt.y+(nt.y-lt.y)*ze,w.z=lt.z+(nt.z-lt.z)*ze):(w.x=gt(Oe.x,lt.x,nt.x,ct.x,ze),w.y=gt(Oe.y,lt.y,nt.y,ct.y,ze),w.z=gt(Oe.z,lt.z,nt.z,ct.z,ze));const Tt=(1+Math.cos(2*Math.PI*Re))/2,k=(1-ze)*ee(g[Te])+ze*ee(g[(Te+1)%oe]);w.z+=Math.sin(S*.5)*k*Tt,w.rotation=0,P=(1-ze)*g[Te].layerIndex+ze*g[(Te+1)%oe].layerIndex}}}let I={x:0,y:0,z:0};if(l&&s!=="flat"){const D={low:.8,medium:2,high:3.5},L={low:1,medium:1,high:2.5},N=D[c],U=L[c],G=M,F=G*lf*U,Y=Math.sin(F)*3+Math.cos(F*1.3)*2,V=Math.cos(F*.9)*3+Math.sin(F*1.4)*2,q=G*cf*U,ie=Math.sin(q)*.5+Math.cos(q*1.7)*.4,te=Math.cos(q*1.2)*.5+Math.sin(q*2.3)*.4,be=Math.sin(q*1.5)*.5,B=(Y+ie)*N,K=(V+te)*N,ee=(Y*1.5+be)*N;w.x+=B,w.y+=K,w.z+=ee,I={x:B,y:K,z:ee,r:0};const oe=G*U;I.r=(Math.sin(oe*1.1)*.005+Math.cos(oe*3.7)*.003)*N,w.rotation+=I.r}return{accumulatedTime:A,accumulatedHandheldTime:M,wiggleFrame:T,newCamera:w,newShake:I,focusLayerIndex:P}},Qg=(t,e)=>t?e?"#000000":"#050505":e?"#ffffff":"#f8f9fa",jg=(t,e,n,i,r,s)=>{if(t.globalAlpha=1,t.setTransform(1,0,0,1,0,0),t.filter="none",t.globalCompositeOperation="source-over",t.fillStyle=Qg(i,r),t.fillRect(0,0,e,n),s&&!r){const a=s,o=Math.max(e/a.width,n/a.height),l=(e-a.width*o)/2,c=(n-a.height*o)/2;t.drawImage(a,0,0,a.width,a.height,l,c,a.width*o,a.height*o),i&&(t.globalCompositeOperation="multiply",t.fillStyle="rgba(5, 5, 5, 0.9)",t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over")}},vd={purple:"rgb(154, 15, 249)"},e0={controlLabel:{family:"'Manrope', sans-serif"}},zs=(t,e,n)=>Math.max(e,Math.min(n,t)),Gs=72,t0=(t,e,n,i,r,s)=>{t.save(),t.font=`600 11px ${e0.controlLabel.family}`;const o=t.measureText(e).width+20,l=zs(n,16,r-o-16),c=zs(i-22-12,Gs,s-Gs-22);t.fillStyle=vd.purple,t.beginPath(),t.roundRect(l,c,o,22,22/2),t.fill(),t.fillStyle="#ffffff",t.textBaseline="middle",t.fillText(e,l+10,c+22/2+.5),t.restore()},n0=(t,e,n,i,r,s,a,o,l,c,u,f,d=!0)=>{if(!(i==="drawing"&&r==="move"&&s.layerBB))return u&&(u.style.opacity="0",u.style.pointerEvents="none"),null;const h=s,g=h.layerBB,x=h.isActive?h.currentTransform:{x:0,y:0,scale:1,rotation:0},p=h.centerX,m=h.centerY,y=Math.sin(x.rotation),A=Math.cos(x.rotation),M=x.scaleX!==void 0||x.scaleY!==void 0,T=M?Math.max(.01,x.scaleX??x.scale):x.scale,S=M?Math.max(.01,x.scaleY??x.scale):x.scale,b=a*-150-c,w=Kt/(Kt+b),P=(ce,Ie)=>{const Pe=ce-p,we=Ie-m,Re=(Pe*A-we*y)*T,Te=(Pe*y+we*A)*S,ze=Re+p+x.x,Ve=Te+m+x.y,Qe=ze*w,Oe=Ve*w,lt=e/2+Qe*(o||1)+(l?.x||0),nt=n/2+Oe*(o||1)+(l?.y||0);return{x:lt,y:nt}},I=P(g.minX,g.minY),D=P(g.maxX,g.minY),L=P(g.maxX,g.maxY),N=P(g.minX,g.maxY),U=P(g.cx,g.minY),G=P(g.cx,g.maxY),F=P(g.minX,g.cy),Y=P(g.maxX,g.cy),V=120/w/(o||1),q=P(p,g.minY-V),ie=P(g.cx,g.cy),te={tl:I,tr:D,br:L,bl:N,rotate:q,center:ie,mt:U,mb:G,ml:F,mr:Y};if(!d)return u&&(u.style.opacity="0",u.style.pointerEvents="none"),te;t.setTransform(1,0,0,1,0,0),t.lineWidth=2;const be=h.sceneLabel?vd.purple:"#3b82f6";t.strokeStyle=be,t.beginPath(),t.moveTo(I.x,I.y),t.lineTo(D.x,D.y),t.lineTo(L.x,L.y),t.lineTo(N.x,N.y),t.closePath(),t.stroke();const B={x:(I.x+D.x)/2,y:(I.y+D.y)/2};t.beginPath(),t.moveTo(B.x,B.y),t.lineTo(q.x,q.y),t.stroke(),t.fillStyle="#ffffff",t.lineWidth=1.5;const K=(ce,Ie)=>{t.beginPath(),t.arc(ce.x,ce.y,Ie==="rotate"?5:6,0,Math.PI*2),t.fill(),t.stroke()},ee=(ce,Ie)=>{t.save(),t.translate(ce.x,ce.y),t.rotate(Ie);const Te=-14/2,ze=-4/2;t.beginPath(),t.moveTo(Te+2,ze),t.arcTo(Te+14,ze,Te+14,ze+4,2),t.arcTo(Te+14,ze+4,Te,ze+4,2),t.arcTo(Te,ze+4,Te,ze,2),t.arcTo(Te,ze,Te+14,ze,2),t.closePath(),t.fill(),t.stroke(),t.restore()};K(I,"scale"),K(D,"scale"),K(L,"scale"),K(N,"scale");const oe=Math.atan2(D.y-I.y,D.x-I.x),ne=Math.atan2(N.y-I.y,N.x-I.x);if(ee(U,oe),ee(G,oe),ee(F,ne),ee(Y,ne),t.fillStyle=be,K(q,"rotate"),h.sceneLabel&&t0(t,h.sceneLabel,Math.min(I.x,D.x,L.x,N.x),Math.min(I.y,D.y,L.y,N.y),e,n),u){const ce={x:(N.x+L.x)/2,y:(N.y+L.y)/2};if(h.sceneLabel){const Ie=zs(ce.y,Gs,n-Gs-40);ce.x=Ie===ce.y?zs(ce.x,64,e-64):e/2,ce.y=Ie}u.style.transform=`translate(${ce.x}px, ${ce.y+16}px) translate(-50%, 0)`,u.style.opacity=h.isActive?"0":"1",u.style.pointerEvents=h.isActive?"none":"auto"}return te},ga=1800,hc=1200,_a=9,i0=4,r0=6,s0=(t,e,n,i,r)=>{const s=r-i;if(s<0||s>=ga+hc)return!1;const a=s<=ga?1:1-(s-ga)/hc;if(a<=0||!Number.isFinite(e)||!Number.isFinite(n))return!1;t.save(),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=a,t.lineCap="round";const o=new Path2D;o.moveTo(e+_a,n),o.arc(e,n,_a,0,Math.PI*2);const l=_a+i0,c=l+r0;return o.moveTo(e+l,n),o.lineTo(e+c,n),o.moveTo(e-l,n),o.lineTo(e-c,n),o.moveTo(e,n+l),o.lineTo(e,n+c),o.moveTo(e,n-l),o.lineTo(e,n-c),t.strokeStyle="rgba(255, 255, 255, 0.9)",t.lineWidth=3.5,t.stroke(o),t.strokeStyle="#9a0ff9",t.lineWidth=1.5,t.stroke(o),t.fillStyle="#9a0ff9",t.beginPath(),t.arc(e,n,1.5,0,Math.PI*2),t.fill(),t.restore(),!0},a0=(t,e)=>{const n=Ed(t,e);return(i,r)=>{const s={x:0,y:0,scale:0,opacity:0};return n(i,r,s),s}},Ed=(t,e)=>(n,i,r)=>{if(!e.isCinematic){const l=t.z-e.camera.z,c=Kt/(Kt+l),u=n*c,f=i*c;r.x=e.centerXScreen+u*e.viewZoom+e.viewPan.x,r.y=e.centerYScreen+f*e.viewZoom+e.viewPan.y,r.scale=c*e.viewZoom,r.opacity=1;const d=e.flatDistort;if(d){const h=r.x-d.cx,g=r.y-d.cy,x=h/d.hx,p=g/d.hy,m=x*x+p*p,y=1+d.k*(d.k<0?Math.min(m,1/(-3*d.k)):m);r.x=d.cx+h*y,r.y=d.cy+g*y}return}let s=(n-t.camX)*t.layerScale,a=(i-t.camY)*t.layerScale;if(!t.isLocked3D&&e.camRot!==0){const l=s*e.cosR-a*e.sinR,c=s*e.sinR+a*e.cosR;s=l,a=c}if(e.isArcOrOrbit&&!t.isLocked3D){const l=e.camera.x-e.shake.x,c=e.camera.y-e.shake.y;s+=(l-e.poiX)*e.arcPivotScale,e.cinematicType==="orbit"&&(a+=(c-e.poiY)*e.arcPivotScale)}let o=1;if(e.distortionK!==0&&!t.isLocked3D&&e.distortOrigin){const l=e.distortOrigin,c=s-l.x,u=a-l.y,f=c/e.distortCenterX,d=u/e.distortCenterY;o=1+e.distortionK*(f*f+d*d),s=l.x+c*o,a=l.y+u*o}else if(e.distortionK!==0&&!t.isLocked3D){const l=s/e.distortCenterX,c=a/e.distortCenterY,u=l*l+c*c;o=1+e.distortionK*u,s*=o,a*=o}r.x=e.centerXScreen+s*e.viewZoom+e.viewPan.x,r.y=e.centerYScreen+a*e.viewZoom+e.viewPan.y,r.scale=t.layerScale*e.viewZoom,r.opacity=t.layerOpacity},o0=(t,e,n,i)=>{t.setTransform(1,0,0,1,0,0),t.strokeStyle="rgba(59, 130, 246, 0.3)",t.lineWidth=1,t.setLineDash([5,5]);const r=e/2+i;t.beginPath(),t.moveTo(r,0),t.lineTo(r,n),t.stroke(),t.setLineDash([])},hn=50,l0=1,c0=2.5,u0=2,d0="rgba(255, 255, 255, 0.4)",h0="rgba(255, 255, 255, 0.6)",f0=(t,e,n,i,r,s)=>{if(e===0||n===0)return;const a=Math.min(l0+Math.max(0,i-1)*.5,c0),o=(0-e/2-r)/i,l=(e-e/2-r)/i,c=(0-n/2-s)/i,u=(n-n/2-s)/i,f=Math.floor(o/hn)*hn,d=Math.ceil(l/hn)*hn,h=Math.floor(c/hn)*hn,g=Math.ceil(u/hn)*hn;t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="exclusion",t.fillStyle=d0,t.beginPath();for(let m=f;m<=d;m+=hn)for(let y=h;y<=g;y+=hn){if(m===0&&y===0)continue;const A=e/2+m*i+r,M=n/2+y*i+s;t.moveTo(A+a,M),t.arc(A,M,a,0,Math.PI*2)}t.fill();const x=e/2+r,p=n/2+s;x>=-4&&x<=e+4&&p>=-4&&p<=n+4&&(t.fillStyle=h0,t.beginPath(),t.arc(x,p,u0,0,Math.PI*2),t.fill()),t.restore()},p0="rgba(248, 249, 250, 0.5)",m0="rgba(5, 5, 5, 0.5)",g0="rgba(0, 0, 0, 0.55)",_0="rgba(255, 255, 255, 0.6)",x0=(t,e,n,i,r,s,a)=>{const o=i,l=e/2+s.x*o+r.x,c=n/2+s.y*o+r.y,u=l+s.w*o,f=c+s.h*o;t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",t.fillStyle=a?m0:p0,t.beginPath(),t.rect(0,0,e,n),t.rect(l,c,u-l,f-c),t.fill("evenodd");const d=Math.round(l)+.5,h=Math.round(c)+.5;t.strokeStyle=a?_0:g0,t.lineWidth=1,t.strokeRect(d,h,Math.round(u)-Math.round(l),Math.round(f)-Math.round(c)),t.restore()},y0=(t,e,n,i,r,s,a,o,l,c)=>{if(!n)return{viewZoomOffset:e};const u=r?r.x:0,f=r?r.y:0,d=r?r.z:c(s),h=a,g=t.z+(i?e:0),x=Math.max(10,h+(d-g)),p=Math.max(5,Math.floor(x*(o/(l*.55)))),m=d+Math.round((g-d)/p)*p,y=m-g;i?e+=y:t.z+=y;const A=h+(d-m);if(A>10){const M=h/Math.max(10,h+(d-g)),T=h/A;if(Number.isFinite(M)&&Number.isFinite(T)&&Math.abs(T)>1e-5){const S=(u-t.x)*M,_=(f-t.y)*M,b=Math.round(S/o)*o,w=Math.round(_/o)*o;t.x=u-b/T,t.y=f-w/T}}return{viewZoomOffset:e}},S0=1.5,M0=8,v0=.85,E0=t=>t-v0*Math.sin(2*Math.PI*t)/(2*Math.PI),b0=t=>Math.min(M0,Math.max(S0,t||0)),Ai={hold:0,offset:0};function T0(t,e){return Ai.hold!==0&&Ai.hold!==e&&(Ai.offset+=t/Ai.hold-t/e),Ai.hold=e,t/e+Ai.offset}function A0(t,e){const n=e.length;if(n===0)return null;if(n===1)return{from:e[0],to:e[0],k:0};const i=2*(n-1),r=(t%i+i)%i,s=Math.floor(r),a=o=>e[o<=n-1?o:i-o];return{from:a(s),to:a((s+1)%i),k:E0(r-s)}}const bd=.68,xa=2,wi=2,w0="diorame-force-blur-compat";let Xr=null;function R0(){if(Xr===null)try{Xr=localStorage.getItem(w0)==="true"}catch{Xr=!1}return Xr}const fc=[null,null];function pc(t,e,n){let i=fc[t];return i||(i=document.createElement("canvas"),fc[t]=i),i.width<e&&(i.width=e),i.height<n&&(i.height=n),i.getContext("2d")}const no=(t,e,n,i,r)=>{if(n<.5||i<4||r<4){t.drawImage(e,0,0);return}const s=pc(0,i+wi,r+wi),a=pc(1,i+wi,r+wi);if(!s||!a){t.drawImage(e,0,0);return}const o=[s,a],l=Math.max(0,Math.floor(Math.log2(Math.min(i,r)/xa))-1),c=Math.log2(Math.max(1,n/bd)),u=Math.min(l,Math.floor(c)),f=Math.min(1,Math.max(0,c-u)),d=S=>[Math.max(xa,Math.round(i/Math.pow(2,S))),Math.max(xa,Math.round(r/Math.pow(2,S)))];let h=e,g=i,x=r,p=0;const m=(S,_)=>{const b=o[p];b.clearRect(0,0,S+wi,_+wi),b.drawImage(h,0,0,g,x,0,0,S,_),h=b.canvas,g=S,x=_,p=1-p};for(let S=1;S<=u;S++)m(...d(S));u===0&&m(i,r);const y=1-p,A=g,M=x;m(...d(u+1));const T=o[y];for(T.save(),T.globalCompositeOperation="destination-out",T.fillStyle=`rgba(0,0,0,${f})`,T.fillRect(0,0,A,M),T.globalCompositeOperation="lighter",T.globalAlpha=f,T.drawImage(h,0,0,g,x,0,0,A,M),T.restore(),h=T.canvas,g=A,x=M,p=1-y;g*4<=i&&x*4<=r;)m(g*2,x*2);t.drawImage(h,0,0,g,x,0,0,i,r)};let Ri=null;function P0(){if(Ri!==null)return Ri;if(typeof window>"u")return!0;try{const t=document.createElement("canvas");t.width=10,t.height=10;const e=t.getContext("2d");return e?(e.fillStyle="rgba(255, 0, 0, 1)",e.fillRect(4,4,2,2),e.clearRect(0,0,10,10),e.filter="blur(2px)",e.fillStyle="rgba(255, 0, 0, 1)",e.fillRect(4,4,2,2),e.filter="none",Ri=e.getImageData(2,2,1,1).data[3]>0,Ri):(Ri=!0,!0)}catch{return Ri=!0,!0}}const Td=()=>P0()&&!R0(),L0="/textures/texture-riso_plus.png",ya=50,mc=170;let Sa=null,hr=!1;function I0(){if(Sa)return Sa;if(hr||typeof window>"u")return null;hr=!0;const t=new Image;return t.src=L0,t.onload=()=>{try{const e=document.createElement("canvas");e.width=t.naturalWidth,e.height=t.naturalHeight;const n=e.getContext("2d");if(!n){hr=!1;return}n.drawImage(t,0,0);const i=n.getImageData(0,0,e.width,e.height),r=i.data,s=mc-ya;for(let a=0;a<r.length;a+=4){const o=r[a];let l;o<=ya?l=0:o>=mc?l=255:l=Math.round((o-ya)/s*255),r[a]=l,r[a+1]=l,r[a+2]=l,r[a+3]=l}n.putImageData(i,0,0),Sa=e}catch{hr=!1}},t.onerror=()=>{hr=!1},null}const D0=(t,e,n,i,r,s)=>{if(i<=.01)return;const a=2e3+(1-Math.pow(i,.5))*4e3,o=of*i,l=Math.max(0,s-a),c=1-Math.exp(-l*o);c>.01&&(t.globalCompositeOperation="source-atop",t.fillStyle=r?"#050505":"#f8f9fa",t.globalAlpha=Math.min(1,c),t.fillRect(0,0,e,n),t.globalAlpha=1,t.globalCompositeOperation="source-over")},C0=(t,e,n,i,r,s=1)=>{t.save();const a=(r?35:20)*s*n+i;t.globalCompositeOperation=r?"lighter":"source-over",t.globalAlpha=r?1:.3+n*.4,Td()?(t.filter=`blur(${a}px)`,t.drawImage(e,0,0)):no(t,e,a,e.width,e.height),t.restore()},N0=(t,e,n,i,r,s,a=1)=>{t.save(),t.globalCompositeOperation="destination-out",t.globalAlpha=i*.6,t.drawImage(r,0,0,e,n);const o=I0();o&&(t.globalCompositeOperation="destination-out",t.globalAlpha=i,t.drawImage(o,0,0,e,n)),s.clearRect(0,0,e,n),s.drawImage(t.canvas,0,0),t.globalCompositeOperation="multiply",t.globalAlpha=i*.15,t.drawImage(s.canvas,0,0),t.globalCompositeOperation="screen",t.globalAlpha=i*.08,t.drawImage(s.canvas,2*a,1*a),t.drawImage(s.canvas,-1*a,-2*a),t.restore()},U0=(t,e,n,i,r,s,a,o)=>{const l=n.getContext("2d"),c=i.getContext("2d");c.clearRect(0,0,r,s),o||(c.fillStyle="#FFFFFF",c.fillRect(0,0,r,s));const u=(h,g,x)=>{l.clearRect(0,0,r,s),o?(l.globalCompositeOperation="source-over",l.drawImage(e,0,0),l.globalCompositeOperation="source-in",l.fillStyle=h,l.fillRect(0,0,r,s),l.globalCompositeOperation="multiply",l.drawImage(e,0,0)):(l.globalCompositeOperation="source-over",l.fillStyle="#FFFFFF",l.fillRect(0,0,r,s),l.drawImage(e,0,0),l.globalCompositeOperation="screen",l.fillStyle=h,l.fillRect(0,0,r,s)),c.globalCompositeOperation=x;const p=(r-r*g)/2,m=(s-s*g)/2;c.drawImage(n,p,m,r*g,s*g)},f=o?["#FF0000","#00FF00","#0000FF"]:["#00FFFF","#FF00FF","#FFFF00"],d=o?"lighten":"multiply";u(f[0],1+.03*a,d),u(f[1],1+.015*a,d),u(f[2],1,d),t.drawImage(i,0,0)},O0=(t,e,n,i)=>{if(i<=.01)return;const r=t.createRadialGradient(e/2,n/2,n/3,e/2,n/2,n*.8);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,`rgba(0,0,0,${.95*i})`),t.fillStyle=r,t.fillRect(0,0,e,n)},F0=(t,e,n,i,r,s=Math.random)=>{t.globalCompositeOperation="overlay",t.globalAlpha=r;const a=s()*100-50,o=s()*100-50,l=t.createPattern(e,"repeat");l?(t.fillStyle=l,t.save(),t.translate(a,o),t.fillRect(-a,-o,n+Math.abs(a),i+Math.abs(o)),t.restore()):t.drawImage(e,0,0),t.globalAlpha=1},B0=(t,e,n,i,r,s)=>{const a=s*123.456,o=S=>{const _=Math.sin(a+S)*1e4;return _-Math.floor(_)};t.save(),t.globalCompositeOperation="overlay";const l=r<=.2?.15:r>=.8?.65:.35;t.globalAlpha=l;const c=Math.hypot(n,i),u=.5,f=Math.min(e.width,e.height),d=c*1.05/f,h=Math.max(u,d),g=f*h,p=Math.max(0,g-c)/2,m=o(1)*Math.PI*2,y=(o(2)-.5)*2*(p*.9),A=(o(3)-.5)*2*(p*.9),M=o(4)>.5?1:-1,T=o(5)>.5?1:-1;t.translate(n/2,i/2),t.rotate(m),t.translate(y,A),t.scale(h*M,h*T),t.drawImage(e,-e.width/2,-e.height/2),t.restore()};let Hn=null;function k0(t,e,n,i){Hn||(Hn=document.createElement("canvas"));const r=e+2*i,s=n+2*i;Hn.width<r&&(Hn.width=r),Hn.height<s&&(Hn.height=s);const a=Hn.getContext("2d");return a?(a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="copy",a.imageSmoothingEnabled=!1,a.drawImage(t,0,0,e,n,i,i,e,n),a.globalCompositeOperation="source-over",a.drawImage(t,0,0,e,1,i,0,e,i),a.drawImage(t,0,n-1,e,1,i,i+n,e,i),a.drawImage(t,0,0,1,n,0,i,i,n),a.drawImage(t,e-1,0,1,n,i+e,i,i,n),a.drawImage(t,0,0,1,1,0,0,i,i),a.drawImage(t,e-1,0,1,1,i+e,0,i,i),a.drawImage(t,0,n-1,1,1,0,i+n,i,i),a.drawImage(t,e-1,n-1,1,1,i+e,i+n,i,i),a.imageSmoothingEnabled=!0,Hn):null}function z0(t,e=!1){const n=Math.ceil(2*t);if(!e)return n;const i=Math.pow(2,Math.floor(Math.log2(Math.max(1,t/bd)))+2);return Math.ceil(n/i)*i}const io=(t,e,n)=>{t.save();const i=Td(),r=e.width,s=e.height,a=z0(n,!i),o=n>.5?k0(e,r,s,a):null;o?(t.translate(-a,-a),i?(t.filter=`blur(${n}px)`,t.drawImage(o,0,0,r+2*a,s+2*a,0,0,r+2*a,s+2*a)):no(t,o,n,r+2*a,s+2*a)):n>.5&&!i?no(t,e,n,r,s):(n>.5&&(t.filter=`blur(${n}px)`),t.drawImage(e,0,0)),t.restore(),t.filter="none"},G0=!(typeof window<"u"&&new URLSearchParams(window.location.search).get("dofprint")==="0"),H0=()=>G0,Lr=3,ro=2,Yr=[];function Ma(t,e){const n=document.createElement("canvas");return n.width=t,n.height=e,n}function V0(t,e){let n=Yr.find(s=>s.w===t&&s.h===e);if(n)return n;const i=Math.max(1,Math.ceil(t/ro)),r=Math.max(1,Math.ceil(e/ro));return n={w:t,h:e,masks:Array.from({length:Lr},()=>Ma(i,r)),soft:Ma(i,r),blur:Ma(t,e)},Yr.unshift(n),Yr.length>2&&Yr.pop(),n}function W0(t,e,n){const i=V0(Math.floor(t),Math.floor(e));for(const r of i.masks)r.getContext("2d").clearRect(0,0,r.width,r.height);return{pool:i,rmax:n,used:new Array(Lr).fill(!1)}}const X0=(t,e)=>e<.5||t.rmax<=0?0:Math.max(0,Math.min(Lr,e/t.rmax*Lr));function Y0(t,e,n){const i=X0(t,n),r=Math.floor(i),s=i-r;t.pool.masks.forEach((a,o)=>{const l=o+1,c=l===r?1:l===r+1?s:0;if(!t.used[o]&&c===0)return;const u=a.getContext("2d");c<1&&(u.globalCompositeOperation="destination-out",u.drawImage(e,0,0,a.width,a.height)),c>0&&(u.globalCompositeOperation="source-over",u.globalAlpha=c,u.drawImage(e,0,0,a.width,a.height),u.globalAlpha=1,t.used[o]=!0),u.globalCompositeOperation="source-over"})}function q0(t,e,n){const{blur:i,soft:r,masks:s}=n.pool,a=i.getContext("2d"),o=r.getContext("2d");t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",s.forEach((l,c)=>{if(!n.used[c])return;const u=n.rmax*(c+1)/Lr;a.clearRect(0,0,i.width,i.height),io(a,e,u),o.clearRect(0,0,r.width,r.height),io(o,l,u/(2*ro)),a.globalCompositeOperation="destination-in",a.drawImage(r,0,0,i.width,i.height),a.globalCompositeOperation="source-over",t.drawImage(i,0,0)}),t.restore()}const Z0=(t,e,n,i)=>{let r=!1;const s=i.intensity,a=i.type,o=i.size;return e.forEach(l=>{if(l.x+=l.vx,l.y+=l.vy,l.rotation+=l.rotationSpeed,l.x>1500?l.x=-1500:l.x<-1500&&(l.x=1500),l.y>1e3?l.y=-1e3:l.y<-1e3&&(l.y=1e3),l.z<=i.z+50&&l.z>i.z-Ae+50){const c=n(l.x,l.y);if(c.opacity>.01){const u=Math.min(1,s*1.5*c.opacity),f=l.shade<.5?Math.floor(l.shade*120):195+Math.floor((l.shade-.5)*120);if(t.fillStyle=`rgba(${f}, ${f}, ${f}, ${u})`,a==="circle")t.beginPath(),t.arc(c.x,c.y,l.r*o*c.scale,0,Math.PI*2),t.fill();else{if(t.save(),t.translate(c.x,c.y),t.rotate(l.rotation),a==="square"){const d=l.r*o*c.scale*2;t.fillRect(-d/2,-d/2,d,d)}else{const d=l.r*o*c.scale;if(t.beginPath(),l.strokeShape.length){t.moveTo(l.strokeShape[0].x*d,l.strokeShape[0].y*d);for(let h=1;h<l.strokeShape.length;h++)t.lineTo(l.strokeShape[h].x*d,l.strokeShape[h].y*d)}t.fill()}t.restore()}r=!0}}}),r},K0=t=>{let e=parseInt(t.slice(1,3),16)/255,n=parseInt(t.slice(3,5),16)/255,i=parseInt(t.slice(5,7),16)/255;const r=Math.max(e,n,i),s=Math.min(e,n,i);let a=0,o=0,l=(r+s)/2;if(r!==s){const c=r-s;switch(o=l>.5?c/(2-r-s):c/(r+s),r){case e:a=(n-i)/c+(n<i?6:0);break;case n:a=(i-e)/c+2;break;case i:a=(e-n)/c+4;break}a/=6}return{h:a*360,s:o*100,l:l*100}},$0=(t,e,n)=>{n/=100;const i=e*Math.min(n,1-n)/100,r=s=>{const a=(s+t/30)%12,o=n-i*Math.max(Math.min(a-3,9-a,1),-1);return Math.round(255*o).toString(16).padStart(2,"0")};return`#${r(0)}${r(8)}${r(4)}`},ji=(t,e,n)=>{const i=K0(t),r=10+e*30;return n==="light"?(i.l=Math.min(92,i.l+r),i.s>0&&(i.s=Math.min(100,i.s+e*10))):(i.l=Math.max(20,i.l-r),i.s>0&&(i.s=Math.min(100,i.s+e*30))),$0(i.h,i.s,i.l)},er=(t,e)=>{const n=parseInt(t.slice(1,3),16),i=parseInt(t.slice(3,5),16),r=parseInt(t.slice(5,7),16);return`rgba(${n},${i},${r},${e})`},J0=(t,e,n,i,r,s,a)=>{if(!n)return!1;let o=!1;const l=e.fontSize||40,c=n.x,u=n.y,f=10,[d,h,g,x]=Ur(e),p=i(c,u),m=i(c+f*d,u+f*h),y=i(c+f*g,u+f*x);if(p.opacity>.01){o=!0;const A=(m.x-p.x)/f,M=(m.y-p.y)/f,T=(y.x-p.x)/f,S=(y.y-p.y)/f;t.save(),t.setTransform(A,M,T,S,p.x+r,p.y+s);const _=ll(e,l);t.font=_.font,t.letterSpacing=_.letterSpacing,t.globalAlpha=p.opacity,t.textAlign=_.align,t.textBaseline="middle";const b=_.totalHeight,w=Math.round(Math.abs(e.zIndex/Ae));if((a.layerRenderModes?.[w]||"flat")==="grad"){let I=0;for(const K of _.lines){const ee=t.measureText(K.text).width;ee>I&&(I=ee)}const D=_.align;let L=0,N=I;D==="center"?(L=-I/2,N=I/2):D==="right"&&(L=-I,N=0);const U=-b/2,G=b/2,F=(L+N)/2,Y=(U+G)/2,V=a.layerGradParams?.[w]||It,q=V.angle*Math.PI/180,ie=Math.hypot(N-L,G-U)/2,te=t.createLinearGradient(F-Math.cos(q)*ie,Y-Math.sin(q)*ie,F+Math.cos(q)*ie,Y+Math.sin(q)*ie),be=e.color,B=V.intensity;if(V.gradType==="fade"){const K=Math.max(0,1-(.2+B*.8));te.addColorStop(0,er(be,1)),te.addColorStop(1,er(be,K))}else te.addColorStop(0,ji(be,B,"light")),te.addColorStop(.5,be),te.addColorStop(1,ji(be,B,"dark"));t.fillStyle=te}else t.fillStyle=e.color;_.lines.forEach(I=>{t.fillText(I.text,0,I.y)}),t.restore()}return o},Q0=(t,e,n,i,r,s,a,o,l,c)=>{const u=e.originalPoints[0],f=e.originalPoints[e.originalPoints.length-1];if(o&&Math.hypot(u.x-f.x,u.y-f.y)<.15){const h=n(u.x,u.y),g=Math.round((h.x+r)/a)*a,x=Math.round((h.y+s)/a)*a;e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const p=Math.max(a,Math.round((e.brushThickness||20)*h.scale/a)*a);t.strokeStyle=e.color,t.lineWidth=p,t.lineCap="round",t.beginPath(),t.moveTo(g,x),t.lineTo(g,x),t.stroke()}else{const h=[];let g=0;e.originalPoints.forEach(M=>{const T=n(M.x,M.y);let S=T.x+r,_=T.y+s;o&&(S=Math.round(S/a)*a,_=Math.round(_/a)*a),h.push({x:S,y:_}),g+=T.scale});let x=h;o&&(x=x.filter((M,T)=>T===0||M.x!==x[T-1].x||M.y!==x[T-1].y));const p=h.length>0?g/h.length:l;e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const m=Math.round(Math.abs(e.zIndex/Ae));if((c.layerRenderModes?.[m]||"flat")==="grad"){let M=1/0,T=-1/0,S=1/0,_=-1/0;for(let G=0;G<x.length;G++){const F=x[G].x,Y=x[G].y;F<M&&(M=F),F>T&&(T=F),Y<S&&(S=Y),Y>_&&(_=Y)}const b=(M+T)/2,w=(S+_)/2,P=c.layerGradParams?.[m]||It,I=P.angle*Math.PI/180,D=Math.hypot(T-M,_-S)/2,L=t.createLinearGradient(b-Math.cos(I)*D,w-Math.sin(I)*D,b+Math.cos(I)*D,w+Math.sin(I)*D),N=e.color,U=P.intensity;if(P.gradType==="fade"){const G=Math.max(0,1-(.2+U*.8));L.addColorStop(0,er(N,1)),L.addColorStop(1,er(N,G))}else L.addColorStop(0,ji(N,U,"light")),L.addColorStop(.5,N),L.addColorStop(1,ji(N,U,"dark"));t.strokeStyle=L}else t.strokeStyle=e.color;const A=(e.brushThickness||20)*p;t.lineWidth=o?Math.max(A,c.pixelArtSize||4):A,t.lineCap="round",t.lineJoin="round",i?dl(t,x):Ln(t,x),t.stroke()}},j0=(t,e,n)=>{t.globalCompositeOperation="destination-out",t.fillStyle="#000000",t.strokeStyle="#000000",n?dl(t,e):Ln(t,e),t.fill()},e_=(t,e,n,i,r,s)=>{e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const a=Math.round(Math.abs(e.zIndex/Ae));if((s.layerRenderModes?.[a]||"flat")==="grad"&&!e.isEraser){let l=1/0,c=-1/0,u=1/0,f=-1/0;for(let M=0;M<n.length;M++){const T=n[M].x,S=n[M].y;T<l&&(l=T),T>c&&(c=T),S<u&&(u=S),S>f&&(f=S)}const d=(l+c)/2,h=(u+f)/2,g=s.layerGradParams?.[a]||It,x=g.angle*Math.PI/180,p=Math.hypot(c-l,f-u)/2,m=t.createLinearGradient(d-Math.cos(x)*p,h-Math.sin(x)*p,d+Math.cos(x)*p,h+Math.sin(x)*p),y=e.color,A=g.intensity;if(g.gradType==="fade"){const M=Math.max(0,1-(.2+A*.8));m.addColorStop(0,er(y,1)),m.addColorStop(1,er(y,M))}else m.addColorStop(0,ji(y,A,"light")),m.addColorStop(.5,y),m.addColorStop(1,ji(y,A,"dark"));t.fillStyle=m}else t.fillStyle=e.color;r?dl(t,i):Ln(t,i),t.fill()},Vn={x:0,y:0,scale:0,opacity:0},t_=[],Ht=[];function n_(t,e,n,i,r,s,a,o){const{isPixelArt:l,pSize:c,S:u,viewZoom:f}=o,d=n,h=e.originalPoints&&e.originalPoints.length>0&&e.brushMode==="uniform",g=d.length;let x=1;if(h)g>0&&(i(d[0].x,d[0].y,Vn),Vn.opacity<x&&(x=Vn.opacity)),Ht.length=0;else{for(let M=0;M<g;M++){const T=d[M];i(T.x,T.y,Vn);const S=t_[M]??={x:0,y:0};S.x=Vn.x+s,S.y=Vn.y+a,Ht[M]=S,Vn.opacity<x&&(x=Vn.opacity)}Ht.length=g}if(!(g>1&&x>.01))return!1;if(l&&!h&&!e.isEraser&&e.points.length<=3&&Ht.length>0)return!0;t.globalAlpha=x;let m=Ht,y=!1;const A=e.brushMode==="tapered"&&!e.isEraser&&e.originalPoints!=null&&e.originalPoints.length>=2&&Math.hypot(e.originalPoints[0].x-e.originalPoints[e.originalPoints.length-1].x,e.originalPoints[0].y-e.originalPoints[e.originalPoints.length-1].y)<.15;if(l){y=!0;const M=Math.max(2,o.pixelArtSize||4)*u;m=Ht.map(T=>({x:Math.round(T.x/M)*M,y:Math.round(T.y/M)*M})),m=m.filter((T,S)=>S===0||T.x!==m[S-1].x||T.y!==m[S-1].y),m.length<2&&Ht.length>=2&&(m=[{x:Math.round(Ht[0].x/M)*M,y:Math.round(Ht[0].y/M)*M},{x:Math.round(Ht[Ht.length-1].x/M)*M,y:Math.round(Ht[Ht.length-1].y/M)*M}])}if(h)Q0(t,e,r,y,s,a,c,l,f,{layerRenderModes:o.layerRenderModes,layerGradParams:o.layerGradParams,pixelArtSize:o.pixelArtSize});else if(e.isEraser)j0(t,m,y);else if(A){const M=r(e.originalPoints[0].x,e.originalPoints[0].y);let T=M.x+s,S=M.y+a;l&&(T=Math.round(T/c)*c,S=Math.round(S/c)*c),e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const _=l?Math.max(c,Math.round((e.brushThickness||20)*M.scale/c)*c):(e.brushThickness||20)*M.scale;t.strokeStyle=e.color,t.lineWidth=_,t.lineCap="round",t.beginPath(),t.moveTo(T,S),t.lineTo(T,S),t.stroke()}else e_(t,e,Ht,m,y,{layerRenderModes:o.layerRenderModes,layerGradParams:o.layerGradParams});return t.globalCompositeOperation="source-over",t.globalAlpha=1,!0}function i_(t,e,n,i,r,s,a,o=!1){const l=o?r_(t):t.charCodeAt(0)+(t.charCodeAt(1)||0),c=Math.sin(l+e*12.9898)*43758.5453,u=Math.cos(l+e*78.233)*43758.5453,f=(n<=.2?2:n>=.8?8:4)*i;let d=(c-Math.floor(c))*f-f/2,h=(u-Math.floor(u))*f-f/2;r&&(d=Math.round(d/s)*s,h=Math.round(h/s)*s),a.x=d,a.y=h}function r_(t){let e=0;for(let n=0;n<t.length;n++)e=(e*31+t.charCodeAt(n))%9973;return e}function s_(t,e){const n=e.currentTransform,i=e.centerX,r=e.centerY,s=Math.sin(n.rotation),a=Math.cos(n.rotation),o=n.scaleX!==void 0||n.scaleY!==void 0,l=o?Math.max(.01,n.scaleX??n.scale):n.scale,c=o?Math.max(.01,n.scaleY??n.scale):n.scale;let u=t;return t.type==="text"&&(u={...t,...nl(t,{rotation:n.rotation,scale:n.scale,sx:l,sy:c,nonUniform:o})}),{points:t.points.map(d=>{const h=d.x-i,g=d.y-r,x=(h*a-g*s)*l,p=(h*s+g*a)*c;return{...d,x:x+i+n.x,y:p+r+n.y}}),previewShape:u}}function a_(t,e,n){const i=e.currentTransform,{centerX:r,centerY:s,dx:a,dy:o}=gd({rotation:i.rotation,scale:i.scale,dx:i.x,dy:i.y,centerX:e.centerX,centerY:e.centerY},n),l=i.scaleX!==void 0||i.scaleY!==void 0,c=l?Math.max(.01,i.scaleX??i.scale):i.scale,u=l?Math.max(.01,i.scaleY??i.scale):i.scale,f=l?Math.sqrt(Math.abs(c*u)):Math.abs(i.scale),d=Math.cos(i.rotation),h=Math.sin(i.rotation);return(g,x,p)=>{const m=g-r,y=x-s;t((m*d-y*h)*c+r+a,(m*h+y*d)*u+s+o,p),p.scale*=f}}const o_=(t,e,n,i)=>{const{tool:r,palette:s,currentColorIndex:a,currentBrushThickness:o,isDrawBehind:l,isDrawInside:c,isSymmetryEnabled:u,viewZoom:f}=i;let d=!1,h=0;const g=e.map(p=>{const m=n(p.x,p.y);return h+=m.scale,{x:m.x,y:m.y}}),x=g.length>0?h/g.length:f;if(g.length>1&&(d=!0,r==="eraser"?(t.globalCompositeOperation="destination-out",t.fillStyle="#000000",Ln(t,g),t.fill(),t.globalCompositeOperation="source-over",t.strokeStyle="rgba(255,255,255,0.8)",t.lineWidth=1*f,t.setLineDash([5*f,5*f]),t.stroke(),t.setLineDash([])):r==="brush"?(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.strokeStyle=s[a],t.lineWidth=o*x,t.lineCap="round",t.lineJoin="round",Ln(t,g),t.stroke()):(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.fillStyle=s[a],Ln(t,g),t.fill()),t.globalCompositeOperation="source-over"),u){let p=0;const m=e.map(A=>{const M=n(-A.x,A.y);return p+=M.scale,{x:M.x,y:M.y}}),y=m.length>0?p/m.length:f;m.length>1&&(r==="eraser"?(t.globalCompositeOperation="destination-out",t.fillStyle="#000000",Ln(t,m),t.fill(),t.globalCompositeOperation="source-over",t.strokeStyle="rgba(255,255,255,0.8)",t.lineWidth=1*f,t.setLineDash([5*f,5*f]),t.stroke(),t.setLineDash([])):r==="brush"?(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.strokeStyle=s[a],t.lineWidth=o*y,t.lineCap="round",t.lineJoin="round",Ln(t,m),t.stroke()):(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.fillStyle=s[a],Ln(t,m),t.fill()),t.globalCompositeOperation="source-over")}return t.globalCompositeOperation="source-over",d},Ad=[[0,32,8,40],[48,16,56,24],[12,44,4,36],[60,28,52,20]],wd=[[0,0,0],[85,255,255],[255,85,255],[255,255,255]],Rd=[[0,0,0],[255,0,0],[0,255,0],[0,0,255],[255,255,0],[0,255,255],[255,0,255],[255,255,255]],Pd=[[0,0,0],[29,43,83],[126,37,83],[0,135,81],[171,82,54],[95,87,79],[194,195,199],[255,241,232],[255,0,77],[255,163,0],[255,236,39],[0,228,54],[41,173,255],[131,118,156],[255,119,168],[255,204,170]],Ld=[[8,24,8],[15,56,15],[30,80,30],[48,98,48],[85,130,35],[139,172,15],[155,188,15],[205,230,80]],Id=[[20,12,28],[68,36,52],[48,52,109],[78,74,78],[133,76,48],[52,101,36],[208,70,72],[117,113,97],[89,125,206],[210,125,44],[133,149,161],[218,212,94],[83,95,95]],hl=18,va=new Int32Array(1<<hl).fill(-1),gc=new Uint8Array(1<<hl);let _c="";function Dd(t,e,n,i,r,s){const a=Ad,o=i||4;let l="quantize",c=null,u=4;o<=2?l="1bit":o<=4?(l="palette",c=wd):o<=6?(l="palette",c=Rd):o<=8?(l="palette",c=Pd):o===10?(l="quantize",u=5):o===12?(l="palette",c=Ld):o===14?(l="palette",c=Id):o>=16&&(l="original");const f=(p,m,y,A)=>{let M=1/0,T=A[0];for(let S=0;S<A.length;S++){const _=A[S],b=(p-_[0])*(p-_[0])+(m-_[1])*(m-_[1])+(y-_[2])*(y-_[2]);b<M&&(M=b,T=_)}return T},d=255/(u-1),h=r??0,g=l==="original"&&h>0&&s?s.map(p=>{const m=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(p);return m?[parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)]:[0,0,0]}):null,x=l==="palette"&&c?c:null;if(x){const p=`${o}|${h}`;p!==_c&&(va.fill(-1),_c=p)}for(let p=0;p<n;p++){const m=h>0?a[p%4]:null,y=a[p%4],A=p%4*4;for(let M=0;M<e;M++){const T=(p*e+M)*4,S=t[T+3];if(S===0)continue;if(S<255){const P=y[M%4]/64;if(S/255>P)t[T+3]=255;else{t[T+3]=0;continue}}let _=t[T],b=t[T+1],w=t[T+2];if(x){const P=(m?A+M%4:0)<<24|_<<16|b<<8|w,I=Math.imul(P,2654435761)>>>32-hl;let D;if(va[I]===P)D=x[gc[I]];else{if(m){const L=12.8*h,N=(m[M%4]-31.5)/32*L;_=Math.max(0,Math.min(255,_+N)),b=Math.max(0,Math.min(255,b+N)),w=Math.max(0,Math.min(255,w+N))}D=f(_,b,w,x),va[I]=P,gc[I]=x.indexOf(D)}t[T]=D[0],t[T+1]=D[1],t[T+2]=D[2];continue}if(m){const I=(l==="1bit"?64:l==="palette"||l==="original"?32:d)*.4*h,D=(m[M%4]-31.5)/32*I;_=Math.max(0,Math.min(255,_+D)),b=Math.max(0,Math.min(255,b+D)),w=Math.max(0,Math.min(255,w+D))}if(l==="original")if(h>0&&g&&g.length>0){const P=t[T],I=t[T+1],D=t[T+2],L=f(P,I,D,g),N=(P-L[0])*(P-L[0])+(I-L[1])*(I-L[1])+(D-L[2])*(D-L[2]),U=Math.max(0,Math.min(1,(N-20)/780));let G=U*U*(3-2*U);if(G=Math.pow(G,.65),G>.01&&m){const Y=12.8*h*G,V=(m[M%4]-31.5)/32*Y,q=Math.max(0,Math.min(255,P+V)),ie=Math.max(0,Math.min(255,I+V)),te=Math.max(0,Math.min(255,D+V)),be=f(q,ie,te,g);t[T]=be[0],t[T+1]=be[1],t[T+2]=be[2]}else t[T]=L[0],t[T+1]=L[1],t[T+2]=L[2]}else h>0&&(t[T]=_,t[T+1]=b,t[T+2]=w);else if(l==="1bit"){const I=.299*_+.587*b+.114*w>128?255:0;t[T]=I,t[T+1]=I,t[T+2]=I}else l==="quantize"&&(t[T]=Math.floor(_/d+.5)*d,t[T+1]=Math.floor(b/d+.5)*d,t[T+2]=Math.floor(w/d+.5)*d)}}}const l_=(t,e,n,i,r,s,a)=>{Nd(t.canvas,e,n,i),Od(t,e,n,i,r,s,a)},Cd=t=>t.getContext("2d",{willReadFrequently:!0}),Nd=(t,e,n,i)=>{const r=Cd(i);r.imageSmoothingEnabled=!1,r.clearRect(0,0,i.width,i.height),r.drawImage(t,0,0,e,n,0,0,i.width,i.height)},Ud=(t,e,n,i)=>{t.save(),t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!1,t.drawImage(i,0,0,i.width,i.height,0,0,e,n),t.restore()},Od=(t,e,n,i,r,s,a)=>{const o=Cd(i),l=o.getImageData(0,0,i.width,i.height);Dd(l.data,i.width,i.height,r,s,a),o.putImageData(l,0,0),Ud(t,e,n,i)},Fd=typeof window<"u"&&new URLSearchParams(window.location.search).get("pixelgl")!=="0",Hs=32,c_=`#version 300 es
void main() { gl_Position = vec4(float((gl_VertexID << 1) & 2) * 2.0 - 1.0, float(gl_VertexID & 2) * 2.0 - 1.0, 0.0, 1.0); }`,u_=`#version 300 es
precision highp float; precision highp int;
uniform sampler2D uSrc; uniform vec2 uSrcSize; uniform vec2 uDstSize;
uniform vec3 uPal[${Hs}]; uniform int uPalN; uniform float uDScale;
out vec4 o;
const float B[16] = float[16](${Ad.flat().map(t=>t.toFixed(1)).join(", ")});
void main() {
	float x = floor(gl_FragCoord.x), y = uDstSize.y - 1.0 - floor(gl_FragCoord.y);
	vec4 c = texelFetch(uSrc, ivec2(floor((vec2(x, y) + 0.5) * uSrcSize / uDstSize)), 0);
	float a = floor(c.a * 255.0 + 0.5);
	float bayer = B[int(mod(y, 4.0)) * 4 + int(mod(x, 4.0))];
	if (a == 0.0 || (a < 255.0 && !(a / 255.0 > bayer / 64.0))) { o = vec4(0.0); return; }
	vec3 rgb = floor(clamp(c.rgb * (1.0 / c.a), 0.0, 1.0) * 255.0 + 0.5);
	if (uDScale > 0.0) rgb = clamp(rgb + (bayer - 31.5) / 32.0 * uDScale, 0.0, 255.0);
	float best = 1e20; vec3 pick = uPal[0];
	for (int i = 0; i < ${Hs}; i++) {   // no break in loops (ANGLE / D3D, REFERENCE.md §14): a guard instead
		if (i < uPalN) { vec3 d = rgb - uPal[i]; float dist = dot(d, d); if (dist < best) { best = dist; pick = uPal[i]; } }
	}
	o = vec4(pick / 255.0, 1.0);
}`,Bd=t=>{const e=t||4;return e<=2?null:e<=4?wd:e<=6?Rd:e<=8?Pd:e===12?Ld:e===14?Id:null};let Gt,xc=0;const d_=2e3;function h_(){const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;t.addEventListener("webglcontextlost",o=>{o.preventDefault(),Gt&&Gt.canvas===t&&(Gt=void 0)});const n=(o,l)=>{const c=e.createShader(o);return e.shaderSource(c,l),e.compileShader(c),c},i=e.createProgram();if(e.attachShader(i,n(e.VERTEX_SHADER,c_)),e.attachShader(i,n(e.FRAGMENT_SHADER,u_)),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return console.error("pixelArtGl:",e.getProgramInfoLog(i)),null;e.useProgram(i),e.bindTexture(e.TEXTURE_2D,e.createTexture());for(const o of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,o,e.NEAREST);for(const o of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,o,e.CLAMP_TO_EDGE);e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const r=Object.fromEntries(["uSrc","uSrcSize","uDstSize","uPal","uPalN","uDScale"].map(o=>[o,e.getUniformLocation(i,o)])),s=e.getParameter(e.MAX_VIEWPORT_DIMS),a=Math.min(e.getParameter(e.MAX_TEXTURE_SIZE),s[0],s[1]);return{canvas:t,gl:e,u:r,palette:null,flat:new Float32Array(Hs*3),maxSize:a}}const f_=t=>Fd&&Bd(t)!==null;function p_(t,e,n,i,r,s,a){const o=Bd(s);if(!Fd||!o||((Gt===void 0||Gt===null&&performance.now()>=xc)&&(Gt=h_(),Gt||(xc=performance.now()+d_)),!Gt||Gt.gl.isContextLost()))return!1;const{canvas:l,gl:c,u,maxSize:f}=Gt;return t.canvas.width>f||t.canvas.height>f||i>f||r>f?!1:((l.width!==i||l.height!==r)&&(l.width=i,l.height=r),c.viewport(0,0,i,r),c.uniform1i(u.uSrc,0),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,t.canvas),Gt.palette!==o&&(Gt.flat=new Float32Array(Hs*3),o.forEach((d,h)=>Gt.flat.set(d,h*3)),Gt.palette=o),c.uniform3fv(u.uPal,Gt.flat),c.uniform1i(u.uPalN,o.length),c.uniform2f(u.uSrcSize,e,n),c.uniform2f(u.uDstSize,i,r),c.uniform1f(u.uDScale,a>0?32*.4*a:0),c.drawArrays(c.TRIANGLES,0,3),t.save(),t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!1,t.drawImage(l,0,0,i,r,0,0,e,n),t.restore(),!0)}const m_=(t,e,n,i,r)=>{if(kd(t,r),r.isPixelArt&&i){const s=r.postProcessing.pixelArtDepth??4,a=r.postProcessing.pixelArtDither??0;p_(t,r.w,r.h,i.width,i.height,s,a)||l_(t,r.w,r.h,i,s,a,r.palette)}zd(e,n,r)},kd=(t,e)=>{e.shapePattern&&!e.isPixelArt&&(t.globalCompositeOperation="source-atop",t.fillStyle=e.shapePattern,t.fillRect(0,0,e.w,e.h),t.globalCompositeOperation="source-over"),e.fxEnabled&&e.postProcessingEnabled.fog&&D0(t,e.w,e.h,e.postProcessing.fog,e.isDarkMode,e.FL+e.layerAvgZ)},zd=(t,e,n)=>{const i=n.postProcessing.glow,r=n.fxEnabled&&n.postProcessingEnabled.dof?Math.min(Math.abs(n.layerAvgZ-n.fxFocusDist)/1e3*(n.FL/400)*4,30*n.postProcessing.dof)*n.scale:0;n.dofPrint&&Y0(n.dofPrint,e,r);const s=n.dofPrint?0:r;n.fxEnabled&&n.postProcessingEnabled.glow&&i>.01&&C0(t,e,i,s,n.isDarkMode,n.scale),io(t,e,s)},g_=(t,e,n)=>(t.current||(t.current=document.createElement("canvas")),(t.current.width!==e||t.current.height!==n)&&(t.current.width=e,t.current.height=n),t.current),Ea={x:0,y:0};function qr(t,e,n,i,r,s){const a=e.state,o=e.renderScale??1,l=e.isDrawing,c=e.currentPoints,u=i.isCinematic,f=i.fxEnabled,d=i.isPixelArt,h=i.pSize*o,g=i.FL,x=i.fxFocusDist,p=i.effectiveCameraZ,m=i.viewZoom,y=i.viewPan,A=i.centerXScreen,M=i.centerYScreen,T=i.logicalCenterX,S=i.logicalCenterY,_=i.camRot,b=i.cosR,w=i.sinR,P=i.poiX,I=i.poiY,D=i.isArcOrOrbit,L=i.arcPivotScale,N=i.distortionK,U=i.currentCamera,G=i.w,F=i.h,Y=i.activeZ,V=i.wiggleFrame,q=i.shapePattern,ie=Math.round(Math.abs(t/Ae));if(a.hiddenLayers.includes(ie))return!1;const te=Qn(a),be=u&&!te,B=be&&a.locked3DLayers.includes(ie),K=e.shapesByZ.get(t)||[],ee=a.isAnimationMode&&(!be||a.isAnimationFlatZ),oe=ee?0:t*a.layerSpacingFactor,ne=ee?0:!be||B?oe:oe*pi,ce=B?0:U.x,Ie=B?0:U.y,Pe=ee?be?p-U.z:0:B?0:te?U.z:p,we=ne-Pe,Re=be?g:Kt;if(Re+we<=Us)return!1;const Te=Re/(Re+we),ze=Re+we<250?Math.max(0,(Re+we-Us)/200):1;if(ze<=0)return!1;const Ve=e.helperCanvasRef.current.getContext("2d");Ve.clearRect(0,0,G,F),Ve.globalAlpha=1,Ve.globalCompositeOperation="source-over";let Qe=!1;const Oe=te&&a.locked3DLayers.includes(ie);let lt=te?a.isAnimationMode?U.z-p:t*a.layerSpacingFactor*(Oe?1:pi)-(Oe?0:p):we;const nt={z:t,isLocked3D:B,camX:ce,camY:Ie,layerScale:Te,layerOpacity:ze},ct={isCinematic:be,camera:U,viewZoom:m,viewPan:y,centerXScreen:A,centerYScreen:M,distortCenterX:T,distortCenterY:S,camRot:_,cosR:b,sinR:w,poiX:P,poiY:I,isArcOrOrbit:D,arcPivotScale:L,distortionK:N,distortOrigin:i.distortOrigin,cinematicType:a.cinematicType,shake:e.lastShakeRef.current,flatDistort:rp(te,N,Oe)?{...ia(a)?{cx:A,cy:M,hx:A,hy:M}:sp(a.format,U.z,a.isAnimationMode,m,y,A,M),k:N}:null},gt=a.mode==="drawing"&&a.tool==="move"&&e.transformState.isActive,Tt=Ed(nt,ct),k=gt&&a.moveAllLayers?a_(Tt,e.transformState,md(a,t)):Tt,ut=(le,xe)=>{const R={x:0,y:0,scale:0,opacity:0};return k(le,xe,R),R};f&&a.postProcessingEnabled.particles&&a.postProcessing.particles>.01&&Z0(Ve,e.particles,ut,{z:t,intensity:a.postProcessing.particles,type:a.postProcessing.particleType,size:a.postProcessing.particleSize??1})&&(Qe=!0);const et={isPixelArt:d,pSize:h,S:o,viewZoom:m,pixelArtSize:a.postProcessing.pixelArtSize,layerRenderModes:a.layerRenderModes,layerGradParams:a.layerGradParams},je=f&&a.postProcessingEnabled.wiggle,de=gt&&!a.moveAllLayers,pe=a.currentLayerIndex*-Ae;if(s?.ready?(s.drawTo(Ve),Qe=s.inked):cl(Ve,K,(le,xe)=>{if(xe.points.length===0)return;let R=0,v=0;je&&(i_(xe.id,V,a.postProcessing.wiggle,o,d,h,Ea,xe.type==="image"),R=Ea.x,v=Ea.y);let z=xe.points,re=xe;if(de&&xe.zIndex===pe){const Q=s_(xe,e.transformState);z=Q.points,re=Q.previewShape}if(xe.type==="text"&&xe.text){J0(le,re,z[0],ut,R,v,{layerRenderModes:a.layerRenderModes,layerGradParams:a.layerGradParams})&&(Qe=!0);return}if(xe.type==="image"){Md(le,xe,z.map(Q=>ut(Q.x,Q.y)),a.images,R,v,{world:z,project:ut})&&(Qe=!0);return}n_(le,xe,z,k,ut,R,v,et)&&(Qe=!0)}),s?.keep(Ve.canvas,Qe),!e.skipLiveStroke&&l&&c.length>0&&t===Y&&o_(Ve,c,ut,{tool:a.tool,palette:a.palette,currentColorIndex:a.currentColorIndex,currentBrushThickness:a.currentBrushThickness,isDrawBehind:a.isDrawBehind,isDrawInside:a.isDrawInside,isSymmetryEnabled:a.isSymmetryEnabled,viewZoom:m})&&(Qe=!0),Qe){const le=Math.max(2,a.postProcessing.pixelArtSize||4)*o,xe=d?g_(e.pixelCanvasRef,Math.ceil(G/le),Math.ceil(F/le)):null,R={w:G,h:F,scale:o,shapePattern:q,isPixelArt:d,fxEnabled:f,FL:g,layerAvgZ:lt,fxFocusDist:x,isDarkMode:a.isDarkMode,palette:a.palette,postProcessing:{fog:a.postProcessing.fog,pixelArtSize:a.postProcessing.pixelArtSize,pixelArtDepth:a.postProcessing.pixelArtDepth,pixelArtDither:a.postProcessing.pixelArtDither,glow:a.postProcessing.glow,dof:a.postProcessing.dof},postProcessingEnabled:{fog:a.postProcessingEnabled.fog,glow:a.postProcessingEnabled.glow,dof:a.postProcessingEnabled.dof},dofPrint:i.dofPrint},v=e.helperCanvasRef.current;r&&xe?(kd(Ve,R),r.add(Ve,G,F,xe,{depth:R.postProcessing.pixelArtDepth??4,dither:R.postProcessing.pixelArtDither??0,palette:R.palette},()=>zd(n,v,R))):m_(Ve,n,v,xe,R)}return Qe}const __=new Set(["shapes","history","historyIndex","layerBrushSettings","isDirty","isDrawing"]),x_=2,y_={on:typeof window>"u"||new URLSearchParams(window.location.search).get("drawcache")!=="0"};function S_(t,e){if(t===e)return!0;const n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(i=>t[i]===e[i]||__.has(i))}function M_(t,e){return t.length===e.length&&t.every((n,i)=>n===e[i]||n.length===e[i].length&&n.every((r,s)=>r===e[i][s]))}class fl{canvas=null;shapes=[];still=0;ready=!1;inked=!1;watch(e){M_(this.shapes,e)?this.still++:(this.still=0,this.ready=!1),this.shapes=e}reset(){this.still=-1,this.ready=!1}drawTo(e){this.inked&&e.drawImage(this.canvas,0,0)}keep(e,n){if(!(this.ready||this.still<x_)){if(n){this.canvas||(this.canvas=document.createElement("canvas"),this.canvas.addEventListener("contextlost",Xi),this.canvas.addEventListener("contextrestored",Xi));const i=this.canvas;(i.width!==e.width||i.height!==e.height)&&(i.width=e.width,i.height=e.height);const r=i.getContext("2d");if(!r||yc(r)||yc(e.getContext("2d")))return;r.globalCompositeOperation="copy",r.drawImage(e,0,0)}this.inked=n,this.ready=!0}}release(){this.canvas&&(this.canvas.width=this.canvas.height=0),this.canvas=null,this.reset()}}const yc=t=>!t||!!t.isContextLost?.(),vr=new fl,so=new fl;let Er=[];const Sc=()=>[vr,so,...Er];let bs=null;function Xi(){bs=null}let Mc=!1;function v_(){Mc||(Mc=!0,window.addEventListener(Bu,Xi),document.fonts?.addEventListener?.("loadingdone",Xi),document.addEventListener("visibilitychange",Xi),window.addEventListener("pageshow",Xi))}function E_(t,e,n,i,r,s){if(e.skipCinematicOverlays||e.renderZsOverride||(e.renderScale??1)!==1)return!1;const a=e.state;if(a.moveAllLayers&&a.tool==="move"&&e.transformState.isActive)return!1;if(!y_.on||a.mode!=="drawing"||a.isAnimationMode)return Sc().forEach(d=>d.release()),Er=[],bs=null,!1;v_();const o=n.currentCamera,l=bs;(!l||l.canvas!==t.canvas||l.w!==n.w||l.h!==n.h||l.pattern!==n.shapePattern||l.camera.x!==o.x||l.camera.y!==o.y||l.camera.z!==o.z||l.camera.rotation!==o.rotation||!S_(l.state,a))&&Sc().forEach(d=>d.reset()),bs={state:a,canvas:t.canvas,camera:{...o},w:n.w,h:n.h,pattern:n.shapePattern};const c=d=>e.shapesByZ.get(d)??[],u=r.filter(d=>d>n.activeZ),f=r.filter(d=>d<n.activeZ);if(vr.watch(u.map(c)),vr.ready)vr.drawTo(i);else{let d=!1;for(const h of u)s(h,null)&&(d=!0);vr.keep(i.canvas,d)}for(r.includes(n.activeZ)&&(so.watch([c(n.activeZ)]),s(n.activeZ,a.tool==="move"&&e.transformState.isActive?null:so));Er.length>f.length;)Er.pop().release();return f.forEach((d,h)=>{const g=Er[h]??=new fl;g.watch([c(d)]),g.ready?g.drawTo(i):g.keep(e.helperCanvasRef.current,s(d,null))}),!0}const Ts=typeof window<"u"?new URLSearchParams(window.location.search).get("pixelbatch"):null,b_=()=>typeof navigator<"u"&&(/^Apple/.test(navigator.vendor)||/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),T_=Ts==="1"||Ts==="atlas"||Ts!=="0"&&!b_(),vc=new WeakMap,A_=(t,e)=>{if(e===0)return t;let n=vc.get(t);n||vc.set(t,n=[]);const i=n[e-1]??(n[e-1]=document.createElement("canvas"));return(i.width!==t.width||i.height!==t.height)&&(i.width=t.width,i.height=t.height),i},Ec=new WeakMap,Zr=8192,w_=12;function R_(t){let e=Ec.get(t);e||Ec.set(t,e={gpu:document.createElement("canvas"),cpu:document.createElement("canvas"),cols:0,tiles:0,tile:null});const n=t.width,i=t.height,r=Math.max(1,Math.min(4,Math.floor(Zr/n))),s=Math.max(1,Math.min(Math.ceil(w_/r),Math.floor(Zr/i)));return(e.gpu.width!==r*n||e.gpu.height!==s*i)&&(e.gpu.width=e.cpu.width=r*n,e.gpu.height=e.cpu.height=s*i,e.tile=null),e.cols=r,e.tiles=n>Zr||i>Zr?0:r*s,e}const P_=(t,e,n,i,r,s,a)=>{const o=t.gpu.getContext("2d");o.imageSmoothingEnabled=!1,e===0&&o.clearRect(0,0,t.gpu.width,t.gpu.height),o.drawImage(n,0,0,i,r,e%t.cols*s,Math.floor(e/t.cols)*a,s,a)},L_=(t,e,n)=>{const i=t.cpu.getContext("2d",{willReadFrequently:!0});return i.globalCompositeOperation="copy",i.imageSmoothingEnabled=!1,i.drawImage(t.gpu,0,0),i.getImageData(0,0,t.cpu.width,Math.ceil(e/t.cols)*n).data},I_=(t,e,n,i,r,s)=>{const a=t.gpu.width*4,o=n%t.cols*r*4,l=Math.floor(n/t.cols)*s;for(let c=0;c<s;c++){const u=(l+c)*a+o;i.set(e.subarray(u,u+r*4),c*r*4)}},D_=()=>T_;function C_(){const t=[];let e=null,n=null,i=0;return{add(r,s,a,o,l,c){const u=t.length;u===0&&(e=o,n=Ts==="atlas"?R_(o):null);let f=null;n&&u<n.tiles?(P_(n,u,r.canvas,s,a,o.width,o.height),i=u+1):Nd(r.canvas,s,a,f=A_(e,u)),t.push({ctx:r,w:s,h:a,buffer:f,alpha:r.globalAlpha,s:l,then:c})},flush(){if(!e||t.length===0)return;const r=e.width,s=e.height,a=n&&i?L_(n,i,s):null;t.forEach((o,l)=>{if(o.ctx.globalAlpha=o.alpha,o.buffer)Od(o.ctx,o.w,o.h,o.buffer,o.s.depth,o.s.dither,o.s.palette);else{const c=n.tile??(n.tile=new ImageData(r,s));I_(n,a,l,c.data,r,s),Dd(c.data,r,s,o.s.depth,o.s.dither,o.s.palette),e.getContext("2d",{willReadFrequently:!0}).putImageData(c,0,0),Ud(o.ctx,o.w,o.h,e)}o.then()}),t.length=0}}}const N_="modulepreload",U_=function(t,e){return new URL(t,e).href},bc={},O_=function(e,n,i){let r=Promise.resolve();if(n&&n.length>0){let a=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");r=a(n.map(u=>{if(u=U_(u,i),u in bc)return;bc[u]=!0;const f=u.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!i)for(let x=o.length-1;x>=0;x--){const p=o[x];if(p.href===u&&(!f||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const g=document.createElement("link");if(g.rel=f?"stylesheet":N_,f||(g.as="script"),g.crossOrigin="",g.href=u,c&&g.setAttribute("nonce",c),document.head.appendChild(g),f)return new Promise((x,p)=>{g.addEventListener("load",x),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};let Gi=null;const F_=new Set,Tc=()=>F_.forEach(t=>t()),B_=()=>Gi;function k_(t,e,n,i=!1){if(Gi){i&&!Gi.inExport&&(Gi={...Gi,inExport:!0},Tc());return}Gi={kind:t,inExport:i},console.warn(`[SuperRiso] switched off: ${e}`,n??""),Tc()}let z_=!1;const G_=()=>z_;let Ac=null,ba=!1,wc=0;function H_(){return!ba&&performance.now()>=wc&&!B_()&&(ba=!0,O_(()=>import("./_sin-super-riso-B2dziO2z.js"),[],import.meta.url).then(t=>{Ac=t}).catch(t=>{ba=!1,wc=performance.now()+5e3,k_("load","the engine module failed to load",t)})),Ac}const V_=.4,W_=.22,fr=(t,e,n)=>(t.current||(t.current=document.createElement("canvas")),(t.current.width!==Math.floor(e)||t.current.height!==Math.floor(n))&&(t.current.width=e,t.current.height=n),t.current);function X_(t,e){const n=e.state,i=e.isDrawing,r=e.currentPoints,s=n.mode==="cinematic",a=s&&n.fxMasterEnabled,o=a&&n.postProcessingEnabled.pixelArt,l=Qn(n),c=performance.now(),u=c-e.lastRenderTimeRef.current;if(i&&n.mode==="drawing"&&u<uf)return;e.lastRenderTimeRef.current=c;const f=o?Math.max(2,n.postProcessing.pixelArtSize||4):1;let d=l?ol(n):{...e.cameraRef.current},h=n.viewZoomOffset;const g=t.canvas;h=y0(d,h,o&&!l,s,n.pointOfInterest,n.currentLayerIndex,n.focalLength,f,e.w||g.width,e.getActiveZ).viewZoomOffset;const x=d.z+(s?h:0);let p=n.focalLength;if(s&&n.cinematicType==="zoom"){const R=(Math.sin(e.accumulatedTimeRef.current*.4)+1)/2;p=1250*Math.pow(32,R)}let m=s?n.postProcessing.focusDist:800;const y=pe=>{const le=pe*-Ae*n.layerSpacingFactor,xe=n.locked3DLayers.includes(pe);return(!s||xe?le:le*pi)-(xe?0:x)},A=s&&n.postProcessing.focusSweep===1&&n.postProcessingEnabled.dof&&!n.isAnimationMode?e.sortedZs.filter(pe=>(e.shapesByZ.get(pe)?.length??0)>0).map(pe=>Math.round(Math.abs(pe/Ae))).filter(pe=>pe<n.totalLayers&&!n.hiddenLayers.includes(pe)&&!n.locked3DLayers.includes(pe)).sort((pe,le)=>pe-le):null,M=b0(n.postProcessing.focusSweepHold),T=A?A0(e.exportFrame?e.accumulatedHandheldTimeRef.current/M:T0(e.accumulatedHandheldTimeRef.current,M),A):null;if(T)m=Math.max(Us-p,y(T.from)+(y(T.to)-y(T.from))*T.k);else if(s&&n.postProcessing.focusTargetLayer!==void 0&&n.postProcessing.focusTargetLayer!==-1){const pe=n.cinematicType==="storytelling"&&n.postProcessingEnabled.dof?e.storyFocusRef.current:null,le=pe!==null?pe:n.postProcessing.focusTargetLayer;le>=0&&le<n.totalLayers&&(m=y(le))}s&&n.isAnimationMode&&(n.isAnimationFlatZ||l)&&(m=d.z-x);const S=e.renderScale??1,_=e.w||g.width,b=e.h||g.height,w=_*S,P=b*S,I=a&&n.postProcessingEnabled.grain&&n.postProcessing.grain>.01;if(g.width!==Math.floor(w)||g.height!==Math.floor(P)){if(g.width=w,g.height=P,I){const le=dc(_,b,S);le&&(e.noiseCanvasRef.current=le)}else e.noiseCanvasRef.current=null;const pe=uc(S);pe&&(e.shapePatternRef.current=t.createPattern(pe,"repeat"))}if(fr(e.offscreenCanvasRef,w,P),fr(e.helperCanvasRef,w,P),fr(e.compositionCanvasRef,w,P),fr(e.tempCanvasRef,w,P),fr(e.pixelCanvasRef,Math.ceil(w/4),Math.ceil(P/4)),I&&!e.noiseCanvasRef.current&&(e.noiseCanvasRef.current=dc(_,b,S)),!e.shapePatternRef.current){const pe=uc(S);pe&&(e.shapePatternRef.current=t.createPattern(pe,"repeat"))}const D=e.offscreenCanvasRef.current.getContext("2d"),L=n.postProcessingEnabled.superRiso&&!G_()?H_():null,N=a?L:null,U=N&&{settings:n.postProcessing.superRiso,isDarkMode:n.isDarkMode,isPixelArt:o,shapes:n.shapes,hiddenLayers:n.hiddenLayers,isLive:!e.skipCinematicOverlays,renderScale:S,exportFrame:e.exportFrame,info:{preset:n.cinematicType,speed:n.cinematicSpeed??1}};N&&U&&N.beginSuperRisoFrame(w,P,U),jg(t,w,P,n.isDarkMode,o,e.paperImg);const G=n.mode==="drawing"||l?n.drawingZoom:1;let F=n.mode==="drawing"||l?n.drawingPan:{x:0,y:0};F||(F={x:0,y:0}),n.mode==="cinematic"&&n.cinematicType==="arc"&&(F={x:Math.sin(e.accumulatedTimeRef.current*.2)*15,y:0});const Y=cd(n);Y&&(F={x:F.x+Y.x,y:F.y+Y.y}),o&&(F={x:Math.round(F.x/f)*f,y:Math.round(F.y/f)*f});const V=w/2,q=P/2,ie=_/2,te=b/2;D.setTransform(1,0,0,1,0,0),D.clearRect(0,0,w,P);const be=e.shapesByZ,B=e.sortedZs,K=e.getActiveZ(n.currentLayerIndex);let ee=B;if(i&&r.length>0&&!be.has(K)&&(ee=[...ee,K].sort((pe,le)=>le-pe)),e.renderZsOverride&&(ee=e.renderZsOverride),n.isAnimationMode){const pe=n.currentLayerIndex*-Ae,le=new Set(n.locked3DLayers.map(xe=>xe*-Ae));ee=ee.filter(xe=>xe===pe||le.has(xe))}const oe=d.rotation||0,ne=oe!==0?Math.cos(oe):1,ce=oe!==0?Math.sin(oe):0,Ie=n.pointOfInterest,Pe=Ie?Ie.x:0,we=Ie?Ie.y:0,Re=Ie?Ie.z*pi:(n.totalLayers-1)/2*-Ae*pi,Te=(n.cinematicType==="arc"||n.cinematicType==="orbit")&&s,ze=Te?Re-x:0,Ve=Te?p/(p+ze):0;e.drawnFrameRef.current={camera:{x:d.x,y:d.y,z:d.z,rotation:d.rotation||0},viewZoomOffset:h,focalLength:p,isArcOrOrbit:Te,arcPivotScale:Ve,pivotPoiX:Pe,pivotPoiY:we,cinematicType:n.cinematicType,shake:{...e.lastShakeRef.current}};const Qe=a&&n.postProcessingEnabled.distortion?n.postProcessing.distortion:0,Oe=Math.abs(Qe)>.01?Qe*-.8*(500/p):0,lt=30*n.postProcessing.dof*S,nt=H0()&&U&&n.postProcessingEnabled.dof&&lt>.5?W0(w,P,lt):null,ct={isCinematic:s,fxEnabled:a,isPixelArt:o,pSize:f,currentCamera:d,effectiveCameraZ:x,FL:p,fxFocusDist:m,viewZoom:G*S,viewPan:{x:F.x*S,y:F.y*S},centerXScreen:V,centerYScreen:q,logicalCenterX:ie,logicalCenterY:te,w,h:P,camRot:oe,cosR:ne,sinR:ce,poiX:Pe,poiY:we,isArcOrOrbit:Te,arcPivotScale:Ve,distortionK:Oe,distortOrigin:Oe!==0?lp(n,G):null,activeZ:K,wiggleFrame:e.wiggleFrameRef.current,shapePattern:e.shapePatternRef.current,dofPrint:nt};if(!s&&n.isAnimationMode&&n.isOnionSkinEnabled&&!n.isExporting){const pe=df(n);pe.prev!==null&&(D.globalAlpha=V_,qr(pe.prev*-Ae,e,D,ct),D.globalAlpha=1),pe.next!==null&&(D.globalAlpha=W_,qr(pe.next*-Ae,e,D,ct),D.globalAlpha=1)}const gt=o&&D_()&&!f_(n.postProcessing.pixelArtDepth??4)?C_():null;if(E_(t,e,ct,D,ee,(pe,le)=>qr(pe,e,D,ct,null,le))||ee.forEach(pe=>{qr(pe,e,D,ct,gt)}),gt?.flush(),U){const pe=e.cameraRef.current,le=e.lastShakeRef.current,xe=R=>Math.round(R*1e4)/1e4;U.scene=n,U.motion=[xe(pe.x-le.x),xe(pe.y-le.y),xe(pe.z-le.z),xe((pe.rotation||0)-(le.r??0)),p,T?T.from+T.k*(T.to-T.from):e.storyFocusRef.current??-1,e.transformState.isActive?c:0],U.anim=[n.postProcessingEnabled.wiggle?ct.wiggleFrame:0,n.postProcessingEnabled.particles?c:0,le.x,le.y,le.z,le.r??0],U.playing=n.isAnimationMode&&n.isAnimationPlaying}const Tt=N!==null&&U!==null&&N.applySuperRiso(D,w,P,U);a&&n.postProcessingEnabled.riso&&n.postProcessing.riso>.01&&e.risoGrain&&N0(D,w,P,n.postProcessing.riso,e.risoGrain,e.helperCanvasRef.current.getContext("2d"),S),nt&&q0(D,e.offscreenCanvasRef.current,nt);const k=n.postProcessing.chromaticAberration,ut=a&&n.postProcessingEnabled.chromaticAberration&&k>.01;t.globalCompositeOperation=Tt||n.isDarkMode?"source-over":"multiply",ut?U0(t,e.offscreenCanvasRef.current,e.helperCanvasRef.current,e.compositionCanvasRef.current,w,P,k,n.isDarkMode):t.drawImage(e.offscreenCanvasRef.current,0,0),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",a&&n.postProcessingEnabled.vignette&&O0(t,w,P,n.postProcessing.vignette);const et=a&&n.postProcessingEnabled.grain?n.postProcessing.grain:0;if(et>.01&&e.noiseCanvasRef.current&&F0(t,e.noiseCanvasRef.current,w,P,et,e.skipCinematicOverlays?ul(Zg+(e.exportFrame?.index??0)):Math.random),a&&n.postProcessingEnabled.grunge&&e.grungeImg){const pe=e.skipCinematicOverlays?e.exportFrame?Math.floor(e.exportFrame.index*1e3/(e.exportFrame.fps*350)):0:Math.floor(Date.now()/350);B0(t,e.grungeImg,w,P,n.postProcessing.grungeIntensity??.5,pe)}if(!e.skipCinematicOverlays){if(e.transformHandlesRef.current=n0(t,w,P,n.mode,n.tool,e.transformState,n.currentLayerIndex,n.drawingZoom,n.drawingPan,d.z,e.flipButtonsEl,Ae,n.isLayerSelected&&!n.isExporting),s&&!l&&Ie&&e.poiMarkerSetAtRef.current>0){const pe=Ie.z*n.layerSpacingFactor*pi,le=pe-x;if(p+le>Us){const R=a0({z:pe,isLocked3D:!1,camX:d.x,camY:d.y,layerScale:p/(p+le),layerOpacity:1},{isCinematic:s,camera:d,viewZoom:G,viewPan:F,centerXScreen:V,centerYScreen:q,distortCenterX:ie,distortCenterY:te,camRot:oe,cosR:ne,sinR:ce,poiX:Pe,poiY:we,isArcOrOrbit:Te,arcPivotScale:Ve,distortionK:Oe,distortOrigin:ct.distortOrigin,cinematicType:n.cinematicType,shake:e.lastShakeRef.current})(Ie.x,Ie.y);s0(t,R.x,R.y,e.poiMarkerSetAtRef.current,performance.now())}}n.mode==="drawing"&&n.isSymmetryEnabled&&!n.isExporting&&o0(t,w,P,n.drawingPan?.x||0),n.mode==="drawing"&&n.gridEnabled&&!n.isUIHidden&&!n.isExporting&&f0(t,w,P,n.drawingZoom||1,n.drawingPan?.x||0,n.drawingPan?.y||0),(n.mode==="drawing"||l)&&n.format&&!n.isUIHidden&&!n.isExporting&&!ia(n)&&x0(t,w,P,n.drawingZoom||1,n.drawingPan||{x:0,y:0},na(n.format,d.z,n.isAnimationMode),n.isDarkMode)}const je=Date.now(),de=Math.min((je-e.lastTimeRef.current)/1e3,.1);if(e.lastTimeRef.current=je,s){const pe=Jg(de,je,e.accumulatedTimeRef.current,e.accumulatedHandheldTimeRef.current,n.cinematicSpeed??1,n.cinematicType,n.camera,n.totalLayers,n.isHandheldEnabled,n.handheldIntensity,Pe,we,Re,e.orbitRef.current,e.waypoints,n.focalLength,n.viewZoomOffset,n.layerSpacingFactor,Math.min(_,b));e.accumulatedTimeRef.current=pe.accumulatedTime,e.accumulatedHandheldTimeRef.current=pe.accumulatedHandheldTime,e.wiggleFrameRef.current=pe.wiggleFrame,e.cameraRef.current=pe.newCamera,e.storyFocusRef.current=pe.focusLayerIndex,e.lastShakeRef.current=pe.newShake}}const Y_=(t,e)=>{const n=document.createElement("canvas"),i=n.getContext("2d",{alpha:!1}),r=document.createElement("canvas"),s=document.createElement("canvas"),a=document.createElement("canvas"),o=document.createElement("canvas");o.width=1,o.height=1;const l={current:t.shapePattern},c={current:t.noiseCanvas},u={current:null};return{render:(h=t)=>{const g={current:null},x={state:t.state,isDrawing:!1,currentPoints:[],shapesByZ:h.shapesByZ,waypoints:[],sortedZs:h.sortedZs,transformState:{isActive:!1,mode:"none",startP:{x:0,y:0},startTransform:{x:0,y:0,scale:1,rotation:0},centerX:0,centerY:0,layerBB:null,currentTransform:{x:0,y:0,scale:1,rotation:0},engaged:!1},cameraRef:{current:{...t.camera}},storyFocusRef:{current:null},lastShakeRef:{current:{x:0,y:0,z:0}},transformHandlesRef:g,poiMarkerSetAtRef:{current:0},drawnFrameRef:{current:null},lastRenderTimeRef:{current:0},orbitRef:{current:{azimuth:0,elevation:.2,targetAzimuth:0,targetElevation:.2,panOffsetX:0,panOffsetY:0}},accumulatedTimeRef:{current:0},accumulatedHandheldTimeRef:{current:0},lastTimeRef:{current:Date.now()},wiggleFrameRef:{current:0},shapePatternRef:l,offscreenCanvasRef:{current:r},helperCanvasRef:{current:s},compositionCanvasRef:{current:a},pixelCanvasRef:{current:o},tempCanvasRef:u,noiseCanvasRef:c,paperImg:t.paperImg,risoGrain:t.risoGrain,grungeImg:t.grungeImg,particles:t.particles,flipButtonsEl:null,w:t.w,h:t.h,getActiveZ:t.getActiveZ,skipLiveStroke:!0,skipCinematicOverlays:!0,renderScale:e};return X_(i,x),{canvas:n,layers:r}},release:()=>{for(const h of[n,r,s,a,o,u.current])h&&(h.width=h.height=0)}}},q_=(t,e,n)=>{const i=Y_({...t,state:{...t.state,isOnionSkinEnabled:!1}},e);return t.state.isDarkMode,{render:a=>{const{layers:o}=i.render(a);return o},release:()=>{i.release()}}},Z_={pharma:["Inter","700",tf],noir:["Courier Prime","700",nf],mansion:["Cinzel","700",rf],comic:["Bangers","400",sf],dungeons:["Inknut Antiqua","700",af]},K_=t=>new URL(t,import.meta.url).href,Rc=new Map;function $_(t){const e=new Set;for(const n of t)n.type==="text"&&n.text&&e.add(Sd(n.font));return Promise.all([...e].map(n=>{let i=Rc.get(n);if(!i){const[r,s,a]=Z_[n];i=new FontFace(r,`url(${K_(a)})`,{weight:s}).load().then(l=>{document.fonts.add(l)}),Rc.set(n,i)}return i}))}const Pc=new WeakMap;function Gd(t){let e=Pc.get(t);if(!e){const n=rd(t.meta)??Or(),i=Eg(St,{type:"LOAD_PROJECT",payload:{...t,meta:n}}),r=Object.fromEntries(Object.keys(i.postProcessingEnabled).map(s=>[s,!1]));e={...i,mode:"drawing",drawingZoom:1,drawingPan:{x:0,y:0},postProcessingEnabled:r},Pc.set(t,e)}return e}const J_=t=>{const e=new Map;for(const n of t)e.has(n.zIndex)||e.set(n.zIndex,[]),e.get(n.zIndex).push(n);return e};async function Q_(t){const e=JSON.parse(new TextDecoder("utf-8").decode(t));if(!e||typeof e!="object"||!Array.isArray(e.shapes))throw new Error("no es un proyecto de Diorame");const n=e;return await $_(Gd(n).shapes),n}const Kr=24,Lc=2048,j_=16e6;async function Hd(t,e=j_){const n=performance.now(),i={...Gd(t),isOnionSkinEnabled:!1,isAnimationMode:!1};await ef(i.images);const r=J_(i.shapes),s=[...r.keys()].sort((y,A)=>A-y),a=y=>Math.round(Math.abs(y/Ae)),o=i.format?.rect??null,l=[];for(const y of s){if(i.hiddenLayers.includes(a(y)))continue;const A=Xg(r.get(y));if(!A)continue;let M=A.minX-Kr,T=A.minY-Kr,S=A.maxX+Kr,_=A.maxY+Kr;o&&(M=Math.max(M,o.x),T=Math.max(T,o.y),S=Math.min(S,o.x+o.w),_=Math.min(_,o.y+o.h)),S-M>=1&&_-T>=1&&l.push({z:y,x:M,y:T,w:S-M,h:_-T})}if(!l.length)throw new Error("vacío");const c=Math.sqrt(e/l.reduce((y,A)=>y+A.w*A.h,0)),u=Math.max(...l.map(y=>y.w*y.h)),f=y=>Math.min(c*Math.min(3,(u/(y.w*y.h))**.25),Lc/y.w,Lc/y.h),d=l.reduce((y,A)=>y+A.w*A.h*f(A)**2,0),h=Math.min(1,Math.sqrt(e/d)),g=[];for(const y of l){const A=f(y)*h,M=Math.max(1,Math.round(y.w*A)),T=Math.max(1,Math.round(y.h*A)),S=Kt/(Kt+y.z),_=M/(y.w*S),b=(M+.5)/_,w=(T+.5)/_,P=q_({state:{...i,hiddenLayers:[...new Set([...i.hiddenLayers,...s.map(a).filter(D=>D!==a(y.z))])],drawingPan:{x:-b/2-y.x*S,y:-w/2-y.y*S}},shapesByZ:r,sortedZs:s,camera:{x:0,y:0,z:0,rotation:0},w:b,h:w,paperImg:null,risoGrain:null,grungeImg:null,particles:[],noiseCanvas:null,shapePattern:null,getActiveZ:D=>D*-Ae},_),I=document.createElement("canvas");I.width=M,I.height=T,I.getContext("2d").drawImage(P.render(),0,0),P.release(),g.push({index:a(y.z),canvas:I,x:y.x,y:y.y,w:y.w,h:y.h}),await new Promise(D=>setTimeout(D,0))}ex(g);const x=Math.min(...g.map(y=>y.x)),p=Math.min(...g.map(y=>y.y)),m={x,y:p,w:Math.max(...g.map(y=>y.x+y.w))-x,h:Math.max(...g.map(y=>y.y+y.h))-p};return{layers:g,box:m,dark:i.isDarkMode,seconds:(performance.now()-n)/1e3}}function ex(t){for(let e=t.length-1;e>=0;e--){const n=t[e],i=n.canvas.width,r=n.canvas.height,s=n.canvas.getContext("2d").getImageData(0,0,i,r).data;let a=i,o=r,l=-1,c=-1;for(let h=0;h<r;h++)for(let g=0;g<i;g++)s[(h*i+g)*4+3]>12&&(g<a&&(a=g),g>l&&(l=g),h<o&&(o=h),c=h);if(l<0){n.canvas.width=0,t.splice(e,1);continue}a=Math.max(0,a-2),o=Math.max(0,o-2),l=Math.min(i,l+3),c=Math.min(r,c+3);const u=document.createElement("canvas");u.width=l-a,u.height=c-o,u.getContext("2d").drawImage(n.canvas,-a,-o),n.canvas.width=0,n.canvas=u;const f=n.w/i,d=n.h/r;n.x+=a*f,n.y+=o*d,n.w=u.width*f,n.h=u.height*d}}const $r=(t,e)=>{const n=document.createElement("canvas");return n.width=Math.max(1,t),n.height=Math.max(1,e),n},Ic=(t,e,n)=>new Promise((i,r)=>t.toBlob(s=>s?i(s):r(new Error("sin memoria para una textura")),e,n));async function Vd(t){const e=t.width,n=t.height,i=$r(e,n),r=i.getContext("2d");r.drawImage(t,0,0),r.globalCompositeOperation="destination-over";let s=t;for(let d=2;d<=256&&Math.min(e,n)/d>=1;d*=2){const h=$r(Math.round(e/d),Math.round(n/d)),g=h.getContext("2d");g.imageSmoothingQuality="high",g.drawImage(s,0,0,h.width,h.height);for(let x=0;x<3;x++){const p=$r(h.width,h.height);p.getContext("2d").drawImage(h,0,0),g.drawImage(p,0,0)}r.drawImage(h,0,0,e,n),s=h}r.fillStyle="#404040",r.fillRect(0,0,e,n);const a=$r(e,n),o=a.getContext("2d"),l=t.getContext("2d").getImageData(0,0,e,n),c=l.data;let u=!0;for(let d=0;d<c.length;d+=4){const h=c[d+3];h<250&&(u=!1),c[d]=c[d+1]=c[d+2]=h,c[d+3]=255}o.putImageData(l,0,0);const f={color:await Ic(i,"image/jpeg",.93),alpha:u?null:await Ic(a,"image/png")};return i.width=a.width=0,f}const tx=Uint32Array.from({length:256},(t,e)=>{let n=e;for(let i=0;i<8;i++)n=n&1?3988292384^n>>>1:n>>>1;return n}),nx=t=>{let e=-1;for(let n=0;n<t.length;n++)e=tx[(e^t[n])&255]^e>>>8;return~e>>>0};function ix(t){const e=[],n=[],i=new TextEncoder;let r=0;const s=(c,u,f,d,h,g,x)=>{const p=new Uint8Array(u+d.length+f),m=new DataView(p.buffer),y=x?2:0;return m.setUint32(0,c,!0),x&&m.setUint16(4,20,!0),m.setUint16(4+y,20,!0),m.setUint16(12+y,23073,!0),m.setUint32(14+y,g,!0),m.setUint32(18+y,h.length,!0),m.setUint32(22+y,h.length,!0),m.setUint16(26+y,d.length,!0),m.setUint16(28+y,f,!0),p.set(d,u),f&&(m.setUint16(u+d.length,6534,!0),m.setUint16(u+d.length+2,f-4,!0)),p};for(const[c,u]of t){const f=i.encode(c),d=nx(u);let h=(64-(r+30+f.length)%64)%64;h&&h<4&&(h+=64);const g=s(67324752,30,h,f,u,d,!1),x=s(33639248,46,0,f,u,d,!0);new DataView(x.buffer).setUint32(42,r,!0),e.push(g,u),n.push(x),r+=g.length+u.length}const a=n.reduce((c,u)=>c+u.length,0),o=new Uint8Array(22),l=new DataView(o.buffer);return l.setUint32(0,101010256,!0),l.setUint16(8,t.length,!0),l.setUint16(10,t.length,!0),l.setUint32(12,a,!0),l.setUint32(16,r,!0),new Blob([...e,...n,o],{type:"model/vnd.usdz+zip"})}const Kn=t=>Number(t.toFixed(6)).toString(),rx=1e-4;function sx(t,e){const n=-t.w/2,i=t.w/2,r=-t.h/2,s=t.h/2,a=t.cx,o=t.cy-e.height/2,l=e.width/2,c=e.height/2,u=rx,f=[[a+n,o+r],[a+i,o+r],[a+i,o+s],[a+n,o+s]],d=[[-l,-c],[-l+u,-c],[-l,-c+u],[l,c],[l-u,c],[l,c-u]],h=[...f,...f,...d],g=[[0,0],[1,0],[1,1],[0,1],[0,0],[1,0],[1,1],[0,1],...d.map(()=>[0,0])],x=h.map((p,m)=>m>=4&&m<8?"(0, 0, -1)":"(0, 0, 1)");return`def Mesh "Recorte" (
			prepend apiSchemas = ["MaterialBindingAPI"]
		)
		{
			uniform bool doubleSided = 0
			uniform token subdivisionScheme = "none"
			float3[] extent = [(${Kn(-l)}, ${Kn(-c)}, 0), (${Kn(l)}, ${Kn(c)}, 0)]
			int[] faceVertexCounts = [3, 3, 3, 3, 3, 3]
			int[] faceVertexIndices = [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 8, 9, 10, 11, 12, 13]
			point3f[] points = [${h.map(p=>`(${Kn(p[0])}, ${Kn(p[1])}, 0)`).join(", ")}]
			normal3f[] normals = [${x.join(", ")}] (
				interpolation = "vertex"
			)
			texCoord2f[] primvars:st = [${g.map(p=>`(${p[0]}, ${p[1]})`).join(", ")}] (
				interpolation = "vertex"
			)
			rel material:binding = </Diorama/Materiales/M${t.layer}>
		}`}function ax(t,e,n){const i=`/Diorama/Materiales/M${t}`,r=n==="hard"&&e?.5:0,s=n==="hard"?"":`
			token outputs:mtlx:surface.connect = <${i}/SinLuz.outputs:out>
			def Shader "SinLuz"
			{
				uniform token info:id = "ND_realitykit_unlit_surfaceshader"
				bool inputs:applyPostProcessToneMap = 0
				color3f inputs:color.connect = <${i}/ColorX.outputs:out>
				bool inputs:hasPremultipliedAlpha = 0
				float inputs:opacity${e?`.connect = <${i}/Separa.outputs:outx>`:" = 1"}
				float inputs:opacityThreshold = 0
				token outputs:out
			}
			def Shader "ColorX"
			{
				uniform token info:id = "ND_image_color3"
				asset inputs:file = @texturas/color${t}.jpg@ (colorSpace = "srgb_texture")
				string inputs:uaddressmode = "clamp"
				string inputs:vaddressmode = "clamp"
				color3f outputs:out
			}${e?`
			def Shader "AlfaX"
			{
				uniform token info:id = "ND_image_vector3"
				asset inputs:file = @texturas/alfa${t}.png@
				string inputs:uaddressmode = "clamp"
				string inputs:vaddressmode = "clamp"
				float3 outputs:out
			}
			def Shader "Separa"
			{
				uniform token info:id = "ND_separate3_vector3"
				float3 inputs:in.connect = <${i}/AlfaX.outputs:out>
				float outputs:outx
				float outputs:outy
				float outputs:outz
			}`:""}`,a=(o,l,c,u)=>`
			def Shader "${o}"
			{
				uniform token info:id = "UsdUVTexture"
				asset inputs:file = @texturas/${l}@
				float2 inputs:st.connect = <${i}/UV.outputs:result>
				token inputs:sourceColorSpace = "${c}"
				token inputs:wrapS = "clamp"
				token inputs:wrapT = "clamp"
				${u}
			}`;return`
		def Material "M${t}"
		{
			token outputs:surface.connect = <${i}/Base.outputs:surface>
			def Shader "Base"
			{
				uniform token info:id = "UsdPreviewSurface"
				color3f inputs:diffuseColor = (0, 0, 0)
				color3f inputs:emissiveColor.connect = <${i}/Color.outputs:rgb>
				float inputs:opacity${e?`.connect = <${i}/Alfa.outputs:r>`:" = 1"}
				float inputs:opacityThreshold = ${r}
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
			}${a("Color",`color${t}.jpg`,"sRGB","float3 outputs:rgb")}${e?a("Alfa",`alfa${t}.png`,"raw","float outputs:r"):""}${s}
		}`}async function ao(t,e,n){const i=`#usda 1.0
(
	customLayerData = {
		string creator = "Diorame"
	}
	defaultPrim = "Diorama"
	metersPerUnit = 1
	upAxis = "Y"
)

def Xform "Diorama" (
	kind = "component"
)
{
	def Scope "Materiales"
	{${e.planes.map(a=>ax(a.layer,!!t[a.layer].alpha,n)).join("")}
	}
${e.planes.map(a=>`	def Xform "Capa${a.layer}"
	{
		double3 xformOp:translate = (0, ${Kn(e.height/2)}, ${Kn(a.z)})
		uniform token[] xformOpOrder = ["xformOp:translate"]
		${sx(a,e)}
	}`).join(`
`)}
}
`,r=async a=>new Uint8Array(await a.arrayBuffer()),s=[["diorama.usda",new TextEncoder().encode(i)]];for(const a of e.planes){s.push([`texturas/color${a.layer}.jpg`,await r(t[a.layer].color)]);const o=t[a.layer].alpha;o&&s.push([`texturas/alfa${a.layer}.png`,await r(o)])}return ix(s)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pl="188",Zi={ROTATE:0,DOLLY:1,PAN:2},Yi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ox=0,Dc=1,lx=2,As=1,cx=2,br=3,xi=0,Xt=1,_n=2,Ki=0,Ar=1,Cc=2,Nc=3,Uc=4,Wd=5,Hi=100,ux=101,dx=102,hx=103,fx=104,px=200,Xd=201,mx=202,gx=203,Yd=204,ml=205,_x=206,xx=207,yx=208,Sx=209,Mx=210,vx=211,Ex=212,bx=213,Tx=214,oo=0,lo=1,co=2,Ir=3,uo=4,ho=5,fo=6,po=7,qd=0,Ax=1,wx=2,On=0,Zd=1,Kd=2,$d=3,Jd=4,Qd=5,jd=6,eh=7,th=300,jn=301,yi=302,ws=303,Rs=304,mo=1e3,Nn=1001,go=1002,xt=1003,Ta=1004,Oc=1005,Wt=1006,Rx=1007,Si=1008,jt=1009,nh=1010,ih=1011,Dr=1012,gl=1013,vn=1014,cn=1015,En=1016,_l=1017,xl=1018,tr=1020,rh=35902,sh=35899,ah=1021,oh=1022,xn=1023,Bn=1026,Dn=1027,lh=1028,yl=1029,Mi=1030,Sl=1031,Ml=1033,Ps=33776,Ls=33777,Is=33778,Ds=33779,_o=35840,xo=35841,yo=35842,So=35843,Mo=36196,vo=37492,Eo=37496,bo=37488,To=37489,Vs=37490,Ao=37491,wo=37808,Ro=37809,Po=37810,Lo=37811,Io=37812,Do=37813,Co=37814,No=37815,Uo=37816,Oo=37817,Fo=37818,Bo=37819,ko=37820,zo=37821,Go=36492,Ho=36494,Vo=36495,Wo=36283,Xo=36284,Ws=36285,Yo=36286,Px=3200,Fc=0,Lx=1,Cn="",Qt="srgb",Xs="srgb-linear",Ys="linear",ot="srgb",Aa=7680,Ix=519,Dx=512,Cx=513,Nx=514,ch=515,Ux=516,Ox=517,uh=518,dh=519,Fx=35044,Bc="300 es",un=2e3,qs=2001;function Bx(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Zs(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function kx(){const t=Zs("canvas");return t.style.display="block",t}const kc={};function zc(...t){const e="THREE."+t.shift();console.log(e,...t)}function hh(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ge(...t){t=hh(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function rt(...t){t=hh(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Un(...t){const e=t.join(" ");e in kc||(kc[e]=!0,Ge(...t))}function zx(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Gx={[oo]:oo,[co]:fo,[uo]:uo,[Ir]:ho,[lo]:lo,[fo]:co,[po]:po,[ho]:Ir};class ri{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cs=Math.PI/180,qo=180/Math.PI;function Fr(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[t&255]+Ot[t>>8&255]+Ot[t>>16&255]+Ot[t>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[n&63|128]+Ot[n>>8&255]+"-"+Ot[n>>16&255]+Ot[n>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function Ke(t,e,n){return Math.max(e,Math.min(n,t))}function Hx(t,e){return(t%e+e)%e}function wa(t,e,n){return(1-n)*t+n*e}function Zo(t){return Math.pow(2,Math.floor(Math.log2(t)))}function vl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vx(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=vl(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Wx(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=vl(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Xx={DEG2RAD:Cs};class He{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ke(this.x,e.x,n.x),this.y=Ke(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ke(this.x,e,n),this.y=Ke(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ei{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],d=s[a+0],h=s[a+1],g=s[a+2],x=s[a+3];if(f!==x||l!==d||c!==h||u!==g){let p=l*d+c*h+u*g+f*x;p<0&&(d=-d,h=-h,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){const y=Math.acos(p),A=Math.sin(y);m=Math.sin(m*y)/A,o=Math.sin(o*y)/A,l=l*m+d*o,c=c*m+h*o,u=u*m+g*o,f=f*m+x*o}else{l=l*m+d*o,c=c*m+h*o,u=u*m+g*o,f=f*m+x*o;const y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],d=s[a+1],h=s[a+2],g=s[a+3];return e[n]=o*g+u*f+l*h-c*d,e[n+1]=l*g+u*d+c*f-o*h,e[n+2]=c*g+u*h+o*d-l*f,e[n+3]=u*g-o*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),d=l(i/2),h=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"YZX":this._x=d*u*f+c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f-d*h*g;break;case"XZY":this._x=d*u*f-c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f+d*h*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],f=n[10],d=i+o+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(i>o&&i>f){const h=2*Math.sqrt(1+i-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>f){const h=2*Math.sqrt(1+o-i-f);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-i-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Gc.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Gc.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*n-s*r),f=2*(s*i-a*n);return this.x=n+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ke(this.x,e.x,n.x),this.y=Ke(this.y,e.y,n.y),this.z=Ke(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ke(this.x,e,n),this.y=Ke(this.y,e,n),this.z=Ke(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ra.copy(this).projectOnVector(e),this.sub(Ra)}reflect(e){return this.sub(Ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ra=new X,Gc=new ei;class We{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],g=i[8],x=r[0],p=r[3],m=r[6],y=r[1],A=r[4],M=r[7],T=r[2],S=r[5],_=r[8];return s[0]=a*x+o*y+l*T,s[3]=a*p+o*A+l*S,s[6]=a*m+o*M+l*_,s[1]=c*x+u*y+f*T,s[4]=c*p+u*A+f*S,s[7]=c*m+u*M+f*_,s[2]=d*x+h*y+g*T,s[5]=d*p+h*A+g*S,s[8]=d*m+h*M+g*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*s,h=c*s-a*l,g=n*f+i*d+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=d*x,e[4]=(u*n-r*l)*x,e[5]=(r*s-o*n)*x,e[6]=h*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pa.makeScale(e,n)),this}rotate(e){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pa.makeRotation(-e)),this}translate(e,n){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pa.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pa=new We,Hc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yx(){const t={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(r.r=Fn(r.r),r.g=Fn(r.g),r.b=Fn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Cn?Ys:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Xs]:{primaries:e,whitePoint:i,transfer:Ys,toXYZ:Hc,fromXYZ:Vc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:Hc,fromXYZ:Vc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),t}const Je=Yx();function Fn(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function $i(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Pi;class qx{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pi===void 0&&(Pi=Zs("canvas")),Pi.width=e.width,Pi.height=e.height;const r=Pi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Pi}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Zs("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Fn(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Fn(n[i]/255)*255):n[i]=Fn(n[i]);return{data:n,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zx=0;class El{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=Fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(La(r[a].image)):s.push(La(r[a]))}else s=La(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function La(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?qx.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let Kx=0;const Ia=new X;class Bt extends ri{constructor(e=Bt.DEFAULT_IMAGE,n=Bt.DEFAULT_MAPPING,i=Nn,r=Nn,s=Wt,a=Si,o=xn,l=jt,c=Bt.DEFAULT_ANISOTROPY,u=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Fr(),this.name="",this.source=new El(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ia).x}get height(){return this.source.getSize(Ia).y}get depth(){return this.source.getSize(Ia).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ge(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ge(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mo:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mo:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=th;Bt.DEFAULT_ANISOTROPY=1;class yt{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=Ke(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const A=(c+1)/2,M=(h+1)/2,T=(m+1)/2,S=(u+d)/4,_=(f+x)/4,b=(g+p)/4;return A>M&&A>T?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=S/i,s=_/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=S/r,s=b/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=_/s,r=b/s),this.set(i,r,s,n),this}let y=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ke(this.x,e.x,n.x),this.y=Ke(this.y,e.y,n.y),this.z=Ke(this.z,e.z,n.z),this.w=Ke(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ke(this.x,e,n),this.y=Ke(this.y,e,n),this.z=Ke(this.z,e,n),this.w=Ke(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $x extends ri{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new yt(0,0,e,n),this.scissorTest=!1,this.viewport=new yt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Bt({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new El(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends $x{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class fh extends Bt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=xt,this.minFilter=xt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jx extends Bt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=xt,this.minFilter=xt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class vt{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,s,a,o,l,c,u,f,d,h,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,u,f,d,h,g,x,p)}set(e,n,i,r,s,a,o,l,c,u,f,d,h,g,x,p){const m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Li.setFromMatrixColumn(e,0).length(),s=1/Li.setFromMatrixColumn(e,1).length(),a=1/Li.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=a*u,h=a*f,g=o*u,x=o*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=h+g*c,n[5]=d-x*c,n[9]=-o*l,n[2]=x-d*c,n[6]=g+h*c,n[10]=a*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,g=c*u,x=c*f;n[0]=d+x*o,n[4]=g*o-h,n[8]=a*c,n[1]=a*f,n[5]=a*u,n[9]=-o,n[2]=h*o-g,n[6]=x+d*o,n[10]=a*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,g=c*u,x=c*f;n[0]=d-x*o,n[4]=-a*f,n[8]=g+h*o,n[1]=h+g*o,n[5]=a*u,n[9]=x-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const d=a*u,h=a*f,g=o*u,x=o*f;n[0]=l*u,n[4]=g*c-h,n[8]=d*c+x,n[1]=l*f,n[5]=x*c+d,n[9]=h*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const d=a*l,h=a*c,g=o*l,x=o*c;n[0]=l*u,n[4]=x-d*f,n[8]=g*f+h,n[1]=f,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=h*f+g,n[10]=d-x*f}else if(e.order==="XZY"){const d=a*l,h=a*c,g=o*l,x=o*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=d*f+x,n[5]=a*u,n[9]=h*f-g,n[2]=g*f-h,n[6]=o*u,n[10]=x*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qx,e,jx)}lookAt(e,n,i){const r=this.elements;return qt.subVectors(e,n),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Wn.crossVectors(i,qt),Wn.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Wn.crossVectors(i,qt)),Wn.normalize(),Jr.crossVectors(qt,Wn),r[0]=Wn.x,r[4]=Jr.x,r[8]=qt.x,r[1]=Wn.y,r[5]=Jr.y,r[9]=qt.y,r[2]=Wn.z,r[6]=Jr.z,r[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],g=i[2],x=i[6],p=i[10],m=i[14],y=i[3],A=i[7],M=i[11],T=i[15],S=r[0],_=r[4],b=r[8],w=r[12],P=r[1],I=r[5],D=r[9],L=r[13],N=r[2],U=r[6],G=r[10],F=r[14],Y=r[3],V=r[7],q=r[11],ie=r[15];return s[0]=a*S+o*P+l*N+c*Y,s[4]=a*_+o*I+l*U+c*V,s[8]=a*b+o*D+l*G+c*q,s[12]=a*w+o*L+l*F+c*ie,s[1]=u*S+f*P+d*N+h*Y,s[5]=u*_+f*I+d*U+h*V,s[9]=u*b+f*D+d*G+h*q,s[13]=u*w+f*L+d*F+h*ie,s[2]=g*S+x*P+p*N+m*Y,s[6]=g*_+x*I+p*U+m*V,s[10]=g*b+x*D+p*G+m*q,s[14]=g*w+x*L+p*F+m*ie,s[3]=y*S+A*P+M*N+T*Y,s[7]=y*_+A*I+M*U+T*V,s[11]=y*b+A*D+M*G+T*q,s[15]=y*w+A*L+M*F+T*ie,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],x=e[7],p=e[11],m=e[15],y=l*h-c*d,A=o*h-c*f,M=o*d-l*f,T=a*h-c*u,S=a*d-l*u,_=a*f-o*u;return n*(x*y-p*A+m*M)-i*(g*y-p*T+m*S)+r*(g*A-x*T+m*_)-s*(g*M-x*S+p*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return n*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],x=e[13],p=e[14],m=e[15],y=n*o-i*a,A=n*l-r*a,M=n*c-s*a,T=i*l-r*o,S=i*c-s*o,_=r*c-s*l,b=u*x-f*g,w=u*p-d*g,P=u*m-h*g,I=f*p-d*x,D=f*m-h*x,L=d*m-h*p,N=y*L-A*D+M*I+T*P-S*w+_*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return e[0]=(o*L-l*D+c*I)*U,e[1]=(r*D-i*L-s*I)*U,e[2]=(x*_-p*S+m*T)*U,e[3]=(d*S-f*_-h*T)*U,e[4]=(l*P-a*L-c*w)*U,e[5]=(n*L-r*P+s*w)*U,e[6]=(p*M-g*_-m*A)*U,e[7]=(u*_-d*M+h*A)*U,e[8]=(a*D-o*P+c*b)*U,e[9]=(i*P-n*D-s*b)*U,e[10]=(g*S-x*M+m*y)*U,e[11]=(f*M-u*S-h*y)*U,e[12]=(o*w-a*I-l*b)*U,e[13]=(n*I-i*w+r*b)*U,e[14]=(x*A-g*T-p*y)*U,e[15]=(u*T-f*A+d*y)*U,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,u=a+a,f=o+o,d=s*c,h=s*u,g=s*f,x=a*u,p=a*f,m=o*f,y=l*c,A=l*u,M=l*f,T=i.x,S=i.y,_=i.z;return r[0]=(1-(x+m))*T,r[1]=(h+M)*T,r[2]=(g-A)*T,r[3]=0,r[4]=(h-M)*S,r[5]=(1-(d+m))*S,r[6]=(p+y)*S,r[7]=0,r[8]=(g+A)*_,r[9]=(p-y)*_,r[10]=(1-(d+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Li.set(r[0],r[1],r[2]).length();const o=Li.set(r[4],r[5],r[6]).length(),l=Li.set(r[8],r[9],r[10]).length();s<0&&(a=-a),rn.copy(this);const c=1/a,u=1/o,f=1/l;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=u,rn.elements[5]*=u,rn.elements[6]*=u,rn.elements[8]*=f,rn.elements[9]*=f,rn.elements[10]*=f,n.setFromRotationMatrix(rn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=un,l=!1){const c=this.elements,u=2*s/(n-e),f=2*s/(i-r),d=(n+e)/(n-e),h=(i+r)/(i-r);let g,x;if(l)g=s/(a-s),x=a*s/(a-s);else if(o===un)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===qs)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=un,l=!1){const c=this.elements,u=2/(n-e),f=2/(i-r),d=-(n+e)/(n-e),h=-(i+r)/(i-r);let g,x;if(l)g=1/(a-s),x=a/(a-s);else if(o===un)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===qs)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Li=new X,rn=new vt,Qx=new X(0,0,0),jx=new X(1,1,1),Wn=new X,Jr=new X,qt=new X,Wc=new vt,Xc=new ei;class vi{constructor(e=0,n=0,i=0,r=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(n){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wc,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class ph{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ey=0;const Yc=new X,Ii=new ei,Tn=new vt,Qr=new X,pr=new X,ty=new X,ny=new ei,qc=new X(1,0,0),Zc=new X(0,1,0),Kc=new X(0,0,1),$c={type:"added"},iy={type:"removed"},Di={type:"childadded",child:null},Da={type:"childremoved",child:null};let Ca=!0,Na=!0;class bn extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new X,n=new vi,i=new ei,r=new X(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new We}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Ca,this.matrixWorldAutoUpdate=Na,this.matrixWorldNeedsUpdate=!1,this.layers=new ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ii.setFromAxisAngle(e,n),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(e,n){return Ii.setFromAxisAngle(e,n),this.quaternion.premultiply(Ii),this}rotateX(e){return this.rotateOnAxis(qc,e)}rotateY(e){return this.rotateOnAxis(Zc,e)}rotateZ(e){return this.rotateOnAxis(Kc,e)}translateOnAxis(e,n){return Yc.copy(e).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(qc,e)}translateY(e){return this.translateOnAxis(Zc,e)}translateZ(e){return this.translateOnAxis(Kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Qr.copy(e):Qr.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(pr,Qr,this.up):Tn.lookAt(Qr,pr,this.up),this.quaternion.setFromRotationMatrix(Tn),r&&(Tn.extractRotation(r.matrixWorld),Ii.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ii.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($c),Di.child=e,this.dispatchEvent(Di),Di.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(iy),Da.child=e,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($c),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,ty),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,ny,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ca}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ca=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Na}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Na=e}}bn.DEFAULT_UP=new X(0,1,0);class qi extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ry={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const p=n.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ry)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new qi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},ci={h:0,s:0,l:0};function Oa(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class at{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=Je.workingColorSpace){return this.r=e,this.g=n,this.b=i,Je.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=Je.workingColorSpace){if(e=Hx(e,1),n=Ke(n,0,1),i=Ke(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Oa(a,s,e+1/3),this.g=Oa(a,s,e),this.b=Oa(a,s,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,n=Qt){function i(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Qt){const i=mh[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return Je.workingToColorSpace(Ft.copy(this),e),Math.round(Ke(Ft.r*255,0,255))*65536+Math.round(Ke(Ft.g*255,0,255))*256+Math.round(Ke(Ft.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Je.workingColorSpace){Je.workingToColorSpace(Ft.copy(this),n);const i=Ft.r,r=Ft.g,s=Ft.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=Je.workingColorSpace){return Je.workingToColorSpace(Ft.copy(this),n),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Qt){Je.workingToColorSpace(Ft.copy(this),e);const n=Ft.r,i=Ft.g,r=Ft.b;return e!==Qt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(sn),this.setHSL(sn.h+e,sn.s+n,sn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(sn),e.getHSL(ci),sn.s===0&&(sn.h=ci.h),ci.s===0&&(ci.h=sn.h);const i=wa(sn.h,ci.h,n),r=wa(sn.s,ci.s,n),s=wa(sn.l,ci.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new at;at.NAMES=mh;class sy extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const an=new X,An=new X,Fa=new X,wn=new X,Ci=new X,Ni=new X,Jc=new X,Ba=new X,ka=new X,za=new X,Ga=new yt,Ha=new yt,Va=new yt;class $n{constructor(e=new X,n=new X,i=new X){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),an.subVectors(e,n),r.cross(an);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){an.subVectors(r,n),An.subVectors(i,n),Fa.subVectors(e,n);const a=an.dot(an),o=an.dot(An),l=an.dot(Fa),c=An.dot(An),u=An.dot(Fa),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(c*l-o*u)*d,g=(a*u-o*l)*d;return s.set(1-h-g,g,h)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Ga.setScalar(0),Ha.setScalar(0),Va.setScalar(0),Ga.fromBufferAttribute(e,n),Ha.fromBufferAttribute(e,i),Va.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ga,s.x),a.addScaledVector(Ha,s.y),a.addScaledVector(Va,s.z),a}static isFrontFacing(e,n,i,r){return an.subVectors(i,n),An.subVectors(e,n),an.cross(An).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),An.subVectors(this.a,this.b),an.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return $n.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return $n.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return $n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Ci.subVectors(r,i),Ni.subVectors(s,i),Ba.subVectors(e,i);const l=Ci.dot(Ba),c=Ni.dot(Ba);if(l<=0&&c<=0)return n.copy(i);ka.subVectors(e,r);const u=Ci.dot(ka),f=Ni.dot(ka);if(u>=0&&f<=u)return n.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),n.copy(i).addScaledVector(Ci,a);za.subVectors(e,s);const h=Ci.dot(za),g=Ni.dot(za);if(g>=0&&h<=g)return n.copy(s);const x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(Ni,o);const p=u*g-h*f;if(p<=0&&f-u>=0&&h-g>=0)return Jc.subVectors(s,r),o=(f-u)/(f-u+(h-g)),n.copy(r).addScaledVector(Jc,o);const m=1/(p+x+d);return a=x*m,o=d*m,n.copy(i).addScaledVector(Ci,a).addScaledVector(Ni,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Br{constructor(e=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(on.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(on.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=on.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(s,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mr),es.subVectors(this.max,mr),Ui.subVectors(e.a,mr),Oi.subVectors(e.b,mr),Fi.subVectors(e.c,mr),!Wa(ay,Ui,Oi,Fi,es)))return!1;Xn.subVectors(Oi,Ui),Yn.subVectors(Fi,Oi),ui.subVectors(Ui,Fi);let n=[0,-Xn.z,Xn.y,0,-Yn.z,Yn.y,0,-ui.z,ui.y,Xn.z,0,-Xn.x,Yn.z,0,-Yn.x,ui.z,0,-ui.x,-Xn.y,Xn.x,0,-Yn.y,Yn.x,0,-ui.y,ui.x,0];return Wa(n,Ui,Oi,Fi,es)?(ts.crossVectors(Xn,Yn),n=[ts.x,ts.y,ts.z],Wa(n,Ui,Oi,Fi,es)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Rn=[new X,new X,new X,new X,new X,new X,new X,new X],on=new X,jr=new Br,Ui=new X,Oi=new X,Fi=new X,Xn=new X,Yn=new X,ui=new X,mr=new X,es=new X,ts=new X,di=new X,ay=[1,0,0,0,1,0,0,0,1];function Wa(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){di.fromArray(t,s);const o=r.x*Math.abs(di.x)+r.y*Math.abs(di.y)+r.z*Math.abs(di.z),l=e.dot(di),c=n.dot(di),u=i.dot(di);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const bt=new X,ns=new He;let oy=0;class gi extends ri{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oy++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Fx,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?vl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ns.fromBufferAttribute(this,n),ns.applyMatrix3(e),this.setXY(n,ns.x,ns.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.applyMatrix3(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.applyMatrix4(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.applyNormalMatrix(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.transformDirection(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Vx(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Wx(e,this.array)}}class gh extends gi{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class _h extends gi{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class en extends gi{constructor(e,n,i){super(new Float32Array(e),n,i)}}const ly=new Br,gr=new X,Xa=new X;class bl{constructor(e=new X,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):ly.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);const n=gr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(gr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(Xa)),this.expandByPoint(gr.copy(e.center).sub(Xa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let cy=0;const Jt=new vt,Ya=new bn,Bi=new X,Zt=new Br,_r=new Br,fn=new X,is=new X,rs=new X;class si extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bx(e)?_h:gh)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,n,i){return Jt.makeTranslation(e,n,i),this.applyMatrix4(Jt),this}scale(e,n,i){return Jt.makeScale(e,n,i),this.applyMatrix4(Jt),this}lookAt(e){return Ya.lookAt(e),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Br);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Zt.setFromBufferAttribute(s),this.morphTargetsRelative?(is.addVectors(this.boundingBox.min,Zt.min),rs.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(is),this.boundingBox.expandByPoint(rs)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(is.addVectors(Zt.min,_r.min),rs.addVectors(Zt.max,_r.max),Zt.expandByPoint(is),Zt.expandByPoint(rs)):(Zt.expandByPoint(_r.min),Zt.expandByPoint(_r.max))}Zt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)fn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(fn));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)fn.fromBufferAttribute(o,c),l&&(Bi.fromBufferAttribute(e,c),fn.add(Bi)),r=Math.max(r,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new gi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let w=0;w<i.count;w++)o[w]=new X,l[w]=new X;const u=new X,f=new X,d=new X,h=new He,g=new He,x=new He,p=new X,m=new X;function y(w,P,I){c[w]=c[P]=c[I]=1,u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,P),d.fromBufferAttribute(i,I),h.fromBufferAttribute(s,w),g.fromBufferAttribute(s,P),x.fromBufferAttribute(s,I),f.sub(u),d.sub(u),g.sub(h),x.sub(h);const D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(D),m.copy(d).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(D),o[w].add(p),o[P].add(p),o[I].add(p),l[w].add(m),l[P].add(m),l[I].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let w=0,P=A.length;w<P;++w){const I=A[w],D=I.start,L=I.count;for(let N=D,U=Math.min(e.count,D+L);N<U;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const M=new X,T=new X,S=new X,_=new X;function b(w){S.fromBufferAttribute(r,w),_.copy(S);const P=o[w];M.copy(P),M.sub(S.multiplyScalar(S.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),T.crossVectors(_,P);const D=T.dot(l[w])<0?-1:1;a.setXYZW(w,M.x,M.y,M.z,D)}for(let w=0,P=i.count;w<P;++w)c[w]&&b(w);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new gi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const r=new X,s=new X,a=new X,o=new X,l=new X,c=new X,u=new X,f=new X;if(e)for(let d=0,h=e.count;d<h;d+=3){const g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,p),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=n.count;d<h;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)fn.fromBufferAttribute(e,n),fn.normalize(),e.setXYZ(n,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u);let h=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let m=0;m<u;m++)d[g++]=c[h++]}return new gi(d,u,f)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new si,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qa=new X,uy=new X,dy=new We;class In{constructor(e=new X(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=qa.subVectors(i,n).cross(uy.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(qa),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||dy.getNormalMatrix(e),r=this.coplanarPoint(qa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let hy=0;class sa extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Ar,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yd,this.blendDst=ml,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ix,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ge(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ge(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new In().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Pn=new X,Za=new X,ss=new X,as=new X;class xh{constructor(e=new X,n=new X(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Pn.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,n),Pn.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Za.copy(e).add(n).multiplyScalar(.5),ss.copy(n).sub(e).normalize(),as.copy(this.origin).sub(Za);const s=e.distanceTo(n)*.5,a=-this.direction.dot(ss),o=as.dot(this.direction),l=-as.dot(ss),c=as.lengthSq(),u=Math.abs(1-a*a);let f,d,h,g;if(u>0)if(f=a*l-o,d=a*o-l,g=s*u,f>=0)if(d>=-g)if(d<=g){const x=1/u;f*=x,d*=x,h=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Za).addScaledVector(ss,d),h}intersectSphere(e,n){if(e.radius<0)return null;Pn.subVectors(e.center,this.origin);const i=Pn.dot(this.direction),r=Pn.dot(Pn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,d=e.y-a.y,h=e.z-a.z,g=n.x-a.x,x=n.y-a.y,p=n.z-a.z,m=i.x-a.x,y=i.y-a.y,A=i.z-a.z,M=Math.abs(l),T=Math.abs(c),S=Math.abs(u);let _,b,w,P,I,D,L,N,U,G,F,Y;if(M>=T&&M>=S?(w=l,D=f,U=g,Y=m,l>=0?(_=c,b=u,P=d,I=h,L=x,N=p,G=y,F=A):(_=u,b=c,P=h,I=d,L=p,N=x,G=A,F=y)):T>=S?(w=c,D=d,U=x,Y=y,c>=0?(_=u,b=l,P=h,I=f,L=p,N=g,G=A,F=m):(_=l,b=u,P=f,I=h,L=g,N=p,G=m,F=A)):(w=u,D=h,U=p,Y=A,u>=0?(_=l,b=c,P=f,I=d,L=g,N=x,G=m,F=y):(_=c,b=l,P=d,I=f,L=x,N=g,G=y,F=m)),w===0)return null;const V=_/w,q=b/w,ie=1/w,te=P-V*D,be=I-q*D,B=L-V*U,K=N-q*U,ee=G-V*Y,oe=F-q*Y,ne=ee*K-oe*B,ce=te*oe-be*ee,Ie=B*be-K*te;if(r){if(ne<0||ce<0||Ie<0)return null}else if((ne<0||ce<0||Ie<0)&&(ne>0||ce>0||Ie>0))return null;const Pe=ne+ce+Ie;if(Pe===0)return null;const we=ie*(ne*D+ce*U+Ie*Y);return(Pe>0?we<0:we>0)?null:this.at(we/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ko extends sa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qc=new vt,hi=new xh,os=new bl,jc=new X,ls=new X,cs=new X,us=new X,eu=new X,tu=new X,nu=new X,ds=new He,hs=new He,fs=new He,Ka=new yt,ps=new yt,iu=new X,ms=new X;class Sn extends bn{constructor(e=new si,n=new Ko){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);const l=this.morphTargetInfluences;if(a&&l){ps.setScalar(0);for(let c=0,u=a.length;c<u;c++){const f=l[c];f!==0&&(Ka.fromBufferAttribute(a[c],n),o?ps.addScaledVector(Ka,f):ps.addScaledVector(Ka.sub(i),f))}i.add(ps)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),os.copy(i.boundingSphere),os.applyMatrix4(s),hi.copy(e.ray).recast(e.near),!(os.containsPoint(hi.origin)===!1&&(hi.intersectSphere(os,jc)===null||hi.origin.distanceToSquared(jc)>(e.far-e.near)**2))&&(Qc.copy(s).invert(),hi.copy(e.ray).applyMatrix4(Qc),!(i.boundingBox!==null&&hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,hi)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=a[p.materialIndex],y=Math.max(p.start,h.start),A=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,T=A;M<T;M+=3){const S=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);r=gs(this,m,e,i,c,u,f,S,_,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const g=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let p=g,m=x;p<m;p+=3){const y=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);r=gs(this,a,e,i,c,u,f,y,A,M),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=a[p.materialIndex],y=Math.max(p.start,h.start),A=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,T=A;M<T;M+=3){const S=M,_=M+1,b=M+2;r=gs(this,m,e,i,c,u,f,S,_,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let p=g,m=x;p<m;p+=3){const y=p,A=p+1,M=p+2;r=gs(this,a,e,i,c,u,f,y,A,M),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}}}function fy(t,e,n,i,r,s,a,o){let l;if(e.side===Xt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===xi,o),l===null)return null;ms.copy(o),ms.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(ms);return c<n.near||c>n.far?null:{distance:c,point:ms.clone(),object:t}}function gs(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,ls),t.getVertexAttribute("position",l,cs),t.getVertexAttribute("position",c,us);const u=fy(t,e,n,i,ls,cs,us,iu);if(u){const f=new X;$n.getBarycoord(iu,ls,cs,us,f),r&&(t.getVertexAttribute("uv",o,ds),t.getVertexAttribute("uv",l,hs),t.getVertexAttribute("uv",c,fs),u.uv=new He().addScaledVector(ds,f.x).addScaledVector(hs,f.y).addScaledVector(fs,f.z)),s&&(t.getVertexAttribute("uv1",o,ds),t.getVertexAttribute("uv1",l,hs),t.getVertexAttribute("uv1",c,fs),u.uv1=new He().addScaledVector(ds,f.x).addScaledVector(hs,f.y).addScaledVector(fs,f.z)),a&&(t.getVertexAttribute("normal",o,eu),t.getVertexAttribute("normal",l,tu),t.getVertexAttribute("normal",c,nu),u.normal=new X().addScaledVector(eu,f.x).addScaledVector(tu,f.y).addScaledVector(nu,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new X,materialIndex:0};$n.getNormal(ls,cs,us,d.normal),u.face=d,u.barycoord=f}return u}class py extends Bt{constructor(e=null,n=1,i=1,r,s,a,o,l,c=xt,u=xt,f,d){super(null,a,o,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fi=new bl,my=new He(.5,.5),_s=new X;class Ks{constructor(e=new In,n=new In,i=new In,r=new In,s=new In,a=new In){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=un,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],g=s[8],x=s[9],p=s[10],m=s[11],y=s[12],A=s[13],M=s[14],T=s[15];if(r[0].setComponents(c-a,h-u,m-g,T-y).normalize(),r[1].setComponents(c+a,h+u,m+g,T+y).normalize(),r[2].setComponents(c+o,h+f,m+x,T+A).normalize(),r[3].setComponents(c-o,h-f,m-x,T-A).normalize(),i)r[4].setComponents(l,d,p,M).normalize(),r[5].setComponents(c-l,h-d,m-p,T-M).normalize();else if(r[4].setComponents(c-l,h-d,m-p,T-M).normalize(),n===un)r[5].setComponents(c+l,h+d,m+p,T+M).normalize();else if(n===qs)r[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),fi.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);const n=my.distanceTo(e.center);return fi.radius=.7071067811865476+n,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(_s.x=r.normal.x>0?e.max.x:e.min.x,_s.y=r.normal.y>0?e.max.y:e.min.y,_s.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_s)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ru=new vt;class Tl{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];ru.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ks),i[r].setFromProjectionMatrix(ru,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Ks),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Tl().copy(this)}}class yh extends Bt{constructor(e=[],n=jn,i,r,s,a,o,l,c,u){super(e,n,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Sh extends Bt{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nr extends Bt{constructor(e,n,i=vn,r,s,a,o=xt,l=xt,c,u=Bn,f=1){if(u!==Bn&&u!==Dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:f};super(d,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new El(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Mh extends nr{constructor(e,n=vn,i=jn,r,s,a=xt,o=xt,l,c=Bn){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,n,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vh extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kr extends si{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],f=[];let d=0,h=0;g("z","y","x",-1,-1,i,n,e,a,s,0),g("z","y","x",1,-1,i,n,-e,a,s,1),g("x","z","y",1,1,e,i,n,r,a,2),g("x","z","y",1,-1,e,i,-n,r,a,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(f,2));function g(x,p,m,y,A,M,T,S,_,b,w){const P=M/_,I=T/b,D=M/2,L=T/2,N=S/2,U=_+1,G=b+1;let F=0,Y=0;const V=new X;for(let q=0;q<G;q++){const ie=q*I-L;for(let te=0;te<U;te++){const be=te*P-D;V[x]=be*y,V[p]=ie*A,V[m]=N,c.push(V.x,V.y,V.z),V[x]=0,V[p]=0,V[m]=S>0?1:-1,u.push(V.x,V.y,V.z),f.push(te/_),f.push(1-q/b),F+=1}}for(let q=0;q<b;q++)for(let ie=0;ie<_;ie++){const te=d+ie+U*q,be=d+ie+U*(q+1),B=d+(ie+1)+U*(q+1),K=d+(ie+1)+U*q;l.push(te,be,K),l.push(be,B,K),Y+=6}o.addGroup(h,Y,w),h+=Y,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ir extends si{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,d=n/l,h=[],g=[],x=[],p=[];for(let m=0;m<u;m++){const y=m*d-a;for(let A=0;A<c;A++){const M=A*f-s;g.push(M,-y,0),x.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const A=y+c*m,M=y+c*(m+1),T=y+1+c*(m+1),S=y+1+c*m;h.push(A,M,S),h.push(M,T,S)}this.setIndex(h),this.setAttribute("position",new en(g,3)),this.setAttribute("normal",new en(x,3)),this.setAttribute("uv",new en(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ir(e.width,e.height,e.widthSegments,e.heightSegments)}}class Al extends si{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let f=e;const d=(n-e)/r,h=new X,g=new He;for(let x=0;x<=r;x++){for(let p=0;p<=i;p++){const m=s+p/i*a;h.x=f*Math.cos(m),h.y=f*Math.sin(m),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/n+1)/2,g.y=(h.y/n+1)/2,u.push(g.x,g.y)}f+=d}for(let x=0;x<r;x++){const p=x*(i+1);for(let m=0;m<i;m++){const y=m+p,A=y,M=y+i+1,T=y+i+2,S=y+1;o.push(A,M,S),o.push(M,T,S)}}this.setIndex(o),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(c,3)),this.setAttribute("uv",new en(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Al(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}function rr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(su(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(su(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function zt(t){const e={};for(let n=0;n<t.length;n++){const i=rr(t[n]);for(const r in i)e[r]=i[r]}return e}function su(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function gy(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Eh(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const _y={clone:rr,merge:zt};var xy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends sa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xy,this.fragmentShader=yy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=gy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new at().setHex(r.value);break;case"v2":this.uniforms[i].value=new He().fromArray(r.value);break;case"v3":this.uniforms[i].value=new X().fromArray(r.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new We().fromArray(r.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Sy extends ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class My extends sa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Px,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vy extends sa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const xs=new X,ys=new ei,pn=new X;class bh extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xs,ys,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xs,ys,pn.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(xs,ys,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xs,ys,pn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const qn=new X,au=new He,ou=new He;class ln extends bh{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,n){return this.getViewBounds(e,au,ou),n.subVectors(ou,au)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Cs*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Ey extends bh{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const ki=-90,zi=1;class wl extends bn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ln(ki,zi,e,n);r.layers=this.layers,this.add(r);const s=new ln(ki,zi,e,n);s.layers=this.layers,this.add(s);const a=new ln(ki,zi,e,n);a.layers=this.layers,this.add(a);const o=new ln(ki,zi,e,n);o.layers=this.layers,this.add(o);const l=new ln(ki,zi,e,n);l.layers=this.layers,this.add(l);const c=new ln(ki,zi,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===un)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class by extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class lu{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ke(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ty extends ri{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function cu(t,e,n,i){const r=Ay(i);switch(n){case ah:return t*e;case lh:return t*e/r.components*r.byteLength;case yl:return t*e/r.components*r.byteLength;case Mi:return t*e*2/r.components*r.byteLength;case Sl:return t*e*2/r.components*r.byteLength;case oh:return t*e*3/r.components*r.byteLength;case xn:return t*e*4/r.components*r.byteLength;case Ml:return t*e*4/r.components*r.byteLength;case Ps:case Ls:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Is:case Ds:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xo:case So:return Math.max(t,16)*Math.max(e,8)/4;case _o:case yo:return Math.max(t,8)*Math.max(e,8)/2;case Mo:case vo:case bo:case To:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Eo:case Vs:case Ao:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Po:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Io:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Do:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ko:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case zo:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Go:case Ho:case Vo:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Wo:case Xo:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ws:case Yo:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Ay(t){switch(t){case jt:case nh:return{byteLength:1,components:1};case Dr:case ih:case En:return{byteLength:2,components:1};case _l:case xl:return{byteLength:2,components:4};case vn:case gl:case cn:return{byteLength:4,components:1};case rh:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pl}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Th(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function wy(t){const e=new WeakMap;function n(l,c){const u=l.array,f=l.usage,d=u.byteLength,h=t.createBuffer();t.bindBuffer(c,h),t.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=t.HALF_FLOAT;else if(u instanceof Uint16Array)g=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=t.SHORT;else if(u instanceof Uint32Array)g=t.UNSIGNED_INT;else if(u instanceof Int32Array)g=t.INT;else if(u instanceof Int8Array)g=t.BYTE;else if(u instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){const f=c.array,d=c.updateRanges;if(t.bindBuffer(u,l),d.length===0)t.bufferSubData(u,0,f);else{d.sort(r);let h=0;for(let g=1;g<d.length;g++){const x=d[h],p=d[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++h,d[h]=p)}d.length=h+1;for(let g=0,x=d.length;g<x;g++){const p=d[g];t.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var Ry=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Py=`#ifdef USE_ALPHAHASH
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
#endif`,Ly=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ny=`#ifdef USE_AOMAP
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
#endif`,Uy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Oy=`#ifdef USE_BATCHING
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
#endif`,Fy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,By=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ky=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gy=`#ifdef USE_IRIDESCENCE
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
#endif`,Hy=`#ifdef USE_BUMPMAP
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
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ky=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jy=`#define PI 3.141592653589793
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
} // validated`,Qy=`vec3 transformedNormal = objectNormal;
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
#endif`,jy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iS="gl_FragColor = linearToOutputTexel( gl_FragColor );",rS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sS=`#ifdef USE_ENVMAP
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
#endif`,aS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,oS=`#ifdef USE_ENVMAP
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
#endif`,lS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cS=`#ifdef USE_ENVMAP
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
#endif`,uS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pS=`#ifdef USE_GRADIENTMAP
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
}`,mS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_S=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yS=`#ifdef USE_ANISOTROPY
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
#endif`,SS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ES=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bS=`PhysicalMaterial material;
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
#endif`,TS=`uniform sampler2D dfgLUT;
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
}`,AS=`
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
#endif`,wS=`#if defined( RE_IndirectDiffuse )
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
#endif`,RS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,PS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,LS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,IS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,US=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,FS=`#if defined( USE_POINTS_UV )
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
#endif`,BS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GS=`#if defined( USE_MORPHCOLORS )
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
#endif`,HS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VS=`#ifdef USE_MORPHTARGETS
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
#endif`,WS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,YS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$S=`#ifdef USE_NORMALMAP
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
#endif`,JS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,QS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hM=`float getShadowMask() {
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
}`,fM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pM=`#ifdef USE_SKINNING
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
#endif`,mM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gM=`#ifdef USE_SKINNING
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
#endif`,_M=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MM=`#ifdef USE_TRANSMISSION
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
#endif`,vM=`#ifdef USE_TRANSMISSION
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RM=`uniform sampler2D t2D;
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LM=`uniform float backgroundBlurriness;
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
}`,IM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`#include <common>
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
}`,NM=`#if DEPTH_PACKING == 3200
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
}`,UM=`#define DISTANCE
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
}`,OM=`#define DISTANCE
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
}`,FM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`uniform float scale;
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
}`,zM=`uniform vec3 diffuse;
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
}`,GM=`#include <common>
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
}`,HM=`uniform vec3 diffuse;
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
}`,VM=`#define LAMBERT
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
}`,WM=`#define LAMBERT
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
}`,XM=`#define MATCAP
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
}`,YM=`#define MATCAP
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
}`,qM=`#define NORMAL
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
}`,ZM=`#define NORMAL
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
}`,KM=`#define PHONG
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
}`,$M=`#define PHONG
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
}`,JM=`#define STANDARD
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
}`,QM=`#define STANDARD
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
}`,jM=`#define TOON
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
}`,ev=`#define TOON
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
}`,tv=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Ry,alphahash_pars_fragment:Py,alphamap_fragment:Ly,alphamap_pars_fragment:Iy,alphatest_fragment:Dy,alphatest_pars_fragment:Cy,aomap_fragment:Ny,aomap_pars_fragment:Uy,batching_pars_vertex:Oy,batching_vertex:Fy,begin_vertex:By,beginnormal_vertex:ky,bsdfs:zy,iridescence_fragment:Gy,bumpmap_pars_fragment:Hy,clipping_planes_fragment:Vy,clipping_planes_pars_fragment:Wy,clipping_planes_pars_vertex:Xy,clipping_planes_vertex:Yy,color_fragment:qy,color_pars_fragment:Zy,color_pars_vertex:Ky,color_vertex:$y,common:Jy,defaultnormal_vertex:Qy,displacementmap_pars_vertex:jy,displacementmap_vertex:eS,emissivemap_fragment:tS,emissivemap_pars_fragment:nS,colorspace_fragment:iS,colorspace_pars_fragment:rS,envmap_fragment:sS,envmap_common_pars_fragment:aS,envmap_pars_fragment:oS,envmap_pars_vertex:lS,envmap_physical_pars_fragment:yS,envmap_vertex:cS,fog_vertex:uS,fog_pars_vertex:dS,fog_fragment:hS,fog_pars_fragment:fS,gradientmap_pars_fragment:pS,lightmap_pars_fragment:mS,lights_lambert_fragment:gS,lights_lambert_pars_fragment:_S,lights_pars_begin:xS,lights_toon_fragment:SS,lights_toon_pars_fragment:MS,lights_phong_fragment:vS,lights_phong_pars_fragment:ES,lights_physical_fragment:bS,lights_physical_pars_fragment:TS,lights_fragment_begin:AS,lights_fragment_maps:wS,lights_fragment_end:RS,lightprobes_pars_fragment:PS,logdepthbuf_fragment:LS,logdepthbuf_pars_fragment:IS,logdepthbuf_pars_vertex:DS,logdepthbuf_vertex:CS,map_fragment:NS,map_pars_fragment:US,map_particle_fragment:OS,map_particle_pars_fragment:FS,metalnessmap_fragment:BS,metalnessmap_pars_fragment:kS,morphinstance_vertex:zS,morphcolor_vertex:GS,morphnormal_vertex:HS,morphtarget_pars_vertex:VS,morphtarget_vertex:WS,normal_fragment_begin:XS,normal_fragment_maps:YS,normal_pars_fragment:qS,normal_pars_vertex:ZS,normal_vertex:KS,normalmap_pars_fragment:$S,clearcoat_normal_fragment_begin:JS,clearcoat_normal_fragment_maps:QS,clearcoat_pars_fragment:jS,iridescence_pars_fragment:eM,opaque_fragment:tM,packing:nM,premultiplied_alpha_fragment:iM,project_vertex:rM,dithering_fragment:sM,dithering_pars_fragment:aM,roughnessmap_fragment:oM,roughnessmap_pars_fragment:lM,shadowmap_pars_fragment:cM,shadowmap_pars_vertex:uM,shadowmap_vertex:dM,shadowmask_pars_fragment:hM,skinbase_vertex:fM,skinning_pars_vertex:pM,skinning_vertex:mM,skinnormal_vertex:gM,specularmap_fragment:_M,specularmap_pars_fragment:xM,tonemapping_fragment:yM,tonemapping_pars_fragment:SM,transmission_fragment:MM,transmission_pars_fragment:vM,uv_pars_fragment:EM,uv_pars_vertex:bM,uv_vertex:TM,worldpos_vertex:AM,background_vert:wM,background_frag:RM,backgroundCube_vert:PM,backgroundCube_frag:LM,cube_vert:IM,cube_frag:DM,depth_vert:CM,depth_frag:NM,distance_vert:UM,distance_frag:OM,equirect_vert:FM,equirect_frag:BM,linedashed_vert:kM,linedashed_frag:zM,meshbasic_vert:GM,meshbasic_frag:HM,meshlambert_vert:VM,meshlambert_frag:WM,meshmatcap_vert:XM,meshmatcap_frag:YM,meshnormal_vert:qM,meshnormal_frag:ZM,meshphong_vert:KM,meshphong_frag:$M,meshphysical_vert:JM,meshphysical_frag:QM,meshtoon_vert:jM,meshtoon_frag:ev,points_vert:tv,points_frag:nv,shadow_vert:iv,shadow_frag:rv,sprite_vert:sv,sprite_frag:av};class Rl extends yn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new yh(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new kr(5,5,5),s=new ti({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Ki});s.uniforms.tEquirect.value=n;const a=new Sn(r,s),o=n.minFilter;return n.minFilter===Si&&(n.minFilter=Wt),new wl(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}class Ah{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new wl(1,10,null),this._boxMesh=new Sn(new kr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===jn||e.mapping===yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function $s(t,e,n){return new Rl(t,{minFilter:Si,generateMipmaps:e,type:En,colorSpace:Xs,depthBuffer:n})}function ar(t,e,n){return new ti({name:t,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:n,side:Xt,blending:Ki,depthTest:!1,depthWrite:!1})}function uu(t){return ar(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function du(t){return ar(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const ov=256,hu=256,lv=512;class cv{constructor(e){this._cubeMapGenerator=new Ah(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Zo(6/s),16),ov),o=Math.min(2*a,hu),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=$s(a,!1,!1),i.texture.minFilter=Wt);const f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=uv());const d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,r=e.mapping===jn||e.mapping===yi?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(Zo(r),hu),lv);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$s(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function uv(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const ve={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},gn={basic:{uniforms:zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:zt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:zt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new at(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:zt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:zt([ve.points,ve.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:zt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:zt([ve.common,ve.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:zt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:zt([ve.sprite,ve.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:zt([ve.common,ve.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:zt([ve.lights,ve.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};gn.physical={uniforms:zt([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Ss={r:0,b:0,g:0},dv=new vt,wh=new We;wh.set(-1,0,0,0,1,0,0,0,1);function hv(t,e,n,i,r,s){const a=new at(0);let o=r===!0?0:1,l,c,u=null,f=0,d=null,h=new WeakMap,g=null;function x(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){const _=S.mapping;(_===jn||_===yi||_===ws||_===Rs)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(T):S=e.get(S)}return S}function p(T){const S=T.background;let _=h.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},h.set(T,_));const b=T.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){const w=S.image;if(!(w&&(S.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;g===null&&(g=new cv(t)),_.renderTarget=g.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(T){let S=!1;const _=x(T);_===null?A(a,o):_&&_.isColor&&(A(_,1),S=!0);const b=t.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(T,S){const _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new Sn(new kr(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:rr(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wh),c.material.toneMapped=Je.getTransfer(_.colorSpace)!==ot,(u!==_||f!==_.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=t.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Sn(new ir(2,2),new ti({name:"BackgroundMaterial",uniforms:rr(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Je.getTransfer(_.colorSpace)!==ot,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=t.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,S){T.getRGB(Ss,Eh(t)),n.buffers.color.setClear(Ss.r,Ss.g,Ss.b,S,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,A(a,o)},render:m,addToRenderList:y,dispose:M}}function fv(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(I,D,L,N,U){let G=!1;const F=f(I,N,L,D);s!==F&&(s=F,c(s.object)),G=h(I,N,L,U),G&&g(I,N,L,U),U!==null&&e.update(U,t.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,M(I,D,L,N),U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function u(I){return t.deleteVertexArray(I)}function f(I,D,L,N){const U=N.wireframe===!0;let G=i[D.id];G===void 0&&(G={},i[D.id]=G);const F=I.isInstancedMesh===!0?I.id:0;let Y=G[F];Y===void 0&&(Y={},G[F]=Y);let V=Y[L.id];V===void 0&&(V={},Y[L.id]=V);let q=V[U];return q===void 0&&(q=d(l()),V[U]=q),q}function d(I){const D=[],L=[],N=[];for(let U=0;U<n;U++)D[U]=0,L[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:N,object:I,attributes:{},index:null}}function h(I,D,L,N){const U=s.attributes,G=D.attributes;let F=0;const Y=L.getAttributes();for(const V in Y)if(Y[V].location>=0){const ie=U[V];let te=G[V];if(te===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),ie===void 0||ie.attribute!==te||te&&ie.data!==te.data)return!0;F++}return s.attributesNum!==F||s.index!==N}function g(I,D,L,N){const U={},G=D.attributes;let F=0;const Y=L.getAttributes();for(const V in Y)if(Y[V].location>=0){let ie=G[V];ie===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor));const te={};te.attribute=ie,ie&&ie.data&&(te.data=ie.data),U[V]=te,F++}s.attributes=U,s.attributesNum=F,s.index=N}function x(){const I=s.newAttributes;for(let D=0,L=I.length;D<L;D++)I[D]=0}function p(I){m(I,0)}function m(I,D){const L=s.newAttributes,N=s.enabledAttributes,U=s.attributeDivisors;L[I]=1,N[I]===0&&(t.enableVertexAttribArray(I),N[I]=1),U[I]!==D&&(t.vertexAttribDivisor(I,D),U[I]=D)}function y(){const I=s.newAttributes,D=s.enabledAttributes;for(let L=0,N=D.length;L<N;L++)D[L]!==I[L]&&(t.disableVertexAttribArray(L),D[L]=0)}function A(I,D,L,N,U,G,F){F===!0?t.vertexAttribIPointer(I,D,L,U,G):t.vertexAttribPointer(I,D,L,N,U,G)}function M(I,D,L,N){x();const U=N.attributes,G=L.getAttributes(),F=D.defaultAttributeValues;for(const Y in G){const V=G[Y];if(V.location>=0){let q=U[Y];if(q===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){const ie=q.normalized,te=q.itemSize,be=e.get(q);if(be===void 0)continue;const B=be.buffer,K=be.type,ee=be.bytesPerElement,oe=K===t.INT||K===t.UNSIGNED_INT||q.gpuType===gl;if(q.isInterleavedBufferAttribute){const ne=q.data,ce=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,Ie=q.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let Pe=0;Pe<V.locationSize;Pe++)m(V.location+Pe,ne.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Pe=0;Pe<V.locationSize;Pe++)p(V.location+Pe);t.bindBuffer(t.ARRAY_BUFFER,B);for(let Pe=0;Pe<V.locationSize;Pe++)A(V.location+Pe,te/V.locationSize,K,ie,ce*ee,(Ie+te/V.locationSize*Pe)*ee,oe)}else{if(q.isInstancedBufferAttribute){for(let ne=0;ne<V.locationSize;ne++)m(V.location+ne,q.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ne=0;ne<V.locationSize;ne++)p(V.location+ne);t.bindBuffer(t.ARRAY_BUFFER,B);for(let ne=0;ne<V.locationSize;ne++)A(V.location+ne,te/V.locationSize,K,ie,te*ee,te/V.locationSize*ne*ee,oe)}}else if(F!==void 0){const ie=F[Y];if(ie!==void 0)switch(ie.length){case 2:t.vertexAttrib2fv(V.location,ie);break;case 3:t.vertexAttrib3fv(V.location,ie);break;case 4:t.vertexAttrib4fv(V.location,ie);break;default:t.vertexAttrib1fv(V.location,ie)}}}}y()}function T(){w();for(const I in i){const D=i[I];for(const L in D){const N=D[L];for(const U in N){const G=N[U];for(const F in G)u(G[F].object),delete G[F];delete N[U]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;const D=i[I.id];for(const L in D){const N=D[L];for(const U in N){const G=N[U];for(const F in G)u(G[F].object),delete G[F];delete N[U]}}delete i[I.id]}function _(I){for(const D in i){const L=i[D];for(const N in L){const U=L[N];if(U[I.id]===void 0)continue;const G=U[I.id];for(const F in G)u(G[F].object),delete G[F];delete U[I.id]}}}function b(I){for(const D in i){const L=i[D],N=I.isInstancedMesh===!0?I.id:0,U=L[N];if(U!==void 0){for(const G in U){const F=U[G];for(const Y in F)u(F[Y].object),delete F[Y];delete U[G]}delete L[N],Object.keys(L).length===0&&delete i[D]}}}function w(){P(),a=!0,s!==r&&(s=r,c(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function pv(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function mv(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==xn&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==jt&&_!==cn&&!b&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),A=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),S=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:M,maxSamples:T,samples:S}}function gv(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new In,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||r;return r=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=u(f,d,0)},this.setState=function(f,d,h){const g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=t.get(f);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{const y=s?0:i,A=y*4;let M=m.clippingState||null;l.value=M,M=u(g,d,A,h);for(let T=0;T!==A;++T)M[T]=n[T];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,g){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=h+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,M=h;A!==x;++A,M+=4)a.copy(f[A]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}const fu=256,_v=3,xv=20,Rh=256,Ph=16,yv=3,Sv=new X,Mv=new at;class Js{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ah(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=Sv}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Mv));const p=new wl(i,r,u);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=g,e.background=x,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(fu,Zo(e))}_fromTexture(e,n){e.mapping===jn||e.mapping===yi?this._setSize(e.image.length===0?fu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=$s(e,!1,!1),i=Math.log2(e)-_v;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$s(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vv(),this._integrationMaterial=Ev());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Ph);for(let a=0;a<=i;a++){const o=Js.lodToRoughness(a,i);if(a>i-yv)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(Rh*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=bv());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function vv(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rh}u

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
	`)}function Ev(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ph}},`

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
	`)}function bv(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xv}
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
	`)}function Tv(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,h=!1){return d==null?null:h?a(d):s(d)}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===ws||h===Rs)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const x=new Rl(g.height);return x.fromEquirectangularTexture(t,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,g=h===ws||h===Rs,x=h===jn||h===yi;if(g||x){let p=n.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Js(t)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture;if(p!==void 0)return p.texture;{const y=d.image;return g&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Js(t)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,h){return h===ws?d.mapping=jn:h===Rs&&(d.mapping=yi),d}function l(d){let h=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&h++;return h===g}function c(d){const h=d.target;h.removeEventListener("dispose",c);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(d){const h=d.target;h.removeEventListener("dispose",u);const g=n.get(h);g!==void 0&&(n.delete(h),g.dispose())}function f(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function Av(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Un("WebGLRenderer: "+i+" extension not supported."),r}}}function wv(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function c(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function u(g){const x=g.attributes;for(const p in x)e.update(x[p],t.ARRAY_BUFFER)}function f(g){const x=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const y=x!==null?x.count:p.count-1,A=p.count>=65535?_h:gh,M=new A(Math.ceil(y/3)*6,1),T=M.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,w=0;b<y;b+=3){const P=_[b+0],I=_[b+1],D=_[b+2];T[w++]=P,T[w++]=I,T[w++]=I,T[w++]=D,T[w++]=D,T[w++]=P}}else{m=p.version;for(let _=0,b=0;_<y;_+=3){const w=_+0,P=_+1,I=_+2;T[b++]=w,T[b++]=P,T[b++]=P,T[b++]=I,T[b++]=I,T[b++]=w}}M.version=m;const S=s.get(g);S&&e.remove(S),s.set(g,M)}function d(g){const x=s.get(g);if(x){const p=g.index;p!==null&&x.version<p.version&&f(g)}else f(g);return s.get(g)}function h(){for(const g in r){const x=r[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function Rv(t,e,n){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){t.drawElements(i,d,s,f*a),n.update(d,i,1)}function c(f,d,h){h!==0&&(t.drawElementsInstanced(i,d,s,f*a,h),n.update(d,i,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,h);let x=0;for(let p=0;p<h;p++)x+=d[p];n.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Pv(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Lv(t,e,n){const i=new WeakMap,r=new yt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let w=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let A=0;h===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let M=o.attributes.position.count*A,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const S=new Float32Array(M*T*4*f),_=new fh(S,M,T,f);_.type=cn,_.needsUpdate=!0;const b=A*4;for(let P=0;P<f;P++){const I=p[P],D=m[P],L=y[P],N=M*T*4*P;for(let U=0;U<I.count;U++){const G=U*b;h===!0&&(r.fromBufferAttribute(I,U),S[N+G+0]=r.x,S[N+G+1]=r.y,S[N+G+2]=r.z,S[N+G+3]=0),g===!0&&(r.fromBufferAttribute(D,U),S[N+G+4]=r.x,S[N+G+5]=r.y,S[N+G+6]=r.z,S[N+G+7]=0),x===!0&&(r.fromBufferAttribute(L,U),S[N+G+8]=r.x,S[N+G+9]=r.y,S[N+G+10]=r.z,S[N+G+11]=L.itemSize===4?r.w:1)}}d={count:f,texture:_,size:new He(M,T)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];const g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function Iv(t,e,n,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}const Dv={[Zd]:"LINEAR_TONE_MAPPING",[Kd]:"REINHARD_TONE_MAPPING",[$d]:"CINEON_TONE_MAPPING",[Jd]:"ACES_FILMIC_TONE_MAPPING",[jd]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[Qd]:"CUSTOM_TONE_MAPPING"};function Cv(t,e,n,i,r,s){const a=new yn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new si;u.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new en([0,2,0,0,2,0],2));const f=new Sy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Sn(u,f),h=new Ey(-1,1,1,-1,0,1);let g=null,x=null,p=!1,m,y=null,A=[],M=!1,T=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<A.length;b++){const w=A[b];w.setSize&&w.setSize(S,_)}},this.setEffects=function(S){A=S,M=A.length>0&&A[0].isRenderPass===!0;const _=a.width,b=a.height;A.length>0&&o===null&&(o=new yn(_,b,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new yn(_,b,{type:En,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&A.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new nr(_,b),s===!0&&(c.format=Dn,c.type=tr)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<A.length;P++){const I=A[P];I.setSize&&I.setSize(_,b),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,_){if(p||S.toneMapping===On&&A.length===0)return!1;if(y=_,_!==null){const b=_.width,w=_.height;(a.width!==b||a.height!==w)&&this.setSize(b,w)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=On,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,p=!0;const _=performance.now(),b=(_-T)/1e3;T=_;let w=a,P=o;for(let I=0;I<A.length;I++){const D=A[I];D.enabled!==!1&&(D.render(S,P,w,b),D.needsSwap!==!1&&(w=P,P=P===o?l:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,f.defines={},Je.getTransfer(g)===ot&&(f.defines.SRGB_TRANSFER="");const I=Dv[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,S.setRenderTarget(y),S.render(d,h),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const Lh=new Bt,Ih=new nr(1,1),Dh=new Mh(1),Ch=new fh,Nh=new Jx,Uh=new yh,pu=[],mu=[],gu=new Float32Array(16),_u=new Float32Array(9),xu=new Float32Array(4);function or(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=pu[r];if(s===void 0&&(s=new Float32Array(r),pu[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Rt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Pt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function aa(t,e){let n=mu[e];n===void 0&&(n=new Int32Array(e),mu[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Nv(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Uv(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Rt(n,e))return;t.uniform2fv(this.addr,e),Pt(n,e)}}function Ov(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Rt(n,e))return;t.uniform3fv(this.addr,e),Pt(n,e)}}function Fv(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Rt(n,e))return;t.uniform4fv(this.addr,e),Pt(n,e)}}function Bv(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Rt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Pt(n,e)}else{if(Rt(n,i))return;xu.set(i),t.uniformMatrix2fv(this.addr,!1,xu),Pt(n,i)}}function kv(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Rt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Pt(n,e)}else{if(Rt(n,i))return;_u.set(i),t.uniformMatrix3fv(this.addr,!1,_u),Pt(n,i)}}function zv(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Rt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Pt(n,e)}else{if(Rt(n,i))return;gu.set(i),t.uniformMatrix4fv(this.addr,!1,gu),Pt(n,i)}}function Gv(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Hv(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Rt(n,e))return;t.uniform2iv(this.addr,e),Pt(n,e)}}function Vv(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Rt(n,e))return;t.uniform3iv(this.addr,e),Pt(n,e)}}function Wv(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Rt(n,e))return;t.uniform4iv(this.addr,e),Pt(n,e)}}function Xv(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Yv(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Rt(n,e))return;t.uniform2uiv(this.addr,e),Pt(n,e)}}function qv(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Rt(n,e))return;t.uniform3uiv(this.addr,e),Pt(n,e)}}function Zv(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Rt(n,e))return;t.uniform4uiv(this.addr,e),Pt(n,e)}}function oa(t){return t.version===0&&(t.compareFunction=dh,t.needsUpdate=!0),t}function Kv(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=oa(Ih):s=Lh,n.setTexture2D(e||s,r)}function $v(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Nh,r)}function Jv(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=oa(Dh):s=Uh,n.setTextureCube(e||s,r)}function Qv(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ch,r)}function jv(t){switch(t){case 5126:return Nv;case 35664:return Uv;case 35665:return Ov;case 35666:return Fv;case 35674:return Bv;case 35675:return kv;case 35676:return zv;case 5124:case 35670:return Gv;case 35667:case 35671:return Hv;case 35668:case 35672:return Vv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return Yv;case 36295:return qv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return Qv}}function eE(t,e){t.uniform1fv(this.addr,e)}function tE(t,e){const n=or(e,this.size,2);t.uniform2fv(this.addr,n)}function nE(t,e){const n=or(e,this.size,3);t.uniform3fv(this.addr,n)}function iE(t,e){const n=or(e,this.size,4);t.uniform4fv(this.addr,n)}function rE(t,e){const n=or(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function sE(t,e){const n=or(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function aE(t,e){const n=or(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function oE(t,e){t.uniform1iv(this.addr,e)}function lE(t,e){t.uniform2iv(this.addr,e)}function cE(t,e){t.uniform3iv(this.addr,e)}function uE(t,e){t.uniform4iv(this.addr,e)}function dE(t,e){t.uniform1uiv(this.addr,e)}function hE(t,e){t.uniform2uiv(this.addr,e)}function fE(t,e){t.uniform3uiv(this.addr,e)}function pE(t,e){t.uniform4uiv(this.addr,e)}function mE(t,e,n){const i=this.cache,r=e.length,s=aa(n,r);Rt(i,s)||(t.uniform1iv(this.addr,s),Pt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=oa(Ih):a=Lh;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function gE(t,e,n){const i=this.cache,r=e.length,s=aa(n,r);Rt(i,s)||(t.uniform1iv(this.addr,s),Pt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Nh,s[a])}function _E(t,e,n){const i=this.cache,r=e.length,s=aa(n,r);Rt(i,s)||(t.uniform1iv(this.addr,s),Pt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=oa(Dh):a=Uh;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function xE(t,e,n){const i=this.cache,r=e.length,s=aa(n,r);Rt(i,s)||(t.uniform1iv(this.addr,s),Pt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Ch,s[a])}function yE(t){switch(t){case 5126:return eE;case 35664:return tE;case 35665:return nE;case 35666:return iE;case 35674:return rE;case 35675:return sE;case 35676:return aE;case 5124:case 35670:return oE;case 35667:case 35671:return lE;case 35668:case 35672:return cE;case 35669:case 35673:return uE;case 5125:return dE;case 36294:return hE;case 36295:return fE;case 36296:return pE;case 35678:case 36198:case 36298:case 36306:case 35682:return mE;case 35679:case 36299:case 36307:return gE;case 35680:case 36300:case 36308:case 36293:return _E;case 36289:case 36303:case 36311:case 36292:return xE}}class SE{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=jv(n.type)}}class ME{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=yE(n.type)}}class vE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const $a=/(\w+)(\])?(\[|\.)?/g;function yu(t,e){t.seq.push(e),t.map[e.id]=e}function EE(t,e,n){const i=t.name,r=i.length;for($a.lastIndex=0;;){const s=$a.exec(i),a=$a.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){yu(n,c===void 0?new SE(o,t,e):new ME(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new vE(o),yu(n,f)),n=f}}}class Ns{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);EE(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Su(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const bE=37297;let TE=0;function AE(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Mu=new We;function wE(t){Je._getMatrix(Mu,Je.workingColorSpace,t);const e=`mat3( ${Mu.elements.map(n=>n.toFixed(4))} )`;switch(Je.getTransfer(t)){case Ys:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function vu(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+AE(t.getShaderSource(e),o)}else return s}function RE(t,e){const n=wE(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const PE={[Zd]:"Linear",[Kd]:"Reinhard",[$d]:"Cineon",[Jd]:"ACESFilmic",[jd]:"AgX",[eh]:"Neutral",[Qd]:"Custom"};function LE(t,e){const n=PE[e];return n===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ms=new X;function IE(){Je.getLuminanceCoefficients(Ms);const t=Ms.x.toFixed(4),e=Ms.y.toFixed(4),n=Ms.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DE(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function CE(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function NE(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Tr(t){return t!==""}function Eu(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bu(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const UE=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(t){return t.replace(UE,OE)}function OE(t,e){const n=qe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $o(n)}const FE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(t){return t.replace(FE,BE)}function BE(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Au(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const kE={[As]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function zE(t){return kE[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const GE={[yi]:"ENVMAP_MODE_REFRACTION"};function HE(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":GE[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const VE={[qd]:"ENVMAP_BLENDING_MULTIPLY",[Ax]:"ENVMAP_BLENDING_MIX",[wx]:"ENVMAP_BLENDING_ADD"};function WE(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":VE[t.combine]||"ENVMAP_BLENDING_NONE"}function XE(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=zE(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=HE(n),f=WE(n),d=DE(n),h=CE(s),g=r.createProgram();let x,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(Tr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(Tr).join(`
`),p.length>0&&(p+=`
`)):(x=[Au(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),p=[Au(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==On?"#define TONE_MAPPING":"",n.toneMapping!==On?qe.tonemapping_pars_fragment:"",n.toneMapping!==On?LE("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,RE("linearToOutputTexel",n.outputColorSpace),IE(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Tr).join(`
`)),a=$o(a),a=Eu(a,n),a=bu(a,n),o=$o(o),o=Eu(o,n),o=bu(o,n),a=Tu(a),o=Tu(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",n.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=m+x+a,A=m+p+o,M=Su(r,r.VERTEX_SHADER,y),T=Su(r,r.FRAGMENT_SHADER,A);r.attachShader(g,M),r.attachShader(g,T),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(P){if(t.debug.checkShaderErrors){const I=r.getProgramInfoLog(g)||"",D=r.getShaderInfoLog(M)||"",L=r.getShaderInfoLog(T)||"",N=I.trim(),U=D.trim(),G=L.trim();let F=!0,Y=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,M,T);else{const V=vu(r,M,"vertex"),q=vu(r,T,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+V+`
`+q)}else N!==""?Ge("WebGLProgram: Program Info Log:",N):(U===""||G==="")&&(Y=!1);Y&&(P.diagnostics={runnable:F,programLog:N,vertexShader:{log:U,prefix:x},fragmentShader:{log:G,prefix:p}})}r.deleteShader(M),r.deleteShader(T),_=new Ns(r,g),b=NE(r,g)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(g,bE)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=TE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}let YE=0;class qE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new ZE(e),n.set(e,i)),i}}class ZE{constructor(e){this.id=YE++,this.code=e,this.usedTimes=0}}function KE(t){return t===Mi||t===Vs||t===Ws}function $E(t,e,n,i,r,s){const a=new ph,o=new qE,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,w,P,I,D){const L=P.fog,N=I.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||U,G),Y=d[_.type];let V=i.precision;_.precision!==null&&(V=i.getMaxPrecision(_.precision),V!==_.precision&&Ge("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));const q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ie=q!==void 0?q.length:0;let te=0;N.morphAttributes.position!==void 0&&(te=1),N.morphAttributes.normal!==void 0&&(te=2),N.morphAttributes.color!==void 0&&(te=3);let be,B,K,ee;if(Y){const Me=gn[Y];be=Me.vertexShader,B=Me.fragmentShader}else{be=_.vertexShader,B=_.fragmentShader;const Me=o.getVertexShaderStage(_),Ye=o.getFragmentShaderStage(_);o.update(_,Me,Ye),K=Me.id,ee=Ye.id}const oe=t.getRenderTarget(),ne=t.state.buffers.depth.getReversed(),ce=I.isInstancedMesh===!0,Ie=I.isBatchedMesh===!0,Pe=!!_.map,we=!!_.matcap,Re=!!F,Te=Re&&F.isPMREMTexture===!0,ze=!!_.aoMap,Ve=!!_.lightMap,Qe=!!_.bumpMap&&_.wireframe===!1,Oe=!!_.normalMap,lt=!!_.displacementMap,nt=!!_.emissiveMap,ct=!!_.metalnessMap,gt=!!_.roughnessMap,Tt=_.anisotropy>0,k=_.clearcoat>0,ut=_.diffuseRoughness>0,et=_.dispersion>0,je=_.retroreflectivity>0,de=_.iridescence>0,pe=_.sheen>0,le=_.transmission>0,xe=Tt&&!!_.anisotropyMap,R=k&&!!_.clearcoatMap,v=k&&!!_.clearcoatNormalMap,z=k&&!!_.clearcoatRoughnessMap,re=ut&&!!_.diffuseRoughnessMap,Q=de&&!!_.iridescenceMap,he=de&&!!_.iridescenceThicknessMap,me=pe&&!!_.sheenColorMap,J=pe&&!!_.sheenRoughnessMap,j=!!_.specularMap,fe=!!_.specularColorMap,Le=!!_.specularIntensityMap,C=le&&!!_.transmissionMap,$=le&&!!_.thicknessMap,se=!!_.gradientMap,ue=!!_.alphaMap,ye=_.alphaTest>0,Se=!!_.alphaHash,Be=!!_.extensions;let ae=On;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ae=t.toneMapping);const Xe=Te?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ue={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:be,fragmentShader:B,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:Ie,batchingColor:Ie&&I._colorsTexture!==null,instancing:ce,instancingColor:ce&&I.instanceColor!==null,instancingMorph:ce&&I.morphTexture!==null,outputColorSpace:oe===null?t.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pe,matcap:we,envMap:Re,envMapMode:Re&&F.mapping,envMapPMREM:Te,envMapMaxLod:Te?Xe.length-1:null,envMapSize:Te?Xe[0].width:null,aoMap:ze,lightMap:Ve,bumpMap:Qe,normalMap:Oe,displacementMap:lt,emissiveMap:nt,normalMapObjectSpace:Oe&&_.normalMapType===Lx,normalMapTangentSpace:Oe&&_.normalMapType===Fc,packedNormalMap:Oe&&_.normalMapType===Fc&&KE(_.normalMap.format),metalnessMap:ct,roughnessMap:gt,anisotropy:Tt,anisotropyMap:xe,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:ut,diffuseRoughnessMap:re,dispersion:et,retroreflection:je,iridescence:de,iridescenceMap:Q,iridescenceThicknessMap:he,sheen:pe,sheenColorMap:me,sheenRoughnessMap:J,specularMap:j,specularColorMap:fe,specularIntensityMap:Le,transmission:le,transmissionMap:C,thicknessMap:$,gradientMap:se,opaque:_.transparent===!1&&_.blending===Ar&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:ye,alphaHash:Se,combine:_.combine,mapUv:Pe&&h(_.map.channel),aoMapUv:ze&&h(_.aoMap.channel),lightMapUv:Ve&&h(_.lightMap.channel),bumpMapUv:Qe&&h(_.bumpMap.channel),normalMapUv:Oe&&h(_.normalMap.channel),displacementMapUv:lt&&h(_.displacementMap.channel),emissiveMapUv:nt&&h(_.emissiveMap.channel),metalnessMapUv:ct&&h(_.metalnessMap.channel),roughnessMapUv:gt&&h(_.roughnessMap.channel),anisotropyMapUv:xe&&h(_.anisotropyMap.channel),clearcoatMapUv:R&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&h(_.sheenRoughnessMap.channel),specularMapUv:j&&h(_.specularMap.channel),specularColorMapUv:fe&&h(_.specularColorMap.channel),specularIntensityMapUv:Le&&h(_.specularIntensityMap.channel),transmissionMapUv:C&&h(_.transmissionMap.channel),thicknessMapUv:$&&h(_.thicknessMap.channel),alphaMapUv:ue&&h(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Oe||Tt),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Pe||ue),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Oe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ne,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:te,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&w.length>0,shadowMapType:t.shadowMap.type,toneMapping:ae,decodeVideoTexture:Pe&&_.map.isVideoTexture===!0&&Je.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:nt&&_.emissiveMap.isVideoTexture===!0&&Je.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_n,flipSided:_.side===Xt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Be&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&_.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const w in _.defines)b.push(w),b.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(p(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){const b=d[_.type];let w;if(b){const P=gn[b];w=_y.clone(P.uniforms)}else w=_.uniforms;return w}function A(_,b){let w=u.get(b);return w!==void 0?++w.usedTimes:(w=new XE(t,b,_,r),c.push(w),u.set(b,w)),w}function M(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:S}}function JE(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function QE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function wu(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ru(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,g,x,p,m){let y=t[e];return y===void 0?(y={id:d.id,object:d,geometry:h,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},t[e]=y):(y.id=d.id,y.object=d,y.geometry=h,y.material=g,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=m),e++,y}function l(d,h,g,x,p,m,y){y.reversedDepth===!0&&(p=-p);const A=o(d,h,g,x,p,m);g.transmission>0?i.push(A):g.transparent===!0?r.push(A):n.push(A)}function c(d,h,g,x,p,m){const y=o(d,h,g,x,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?r.unshift(y):n.unshift(y)}function u(d,h){n.length>1&&n.sort(d||QE),i.length>1&&i.sort(h||wu),r.length>1&&r.sort(h||wu)}function f(){for(let d=e,h=t.length;d<h;d++){const g=t[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function jE(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new Ru,t.set(i,[a])):r>=s.length?(a=new Ru,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function eb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new X,color:new at};break;case"SpotLight":n={position:new X,direction:new X,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new at,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new at,groundColor:new at};break;case"RectAreaLight":n={color:new at,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=n,n}}}function tb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let nb=0;function ib(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function rb(t){const e=new eb,n=tb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new X,s=new vt,a=new vt;function o(c){let u=0,f=0,d=0,h=0,g=0,x=0,p=0,m=0,y=0,A=0,M=0,T=0,S=0,_=0,b=0,w=0;c.sort(ib);for(let I=0,D=c.length;I<D;I++){const L=c[I],N=L.color,U=L.intensity,G=L.distance;let F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Mi?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=N.r*U,f+=N.g*U,d+=N.b*U;else if(L.isSunLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const V=L.shadow,q=n.get(L);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=q,i.sunShadowMap[g]=F;const ie=V.getViewportCount();for(let te=0;te<ie;te++)i.sunShadowMatrix[x+te]=V.getMatrix(te),i.sunShadowCascade[x+te]=V._cascadeData[te];x+=ie,g++}i.sun[h]=Y,h++}else if(L.isDirectionalLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const V=L.shadow,q=n.get(L);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=L.shadow.matrix,T++}i.directional[p]=Y,p++}else if(L.isSpotLight){const Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(N).multiplyScalar(U),Y.distance=G,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[y]=Y;const V=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,V.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[y]=V.matrix,L.castShadow){const q=n.get(L);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=F,_++}y++}else if(L.isRectAreaLight){const Y=e.get(L);Y.color.copy(N).multiplyScalar(U),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[A]=Y,A++}else if(L.isPointLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const V=L.shadow,q=n.get(L);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=L.shadow.matrix,S++}i.point[m]=Y,m++}else if(L.isHemisphereLight){const Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(U),Y.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[M]=Y,M++}}A>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const P=i.hash;(P.sunLength!==h||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==y||P.rectAreaLength!==A||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==T||P.numPointShadows!==S||P.numSpotShadows!==_||P.numSpotMaps!==b)&&(i.sun.length=h,i.directional.length=p,i.spot.length=y,i.rectArea.length=A,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,P.sunLength=h,P.directionalLength=p,P.pointLength=m,P.spotLength=y,P.rectAreaLength=A,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=T,P.numPointShadows=S,P.numSpotShadows=_,P.numSpotMaps=b,i.version=nb++)}function l(c,u){let f=0,d=0,h=0,g=0,x=0,p=0;const m=u.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){const M=c[y];if(M.isSunLight){const T=i.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),f++}else if(M.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),d++}else if(M.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const T=i.point[h];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){const T=i.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Pu(t){const e=new rb(t),n=[],i=[],r=[];function s(f){u.camera=f,n.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):n.push(f)}function o(f){i.push(f)}function l(){e.setup(n),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(n,f)}const u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sb(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Pu(t),e.set(r,[o])):s>=a.length?(o=new Pu(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ob=`uniform sampler2D shadow_pass;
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
}`,lb=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],cb=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Lu=new vt,xr=new X,Ja=new X;function ub(t,e,n){let i=new Ks;const r=new He,s=new He,a=new yt,o=new My,l=new vy,c={},u=n.maxTextureSize,f={[xi]:Xt,[Xt]:xi,[_n]:_n},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:ab,fragmentShader:ob}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new si;g.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Sn(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let m=this.type;this.render=function(S,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===cx&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);const w=t.getRenderTarget(),P=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),D=t.state;D.setBlending(Ki),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=m!==this.type;L&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=S.length;N<U;N++){const G=S[N],F=G.shadow;if(F===void 0){Ge("WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const Y=F.getFrameExtents();r.multiply(Y),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Y.x),r.x=s.x*Y.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Y.y),r.y=s.y*Y.y,F.mapSize.y=s.y));const V=t.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||L===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===br){if(G.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new yn(r.x,r.y,{format:Mi,type:En,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),F.map.texture.name=G.name+".shadowMap",F.map.depthTexture=new nr(r.x,r.y,cn),F.map.depthTexture.name=G.name+".shadowMapDepth",F.map.depthTexture.format=Bn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=xt,F.map.depthTexture.magFilter=xt}else G.isPointLight?(F.map=new Rl(r.x),F.map.depthTexture=new Mh(r.x,vn)):(F.map=new yn(r.x,r.y),F.map.depthTexture=new nr(r.x,r.y,vn)),F.map.depthTexture.name=G.name+".shadowMap",F.map.depthTexture.format=Bn,this.type===As?(F.map.depthTexture.compareFunction=V?uh:ch,F.map.depthTexture.minFilter=Wt,F.map.depthTexture.magFilter=Wt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=xt,F.map.depthTexture.magFilter=xt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);const q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();G.isPointLight!==!0&&F.updateMatrices(G,b);const ie=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let te=0;te<q;te++){const be=F.getCamera(te);if(G.isPointLight){const B=F.camera,K=F.matrix,ee=G.distance||B.far;ee!==B.far&&(B.far=ee,B.updateProjectionMatrix()),xr.setFromMatrixPosition(G.matrixWorld),B.position.copy(xr),Ja.copy(B.position),Ja.add(lb[te]),B.up.copy(cb[te]),B.lookAt(Ja),B.updateMatrixWorld(),K.makeTranslation(-xr.x,-xr.y,-xr.z),Lu.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Lu,B.coordinateSystem,B.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)t.setRenderTarget(F.map,te),t.clear();else{te===0&&(t.setRenderTarget(F.map),t.clear());const B=F.getViewport(te);a.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),D.viewport(a)}i=F.getFrustum(te),M(_,b,be,G,ie,this.type)}F.isPointLightShadow!==!0&&this.type===br&&y(F,b),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,t.setRenderTarget(w,P,I)};function y(S,_){const b=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new yn(r.x,r.y,{format:Mi,type:En}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(_,null,b,d,x,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(_,null,b,h,x,null)}function A(S,_,b,w){let P=null;const I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)P=I;else if(P=b.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const D=P.uuid,L=_.uuid;let N=c[D];N===void 0&&(N={},c[D]=N);let U=N[L];U===void 0&&(U=P.clone(),N[L]=U,_.addEventListener("dispose",T)),P=U}if(P.visible=_.visible,P.wireframe=_.wireframe,w===br?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:f[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const D=t.properties.get(P);D.light=b}return P}function M(S,_,b,w,P,I){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===br)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);const N=e.update(S),U=S.material;if(Array.isArray(U)){const G=N.groups;for(let F=0,Y=G.length;F<Y;F++){const V=G[F],q=U[V.materialIndex];if(q&&q.visible){const ie=A(S,q,w,I);S.onBeforeShadow(t,S,_,b,N,ie,V),t.renderBufferDirect(b,null,N,ie,S,V),S.onAfterShadow(t,S,_,b,N,ie,V)}}}else if(U.visible){const G=A(S,U,w,I);S.onBeforeShadow(t,S,_,b,N,G,null),t.renderBufferDirect(b,null,N,G,S,null),S.onAfterShadow(t,S,_,b,N,G,null)}}const L=S.children;for(let N=0,U=L.length;N<U;N++)M(L[N],_,b,w,P,I)}function T(S){S.target.removeEventListener("dispose",T);for(const b in c){const w=c[b],P=S.target.uuid;P in w&&(w[P].dispose(),delete w[P])}}}function db(t,e){function n(){let C=!1;const $=new yt;let se=null;const ue=new yt(0,0,0,0);return{setMask:function(ye){se!==ye&&!C&&(t.colorMask(ye,ye,ye,ye),se=ye)},setLocked:function(ye){C=ye},setClear:function(ye,Se,Be,ae,Xe){Xe===!0&&(ye*=ae,Se*=ae,Be*=ae),$.set(ye,Se,Be,ae),ue.equals($)===!1&&(t.clearColor(ye,Se,Be,ae),ue.copy($))},reset:function(){C=!1,se=null,ue.set(-1,0,0,0)}}}function i(){let C=!1,$=!1,se=null,ue=null,ye=null;return{setReversed:function(Se){if($!==Se){const Be=e.get("EXT_clip_control");Se?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),$=Se;const ae=ye;ye=null,this.setClear(ae)}},getReversed:function(){return $},setTest:function(Se){Se?ne(t.DEPTH_TEST):ce(t.DEPTH_TEST)},setMask:function(Se){se!==Se&&!C&&(t.depthMask(Se),se=Se)},setFunc:function(Se){if($&&(Se=Gx[Se]),ue!==Se){switch(Se){case oo:t.depthFunc(t.NEVER);break;case lo:t.depthFunc(t.ALWAYS);break;case co:t.depthFunc(t.LESS);break;case Ir:t.depthFunc(t.LEQUAL);break;case uo:t.depthFunc(t.EQUAL);break;case ho:t.depthFunc(t.GEQUAL);break;case fo:t.depthFunc(t.GREATER);break;case po:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ue=Se}},setLocked:function(Se){C=Se},setClear:function(Se){ye!==Se&&(ye=Se,$&&(Se=1-Se),t.clearDepth(Se))},reset:function(){C=!1,se=null,ue=null,ye=null,$=!1}}}function r(){let C=!1,$=null,se=null,ue=null,ye=null,Se=null,Be=null,ae=null,Xe=null;return{setTest:function(Ue){C||(Ue?ne(t.STENCIL_TEST):ce(t.STENCIL_TEST))},setMask:function(Ue){$!==Ue&&!C&&(t.stencilMask(Ue),$=Ue)},setFunc:function(Ue,Me,Ye){(se!==Ue||ue!==Me||ye!==Ye)&&(t.stencilFunc(Ue,Me,Ye),se=Ue,ue=Me,ye=Ye)},setOp:function(Ue,Me,Ye){(Se!==Ue||Be!==Me||ae!==Ye)&&(t.stencilOp(Ue,Me,Ye),Se=Ue,Be=Me,ae=Ye)},setLocked:function(Ue){C=Ue},setClear:function(Ue){Xe!==Ue&&(t.clearStencil(Ue),Xe=Ue)},reset:function(){C=!1,$=null,se=null,ue=null,ye=null,Se=null,Be=null,ae=null,Xe=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let u={},f={},d={},h=new WeakMap,g=[],x=null,p=!1,m=null,y=null,A=null,M=null,T=null,S=null,_=null,b=new at(0,0,0),w=0,P=!1,I=null,D=null,L=null,N=null,U=null;const G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,Y=0;const V=t.getParameter(t.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=Y>=2);let q=null,ie={};const te=t.getParameter(t.SCISSOR_BOX),be=t.getParameter(t.VIEWPORT),B=new yt().fromArray(te),K=new yt().fromArray(be);function ee(C,$,se,ue){const ye=new Uint8Array(4),Se=t.createTexture();t.bindTexture(C,Se),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Be=0;Be<se;Be++)C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY?t.texImage3D($,0,t.RGBA,1,1,ue,0,t.RGBA,t.UNSIGNED_BYTE,ye):t.texImage2D($+Be,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ye);return Se}const oe={};oe[t.TEXTURE_2D]=ee(t.TEXTURE_2D,t.TEXTURE_2D,1),oe[t.TEXTURE_CUBE_MAP]=ee(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[t.TEXTURE_2D_ARRAY]=ee(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),oe[t.TEXTURE_3D]=ee(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(t.DEPTH_TEST),a.setFunc(Ir),Oe(!1),lt(Dc),ne(t.CULL_FACE),Ve(Ki);function ne(C){u[C]!==!0&&(t.enable(C),u[C]=!0)}function ce(C){u[C]!==!1&&(t.disable(C),u[C]=!1)}function Ie(C,$){return C===t.FRAMEBUFFER?d[t.DRAW_FRAMEBUFFER]===$&&d[t.READ_FRAMEBUFFER]===$?!1:(t.bindFramebuffer(t.FRAMEBUFFER,$),d[t.DRAW_FRAMEBUFFER]=$,d[t.READ_FRAMEBUFFER]=$,!0):d[C]===$?!1:(t.bindFramebuffer(C,$),d[C]=$,!0)}function Pe(C){return C===t.FRAMEBUFFER&&(C=t.DRAW_FRAMEBUFFER),d[C]||null}function we(C,$){let se=g,ue=!1;if(C){se=h.get($),se===void 0&&(se=[],h.set($,se));const ye=C.textures;if(se.length!==ye.length||se[0]!==t.COLOR_ATTACHMENT0){for(let Se=0,Be=ye.length;Se<Be;Se++)se[Se]=t.COLOR_ATTACHMENT0+Se;se.length=ye.length,ue=!0}}else se[0]!==t.BACK&&(se[0]=t.BACK,ue=!0);ue&&t.drawBuffers(se)}function Re(C){return x!==C?(t.useProgram(C),x=C,!0):!1}const Te={[Hi]:t.FUNC_ADD,[ux]:t.FUNC_SUBTRACT,[dx]:t.FUNC_REVERSE_SUBTRACT};Te[hx]=t.MIN,Te[fx]=t.MAX;const ze={[px]:t.ZERO,[Xd]:t.ONE,[mx]:t.SRC_COLOR,[Yd]:t.SRC_ALPHA,[Mx]:t.SRC_ALPHA_SATURATE,[yx]:t.DST_COLOR,[_x]:t.DST_ALPHA,[gx]:t.ONE_MINUS_SRC_COLOR,[ml]:t.ONE_MINUS_SRC_ALPHA,[Sx]:t.ONE_MINUS_DST_COLOR,[xx]:t.ONE_MINUS_DST_ALPHA,[vx]:t.CONSTANT_COLOR,[Ex]:t.ONE_MINUS_CONSTANT_COLOR,[bx]:t.CONSTANT_ALPHA,[Tx]:t.ONE_MINUS_CONSTANT_ALPHA};function Ve(C,$,se,ue,ye,Se,Be,ae,Xe,Ue){if(C===Ki){p===!0&&(ce(t.BLEND),p=!1);return}if(p===!1&&(ne(t.BLEND),p=!0),C!==Wd){if(C!==m||Ue!==P){if((y!==Hi||T!==Hi)&&(t.blendEquation(t.FUNC_ADD),y=Hi,T=Hi),Ue)switch(C){case Ar:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Cc:t.blendFunc(t.ONE,t.ONE);break;case Nc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Uc:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:rt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ar:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Cc:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Nc:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",C);break}A=null,M=null,S=null,_=null,b.set(0,0,0),w=0,m=C,P=Ue}return}ye=ye||$,Se=Se||se,Be=Be||ue,($!==y||ye!==T)&&(t.blendEquationSeparate(Te[$],Te[ye]),y=$,T=ye),(se!==A||ue!==M||Se!==S||Be!==_)&&(t.blendFuncSeparate(ze[se],ze[ue],ze[Se],ze[Be]),A=se,M=ue,S=Se,_=Be),(ae.equals(b)===!1||Xe!==w)&&(t.blendColor(ae.r,ae.g,ae.b,Xe),b.copy(ae),w=Xe),m=C,P=!1}function Qe(C,$){C.side===_n?ce(t.CULL_FACE):ne(t.CULL_FACE);let se=C.side===Xt;$&&(se=!se),Oe(se),C.blending===Ar&&C.transparent===!1?Ve(Ki):Ve(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);const ue=C.stencilWrite;o.setTest(ue),ue&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ct(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ne(t.SAMPLE_ALPHA_TO_COVERAGE):ce(t.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(C){I!==C&&(C?t.frontFace(t.CW):t.frontFace(t.CCW),I=C)}function lt(C){C!==ox?(ne(t.CULL_FACE),C!==D&&(C===Dc?t.cullFace(t.BACK):C===lx?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ce(t.CULL_FACE),D=C}function nt(C){C!==L&&(F&&t.lineWidth(C),L=C)}function ct(C,$,se){C?(ne(t.POLYGON_OFFSET_FILL),(N!==$||U!==se)&&(N=$,U=se,a.getReversed()&&($=-$,se=-se),t.polygonOffset($,se))):ce(t.POLYGON_OFFSET_FILL)}function gt(C){C?ne(t.SCISSOR_TEST):ce(t.SCISSOR_TEST)}function Tt(C){C===void 0&&(C=t.TEXTURE0+G-1),q!==C&&(t.activeTexture(C),q=C)}function k(C,$,se){se===void 0&&(q===null?se=t.TEXTURE0+G-1:se=q);let ue=ie[se];ue===void 0&&(ue={type:void 0,texture:void 0},ie[se]=ue),(ue.type!==C||ue.texture!==$)&&(q!==se&&(t.activeTexture(se),q=se),t.bindTexture(C,$||oe[C]),ue.type=C,ue.texture=$)}function ut(){const C=ie[q];C!==void 0&&C.type!==void 0&&(t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function et(){try{t.compressedTexImage2D(...arguments)}catch(C){rt("WebGLState:",C)}}function je(){try{t.compressedTexImage3D(...arguments)}catch(C){rt("WebGLState:",C)}}function de(){try{t.texSubImage2D(...arguments)}catch(C){rt("WebGLState:",C)}}function pe(){try{t.texSubImage3D(...arguments)}catch(C){rt("WebGLState:",C)}}function le(){try{t.compressedTexSubImage2D(...arguments)}catch(C){rt("WebGLState:",C)}}function xe(){try{t.compressedTexSubImage3D(...arguments)}catch(C){rt("WebGLState:",C)}}function R(){try{t.texStorage2D(...arguments)}catch(C){rt("WebGLState:",C)}}function v(){try{t.texStorage3D(...arguments)}catch(C){rt("WebGLState:",C)}}function z(){try{t.texImage2D(...arguments)}catch(C){rt("WebGLState:",C)}}function re(){try{t.texImage3D(...arguments)}catch(C){rt("WebGLState:",C)}}function Q(C){return f[C]!==void 0?f[C]:t.getParameter(C)}function he(C,$){f[C]!==$&&(t.pixelStorei(C,$),f[C]=$)}function me(C){B.equals(C)===!1&&(t.scissor(C.x,C.y,C.z,C.w),B.copy(C))}function J(C){K.equals(C)===!1&&(t.viewport(C.x,C.y,C.z,C.w),K.copy(C))}function j(C,$){let se=c.get($);se===void 0&&(se=new WeakMap,c.set($,se));let ue=se.get(C);ue===void 0&&(ue=t.getUniformBlockIndex($,C.name),t.uniformBlockBinding($,ue,ue),se.set(C,ue))}function fe(C,$,se){const ye=c.get($).get(C);l[ye]!==se&&(t.bindBufferBase(t.UNIFORM_BUFFER,ye,se),l[ye]=se)}function Le(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},f={},q=null,ie={},d={},l={},h=new WeakMap,g=[],x=null,p=!1,m=null,y=null,A=null,M=null,T=null,S=null,_=null,b=new at(0,0,0),w=0,P=!1,I=null,D=null,L=null,N=null,U=null,B.set(0,0,t.canvas.width,t.canvas.height),K.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ne,disable:ce,bindFramebuffer:Ie,getBoundFramebuffer:Pe,drawBuffers:we,useProgram:Re,setBlending:Ve,setMaterial:Qe,setFlipSided:Oe,setCullFace:lt,setLineWidth:nt,setPolygonOffset:ct,setScissorTest:gt,activeTexture:Tt,bindTexture:k,unbindTexture:ut,compressedTexImage2D:et,compressedTexImage3D:je,texImage2D:z,texImage3D:re,pixelStorei:he,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:fe,texStorage2D:R,texStorage3D:v,texSubImage2D:de,texSubImage3D:pe,compressedTexSubImage2D:le,compressedTexSubImage3D:xe,scissor:me,viewport:J,reset:Le}}function hb(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,u=new WeakMap,f=new Set;let d;const h=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,v){return p?new OffscreenCanvas(R,v):Zs("canvas")}function y(R,v,z){let re=1;const Q=xe(R);if((Q.width>z||Q.height>z)&&(re=z/Math.max(Q.width,Q.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const he=Math.floor(re*Q.width),me=Math.floor(re*Q.height);d===void 0&&(d=m(he,me));const J=v?m(he,me):d;return J.width=he,J.height=me,J.getContext("2d").drawImage(R,0,0,he,me),Ge("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+he+"x"+me+")."),J}else return"data"in R&&Ge("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function A(R){return R.type===cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){t.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(R,v,z,re,Q,he=!1){if(R!==null){if(t[R]!==void 0)return t[R];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;re&&(me=e.get("EXT_texture_norm16"),me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===t.RED&&(z===t.FLOAT&&(J=t.R32F),z===t.HALF_FLOAT&&(J=t.R16F),z===t.UNSIGNED_BYTE&&(J=t.R8),z===t.UNSIGNED_SHORT&&me&&(J=me.R16_EXT),z===t.SHORT&&me&&(J=me.R16_SNORM_EXT)),v===t.RED_INTEGER&&(z===t.UNSIGNED_BYTE&&(J=t.R8UI),z===t.UNSIGNED_SHORT&&(J=t.R16UI),z===t.UNSIGNED_INT&&(J=t.R32UI),z===t.BYTE&&(J=t.R8I),z===t.SHORT&&(J=t.R16I),z===t.INT&&(J=t.R32I)),v===t.RG&&(z===t.FLOAT&&(J=t.RG32F),z===t.HALF_FLOAT&&(J=t.RG16F),z===t.UNSIGNED_BYTE&&(J=t.RG8),z===t.UNSIGNED_SHORT&&me&&(J=me.RG16_EXT),z===t.SHORT&&me&&(J=me.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(z===t.UNSIGNED_BYTE&&(J=t.RG8UI),z===t.UNSIGNED_SHORT&&(J=t.RG16UI),z===t.UNSIGNED_INT&&(J=t.RG32UI),z===t.BYTE&&(J=t.RG8I),z===t.SHORT&&(J=t.RG16I),z===t.INT&&(J=t.RG32I)),v===t.RGB_INTEGER&&(z===t.UNSIGNED_BYTE&&(J=t.RGB8UI),z===t.UNSIGNED_SHORT&&(J=t.RGB16UI),z===t.UNSIGNED_INT&&(J=t.RGB32UI),z===t.BYTE&&(J=t.RGB8I),z===t.SHORT&&(J=t.RGB16I),z===t.INT&&(J=t.RGB32I)),v===t.RGBA_INTEGER&&(z===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),z===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),z===t.UNSIGNED_INT&&(J=t.RGBA32UI),z===t.BYTE&&(J=t.RGBA8I),z===t.SHORT&&(J=t.RGBA16I),z===t.INT&&(J=t.RGBA32I)),v===t.RGB&&(z===t.UNSIGNED_SHORT&&me&&(J=me.RGB16_EXT),z===t.SHORT&&me&&(J=me.RGB16_SNORM_EXT),z===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),z===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),v===t.RGBA){const j=he?Ys:Je.getTransfer(Q);z===t.FLOAT&&(J=t.RGBA32F),z===t.HALF_FLOAT&&(J=t.RGBA16F),z===t.UNSIGNED_BYTE&&(J=j===ot?t.SRGB8_ALPHA8:t.RGBA8),z===t.UNSIGNED_SHORT&&me&&(J=me.RGBA16_EXT),z===t.SHORT&&me&&(J=me.RGBA16_SNORM_EXT),z===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),z===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(R,v){let z;return R?v===null||v===vn||v===tr?z=t.DEPTH24_STENCIL8:v===cn?z=t.DEPTH32F_STENCIL8:v===Dr&&(z=t.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===vn||v===tr?z=t.DEPTH_COMPONENT24:v===cn?z=t.DEPTH_COMPONENT32F:v===Dr&&(z=t.DEPTH_COMPONENT16),z}function b(R,v){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==xt&&R.minFilter!==Wt?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function w(R){const v=new WeakRef(R);i.get(R).__ref=v,g.add(v),x.register(R,v,v)}function P(R){const v=i.get(R).__ref;v!==void 0&&(g.delete(v),x.unregister(v))}function I(R){L(R.target)}function D(R){N(R.target)}function L(R){R.removeEventListener("dispose",I),P(R),G(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function N(R){R.removeEventListener("dispose",D),P(R),Y(R)}function U(){for(const R of g){const v=R.deref();v!==void 0&&(v.isRenderTarget===!0?N(v):L(v))}g.clear(),f.clear()}function G(R){const v=i.get(R);if(v.__webglInit===void 0)return;const z=R.source,re=h.get(z);if(re){const Q=re[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&F(R),Object.keys(re).length===0&&h.delete(z)}i.remove(R)}function F(R){const v=i.get(R);t.deleteTexture(v.__webglTexture);const z=R.source,re=h.get(z);delete re[v.__cacheKey],a.memory.textures--}function Y(R){const v=i.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&L(z),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let he=0;he<v.__webglFramebuffer[Q].length;he++)t.deleteFramebuffer(v.__webglFramebuffer[Q][he]);else t.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)t.deleteFramebuffer(v.__webglFramebuffer[Q]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const re=R.textures;for(let Q=0,he=re.length;Q<he;Q++){const me=i.get(re[Q]);me.__webglTexture&&(t.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(re[Q])}i.remove(R)}let V=0;function q(){V=0}function ie(){return V}function te(R){V=R}function be(){const R=V;return R>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,R}function B(R){const v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function K(R,v){const z=i.get(R);if(R.isVideoTexture&&pe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const re=R.image;if(re===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(z,R,v);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+v)}function ee(R,v){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ve(z,R,v);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+v)}function oe(R,v){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ve(z,R,v);return}n.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+v)}function ne(R,v){const z=i.get(R);if(R.version>0&&z.__version!==R.version){Qe(z,R,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+v)}const ce={[mo]:t.REPEAT,[Nn]:t.CLAMP_TO_EDGE,[go]:t.MIRRORED_REPEAT},Ie={[xt]:t.NEAREST,[Ta]:t.NEAREST_MIPMAP_NEAREST,[Oc]:t.NEAREST_MIPMAP_LINEAR,[Wt]:t.LINEAR,[Rx]:t.LINEAR_MIPMAP_NEAREST,[Si]:t.LINEAR_MIPMAP_LINEAR},Pe={[Dx]:t.NEVER,[dh]:t.ALWAYS,[Cx]:t.LESS,[ch]:t.LEQUAL,[Nx]:t.EQUAL,[uh]:t.GEQUAL,[Ux]:t.GREATER,[Ox]:t.NOTEQUAL};function we(R,v){let z=v.magFilter,re=v.minFilter;if(v.type===cn&&v.format!==Bn&&v.format!==Dn&&e.has("OES_texture_float_linear")===!1&&((z!==xt||re!==xt&&re!==Ta)&&Un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=xt,re=re!==xt&&re!==Wt&&v.mipmaps.length>0?Ta:xt),t.texParameteri(R,t.TEXTURE_WRAP_S,ce[v.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,ce[v.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,ce[v.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,Ie[z]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,Ie[re]),v.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===xt||v.minFilter!==Oc&&v.minFilter!==Si||v.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Re(R,v){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",I),w(v));const re=v.source;let Q=h.get(re);Q===void 0&&(Q={},h.set(re,Q));const he=B(v);if(he!==R.__cacheKey){Q[he]===void 0&&(Q[he]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[he].usedTimes++;const me=Q[R.__cacheKey];me!==void 0&&(Q[R.__cacheKey].usedTimes--,me.usedTimes===0&&F(v)),R.__cacheKey=he,R.__webglTexture=Q[he].texture}return z}function Te(R,v,z){return Math.floor(Math.floor(R/z)/v)}function ze(R,v,z,re){const he=R.updateRanges;if(he.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,z,re,v.data);else{he.sort((Le,C)=>Le.start-C.start);let me=0;for(let Le=1;Le<he.length;Le++){const C=he[me],$=he[Le],se=C.start+C.count,ue=Te($.start,v.width,4),ye=Te(C.start,v.width,4);$.start<=se+1&&ue===ye&&Te($.start+$.count-1,v.width,4)===ue?C.count=Math.max(C.count,$.start+$.count-C.start):(++me,he[me]=$)}he.length=me+1;const J=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),fe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let Le=0,C=he.length;Le<C;Le++){const $=he[Le],se=Math.floor($.start/4),ue=Math.ceil($.count/4),ye=se%v.width,Se=Math.floor(se/v.width),Be=ue,ae=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(t.UNPACK_SKIP_ROWS,Se),n.texSubImage2D(t.TEXTURE_2D,0,ye,Se,Be,ae,z,re,v.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,J),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,fe)}}function Ve(R,v,z){let re=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(re=t.TEXTURE_3D);const Q=Re(R,v),he=v.source;n.bindTexture(re,R.__webglTexture,t.TEXTURE0+z);const me=i.get(he);if(he.version!==me.__version||Q===!0){if(n.activeTexture(t.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const ae=Je.getPrimaries(Je.workingColorSpace),Xe=v.colorSpace===Cn?null:Je.getPrimaries(v.colorSpace),Ue=v.colorSpace===Cn||ae===Xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let j=y(v.image,!1,r.maxTextureSize);j=le(v,j);const fe=s.convert(v.format,v.colorSpace),Le=s.convert(v.type);let C=S(v.internalFormat,fe,Le,v.normalized,v.colorSpace,v.isVideoTexture);we(re,v);let $;const se=v.mipmaps,ue=v.isVideoTexture!==!0,ye=me.__version===void 0||Q===!0,Se=he.dataReady,Be=b(v,j);if(v.isDepthTexture)C=_(v.format===Dn,v.type),ye&&(ue?n.texStorage2D(t.TEXTURE_2D,1,C,j.width,j.height):n.texImage2D(t.TEXTURE_2D,0,C,j.width,j.height,0,fe,Le,null));else if(v.isDataTexture)if(se.length>0){ue&&ye&&n.texStorage2D(t.TEXTURE_2D,Be,C,se[0].width,se[0].height);for(let ae=0,Xe=se.length;ae<Xe;ae++)$=se[ae],ue?Se&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,$.width,$.height,fe,Le,$.data):n.texImage2D(t.TEXTURE_2D,ae,C,$.width,$.height,0,fe,Le,$.data);v.generateMipmaps=!1}else ue?(ye&&n.texStorage2D(t.TEXTURE_2D,Be,C,j.width,j.height),Se&&ze(v,j,fe,Le)):n.texImage2D(t.TEXTURE_2D,0,C,j.width,j.height,0,fe,Le,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ue&&ye&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Be,C,se[0].width,se[0].height,j.depth);for(let ae=0,Xe=se.length;ae<Xe;ae++)if($=se[ae],v.format!==xn)if(fe!==null)if(ue){if(Se)if(v.layerUpdates.size>0){const Ue=cu($.width,$.height,v.format,v.type);for(const Me of v.layerUpdates){const Ye=$.data.subarray(Me*Ue/$.data.BYTES_PER_ELEMENT,(Me+1)*Ue/$.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,Me,$.width,$.height,1,fe,Ye)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,j.depth,fe,$.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,C,$.width,$.height,j.depth,0,$.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Se&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,j.depth,fe,Le,$.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,C,$.width,$.height,j.depth,0,fe,Le,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ue&&ye&&n.texStorage2D(t.TEXTURE_2D,Be,C,se[0].width,se[0].height);for(let ae=0,Xe=se.length;ae<Xe;ae++)$=se[ae],v.format!==xn?fe!==null?ue?Se&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,$.width,$.height,fe,$.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,C,$.width,$.height,0,$.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Se&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,$.width,$.height,fe,Le,$.data):n.texImage2D(t.TEXTURE_2D,ae,C,$.width,$.height,0,fe,Le,$.data)}else if(v.isDataArrayTexture)if(ue){if(ye&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Be,C,j.width,j.height,j.depth),Se)if(v.layerUpdates.size>0){const ae=cu(j.width,j.height,v.format,v.type);for(const Xe of v.layerUpdates){const Ue=j.data.subarray(Xe*ae/j.data.BYTES_PER_ELEMENT,(Xe+1)*ae/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Xe,j.width,j.height,1,fe,Le,Ue)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,Le,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,j.width,j.height,j.depth,0,fe,Le,j.data);else if(v.isData3DTexture)ue?(ye&&n.texStorage3D(t.TEXTURE_3D,Be,C,j.width,j.height,j.depth),Se&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,Le,j.data)):n.texImage3D(t.TEXTURE_3D,0,C,j.width,j.height,j.depth,0,fe,Le,j.data);else if(v.isFramebufferTexture){if(ye)if(ue)n.texStorage2D(t.TEXTURE_2D,Be,C,j.width,j.height);else{let ae=j.width,Xe=j.height;for(let Ue=0;Ue<Be;Ue++)n.texImage2D(t.TEXTURE_2D,Ue,C,ae,Xe,0,fe,Le,null),ae>>=1,Xe>>=1}}else if(v.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const ae=t.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ae){ae.appendChild(j),f.add(v),ae.onpaint=Ye=>{const Et=Ye.changedElements;for(const tn of f)Et.includes(tn.image)&&(tn.needsUpdate=!0)},ae.requestPaint();return}let Xe;try{Xe=ae.getElementImageDefaultSize(j)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;ae.requestPaint();return}const Ue=Math.ceil(Xe.width),Me=Math.ceil(Xe.height);if(Ue===0||Me===0)return;(ye||R.__width!==Ue||R.__height!==Me)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Ue,Me,0,t.RGBA,t.UNSIGNED_BYTE,null),R.__width=Ue,R.__height=Me),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,j,{width:Ue,height:Me}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(se.length>0){if(ue&&ye){const ae=xe(se[0]);n.texStorage2D(t.TEXTURE_2D,Be,C,ae.width,ae.height)}for(let ae=0,Xe=se.length;ae<Xe;ae++)$=se[ae],ue?Se&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,fe,Le,$):n.texImage2D(t.TEXTURE_2D,ae,C,fe,Le,$);v.generateMipmaps=!1}else if(ue){if(ye){const ae=xe(j);n.texStorage2D(t.TEXTURE_2D,Be,C,ae.width,ae.height)}Se&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,fe,Le,j)}else n.texImage2D(t.TEXTURE_2D,0,C,fe,Le,j);A(v)&&v.mipmapsAutoUpdate===!0&&M(re),me.__version=he.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Qe(R,v,z){if(v.image.length!==6)return;const re=Re(R,v),Q=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+z);const he=i.get(Q);if(Q.version!==he.__version||re===!0){n.activeTexture(t.TEXTURE0+z);const me=Je.getPrimaries(Je.workingColorSpace),J=v.colorSpace===Cn?null:Je.getPrimaries(v.colorSpace),j=v.colorSpace===Cn||me===J?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const fe=v.isCompressedTexture||v.image[0].isCompressedTexture,Le=v.image[0]&&v.image[0].isDataTexture,C=[];for(let Me=0;Me<6;Me++)!fe&&!Le?C[Me]=y(v.image[Me],!0,r.maxCubemapSize):C[Me]=Le?v.image[Me].image:v.image[Me],C[Me]=le(v,C[Me]);const $=C[0],se=s.convert(v.format,v.colorSpace),ue=s.convert(v.type);let ye=S(v.internalFormat,se,ue,v.normalized,v.colorSpace);const Se=v.isVideoTexture!==!0,Be=he.__version===void 0||re===!0,ae=Q.dataReady;let Xe=b(v,$);we(t.TEXTURE_CUBE_MAP,v);let Ue;if(v.isDepthTexture){if(ye=_(v.format===Dn,v.type),Be)if(Se)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ye,$.width,$.height);else for(let Me=0;Me<6;Me++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,$.width,$.height,0,se,ue,null)}else if(fe){Se&&Be&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Xe,ye,$.width,$.height);for(let Me=0;Me<6;Me++){Ue=C[Me].mipmaps;for(let Ye=0;Ye<Ue.length;Ye++){const Et=Ue[Ye];v.format!==xn?se!==null?Se?ae&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,0,0,Et.width,Et.height,se,Et.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,ye,Et.width,Et.height,0,Et.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,0,0,Et.width,Et.height,se,ue,Et.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,ye,Et.width,Et.height,0,se,ue,Et.data)}}}else{if(Ue=v.mipmaps,Se&&Be){Ue.length>0&&Xe++;const Me=xe(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Xe,ye,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Le){Se?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,C[Me].width,C[Me].height,se,ue,C[Me].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,C[Me].width,C[Me].height,0,se,ue,C[Me].data);for(let Ye=0;Ye<Ue.length;Ye++){const tn=Ue[Ye].image[Me].image;Se?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,0,0,tn.width,tn.height,se,ue,tn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,ye,tn.width,tn.height,0,se,ue,tn.data)}}else{Se?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,se,ue,C[Me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,se,ue,C[Me]);for(let Ye=0;Ye<Ue.length;Ye++){const Et=Ue[Ye];Se?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,0,0,se,ue,Et.image[Me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,ye,se,ue,Et.image[Me])}}}A(v)&&v.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),he.__version=Q.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Oe(R,v,z,re,Q,he){const me=s.convert(z.format,z.colorSpace),J=s.convert(z.type),j=S(z.internalFormat,me,J,z.normalized,z.colorSpace),fe=i.get(v),Le=i.get(z);if(Le.__renderTarget=v,!fe.__hasExternalTextures){const C=Math.max(1,v.width>>he),$=Math.max(1,v.height>>he);Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY?n.texImage3D(Q,he,j,C,$,v.depth,0,me,J,null):n.texImage2D(Q,he,j,C,$,0,me,J,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),de(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,Q,Le.__webglTexture,0,je(v)):(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,Q,Le.__webglTexture,he),n.bindFramebuffer(t.FRAMEBUFFER,null)}function lt(R,v,z){if(t.bindRenderbuffer(t.RENDERBUFFER,R),v.depthBuffer){const re=v.depthTexture,Q=re&&re.isDepthTexture?re.type:null,he=_(v.stencilBuffer,Q),me=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;de(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,je(v),he,v.width,v.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,je(v),he,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,he,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,me,t.RENDERBUFFER,R)}else{const re=v.textures;for(let Q=0;Q<re.length;Q++){const he=re[Q],me=s.convert(he.format,he.colorSpace),J=s.convert(he.type),j=S(he.internalFormat,me,J,he.normalized,he.colorSpace);de(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,je(v),j,v.width,v.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,je(v),j,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,j,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function nt(R,v,z){const re=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(v.depthTexture);Q.__renderTarget=v;const he=re?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||he.width!==v.width||he.height!==v.height)&&(he.width=v.width,he.height=v.height,v.depthTexture.needsUpdate=!0),re?ne(v.depthTexture,0):K(v.depthTexture,0);const me=Q.__webglTexture,J=je(v),j=re?t.TEXTURE_CUBE_MAP_POSITIVE_X+z:t.TEXTURE_2D,fe=v.depthTexture.format===Dn?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===Bn)de(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,j,me,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,fe,j,me,0);else if(v.depthTexture.format===Dn)de(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,j,me,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,fe,j,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(R){const v=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){const re=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),re){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,re.removeEventListener("dispose",Q)};re.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=re}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let re=0;re<6;re++)nt(v.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?nt(v.__webglFramebuffer[0],R,0):nt(v.__webglFramebuffer,R,0);else if(z){v.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[re]),v.__webglDepthbuffer[re]===void 0)v.__webglDepthbuffer[re]=t.createRenderbuffer(),lt(v.__webglDepthbuffer[re],R,!1);else{const Q=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,he),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),lt(v.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,he),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,he)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function gt(R,v,z){const re=i.get(R);v!==void 0&&Oe(re.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),z!==void 0&&ct(R)}function Tt(R){const v=R.texture,z=i.get(R),re=i.get(v);R.addEventListener("dispose",D),w(R);const Q=R.textures,he=R.isWebGLCubeRenderTarget===!0,me=Q.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=v.version,a.memory.textures++),he){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let j=0;j<v.mipmaps.length;j++)z.__webglFramebuffer[J][j]=t.createFramebuffer()}else z.__webglFramebuffer[J]=t.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)z.__webglFramebuffer[J]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(me)for(let J=0,j=Q.length;J<j;J++){const fe=i.get(Q[J]);fe.__webglTexture===void 0&&(fe.__webglTexture=t.createTexture(),a.memory.textures++)}if(R.samples>0&&de(R)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){const j=Q[J];z.__webglColorRenderbuffer[J]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[J]);const fe=s.convert(j.format,j.colorSpace),Le=s.convert(j.type),C=S(j.internalFormat,fe,Le,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),$=je(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,$,C,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+J,t.RENDERBUFFER,z.__webglColorRenderbuffer[J])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=t.createRenderbuffer(),lt(z.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(he){n.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),we(t.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)Oe(z.__webglFramebuffer[J][j],R,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else Oe(z.__webglFramebuffer[J],R,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(v)?M(t.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}else if(me){for(let J=0,j=Q.length;J<j;J++){const fe=Q[J],Le=i.get(fe);let C=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(C=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(C,Le.__webglTexture),we(C,fe),Oe(z.__webglFramebuffer,R,fe,t.COLOR_ATTACHMENT0+J,C,0),A(fe)&&M(C)}n.unbindTexture()}else{let J=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(J,re.__webglTexture),we(J,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)Oe(z.__webglFramebuffer[j],R,v,t.COLOR_ATTACHMENT0,J,j);else Oe(z.__webglFramebuffer,R,v,t.COLOR_ATTACHMENT0,J,0);A(v)?M(J):v.mipmaps.length>0&&t.texParameteri(J,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&ct(R)}function k(R){const v=R.textures;for(let z=0,re=v.length;z<re;z++){const Q=v[z];if(A(Q)&&Q.mipmapsAutoUpdate===!0){const he=T(R),me=i.get(Q).__webglTexture;n.bindTexture(he,me),M(he),n.unbindTexture()}}}const ut=[];function et(R){if(R.samples>0){if(de(R)===!1){const v=R.textures,z=R.width,re=R.height;let Q=t.COLOR_BUFFER_BIT;const he=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=i.get(R),J=v.length>1;if(J)for(let fe=0;fe<v.length;fe++)n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<v.length;fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=t.STENCIL_BUFFER_BIT)),J){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);const Le=i.get(v[fe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Le,0)}t.blitFramebuffer(0,0,z,re,0,0,z,re,Q,t.NEAREST),l===!0&&(ut.length=0,ut.push(t.COLOR_ATTACHMENT0+fe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ut.push(he),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ut))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<v.length;fe++){n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);const Le=i.get(v[fe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,Le,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const v=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function je(R){return Math.min(r.maxSamples,R.samples)}function de(R){const v=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function pe(R){const v=a.render.frame;u.get(R)!==v&&(u.set(R,v),R.update())}function le(R,v){const z=R.colorSpace,re=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Xs&&z!==Cn&&(Je.getTransfer(z)===ot?(re!==xn||Q!==jt)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",z)),v}function xe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=be,this.resetTextureUnits=q,this.getTextureUnits=ie,this.setTextureUnits=te,this.setTexture2D=K,this.setTexture2DArray=ee,this.setTexture3D=oe,this.setTextureCube=ne,this.rebindTextures=gt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=de,this.dispose=U}function fb(t,e){function n(i,r=Cn){let s;const a=Je.getTransfer(r);if(i===jt)return t.UNSIGNED_BYTE;if(i===_l)return t.UNSIGNED_SHORT_4_4_4_4;if(i===xl)return t.UNSIGNED_SHORT_5_5_5_1;if(i===rh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===sh)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===nh)return t.BYTE;if(i===ih)return t.SHORT;if(i===Dr)return t.UNSIGNED_SHORT;if(i===gl)return t.INT;if(i===vn)return t.UNSIGNED_INT;if(i===cn)return t.FLOAT;if(i===En)return t.HALF_FLOAT;if(i===ah)return t.ALPHA;if(i===oh)return t.RGB;if(i===xn)return t.RGBA;if(i===Bn)return t.DEPTH_COMPONENT;if(i===Dn)return t.DEPTH_STENCIL;if(i===lh)return t.RED;if(i===yl)return t.RED_INTEGER;if(i===Mi)return t.RG;if(i===Sl)return t.RG_INTEGER;if(i===Ml)return t.RGBA_INTEGER;if(i===Ps||i===Ls||i===Is||i===Ds)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ps)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ps)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ls)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Is)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ds)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_o||i===xo||i===yo||i===So)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_o)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===So)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mo||i===vo||i===Eo||i===bo||i===To||i===Vs||i===Ao)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Mo||i===vo)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Eo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===bo)return s.COMPRESSED_R11_EAC;if(i===To)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Vs)return s.COMPRESSED_RG11_EAC;if(i===Ao)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wo||i===Ro||i===Po||i===Lo||i===Io||i===Do||i===Co||i===No||i===Uo||i===Oo||i===Fo||i===Bo||i===ko||i===zo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ro)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Po)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Io)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Do)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Co)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===No)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ko)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Go||i===Ho||i===Vo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Go)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ho)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wo||i===Xo||i===Ws||i===Yo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Wo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Xo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ws)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mb=`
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

}`;class gb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new vh(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ti({vertexShader:pb,fragmentShader:mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Sn(new ir(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _b extends ri{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,g=null;const x=typeof XRWebGLBinding<"u",p=new gb,m={},y=n.getContextAttributes();let A=null,M=null;const T=[],S=[],_=new He;let b=null,w=null;const P=new ln;P.viewport=new yt;const I=new ln;I.viewport=new yt;const D=[P,I],L=new by;let N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let K=T[B];return K===void 0&&(K=new Ua,T[B]=K),K.getTargetRaySpace()},this.getControllerGrip=function(B){let K=T[B];return K===void 0&&(K=new Ua,T[B]=K),K.getGripSpace()},this.getHand=function(B){let K=T[B];return K===void 0&&(K=new Ua,T[B]=K),K.getHandSpace()};function G(B){const K=S.indexOf(B.inputSource);if(K===-1)return;const ee=T[K];ee!==void 0&&(ee.update(B.inputSource,B.frame,c||a),ee.dispatchEvent({type:B.type,data:B.inputSource}))}function F(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",Y);for(let B=0;B<T.length;B++){const K=S[B];K!==null&&(S[B]=null,T[B].disconnect(K))}N=null,U=null,p.reset();for(const B in m)delete m[B];if(e.setRenderTarget(A),h=null,d=null,f=null,r=null,M=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),w!==null){const B=w.camera;B.fov=w.fov,B.zoom=w.zoom,B.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",F),r.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,oe=null,ne=null;y.depth&&(ne=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ee=y.stencil?Dn:Bn,oe=y.stencil?tr:vn);const ce={colorFormat:n.RGBA8,depthFormat:ne,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new yn(d.textureWidth,d.textureHeight,{format:xn,type:jt,depthTexture:new nr(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,n,ee),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new yn(h.framebufferWidth,h.framebufferHeight,{format:xn,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),be.setContext(r),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(B){for(let K=0;K<B.removed.length;K++){const ee=B.removed[K],oe=S.indexOf(ee);oe>=0&&(S[oe]=null,T[oe].disconnect(ee))}for(let K=0;K<B.added.length;K++){const ee=B.added[K];let oe=S.indexOf(ee);if(oe===-1){for(let ce=0;ce<T.length;ce++)if(ce>=S.length){S.push(ee),oe=ce;break}else if(S[ce]===null){S[ce]=ee,oe=ce;break}if(oe===-1)break}const ne=T[oe];ne&&ne.connect(ee)}}function V(B,K){K===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(K.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let K=B.near,ee=B.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(ee=p.depthFar)),L.near=I.near=P.near=K,L.far=I.far=P.far=ee,(N!==L.near||U!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,U=L.far),L.layers.mask=B.layers.mask|6,P.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;const oe=B.parent,ne=L.cameras;V(L,oe);for(let ce=0;ce<ne.length;ce++)V(ne[ce],oe);L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),w===null&&B.isPerspectiveCamera&&(w={camera:B,fov:B.fov,zoom:B.zoom}),q(B,L,oe)};function q(B,K,ee){ee===null?B.matrix.copy(K.matrixWorld):(B.matrix.copy(ee.matrixWorld),B.matrix.invert(),B.matrix.multiply(K.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(K.projectionMatrix),B.projectionMatrixInverse.copy(K.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=qo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(B){return m[B]};let ie=null;function te(B,K){if(u=K.getViewerPose(c||a),g=K,u!==null){const ee=u.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let oe=!1;ee.length!==L.cameras.length&&(L.cameras.length=0,oe=!0);for(let Pe=0;Pe<ee.length;Pe++){const we=ee[Pe];let Re=null;if(h!==null)Re=h.getViewport(we);else{const ze=f.getViewSubImage(d,we);Re=ze.viewport,Pe===0&&(e.setRenderTargetTextures(M,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(M))}let Te=D[Pe];Te===void 0&&(Te=new ln,Te.layers.enable(Pe),Te.viewport=new yt,D[Pe]=Te),Te.matrix.fromArray(we.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(we.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Re.x,Re.y,Re.width,Re.height),Pe===0&&(L.matrix.copy(Te.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),oe===!0&&L.cameras.push(Te)}const ne=r.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const Pe=f.getDepthInformation(ee[0]);Pe&&Pe.isValid&&Pe.texture&&p.init(Pe,r.renderState)}if(ne&&ne.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let Pe=0;Pe<ee.length;Pe++){const we=ee[Pe].camera;if(we){let Re=m[we];Re||(Re=new vh,m[we]=Re);const Te=f.getCameraImage(we);Re.sourceTexture=Te}}}}for(let ee=0;ee<T.length;ee++){const oe=S[ee],ne=T[ee];oe!==null&&ne!==void 0&&ne.update(oe,K,c||a)}ie&&ie(B,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const be=new Th;be.setAnimationLoop(te),this.setAnimationLoop=function(B){ie=B},this.dispose=function(){}}}const xb=new vt,Oh=new We;Oh.set(-1,0,0,0,1,0,0,0,1);function yb(t,e){function n(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Eh(t)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,y,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),f(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,M)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,n(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),A=y.envMap,M=y.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(xb.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Oh),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,n(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=A*.5,m.map&&(p.map.value=m.map,n(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,n(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Sb(t,e,n,i){let r={},s={};function a(y,A){const M=A.program;i.uniformBlockBinding(y,M,r[y.id])}function o(y,A){let M=r[y.id];M===void 0&&(g(y),M=l(y),r[y.id]=M,y.addEventListener("dispose",p));const T=A.program;i.updateUBOMapping(y,T);const S=e.render.frame;s[y.id]!==S&&(c(y),s[y.id]=S)}function l(y){const A=t.createBuffer(),M=y.__size,T=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,A),t.bufferData(t.UNIFORM_BUFFER,M,T),t.bindBuffer(t.UNIFORM_BUFFER,null),A}function c(y){const A=r[y.id],M=y.uniforms,T=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,A);for(let S=0,_=M.length;S<_;S++){const b=M[S];if(Array.isArray(b))for(let w=0,P=b.length;w<P;w++)u(b[w],S,w,T);else u(b,S,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(y,A,M,T){if(d(y,A,M,T)===!0){const S=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let w=0;w<_.length;w++){const P=_[w],I=x(P,!0);f(P,y.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,S,y.__data)}}function f(y,A,M){typeof y=="number"||typeof y=="boolean"?A[M]=y:y.isMatrix3?(A[M]=y.elements[0],A[M+1]=y.elements[1],A[M+2]=y.elements[2],A[M+3]=0,A[M+4]=y.elements[3],A[M+5]=y.elements[4],A[M+6]=y.elements[5],A[M+7]=0,A[M+8]=y.elements[6],A[M+9]=y.elements[7],A[M+10]=y.elements[8],A[M+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-M),M):y.toArray(A,M)}function d(y,A,M,T){const S=y.value,_=A+"_"+M;if(Array.isArray(S)){T[_]===void 0&&(T[_]=[]);const b=T[_];let w=!1;for(let P=0;P<S.length;P++)h(S[P],b,P)===!0&&(w=!0);return w}return h(S,T,_)}function h(y,A,M){if(A[M]===void 0)return typeof y=="number"||typeof y=="boolean"?A[M]=y:ArrayBuffer.isView(y)?A[M]=y.slice():A[M]=y.clone(),!0;{const T=A[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return A[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){const A=y.uniforms;let M=0;const T=16;for(let _=0,b=A.length;_<b;_++){const w=Array.isArray(A[_])?A[_]:[A[_]];for(let P=0,I=w.length;P<I;P++){const D=w[P],L=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(A[_])||Array.isArray(D.value);let U=M;for(let F=0,Y=L.length;F<Y;F++){const V=L[F],q=x(V,N),ie=M%T,te=ie%q.boundary,be=ie+te;M+=te,be!==0&&T-be<q.storage&&(M+=T-be),F===0&&(U=M),M+=q.storage}const G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((M-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}const S=M%T;return S>0&&(M+=T-S),y.__size=M,y.__cache={},this}function x(y,A){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){const A=y.target;A.removeEventListener("dispose",p),t.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function m(){for(const y in r)t.deleteBuffer(r[y]);r={},s={}}return{bind:a,update:o,dispose:m}}const Mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mn=null;function vb(){return mn===null&&(mn=new py(Mb,16,16,Mi,En),mn.name="DFG_LUT",mn.minFilter=Wt,mn.magFilter=Wt,mn.wrapS=Nn,mn.wrapT=Nn,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}class Eb{constructor(e={}){const{canvas:n=kx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=jt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=h,p=new Set([Ml,Sl,yl]),m=new Set([jt,vn,Dr,tr,_l,xl]),y=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,S=null;const _=[],b=[];let w=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let I=!1,D=null,L=null,N=null,U=null;this._outputColorSpace=Qt;let G=0,F=0,Y=null,V=-1,q=null;const ie=new yt,te=new yt;let be=null;const B=new at(0);let K=0,ee=n.width,oe=n.height,ne=1,ce=null,Ie=null;const Pe=new yt(0,0,ee,oe),we=new yt(0,0,ee,oe);let Re=!1;const Te=new Ks,ze=new Tl;let Ve=!1,Qe=!1;const Oe=new vt,lt=new X,nt=new yt,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Tt(){return Y===null?ne:1}let k=i;function ut(E,O){return n.getContext(E,O)}let et,je,de,pe,le,xe,R,v,z,re,Q,he,me,J,j,fe,Le,C,$,se,ue,ye,Se;try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${pl}`),n.addEventListener("webglcontextlost",Xe,!1),n.addEventListener("webglcontextrestored",Ue,!1),n.addEventListener("webglcontextcreationerror",Me,!1),k===null){const O="webgl2";if(k=ut(O,E),k===null)throw ut(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(E){throw n.removeEventListener("webglcontextlost",Xe,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",Me,!1),rt("WebGLRenderer: "+E.message),E}function Be(){et=new Av(k),et.init(),ue=new fb(k,et),je=new mv(k,et,e,ue),de=new db(k,et),je.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),L=k.createFramebuffer(),N=k.createFramebuffer(),U=k.createFramebuffer(),pe=new Pv(k),le=new JE,xe=new hb(k,et,de,le,je,ue,pe),R=new Tv(P),v=new wy(k),ye=new fv(k,v),z=new wv(k,v,pe,ye),re=new Iv(k,z,v,ye,pe),C=new Lv(k,je,xe),j=new gv(le),Q=new $E(P,R,et,je,ye,j),he=new yb(P,le),me=new jE,J=new sb(et),Le=new hv(P,R,de,re,g,l),fe=new ub(P,re,je),Se=new Sb(k,pe,je,de),$=new pv(k,et,pe),se=new Rv(k,et,pe),pe.programs=Q.programs,P.capabilities=je,P.extensions=et,P.properties=le,P.renderLists=me,P.shadowMap=fe,P.state=de,P.info=pe}x!==jt&&(w=new Cv(x,n.width,n.height,o,r,s));const ae=new _b(P,k);this.xr=ae,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(E){E===void 0||E===ne||(ne=E,this.setSize(ee,oe,!1))},this.getSize=function(E){return E.set(ee,oe)},this.setSize=function(E,O,Z=!0){if(ae.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=E,oe=O,n.width=Math.floor(E*ne),n.height=Math.floor(O*ne),Z===!0&&(n.style.width=E+"px",n.style.height=O+"px"),w!==null&&w.setSize(n.width,n.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(ee*ne,oe*ne).floor()},this.setDrawingBufferSize=function(E,O,Z){ee=E,oe=O,ne=Z,n.width=Math.floor(E*Z),n.height=Math.floor(O*Z),w!==null&&w.setSize(n.width,n.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(x===jt){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ie)},this.getViewport=function(E){return E.copy(Pe)},this.setViewport=function(E,O,Z,H){E.isVector4?Pe.set(E.x,E.y,E.z,E.w):Pe.set(E,O,Z,H),de.viewport(ie.copy(Pe).multiplyScalar(Tt()).round())},this.getScissor=function(E){return E.copy(we)},this.setScissor=function(E,O,Z,H){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,O,Z,H),de.scissor(te.copy(we).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(E){de.setScissorTest(Re=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){Ie=E},this.getClearColor=function(E){return E.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Z=!0){let H=0;if(E){let W=!1;if(Y!==null){const ge=Y.texture.format;W=p.has(ge)}if(W){const ge=Y.texture.type,De=m.has(ge),_e=Le.getClearColor(),Ee=Le.getClearAlpha(),Fe=_e.r,ke=_e.g,$e=_e.b;De?(y[0]=Fe,y[1]=ke,y[2]=$e,y[3]=Ee,k.clearBufferuiv(k.COLOR,0,y)):(A[0]=Fe,A[1]=ke,A[2]=$e,A[3]=Ee,k.clearBufferiv(k.COLOR,0,A))}else H|=k.COLOR_BUFFER_BIT}O&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){n.removeEventListener("webglcontextlost",Xe,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",Me,!1),w!==null&&w.dispose(),Le.dispose(),me.dispose(),J.dispose(),xe.dispose(),le.dispose(),R.dispose(),re.dispose(),z.dispose(),ye.dispose(),Se.dispose(),Q.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Il),ae.removeEventListener("sessionend",Dl),ai.stop()};function Xe(E){E.preventDefault(),zc("WebGLRenderer: Context Lost."),I=!0}function Ue(){zc("WebGLRenderer: Context Restored."),I=!1;const E=pe.autoReset,O=fe.enabled,Z=fe.autoUpdate,H=fe.needsUpdate,W=fe.type;Be(),pe.autoReset=E,fe.enabled=O,fe.autoUpdate=Z,fe.needsUpdate=H,fe.type=W}function Me(E){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ye(E){const O=E.target;O.removeEventListener("dispose",Ye),Et(O)}function Et(E){tn(E),le.remove(E)}function tn(E){const O=le.get(E).programs;O!==void 0&&(O.forEach(function(Z){Q.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Z,H,W,ge){O===null&&(O=ct);const De=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=qh(E,O,Z,H,W);de.setMaterial(H,De);let Ee=Z.index,Fe=1;if(H.wireframe===!0){if(Ee=z.getWireframeAttribute(Z),Ee===void 0)return;Fe=2}const ke=Z.drawRange,$e=Z.attributes.position;let Ne=ke.start*Fe,Ze=(ke.start+ke.count)*Fe;ge!==null&&(Ne=Math.max(Ne,ge.start*Fe),Ze=Math.min(Ze,(ge.start+ge.count)*Fe)),Ee!==null?(Ne=Math.max(Ne,0),Ze=Math.min(Ze,Ee.count)):$e!=null&&(Ne=Math.max(Ne,0),Ze=Math.min(Ze,$e.count));const _t=Ze-Ne;if(_t<0||_t===1/0)return;ye.setup(W,H,_e,Z,Ee);let ht,dt=$;if(Ee!==null&&(ht=v.get(Ee),dt=se,dt.setIndex(ht)),W.isMesh)H.wireframe===!0?(de.setLineWidth(H.wireframeLinewidth*Tt()),dt.setMode(k.LINES)):dt.setMode(k.TRIANGLES);else if(W.isLine){let Nt=H.linewidth;Nt===void 0&&(Nt=1),de.setLineWidth(Nt*Tt()),W.isLineSegments?dt.setMode(k.LINES):W.isLineLoop?dt.setMode(k.LINE_LOOP):dt.setMode(k.LINE_STRIP)}else W.isPoints?dt.setMode(k.POINTS):W.isSprite&&dt.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(et.get("WEBGL_multi_draw"))dt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Nt=W._multiDrawStarts,Ce=W._multiDrawCounts,kt=W._multiDrawCount,it=Ee?v.get(Ee).bytesPerElement:1,oi=le.get(H).currentProgram.getUniforms();for(let Ut=0;Ut<kt;Ut++)oi.setValue(k,"_gl_DrawID",Ut),dt.render(Nt[Ut]/it,Ce[Ut])}else if(W.isInstancedMesh)dt.renderInstances(Ne,_t,W.count);else if(Z.isInstancedBufferGeometry){const Nt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ce=Math.min(Z.instanceCount,Nt);dt.renderInstances(Ne,_t,Ce)}else dt.render(Ne,_t)};function Ll(E,O,Z,H){D!==null&&E.isNodeMaterial&&D.setObject(H,E),Ve===!0&&j.setState(E,Z,!1),E.transparent===!0&&E.side===_n&&E.forceSinglePass===!1?(E.side=Xt,E.needsUpdate=!0,lr(E,O,H),E.side=xi,E.needsUpdate=!0,lr(E,O,H),E.side=_n):lr(E,O,H)}this.compile=function(E,O,Z=null){Z===null&&(Z=E),D!==null&&D.renderStart(E,O,Z),S=J.get(Z),S.init(O),b.push(S),Z.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Qe=this.localClippingEnabled,Ve=j.init(this.clippingPlanes,Qe),Ve===!0&&j.setGlobalState(this.clippingPlanes,O),D!==null&&fe.render(S.state.shadowsArray,Z,O);const H=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ge=W.material;if(ge)if(Array.isArray(ge))for(let De=0;De<ge.length;De++){const _e=ge[De];Ll(_e,Z,O,W),H.add(_e)}else Ll(ge,Z,O,W),H.add(ge)}),S=b.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(E,O,Z=null){const H=this.compile(E,O,Z);return new Promise(W=>{function ge(){if(H.forEach(function(De){const Ee=le.get(De).currentProgram;(Ee===void 0||Ee.isReady())&&H.delete(De)}),H.size===0){W(E);return}setTimeout(ge,10)}et.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let la=null;function Xh(E){la&&la(E)}function Il(){ai.stop()}function Dl(){ai.start()}const ai=new Th;ai.setAnimationLoop(Xh),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(E){la=E,ae.setAnimationLoop(E),E===null?ai.stop():ai.start()},ae.addEventListener("sessionstart",Il),ae.addEventListener("sessionend",Dl),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(E,O);const Z=ae.enabled===!0&&ae.isPresenting===!0,H=w!==null&&(Y===null||Z)&&w.begin(P,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,O,Y),S=J.get(E,b.length),S.init(O),S.state.textureUnits=xe.getTextureUnits(),b.push(S),Oe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ze.setFromArrayCamera(O):Te.setFromProjectionMatrix(Oe,un,O.reversedDepth),Qe=this.localClippingEnabled,Ve=j.init(this.clippingPlanes,Qe),T=me.get(E,_.length),T.init(),_.push(T),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const De=P.xr.getDepthSensingMesh();De!==null&&ca(De,O,-1/0,P.sortObjects)}ca(E,O,0,P.sortObjects),T.finish(),D!==null&&D.updateLights(S.state.lightsArray),P.sortObjects===!0&&T.sort(ce,Ie),gt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,gt&&Le.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&j.beginShadows();const W=S.state.shadowsArray;if(fe.render(W,E,O),Ve===!0&&j.endShadows(),(H&&w.hasRenderPass())===!1){const De=T.opaque,_e=T.transmissive;if(S.setupLights(),O.isArrayCamera){const Ee=O.cameras;if(_e.length>0)for(let Fe=0,ke=Ee.length;Fe<ke;Fe++){const $e=Ee[Fe];Nl(De,_e,E,$e)}gt&&Le.render(E);for(let Fe=0,ke=Ee.length;Fe<ke;Fe++){const $e=Ee[Fe];Cl(T,E,$e,$e.viewport)}}else _e.length>0&&Nl(De,_e,E,O),gt&&Le.render(E),Cl(T,E,O)}Y!==null&&F===0&&(xe.updateMultisampleRenderTarget(Y),xe.updateRenderTargetMipmap(Y)),H&&w.end(P),E.isScene===!0&&E.onAfterRender(P,E,O),ye.resetDefaultState(),V=-1,q=null,b.pop(),b.length>0?(S=b[b.length-1],xe.setTextureUnits(S.state.textureUnits),Ve===!0&&j.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,D!==null&&D.renderEnd()};function ca(E,O,Z,H){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){const De=O.isArrayCamera?ze:Te;if(!E.frustumCulled||E.intersectsFrustum(De)){H&&nt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Oe);const _e=re.update(E),Ee=E.material;Ee.visible&&T.push(E,_e,Ee,Z,nt.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){const De=O.isArrayCamera?ze:Te;if(!E.frustumCulled||E.intersectsFrustum(De)){const _e=re.update(E),Ee=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),nt.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),nt.copy(_e.boundingSphere.center)),nt.applyMatrix4(E.matrixWorld).applyMatrix4(Oe)),Array.isArray(Ee)){const Fe=_e.groups;for(let ke=0,$e=Fe.length;ke<$e;ke++){const Ne=Fe[ke],Ze=Ee[Ne.materialIndex];Ze&&Ze.visible&&T.push(E,_e,Ze,Z,nt.z,Ne,O)}}else Ee.visible&&T.push(E,_e,Ee,Z,nt.z,null,O)}}}const ge=E.children;for(let De=0,_e=ge.length;De<_e;De++)ca(ge[De],O,Z,H)}function Cl(E,O,Z,H){const{opaque:W,transmissive:ge,transparent:De}=E;S.setupLightsView(Z),Ve===!0&&j.setGlobalState(P.clippingPlanes,Z),H&&de.viewport(ie.copy(H)),W.length>0&&zr(W,O,Z),ge.length>0&&zr(ge,O,Z),De.length>0&&zr(De,O,Z),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Nl(E,O,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){const Ne=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new yn(1,1,{generateMipmaps:!0,type:Ne?En:jt,minFilter:Si,samples:Math.max(4,je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const ge=S.state.transmissionRenderTarget[H.id],De=H.viewport||ie;ge.setSize(De.z*P.transmissionResolutionScale,De.w*P.transmissionResolutionScale);const _e=P.getRenderTarget(),Ee=P.getActiveCubeFace(),Fe=P.getActiveMipmapLevel();P.setRenderTarget(ge),P.getClearColor(B),K=P.getClearAlpha(),K<1&&P.setClearColor(16777215,.5),P.clear(),gt&&Le.render(Z);const ke=P.toneMapping;P.toneMapping=On;const $e=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),Ve===!0&&j.setGlobalState(P.clippingPlanes,H),zr(E,Z,H),xe.updateMultisampleRenderTarget(ge),xe.updateRenderTargetMipmap(ge),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ze=0,_t=O.length;Ze<_t;Ze++){const ht=O[Ze],{object:dt,geometry:Nt,material:Ce,group:kt}=ht;if(Ce.side===_n&&dt.layers.test(H.layers)){const it=Ce.side;Ce.side=Xt,Ce.needsUpdate=!0,Ul(dt,Z,H,Nt,Ce,kt),Ce.side=it,Ce.needsUpdate=!0,Ne=!0}}Ne===!0&&(xe.updateMultisampleRenderTarget(ge),xe.updateRenderTargetMipmap(ge))}P.setRenderTarget(_e,Ee,Fe),P.setClearColor(B,K),$e!==void 0&&(H.viewport=$e),P.toneMapping=ke}function zr(E,O,Z){const H=O.isScene===!0?O.overrideMaterial:null;for(let W=0,ge=E.length;W<ge;W++){const De=E[W],{object:_e,geometry:Ee,group:Fe}=De;let ke=De.material;ke.allowOverride===!0&&H!==null&&(ke=H),_e.layers.test(Z.layers)&&Ul(_e,O,Z,Ee,ke,Fe)}}function Ul(E,O,Z,H,W,ge){D!==null&&W.isNodeMaterial&&D.setObject(E,W),E.onBeforeRender(P,O,Z,H,W,ge),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(P,O,Z,H,E,ge),W.transparent===!0&&W.side===_n&&W.forceSinglePass===!1?(W.side=Xt,W.needsUpdate=!0,P.renderBufferDirect(Z,O,H,W,E,ge),W.side=xi,W.needsUpdate=!0,P.renderBufferDirect(Z,O,H,W,E,ge),W.side=_n):P.renderBufferDirect(Z,O,H,W,E,ge),E.onAfterRender(P,O,Z,H,W,ge)}function Ol(E){let O=0;for(const Z of E)Z.texture!==null&&O++;return O}function lr(E,O,Z){O.isScene!==!0&&(O=ct);const H=le.get(E),W=S.state.lights,ge=S.state.shadowsArray,De=W.state.version,_e=Q.getParameters(E,W.state,ge,O,Z,S.state.lightProbeGridArray),Ee=Q.getProgramCacheKey(_e);let Fe=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;const ke=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=R.get(E.envMap||H.environment,ke),H.envMapRotation=H.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",Ye),Fe=new Map,H.programs=Fe,H.programVariants=new Map);let $e=Fe.get(Ee);if($e!==void 0){if(H.currentProgram===$e&&H.lightsStateVersion===De)return Bl(E,_e),$e}else _e.uniforms=Q.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,Z,_e),E.onBeforeCompile(_e,P),$e=Q.acquireProgram(_e,Ee),Fe.set(Ee,$e),H.uniforms=_e.uniforms;const Ne=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=j.uniform),Bl(E,_e),H.needsLights=Kh(E),H.lightsStateVersion=De,H.needsLights&&(Ne.ambientLightColor.value=W.state.ambient,Ne.sunLights.value=W.state.sun,Ne.sunLightShadows.value=W.state.sunShadow,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.sunShadowMatrix.value=W.state.sunShadowMatrix,Ne.sunShadowCascade.value=W.state.sunShadowCascade,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Ol(S.state.lightProbeGridArray),H.currentProgram=$e,H.uniformsList=null,$e}function Yh(E,O,Z,H,W){const ge=le.get(E),De=ge.currentProgram.id+","+H+","+W;let _e=ge.programVariants.get(De);return _e===void 0?(_e=lr(E,O,Z),ge.programVariants.set(De,_e)):(ge.currentProgram=_e,ge.uniformsList=null,ge.outputColorSpace=H,ge.toneMapping=W),_e}function Fl(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Ns.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Bl(E,O){const Z=le.get(E);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function qh(E,O,Z,H,W){O.isScene!==!0&&(O=ct),xe.resetTextureUnits();const ge=O.fog,De=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,_e=Y===null?P.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Je.workingColorSpace,Ee=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Fe=R.get(H.envMap||De,Ee),ke=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$e=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ne=!!Z.morphAttributes.position,Ze=!!Z.morphAttributes.normal,_t=!!Z.morphAttributes.color;let ht=On;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ht=P.toneMapping);const dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Nt=dt!==void 0?dt.length:0,Ce=le.get(H),kt=S.state.lights;if(Ve===!0&&(Qe===!0||E!==q)){const mt=E===q&&H.id===V;j.setState(H,E,mt)}let it=!1,oi=!1;H.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==kt.state.version||W.isBatchedMesh&&Ce.batching===!1||!W.isBatchedMesh&&Ce.batching===!0||W.isBatchedMesh&&Ce.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ce.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ce.instancing===!1||!W.isInstancedMesh&&Ce.instancing===!0||W.isSkinnedMesh&&Ce.skinning===!1||!W.isSkinnedMesh&&Ce.skinning===!0||W.isInstancedMesh&&Ce.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ce.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ce.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ce.instancingMorph===!1&&W.morphTexture!==null||Ce.envMap!==Fe||H.fog===!0&&Ce.fog!==ge||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==j.numPlanes||Ce.numIntersection!==j.numIntersection)||Ce.vertexAlphas!==ke||Ce.vertexTangents!==$e||Ce.morphTargets!==Ne||Ce.morphNormals!==Ze||Ce.morphColors!==_t||Ce.morphTargetsCount!==Nt||Ce.numLightProbeGrids!==Ol(S.state.lightProbeGridArray)?it=!0:(Ce.outputColorSpace!==_e||Ce.toneMapping!==ht)&&(oi=!0):(it=!0,Ce.__version=H.version);let Ut=Ce.currentProgram;(it===!0||oi===!0)&&(Ut=oi===!0?Yh(H,O,W,_e,ht):lr(H,O,W),D&&H.isNodeMaterial&&D.onUpdateProgram(H,Ut,Ce));let Gr=!1,kn=!1,li=!1;const tt=Ut.getUniforms(),Lt=Ce.uniforms;if(de.useProgram(Ut.program)&&(Gr=!0,kn=!0,li=!0),H.id!==V&&(V=H.id,kn=!0),Gr||q!==E){de.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),tt.setValue(k,"projectionMatrix",E.projectionMatrix),tt.setValue(k,"viewMatrix",E.matrixWorldInverse);const At=tt.map.cameraPosition;At!==void 0&&At.setValue(k,lt.setFromMatrixPosition(E.matrixWorld)),je.logarithmicDepthBuffer&&tt.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&tt.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,kn=!0,li=!0)}if(Ce.needsLights&&(kt.state.sunShadowMap.length>0&&tt.setValue(k,"sunShadowMap",kt.state.sunShadowMap,xe),kt.state.directionalShadowMap.length>0&&tt.setValue(k,"directionalShadowMap",kt.state.directionalShadowMap,xe),kt.state.spotShadowMap.length>0&&tt.setValue(k,"spotShadowMap",kt.state.spotShadowMap,xe),kt.state.pointShadowMap.length>0&&tt.setValue(k,"pointShadowMap",kt.state.pointShadowMap,xe)),W.isSkinnedMesh){tt.setOptional(k,W,"bindMatrix"),tt.setOptional(k,W,"bindMatrixInverse");const mt=W.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),tt.setValue(k,"boneTexture",mt.boneTexture,xe))}W.isBatchedMesh&&(tt.setOptional(k,W,"batchingTexture"),tt.setValue(k,"batchingTexture",W._matricesTexture,xe),tt.setOptional(k,W,"batchingIdTexture"),tt.setValue(k,"batchingIdTexture",W._indirectTexture,xe),tt.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&tt.setValue(k,"batchingColorTexture",W._colorsTexture,xe));const nn=Z.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&C.update(W,Z,Ut),(kn||Ce.receiveShadow!==W.receiveShadow)&&(Ce.receiveShadow=W.receiveShadow,tt.setValue(k,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(Lt.envMapIntensity.value=O.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=vb()),kn){if(tt.setValue(k,"toneMappingExposure",P.toneMappingExposure),Ce.needsLights&&Zh(Lt,li),ge&&H.fog===!0&&he.refreshFogUniforms(Lt,ge),he.refreshMaterialUniforms(Lt,H,ne,oe,S.state.transmissionRenderTarget[E.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const mt=M;let At=0;for(const dn of S.state.lightProbeGridArray)dn.texture!==null&&(mt.textures[At]=dn.texture,mt.min[At]=dn.boundingBox.min,mt.max[At]=dn.boundingBox.max,mt.resolution[At]=dn.resolution,mt.intensity[At]=dn.intensity,At++);for(const dn in mt)mt[dn].length=At;Lt.probesSH.value=mt.textures,Lt.probesMin.value=mt.min,Lt.probesMax.value=mt.max,Lt.probesResolution.value=mt.resolution,Lt.probesIntensity.value=mt.intensity}Ns.upload(k,Fl(Ce),Lt,xe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ns.upload(k,Fl(Ce),Lt,xe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&tt.setValue(k,"center",W.center),tt.setValue(k,"modelViewMatrix",W.modelViewMatrix),tt.setValue(k,"normalMatrix",W.normalMatrix),tt.setValue(k,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const mt=H.uniformsGroups;for(let At=0,dn=mt.length;At<dn;At++){const zl=mt[At];Se.update(zl,Ut),Se.bind(zl,Ut)}}return Ut}function Zh(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Kh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,O,Z){const H=le.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),le.get(E.texture).__webglTexture=O,le.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const Z=le.get(E);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Z=0){Y=E,G=O,F=Z;let H=null,W=!1,ge=!1;if(E){const _e=le.get(E);if(_e.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(k.FRAMEBUFFER,_e.__webglFramebuffer),ie.copy(E.viewport),te.copy(E.scissor),be=E.scissorTest,de.viewport(ie),de.scissor(te),de.setScissorTest(be),V=-1;return}else if(_e.__webglFramebuffer===void 0)xe.setupRenderTarget(E);else if(_e.__hasExternalTextures)xe.rebindTextures(E,le.get(E.texture).__webglTexture,le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ke=E.depthTexture;if(_e.__boundDepthTexture!==ke){if(ke!==null&&le.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(E)}}const Ee=E.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ge=!0);const Fe=le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Fe[O])?H=Fe[O][Z]:H=Fe[O],W=!0):E.samples>0&&xe.useMultisampledRTT(E)===!1?H=le.get(E).__webglMultisampledFramebuffer:Array.isArray(Fe)?H=Fe[Z]:H=Fe,ie.copy(E.viewport),te.copy(E.scissor),be=E.scissorTest}else ie.copy(Pe).multiplyScalar(ne).round(),te.copy(we).multiplyScalar(ne).round(),be=Re;if(Z!==0&&(H=L),de.bindFramebuffer(k.FRAMEBUFFER,H)&&de.drawBuffers(E,H),de.viewport(ie),de.scissor(te),de.setScissorTest(be),W){const _e=le.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,Z)}else if(ge){const _e=O;for(let Ee=0;Ee<E.textures.length;Ee++){const Fe=le.get(E.textures[Ee]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ee,Fe.__webglTexture,Z,_e)}}else if(E!==null&&Z!==0){const _e=le.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,Z)}V=-1};function kl(E){const O=le.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=je.textureFormatReadable(E.format),O.__typeReadable=je.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Z,H,W,ge,De,_e=0){if(!(E&&E.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(Ee=Ee[De]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){const Fe=de.getBoundFramebuffer(k.READ_FRAMEBUFFER);de.bindFramebuffer(k.READ_FRAMEBUFFER,Ee);try{const ke=E.textures[_e],$e=ke.format,Ne=ke.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_e);const Ze=kl(ke);if(Ze.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-H&&Z>=0&&Z<=E.height-W&&k.readPixels(O,Z,H,W,ue.convert($e),ue.convert(Ne),ge)}finally{de.bindFramebuffer(k.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,O,Z,H,W,ge,De,_e=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(Ee=Ee[De]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(O>=0&&O<=E.width-H&&Z>=0&&Z<=E.height-W){const Fe=de.getBoundFramebuffer(k.READ_FRAMEBUFFER);de.bindFramebuffer(k.READ_FRAMEBUFFER,Ee);const ke=E.textures[_e],$e=ke.format,Ne=ke.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_e);const Ze=kl(ke);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _t=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,_t),k.bufferData(k.PIXEL_PACK_BUFFER,ge.byteLength,k.STREAM_READ),k.readPixels(O,Z,H,W,ue.convert($e),ue.convert(Ne),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(k.READ_FRAMEBUFFER,Fe);const ht=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await zx(k,ht,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,_t),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ge),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(_t),k.deleteSync(ht),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Z=0){const H=Math.pow(2,-Z),W=Math.floor(E.image.width*H),ge=Math.floor(E.image.height*H),De=O!==null?O.x:0,_e=O!==null?O.y:0;xe.setTexture2D(E,0),de.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,De,_e,W,ge),de.unbindTexture()},this.copyTextureToTexture=function(E,O,Z=null,H=null,W=0,ge=0){let De,_e,Ee,Fe,ke,$e,Ne,Ze,_t;const ht=E.isCompressedTexture?E.mipmaps[ge]:E.image;if(Z!==null)De=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,Fe=Z.min.x,ke=Z.min.y,$e=Z.isBox3?Z.min.z:0;else{const tt=Math.pow(2,-W);De=Math.floor(E.width*tt),_e=Math.floor(E.height*tt),E.isDataArrayTexture?Ee=ht.depth:E.isData3DTexture?Ee=Math.floor(ht.depth*tt):Ee=1,Fe=0,ke=0,$e=0}H!==null?(Ne=H.x,Ze=H.y,_t=H.z):(Ne=0,Ze=0,_t=0);const dt=ue.convert(O.format),Nt=ue.convert(O.type);let Ce;O.isData3DTexture?(xe.setTexture3D(O,0),Ce=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(xe.setTexture2DArray(O,0),Ce=k.TEXTURE_2D_ARRAY):(xe.setTexture2D(O,0),Ce=k.TEXTURE_2D),de.activeTexture(k.TEXTURE0),de.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),de.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),de.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);const kt=de.getParameter(k.UNPACK_ROW_LENGTH),it=de.getParameter(k.UNPACK_IMAGE_HEIGHT),oi=de.getParameter(k.UNPACK_SKIP_PIXELS),Ut=de.getParameter(k.UNPACK_SKIP_ROWS),Gr=de.getParameter(k.UNPACK_SKIP_IMAGES);de.pixelStorei(k.UNPACK_ROW_LENGTH,ht.width),de.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ht.height),de.pixelStorei(k.UNPACK_SKIP_PIXELS,Fe),de.pixelStorei(k.UNPACK_SKIP_ROWS,ke),de.pixelStorei(k.UNPACK_SKIP_IMAGES,$e);const kn=E.isDataArrayTexture||E.isData3DTexture,li=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const tt=le.get(E),Lt=le.get(O),nn=le.get(tt.__renderTarget),mt=le.get(Lt.__renderTarget);de.bindFramebuffer(k.READ_FRAMEBUFFER,nn.__webglFramebuffer),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let At=0;At<Ee;At++)kn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,le.get(E).__webglTexture,W,$e+At),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,le.get(O).__webglTexture,ge,_t+At)),k.blitFramebuffer(Fe,ke,Fe+De,ke+_e,Ne,Ze,Ne+De,Ze+_e,k.DEPTH_BUFFER_BIT,k.NEAREST);de.bindFramebuffer(k.READ_FRAMEBUFFER,null),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||le.has(E)){const tt=le.get(E),Lt=le.get(O);de.bindFramebuffer(k.READ_FRAMEBUFFER,N),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let nn=0;nn<Ee;nn++)kn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,tt.__webglTexture,W,$e+nn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,tt.__webglTexture,W),li?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.__webglTexture,ge,_t+nn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Lt.__webglTexture,ge),W!==0?k.blitFramebuffer(Fe,ke,Fe+De,ke+_e,Ne,Ze,Ne+De,Ze+_e,k.COLOR_BUFFER_BIT,k.NEAREST):li?k.copyTexSubImage3D(Ce,ge,Ne,Ze,_t+nn,Fe,ke,De,_e):k.copyTexSubImage2D(Ce,ge,Ne,Ze,Fe,ke,De,_e);de.bindFramebuffer(k.READ_FRAMEBUFFER,null),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else li?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Ce,ge,Ne,Ze,_t,De,_e,Ee,dt,Nt,ht.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Ce,ge,Ne,Ze,_t,ht.width,ht.height,Ee,dt,ht.data):k.texSubImage3D(Ce,ge,Ne,Ze,_t,De,_e,Ee,dt,Nt,ht):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ge,Ne,Ze,De,_e,dt,Nt,ht.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ge,Ne,Ze,ht.width,ht.height,dt,ht.data):k.texSubImage2D(k.TEXTURE_2D,ge,Ne,Ze,De,_e,dt,Nt,ht);de.pixelStorei(k.UNPACK_ROW_LENGTH,kt),de.pixelStorei(k.UNPACK_IMAGE_HEIGHT,it),de.pixelStorei(k.UNPACK_SKIP_PIXELS,oi),de.pixelStorei(k.UNPACK_SKIP_ROWS,Ut),de.pixelStorei(k.UNPACK_SKIP_IMAGES,Gr),ge===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Ce),de.unbindTexture()},this.initRenderTarget=function(E){le.get(E).__webglFramebuffer===void 0&&xe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?xe.setTextureCube(E,0):E.isData3DTexture?xe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?xe.setTexture2DArray(E,0):xe.setTexture2D(E,0),de.unbindTexture()},this.resetState=function(){G=0,F=0,Y=null,de.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),n.unpackColorSpace=Je._getUnpackColorSpace()}}const Iu={type:"change"},Pl={type:"start"},Fh={type:"end"},vs=new xh,Du=new In,bb=Math.cos(70*Xx.DEG2RAD),wt=new X,Vt=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qa=1e-6;class Tb extends Ty{constructor(e,n=null){super(e,n),this.state=st.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:Yi.ROTATE,TWO:Yi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new ei,this._lastTargetPosition=new X,this._quat=new ei().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lu,this._sphericalDelta=new lu,this._scale=1,this._panOffset=new X,this._rotateStart=new He,this._rotateEnd=new He,this._rotateDelta=new He,this._panStart=new He,this._panEnd=new He,this._panDelta=new He,this._dollyStart=new He,this._dollyEnd=new He,this._dollyDelta=new He,this._dollyDirection=new X,this._mouse=new He,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wb.bind(this),this._onPointerDown=Ab.bind(this),this._onPointerUp=Rb.bind(this),this._onContextMenu=Ub.bind(this),this._onMouseWheel=Ib.bind(this),this._onKeyDown=Db.bind(this),this._onTouchStart=Cb.bind(this),this._onTouchMove=Nb.bind(this),this._onMouseDown=Pb.bind(this),this._onMouseMove=Lb.bind(this),this._interceptControlDown=Ob.bind(this),this._interceptControlUp=Fb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=st.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Iu),this.update(),this.state=st.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;wt.copy(n).sub(this.target),wt.applyQuaternion(this._quat),this._spherical.setFromVector3(wt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Vt:i>Math.PI&&(i-=Vt),r<-Math.PI?r+=Vt:r>Math.PI&&(r-=Vt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(wt.setFromSpherical(this._spherical),wt.applyQuaternion(this._quatInverse),n.copy(this.target).add(wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=wt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new X(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new X(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(vs.origin.copy(this.object.position),vs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vs.direction))<bb?this.object.lookAt(this.target):(Du.setFromNormalAndCoplanarPoint(this.object.up,this.target),vs.intersectPlane(Du,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Qa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qa||this._lastTargetPosition.distanceToSquared(this.target)>Qa?(this.dispatchEvent(Iu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vt/60*this.autoRotateSpeed*e:Vt/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){wt.setFromMatrixColumn(n,0),wt.multiplyScalar(-e),this._panOffset.add(wt)}_panUp(e,n){this.screenSpacePanning===!0?wt.setFromMatrixColumn(n,1):(wt.setFromMatrixColumn(n,0),wt.crossVectors(this.object.up,wt)),wt.multiplyScalar(e),this._panOffset.add(wt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;wt.copy(r).sub(this.target);let s=wt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Vt*this._rotateDelta.x/n.clientHeight),this._rotateUp(Vt*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Vt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Vt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Vt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Vt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Vt*this._rotateDelta.x/n.clientHeight),this._rotateUp(Vt*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new He,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Ab(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wb(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function Rb(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fh),this.state=st.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function Pb(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=st.DOLLY;break;case Zi.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=st.ROTATE}break;case Zi.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Pl)}function Lb(t){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function Ib(t){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(t.preventDefault(),this.dispatchEvent(Pl),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Fh))}function Db(t){this.enabled!==!1&&this._handleKeyDown(t)}function Cb(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Yi.ROTATE:if(this.enableRotate===!1){this.state=st.NONE;break}this._handleTouchStartRotate(t),this.state=st.TOUCH_ROTATE;break;case Yi.PAN:if(this.enablePan===!1){this.state=st.NONE;break}this._handleTouchStartPan(t),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case Yi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=st.TOUCH_DOLLY_PAN;break;case Yi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Pl)}function Nb(t){switch(this._trackPointer(t),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=st.NONE}}function Ub(t){this.enabled!==!1&&t.preventDefault()}function Ob(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Fb(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bb(t,e,n){const i=e/Math.max(t.box.w,t.box.h),r=t.layers.map(c=>c.index),s=Math.min(...r),a=Math.max(...r)-s,o=a?n*e:0;return{planes:t.layers.map((c,u)=>({layer:u,cx:(c.x+c.w/2-t.box.x-t.box.w/2)*i,cy:(t.box.y+t.box.h-c.y-c.h/2)*i,z:a?((c.index-s)/a-.5)*o:0,w:c.w*i,h:c.h*i})),width:t.box.w*i,height:t.box.h*i,depth:o}}const kb=t=>new ti({uniforms:{map:{value:t}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.004) discard; gl_FragColor = c; }",side:_n,transparent:!0,depthWrite:!1,blending:Wd,blendSrc:Xd,blendDst:ml,premultipliedAlpha:!0}),zb=4,Gb=1.4;function Hb(t,e,n,i){const r=new Eb({canvas:t,antialias:!0,alpha:!0});r.setPixelRatio(Math.min(2,devicePixelRatio)),r.xr.enabled=!0;const s=new sy,a=new ln(32,1,.01,60),o=new Tb(a,t);o.enableDamping=!0,o.enablePan=!1;const l=new qi,c=new qi;l.add(c),s.add(l);const u=new Sn(new ir(1,1),new Ko({map:Vb(),transparent:!0,depthWrite:!1,toneMapped:!1}));u.rotation.x=-Math.PI/2,u.position.y=.001,u.renderOrder=-1e3,l.add(u);let f=null,d=null,h=.45,g=.5;const x=[];function p(B){f&&(d=Bb(f,B,g),d.planes.forEach((K,ee)=>{x[ee].position.set(K.cx,K.cy,K.z),x[ee].scale.set(K.w,K.h,1)}),u.scale.set(d.width*1.1,Math.max(d.depth,d.width*.12)*1.35,1))}function m(){if(!d)return;const B=Math.hypot(d.width,d.height,d.depth)/2,K=Math.min(a.fov,2*Math.atan(Math.tan(a.fov*Math.PI/360)*a.aspect)*180/Math.PI)*Math.PI/360,ee=B/Math.sin(K)*.92;o.target.set(0,d.height/2,0),a.position.set(ee*.34,d.height/2+ee*.12,ee*.93),o.minDistance=ee*.25,o.maxDistance=ee*2.5,o.update()}function y(B){for(const K of x)c.remove(K),K.geometry.dispose(),K.material.uniforms.map.value.dispose(),K.material.dispose();x.length=0,f=B;for(const K of B.layers){const ee=new Sh(K.canvas);ee.colorSpace=Cn,ee.premultiplyAlpha=!0,ee.anisotropy=8,ee.generateMipmaps=!0,ee.minFilter=Si;const oe=new Sn(new ir(1,1),kb(ee));oe.frustumCulled=!1,x.push(oe),c.add(oe)}p(h),m()}function A(B,K){h=B,g=K,p(h),r.xr.isPresenting||m()}const M=new X;function T(B){c.updateWorldMatrix(!0,!1);const K=c.worldToLocal(M.copy(B)).z;for(const ee of x)ee.renderOrder=-Math.abs(ee.position.z-K)}let S=null,_=null,b=!1,w=!1;const P=new Sn(new Al(.045,.055,48).rotateX(-Math.PI/2),new Ko({color:16777215,toneMapped:!1}));P.matrixAutoUpdate=!1,P.visible=!1,s.add(P);async function I(B){const K=B==="ar"?await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["hit-test","local-floor"],optionalFeatures:["dom-overlay"],domOverlay:{root:e}}):await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]});S=B,b=w=!1,_=null,r.xr.setReferenceSpaceType("local-floor"),B==="ar"&&K.requestReferenceSpace("viewer").then(ee=>K.requestHitTestSource({space:ee})).then(ee=>{_=ee??null}),K.addEventListener("select",()=>{S!=="ar"||!w||D.moved||(l.position.setFromMatrixPosition(P.matrix),b||(r.xr.getCamera().getWorldPosition(M),l.rotation.y=Math.atan2(M.x-l.position.x,M.z-l.position.z)),b=!0,l.visible=!0,i("Rodéalo. Arrastra para girarlo, pellizca para el tamaño, toca para moverlo."))}),K.addEventListener("end",()=>{S=null,_?.cancel?.(),_=null,P.visible=!1,l.position.set(0,0,0),l.rotation.set(0,0,0),l.scale.setScalar(1),l.visible=!0,u.visible=!0,s.background=null,p(h),q(),m(),n(null)}),B==="ar"?(l.visible=!1,i("Mueve el móvil despacio hasta ver un círculo en la mesa y toca.")):(p(zb),u.visible=!1,l.position.set(0,0,-(d.depth/2+1.8)),s.background=new at(f.dark?1052690:16316922)),await r.xr.setSession(K),n(B)}const D={moved:!1,x:0,gap:0,scale:1},L=new Map,N=()=>{const[B,K]=[...L.values()];return Math.hypot(B.x-K.x,B.y-K.y)};e.addEventListener("pointerdown",B=>{L.size||(D.moved=!1),L.set(B.pointerId,{x:B.clientX,y:B.clientY}),D.x=B.clientX,L.size===2&&(D.gap=N(),D.scale=l.scale.x,D.moved=!0)}),e.addEventListener("pointermove",B=>{!L.has(B.pointerId)||!b||(L.set(B.pointerId,{x:B.clientX,y:B.clientY}),L.size===2?l.scale.setScalar(Math.min(12,Math.max(.1,D.scale*N()/D.gap))):(D.moved||Math.abs(B.clientX-D.x)>10)&&(D.moved=!0,l.rotation.y+=(B.clientX-D.x)*.008,D.x=B.clientX))});const U=B=>{L.delete(B.pointerId);const K=[...L.values()][0];K&&(D.x=K.x)};e.addEventListener("pointerup",U),e.addEventListener("pointercancel",U),e.addEventListener("beforexrselect",B=>{B.target.closest("button")&&B.preventDefault()});const G=new X,F=new X;function Y(B){for(const K of r.xr.getSession()?.inputSources??[]){const ee=K.gamepad?.axes;if(!ee)continue;const oe=ee[2]??ee[0]??0,ne=ee[3]??ee[1]??0;if(K.handedness==="right"){V(Math.abs(oe)>.2?oe*B*1.2:0);continue}Math.hypot(oe,ne)<.15||(r.xr.getCamera().getWorldDirection(F),F.y=0,F.normalize(),G.set(-F.z,0,F.x).multiplyScalar(oe).addScaledVector(F,-ne).multiplyScalar(Gb*B),l.position.sub(G))}}function V(B){B&&(r.xr.getCamera().getWorldPosition(M),l.position.sub(M).applyAxisAngle(bn.DEFAULT_UP,B).add(M),l.position.y=0,l.rotation.y+=B)}function q(){if(r.xr.isPresenting)return;const B=t.clientWidth,K=t.clientHeight;!B||!K||(r.setSize(B,K,!1),a.aspect=B/K,a.updateProjectionMatrix())}new ResizeObserver(()=>{q(),r.xr.isPresenting||m()}).observe(t);const ie=new X;let te=0;function be(B=0,K){const ee=Math.min(.1,(B-te)/1e3);if(te=B,K&&S){const oe=r.xr.getReferenceSpace(),ne=K.getViewerPose(oe);if(S==="ar"&&_){const ce=K.getHitTestResults(_)[0],Ie=ce?.getPose(oe);w=!!Ie,P.visible=w&&!b,Ie&&P.matrix.fromArray(Ie.transform.matrix)}S==="vr"&&Y(ee),ne&&T(ie.set(ne.transform.position.x,ne.transform.position.y,ne.transform.position.z))}else o.update(),T(a.position);r.render(s,a)}return r.setAnimationLoop(be),q(),{setScene:y,setSize:A,start:I,stop:()=>r.xr.getSession()?.end(),layout:()=>d,camera:a,controls:o,meshes:x,diorama:l,draw:be,renderer:r}}function Vb(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(0,0,0,.34)"),n.addColorStop(.55,"rgba(0,0,0,.16)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new Sh(t)}const Wb=t=>t==="ejemplo"?"https://diorame.dumaker.com/examples/diorame_onboarding.dior":`https://diorame.dumaker.com/viewer/${t}.json`,Yt=t=>document.getElementById(t),Cu=Yt("espera"),ni=Yt("ar"),mi=Yt("vr"),Cr=Yt("duro"),Jo=Yt("nota"),wr=Yt("lado"),Qs=Yt("fondo"),Nu=Yt("capa"),ii=Hb(Yt("vista"),Nu,t=>{Nu.hidden=t!=="ar"},t=>{Yt("pista").textContent=t});Yt("salir").onclick=()=>ii.stop();const Rr=document.createElement("a").relList.supports?.("ar")??!1;let Bh=null,Ji=null,yr=0,Qo={};const Sr=t=>{Cu.textContent=t,Cu.hidden=!t};async function kh(t,e){const n=++yr;Sr("Abriendo el dibujo…"),ni.disabled=mi.disabled=!0;try{const i=await Q_(await t);if(n!==yr)return;Sr("Recortando las capas…");const r=await Hd(i);if(n!==yr)return;if(Bh=r,Ji=null,ii.setSize(Number(wr.value)/100,Number(Qs.value)/100),ii.setScene(r),mi.disabled=!1,Rr){Sr("Preparándolo para la mesa…");const s=[];for(const a of r.layers)if(s.push(await Vd(a.canvas)),n!==yr)return;Ji=s,await zh()}else ni.disabled=!1;document.title=`${e} · tu dibujo sobre la mesa`,Sr("")}catch(i){if(n!==yr)return;console.error(i),Sr(i.message==="vacío"?"Este dibujo no tiene ninguna capa visible.":"No se ha podido abrir. ¿Es un archivo .dior?")}}let Uu=0;async function zh(){if(!Ji)return;const t=++Uu;ni.disabled=Cr.disabled=!0;const e=ii.layout(),n=await ao(Ji,e,"soft"),i=await ao(Ji,e,"hard");if(t===Uu){for(const r of Object.values(Qo))URL.revokeObjectURL(r);Qo={soft:URL.createObjectURL(n),hard:URL.createObjectURL(i)},ni.disabled=Cr.disabled=!1}}function Gh(t){const e=document.createElement("a");e.rel="ar",e.href=Qo[t],e.download="diorama.usdz",e.append(document.createElement("img")),e.click()}const Ou=t=>t>=100?`${(t/100).toFixed(2).replace(".",",")} m`:`${t} cm`;let Fu=0;function Hh(){Yt("lado-v").textContent=Ou(Number(wr.value)),Yt("fondo-v").textContent=Ou(Math.round(Number(wr.value)*Number(Qs.value)/100)),ii.setSize(Number(wr.value)/100,Number(Qs.value)/100),Ji&&(ni.disabled=Cr.disabled=!0,clearTimeout(Fu),Fu=window.setTimeout(zh,250))}wr.oninput=Qs.oninput=Hh;Hh();ni.onclick=()=>Rr?Gh("soft"):ii.start("ar").catch(Vh);Cr.onclick=()=>Gh("hard");mi.onclick=()=>ii.start("vr").catch(Vh);function Vh(t){console.error(t),Jo.textContent=`No se ha podido abrir la cámara (${t.name}). Mira si el navegador tiene permiso para usarla.`}const js=[...document.querySelectorAll("[data-escena]")],Wh=t=>js.forEach(e=>e.setAttribute("aria-pressed",String(e===t)));for(const t of js)t.onclick=()=>{Wh(t),kh(fetch(Wb(t.dataset.escena)).then(e=>{if(!e.ok)throw new Error(String(e.status));return e.arrayBuffer()}),t.textContent)};Yt("archivo").onchange=t=>{const e=t.target.files?.[0];e&&(Wh(null),kh(e.arrayBuffer(),e.name.replace(/\.dior(\.json)?$|\.json$/i,"")),t.target.value="")};(async()=>{const t=i=>navigator.xr?.isSessionSupported(i).catch(()=>!1)??Promise.resolve(!1),[e,n]=await Promise.all([Rr?!1:t("immersive-ar"),t("immersive-vr")]);ni.hidden=!(Rr||e),Cr.hidden=!Rr,mi.hidden=!n,n&&matchMedia("(pointer: coarse)").matches&&/Android.*Mobile/.test(navigator.userAgent)&&!/Quest|OculusBrowser/.test(navigator.userAgent)&&(mi.hidden=!0),ni.hidden&&mi.hidden&&(Jo.textContent=isSecureContext?"Abre esta misma página en el iPad o en el móvil para ponerlo en la mesa. Aquí puedes rodearlo con el ratón.":"Esta dirección no es segura (https) y el navegador no deja usar la cámara."),mi.hidden||(Jo.textContent="Con las gafas: mando izquierdo para andar, derecho para girar.")})();const Xb=js.find(t=>t.dataset.escena===new URLSearchParams(location.search).get("dibujo"))??js[0];Xb.click();Object.assign(window,{__ar:{stage:ii,buildUsdz:ao,filesOf:Vd,bakeForAr:Hd,scene:()=>Bh}});
