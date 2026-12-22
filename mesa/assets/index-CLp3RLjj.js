(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const Qm=2048,e0=10,hf="diorame:image-decoded",Xl=new Map;function df(t,e){const n=Xl.get(t);if(n&&n.src===e.src)return n;const i=new Image,r={src:e.src,img:i,ready:!1,done:Promise.resolve()};return r.done=new Promise(s=>{i.onload=()=>{if(Math.max(i.naturalWidth,i.naturalHeight)>Qm){s();return}const o=()=>{r.ready=!0,typeof window<"u"&&window.dispatchEvent(new Event(hf)),s()};i.decode?i.decode().then(o,o):o()},i.onerror=()=>s()}),i.src=e.src,Xl.set(t,r),r}function t0(t,e){if(!e)return null;const n=df(t,e);return n.ready?n.img:null}function n0(t){const e=Xl.get(t);return e?.ready?e.img:null}function i0(t){return t?Promise.all(Object.entries(t).map(([e,n])=>df(e,n).done)).then(()=>{}):Promise.resolve()}const r0=""+new URL("inter-latin-700-normal-Yt3aPRUw.woff2",import.meta.url).href,s0=""+new URL("courier-prime-latin-700-normal-D1YCjmaD.woff2",import.meta.url).href,o0=""+new URL("cinzel-latin-700-normal-Dkw14w9r.woff2",import.meta.url).href,a0=""+new URL("bangers-latin-400-normal-DeHY8Ncq.woff2",import.meta.url).href,l0=""+new URL("inknut-antiqua-latin-700-normal-CzrtjrSc.woff2",import.meta.url).href,c0=4e-4,u0=1.5,h0=8,d0=8,pn=1e4,ha=50,Qc=[{hex:"#000000",nameKey:"palette.color.black",isDark:!0},{hex:"#2f2f30",nameKey:"palette.color.charcoal",isDark:!0},{hex:"#d0ddd9",nameKey:"palette.color.silver",isDark:!1},{hex:"#FFFFFF",nameKey:"palette.color.white",isDark:!1},{hex:"#2B5735",nameKey:"palette.color.forest",isDark:!0},{hex:"#3E7A66",nameKey:"palette.color.pine",isDark:!0},{hex:"#42AA6C",nameKey:"palette.color.sage",isDark:!1},{hex:"#6FD452",nameKey:"palette.color.lime",isDark:!1},{hex:"#8BF989",nameKey:"palette.color.mint",isDark:!1},{hex:"#223d57",nameKey:"palette.color.navy",isDark:!0},{hex:"#4261a1",nameKey:"palette.color.cobalt",isDark:!0},{hex:"#387fba",nameKey:"palette.color.blue",isDark:!1},{hex:"#5ba3d3",nameKey:"palette.color.sky",isDark:!1},{hex:"#8bcfd0",nameKey:"palette.color.teal",isDark:!1},{hex:"#80355b",nameKey:"palette.color.plum",isDark:!0},{hex:"#8569cd",nameKey:"palette.color.lavender",isDark:!1},{hex:"#bd301e",nameKey:"palette.color.brick",isDark:!0},{hex:"#e73d3d",nameKey:"palette.color.red",isDark:!1},{hex:"#E66FB1",nameKey:"palette.color.rose",isDark:!1},{hex:"#F2BDC1",nameKey:"palette.color.blush",isDark:!1},{hex:"#BD9357",nameKey:"palette.color.sand",isDark:!1},{hex:"#ed8d51",nameKey:"palette.color.peach",isDark:!1},{hex:"#F5DB6A",nameKey:"palette.color.butter",isDark:!1},{hex:"#FDEAC9",nameKey:"palette.color.cream",isDark:!1}],eu=[{hex:"#120F16",nameKey:"palette.colorAlt.black",isDark:!0},{hex:"#2A2F38",nameKey:"palette.colorAlt.darkGrey",isDark:!0},{hex:"#D0D0C8",nameKey:"palette.colorAlt.lightGrey",isDark:!1},{hex:"#F2F0EA",nameKey:"palette.colorAlt.offWhite",isDark:!1},{hex:"#2F3D1E",nameKey:"palette.colorAlt.darkGreen",isDark:!0},{hex:"#355A1E",nameKey:"palette.colorAlt.green",isDark:!0},{hex:"#6E7B3F",nameKey:"palette.colorAlt.olive",isDark:!1},{hex:"#9DBA7A",nameKey:"palette.colorAlt.lightGreen",isDark:!1},{hex:"#c0af8a",nameKey:"palette.colorAlt.beige",isDark:!1},{hex:"#27454A",nameKey:"palette.colorAlt.darkTeal",isDark:!0},{hex:"#4E5F78",nameKey:"palette.colorAlt.blueGrey",isDark:!0},{hex:"#5F7FA6",nameKey:"palette.colorAlt.blue",isDark:!1},{hex:"#5C8F8C",nameKey:"palette.colorAlt.teal",isDark:!1},{hex:"#8FA9C4",nameKey:"palette.colorAlt.lightBlue",isDark:!1},{hex:"#422c50",nameKey:"palette.colorAlt.darkPurple",isDark:!0},{hex:"#7476db",nameKey:"palette.colorAlt.greyBlue",isDark:!1},{hex:"#661e40",nameKey:"palette.colorAlt.darkMaroon",isDark:!0},{hex:"#a53729",nameKey:"palette.colorAlt.rust",isDark:!0},{hex:"#C94A4A",nameKey:"palette.colorAlt.red",isDark:!1},{hex:"#dabec4",nameKey:"palette.colorAlt.pink",isDark:!1},{hex:"#8A5231",nameKey:"palette.colorAlt.brown",isDark:!0},{hex:"#D07A2D",nameKey:"palette.colorAlt.orange",isDark:!1},{hex:"#C2B84D",nameKey:"palette.colorAlt.yellowGreen",isDark:!1},{hex:"#e9dd71",nameKey:"palette.colorAlt.yellow",isDark:!1}],Wt={angle:90,intensity:.2,gradType:"solid"};[...Qc.filter(t=>t.isDark).map(t=>t.hex),...eu.filter(t=>t.isDark).map(t=>t.hex)];new Map([...Qc.map(t=>[t.hex,t.nameKey]),...eu.map(t=>[t.hex,t.nameKey])]);const Ks=Qc.map(t=>t.hex),Ia=eu.map(t=>t.hex),Ue=150,ns=10,qu=50;function ff(t,e){const n=e*-Ue;return!t.shapes.some(i=>i.zIndex===n&&!i.isEraser)}function tu(t){const e=[];for(let n=0;n<t.totalLayers;n++)!ff(t,n)&&!t.hiddenLayers.includes(n)&&!t.locked3DLayers.includes(n)&&e.push(n);return e}function f0(t){const e=tu(t);if(e.length===0)return{prev:null,next:null};const n=t.currentLayerIndex,i=e.indexOf(n);if(i!==-1)return{prev:i>0?e[i-1]:null,next:i<e.length-1?e[i+1]:null};let r=null,s=null;for(const o of e)if(o<n)r=o;else if(o>n){s=o;break}return{prev:r,next:s}}const js=t=>{if(t.textMatrix)return t.textMatrix;const e=t.rotation||0;return[Math.cos(e),Math.sin(e),-Math.sin(e),Math.cos(e)]},pf=t=>({textMatrix:t,rotation:Math.atan2(t[1],t[0])}),nu=(t,e)=>{const n=t.fontSize||40;if(!e.nonUniform&&!t.textMatrix)return{fontSize:n*e.scale,rotation:(t.rotation||0)+e.rotation};const[i,r,s,o]=js(t),a=Math.cos(e.rotation),l=Math.sin(e.rotation),c=e.nonUniform?e.sx:1,u=e.nonUniform?e.sy:1,d=c*a,h=-c*l,f=u*l,p=u*a;return{fontSize:e.nonUniform?n:n*e.scale,...pf([d*i+h*r,f*i+p*r,d*s+h*o,f*s+p*o])}},p0=(t,e)=>{const[n,i,r,s]=js(t);return pf(e==="horizontal"?[-n,i,-r,s]:[n,-i,r,-s])},mf=1,gf=70,m0=(t,e=20)=>{if(t.length<2)return t;const n=[],i=[],r=t.length;for(let s=0;s<r;s++){const o=t[s];let a=0,l=0;if(s===0){const x=t[s+1];a=x.x-o.x,l=x.y-o.y}else if(s===r-1){const x=t[s-1];a=o.x-x.x,l=o.y-x.y}else{const x=t[s-1],m=t[s+1];a=m.x-x.x,l=m.y-x.y}const c=Math.hypot(a,l);if(c===0)continue;const u=-l/c,d=a/c,h=s/(r-1),f=Math.sin(h*Math.PI),p=e/2*f;n.push({x:o.x+u*p,y:o.y+d*p}),i.push({x:o.x-u*p,y:o.y-d*p})}return[...n,...i.reverse()]},g0=(t,e=20)=>{if(t.length<2)return t;const n=[],i=Math.max(e/4,2);for(let d=0;d<t.length-1;d++){const h=t[d],f=t[d+1],p=f.x-h.x,x=f.y-h.y,m=Math.hypot(p,x);if(n.push(h),m>i){const g=Math.ceil(m/i);for(let y=1;y<g;y++){const S=y/g;n.push({x:h.x+p*S,y:h.y+x*S})}}}n.push(t[t.length-1]);let r=[...n];const s=3,o=.3;for(let d=0;d<s;d++){const h=[];for(let f=0;f<r.length;f++)if(f===0||f===r.length-1)h.push(r[f]);else{const p=r[f-1],x=r[f],m=r[f+1];h.push({x:x.x*(1-o)+(p.x+m.x)*o*.5,y:x.y*(1-o)+(p.y+m.y)*o*.5})}r=h}const a=[],l=[],c=r.length,u=e/2;for(let d=0;d<c;d++){const h=r[d];let f=0,p=0;if(d===0&&c>1){const y=r[d+1];f=y.x-h.x,p=y.y-h.y}else if(d>0){const y=r[d-1];f=h.x-y.x,p=h.y-y.y}const x=Math.hypot(f,p);if(x===0)continue;const m=-p/x,g=f/x;a.push({x:h.x+m*u,y:h.y+g*u}),l.push({x:h.x-m*u,y:h.y-g*u})}return[...a,...l.reverse()]},_f=t=>(t=t+2654435769|0,t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^t>>>16)>>>0),da=(t,e)=>_f(t^e*2654435761)/4294967295*2-1,or=(t,e)=>{const n=Math.floor(e),i=e-n,r=da(t,n),s=da(t,n+1),o=i*i*(3-2*i);return r+(s-r)*o},Yl=t=>{if(t.length===0)return 0;const e=t[0],n=t[Math.min(1,t.length-1)],i=t[t.length-1];return _f(Math.round(e.x*100)^Math.round(e.y*73)^Math.round(n.x*51)^Math.round(i.y*37)^t.length*7919)},_0=(t,e,n,i,r)=>{const s=Math.hypot(n.x-e.x,n.y-e.y);(!t||Math.hypot(e.x-t.x,e.y-t.y)<1e-6)&&(t={x:2*e.x-n.x,y:2*e.y-n.y}),(!i||Math.hypot(i.x-n.x,i.y-n.y)<1e-6)&&(i={x:2*n.x-e.x,y:2*n.y-e.y});const o=Math.sqrt(Math.hypot(e.x-t.x,e.y-t.y)),a=o+Math.sqrt(s),l=a+Math.sqrt(Math.hypot(i.x-n.x,i.y-n.y)),c=o+(a-o)*r,u=(m,g,y,S)=>{const M=(c-y)/(S-y);return{x:m.x+(g.x-m.x)*M,y:m.y+(g.y-m.y)*M}},d=u(t,e,0,o),h=u(e,n,o,a),f=u(n,i,a,l),p=u(d,h,0,a),x=u(h,f,o,l);return u(p,x,o,a)},x0=(t,e)=>{const n=[];for(let i=0;i<t.length-1;i++){const r=t[i],s=t[i+1],o=s.x-r.x,a=s.y-r.y,l=Math.hypot(o,a);if(n.push(r),l>e){const c=Math.ceil(l/e);for(let u=1;u<c;u++)n.push(_0(t[i-1],r,s,t[i+2],u/c))}}return n.push(t[t.length-1]),n},y0=(t,e)=>{const n=new Array(t.length);n[0]=t[0],n[t.length-1]=t[t.length-1];for(let i=1;i<t.length-1;i++){const r=t[i-1],s=t[i],o=t[i+1];n[i]={x:s.x*(1-e)+(r.x+o.x)*e*.5,y:s.y*(1-e)+(r.y+o.y)*e*.5}}return n},xf=t=>Yl(t),yf=(t,e=20,n,i)=>{if(t.length<2)return t;if(i){const m=g=>({x:-g.x,y:g.y});return yf(t.map(m),e,n??Yl(t)).map(m)}const r=n??Yl(t),s=Math.max(e/5,1.5);let o=x0(t,s);for(let m=0;m<3;m++)o=y0(o,.3);const a=e*.1,l=.05;for(let m=1;m<o.length-1;m++){const g=o[m-1],y=o[Math.min(m+1,o.length-1)],S=y.x-g.x,M=y.y-g.y,b=Math.hypot(S,M);if(b===0)continue;const v=-M/b,_=S/b,w=da(r,Math.round(m*l*1e3))+.5*da(r+9991,Math.round(m*l*2e3));o[m]={x:o[m].x+v*w*a,y:o[m].y+_*w*a}}const c=new Array(o.length);c[0]=0;for(let m=1;m<o.length;m++){const g=o[m].x-o[m-1].x,y=o[m].y-o[m-1].y;c[m]=c[m-1]+Math.hypot(g,y)}c[o.length-1];const u=e/2,d=[],h=[];for(let m=0;m<o.length;m++){const g=o[m];let y=0,S=0;m===0?(y=o[1].x-g.x,S=o[1].y-g.y):m===o.length-1?(y=g.x-o[m-1].x,S=g.y-o[m-1].y):(y=o[m+1].x-o[m-1].x,S=o[m+1].y-o[m-1].y);const M=Math.hypot(y,S);if(M===0)continue;const b=-S/M,v=y/M,_=c[m]/(e*4),w=1+.22*or(r+4441,_)+.1*or(r+5557,_*2.2),A=u*w,C=Math.max(e*5,35),L=c[m]/C,O=1+.15*or(r+7727,L)+.08*or(r+1123,L*2.5),P=1+.15*or(r+8839,L+.5)+.08*or(r+2237,L*2.5+.5);d.push({x:g.x+b*A*O,y:g.y+v*A*O}),h.push({x:g.x-b*A*P,y:g.y-v*A*P})}const f=8,p=[],x=[];if(d.length>0&&h.length>0){const m=h[0],g=d[0],y=o[0],S={x:o[1].x-y.x,y:o[1].y-y.y},M=Math.hypot(S.x,S.y)||1,b=S.x/M,v=S.y/M,_=(g.x+m.x)/2,w=(g.y+m.y)/2,A=Math.hypot(g.x-m.x,g.y-m.y)/2,C=g.x-_,L=g.y-w,O=-b*A,P=-v*A;for(let ge=1;ge<f;ge++){const Se=Math.PI*(1-ge/f);p.push({x:_+C*Math.cos(Se)+O*Math.sin(Se),y:w+L*Math.cos(Se)+P*Math.sin(Se)})}const D=d[d.length-1],I=h[h.length-1],U=o[o.length-1],F=Math.max(0,o.length-2),W={x:U.x-o[F].x,y:U.y-o[F].y},G=Math.hypot(W.x,W.y)||1,Y=W.x/G,se=W.y/G,ne=(D.x+I.x)/2,Pe=(D.y+I.y)/2,q=Math.hypot(D.x-I.x,D.y-I.y)/2,ue=D.x-ne,de=D.y-Pe,xe=Y*q,ce=se*q;for(let ge=1;ge<f;ge++){const Se=Math.PI*(ge/f);x.push({x:ne+ue*Math.cos(Se)+xe*Math.sin(Se),y:Pe+de*Math.cos(Se)+ce*Math.sin(Se)})}}return[...p,...d,...x,...h.reverse()]},M0=(t,e,n,i,r)=>t==="tapered"?m0(e,n):t==="ink"?yf(e,n,i,r):g0(e,n),Da=t=>!!t.originalPoints&&t.originalPoints.length>0,Ai=t=>t.brushMode==="ink"&&t.inkSeed===void 0&&Da(t)?{...t,inkSeed:xf(t.originalPoints)}:t;function kn(t,e,n){const i=e*-Ue;let r;for(const s of t)if(!(s.zIndex!==i||!Da(s)||s.brushThickness===void 0)){if(n&&s.brushThickness===n.thickness&&(s.brushMode??n.mode)===n.mode)return n;r=s}return r?{thickness:r.brushThickness,mode:r.brushMode??n?.mode??"tapered"}:n}function Mf(t,e){const n=t.totalLayers===e.totalLayers&&v0(t.shapes,e.shapes),i={};for(let r=0;r<e.totalLayers;r++){const s=e.layerBrushSettings[r],o=n&&t.layerBrushSettings[r]||s;let a=kn(e.shapes,r,o);a!==o&&s&&s!==o&&(a=kn(e.shapes,r,s)),a&&(i[r]=a)}return i}function v0(t,e){const n=new Map;for(const i of t)i.id&&n.set(i.id,i.zIndex);for(const i of e){if(!i.id)continue;const r=n.get(i.id);if(r!==void 0&&r!==i.zIndex)return!1}return!0}const S0=t=>t<1?Math.max(.1,Math.round(t*10)/10):Math.round(t);function Zu(t,e){const n=e*-Ue;let i=1/0,r=-1/0;for(const s of t){if(s.zIndex!==n||!Da(s)||s.brushThickness===void 0)continue;const o=S0(s.brushThickness);o<i&&(i=o),o>r&&(r=o)}return r===-1/0?null:{min:i,max:r,mixed:i!==r}}function E0(t,e){const n=e*-Ue;let i=1/0,r=-1/0;for(const s of t)s.zIndex!==n||!Da(s)||s.brushThickness===void 0||(s.brushThickness<i&&(i=s.brushThickness),s.brushThickness>r&&(r=s.brushThickness));return r===-1/0?{kMin:1,kMax:1}:{kMin:Math.min(1,Math.ceil(mf/i*10-1e-9)/10),kMax:Math.max(1,Math.floor(gf/r*10+1e-9)/10)}}const pi=t=>t*-Ue,Ku=t=>Math.round(t.zIndex/-Ue),b0=t=>{const e=t.currentLayerIndex;return e>0&&!ff(t,e)&&!t.hiddenLayers.includes(e)&&!t.hiddenLayers.includes(e-1)&&!t.textSession.isActive&&!t.isDrawing&&!(t.isAnimationMode&&t.isAnimationPlaying)},ju=(t,e,n)=>(pn+e-n)/(pn+t-n),Ju=(t,e,n)=>{const i=Ai(t),r=o=>({...o,x:o.x*n,y:o.y*n}),s={...i,zIndex:e,points:i.points.map(r)};return i.originalPoints&&(s.originalPoints=i.originalPoints.map(r)),i.eraserPolygon&&(s.eraserPolygon=i.eraserPolygon.map(r)),i.brushThickness!==void 0&&(s.brushThickness=i.brushThickness*n),i.type==="text"&&Object.assign(s,nu(i,{rotation:0,scale:n,sx:n,sy:n,nonUniform:!0})),s},ls=(t,e)=>{const n={};for(const i of Object.keys(t)){const r=Number(i);r!==e&&(n[r>e?r-1:r]=t[r])}return n},Qu=(t,e)=>t.filter(n=>n!==e).map(n=>n>e?n-1:n),w0=(t,e)=>{if(!b0(t))return t;const n=t.currentLayerIndex,i=n-1,r=pi(i),s=pi(n),o=t.shapes.map((v,_)=>v.t===void 0?{...v,t:_-t.shapes.length}:v),a=o.filter(v=>Ku(v)===n),l=a.some(v=>v.isEraser||v.isDrawInside||v.isDrawBehind),c=`g${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,u=ju(pi(n),pi(i),s),d=a.map(v=>{const _=Ju(v,pi(i),u);return l?{..._,group:[c,...v.group??[]]}:_}),h=o.flatMap(v=>{const _=Ku(v);return _===n?[]:_<n?[v]:[Ju(v,pi(_-1),ju(pi(_),pi(_-1),s))]}),f=ls(t.layerRenderModes,n),p=ls(t.layerGradParams,n),x=ls(t.layerBrushSettings,n),m=kn([...h,...d],i,x[i])||{thickness:t.currentBrushThickness,mode:t.brushMode},g=t.paletteApplyToAllSnapshot,y=t.postProcessing.focusTargetLayer,S={...t,shapes:[...h,...d],totalLayers:t.totalLayers-1,currentLayerIndex:i,isLayerSelected:!0,camera:{...t.camera,z:r,rotation:0},hiddenLayers:Qu(t.hiddenLayers,n),locked3DLayers:Qu(t.locked3DLayers,n),layerRenderModes:f,layerGradParams:p,layerBrushSettings:x,paletteApplyToAllSnapshot:g&&{layerRenderModes:ls(g.layerRenderModes,n),layerGradParams:ls(g.layerGradParams,n)},paletteMode:f[i]||"flat",currentBrushThickness:m.thickness,brushMode:m.mode,postProcessing:y>=n?{...t.postProcessing,focusTargetLayer:y-1}:t.postProcessing,isDirty:!0},{history:M,index:b}=e(S);return{...S,history:M,historyIndex:b}},eh=t=>Math.round(Math.abs(t.zIndex)/Ue),ks=(t,e,n,i)=>{if(t.length===0)return[];const r=new Map;for(const o of n)r.set(o.id,eh(o));const s=new Set;for(const o of t){let a=!1;for(const l of e){if(eh(l)!==o)continue;const c=r.get(l.id);c!==void 0&&(s.add(c),a=!0)}!a&&o<i&&s.add(o)}return[...s].sort((o,a)=>o-a)},vf=(t,e,n,i)=>t<0?t:ks([t],e,n,i)[0]??-1,iu=(t,e,n)=>t<0?t:n===1?t>=e?t+1:t:t===e?-1:t>e?t-1:t;function Sf(t,e,n){return e?(e.mode??t.mode)===t.mode?{format:e[n]}:{otherFormat:e[n]}:{}}function Ef(t,e,n){const i=t.pointOfInterest,r=e?.[n==="before"?"after":"before"];return e&&i&&r&&i.x===r.x&&i.y===r.y&&i.z===r.z?{pointOfInterest:e[n]}:{}}function Tt(t,e,n){let i=t.slice(0,e+1);return i.push(n),i.length>qu&&(i=i.slice(i.length-qu)),{history:i,index:i.length-1}}function At(t){return{shapes:t.shapes,totalLayers:t.totalLayers,layerRenderModes:t.layerRenderModes,layerGradParams:t.layerGradParams,layerBrushSettings:t.layerBrushSettings[t.currentLayerIndex]?t.layerBrushSettings:{...t.layerBrushSettings,[t.currentLayerIndex]:{thickness:t.currentBrushThickness,mode:t.brushMode}},activePaletteId:t.activePaletteId}}function qi(t,e,n){const i=t.slice();return i[e]={...i[e],...n},i}function T0(t){if(t.historyIndex<=0)return t;const e=t.historyIndex-1,n=t.history[e],i=n.totalLayers!==t.totalLayers?Math.min(t.currentLayerIndex,n.totalLayers-1):t.currentLayerIndex,r=i*-Ue,s=n.shapes.some(l=>l.zIndex===r),o=Mf(t,n),a=o[i]||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,shapes:n.shapes,totalLayers:n.totalLayers,currentLayerIndex:i,camera:{...t.camera,z:i*-Ue,rotation:0},layerRenderModes:n.layerRenderModes,paletteMode:n.layerRenderModes[i]||"flat",layerGradParams:n.layerGradParams,layerBrushSettings:o,activePaletteId:n.activePaletteId,palette:n.activePaletteId==="alternative"?Ia:Ks,currentBrushThickness:a.thickness,brushMode:a.mode,hiddenLayers:ks(t.hiddenLayers,t.shapes,n.shapes,n.totalLayers),locked3DLayers:ks(t.locked3DLayers,t.shapes,n.shapes,n.totalLayers),postProcessing:{...t.postProcessing,focusTargetLayer:vf(t.postProcessing.focusTargetLayer,t.shapes,n.shapes,n.totalLayers)},historyIndex:e,isDrawInside:s?t.isDrawInside:!1,isDrawBehind:s?t.isDrawBehind:!1,...Sf(t,t.history[t.historyIndex].formatChange,"before"),...Ef(t,t.history[t.historyIndex].poiChange,"before"),isDirty:!0}}function A0(t){if(t.historyIndex>=t.history.length-1)return t;const e=t.historyIndex+1,n=t.history[e],i=n.totalLayers!==t.totalLayers?Math.min(t.currentLayerIndex,n.totalLayers-1):t.currentLayerIndex,r=i*-Ue,s=n.shapes.some(l=>l.zIndex===r),o=Mf(t,n),a=o[i]||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,shapes:n.shapes,totalLayers:n.totalLayers,currentLayerIndex:i,camera:{...t.camera,z:i*-Ue,rotation:0},layerRenderModes:n.layerRenderModes,paletteMode:n.layerRenderModes[i]||"flat",layerGradParams:n.layerGradParams,layerBrushSettings:o,activePaletteId:n.activePaletteId,palette:n.activePaletteId==="alternative"?Ia:Ks,currentBrushThickness:a.thickness,brushMode:a.mode,hiddenLayers:ks(t.hiddenLayers,t.shapes,n.shapes,n.totalLayers),locked3DLayers:ks(t.locked3DLayers,t.shapes,n.shapes,n.totalLayers),postProcessing:{...t.postProcessing,focusTargetLayer:vf(t.postProcessing.focusTargetLayer,t.shapes,n.shapes,n.totalLayers)},historyIndex:e,isDrawInside:s?t.isDrawInside:!1,isDrawBehind:s?t.isDrawBehind:!1,...Sf(t,n.formatChange,"after"),...Ef(t,n.poiChange,"after"),isDirty:!0}}const R0={copy:{paper:"#f6f6f2",fibers:.08,paperTex:.1},recycled:{paper:"#e8e3d6",fibers:.45,paperTex:.3},fpink:{paper:"#ff8cc0",fibers:.1,paperTex:.12},fyellow:{paper:"#f8f05c",fibers:.1,paperTex:.12},fgreen:{paper:"#bdf274",fibers:.1,paperTex:.12},forange:{paper:"#ffaa5c",fibers:.1,paperTex:.12},blue:{paper:"#c6e0ef",fibers:.12,paperTex:.12}},C0=["copy","recycled","fpink","fyellow","fgreen","forange","blue"],P0={water:{rows:[[["lemonYellow","#f2e34c"],["cadmiumYellow","#f5b400"],["cadmiumOrange","#f07a1f"],["cadmiumRed","#e03c31"],["quinRose","#e8709a"],["alizarin","#b0203a"],["dioxazine","#5b3a8e"],["ultramarine","#2d3fa8"]],[["cerulean","#2a86c0"],["permGreenLight","#78c25a"],["sapGreen","#5a7d2a"],["viridian","#2f8c7a"],["yellowOchre","#c99a3c"],["burntSienna","#a0522d"],["burntUmber","#6b4226"],["paynesGray","#4a5560"]]]}};P0.water.rows.flat().filter(t=>t[0]!=="quinRose"&&t[0]!=="permGreenLight");const L0={flyer:{mode:"line",dark:.55,toner:.85,gens:2,dirt:.55,hand:"none",paper:"copy"},zine:{mode:"line",dark:.5,gens:2,dirt:.4,hand:"marker",pal:"kit",n:3,sloppy:.55,paper:"copy"},water:{mode:"line",dark:.45,gens:1,dirt:.3,hand:"water",pal:"own",n:4,sloppy:.4,paper:"copy"},fluor:{mode:"line",dark:.55,gens:2,dirt:.45,hand:"none",paper:"fpink"},degen:{mode:"line",dark:.6,toner:.5,gens:5,dirt:.85,hand:"none",paper:"recycled"},photo:{mode:"photo",screenSize:.25,dark:.5,gens:1,dirt:.35,hand:"none",paper:"copy"},grain:{mode:"grain",dark:.6,gens:1,dirt:.4,screenSize:.37,hand:"none",paper:"copy"},munari:{mode:"line",dark:.5,gens:1,dirt:.3,hand:"none",paper:"copy",fine:{motion:10}},lid:{mode:"line",dark:.55,gens:2,dirt:.5,hand:"marker",pal:"kit",n:2,sloppy:.6,paper:"copy",fine:{lid:1}}},I0=["flyer","zine","water","fluor","degen","photo","grain","munari","lid"],th=[0,15,45,75,90,135];function D0(t){const e=typeof t=="number"&&Number.isFinite(t)?t:45;return th.reduce((n,i)=>{const r=Math.abs(i-e)-Math.abs(n-e);return r<0||r===0&&Math.abs(i-45)<Math.abs(n-45)?i:n},th[0])}const N0={hollow:[0,1],thr:[.3,.6],grain:[.02,.2],genSpread:[.01,.15],dust:[0,1.5],hairs:[0,1.5],scratch:[0,1.5],prints:[0,1.5],smear:[0,1.5],fog:[0,1.5],streak:[0,1.5],band:[0,1],lid:[0,1],motion:[0,30],lpi:[5,80],offset:[0,4],sloppy:[0,2],wobble:[0,1.2],cover:[.3,1],slop:[0,1.5],dry:[0,1],fast:[0,1],stroke:[1.5,10],strokeAng:[0,180],overlap:[.05,.5],strength:[.4,1.6],wobMm:[0,2.5],bloom:[0,1.5],gran:[0,1.5],dryB:[0,1],scanNoise:[0,1.5]},bf=.3,wf={style:"zine",gv:4,rv:2,mode:"line",screenSize:.35,scan:bf,photoAng:45,dark:.5,toner:.75,gens:2,dirt:.4,hand:"marker",what:"auto",pal:"kit",n:3,over:{},box:[],sloppy:.55,paper:"copy",paperHex:"#f6f6f2",fillCover:.85,fillSeed:1,fine:{}},Si=(t,e,n,i)=>typeof t=="number"&&Number.isFinite(t)?Math.min(n,Math.max(e,t)):i,Wa=(t,e,n,i)=>Math.round(Si(t,e,n,i)),ar=(t,e,n)=>e.includes(t)?t:n,fa=t=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t),O0=t=>Array.isArray(t)?t.filter(fa).map(e=>e.toLowerCase()).slice(0,6):[];function F0(t){const e={};if(t&&typeof t=="object")for(const[n,i]of Object.entries(t))fa(n)&&fa(i)&&(e[n.toLowerCase()]=i.toLowerCase());return e}function Tf(t){const e=t&&typeof t=="object"?t:{},n=wf,i={};if(e.fine&&typeof e.fine=="object")for(const[r,s]of Object.entries(e.fine)){const o=N0[r];o&&typeof s=="number"&&Number.isFinite(s)&&(i[r]=Math.min(o[1],Math.max(o[0],s)))}return{style:e.style===""?"":ar(e.style,I0,n.style),gv:e.gv===4||!Object.keys(e).length?4:e.gv===3?3:0,rv:e.rv===2||!Object.keys(e).length?2:1,mode:ar(e.mode,["line","photo","grain"],n.mode),screenSize:Si(e.screenSize,0,1,n.screenSize),scan:Si(e.scan,0,1,n.scan),photoAng:D0(e.photoAng),dark:Si(e.dark,0,1,n.dark),toner:Si(e.toner,0,1,n.toner),gens:Wa(e.gens,1,6,n.gens),dirt:Si(e.dirt,0,1,n.dirt),hand:ar(e.hand,["none","marker","water"],n.hand),what:ar(e.what,["auto","color","fill"],n.what),pal:ar(e.pal??(e.colors==="own"?"own":e.colors?"kit":void 0),["own","kit"],n.pal),n:Wa(e.n,1,6,n.n),over:F0(e.over),box:O0(e.box??(e.what==="fill"?e.manual:void 0)),sloppy:Si(e.sloppy,0,1,n.sloppy),paper:ar(e.paper,[...C0,"custom"],n.paper),paperHex:fa(e.paperHex)?e.paperHex.toLowerCase():n.paperHex,fillCover:Si(e.fillCover,.2,1,n.fillCover),fillSeed:Wa(e.fillSeed,1,1e6,n.fillSeed),fine:i}}function U0(t,e){const n=L0[e],i=Tf({...t,fine:{},toner:.75,over:{},what:"auto",gv:4,rv:2,photoAng:45,scan:bf,...n,style:e});return i.paper!=="custom"&&(i.paperHex=R0[i.paper].paper),i}const pa={wall:{type:1,hex:"#c9c6bf",tex:.75},wallw:{type:1,hex:"#ecebe6",tex:.6},dark:{type:1,hex:"#3d3c3a",tex:.6},card:{type:2,hex:"#c39d6c",tex:.75},canvas:{type:3,hex:"#efece4",tex:.6},wood:{type:4,hex:"#c9a37a",tex:.7},paper:{type:0,hex:"#f6f5f1",tex:.4}},k0=["wall","wallw","dark","card","canvas","wood","paper"],ru=t=>t==="custom"?.4:pa[t].tex/1.5,B0=.6/2.6,z0={banksy:{mode:"tone",n:1,dark:.5,cut:.3,bridges:!1,load:.7,lift:.35,over:.25,drips:.12,splat:.05,sloppy:.25,accent:!1,cloud:"white",sup:"card"},canvas:{mode:"tone",n:1,dark:.5,cut:.25,bridges:!1,load:.75,lift:.15,over:.15,drips:0,splat:0,sloppy:.15,accent:!1,cloud:"none",sup:"canvas"},wall:{mode:"tone",n:1,dark:.5,cut:.35,bridges:!1,load:.75,lift:.55,over:.45,drips:.6,splat:.15,sloppy:.35,accent:!1,cloud:"none",sup:"wall"},layers:{mode:"tone",n:3,dark:.5,cut:.35,bridges:!1,load:.7,lift:.35,over:.3,drips:.25,splat:.1,sloppy:.45,accent:!1,cloud:"none",sup:"wallw"},accent:{mode:"tone",n:1,dark:.5,cut:.3,bridges:!1,load:.75,lift:.2,over:.2,drips:.05,splat:0,sloppy:.2,accent:!0,cloud:"none",sup:"paper"},color:{mode:"color",n:3,dark:.5,cut:.35,bridges:!1,load:.75,lift:.3,over:.3,drips:.3,splat:.2,sloppy:.4,accent:!1,cloud:"none",sup:"wallw"},street:{mode:"tone",n:2,dark:.55,cut:.4,bridges:!1,load:.65,lift:.85,over:.7,drips:.75,splat:.7,sloppy:.7,accent:!1,cloud:"color",cloudHex:"#16a3a3",sup:"wall"},bridges:{mode:"tone",n:1,dark:.5,cut:.2,bridges:!0,load:.8,lift:.25,over:.2,drips:.1,splat:0,sloppy:.2,accent:!1,cloud:"none",sup:"paper"}},H0=["banksy","canvas","wall","layers","accent","color","street","bridges"],Af={style:"banksy",mode:"tone",n:1,dark:.5,cut:.3,bridges:!1,load:.7,lift:.35,over:.25,drips:.12,splat:.05,sloppy:.25,colors:"spray",sg:2,manual:[],accent:!1,cloud:"white",cloudHex:"#16a3a3",sup:"card",supHex:"#c39d6c",supType:2,supTex:ru("card"),dropSize:B0},gn=(t,e,n,i)=>typeof t=="number"&&Number.isFinite(t)?Math.min(n,Math.max(e,t)):i,cs=(t,e,n)=>e.includes(t)?t:n,Xa=t=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t);function Rf(t){const e=t&&typeof t=="object"?t:{},n=Af,i=cs(e.mode,["tone","color"],n.mode),r=cs(e.sup,[...k0,"custom"],n.sup);return{style:e.style===""?"":cs(e.style,H0,n.style),mode:i,n:Math.round(gn(e.n,1,i==="color"?3:4,n.n)),dark:gn(e.dark,0,1,n.dark),cut:gn(e.cut,0,1,n.cut),bridges:typeof e.bridges=="boolean"?e.bridges:n.bridges,load:gn(e.load,0,1,n.load),lift:gn(e.lift,0,1,n.lift),over:gn(e.over,0,1,n.over),drips:gn(e.drips,0,1,n.drips),splat:gn(e.splat,0,1,n.splat),sloppy:gn(e.sloppy,0,1,n.sloppy),colors:cs(e.colors,["spray","own"],n.colors),sg:e.sg===2||!Object.keys(e).length?2:1,manual:Array.isArray(e.manual)?e.manual.filter(Xa).map(s=>s.toLowerCase()).slice(0,5):[],accent:typeof e.accent=="boolean"?e.accent:n.accent,cloud:cs(e.cloud,["none","white","color"],n.cloud),cloudHex:Xa(e.cloudHex)?e.cloudHex.toLowerCase():n.cloudHex,sup:r,supHex:Xa(e.supHex)?e.supHex.toLowerCase():r==="custom"?n.supHex:pa[r].hex,supType:Math.round(gn(e.supType,0,4,r==="custom"?n.supType:pa[r].type)),supTex:gn(e.supTex,0,1,ru(r)),dropSize:gn(e.dropSize,0,1,n.dropSize)}}function G0(t,e){const n=Rf({...t,manual:[],colors:"spray",sg:2,...z0[e],style:e});if(n.sup!=="custom"){const i=pa[n.sup];n.supHex=i.hex,n.supType=i.type,n.supTex=ru(n.sup)}return n}const V0=["white","natural","recycled","cream"],W0=[0,4,6,8,12],X0={inkSet:"own",maxInks:6,paper:"natural",screen:"grain",screenSize:.5,imperfection:.4,resolution:.7,reprintFps:0},su={clean:{label:"Taller limpio",panel:{inkSet:"own",maxInks:6,paper:"white",screen:"grain",screenSize:.35,imperfection:.2,resolution:.85}},zine:{label:"Fanzine",panel:{inkSet:"dpal",maxInks:4,paper:"recycled",screen:"grain",screenSize:.65,imperfection:.75,resolution:.6}},lofi:{label:"Lo-fi",panel:{inkSet:"own",maxInks:4,paper:"natural",screen:"grain",screenSize:.8,imperfection:.55,resolution:.1}},cmyk:{label:"Cuatricromía",panel:{inkSet:"cmyk",maxInks:4,paper:"white",screen:"dots",screenSize:.45,imperfection:.45,resolution:.7}}},Cf={...X0,...su.clean.panel,style:"clean",fullQuality:!1,technique:"riso",xerox:wf,stencil:Af},Ya=(t,e)=>typeof t=="number"&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):e,lr=(t,e,n)=>e.includes(t)?t:n;function ou(t){const e=t&&typeof t=="object"?t:{},n=Cf,i=typeof e.maxInks=="number"&&Number.isFinite(e.maxInks)?Math.round(Math.min(8,Math.max(1,e.maxInks))):n.maxInks;return{style:lr(e.style,Object.keys(su),n.style),inkSet:lr(e.inkSet,["own","cmyk","dpal"],n.inkSet),maxInks:i,paper:lr(e.paper,V0,n.paper),screen:lr(e.screen,["grain","dots"],n.screen),screenSize:Ya(e.screenSize,n.screenSize),imperfection:Ya(e.imperfection,n.imperfection),resolution:Ya(e.resolution,n.resolution),reprintFps:lr(e.reprintFps,W0,n.reprintFps),fullQuality:typeof e.fullQuality=="boolean"?e.fullQuality:n.fullQuality,technique:lr(e.technique,["riso","xerox","stencil"],n.technique),xerox:Tf(e.xerox),stencil:Rf(e.stencil)}}function Y0(t,e){return ou({...t,...e,xerox:e.xerox?{...t.xerox,...e.xerox}:t.xerox,stencil:e.stencil?{...t.stencil,...e.stencil}:t.stencil})}function $0(t,e){return t.technique==="stencil"?{...t,stencil:G0(t.stencil,e)}:t.technique==="xerox"?{...t,xerox:U0(t.xerox,e)}:ou({...t,...su[e].panel,style:e})}const Pf="__UNTITLED__";function Js(t=null){return{projectId:crypto.randomUUID(),version:0,createdAt:new Date().toISOString(),updatedAt:null,derivedFrom:t}}function Lf(t){if(!t||typeof t!="object")return null;const e=t;if(typeof e.projectId!="string"||e.projectId.length===0||e.projectId.length>64)return null;const n=i=>typeof i=="string"&&!Number.isNaN(Date.parse(i))?i:null;return{projectId:e.projectId,version:typeof e.version=="number"&&Number.isInteger(e.version)&&e.version>=0?e.version:0,createdAt:n(e.createdAt)??new Date().toISOString(),updatedAt:n(e.updatedAt),derivedFrom:typeof e.derivedFrom=="string"&&e.derivedFrom.length<=64?e.derivedFrom:null}}const If="diorame-quickshape-enabled",q0=()=>{try{return typeof window>"u"||window.localStorage?.getItem(If)!=="false"}catch{return!0}},Z0=t=>{try{window.localStorage.setItem(If,String(t))}catch{}},Df="diorame-quickshape-perfect",K0=()=>{try{return typeof window<"u"&&window.localStorage?.getItem(Df)==="true"}catch{return!1}},j0=t=>{try{window.localStorage.setItem(Df,String(t))}catch{}},Ft={shapes:[],palette:Ks,activePaletteId:"primary",currentColorIndex:0,mode:"drawing",tool:"blob",textSession:{isActive:!1,x:0,y:0,content:"",font:"noir",align:"left"},cinematicType:"forward",camera:{x:0,y:0,z:0,rotation:0},currentLayerIndex:0,totalLayers:1,focalLength:800,viewZoomOffset:-600,drawingZoom:1,drawingPan:{x:0,y:0},flatFrameView:null,flatCamera:null,isDarkMode:!1,layerSpacingFactor:1,postProcessing:{grain:.5,vignette:.5,distortion:-.3,dof:.5,focusDist:800,focusTargetLayer:-1,focusSweep:0,focusSweepHold:3,chromaticAberration:.5,fog:.5,particles:.5,particleType:"circle",particleSize:1,wiggle:.5,glow:.5,riso:.5,pixelArtSize:4,pixelArtDepth:4,pixelArtDither:0,grungeIntensity:.5,superRiso:Cf},postProcessingEnabled:{grain:!1,vignette:!1,distortion:!1,dof:!1,wiggle:!1,chromaticAberration:!1,fog:!1,particles:!1,glow:!1,riso:!1,pixelArt:!1,grunge:!1,superRiso:!1},fxMasterEnabled:!0,postProcessingSnapshot:null,history:[{shapes:[],totalLayers:1,layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},activePaletteId:"primary"}],historyIndex:0,exportRequest:null,isExporting:!1,hiddenLayers:[],locked3DLayers:[],isLayerSelected:!0,moveAllLayers:!1,isWelcomeModalOpen:!0,isOnboardingVisible:!0,isUIHidden:!1,isDrawing:!1,projectWasLoaded:!1,cinemaViewInitialized:!1,isSymmetryEnabled:!1,gridEnabled:typeof window<"u"&&window.localStorage?.getItem("diorame-grid-enabled")==="true",paletteMode:"flat",layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},pointOfInterest:null,orbitView:null,images:{},format:null,otherFormat:null,viewportSize:{w:0,h:0},cinematicSpeed:1,isDrawBehind:!1,isDrawInside:!1,isOrganicMode:!1,blobSmoothing:!1,quickShapeEnabled:q0(),quickShapePerfect:K0(),currentBrushThickness:25,brushThicknessBeforePreview:null,brushScaleGesture:null,brushScaleProportional:!0,gradParamsPendingCommit:!1,isHandheldEnabled:!1,handheldIntensity:"medium",brushMode:"tapered",projectName:Pf,projectMeta:Js(),paletteApplyToAllActive:!1,paletteApplyToAllSnapshot:null,isDirty:!1,soundsEnabled:!1,shouldFitToView:!1,isAnimationMode:!1,isAnimationPlaying:!1,animationFramerate:6,animationExportLoops:1,gifExportScale:1,isOnionSkinEnabled:!1,isAnimationFlatZ:!1,layerIndexBeforeAnimation:null,animationPlaybackMode:"loop",animationDirection:1},co={focalLength:3840,viewZoomOffset:-2500,layerSpacingFactor:1,cinematicType:"forward"},J0=t=>pn/(pn-t),Q0=(t,e)=>e?1:J0(t),eg=(t,e)=>({x:t.x*e,y:t.y*e,w:t.w*e,h:t.h*e}),Na=(t,e,n)=>eg(t.rect,Q0(e,n)),tg=["A","16:9","4:3","4:5","1:1"],ng=.5,ig=3,nh=1500,ih=.06,rh=16,sh=2e4,oh=2e4;function Nf(t,e){return t==="4:5"||t==="1:1"?"portrait":e}function rg(t,e){const n=Nf(t,e),i=t==="A"?Math.SQRT2:t==="16:9"?16/9:t==="4:3"?4/3:t==="4:5"?5/4:1;return n==="landscape"?i:1/i}function sg(t,e,n){const i=Math.min(e*(1-2*ih)/t.w,n*(1-2*ih)/t.h),r=Math.min(ig,Math.max(ng,i)),s=l=>Math.max(-nh,Math.min(nh,l)),o=s(t.x+t.w/2),a=s(t.y+t.h/2);return{zoom:r,pan:{x:-o*r,y:-a*r}}}function ah(t){if(!t||typeof t!="object")return null;const e=t,n=e.type,i=n==="custom";if(!i&&!tg.includes(n))return null;const r=e.rect;if(!r||typeof r!="object")return null;const{x:s,y:o,w:a}=r;if(typeof s!="number"||typeof o!="number"||typeof a!="number"||![s,o,a].every(Number.isFinite)||a<rh||a>sh||i&&(typeof r.h!="number"||!Number.isFinite(r.h)))return null;const l=i?r.h>a?"portrait":"landscape":Nf(n,e.orientation==="landscape"?"landscape":"portrait"),c=i?r.h:a/rg(n,l);return c<rh||c>sh||Math.abs(s)>oh||Math.abs(o)>oh?null:{type:n,orientation:l,rect:{x:s,y:o,w:a,h:c}}}const Ri=t=>t.mode==="cinematic"&&t.cinematicType==="flat",au=t=>({x:0,y:0,z:t.currentLayerIndex*-Ue,rotation:0}),og=(t,e,n)=>t&&e!==0&&!n,ag=(t,e,n,i,r,s,o)=>{if(!t)return{cx:s,cy:o,hx:s,hy:o};const a=Na(t,e,n);return{cx:s+(a.x+a.w/2)*i+r.x,cy:o+(a.y+a.h/2)*i+r.y,hx:a.w/2*i,hy:a.h/2*i}},Oa=t=>t.mode==="cinematic"&&!!t.format&&(!Ri(t)||!!t.flatFrameView);function lg(t){return Ri(t)&&t.flatFrameView?t.flatFrameView:{zoom:t.drawingZoom||1,pan:t.drawingPan||{x:0,y:0}}}function Of(t){if(!t.format)return null;const e=Na(t.format,au(t).z,t.isAnimationMode),{zoom:n,pan:i}=lg(t);return{x:e.x*n+i.x,y:e.y*n+i.y,w:e.w*n,h:e.h*n}}function Ff(t){const e=Oa(t)&&!Ri(t)?Of(t):null;return e?{x:-(e.x+e.w/2),y:-(e.y+e.h/2)}:null}function cg(t,e){const n=Of({...t,flatFrameView:e});return{zoom:e.zoom,pan:{x:e.pan.x-(n.x+n.w/2),y:e.pan.y-(n.y+n.h/2)}}}function ug(t,e){const n=Ff(t);return n&&e?{x:-n.x/e,y:-n.y/e}:null}const uo=t=>typeof t=="number"&&Number.isFinite(t);function hg(t){const e=t;return e&&typeof e=="object"&&uo(e.azimuth)&&uo(e.elevation)&&uo(e.panX)&&uo(e.panY)?{azimuth:e.azimuth,elevation:e.elevation,panX:e.panX,panY:e.panY}:null}const dg=1e7,lh=t=>typeof t=="number"&&Math.abs(t)<=dg,fg=t=>!!t&&typeof t=="object"&&lh(t.x)&&lh(t.y),qo=t=>Array.isArray(t)&&t.every(fg),pg=t=>Array.isArray(t)?t.filter(e=>!!e&&typeof e=="object"&&qo(e.points)&&e.points.length>0&&Number.isFinite(e.zIndex)):[],Pr=t=>typeof t=="number"&&Number.isFinite(t),us=(t,e,n,i)=>Pr(t)?Math.min(n,Math.max(e,t)):i,mg=t=>typeof t=="string"&&/^[#\w(),.%\s-]{1,64}$/.test(t)?t:"#000000";function gg(t){const n=Math.min(ns-1,Math.round(Math.abs(t/Ue)))*-Ue||0;return t===n?t:n}function ch(t,e){const n={...t};for(const[i,r]of Object.entries(e))typeof r=="number"&&!Pr(n[i])&&(n[i]=r);return n}function _g(t){const e=(n,i)=>{n in t&&!i(t[n])&&delete t[n]};e("text",n=>typeof n=="string"),e("fontSize",n=>Pr(n)&&n>0&&n<=1e5),e("rotation",Pr),e("brushThickness",n=>Pr(n)&&n>0),e("textMatrix",n=>Array.isArray(n)&&n.length===4&&n.every(i=>Pr(i)&&Math.abs(i)<=1e4)&&Math.abs(n[0]*n[3]-n[1]*n[2])>1e-12)}const xg={click:"/sounds/ui-click.mp3",success:"/sounds/ui-success.mp3",brushStroke:["/sounds/ui-brush-stroke.mp3","/sounds/ui-brush-stroke-2.mp3","/sounds/ui-brush-stroke-3.mp3","/sounds/ui-brush-stroke-4.mp3","/sounds/ui-brush-stroke-5.mp3","/sounds/ui-brush-stroke-6.mp3"],modeSwitch:"/sounds/ui-mode-switch.mp3"},yg={click:.5,success:.6,brushStroke:.3,modeSwitch:.5},$a=new Map,uh=new Map;let Uf=!1;function Mg(t){Uf=t}function vg(t,e){if(e===1)return 0;const n=uh.get(t)??-1;let i;return n===-1?i=Math.floor(Math.random()*e):(i=Math.floor(Math.random()*(e-1)),i>=n&&i++),uh.set(t,i),i}function Sg(t){if(typeof window>"u")return null;const e=$a.get(t);if(e)return e;try{const n=xg[t],i=yg[t];if(Array.isArray(n)){const r=n.map(s=>{const o=new Audio(s);return o.preload="auto",o.volume=i,o});return $a.set(t,r),r}else{const r=new Audio(n);return r.preload="auto",r.volume=i,$a.set(t,r),r}}catch(n){return console.warn(`[sound] failed to create audio for ${t}:`,n),null}}function Xt(t){if(!Uf)return;const e=Sg(t);if(!e)return;let n;if(Array.isArray(e)){const i=vg(t,e.length);n=e[i]}else n=e;try{n.currentTime=0;const i=n.play();i&&i.catch(()=>{})}catch{}}const Eg="diorame-sounds-enabled";function bg(t){try{localStorage.setItem(Eg,String(t))}catch{}}function wg(t){if(t.currentLayerIndex<t.totalLayers-1){const e=t.currentLayerIndex+1,n=e*-Ue,i=t.shapes.some(s=>s.zIndex===n),r=kn(t.shapes,e,t.layerBrushSettings[e])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:e,isLayerSelected:!0,camera:{...t.camera,z:n,rotation:0},isDrawInside:i?t.isDrawInside:!1,isDrawBehind:i?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[e]||"flat",currentBrushThickness:r.thickness,brushMode:r.mode}}else if(t.totalLayers<ns){const e=t.currentLayerIndex+1,n=e*-Ue,i=t.layerRenderModes[t.currentLayerIndex]??"flat",r=t.layerGradParams[t.currentLayerIndex]??Wt,s=t.paletteApplyToAllActive?i:"flat",o=t.paletteApplyToAllActive?{...t.layerRenderModes,[e]:i}:t.layerRenderModes,a=t.paletteApplyToAllActive?{...t.layerGradParams,[e]:{...r}}:t.layerGradParams,l=t.paletteApplyToAllActive&&t.paletteApplyToAllSnapshot?{layerRenderModes:{...t.paletteApplyToAllSnapshot.layerRenderModes,[e]:"flat"},layerGradParams:{...t.paletteApplyToAllSnapshot.layerGradParams,[e]:{...Wt}}}:t.paletteApplyToAllSnapshot,c={...t,currentLayerIndex:e,isLayerSelected:!0,totalLayers:t.totalLayers+1,camera:{...t.camera,z:n,rotation:0},isDrawInside:!1,isDrawBehind:!1,paletteMode:s,layerRenderModes:o,layerGradParams:a,paletteApplyToAllSnapshot:l,currentBrushThickness:t.currentBrushThickness,brushMode:t.brushMode,layerBrushSettings:{...t.layerBrushSettings,[e]:{thickness:t.currentBrushThickness,mode:t.brushMode}},isDirty:!0},{history:u,index:d}=Tt(t.history,t.historyIndex,At(c));return{...c,history:u,historyIndex:d}}return t}function Tg(t){if(t.currentLayerIndex>0){const e=t.currentLayerIndex-1,n=e*-Ue,i=t.shapes.some(s=>s.zIndex===n),r=kn(t.shapes,e,t.layerBrushSettings[e])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:e,isLayerSelected:!0,camera:{...t.camera,z:n,rotation:0},isDrawInside:i?t.isDrawInside:!1,isDrawBehind:i?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[e]||"flat",currentBrushThickness:r.thickness,brushMode:r.mode}}return t}function kf(t){if(t.totalLayers>=ns)return t;const e=t.currentLayerIndex+1,n=e*-Ue,i=t.shapes.map(g=>g.zIndex<=n?{...g,zIndex:g.zIndex-Ue}:g),r=t.hiddenLayers.map(g=>g>=e?g+1:g),s=t.locked3DLayers.map(g=>g>=e?g+1:g),o={...t.layerRenderModes},a={...t.layerGradParams},l={...t.layerBrushSettings};for(let g=t.totalLayers-1;g>=e;g--)o[g+1]=o[g],a[g+1]=a[g],l[g+1]=l[g];const c=t.layerRenderModes[t.currentLayerIndex]??"flat",u=t.layerGradParams[t.currentLayerIndex]??Wt,d=t.paletteApplyToAllActive?c:"flat",h=t.paletteApplyToAllActive?u:Wt;o[e]=d,a[e]={...h},l[e]={thickness:t.currentBrushThickness,mode:t.brushMode};let f=t.paletteApplyToAllSnapshot;if(t.paletteApplyToAllActive&&t.paletteApplyToAllSnapshot){const g={...t.paletteApplyToAllSnapshot.layerRenderModes},y={...t.paletteApplyToAllSnapshot.layerGradParams};for(let S=t.totalLayers-1;S>=e;S--)g[S+1]=g[S],y[S+1]=y[S];g[e]="flat",y[e]={...Wt},f={layerRenderModes:g,layerGradParams:y}}const p={...t,shapes:i,totalLayers:t.totalLayers+1,currentLayerIndex:e,camera:{...t.camera,z:n,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:iu(t.postProcessing.focusTargetLayer,e,1)},hiddenLayers:r,locked3DLayers:s,layerRenderModes:o,layerGradParams:a,layerBrushSettings:l,paletteApplyToAllSnapshot:f,isDrawInside:!1,isDrawBehind:!1,paletteMode:d,currentBrushThickness:t.currentBrushThickness,brushMode:t.brushMode,isDirty:!0},{history:x,index:m}=Tt(t.history,t.historyIndex,At(p));return{...p,history:x,historyIndex:m}}function Ag(t,e){return t.isLayerSelected===e.payload?t:{...t,isLayerSelected:e.payload}}function Rg(t,e){const n=e.payload;if(n===t.currentLayerIndex)return t.moveAllLayers?{...t,moveAllLayers:!1}:t;if(n<0||n>=t.totalLayers)return t;Xt("click");const i=n*-Ue,r=t.shapes.some(o=>o.zIndex===i),s=kn(t.shapes,n,t.layerBrushSettings[n])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:n,isLayerSelected:!0,camera:{...t.camera,z:i,rotation:0},isDrawInside:r?t.isDrawInside:!1,isDrawBehind:r?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[n]||"flat",currentBrushThickness:s.thickness,brushMode:s.mode}}function Cg(t){if(t.totalLayers<=1)return t;const e=t.currentLayerIndex,n=e*-Ue;let i=t.shapes.filter(p=>p.zIndex!==n);for(let p=e+1;p<t.totalLayers;p++){const x=p*-Ue,m=(p-1)*-Ue;i=i.map(g=>g.zIndex===x?{...g,zIndex:m}:g)}const r=t.hiddenLayers.filter(p=>p!==e).map(p=>p>e?p-1:p),s=t.locked3DLayers.filter(p=>p!==e).map(p=>p>e?p-1:p),o={...t.layerRenderModes},a={...t.layerGradParams},l={...t.layerBrushSettings};for(let p=e;p<t.totalLayers-1;p++)o[p]=o[p+1],a[p]=a[p+1],l[p]=l[p+1];delete o[t.totalLayers-1],delete a[t.totalLayers-1],delete l[t.totalLayers-1];const c=Math.min(t.currentLayerIndex,t.totalLayers-2),u=l[c]||{thickness:t.currentBrushThickness,mode:t.brushMode},d={...t,shapes:i,totalLayers:t.totalLayers-1,currentLayerIndex:c,camera:{...t.camera,z:c*-Ue,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:iu(t.postProcessing.focusTargetLayer,e,-1)},hiddenLayers:r,locked3DLayers:s,layerRenderModes:o,layerGradParams:a,layerBrushSettings:l,paletteMode:o[c]||"flat",currentBrushThickness:u.thickness,brushMode:u.mode,isDirty:!0},{history:h,index:f}=Tt(t.history,t.historyIndex,At(d));return{...d,history:h,historyIndex:f}}function Pg(t,e){Xt("click");const n=e.payload,i=t.hiddenLayers.includes(n);return{...t,hiddenLayers:i?t.hiddenLayers.filter(r=>r!==n):[...t.hiddenLayers,n],isDirty:!0}}function Lg(t,e){Xt("click");const n=e.payload,i=t.locked3DLayers.includes(n);return{...t,locked3DLayers:i?t.locked3DLayers.filter(r=>r!==n):[...t.locked3DLayers,n],isDirty:!0}}const Ig=t=>!t.shapes.some(e=>e.zIndex===t.currentLayerIndex*-Ue)||t.totalLayers<ns;function Bf(t,e,n){if(!n.image||!Ig(t))return t;const r=!t.shapes.some(o=>o.zIndex===t.currentLayerIndex*-Ue)?t:kf({...t,currentLayerIndex:t.totalLayers-1}),s=[...r.shapes,{...n,zIndex:r.currentLayerIndex*-Ue||0,t:Date.now()}];return{...r,shapes:s,images:{...r.images,[n.image.id]:e}}}function zf(t,e){if(e===t)return t;const{history:n,index:i}=Tt(t.history,t.historyIndex,At(e));return{...e,history:n,historyIndex:i,isLayerSelected:!0,isDirty:!0}}function Dg(t,e){return zf(t,Bf(t,e.payload.asset,e.payload.shape))}function Ng(t,e){let n=t;for(const{asset:i,shape:r}of e.payload.items)n=Bf(n,i,r);return zf(t,n)}function Og(t,e){const{shapeId:n,id:i,asset:r,inks:s,points:o}=e.payload;if(!t.shapes.some(d=>d.id===n&&d.type==="image"))return t;const a=o&&o.length===4?o:null,l=t.shapes.map(d=>d.id===n?{...d,color:s[0]?.[0]??d.color,image:{id:i,inks:s},...a?{points:a}:{}}:d),{history:c,index:u}=Tt(t.history,t.historyIndex,At({...t,shapes:l}));return{...t,shapes:l,images:{...t.images,[i]:r},history:c,historyIndex:u,isDirty:!0}}const Fg=t=>!!t&&typeof t=="object"&&typeof t.src=="string"&&/^data:image\/(png|jpeg|webp);base64,/.test(t.src)&&Number.isFinite(t.w)&&t.w>0&&Number.isFinite(t.h)&&t.h>0,Ug=t=>Array.isArray(t)&&t.every(e=>Array.isArray(e)&&e.length===2&&typeof e[0]=="string"&&/^#[0-9a-f]{6}$/i.test(e[0])&&Number.isFinite(e[1])&&e[1]>=0),kg=e0*4;function Bg(t,e){const n=e&&typeof e=="object"&&!Array.isArray(e)?e:{},i={},r=t.filter(s=>{if(s.type!=="image")return!0;const o=s.image?.id,a=typeof o=="string"?n[o]:void 0;return!o||s.points.length!==4||!Ug(s.image.inks)||!Fg(a)||!i[o]&&Object.keys(i).length>=kg?!1:(i[o]={src:a.src,w:a.w,h:a.h},!0)});return{shapes:r.length===t.length?t:r,images:i}}function zg(t,e){const n=e.payload.postProcessing||{},i=ch({...Ft.postProcessing,...n},Ft.postProcessing);delete i.risoInkBlend,i.superRiso=ou(n.superRiso);const r=e.payload.postProcessingEnabled||{},s={...Ft.postProcessingEnabled,...r,grunge:r.grunge??r.grungeOverlay??!1};delete s.grungeOverlay,typeof s.superRiso!="boolean"&&(s.superRiso=Ft.postProcessingEnabled.superRiso);const o=e.payload.postProcessingSnapshot;let a=null;if(e.payload.fxMasterEnabled===!1&&o&&typeof o=="object"&&!Array.isArray(o)){const Ne=Object.fromEntries(Object.keys(Ft.postProcessingEnabled).map(Le=>[Le,o[Le]===!0]));Object.values(Ne).some(Le=>Le)&&(a=Ne)}const l=e.payload.layerRenderModes,c=Object.fromEntries(Object.entries(l&&typeof l=="object"?l:{}).filter(([Ne,Le])=>/^\d+$/.test(Ne)&&(Le==="flat"||Le==="grad"))),u=e.payload.layerGradParams||{},d=Object.fromEntries(Object.entries(u).map(([Ne,Le])=>[Ne,ch({...Wt,...Le},Wt)])),h=e.payload.activePaletteId==="alternative"?"alternative":"primary",f=h==="alternative"?Ia:Ks,x=pg(e.payload.shapes).map(Ne=>{const Le=Ne.brushMode??Ne.lineMode,Ce=Ne.brushThickness??Ne.lineThickness,{lineMode:qe,lineThickness:tt,...ht}=Ne,ke={...ht};return Le!==void 0&&(ke.brushMode=Le),Ce!==void 0&&(ke.brushThickness=Ce),ke.color=mg(ke.color),ke.zIndex=gg(ke.zIndex),_g(ke),"t"in ke&&!(typeof ke.t=="number"&&Number.isFinite(ke.t))&&delete ke.t,ke.originalPoints!=null&&!qo(ke.originalPoints)&&delete ke.originalPoints,ke.eraserPolygon!=null&&!qo(ke.eraserPolygon)&&delete ke.eraserPolygon,ke}),{shapes:m,images:g}=Bg(x,e.payload.images),y=Math.floor(us(e.payload.totalLayers,1,ns,1)),S=Ne=>Array.isArray(Ne)?[...new Set(Ne.filter(Le=>Number.isInteger(Le)&&Le>=0&&Le<y))]:[],M=S(e.payload.hiddenLayers),b=S(e.payload.locked3DLayers),v=e.payload.layerBrushSettings,_=Object.fromEntries(Object.entries(v&&typeof v=="object"?v:{}).filter(([Ne,Le])=>/^\d+$/.test(Ne)&&Number(Ne)<y&&!!Le&&typeof Le=="object"&&Number.isFinite(Le.thickness)&&Le.thickness>0&&["tapered","uniform","ink"].includes(Le.mode)).map(([Ne,Le])=>[Ne,Object.fromEntries(Object.entries(Le).filter(([Ce])=>Ce==="thickness"||Ce==="mode"))])),w="brushMode"in e.payload||"currentBrushThickness"in e.payload;let A=e.payload.tool;w||(A==="brush"?A="blob":A==="line"&&(A="brush"));const C=typeof A=="string"&&["blob","eraser","brush","move","text"].includes(A)?A:"blob",L=e.payload.brushMode??e.payload.lineMode,O=typeof L=="string"&&["tapered","uniform","ink"].includes(L)?L:"tapered",P=typeof e.payload.currentBrushThickness=="number"&&e.payload.currentBrushThickness>0?e.payload.currentBrushThickness:typeof e.payload.currentLineThickness=="number"&&e.payload.currentLineThickness>0?e.payload.currentLineThickness:25,D=kn(m,0,_[0]),I=D?.thickness??Math.min(Math.max(P,mf),gf),U=typeof e.payload.isDarkMode=="boolean"?e.payload.isDarkMode:Ft.isDarkMode,F=typeof e.payload.cinematicType=="string"&&["flat","forward","spiral","yoyo","pulse","twist","arc","crane","truck","orbit","zoom","storytelling"].includes(e.payload.cinematicType)?e.payload.cinematicType:co.cinematicType,W=typeof e.payload.projectName=="string"?e.payload.projectName.slice(0,100):Ft.projectName,G=W==="Untitled Project"?Pf:W,Y=us(e.payload.focalLength,1,1e6,co.focalLength),se=us(e.payload.viewZoomOffset,-1e6,1e6,co.viewZoomOffset),ne=us(e.payload.layerSpacingFactor,-100,100,co.layerSpacingFactor),Pe=us(e.payload.cinematicSpeed,-100,100,Ft.cinematicSpeed),q=typeof e.payload.isHandheldEnabled=="boolean"?e.payload.isHandheldEnabled:Ft.isHandheldEnabled,ue=typeof e.payload.handheldIntensity=="string"&&["low","medium","high"].includes(e.payload.handheldIntensity)?e.payload.handheldIntensity:Ft.handheldIntensity,de=typeof e.payload.fxMasterEnabled=="boolean"?e.payload.fxMasterEnabled:!0,xe=typeof e.payload.paletteApplyToAllActive=="boolean"?e.payload.paletteApplyToAllActive:!1,ce=e.payload.paletteApplyToAllSnapshot&&typeof e.payload.paletteApplyToAllSnapshot=="object"?e.payload.paletteApplyToAllSnapshot:null,ge=e.payload.pointOfInterest,Se=ge&&typeof ge=="object"&&qo([ge])&&Number.isFinite(ge.z)?{x:ge.x,y:ge.y,z:ge.z}:null,Be={shapes:m,totalLayers:y,layerRenderModes:c,layerGradParams:d,layerBrushSettings:_,activePaletteId:h};return{...t,shapes:m,totalLayers:y,isDarkMode:U,cinematicType:F,projectName:G,projectMeta:Lf(e.payload.meta)??Js(),postProcessing:i,postProcessingEnabled:a?Object.fromEntries(Object.keys(s).map(Ne=>[Ne,!1])):s,fxMasterEnabled:a?!1:de,postProcessingSnapshot:a,history:[Be],historyIndex:0,camera:{x:0,y:0,z:0,rotation:0},currentLayerIndex:0,mode:"drawing",tool:C,hiddenLayers:M,locked3DLayers:b,isLayerSelected:!0,moveAllLayers:!1,drawingZoom:1,drawingPan:{x:0,y:0},flatFrameView:null,flatCamera:null,layerRenderModes:c,layerGradParams:d,layerBrushSettings:_,paletteMode:c[0]||"flat",currentBrushThickness:I,brushMode:D?.mode??O,activePaletteId:h,palette:f,focalLength:Y,viewZoomOffset:se,layerSpacingFactor:ne,cinematicSpeed:Pe,isHandheldEnabled:q,handheldIntensity:ue,shouldFitToView:!0,isDrawing:!1,paletteApplyToAllActive:xe,paletteApplyToAllSnapshot:ce,pointOfInterest:Se,orbitView:hg(e.payload.orbitView),format:ah(e.payload.format),otherFormat:ah("cinemaFormat"in e.payload?e.payload.cinemaFormat:e.payload.format),images:g,isDirty:!1,projectWasLoaded:!0,cinemaViewInitialized:!0}}const Wr=(t,e)=>t.zIndex===e&&!!t.originalPoints&&t.originalPoints.length>0,Fa=(t,e,n)=>{const i=e==="ink"?t.inkSeed??xf(t.originalPoints):t.inkSeed,r={...t,brushThickness:n,brushMode:e,points:M0(e,t.originalPoints,n,i,t.inkMirrored)};return i===void 0?r:{...r,inkSeed:i}};function Hg(t,e){const n=e.payload,i=t.currentLayerIndex,r=t.layerBrushSettings[i]||{mode:t.brushMode,thickness:t.currentBrushThickness},s={...t.layerBrushSettings,[i]:{...r,thickness:n}},o=i*-Ue,a=t.shapes.map(l=>Wr(l,o)?Fa(l,l.brushMode||r.mode,n):l);return{...t,currentBrushThickness:n,layerBrushSettings:s,shapes:a}}function Gg(t,e){const n=e.payload,i=t.currentLayerIndex,r=t.layerBrushSettings[i]||{mode:t.brushMode,thickness:t.currentBrushThickness},s={...t.layerBrushSettings,[i]:{...r,thickness:n}},o=i*-Ue,a=t.shapes.map(l=>Wr(l,o)?Fa(l,l.brushMode||r.mode,n):l);return{...t,currentBrushThickness:n,layerBrushSettings:s,brushThicknessBeforePreview:t.brushThicknessBeforePreview||t.shapes,shapes:a}}function Vg(t,e){const n=t.currentLayerIndex,i=t.brushThicknessBeforePreview||t.shapes,r=t.layerBrushSettings[n]||{mode:t.brushMode,thickness:t.currentBrushThickness},s=t.brushScaleGesture?.baseThickness??r.thickness,{kMin:o,kMax:a}=E0(i,n),l=Math.min(a,Math.max(o,e.payload)),c=s*l,u=n*-Ue,d=i.map(h=>Wr(h,u)?Fa(h,h.brushMode||r.mode,(h.brushThickness??s)*l):h);return{...t,currentBrushThickness:c,layerBrushSettings:{...t.layerBrushSettings,[n]:{...r,thickness:c}},brushThicknessBeforePreview:i,brushScaleGesture:{baseThickness:s,k:l},shapes:d}}function Wg(t,e){return{...t,brushScaleProportional:e.payload}}function Xg(t){t.brushScaleGesture&&(t={...t,brushScaleGesture:null});const e=t.brushThicknessBeforePreview;if(e){const n=t.currentLayerIndex*-Ue;if(t.shapes.some(r=>Wr(r,n))){if(t.shapes.length===e.length&&t.shapes.every((a,l)=>a.brushThickness===e[l].brushThickness))return{...t,shapes:e,brushThicknessBeforePreview:null};const{history:s,index:o}=Tt(t.history,t.historyIndex,At(t));return{...t,brushThicknessBeforePreview:null,history:s,historyIndex:o,isDirty:!0}}}return{...t,brushThicknessBeforePreview:null,isDirty:t.isDirty||e!==null,history:qi(t.history,t.historyIndex,{layerBrushSettings:t.layerBrushSettings})}}function Yg(t,e){const n=e.payload,i=t.currentLayerIndex,r=t.layerBrushSettings[i]||{mode:t.brushMode,thickness:t.currentBrushThickness},s={...t.layerBrushSettings,[i]:{...r,mode:n}},o=r.thickness,a=i*-Ue;if(!t.shapes.some(h=>Wr(h,a)))return{...t,brushMode:n,layerBrushSettings:s,history:qi(t.history,t.historyIndex,{layerBrushSettings:s}),isDirty:!0};const c=t.shapes.map(h=>Wr(h,a)?Fa(h,n,h.brushThickness??o):h),{history:u,index:d}=Tt(t.history,t.historyIndex,At({...t,shapes:c,layerBrushSettings:s}));return{...t,brushMode:n,layerBrushSettings:s,shapes:c,history:u,historyIndex:d,isDirty:!0}}function $g(t,e){const{layerIndex:n,deltaX:i,deltaY:r}=e.payload;if(!t.shapes.some(l=>l.zIndex===n*-Ue))return t;const s=t.shapes.map(l=>{if(l.zIndex===n*-Ue){const c=Ai(l),u={...c,points:c.points.map(d=>({x:d.x+i,y:d.y+r,pressure:d.pressure}))};return c.originalPoints&&(u.originalPoints=c.originalPoints.map(d=>({x:d.x+i,y:d.y+r,pressure:d.pressure}))),c.eraserPolygon&&(u.eraserPolygon=c.eraserPolygon.map(d=>({x:d.x+i,y:d.y+r,pressure:d.pressure}))),u}return l}),{history:o,index:a}=Tt(t.history,t.historyIndex,At({...t,shapes:s}));return{...t,shapes:s,history:o,historyIndex:a,isDirty:!0}}function $l(t,e){const{rotation:n,scale:i,dx:r,dy:s,centerX:o,centerY:a}=e,l=Math.sin(n),c=Math.cos(n),u=Ai(t),d=e.scaleX!==void 0||e.scaleY!==void 0,h=d?Math.max(.01,e.scaleX??i):i,f=d?Math.max(.01,e.scaleY??i):i,p=u.type==="text"?nu(u,{rotation:n,scale:i,sx:h,sy:f,nonUniform:d}):{},x=g=>{const y=g.x-o,S=g.y-a,M=(y*c-S*l)*h,b=(y*l+S*c)*f;return{x:M+o+r,y:b+a+s,pressure:g.pressure}},m={...u,...p,points:u.points.map(x)};return u.originalPoints&&(m.originalPoints=u.originalPoints.map(x)),u.eraserPolygon&&(m.eraserPolygon=u.eraserPolygon.map(x)),u.brushThickness!==void 0&&(m.brushThickness=u.brushThickness*(d?Math.sqrt(Math.abs(h*f)):Math.abs(i))),m}function qg(t,e){const{layerIndex:n,transform:i}=e.payload;if(!t.shapes.some(u=>u.zIndex===n*-Ue))return t;const r=t.shapes.map(u=>u.zIndex===n*-Ue?$l(u,i):u),s=kn(r,n,t.layerBrushSettings[n]),o=s?{...t.layerBrushSettings,[n]:s}:t.layerBrushSettings,a=s&&n===t.currentLayerIndex?{currentBrushThickness:s.thickness,brushMode:s.mode}:{},{history:l,index:c}=Tt(t.history,t.historyIndex,At({...t,shapes:r,layerBrushSettings:o}));return{...t,shapes:r,layerBrushSettings:o,...a,history:l,historyIndex:c,isDirty:!0}}function Hf(t,e,n,i){const r=Ai(t),s=l=>e==="horizontal"?{...l,x:2*n-l.x}:{...l,y:2*i-l.y},o=r.type==="text"?p0(r,e):{},a={...r,...o,points:r.points.map(s)};return r.inkSeed!==void 0&&(r.inkMirrored?delete a.inkMirrored:a.inkMirrored=!0),r.originalPoints&&(a.originalPoints=r.originalPoints.map(s)),r.eraserPolygon&&(a.eraserPolygon=r.eraserPolygon.map(s)),a}function Zg(t,e){const{layerIndex:n,direction:i,centerX:r,centerY:s}=e.payload,o=n*-Ue,a=t.shapes.map(u=>u.zIndex===o?Hf(u,i,r,s):u),{history:l,index:c}=Tt(t.history,t.historyIndex,At({...t,shapes:a}));return{...t,shapes:a,history:l,historyIndex:c,isDirty:!0}}function Gf(t,e){return t.isAnimationMode&&!t.locked3DLayers.includes(Math.round(Math.abs(e/Ue)))?1:pn/(pn+e+t.currentLayerIndex*Ue)}const Vf=(t,e)=>({...t,centerX:t.centerX/e,centerY:t.centerY/e,dx:t.dx/e,dy:t.dy/e});function Wf(t,e,n,i=1){if(t.shapes.length===0)return t;const r=new Map,s=x=>{let m=r.get(x);return m===void 0&&r.set(x,m=Gf(t,x)),m},o=t.shapes.map(x=>e(x,s(x.zIndex))),a={...t.layerBrushSettings};for(let x=0;x<t.totalLayers;x++){if(!Zu(o,x))continue;const m=a[x],g=kn(o,x,m&&{...m,thickness:m.thickness*i});g&&(a[x]=g)}const l=Zu(o,t.currentLayerIndex)?a[t.currentLayerIndex]:void 0,c=t.pointOfInterest,u=c&&{...c,...n(c.x,c.y,s(c.z))},d={...t,shapes:o,layerBrushSettings:a,pointOfInterest:u,isDirty:!0,...l?{currentBrushThickness:l.thickness,brushMode:l.mode}:{}},h=At(d);c&&(h.poiChange={before:c,after:u});const{history:f,index:p}=Tt(t.history,t.historyIndex,h);return{...d,history:f,historyIndex:p}}function Kg(t,e){const n=e.payload,i=new Map,r=a=>{let l=i.get(a);return l||i.set(a,l=Vf(n,a)),l},o=n.scaleX!==void 0||n.scaleY!==void 0?Math.sqrt(Math.abs(Math.max(.01,n.scaleX??n.scale)*Math.max(.01,n.scaleY??n.scale))):Math.abs(n.scale);return Wf(t,(a,l)=>$l(a,r(l)),(a,l,c)=>{const[u]=$l({id:"",points:[{x:a,y:l}],color:"",zIndex:0},r(c)).points;return{x:u.x,y:u.y}},o)}function jg(t,e){const{direction:n,centerX:i,centerY:r}=e.payload;return Wf(t,(s,o)=>Hf(s,n,i/o,r/o),(s,o,a)=>n==="horizontal"?{x:2*i/a-s,y:o}:{x:s,y:2*r/a-o})}function Jg(t,e){return{...t,moveAllLayers:e.payload,isLayerSelected:!0}}function Qg(t,e){return e.moveAllLayers?e.tool==="move"&&e.currentLayerIndex===t.currentLayerIndex&&e.totalLayers===t.totalLayers&&e.projectMeta.projectId===t.projectMeta.projectId?e:{...e,moveAllLayers:!1}:e}function e1(t,e){const{fromIndex:n,toIndex:i}=e.payload;if(n===i)return t;const r=n*-Ue,s=i*-Ue,o=t.shapes.map(v=>v.zIndex===r?{...v,zIndex:s}:v.zIndex===s?{...v,zIndex:r}:v),a=t.hiddenLayers.map(v=>v===n?i:v===i?n:v),l=t.locked3DLayers.map(v=>v===n?i:v===i?n:v),c={...t.layerRenderModes},u=c[n],d=c[i];c[n]=d,c[i]=u;const h={...t.layerGradParams},f=h[n],p=h[i];h[n]=p,h[i]=f;const x={...t.layerBrushSettings},m=x[n],g=x[i];x[n]=g,x[i]=m;let y=t.currentLayerIndex;t.currentLayerIndex===n?y=i:t.currentLayerIndex===i&&(y=n);const S={...t,shapes:o,currentLayerIndex:y,camera:{...t.camera,z:y*-Ue,rotation:0},hiddenLayers:a,locked3DLayers:l,layerRenderModes:c,layerGradParams:h,layerBrushSettings:x},{history:M,index:b}=Tt(t.history,t.historyIndex,At(S));return{...S,history:M,historyIndex:b,isDirty:!0}}function t1(t,e){const{fromIndex:n,toIndex:i}=e.payload;if(n===i||n<0||n>=t.totalLayers||i<0||i>=t.totalLayers)return t;const r=y=>{if(y===n)return i;if(n<i){if(y>n&&y<=i)return y-1}else if(y>=i&&y<n)return y+1;return y},s=t.shapes.map(y=>{const S=Math.round(y.zIndex/-Ue),M=r(S);return M===S?y:{...y,zIndex:M*-Ue}}),o=t.hiddenLayers.map(r),a=t.locked3DLayers.map(r),l=y=>{const S={};for(let M=0;M<t.totalLayers;M++)y[M]!==void 0&&(S[r(M)]=y[M]);return S},c=l(t.layerRenderModes),u=l(t.layerGradParams),d=l(t.layerBrushSettings),h=r(t.currentLayerIndex),f=t.postProcessing.focusTargetLayer,p=typeof f=="number"&&f>=0?r(f):f,x={...t,shapes:s,hiddenLayers:o,locked3DLayers:a,layerRenderModes:c,layerGradParams:u,layerBrushSettings:d,currentLayerIndex:h,camera:{...t.camera,z:h*-Ue,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:p}},{history:m,index:g}=Tt(t.history,t.historyIndex,At(x));return{...x,history:m,historyIndex:g,isDirty:!0}}function n1(t,e){const n=e.payload;if(t.totalLayers>=ns)return t;const i=n*-Ue,r=n+1,s=r*-Ue,o=t.shapes.map(M=>M.zIndex<=s?{...M,zIndex:M.zIndex-Ue}:M),a=t.shapes.filter(M=>M.zIndex===i),l=Date.now(),c=a.map(M=>({...M,id:Date.now()+Math.random().toString(),zIndex:s,t:l})),u=t.hiddenLayers.map(M=>M>=r?M+1:M),d=t.locked3DLayers.map(M=>M>=r?M+1:M),h={...t.layerRenderModes},f={...t.layerGradParams},p={...t.layerBrushSettings};for(let M=t.totalLayers-1;M>=r;M--)h[M+1]=h[M],f[M+1]=f[M],p[M+1]=p[M];h[r]=h[n],f[r]=f[n],p[r]=p[n]?{...p[n]}:{thickness:t.currentBrushThickness,mode:t.brushMode};const x=p[r];let m=t.paletteApplyToAllSnapshot;if(t.paletteApplyToAllActive&&t.paletteApplyToAllSnapshot){const M={...t.paletteApplyToAllSnapshot.layerRenderModes},b={...t.paletteApplyToAllSnapshot.layerGradParams};for(let v=t.totalLayers-1;v>=r;v--)M[v+1]=M[v],b[v+1]=b[v];M[r]=M[n],b[r]=b[n]?{...b[n]}:{...Wt},m={layerRenderModes:M,layerGradParams:b}}const g={...t,shapes:[...o,...c],totalLayers:t.totalLayers+1,currentLayerIndex:r,camera:{...t.camera,z:r*-Ue,rotation:0},postProcessing:{...t.postProcessing,focusTargetLayer:iu(t.postProcessing.focusTargetLayer,r,1)},hiddenLayers:u,locked3DLayers:d,layerRenderModes:h,layerGradParams:f,layerBrushSettings:p,paletteApplyToAllSnapshot:m,paletteMode:h[r]||"flat",currentBrushThickness:x.thickness,brushMode:x.mode},{history:y,index:S}=Tt(t.history,t.historyIndex,At(g));return{...g,history:y,historyIndex:S,isDirty:!0}}function i1(t,e){if(Xt("click"),t.paletteApplyToAllActive){const a={};for(let d=0;d<t.totalLayers;d++)a[d]=e.payload;const l={...t,paletteMode:e.payload,layerRenderModes:a,isDirty:!0};if(t.shapes.length===0)return{...l,history:qi(t.history,t.historyIndex,{layerRenderModes:a})};const{history:c,index:u}=Tt(t.history,t.historyIndex,At(l));return{...l,history:c,historyIndex:u}}const n={...t.layerRenderModes,[t.currentLayerIndex]:e.payload},i={...t,paletteMode:e.payload,layerRenderModes:n,isDirty:!0};if(!t.shapes.some(a=>a.zIndex===t.currentLayerIndex*-Ue))return{...i,history:qi(t.history,t.historyIndex,{layerRenderModes:n})};const{history:s,index:o}=Tt(t.history,t.historyIndex,At(i));return{...i,history:s,historyIndex:o}}function r1(t,e){const n=t.layerGradParams[t.currentLayerIndex]||Wt;if(t.paletteApplyToAllActive){const i={};for(let r=0;r<t.totalLayers;r++)i[r]={...t.layerGradParams[r]||Wt,angle:e.payload};return{...t,layerGradParams:i,gradParamsPendingCommit:!0}}return{...t,gradParamsPendingCommit:!0,layerGradParams:{...t.layerGradParams,[t.currentLayerIndex]:{...n,angle:e.payload}}}}function s1(t,e){const n=t.layerGradParams[t.currentLayerIndex]||Wt;if(t.paletteApplyToAllActive){const i={};for(let r=0;r<t.totalLayers;r++)i[r]={...t.layerGradParams[r]||Wt,intensity:e.payload};return{...t,layerGradParams:i,gradParamsPendingCommit:!0}}return{...t,gradParamsPendingCommit:!0,layerGradParams:{...t.layerGradParams,[t.currentLayerIndex]:{...n,intensity:e.payload}}}}function o1(t,e){const n=t.layerGradParams[t.currentLayerIndex]||Wt;let i;if(t.paletteApplyToAllActive){i={};for(let r=0;r<t.totalLayers;r++)i[r]={...t.layerGradParams[r]||Wt,gradType:e.payload}}else i={...t.layerGradParams,[t.currentLayerIndex]:{...n,gradType:e.payload}};return{...t,layerGradParams:i,history:qi(t.history,t.historyIndex,{layerGradParams:i})}}function a1(t){if(!t.gradParamsPendingCommit)return t;if(t.paletteApplyToAllActive?t.shapes.length>0:t.shapes.some(n=>n.zIndex===t.currentLayerIndex*-Ue)){const{history:n,index:i}=Tt(t.history,t.historyIndex,At(t));return{...t,gradParamsPendingCommit:!1,history:n,historyIndex:i,isDirty:!0}}return{...t,gradParamsPendingCommit:!1,history:qi(t.history,t.historyIndex,{layerGradParams:t.layerGradParams}),isDirty:!0}}function l1(t,e){Xt("click");const n=e.payload;if(n===t.activePaletteId)return t;const i=n==="alternative"?Ia:Ks,r=t.palette;let s=!1;const o=t.shapes.map(c=>{const u=r.indexOf(c.color);return u!==-1&&u<i.length&&i[u]!==c.color?(s=!0,{...c,color:i[u]}):c});if(!s)return{...t,activePaletteId:n,palette:i,history:qi(t.history,t.historyIndex,{activePaletteId:n}),isDirty:!0};const{history:a,index:l}=Tt(t.history,t.historyIndex,At({...t,shapes:o,activePaletteId:n}));return{...t,activePaletteId:n,palette:i,shapes:o,history:a,historyIndex:l,isDirty:!0}}function c1(t){if(Xt("click"),t.paletteApplyToAllActive){const e=t.paletteApplyToAllSnapshot,n={...e.layerRenderModes,[t.currentLayerIndex]:t.layerRenderModes[t.currentLayerIndex]},i={...e.layerGradParams,[t.currentLayerIndex]:t.layerGradParams[t.currentLayerIndex]};return{...t,paletteApplyToAllActive:!1,paletteApplyToAllSnapshot:null,layerRenderModes:n,layerGradParams:i,paletteMode:t.layerRenderModes[t.currentLayerIndex]??"flat",isDirty:!0}}else{const e=t.layerRenderModes[t.currentLayerIndex]??"flat",n=t.layerGradParams[t.currentLayerIndex]??Wt,i={},r={};for(let s=0;s<t.totalLayers;s++)i[s]=e,r[s]={...n};return{...t,paletteApplyToAllActive:!0,paletteApplyToAllSnapshot:{layerRenderModes:{...t.layerRenderModes},layerGradParams:{...t.layerGradParams}},layerRenderModes:i,layerGradParams:r,isDirty:!0}}}function u1(t,e){return{...t,currentColorIndex:e.payload}}function h1(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,[e.payload.fx]:e.payload.value}}}function d1(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,particleType:e.payload}}}function f1(t,e){Xt("click");const n=!t.postProcessingEnabled[e.payload];return{...t,isDirty:!0,postProcessingEnabled:{...t.postProcessingEnabled,[e.payload]:n},postProcessingSnapshot:null,fxMasterEnabled:!0}}function p1(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,superRiso:Y0(t.postProcessing.superRiso,e.payload)}}}function m1(t,e){return{...t,isDirty:!0,postProcessing:{...t.postProcessing,superRiso:$0(t.postProcessing.superRiso,e.payload)}}}function g1(t){Xt("click");const e=t.postProcessingEnabled;if(Object.values(e).some(i=>i)&&t.postProcessingSnapshot===null){const i=Object.fromEntries(Object.keys(e).map(r=>[r,!1]));return{...t,isDirty:!0,postProcessingSnapshot:{...e},postProcessingEnabled:i,fxMasterEnabled:!1}}else return t.postProcessingSnapshot!==null?{...t,isDirty:!0,postProcessingEnabled:t.postProcessingSnapshot,postProcessingSnapshot:null,fxMasterEnabled:Object.values(t.postProcessingSnapshot).some(i=>i)}:t}function _1(t){if(!t.isAnimationMode)return{...t,isAnimationMode:!0,layerIndexBeforeAnimation:t.currentLayerIndex};{const n=t.layerIndexBeforeAnimation,i=n!=null&&n>=0&&n<t.totalLayers?n:t.currentLayerIndex;return{...t,isAnimationMode:!1,isAnimationPlaying:!1,currentLayerIndex:i,layerIndexBeforeAnimation:null}}}function x1(t,e){return{...t,isAnimationPlaying:e.payload}}function y1(t,e){return{...t,animationFramerate:e.payload}}function M1(t,e){return{...t,animationExportLoops:e.payload}}function v1(t,e){return{...t,gifExportScale:e.payload}}function S1(t){return{...t,isOnionSkinEnabled:!t.isOnionSkinEnabled}}function E1(t){return{...t,isAnimationFlatZ:!t.isAnimationFlatZ}}function b1(t){const e=tu(t);if(e.length===0)return t;const n=e.indexOf(t.currentLayerIndex);if(t.animationPlaybackMode!=="pingpong"||e.length<2){const a=n===-1?e[0]:e[(n+1)%e.length];return{...t,currentLayerIndex:a}}const i=t.animationDirection;let s=(n===-1?0:n)+i,o=i;return s>=e.length?(o=-1,s=e.length-2):s<0&&(o=1,s=1),{...t,currentLayerIndex:e[s],animationDirection:o}}function w1(t,e){const n=e.payload,i=tu(t);if(i.length===0)return t;const r=i.indexOf(t.currentLayerIndex),s=r===-1?n>0?0:i.length-1:(r+n+i.length)%i.length,o=i[s],a=o*-Ue,l=t.shapes.some(u=>u.zIndex===a),c=kn(t.shapes,o,t.layerBrushSettings[o])||{thickness:t.currentBrushThickness,mode:t.brushMode};return{...t,currentLayerIndex:o,camera:{...t.camera,z:a,rotation:0},isDrawInside:l?t.isDrawInside:!1,isDrawBehind:l?t.isDrawBehind:!1,paletteMode:t.layerRenderModes[o]||"flat",currentBrushThickness:c.thickness,brushMode:c.mode}}function T1(t){return{...t,animationPlaybackMode:t.animationPlaybackMode==="loop"?"pingpong":"loop",animationDirection:1}}function A1(t,e){return{...t,textSession:{isActive:!0,x:e.payload.x,y:e.payload.y,content:"",font:"noir",align:"left"}}}function R1(t,e){return{...t,textSession:{...t.textSession,...e.payload}}}function C1(t){if(!t.textSession.isActive||!t.textSession.content.trim())return{...t,textSession:{...t.textSession,isActive:!1}};const e={id:Date.now().toString(),type:"text",points:[{x:t.textSession.x,y:t.textSession.y}],color:t.palette[t.currentColorIndex],zIndex:t.currentLayerIndex*-Ue,text:t.textSession.content,font:t.textSession.font,align:t.textSession.align,fontSize:40,rotation:0,isDrawInside:!1,isDrawBehind:!1,t:Date.now()},n=[...t.shapes,e],{history:i,index:r}=Tt(t.history,t.historyIndex,At({...t,shapes:n}));return{...t,shapes:n,history:i,historyIndex:r,textSession:{...t.textSession,isActive:!1,content:""},isDirty:!0}}function P1(t){return{...t,textSession:{...t.textSession,isActive:!1,content:""}}}function L1(t,e){(t.tool==="blob"||t.tool==="brush")&&Xt("brushStroke");const n=[...t.shapes,Ai({...e.payload,t:Date.now()})],i=At({...t,shapes:n}),{history:r,index:s}=Tt(t.history,t.historyIndex,i);return{...t,shapes:n,layerBrushSettings:i.layerBrushSettings,history:r,historyIndex:s,isDirty:!0}}function I1(t,e){(t.tool==="blob"||t.tool==="brush")&&Xt("brushStroke");const n=Date.now(),i=[...t.shapes,...e.payload.map(a=>Ai({...a,t:n}))],r=At({...t,shapes:i}),{history:s,index:o}=Tt(t.history,t.historyIndex,r);return{...t,shapes:i,layerBrushSettings:r.layerBrushSettings,history:s,historyIndex:o,isDirty:!0}}function D1(t,e){(t.tool==="blob"||t.tool==="brush")&&Xt("brushStroke");const n=Date.now(),i=[...t.shapes,...e.payload.hand.map(c=>Ai({...c,t:n}))],r=Tt(t.history,t.historyIndex,At({...t,shapes:i})),s=[...t.shapes,...e.payload.shape.map(c=>Ai({...c,t:n}))],o=At({...t,shapes:s}),{history:a,index:l}=Tt(r.history,r.index,o);return{...t,shapes:s,layerBrushSettings:o.layerBrushSettings,history:a,historyIndex:l,isDirty:!0}}function N1(t,e){const n=new Map(e.payload.map(a=>[a.id,a]));if(!t.shapes.some(a=>n.has(a.id)))return t;const i=t.shapes.map(a=>{const l=n.get(a.id);return l?{...a,points:l.points,originalPoints:l.originalPoints}:a}),r=At({...t,shapes:i}),{history:s,index:o}=Tt(t.history,t.historyIndex,r);return{...t,shapes:i,layerBrushSettings:r.layerBrushSettings,history:s,historyIndex:o,isDirty:!0}}const O1=(t,e)=>t===e||!!t&&!!e&&t.type===e.type&&t.orientation===e.orientation&&t.rect.x===e.rect.x&&t.rect.y===e.rect.y&&t.rect.w===e.rect.w&&t.rect.h===e.rect.h;function F1(t,e){return{...t,drawingZoom:e.payload.zoom,drawingPan:e.payload.pan||t.drawingPan}}function U1(t,e){return{...t,flatFrameView:e.payload.view,flatCamera:null,drawingZoom:e.payload.zoom,drawingPan:e.payload.pan}}function Xf(t){const e=t.flatFrameView;return e&&!Ri(t)?{...t,drawingZoom:e.zoom,drawingPan:e.pan,flatFrameView:null,flatCamera:{zoom:t.drawingZoom,pan:t.drawingPan}}:t}function k1(t){if(Oa(t)){if(!Ri(t)||!t.flatFrameView)return t;const i=cg(t,t.flatFrameView);return{...t,drawingZoom:i.zoom,drawingPan:i.pan}}const{w:e,h:n}=t.viewportSize;if(t.format&&e>0&&n>0){const i=Ri(t)?au(t).z:t.camera.z,r=sg(Na(t.format,i,t.isAnimationMode),e,n);return{...t,drawingZoom:r.zoom,drawingPan:r.pan}}return{...t,drawingZoom:1,drawingPan:{x:0,y:0}}}function B1(t,e){return{...t,format:e.payload,isDirty:!0}}function z1(t,e){const{before:n,after:i}=e.payload;if(O1(n,i))return t;const r={...At(t),formatChange:{before:n,after:i,mode:t.mode}},{history:s,index:o}=Tt(t.history,t.historyIndex,r);return{...t,format:i,history:s,historyIndex:o,isDirty:!0}}function H1(t,e){return t.viewportSize.w===e.payload.w&&t.viewportSize.h===e.payload.h?t:{...t,viewportSize:e.payload}}function G1(t){return{...t,shouldFitToView:!1}}function V1(t){const e=!t.gridEnabled;try{window.localStorage.setItem("diorame-grid-enabled",String(e))}catch{}return{...t,gridEnabled:e}}function W1(t,e){Xt("modeSwitch");const n=e.payload!==t.mode?{format:t.otherFormat,otherFormat:t.format}:{};return Xf({...t,...n,mode:e.payload})}function X1(t,e){return{...t,camera:{...t.camera,...e.payload}}}function Y1(t,e){return Xt("click"),Xf({...t,cinematicType:e.payload,isDirty:t.isDirty||e.payload!==t.cinematicType})}function $1(t,e){return{...t,cinematicSpeed:e.payload,isDirty:t.isDirty||e.payload!==t.cinematicSpeed}}function q1(t,e){return{...t,focalLength:e.payload,isDirty:t.isDirty||e.payload!==t.focalLength}}function Z1(t,e){return{...t,viewZoomOffset:e.payload,isDirty:t.isDirty||e.payload!==t.viewZoomOffset}}function K1(t,e){return t.cinemaViewInitialized?t:{...t,cinemaViewInitialized:!0,focalLength:e.payload.focalLength,viewZoomOffset:e.payload.viewZoomOffset,layerSpacingFactor:e.payload.layerSpacingFactor,cinematicType:e.payload.cinematicType}}function j1(t,e){return{...t,layerSpacingFactor:e.payload,isDirty:t.isDirty||e.payload!==t.layerSpacingFactor}}function J1(t){return Xt("click"),{...t,isHandheldEnabled:!t.isHandheldEnabled,isDirty:!0}}function Q1(t,e){return{...t,handheldIntensity:e.payload,isDirty:t.isDirty||e.payload!==t.handheldIntensity}}function e_(t,e){return{...t,pointOfInterest:e.payload,isDirty:!0}}function t_(t,e){return{...t,orbitView:e.payload,isDirty:!0}}function n_(t){return Xt("click"),{...t,pointOfInterest:null,isDirty:t.isDirty||t.pointOfInterest!==null}}function i_(t,e){return Xt("click"),e.payload==="move"?{...t,tool:"move",isLayerSelected:!0,isDrawBehind:!1,isDrawInside:!1,isSymmetryEnabled:!1,isOrganicMode:!1}:{...t,tool:e.payload,isDrawBehind:e.payload==="eraser"?!1:t.isDrawBehind,isDrawInside:e.payload==="eraser"?!1:t.isDrawInside,isOrganicMode:e.payload==="brush"?!1:t.isOrganicMode}}function r_(t,e){return{...t,isDrawing:e.payload}}function s_(t){return{...t,isSymmetryEnabled:!t.isSymmetryEnabled}}function o_(t){if(t.tool==="eraser")return t;const e=!t.isDrawBehind;return{...t,isDrawBehind:e,isDrawInside:e?!1:t.isDrawInside}}function a_(t){if(t.tool==="eraser")return t;const e=!t.isDrawInside;return{...t,isDrawInside:e,isDrawBehind:e?!1:t.isDrawBehind}}function l_(t){return!t.isDrawInside&&!t.isDrawBehind?t:{...t,isDrawInside:!1,isDrawBehind:!1}}function c_(t){return{...t,isOrganicMode:!t.isOrganicMode,blobSmoothing:t.isOrganicMode?t.blobSmoothing:!1}}function u_(t){return{...t,blobSmoothing:!t.blobSmoothing,isOrganicMode:t.blobSmoothing?t.isOrganicMode:!1}}function h_(t){const e=!t.quickShapeEnabled;return Z0(e),{...t,quickShapeEnabled:e}}function d_(t){const e=!t.quickShapePerfect;return j0(e),{...t,quickShapePerfect:e}}function f_(t){return{...t,isWelcomeModalOpen:!t.isWelcomeModalOpen}}function p_(t){return{...t,isOnboardingVisible:!1}}function m_(t,e){return Mg(e.payload),bg(e.payload),{...t,soundsEnabled:e.payload}}function g_(t){return Xt("click"),{...t,isUIHidden:!t.isUIHidden}}function __(t){return Xt("click"),{...t,isDarkMode:!t.isDarkMode,isDirty:!0}}function x_(t,e){return{...t,exportRequest:e.payload,isExporting:!0}}function y_(t){return{...t,exportRequest:null,isExporting:!1}}function M_(t){return{...t,isDirty:!1}}function v_(t,e){return{...t,projectMeta:e.payload,isDirty:!1}}function S_(t,e){return{...t,projectName:e.payload,isDirty:t.isDirty||e.payload!==t.projectName}}function E_(t,e){return{...t,projectName:e.payload.projectName,projectMeta:Js(t.projectMeta.projectId),isDirty:!0}}function b_(t){return{...t,projectMeta:Js(),cinemaViewInitialized:!1,shapes:[],history:[{shapes:[],totalLayers:1,layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},activePaletteId:t.activePaletteId}],historyIndex:0,currentLayerIndex:0,totalLayers:1,camera:{x:0,y:0,z:0,rotation:0},exportRequest:null,isExporting:!1,hiddenLayers:[],locked3DLayers:[],isLayerSelected:!0,moveAllLayers:!1,drawingZoom:1,drawingPan:{x:0,y:0},flatFrameView:null,flatCamera:null,layerRenderModes:{},layerGradParams:{},layerBrushSettings:{},paletteMode:"flat",focalLength:Ft.focalLength,viewZoomOffset:Ft.viewZoomOffset,layerSpacingFactor:Ft.layerSpacingFactor,cinematicSpeed:Ft.cinematicSpeed,isHandheldEnabled:Ft.isHandheldEnabled,handheldIntensity:Ft.handheldIntensity,cinematicType:Ft.cinematicType,orbitView:null,postProcessing:Ft.postProcessing,postProcessingEnabled:Ft.postProcessingEnabled,fxMasterEnabled:Ft.fxMasterEnabled,postProcessingSnapshot:null,paletteApplyToAllActive:!1,paletteApplyToAllSnapshot:null,format:null,otherFormat:null,images:{},isDirty:!1}}function w_(t,e){return Qg(t,T_(t,e))}function T_(t,e){switch(e.type){case"TOGGLE_WELCOME_MODAL":return f_(t);case"MARK_CLEAN":return M_(t);case"PROJECT_SAVED":return v_(t,e);case"DUPLICATE_PROJECT":return E_(t,e);case"SET_SOUNDS_ENABLED":return m_(t,e);case"TOGGLE_UI":return g_(t);case"SET_DRAWING_ACTIVE":return r_(t,e);case"TOGGLE_SYMMETRY":return s_(t);case"TOGGLE_GRID":return V1(t);case"TOGGLE_DRAW_BEHIND":return o_(t);case"TOGGLE_DRAW_INSIDE":return a_(t);case"CLEAR_DRAW_MODES":return l_(t);case"TOGGLE_ORGANIC_MODE":return c_(t);case"TOGGLE_BLOB_SMOOTHING":return u_(t);case"TOGGLE_QUICKSHAPE":return h_(t);case"TOGGLE_QUICKSHAPE_PERFECT":return d_(t);case"SET_PALETTE_MODE":return i1(t,e);case"SET_PALETTE_GRADIENT_ANGLE":return r1(t,e);case"SET_PALETTE_GRADIENT_INTENSITY":return s1(t,e);case"SET_PALETTE_GRADIENT_TYPE":return o1(t,e);case"COMMIT_PALETTE_GRADIENT":return a1(t);case"RESET_DRAWING_VIEW":return k1(t);case"SET_FLAT_FRAME_VIEW":return U1(t,e);case"SET_FORMAT":return B1(t,e);case"COMMIT_FORMAT_EDIT":return z1(t,e);case"SET_VIEWPORT_SIZE":return H1(t,e);case"ADD_SHAPE":return L1(t,e);case"ADD_SHAPES":return I1(t,e);case"ADD_QUICKSHAPE":return D1(t,e);case"PERFECT_QUICKSHAPE":return N1(t,e);case"UNDO":return T0(t);case"REDO":return A0(t);case"SET_MODE":return W1(t,e);case"SET_TOOL":return i_(t,e);case"SET_CINEMATIC_TYPE":return Y1(t,e);case"SET_COLOR_INDEX":return u1(t,e);case"UPDATE_CAMERA":return X1(t,e);case"NEXT_LAYER":return wg(t);case"PREV_LAYER":return Tg(t);case"ADD_LAYER":return kf(t);case"ADD_IMAGE":return Dg(t,e);case"ADD_IMAGES":return Ng(t,e);case"REPLACE_IMAGE":return Og(t,e);case"SET_LAYER_SELECTED":return Ag(t,e);case"SET_CURRENT_LAYER":return Rg(t,e);case"SET_FOCAL_LENGTH":return q1(t,e);case"SET_VIEW_ZOOM_OFFSET":return Z1(t,e);case"INIT_CINEMA_VIEW":return K1(t,e);case"SET_DRAWING_ZOOM":return F1(t,e);case"TOGGLE_DARK_MODE":return __(t);case"SET_FX_INTENSITY":return h1(t,e);case"SET_PARTICLE_TYPE":return d1(t,e);case"TOGGLE_FX":return f1(t,e);case"SET_SUPER_RISO":return p1(t,e);case"APPLY_SUPER_RISO_STYLE":return m1(t,e);case"TOGGLE_FX_MASTER":return g1(t);case"TOGGLE_PALETTE_APPLY_TO_ALL":return c1(t);case"REQUEST_EXPORT":return x_(t,e);case"FINISH_EXPORT":return y_(t);case"CLEAR_CANVAS":return b_(t);case"LOAD_PROJECT":return zg(t,e);case"COMPLETE_FIT_TO_VIEW":return G1(t);case"TOGGLE_LAYER_VISIBILITY":return Pg(t,e);case"TOGGLE_3D_LOCK":return Lg(t,e);case"MOVE_LAYER":return $g(t,e);case"TRANSFORM_LAYER":return qg(t,e);case"FLIP_LAYER":return Zg(t,e);case"TRANSFORM_ALL_LAYERS":return Kg(t,e);case"FLIP_ALL_LAYERS":return jg(t,e);case"SET_MOVE_ALL_LAYERS":return Jg(t,e);case"DELETE_CURRENT_LAYER":return Cg(t);case"MERGE_LAYER_DOWN":return w0(t,n=>Tt(t.history,t.historyIndex,At(n)));case"START_TEXT_SESSION":return A1(t,e);case"UPDATE_TEXT_SESSION":return R1(t,e);case"COMMIT_TEXT_SESSION":return C1(t);case"CANCEL_TEXT_SESSION":return P1(t);case"SET_POINT_OF_INTEREST":return e_(t,e);case"SET_ORBIT_VIEW":return t_(t,e);case"CLEAR_POINT_OF_INTEREST":return n_(t);case"SET_CINEMATIC_SPEED":return $1(t,e);case"SET_BRUSH_THICKNESS":return Hg(t,e);case"SET_BRUSH_THICKNESS_PREVIEW":return Gg(t,e);case"COMMIT_BRUSH_THICKNESS":return Xg(t);case"SCALE_LAYER_THICKNESS_PREVIEW":return Vg(t,e);case"SET_BRUSH_SCALE_PROPORTIONAL":return Wg(t,e);case"TOGGLE_HANDHELD":return J1(t);case"SET_HANDHELD_INTENSITY":return Q1(t,e);case"SET_BRUSH_MODE":return Yg(t,e);case"SET_LAYER_SPACING_FACTOR":return j1(t,e);case"SET_PROJECT_NAME":return S_(t,e);case"REORDER_LAYERS":return e1(t,e);case"MOVE_LAYER_TO":return t1(t,e);case"DUPLICATE_LAYER":return n1(t,e);case"DISMISS_ONBOARDING":return p_(t);case"SET_ACTIVE_PALETTE":return l1(t,e);case"TOGGLE_ANIMATION_MODE":return _1(t);case"SET_ANIMATION_PLAYING":return x1(t,e);case"SET_ANIMATION_FRAMERATE":return y1(t,e);case"SET_ANIMATION_EXPORT_LOOPS":return M1(t,e);case"SET_GIF_EXPORT_SCALE":return v1(t,e);case"TOGGLE_ONION_SKIN":return S1(t);case"TOGGLE_ANIMATION_FLAT_Z":return E1(t);case"ADVANCE_ANIMATION_FRAME":return b1(t);case"STEP_ANIMATION_FRAME":return w1(t,e);case"TOGGLE_ANIMATION_PLAYBACK_MODE":return T1(t);default:return t}}const Yf={pharma:{family:'"Inter", sans-serif',weight:"bold",letterSpacingEm:0},noir:{family:'"Courier Prime", monospace',weight:"bold",letterSpacingEm:0},mansion:{family:'"Cinzel", serif',weight:"bold",letterSpacingEm:0},comic:{family:'"Bangers", system-ui',weight:"normal",letterSpacingEm:.05},dungeons:{family:'"Inknut Antiqua", serif',weight:"bold",letterSpacingEm:-.04}},A_=1.2,$f=t=>typeof t=="string"&&Object.prototype.hasOwnProperty.call(Yf,t)?t:"pharma",lu=(t,e)=>{const n=$f(t.font),i=Yf[n],r=(t.text||"").split(`
`),s=e*A_,o=r.length*s,a=-(o/2)+s/2;return{fontKey:n,spec:i,font:`${i.weight} ${e}px ${i.family}`,letterSpacing:i.letterSpacingEm?`${i.letterSpacingEm}em`:"0px",align:t.align||"left",lines:r.map((l,c)=>({text:l,y:a+c*s})),totalHeight:o}};let R_=null;const C_=()=>R_??=document.createElement("canvas").getContext("2d"),P_=(t,e=t.fontSize||40,n=C_())=>{const i=lu(t,e);n.font=i.font,n.letterSpacing=i.letterSpacing,n.textAlign=i.align,n.textBaseline="middle";let r=0,s=null;for(const l of i.lines){const c=n.measureText(l.text);if(r=Math.max(r,c.width),!l.text.trim())continue;const u={x0:-c.actualBoundingBoxLeft,x1:c.actualBoundingBoxRight,y0:l.y-c.actualBoundingBoxAscent,y1:l.y+c.actualBoundingBoxDescent};s=s?{x0:Math.min(s.x0,u.x0),x1:Math.max(s.x1,u.x1),y0:Math.min(s.y0,u.y0),y1:Math.max(s.y1,u.y1)}:u}const o=i.align==="center"?-r/2:i.align==="right"?-r:0,a={x0:o,x1:o+r,y0:-i.totalHeight/2,y1:i.totalHeight/2};return{layout:i,block:a,ink:s??a}},L_=(t,e,[n,i,r,s])=>[[t.x0,t.y0],[t.x1,t.y0],[t.x1,t.y1],[t.x0,t.y1]].map(([o,a])=>({x:e.x+o*n+a*r,y:e.y+o*i+a*s})),I_=[],D_=(t,e)=>{const n=I_[t]??=document.createElement("canvas").getContext("2d"),i=n.canvas;return i.width!==e.width||i.height!==e.height?(i.width=e.width,i.height=e.height):(n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,i.width,i.height),n.globalAlpha=1,n.globalCompositeOperation="source-over"),n},cu=(t,e,n,i=0,r=0,s=e.length)=>{let o=r;for(;o<s;){const a=e[o].group?.[i];if(a===void 0){n(t,e[o]),o++;continue}let l=o+1;for(;l<s&&e[l].group?.[i]===a;)l++;const c=D_(i,t.canvas);cu(c,e,n,i+1,o,l),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.drawImage(c.canvas,0,0),o=l}},N_=80,O_=4,F_=12,U_=.3,k_=.25,B_=4;function qf(t,e,n,i,r=0,s=0,o){const a=e.image?.id,l=a?i?t0(a,i[a]):n0(a):null;if(!l||n.length<4)return!1;const c=l.naturalWidth,u=l.naturalHeight;t.save(),t.globalCompositeOperation=e.isDrawBehind?"destination-over":e.isDrawInside?"source-atop":"source-over",t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high";const d=o&&o.world.length>=4?z_(n,o):0;if(o&&d>k_){const h=Math.max(Math.hypot(n[2].x-n[0].x,n[2].y-n[0].y),Math.hypot(n[3].x-n[1].x,n[3].y-n[1].y)),f=Math.max(Math.ceil(h/N_),Math.ceil(Math.sqrt(d/U_)));G_(t,l,c,u,o,r,s,Math.min(F_,Math.max(O_,f)),h/Math.hypot(c,u),h)}else{const[h,f,p,x]=n,m=(f.x-h.x+(p.x-x.x))/2,g=(f.y-h.y+(p.y-x.y))/2,y=(x.x-h.x+(p.x-f.x))/2,S=(x.y-h.y+(p.y-f.y))/2,M=(h.x+f.x+p.x+x.x)/4+r,b=(h.y+f.y+p.y+x.y)/4+s;t.transform(m/c,g/c,y/u,S/u,M-m/2-y/2,b-g/2-S/2),t.drawImage(l,0,0,c,u)}return t.restore(),!0}function z_(t,e){const n=e.world,i=[[0,1],[1,2],[2,3],[3,0],[0,2]];let r=0;for(const[s,o]of i){const a=e.project((n[s].x+n[o].x)/2,(n[s].y+n[o].y)/2),l=(t[s].x+t[o].x)/2,c=(t[s].y+t[o].y)/2;r=Math.max(r,Math.abs(a.x-l),Math.abs(a.y-c))}return r}const hh=new WeakMap;function H_(t,e){let n=1,i=t,r=0;for(;e<n/2&&Math.min(t.naturalWidth,t.naturalHeight)*n/2>=16;){let s=hh.get(t);if(s||(s=[],hh.set(t,s)),!s[r]){const o=r===0?t:s[r-1],a=document.createElement("canvas");a.width=Math.max(1,Math.round(t.naturalWidth*n/2)),a.height=Math.max(1,Math.round(t.naturalHeight*n/2));const l=a.getContext("2d");if(!l)break;l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high",l.drawImage(o,0,0,a.width,a.height),s[r]=a}i=s[r],n/=2,r++}return{src:i,f:i===t?1:i.width/t.naturalWidth}}let Yt=new Float64Array(0),Ut=new Float64Array(0),Lr=new Int32Array(0),ys=new Int32Array(0);function G_(t,e,n,i,r,s,o,a,l,c){const{src:u,f:d}=H_(e,l),h=u===e?n:u.width,f=u===e?i:u.height,p=Math.ceil(2/Math.max(.001,l/d))+1,[x,m,,g]=r.world,y=m.x-x.x,S=m.y-x.y,M=g.x-x.x,b=g.y-x.y,v=t.getTransform(),_=a+3;Yt.length<_*_&&(Yt=new Float64Array(_*_),Ut=new Float64Array(_*_));const w=Math.min(1,B_*a*Math.SQRT2/Math.max(1,c));for(let D=-1;D<=a+1;D++)for(let I=-1;I<=a+1;I++){const U=(I<0?-w:I>a?a+w:I)/a,F=(D<0?-w:D>a?a+w:D)/a,W=r.project(x.x+y*U+M*F,x.y+S*U+b*F),G=W.x+s,Y=W.y+o,se=(D+1)*_+I+1;Yt[se]=v.a*G+v.c*Y+v.e,Ut[se]=v.b*G+v.d*Y+v.f}const A=t.canvas.height,C=t.canvas.width,L=h/a,O=f/a;Lr.length<A&&(Lr=new Int32Array(A),ys=new Int32Array(A));const P=(D,I)=>(I+1)*_+D+1;for(let D=0;D<a;D++)for(let I=0;I<a;I++){const U=P(I,D),F=U+1,W=U+_,G=W+1,Y=I*L,se=D*O;t.save(),t.setTransform(1,0,0,1,0,0),t.beginPath();let ne=ma(t,U,F,W,A,C);D===0&&(ne=mi(t,P(I,-1),_,A,C)||ne),I===0&&(ne=mi(t,P(-1,D),_,A,C)||ne),I===0&&D===0&&(ne=mi(t,P(-1,-1),_,A,C)||ne),D===0&&I===a-1&&(ne=mi(t,P(a,-1),_,A,C)||ne),I===0&&D===a-1&&(ne=mi(t,P(-1,a),_,A,C)||ne),ne&&dh(t,u,h,f,p,Y,se,Y+L,se,Y,se+O,U,F,W,Y,se,L,O),t.restore(),t.save(),t.setTransform(1,0,0,1,0,0),t.beginPath(),ne=ma(t,G,W,F,A,C),I===a-1&&(ne=mi(t,P(a,D),_,A,C)||ne),D===a-1&&(ne=mi(t,P(I,a),_,A,C)||ne),I===a-1&&D===a-1&&(ne=mi(t,P(a,a),_,A,C)||ne),ne&&dh(t,u,h,f,p,Y+L,se+O,Y,se+O,Y+L,se,G,W,F,Y,se,L,O),t.restore()}}function mi(t,e,n,i,r){const s=e+1,o=e+n,a=o+1,l=ma(t,e,s,o,i,r);return ma(t,a,o,s,i,r)||l}function qa(t,e,n){if(Ut[t]>Ut[e]||Ut[t]===Ut[e]&&Yt[t]>Yt[e]){const i=t;t=e,e=i}return Yt[t]+(n-Ut[t])*(Yt[e]-Yt[t])/(Ut[e]-Ut[t])}function ma(t,e,n,i,r,s){if(Math.max(Yt[e],Yt[n],Yt[i])<0||Math.min(Yt[e],Yt[n],Yt[i])>s)return!1;let o=e,a=n,l=i,c;Ut[a]<Ut[o]&&(c=o,o=a,a=c),Ut[l]<Ut[a]&&(c=a,a=l,l=c),Ut[a]<Ut[o]&&(c=o,o=a,a=c);const u=Math.max(0,Math.ceil(Ut[o]-.5)),d=Math.min(r,Math.ceil(Ut[l]-.5));if(!(d>u))return!1;for(let f=u;f<d;f++){const p=f+.5,x=qa(o,l,p),m=p<Ut[a]?qa(o,a,p):qa(a,l,p),g=Math.ceil(Math.min(x,m)-.5);Lr[f]=g,ys[f]=Math.max(g,Math.ceil(Math.max(x,m)-.5))}let h=Lr[u];t.moveTo(h,u);for(let f=u+1;f<d;f++)Lr[f]!==h&&(t.lineTo(h,f),h=Lr[f],t.lineTo(h,f));t.lineTo(h,d),h=ys[d-1],t.lineTo(h,d);for(let f=d-1;f>u;f--)ys[f-1]!==h&&(t.lineTo(h,f),h=ys[f-1],t.lineTo(h,f));return t.lineTo(h,u),t.closePath(),!0}function dh(t,e,n,i,r,s,o,a,l,c,u,d,h,f,p,x,m,g){t.clip();const y=(a-s)*(u-o)-(c-s)*(l-o);if(y===0)return;const S=Yt[d],M=Ut[d],b=Yt[h],v=Ut[h],_=Yt[f],w=Ut[f],A=((b-S)*(u-o)-(_-S)*(l-o))/y,C=((_-S)*(a-s)-(b-S)*(c-s))/y,L=((v-M)*(u-o)-(w-M)*(l-o))/y,O=((w-M)*(a-s)-(v-M)*(c-s))/y;t.transform(A,L,C,O,S-A*s-C*o,M-L*s-O*o);const P=Math.max(0,Math.floor(p-r)),D=Math.max(0,Math.floor(x-r)),I=Math.min(n,Math.ceil(p+m+r)),U=Math.min(i,Math.ceil(x+g+r));t.drawImage(e,P,D,I-P,U-D,P,D,I-P,U-D)}const fh=(t,e=100)=>{let n=1/0,i=-1/0,r=1/0,s=-1/0;return t.forEach(o=>{if(o.isEraser)return;(o.type==="text"&&o.text&&o.points.length>0?[...o.points,...L_(P_(o).ink,o.points[0],js(o))]:o.points).forEach(l=>{l.x<n&&(n=l.x),l.x>i&&(i=l.x),l.y<r&&(r=l.y),l.y>s&&(s=l.y)})}),n===1/0?null:{minX:n-e,minY:r-e,maxX:i+e,maxY:s+e}},V_=(t,e,n,i,r)=>{const s=e.points.map(o=>({x:(o.x-n)*r,y:(o.y-i)*r}));if(e.type==="text"&&e.text&&s.length>0){const o=lu(e,e.fontSize||40);t.font=o.font,t.letterSpacing=o.letterSpacing,t.fillStyle=e.color,t.textAlign=o.align,t.textBaseline="middle",e.isEraser?t.globalCompositeOperation="destination-out":e.isDrawBehind?t.globalCompositeOperation="destination-over":e.isDrawInside?t.globalCompositeOperation="source-atop":t.globalCompositeOperation="source-over",t.save();const[a,l,c,u]=js(e);t.transform(a*r,l*r,c*r,u*r,s[0].x,s[0].y),o.lines.forEach(d=>{t.fillText(d.text,0,d.y)}),t.restore()}else if(!(e.type==="image"&&qf(t,e,s,null))){if(s.length>0){e.isEraser?(t.globalCompositeOperation="destination-out",t.fillStyle="#000000"):e.isDrawBehind?(t.globalCompositeOperation="destination-over",t.fillStyle=e.color):e.isDrawInside?(t.globalCompositeOperation="source-atop",t.fillStyle=e.color):(t.globalCompositeOperation="source-over",t.fillStyle=e.color),t.beginPath(),t.moveTo(s[0].x,s[0].y);for(let o=1;o<s.length;o++)t.lineTo(s[o].x,s[o].y);t.closePath(),t.fill()}}},W_=4096*4096,X_=32767,Y_=1024*1024,ph=(t,e,n,i)=>({minX:t,maxX:n,minY:e,maxY:i,width:n-t,height:i-e,cx:(t+n)/2,cy:(e+i)/2}),$_=(t,e=!1)=>{if(t.length===0)return null;if(e&&!t.some(_=>_.isEraser||_.type==="image")){const _=fh(t.filter(w=>!w.isDrawInside),0);return _&&ph(_.minX,_.minY,_.maxX,_.maxY)}const n=fh(t);if(!n)return null;const{minX:i,minY:r,maxX:s,maxY:o}=n,a=s-i,l=o-r;if(!Number.isFinite(a*l))return null;const c=Math.min(1,Math.sqrt((e?Y_:W_)/(a*l)),X_/Math.max(a,l)),u=document.createElement("canvas");u.width=Math.ceil(a*c),u.height=Math.ceil(l*c);const d=u.getContext("2d",{willReadFrequently:!0});if(!d)return null;cu(d,t,(_,w)=>V_(_,w,i,r,c));const f=d.getImageData(0,0,u.width,u.height).data;let p=u.width,x=0,m=u.height,g=0,y=!1;for(let _=0;_<u.height;_++)for(let w=0;w<u.width;w++){const A=(_*u.width+w)*4;f[A+3]>0&&(y=!0,w<p&&(p=w),w>x&&(x=w),_<m&&(m=_),_>g&&(g=_))}if(!y)return null;const S=p/c+i,M=(x+1)/c-1+i,b=m/c+r,v=(g+1)/c-1+r;return ph(S,b,M,v)},Ua=t=>{let e=t|0;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}},q_=1,Z_=2,K_=3,j_=1e3,J_=(t,e,n=100,i=2,r=.45,s=1,o=Math.random)=>{if(t<=0||e<=0)return null;const a=Math.ceil(t/i),l=Math.ceil(e/i),c=document.createElement("canvas");c.width=a,c.height=l;const u=c.getContext("2d");if(!u)return null;const d=u.createImageData(a,l),h=new Uint32Array(d.data.buffer);for(let x=0;x<h.length;x++)o()<r&&(h[x]=n<<24|0);if(u.putImageData(d,0,0),s===1)return c;const f=document.createElement("canvas");f.width=Math.ceil(a*s),f.height=Math.ceil(l*s);const p=f.getContext("2d");return p?(p.imageSmoothingEnabled=!1,p.drawImage(c,0,0,f.width,f.height),f):null},Za=256,Q_=9;let ho=null;const mh=(t,e)=>Float32Array.from({length:t*t},()=>e()),gh=(t,e,n,i)=>{const r=Math.floor(n),s=Math.floor(i),o=n-r,a=i-s,l=o*o*(3-2*o),c=a*a*(3-2*a),u=r%e,d=s%e,h=(u+1)%e,f=(d+1)%e,p=t[d*e+u],x=t[d*e+h],m=t[f*e+u],g=t[f*e+h];return(p+(x-p)*l)*(1-c)+(m+(g-m)*l)*c},_h=(t=1)=>{if(ho&&ho.cell===t)return ho.canvas;const e=Ua(q_),n=Za,i=Math.round(Za/2.5),r=mh(n,e),s=mh(i,e),o=Math.ceil(Za*t),a=document.createElement("canvas");a.width=o,a.height=o;const l=a.getContext("2d");if(!l)return null;const c=l.createImageData(o,o),u=c.data;for(let d=0;d<o;d++){const h=(d+.5)/o;for(let f=0;f<o;f++){const p=(f+.5)/o,x=.65*gh(r,n,p*n,h*n)+.35*gh(s,i,p*i,h*i);u[(d*o+f)*4+3]=Math.round(Q_*Math.max(0,Math.min(1,(x-.5)*2.6+.5)))}}return l.putImageData(c,0,0),ho={cell:t,canvas:a},a},xh=(t,e,n=1)=>J_(t,e,100,2,.45,n,Ua(Z_)),Jn=(t,e)=>{if(!(e.length<2)){t.beginPath(),t.moveTo(e[0].x,e[0].y);for(let n=1;n<e.length-1;n++){const i=(e[n].x+e[n+1].x)/2,r=(e[n].y+e[n+1].y)/2;t.quadraticCurveTo(e[n].x,e[n].y,i,r)}t.lineTo(e[e.length-1].x,e[e.length-1].y)}},uu=(t,e)=>{if(!(e.length<2)){t.beginPath(),t.moveTo(e[0].x,e[0].y);for(let n=1;n<e.length;n++)t.lineTo(e[n].x,e[n].y)}},Hi=3,ex=(t,e,n,i,r,s,o,a,l,c,u,d,h,f,p=[],x=800,m=0,g=1,y=1e3)=>{const S=n+t*r,M=i+t,b=Math.floor(e/250),v=S,_=2*r,w=a*-Ue*Hi;let A={...o},C=null;if(s!=="flat"){if(s==="forward")A.z-=_,A.x=u+Math.sin(v)*50,A.y=d+Math.cos(v*.7)*50,A.z<w-1e3&&(A.z=500);else if(s==="spiral")A.z-=_*1.5,A.x=u+Math.cos(v)*200,A.y=d+Math.sin(v)*200,A.z<w-1e3&&(A.z=500);else if(s==="yoyo")A.z=(500+w)/2+Math.sin(v*.5)*(Math.abs(w)+500)/2,A.x=u+Math.sin(v*2)*20,A.y=d;else if(s==="pulse")A.z-=_*(2+Math.sin(v*3)),A.x=u+Math.sin(v*5)*10,A.y=d+Math.cos(v*5)*10,A.z<w-1e3&&(A.z=500);else if(s==="twist")A.z-=_*1.2,A.x=u,A.y=d,A.rotation=Math.sin(v*.5)*.5,A.z+=Math.sin(v*.25)*400,A.z<w-1e3&&(A.z=500);else if(s==="arc")A.z=h+1200,A.y=d,A.x=u+Math.sin(v*.4)*800;else if(s==="orbit"){f.azimuth+=(f.targetAzimuth-f.azimuth)*.1,f.elevation+=(f.targetElevation-f.elevation)*.1;const O=1200,P=O*Math.sin(f.azimuth)*Math.cos(f.elevation),D=O*Math.sin(f.elevation),I=O*Math.cos(f.azimuth)*Math.cos(f.elevation);A.x=u+P+f.panOffsetX,A.y=d+D+f.panOffsetY,A.z=h+I}else if(s==="crane")A.y=d+Math.sin(v*.3)*400,A.z=h+1200-Math.cos(v*.3)*150,A.x=u+Math.sin(v*.15)*30;else if(s==="truck")A.x=u+Math.sin(v*.2)*400,A.y=d,A.z=h+1200+Math.abs(Math.cos(v*.2))*150;else if(s==="zoom")A.x=u,A.y=d,A.z=h+1200;else if(s==="storytelling"){const Pe=ce=>{const ge=.7*y/(2*Math.max(ce.radius,1)),Se=Math.min(2.6,x/280);return Math.max(.3,Math.min(Se,ge))},q=ce=>{const ge=Pe(ce),Se=x*(1-ge)/ge;return ce.z*g-m-Se},ue=ce=>({x:ce.x,y:ce.y,z:q(ce)}),de=ce=>.05*(x/Pe(ce)),xe=p.length;if(xe===0)A.x=u,A.y=d,A.z=h+1200,A.rotation=0;else if(xe===1){const ce=ue(p[0]);A.x=ce.x,A.y=ce.y,A.z=ce.z+Math.sin(v*.5)*de(p[0]),A.rotation=0,C=p[0].layerIndex}else{const ge=.6666666666666667,Be=.15*Math.max(0,v-4.5);let Le=(Be-ge/(2*Math.PI)*Math.sin(2*Math.PI*Be))%xe;Le<0&&(Le+=xe);const Ce=Math.floor(Le),qe=Le-Ce,tt=p.map(ue),ht=gt=>tt[(gt%xe+xe)%xe],ke=ht(Ce-1),ct=ht(Ce),it=ht(Ce+1),Ye=ht(Ce+2),ut=(gt,dt,mt,re,pe)=>.5*(2*dt+(-gt+mt)*pe+(2*gt-5*dt+4*mt-re)*pe*pe+(-gt+3*dt-3*mt+re)*pe*pe*pe);xe===2?(A.x=ct.x+(it.x-ct.x)*qe,A.y=ct.y+(it.y-ct.y)*qe,A.z=ct.z+(it.z-ct.z)*qe):(A.x=ut(ke.x,ct.x,it.x,Ye.x,qe),A.y=ut(ke.y,ct.y,it.y,Ye.y,qe),A.z=ut(ke.z,ct.z,it.z,Ye.z,qe));const Ct=(1+Math.cos(2*Math.PI*Le))/2,k=(1-qe)*de(p[Ce])+qe*de(p[(Ce+1)%xe]);A.z+=Math.sin(v*.5)*k*Ct,A.rotation=0,C=(1-qe)*p[Ce].layerIndex+qe*p[(Ce+1)%xe].layerIndex}}}let L={x:0,y:0,z:0};if(l&&s!=="flat"){const O={low:.8,medium:2,high:3.5},P={low:1,medium:1,high:2.5},D=O[c],I=P[c],U=M,F=U*u0*I,W=Math.sin(F)*3+Math.cos(F*1.3)*2,G=Math.cos(F*.9)*3+Math.sin(F*1.4)*2,Y=U*h0*I,se=Math.sin(Y)*.5+Math.cos(Y*1.7)*.4,ne=Math.cos(Y*1.2)*.5+Math.sin(Y*2.3)*.4,Pe=Math.sin(Y*1.5)*.5,q=(W+se)*D,ue=(G+ne)*D,de=(W*1.5+Pe)*D;A.x+=q,A.y+=ue,A.z+=de,L={x:q,y:ue,z:de,r:0};const xe=U*I;L.r=(Math.sin(xe*1.1)*.005+Math.cos(xe*3.7)*.003)*D,A.rotation+=L.r}return{accumulatedTime:S,accumulatedHandheldTime:M,wiggleFrame:b,newCamera:A,newShake:L,focusLayerIndex:C}},tx=(t,e)=>t?e?"#000000":"#050505":e?"#ffffff":"#f8f9fa",nx=(t,e,n,i,r,s)=>{if(t.globalAlpha=1,t.setTransform(1,0,0,1,0,0),t.filter="none",t.globalCompositeOperation="source-over",t.fillStyle=tx(i,r),t.fillRect(0,0,e,n),s&&!r){const o=s,a=Math.max(e/o.width,n/o.height),l=(e-o.width*a)/2,c=(n-o.height*a)/2;t.drawImage(o,0,0,o.width,o.height,l,c,o.width*a,o.height*a),i&&(t.globalCompositeOperation="multiply",t.fillStyle="rgba(5, 5, 5, 0.9)",t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over")}},Jt={purple:"rgb(154, 15, 249)",purpleLight:"rgb(196, 130, 255)",white:"rgb(255, 255, 255)",loader:{paper:"#f3eee4",inkPink:"#ff48b0",inkBlue:"#0078bf",inkYellow:"#ffe800"},viewer:{glass:"rgba(20, 20, 20, 0.72)",card:"rgba(20, 20, 20, 0.92)",raised:"rgba(255, 255, 255, 0.16)",track:"rgba(255, 255, 255, 0.20)",backdrop:"rgba(0, 0, 0, 0.50)",ink:"#111"}},ix={viewer:"blur(8px)"},rx={controlLabel:{family:"'Manrope', sans-serif"}},ga=(t,e,n)=>Math.max(e,Math.min(n,t)),_a=72,sx=(t,e,n,i,r,s)=>{t.save(),t.font=`600 11px ${rx.controlLabel.family}`;const a=t.measureText(e).width+20,l=ga(n,16,r-a-16),c=ga(i-22-12,_a,s-_a-22);t.fillStyle=Jt.purple,t.beginPath(),t.roundRect(l,c,a,22,22/2),t.fill(),t.fillStyle="#ffffff",t.textBaseline="middle",t.fillText(e,l+10,c+22/2+.5),t.restore()},ox=(t,e,n,i,r,s,o,a,l,c,u,d,h=!0)=>{if(!(i==="drawing"&&r==="move"&&s.layerBB))return u&&(u.style.opacity="0",u.style.pointerEvents="none"),null;const f=s,p=f.layerBB,x=f.isActive?f.currentTransform:{x:0,y:0,scale:1,rotation:0},m=f.centerX,g=f.centerY,y=Math.sin(x.rotation),S=Math.cos(x.rotation),M=x.scaleX!==void 0||x.scaleY!==void 0,b=M?Math.max(.01,x.scaleX??x.scale):x.scale,v=M?Math.max(.01,x.scaleY??x.scale):x.scale,w=o*-150-c,A=pn/(pn+w),C=(ge,Se)=>{const Be=ge-m,Ne=Se-g,Le=(Be*S-Ne*y)*b,Ce=(Be*y+Ne*S)*v,qe=Le+m+x.x,tt=Ce+g+x.y,ht=qe*A,ke=tt*A,ct=e/2+ht*(a||1)+(l?.x||0),it=n/2+ke*(a||1)+(l?.y||0);return{x:ct,y:it}},L=C(p.minX,p.minY),O=C(p.maxX,p.minY),P=C(p.maxX,p.maxY),D=C(p.minX,p.maxY),I=C(p.cx,p.minY),U=C(p.cx,p.maxY),F=C(p.minX,p.cy),W=C(p.maxX,p.cy),G=120/A/(a||1),Y=C(m,p.minY-G),se=C(p.cx,p.cy),ne={tl:L,tr:O,br:P,bl:D,rotate:Y,center:se,mt:I,mb:U,ml:F,mr:W};if(!h)return u&&(u.style.opacity="0",u.style.pointerEvents="none"),ne;t.setTransform(1,0,0,1,0,0),t.lineWidth=2;const Pe=f.sceneLabel?Jt.purple:"#3b82f6";t.strokeStyle=Pe,t.beginPath(),t.moveTo(L.x,L.y),t.lineTo(O.x,O.y),t.lineTo(P.x,P.y),t.lineTo(D.x,D.y),t.closePath(),t.stroke();const q={x:(L.x+O.x)/2,y:(L.y+O.y)/2};t.beginPath(),t.moveTo(q.x,q.y),t.lineTo(Y.x,Y.y),t.stroke(),t.fillStyle="#ffffff",t.lineWidth=1.5;const ue=(ge,Se)=>{t.beginPath(),t.arc(ge.x,ge.y,Se==="rotate"?5:6,0,Math.PI*2),t.fill(),t.stroke()},de=(ge,Se)=>{t.save(),t.translate(ge.x,ge.y),t.rotate(Se);const Ce=-14/2,qe=-4/2;t.beginPath(),t.moveTo(Ce+2,qe),t.arcTo(Ce+14,qe,Ce+14,qe+4,2),t.arcTo(Ce+14,qe+4,Ce,qe+4,2),t.arcTo(Ce,qe+4,Ce,qe,2),t.arcTo(Ce,qe,Ce+14,qe,2),t.closePath(),t.fill(),t.stroke(),t.restore()};ue(L,"scale"),ue(O,"scale"),ue(P,"scale"),ue(D,"scale");const xe=Math.atan2(O.y-L.y,O.x-L.x),ce=Math.atan2(D.y-L.y,D.x-L.x);if(de(I,xe),de(U,xe),de(F,ce),de(W,ce),t.fillStyle=Pe,ue(Y,"rotate"),f.sceneLabel&&sx(t,f.sceneLabel,Math.min(L.x,O.x,P.x,D.x),Math.min(L.y,O.y,P.y,D.y),e,n),u){const ge={x:(D.x+P.x)/2,y:(D.y+P.y)/2};if(f.sceneLabel){const Se=ga(ge.y,_a,n-_a-40);ge.x=Se===ge.y?ga(ge.x,64,e-64):e/2,ge.y=Se}u.style.transform=`translate(${ge.x}px, ${ge.y+16}px) translate(-50%, 0)`,u.style.opacity=f.isActive?"0":"1",u.style.pointerEvents=f.isActive?"none":"auto"}return ne},Ka=1800,yh=1200,ja=9,ax=4,lx=6,cx=(t,e,n,i,r)=>{const s=r-i;if(s<0||s>=Ka+yh)return!1;const o=s<=Ka?1:1-(s-Ka)/yh;if(o<=0||!Number.isFinite(e)||!Number.isFinite(n))return!1;t.save(),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=o,t.lineCap="round";const a=new Path2D;a.moveTo(e+ja,n),a.arc(e,n,ja,0,Math.PI*2);const l=ja+ax,c=l+lx;return a.moveTo(e+l,n),a.lineTo(e+c,n),a.moveTo(e-l,n),a.lineTo(e-c,n),a.moveTo(e,n+l),a.lineTo(e,n+c),a.moveTo(e,n-l),a.lineTo(e,n-c),t.strokeStyle="rgba(255, 255, 255, 0.9)",t.lineWidth=3.5,t.stroke(a),t.strokeStyle="#9a0ff9",t.lineWidth=1.5,t.stroke(a),t.fillStyle="#9a0ff9",t.beginPath(),t.arc(e,n,1.5,0,Math.PI*2),t.fill(),t.restore(),!0},ux=(t,e)=>{const n=Zf(t,e);return(i,r)=>{const s={x:0,y:0,scale:0,opacity:0};return n(i,r,s),s}},Zf=(t,e)=>(n,i,r)=>{if(!e.isCinematic){const l=t.z-e.camera.z,c=pn/(pn+l),u=n*c,d=i*c;r.x=e.centerXScreen+u*e.viewZoom+e.viewPan.x,r.y=e.centerYScreen+d*e.viewZoom+e.viewPan.y,r.scale=c*e.viewZoom,r.opacity=1;const h=e.flatDistort;if(h){const f=r.x-h.cx,p=r.y-h.cy,x=f/h.hx,m=p/h.hy,g=x*x+m*m,y=1+h.k*(h.k<0?Math.min(g,1/(-3*h.k)):g);r.x=h.cx+f*y,r.y=h.cy+p*y}return}let s=(n-t.camX)*t.layerScale,o=(i-t.camY)*t.layerScale;if(!t.isLocked3D&&e.camRot!==0){const l=s*e.cosR-o*e.sinR,c=s*e.sinR+o*e.cosR;s=l,o=c}if(e.isArcOrOrbit&&!t.isLocked3D){const l=e.camera.x-e.shake.x,c=e.camera.y-e.shake.y;s+=(l-e.poiX)*e.arcPivotScale,e.cinematicType==="orbit"&&(o+=(c-e.poiY)*e.arcPivotScale)}let a=1;if(e.distortionK!==0&&!t.isLocked3D&&e.distortOrigin){const l=e.distortOrigin,c=s-l.x,u=o-l.y,d=c/e.distortCenterX,h=u/e.distortCenterY;a=1+e.distortionK*(d*d+h*h),s=l.x+c*a,o=l.y+u*a}else if(e.distortionK!==0&&!t.isLocked3D){const l=s/e.distortCenterX,c=o/e.distortCenterY,u=l*l+c*c;a=1+e.distortionK*u,s*=a,o*=a}r.x=e.centerXScreen+s*e.viewZoom+e.viewPan.x,r.y=e.centerYScreen+o*e.viewZoom+e.viewPan.y,r.scale=t.layerScale*e.viewZoom,r.opacity=t.layerOpacity},hx=(t,e,n,i)=>{t.setTransform(1,0,0,1,0,0),t.strokeStyle="rgba(59, 130, 246, 0.3)",t.lineWidth=1,t.setLineDash([5,5]);const r=e/2+i;t.beginPath(),t.moveTo(r,0),t.lineTo(r,n),t.stroke(),t.setLineDash([])},Pn=50,dx=1,fx=2.5,px=2,mx="rgba(255, 255, 255, 0.4)",gx="rgba(255, 255, 255, 0.6)",_x=(t,e,n,i,r,s)=>{if(e===0||n===0)return;const o=Math.min(dx+Math.max(0,i-1)*.5,fx),a=(0-e/2-r)/i,l=(e-e/2-r)/i,c=(0-n/2-s)/i,u=(n-n/2-s)/i,d=Math.floor(a/Pn)*Pn,h=Math.ceil(l/Pn)*Pn,f=Math.floor(c/Pn)*Pn,p=Math.ceil(u/Pn)*Pn;t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="exclusion",t.fillStyle=mx,t.beginPath();for(let g=d;g<=h;g+=Pn)for(let y=f;y<=p;y+=Pn){if(g===0&&y===0)continue;const S=e/2+g*i+r,M=n/2+y*i+s;t.moveTo(S+o,M),t.arc(S,M,o,0,Math.PI*2)}t.fill();const x=e/2+r,m=n/2+s;x>=-4&&x<=e+4&&m>=-4&&m<=n+4&&(t.fillStyle=gx,t.beginPath(),t.arc(x,m,px,0,Math.PI*2),t.fill()),t.restore()},xx="rgba(248, 249, 250, 0.5)",yx="rgba(5, 5, 5, 0.5)",Mx="rgba(0, 0, 0, 0.55)",vx="rgba(255, 255, 255, 0.6)",Sx=(t,e,n,i,r,s,o)=>{const a=i,l=e/2+s.x*a+r.x,c=n/2+s.y*a+r.y,u=l+s.w*a,d=c+s.h*a;t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",t.fillStyle=o?yx:xx,t.beginPath(),t.rect(0,0,e,n),t.rect(l,c,u-l,d-c),t.fill("evenodd");const h=Math.round(l)+.5,f=Math.round(c)+.5;t.strokeStyle=o?vx:Mx,t.lineWidth=1,t.strokeRect(h,f,Math.round(u)-Math.round(l),Math.round(d)-Math.round(c)),t.restore()},Ex=(t,e,n,i,r,s,o,a,l,c)=>{if(!n)return{viewZoomOffset:e};const u=r?r.x:0,d=r?r.y:0,h=r?r.z:c(s),f=o,p=t.z+(i?e:0),x=Math.max(10,f+(h-p)),m=Math.max(5,Math.floor(x*(a/(l*.55)))),g=h+Math.round((p-h)/m)*m,y=g-p;i?e+=y:t.z+=y;const S=f+(h-g);if(S>10){const M=f/Math.max(10,f+(h-p)),b=f/S;if(Number.isFinite(M)&&Number.isFinite(b)&&Math.abs(b)>1e-5){const v=(u-t.x)*M,_=(d-t.y)*M,w=Math.round(v/a)*a,A=Math.round(_/a)*a;t.x=u-w/b,t.y=d-A/b}}return{viewZoomOffset:e}},bx=1.5,wx=8,Tx=.85,Ax=t=>t-Tx*Math.sin(2*Math.PI*t)/(2*Math.PI),Rx=t=>Math.min(wx,Math.max(bx,t||0)),cr={hold:0,offset:0};function Cx(t,e){return cr.hold!==0&&cr.hold!==e&&(cr.offset+=t/cr.hold-t/e),cr.hold=e,t/e+cr.offset}function Px(t,e){const n=e.length;if(n===0)return null;if(n===1)return{from:e[0],to:e[0],k:0};const i=2*(n-1),r=(t%i+i)%i,s=Math.floor(r),o=a=>e[a<=n-1?a:i-a];return{from:o(s),to:o((s+1)%i),k:Ax(r-s)}}const Kf=.68,Ja=2,ur=2,Lx="diorame-force-blur-compat";let fo=null;function Ix(){if(fo===null)try{fo=localStorage.getItem(Lx)==="true"}catch{fo=!1}return fo}const Mh=[null,null];function vh(t,e,n){let i=Mh[t];return i||(i=document.createElement("canvas"),Mh[t]=i),i.width<e&&(i.width=e),i.height<n&&(i.height=n),i.getContext("2d")}const ql=(t,e,n,i,r)=>{if(n<.5||i<4||r<4){t.drawImage(e,0,0);return}const s=vh(0,i+ur,r+ur),o=vh(1,i+ur,r+ur);if(!s||!o){t.drawImage(e,0,0);return}const a=[s,o],l=Math.max(0,Math.floor(Math.log2(Math.min(i,r)/Ja))-1),c=Math.log2(Math.max(1,n/Kf)),u=Math.min(l,Math.floor(c)),d=Math.min(1,Math.max(0,c-u)),h=v=>[Math.max(Ja,Math.round(i/Math.pow(2,v))),Math.max(Ja,Math.round(r/Math.pow(2,v)))];let f=e,p=i,x=r,m=0;const g=(v,_)=>{const w=a[m];w.clearRect(0,0,v+ur,_+ur),w.drawImage(f,0,0,p,x,0,0,v,_),f=w.canvas,p=v,x=_,m=1-m};for(let v=1;v<=u;v++)g(...h(v));u===0&&g(i,r);const y=1-m,S=p,M=x;g(...h(u+1));const b=a[y];for(b.save(),b.globalCompositeOperation="destination-out",b.fillStyle=`rgba(0,0,0,${d})`,b.fillRect(0,0,S,M),b.globalCompositeOperation="lighter",b.globalAlpha=d,b.drawImage(f,0,0,p,x,0,0,S,M),b.restore(),f=b.canvas,p=S,x=M,m=1-y;p*4<=i&&x*4<=r;)g(p*2,x*2);t.drawImage(f,0,0,p,x,0,0,i,r)};let hr=null;function Dx(){if(hr!==null)return hr;if(typeof window>"u")return!0;try{const t=document.createElement("canvas");t.width=10,t.height=10;const e=t.getContext("2d");return e?(e.fillStyle="rgba(255, 0, 0, 1)",e.fillRect(4,4,2,2),e.clearRect(0,0,10,10),e.filter="blur(2px)",e.fillStyle="rgba(255, 0, 0, 1)",e.fillRect(4,4,2,2),e.filter="none",hr=e.getImageData(2,2,1,1).data[3]>0,hr):(hr=!0,!0)}catch{return hr=!0,!0}}const jf=()=>Dx()&&!Ix(),Nx="/textures/texture-riso_plus.png",Qa=50,Sh=170;let el=null,hs=!1;function Ox(){if(el)return el;if(hs||typeof window>"u")return null;hs=!0;const t=new Image;return t.src=Nx,t.onload=()=>{try{const e=document.createElement("canvas");e.width=t.naturalWidth,e.height=t.naturalHeight;const n=e.getContext("2d");if(!n){hs=!1;return}n.drawImage(t,0,0);const i=n.getImageData(0,0,e.width,e.height),r=i.data,s=Sh-Qa;for(let o=0;o<r.length;o+=4){const a=r[o];let l;a<=Qa?l=0:a>=Sh?l=255:l=Math.round((a-Qa)/s*255),r[o]=l,r[o+1]=l,r[o+2]=l,r[o+3]=l}n.putImageData(i,0,0),el=e}catch{hs=!1}},t.onerror=()=>{hs=!1},null}const Fx=(t,e,n,i,r,s)=>{if(i<=.01)return;const o=2e3+(1-Math.pow(i,.5))*4e3,a=c0*i,l=Math.max(0,s-o),c=1-Math.exp(-l*a);c>.01&&(t.globalCompositeOperation="source-atop",t.fillStyle=r?"#050505":"#f8f9fa",t.globalAlpha=Math.min(1,c),t.fillRect(0,0,e,n),t.globalAlpha=1,t.globalCompositeOperation="source-over")},Ux=(t,e,n,i,r,s=1)=>{t.save();const o=(r?35:20)*s*n+i;t.globalCompositeOperation=r?"lighter":"source-over",t.globalAlpha=r?1:.3+n*.4,jf()?(t.filter=`blur(${o}px)`,t.drawImage(e,0,0)):ql(t,e,o,e.width,e.height),t.restore()},kx=(t,e,n,i,r,s,o=1)=>{t.save(),t.globalCompositeOperation="destination-out",t.globalAlpha=i*.6,t.drawImage(r,0,0,e,n);const a=Ox();a&&(t.globalCompositeOperation="destination-out",t.globalAlpha=i,t.drawImage(a,0,0,e,n)),s.clearRect(0,0,e,n),s.drawImage(t.canvas,0,0),t.globalCompositeOperation="multiply",t.globalAlpha=i*.15,t.drawImage(s.canvas,0,0),t.globalCompositeOperation="screen",t.globalAlpha=i*.08,t.drawImage(s.canvas,2*o,1*o),t.drawImage(s.canvas,-1*o,-2*o),t.restore()},Bx=(t,e,n,i,r,s,o,a)=>{const l=n.getContext("2d"),c=i.getContext("2d");c.clearRect(0,0,r,s),a||(c.fillStyle="#FFFFFF",c.fillRect(0,0,r,s));const u=(f,p,x)=>{l.clearRect(0,0,r,s),a?(l.globalCompositeOperation="source-over",l.drawImage(e,0,0),l.globalCompositeOperation="source-in",l.fillStyle=f,l.fillRect(0,0,r,s),l.globalCompositeOperation="multiply",l.drawImage(e,0,0)):(l.globalCompositeOperation="source-over",l.fillStyle="#FFFFFF",l.fillRect(0,0,r,s),l.drawImage(e,0,0),l.globalCompositeOperation="screen",l.fillStyle=f,l.fillRect(0,0,r,s)),c.globalCompositeOperation=x;const m=(r-r*p)/2,g=(s-s*p)/2;c.drawImage(n,m,g,r*p,s*p)},d=a?["#FF0000","#00FF00","#0000FF"]:["#00FFFF","#FF00FF","#FFFF00"],h=a?"lighten":"multiply";u(d[0],1+.03*o,h),u(d[1],1+.015*o,h),u(d[2],1,h),t.drawImage(i,0,0)},zx=(t,e,n,i)=>{if(i<=.01)return;const r=t.createRadialGradient(e/2,n/2,n/3,e/2,n/2,n*.8);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,`rgba(0,0,0,${.95*i})`),t.fillStyle=r,t.fillRect(0,0,e,n)},Hx=(t,e,n,i,r,s=Math.random)=>{t.globalCompositeOperation="overlay",t.globalAlpha=r;const o=s()*100-50,a=s()*100-50,l=t.createPattern(e,"repeat");l?(t.fillStyle=l,t.save(),t.translate(o,a),t.fillRect(-o,-a,n+Math.abs(o),i+Math.abs(a)),t.restore()):t.drawImage(e,0,0),t.globalAlpha=1},Gx=(t,e,n,i,r,s)=>{const o=s*123.456,a=v=>{const _=Math.sin(o+v)*1e4;return _-Math.floor(_)};t.save(),t.globalCompositeOperation="overlay";const l=r<=.2?.15:r>=.8?.65:.35;t.globalAlpha=l;const c=Math.hypot(n,i),u=.5,d=Math.min(e.width,e.height),h=c*1.05/d,f=Math.max(u,h),p=d*f,m=Math.max(0,p-c)/2,g=a(1)*Math.PI*2,y=(a(2)-.5)*2*(m*.9),S=(a(3)-.5)*2*(m*.9),M=a(4)>.5?1:-1,b=a(5)>.5?1:-1;t.translate(n/2,i/2),t.rotate(g),t.translate(y,S),t.scale(f*M,f*b),t.drawImage(e,-e.width/2,-e.height/2),t.restore()};let gi=null;function Vx(t,e,n,i){gi||(gi=document.createElement("canvas"));const r=e+2*i,s=n+2*i;gi.width<r&&(gi.width=r),gi.height<s&&(gi.height=s);const o=gi.getContext("2d");return o?(o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="copy",o.imageSmoothingEnabled=!1,o.drawImage(t,0,0,e,n,i,i,e,n),o.globalCompositeOperation="source-over",o.drawImage(t,0,0,e,1,i,0,e,i),o.drawImage(t,0,n-1,e,1,i,i+n,e,i),o.drawImage(t,0,0,1,n,0,i,i,n),o.drawImage(t,e-1,0,1,n,i+e,i,i,n),o.drawImage(t,0,0,1,1,0,0,i,i),o.drawImage(t,e-1,0,1,1,i+e,0,i,i),o.drawImage(t,0,n-1,1,1,0,i+n,i,i),o.drawImage(t,e-1,n-1,1,1,i+e,i+n,i,i),o.imageSmoothingEnabled=!0,gi):null}function Wx(t,e=!1){const n=Math.ceil(2*t);if(!e)return n;const i=Math.pow(2,Math.floor(Math.log2(Math.max(1,t/Kf)))+2);return Math.ceil(n/i)*i}const Zl=(t,e,n)=>{t.save();const i=jf(),r=e.width,s=e.height,o=Wx(n,!i),a=n>.5?Vx(e,r,s,o):null;a?(t.translate(-o,-o),i?(t.filter=`blur(${n}px)`,t.drawImage(a,0,0,r+2*o,s+2*o,0,0,r+2*o,s+2*o)):ql(t,a,n,r+2*o,s+2*o)):n>.5&&!i?ql(t,e,n,r,s):(n>.5&&(t.filter=`blur(${n}px)`),t.drawImage(e,0,0)),t.restore(),t.filter="none"},Xx=!(typeof window<"u"&&new URLSearchParams(window.location.search).get("dofprint")==="0"),Yx=()=>Xx,Bs=3,Kl=2,po=[];function tl(t,e){const n=document.createElement("canvas");return n.width=t,n.height=e,n}function $x(t,e){let n=po.find(s=>s.w===t&&s.h===e);if(n)return n;const i=Math.max(1,Math.ceil(t/Kl)),r=Math.max(1,Math.ceil(e/Kl));return n={w:t,h:e,masks:Array.from({length:Bs},()=>tl(i,r)),soft:tl(i,r),blur:tl(t,e)},po.unshift(n),po.length>2&&po.pop(),n}function qx(t,e,n){const i=$x(Math.floor(t),Math.floor(e));for(const r of i.masks)r.getContext("2d").clearRect(0,0,r.width,r.height);return{pool:i,rmax:n,used:new Array(Bs).fill(!1)}}const Zx=(t,e)=>e<.5||t.rmax<=0?0:Math.max(0,Math.min(Bs,e/t.rmax*Bs));function Kx(t,e,n){const i=Zx(t,n),r=Math.floor(i),s=i-r;t.pool.masks.forEach((o,a)=>{const l=a+1,c=l===r?1:l===r+1?s:0;if(!t.used[a]&&c===0)return;const u=o.getContext("2d");c<1&&(u.globalCompositeOperation="destination-out",u.drawImage(e,0,0,o.width,o.height)),c>0&&(u.globalCompositeOperation="source-over",u.globalAlpha=c,u.drawImage(e,0,0,o.width,o.height),u.globalAlpha=1,t.used[a]=!0),u.globalCompositeOperation="source-over"})}function jx(t,e,n){const{blur:i,soft:r,masks:s}=n.pool,o=i.getContext("2d"),a=r.getContext("2d");t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",s.forEach((l,c)=>{if(!n.used[c])return;const u=n.rmax*(c+1)/Bs;o.clearRect(0,0,i.width,i.height),Zl(o,e,u),a.clearRect(0,0,r.width,r.height),Zl(a,l,u/(2*Kl)),o.globalCompositeOperation="destination-in",o.drawImage(r,0,0,i.width,i.height),o.globalCompositeOperation="source-over",t.drawImage(i,0,0)}),t.restore()}const Jx=t=>{const e=Ua(K_);return Array.from({length:t}).map(()=>{const n=e(),i=4+Math.floor(n*3),r=[],s=e();for(let o=0;o<i;o++){const a=o/i*Math.PI*2,l=.5+(Math.sin(s*100+o)*.5+.5)*1.5,c=Math.cos(a)*l,u=Math.sin(a)*l*.4;r.push({x:c,y:u})}return{x:(e()-.5)*3e3,y:(e()-.5)*2e3,z:e()*-2500,r:e()*7+2.5,a:e()*.5+.1,vx:(e()-.5)*.45,vy:(e()-.5)*.45,shade:n,rotation:e()*Math.PI*2,rotationSpeed:(e()-.5)*.02,strokeShape:r}})},Qx=(t,e,n,i)=>{let r=!1;const s=i.intensity,o=i.type,a=i.size;return e.forEach(l=>{if(l.x+=l.vx,l.y+=l.vy,l.rotation+=l.rotationSpeed,l.x>1500?l.x=-1500:l.x<-1500&&(l.x=1500),l.y>1e3?l.y=-1e3:l.y<-1e3&&(l.y=1e3),l.z<=i.z+50&&l.z>i.z-Ue+50){const c=n(l.x,l.y);if(c.opacity>.01){const u=Math.min(1,s*1.5*c.opacity),d=l.shade<.5?Math.floor(l.shade*120):195+Math.floor((l.shade-.5)*120);if(t.fillStyle=`rgba(${d}, ${d}, ${d}, ${u})`,o==="circle")t.beginPath(),t.arc(c.x,c.y,l.r*a*c.scale,0,Math.PI*2),t.fill();else{if(t.save(),t.translate(c.x,c.y),t.rotate(l.rotation),o==="square"){const h=l.r*a*c.scale*2;t.fillRect(-h/2,-h/2,h,h)}else{const h=l.r*a*c.scale;if(t.beginPath(),l.strokeShape.length){t.moveTo(l.strokeShape[0].x*h,l.strokeShape[0].y*h);for(let f=1;f<l.strokeShape.length;f++)t.lineTo(l.strokeShape[f].x*h,l.strokeShape[f].y*h)}t.fill()}t.restore()}r=!0}}}),r},ey=t=>{let e=parseInt(t.slice(1,3),16)/255,n=parseInt(t.slice(3,5),16)/255,i=parseInt(t.slice(5,7),16)/255;const r=Math.max(e,n,i),s=Math.min(e,n,i);let o=0,a=0,l=(r+s)/2;if(r!==s){const c=r-s;switch(a=l>.5?c/(2-r-s):c/(r+s),r){case e:o=(n-i)/c+(n<i?6:0);break;case n:o=(i-e)/c+2;break;case i:o=(e-n)/c+4;break}o/=6}return{h:o*360,s:a*100,l:l*100}},ty=(t,e,n)=>{n/=100;const i=e*Math.min(n,1-n)/100,r=s=>{const o=(s+t/30)%12,a=n-i*Math.max(Math.min(o-3,9-o,1),-1);return Math.round(255*a).toString(16).padStart(2,"0")};return`#${r(0)}${r(8)}${r(4)}`},Xr=(t,e,n)=>{const i=ey(t),r=10+e*30;return n==="light"?(i.l=Math.min(92,i.l+r),i.s>0&&(i.s=Math.min(100,i.s+e*10))):(i.l=Math.max(20,i.l-r),i.s>0&&(i.s=Math.min(100,i.s+e*30))),ty(i.h,i.s,i.l)},Yr=(t,e)=>{const n=parseInt(t.slice(1,3),16),i=parseInt(t.slice(3,5),16),r=parseInt(t.slice(5,7),16);return`rgba(${n},${i},${r},${e})`},ny=(t,e,n,i,r,s,o)=>{if(!n)return!1;let a=!1;const l=e.fontSize||40,c=n.x,u=n.y,d=10,[h,f,p,x]=js(e),m=i(c,u),g=i(c+d*h,u+d*f),y=i(c+d*p,u+d*x);if(m.opacity>.01){a=!0;const S=(g.x-m.x)/d,M=(g.y-m.y)/d,b=(y.x-m.x)/d,v=(y.y-m.y)/d;t.save(),t.setTransform(S,M,b,v,m.x+r,m.y+s);const _=lu(e,l);t.font=_.font,t.letterSpacing=_.letterSpacing,t.globalAlpha=m.opacity,t.textAlign=_.align,t.textBaseline="middle";const w=_.totalHeight,A=Math.round(Math.abs(e.zIndex/Ue));if((o.layerRenderModes?.[A]||"flat")==="grad"){let L=0;for(const ue of _.lines){const de=t.measureText(ue.text).width;de>L&&(L=de)}const O=_.align;let P=0,D=L;O==="center"?(P=-L/2,D=L/2):O==="right"&&(P=-L,D=0);const I=-w/2,U=w/2,F=(P+D)/2,W=(I+U)/2,G=o.layerGradParams?.[A]||Wt,Y=G.angle*Math.PI/180,se=Math.hypot(D-P,U-I)/2,ne=t.createLinearGradient(F-Math.cos(Y)*se,W-Math.sin(Y)*se,F+Math.cos(Y)*se,W+Math.sin(Y)*se),Pe=e.color,q=G.intensity;if(G.gradType==="fade"){const ue=Math.max(0,1-(.2+q*.8));ne.addColorStop(0,Yr(Pe,1)),ne.addColorStop(1,Yr(Pe,ue))}else ne.addColorStop(0,Xr(Pe,q,"light")),ne.addColorStop(.5,Pe),ne.addColorStop(1,Xr(Pe,q,"dark"));t.fillStyle=ne}else t.fillStyle=e.color;_.lines.forEach(L=>{t.fillText(L.text,0,L.y)}),t.restore()}return a},iy=(t,e,n,i,r,s,o,a,l,c)=>{const u=e.originalPoints[0],d=e.originalPoints[e.originalPoints.length-1];if(a&&Math.hypot(u.x-d.x,u.y-d.y)<.15){const f=n(u.x,u.y),p=Math.round((f.x+r)/o)*o,x=Math.round((f.y+s)/o)*o;e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const m=Math.max(o,Math.round((e.brushThickness||20)*f.scale/o)*o);t.strokeStyle=e.color,t.lineWidth=m,t.lineCap="round",t.beginPath(),t.moveTo(p,x),t.lineTo(p,x),t.stroke()}else{const f=[];let p=0;e.originalPoints.forEach(M=>{const b=n(M.x,M.y);let v=b.x+r,_=b.y+s;a&&(v=Math.round(v/o)*o,_=Math.round(_/o)*o),f.push({x:v,y:_}),p+=b.scale});let x=f;a&&(x=x.filter((M,b)=>b===0||M.x!==x[b-1].x||M.y!==x[b-1].y));const m=f.length>0?p/f.length:l;e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const g=Math.round(Math.abs(e.zIndex/Ue));if((c.layerRenderModes?.[g]||"flat")==="grad"){let M=1/0,b=-1/0,v=1/0,_=-1/0;for(let U=0;U<x.length;U++){const F=x[U].x,W=x[U].y;F<M&&(M=F),F>b&&(b=F),W<v&&(v=W),W>_&&(_=W)}const w=(M+b)/2,A=(v+_)/2,C=c.layerGradParams?.[g]||Wt,L=C.angle*Math.PI/180,O=Math.hypot(b-M,_-v)/2,P=t.createLinearGradient(w-Math.cos(L)*O,A-Math.sin(L)*O,w+Math.cos(L)*O,A+Math.sin(L)*O),D=e.color,I=C.intensity;if(C.gradType==="fade"){const U=Math.max(0,1-(.2+I*.8));P.addColorStop(0,Yr(D,1)),P.addColorStop(1,Yr(D,U))}else P.addColorStop(0,Xr(D,I,"light")),P.addColorStop(.5,D),P.addColorStop(1,Xr(D,I,"dark"));t.strokeStyle=P}else t.strokeStyle=e.color;const S=(e.brushThickness||20)*m;t.lineWidth=a?Math.max(S,c.pixelArtSize||4):S,t.lineCap="round",t.lineJoin="round",i?uu(t,x):Jn(t,x),t.stroke()}},ry=(t,e,n)=>{t.globalCompositeOperation="destination-out",t.fillStyle="#000000",t.strokeStyle="#000000",n?uu(t,e):Jn(t,e),t.fill()},sy=(t,e,n,i,r,s)=>{e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const o=Math.round(Math.abs(e.zIndex/Ue));if((s.layerRenderModes?.[o]||"flat")==="grad"&&!e.isEraser){let l=1/0,c=-1/0,u=1/0,d=-1/0;for(let M=0;M<n.length;M++){const b=n[M].x,v=n[M].y;b<l&&(l=b),b>c&&(c=b),v<u&&(u=v),v>d&&(d=v)}const h=(l+c)/2,f=(u+d)/2,p=s.layerGradParams?.[o]||Wt,x=p.angle*Math.PI/180,m=Math.hypot(c-l,d-u)/2,g=t.createLinearGradient(h-Math.cos(x)*m,f-Math.sin(x)*m,h+Math.cos(x)*m,f+Math.sin(x)*m),y=e.color,S=p.intensity;if(p.gradType==="fade"){const M=Math.max(0,1-(.2+S*.8));g.addColorStop(0,Yr(y,1)),g.addColorStop(1,Yr(y,M))}else g.addColorStop(0,Xr(y,S,"light")),g.addColorStop(.5,y),g.addColorStop(1,Xr(y,S,"dark"));t.fillStyle=g}else t.fillStyle=e.color;r?uu(t,i):Jn(t,i),t.fill()},_i={x:0,y:0,scale:0,opacity:0},oy=[],sn=[];function ay(t,e,n,i,r,s,o,a){const{isPixelArt:l,pSize:c,S:u,viewZoom:d}=a,h=n,f=e.originalPoints&&e.originalPoints.length>0&&e.brushMode==="uniform",p=h.length;let x=1;if(f)p>0&&(i(h[0].x,h[0].y,_i),_i.opacity<x&&(x=_i.opacity)),sn.length=0;else{for(let M=0;M<p;M++){const b=h[M];i(b.x,b.y,_i);const v=oy[M]??={x:0,y:0};v.x=_i.x+s,v.y=_i.y+o,sn[M]=v,_i.opacity<x&&(x=_i.opacity)}sn.length=p}if(!(p>1&&x>.01))return!1;if(l&&!f&&!e.isEraser&&e.points.length<=3&&sn.length>0)return!0;t.globalAlpha=x;let g=sn,y=!1;const S=e.brushMode==="tapered"&&!e.isEraser&&e.originalPoints!=null&&e.originalPoints.length>=2&&Math.hypot(e.originalPoints[0].x-e.originalPoints[e.originalPoints.length-1].x,e.originalPoints[0].y-e.originalPoints[e.originalPoints.length-1].y)<.15;if(l){y=!0;const M=Math.max(2,a.pixelArtSize||4)*u;g=sn.map(b=>({x:Math.round(b.x/M)*M,y:Math.round(b.y/M)*M})),g=g.filter((b,v)=>v===0||b.x!==g[v-1].x||b.y!==g[v-1].y),g.length<2&&sn.length>=2&&(g=[{x:Math.round(sn[0].x/M)*M,y:Math.round(sn[0].y/M)*M},{x:Math.round(sn[sn.length-1].x/M)*M,y:Math.round(sn[sn.length-1].y/M)*M}])}if(f)iy(t,e,r,y,s,o,c,l,d,{layerRenderModes:a.layerRenderModes,layerGradParams:a.layerGradParams,pixelArtSize:a.pixelArtSize});else if(e.isEraser)ry(t,g,y);else if(S){const M=r(e.originalPoints[0].x,e.originalPoints[0].y);let b=M.x+s,v=M.y+o;l&&(b=Math.round(b/c)*c,v=Math.round(v/c)*c),e.isDrawBehind?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=e.isDrawInside?"source-atop":"source-over";const _=l?Math.max(c,Math.round((e.brushThickness||20)*M.scale/c)*c):(e.brushThickness||20)*M.scale;t.strokeStyle=e.color,t.lineWidth=_,t.lineCap="round",t.beginPath(),t.moveTo(b,v),t.lineTo(b,v),t.stroke()}else sy(t,e,sn,g,y,{layerRenderModes:a.layerRenderModes,layerGradParams:a.layerGradParams});return t.globalCompositeOperation="source-over",t.globalAlpha=1,!0}function Jf(t,e,n,i,r,s,o,a=!1){const l=a?ly(t):t.charCodeAt(0)+(t.charCodeAt(1)||0),c=Math.sin(l+e*12.9898)*43758.5453,u=Math.cos(l+e*78.233)*43758.5453,d=(n<=.2?2:n>=.8?8:4)*i;let h=(c-Math.floor(c))*d-d/2,f=(u-Math.floor(u))*d-d/2;r&&(h=Math.round(h/s)*s,f=Math.round(f/s)*s),o.x=h,o.y=f}function ly(t){let e=0;for(let n=0;n<t.length;n++)e=(e*31+t.charCodeAt(n))%9973;return e}function cy(t,e){const n=e.currentTransform,i=e.centerX,r=e.centerY,s=Math.sin(n.rotation),o=Math.cos(n.rotation),a=n.scaleX!==void 0||n.scaleY!==void 0,l=a?Math.max(.01,n.scaleX??n.scale):n.scale,c=a?Math.max(.01,n.scaleY??n.scale):n.scale;let u=t;return t.type==="text"&&(u={...t,...nu(t,{rotation:n.rotation,scale:n.scale,sx:l,sy:c,nonUniform:a})}),{points:t.points.map(h=>{const f=h.x-i,p=h.y-r,x=(f*o-p*s)*l,m=(f*s+p*o)*c;return{...h,x:x+i+n.x,y:m+r+n.y}}),previewShape:u}}function uy(t,e,n){const i=e.currentTransform,{centerX:r,centerY:s,dx:o,dy:a}=Vf({rotation:i.rotation,scale:i.scale,dx:i.x,dy:i.y,centerX:e.centerX,centerY:e.centerY},n),l=i.scaleX!==void 0||i.scaleY!==void 0,c=l?Math.max(.01,i.scaleX??i.scale):i.scale,u=l?Math.max(.01,i.scaleY??i.scale):i.scale,d=l?Math.sqrt(Math.abs(c*u)):Math.abs(i.scale),h=Math.cos(i.rotation),f=Math.sin(i.rotation);return(p,x,m)=>{const g=p-r,y=x-s;t((g*h-y*f)*c+r+o,(g*f+y*h)*u+s+a,m),m.scale*=d}}const hy=(t,e,n,i)=>{const{tool:r,palette:s,currentColorIndex:o,currentBrushThickness:a,isDrawBehind:l,isDrawInside:c,isSymmetryEnabled:u,viewZoom:d}=i;let h=!1,f=0;const p=e.map(m=>{const g=n(m.x,m.y);return f+=g.scale,{x:g.x,y:g.y}}),x=p.length>0?f/p.length:d;if(p.length>1&&(h=!0,r==="eraser"?(t.globalCompositeOperation="destination-out",t.fillStyle="#000000",Jn(t,p),t.fill(),t.globalCompositeOperation="source-over",t.strokeStyle="rgba(255,255,255,0.8)",t.lineWidth=1*d,t.setLineDash([5*d,5*d]),t.stroke(),t.setLineDash([])):r==="brush"?(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.strokeStyle=s[o],t.lineWidth=a*x,t.lineCap="round",t.lineJoin="round",Jn(t,p),t.stroke()):(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.fillStyle=s[o],Jn(t,p),t.fill()),t.globalCompositeOperation="source-over"),u){let m=0;const g=e.map(S=>{const M=n(-S.x,S.y);return m+=M.scale,{x:M.x,y:M.y}}),y=g.length>0?m/g.length:d;g.length>1&&(r==="eraser"?(t.globalCompositeOperation="destination-out",t.fillStyle="#000000",Jn(t,g),t.fill(),t.globalCompositeOperation="source-over",t.strokeStyle="rgba(255,255,255,0.8)",t.lineWidth=1*d,t.setLineDash([5*d,5*d]),t.stroke(),t.setLineDash([])):r==="brush"?(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.strokeStyle=s[o],t.lineWidth=a*y,t.lineCap="round",t.lineJoin="round",Jn(t,g),t.stroke()):(l?t.globalCompositeOperation="destination-over":t.globalCompositeOperation=c?"source-atop":"source-over",t.fillStyle=s[o],Jn(t,g),t.fill()),t.globalCompositeOperation="source-over")}return t.globalCompositeOperation="source-over",h},Qf=[[0,32,8,40],[48,16,56,24],[12,44,4,36],[60,28,52,20]],ep=[[0,0,0],[85,255,255],[255,85,255],[255,255,255]],tp=[[0,0,0],[255,0,0],[0,255,0],[0,0,255],[255,255,0],[0,255,255],[255,0,255],[255,255,255]],np=[[0,0,0],[29,43,83],[126,37,83],[0,135,81],[171,82,54],[95,87,79],[194,195,199],[255,241,232],[255,0,77],[255,163,0],[255,236,39],[0,228,54],[41,173,255],[131,118,156],[255,119,168],[255,204,170]],ip=[[8,24,8],[15,56,15],[30,80,30],[48,98,48],[85,130,35],[139,172,15],[155,188,15],[205,230,80]],rp=[[20,12,28],[68,36,52],[48,52,109],[78,74,78],[133,76,48],[52,101,36],[208,70,72],[117,113,97],[89,125,206],[210,125,44],[133,149,161],[218,212,94],[83,95,95]],hu=18,nl=new Int32Array(1<<hu).fill(-1),Eh=new Uint8Array(1<<hu);let bh="";function sp(t,e,n,i,r,s){const o=Qf,a=i||4;let l="quantize",c=null,u=4;a<=2?l="1bit":a<=4?(l="palette",c=ep):a<=6?(l="palette",c=tp):a<=8?(l="palette",c=np):a===10?(l="quantize",u=5):a===12?(l="palette",c=ip):a===14?(l="palette",c=rp):a>=16&&(l="original");const d=(m,g,y,S)=>{let M=1/0,b=S[0];for(let v=0;v<S.length;v++){const _=S[v],w=(m-_[0])*(m-_[0])+(g-_[1])*(g-_[1])+(y-_[2])*(y-_[2]);w<M&&(M=w,b=_)}return b},h=255/(u-1),f=r??0,p=l==="original"&&f>0&&s?s.map(m=>{const g=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(m);return g?[parseInt(g[1],16),parseInt(g[2],16),parseInt(g[3],16)]:[0,0,0]}):null,x=l==="palette"&&c?c:null;if(x){const m=`${a}|${f}`;m!==bh&&(nl.fill(-1),bh=m)}for(let m=0;m<n;m++){const g=f>0?o[m%4]:null,y=o[m%4],S=m%4*4;for(let M=0;M<e;M++){const b=(m*e+M)*4,v=t[b+3];if(v===0)continue;if(v<255){const C=y[M%4]/64;if(v/255>C)t[b+3]=255;else{t[b+3]=0;continue}}let _=t[b],w=t[b+1],A=t[b+2];if(x){const C=(g?S+M%4:0)<<24|_<<16|w<<8|A,L=Math.imul(C,2654435761)>>>32-hu;let O;if(nl[L]===C)O=x[Eh[L]];else{if(g){const P=12.8*f,D=(g[M%4]-31.5)/32*P;_=Math.max(0,Math.min(255,_+D)),w=Math.max(0,Math.min(255,w+D)),A=Math.max(0,Math.min(255,A+D))}O=d(_,w,A,x),nl[L]=C,Eh[L]=x.indexOf(O)}t[b]=O[0],t[b+1]=O[1],t[b+2]=O[2];continue}if(g){const L=(l==="1bit"?64:l==="palette"||l==="original"?32:h)*.4*f,O=(g[M%4]-31.5)/32*L;_=Math.max(0,Math.min(255,_+O)),w=Math.max(0,Math.min(255,w+O)),A=Math.max(0,Math.min(255,A+O))}if(l==="original")if(f>0&&p&&p.length>0){const C=t[b],L=t[b+1],O=t[b+2],P=d(C,L,O,p),D=(C-P[0])*(C-P[0])+(L-P[1])*(L-P[1])+(O-P[2])*(O-P[2]),I=Math.max(0,Math.min(1,(D-20)/780));let U=I*I*(3-2*I);if(U=Math.pow(U,.65),U>.01&&g){const W=12.8*f*U,G=(g[M%4]-31.5)/32*W,Y=Math.max(0,Math.min(255,C+G)),se=Math.max(0,Math.min(255,L+G)),ne=Math.max(0,Math.min(255,O+G)),Pe=d(Y,se,ne,p);t[b]=Pe[0],t[b+1]=Pe[1],t[b+2]=Pe[2]}else t[b]=P[0],t[b+1]=P[1],t[b+2]=P[2]}else f>0&&(t[b]=_,t[b+1]=w,t[b+2]=A);else if(l==="1bit"){const L=.299*_+.587*w+.114*A>128?255:0;t[b]=L,t[b+1]=L,t[b+2]=L}else l==="quantize"&&(t[b]=Math.floor(_/h+.5)*h,t[b+1]=Math.floor(w/h+.5)*h,t[b+2]=Math.floor(A/h+.5)*h)}}}const dy=(t,e,n,i,r,s,o)=>{ap(t.canvas,e,n,i),cp(t,e,n,i,r,s,o)},op=t=>t.getContext("2d",{willReadFrequently:!0}),ap=(t,e,n,i)=>{const r=op(i);r.imageSmoothingEnabled=!1,r.clearRect(0,0,i.width,i.height),r.drawImage(t,0,0,e,n,0,0,i.width,i.height)},lp=(t,e,n,i)=>{t.save(),t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!1,t.drawImage(i,0,0,i.width,i.height,0,0,e,n),t.restore()},cp=(t,e,n,i,r,s,o)=>{const a=op(i),l=a.getImageData(0,0,i.width,i.height);sp(l.data,i.width,i.height,r,s,o),a.putImageData(l,0,0),lp(t,e,n,i)},up=typeof window<"u"&&new URLSearchParams(window.location.search).get("pixelgl")!=="0",xa=32,fy=`#version 300 es
void main() { gl_Position = vec4(float((gl_VertexID << 1) & 2) * 2.0 - 1.0, float(gl_VertexID & 2) * 2.0 - 1.0, 0.0, 1.0); }`,py=`#version 300 es
precision highp float; precision highp int;
uniform sampler2D uSrc; uniform vec2 uSrcSize; uniform vec2 uDstSize;
uniform vec3 uPal[${xa}]; uniform int uPalN; uniform float uDScale;
out vec4 o;
const float B[16] = float[16](${Qf.flat().map(t=>t.toFixed(1)).join(", ")});
void main() {
	float x = floor(gl_FragCoord.x), y = uDstSize.y - 1.0 - floor(gl_FragCoord.y);
	vec4 c = texelFetch(uSrc, ivec2(floor((vec2(x, y) + 0.5) * uSrcSize / uDstSize)), 0);
	float a = floor(c.a * 255.0 + 0.5);
	float bayer = B[int(mod(y, 4.0)) * 4 + int(mod(x, 4.0))];
	if (a == 0.0 || (a < 255.0 && !(a / 255.0 > bayer / 64.0))) { o = vec4(0.0); return; }
	vec3 rgb = floor(clamp(c.rgb * (1.0 / c.a), 0.0, 1.0) * 255.0 + 0.5);
	if (uDScale > 0.0) rgb = clamp(rgb + (bayer - 31.5) / 32.0 * uDScale, 0.0, 255.0);
	float best = 1e20; vec3 pick = uPal[0];
	for (int i = 0; i < ${xa}; i++) {   // no break in loops (ANGLE / D3D, REFERENCE.md §14): a guard instead
		if (i < uPalN) { vec3 d = rgb - uPal[i]; float dist = dot(d, d); if (dist < best) { best = dist; pick = uPal[i]; } }
	}
	o = vec4(pick / 255.0, 1.0);
}`,hp=t=>{const e=t||4;return e<=2?null:e<=4?ep:e<=6?tp:e<=8?np:e===12?ip:e===14?rp:null};let en,wh=0;const my=2e3;function gy(){const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;t.addEventListener("webglcontextlost",a=>{a.preventDefault(),en&&en.canvas===t&&(en=void 0)});const n=(a,l)=>{const c=e.createShader(a);return e.shaderSource(c,l),e.compileShader(c),c},i=e.createProgram();if(e.attachShader(i,n(e.VERTEX_SHADER,fy)),e.attachShader(i,n(e.FRAGMENT_SHADER,py)),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return console.error("pixelArtGl:",e.getProgramInfoLog(i)),null;e.useProgram(i),e.bindTexture(e.TEXTURE_2D,e.createTexture());for(const a of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,a,e.NEAREST);for(const a of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,a,e.CLAMP_TO_EDGE);e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const r=Object.fromEntries(["uSrc","uSrcSize","uDstSize","uPal","uPalN","uDScale"].map(a=>[a,e.getUniformLocation(i,a)])),s=e.getParameter(e.MAX_VIEWPORT_DIMS),o=Math.min(e.getParameter(e.MAX_TEXTURE_SIZE),s[0],s[1]);return{canvas:t,gl:e,u:r,palette:null,flat:new Float32Array(xa*3),maxSize:o}}const _y=t=>up&&hp(t)!==null;function xy(t,e,n,i,r,s,o){const a=hp(s);if(!up||!a||((en===void 0||en===null&&performance.now()>=wh)&&(en=gy(),en||(wh=performance.now()+my)),!en||en.gl.isContextLost()))return!1;const{canvas:l,gl:c,u,maxSize:d}=en;return t.canvas.width>d||t.canvas.height>d||i>d||r>d?!1:((l.width!==i||l.height!==r)&&(l.width=i,l.height=r),c.viewport(0,0,i,r),c.uniform1i(u.uSrc,0),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,t.canvas),en.palette!==a&&(en.flat=new Float32Array(xa*3),a.forEach((h,f)=>en.flat.set(h,f*3)),en.palette=a),c.uniform3fv(u.uPal,en.flat),c.uniform1i(u.uPalN,a.length),c.uniform2f(u.uSrcSize,e,n),c.uniform2f(u.uDstSize,i,r),c.uniform1f(u.uDScale,o>0?32*.4*o:0),c.drawArrays(c.TRIANGLES,0,3),t.save(),t.globalCompositeOperation="copy",t.imageSmoothingEnabled=!1,t.drawImage(l,0,0,i,r,0,0,e,n),t.restore(),!0)}const yy=(t,e,n,i,r)=>{if(dp(t,r),r.isPixelArt&&i){const s=r.postProcessing.pixelArtDepth??4,o=r.postProcessing.pixelArtDither??0;xy(t,r.w,r.h,i.width,i.height,s,o)||dy(t,r.w,r.h,i,s,o,r.palette)}fp(e,n,r)},dp=(t,e)=>{e.shapePattern&&!e.isPixelArt&&(t.globalCompositeOperation="source-atop",t.fillStyle=e.shapePattern,t.fillRect(0,0,e.w,e.h),t.globalCompositeOperation="source-over"),e.fxEnabled&&e.postProcessingEnabled.fog&&Fx(t,e.w,e.h,e.postProcessing.fog,e.isDarkMode,e.FL+e.layerAvgZ)},fp=(t,e,n)=>{const i=n.postProcessing.glow,r=n.fxEnabled&&n.postProcessingEnabled.dof?Math.min(Math.abs(n.layerAvgZ-n.fxFocusDist)/1e3*(n.FL/400)*4,30*n.postProcessing.dof)*n.scale:0;n.dofPrint&&Kx(n.dofPrint,e,r);const s=n.dofPrint?0:r;n.fxEnabled&&n.postProcessingEnabled.glow&&i>.01&&Ux(t,e,i,s,n.isDarkMode,n.scale),Zl(t,e,s)},My=(t,e,n)=>(t.current||(t.current=document.createElement("canvas")),(t.current.width!==e||t.current.height!==n)&&(t.current.width=e,t.current.height=n),t.current),il={x:0,y:0};function mo(t,e,n,i,r,s){const o=e.state,a=e.renderScale??1,l=e.isDrawing,c=e.currentPoints,u=i.isCinematic,d=i.fxEnabled,h=i.isPixelArt,f=i.pSize*a,p=i.FL,x=i.fxFocusDist,m=i.effectiveCameraZ,g=i.viewZoom,y=i.viewPan,S=i.centerXScreen,M=i.centerYScreen,b=i.logicalCenterX,v=i.logicalCenterY,_=i.camRot,w=i.cosR,A=i.sinR,C=i.poiX,L=i.poiY,O=i.isArcOrOrbit,P=i.arcPivotScale,D=i.distortionK,I=i.currentCamera,U=i.w,F=i.h,W=i.activeZ,G=i.wiggleFrame,Y=i.shapePattern,se=Math.round(Math.abs(t/Ue));if(o.hiddenLayers.includes(se))return!1;const ne=Ri(o),Pe=u&&!ne,q=Pe&&o.locked3DLayers.includes(se),ue=e.shapesByZ.get(t)||[],de=o.isAnimationMode&&(!Pe||o.isAnimationFlatZ),xe=de?0:t*o.layerSpacingFactor,ce=de?0:!Pe||q?xe:xe*Hi,ge=q?0:I.x,Se=q?0:I.y,Be=de?Pe?m-I.z:0:q?0:ne?I.z:m,Ne=ce-Be,Le=Pe?p:pn;if(Le+Ne<=ha)return!1;const Ce=Le/(Le+Ne),qe=Le+Ne<250?Math.max(0,(Le+Ne-ha)/200):1;if(qe<=0)return!1;const tt=e.helperCanvasRef.current.getContext("2d");tt.clearRect(0,0,U,F),tt.globalAlpha=1,tt.globalCompositeOperation="source-over";let ht=!1;const ke=ne&&o.locked3DLayers.includes(se);let ct=ne?o.isAnimationMode?I.z-m:t*o.layerSpacingFactor*(ke?1:Hi)-(ke?0:m):Ne;const it={z:t,isLocked3D:q,camX:ge,camY:Se,layerScale:Ce,layerOpacity:qe},Ye={isCinematic:Pe,camera:I,viewZoom:g,viewPan:y,centerXScreen:S,centerYScreen:M,distortCenterX:b,distortCenterY:v,camRot:_,cosR:w,sinR:A,poiX:C,poiY:L,isArcOrOrbit:O,arcPivotScale:P,distortionK:D,distortOrigin:i.distortOrigin,cinematicType:o.cinematicType,shake:e.lastShakeRef.current,flatDistort:og(ne,D,ke)?{...Oa(o)?{cx:S,cy:M,hx:S,hy:M}:ag(o.format,I.z,o.isAnimationMode,g,y,S,M),k:D}:null},ut=o.mode==="drawing"&&o.tool==="move"&&e.transformState.isActive,Ct=Zf(it,Ye),k=ut&&o.moveAllLayers?uy(Ct,e.transformState,Gf(o,t)):Ct,gt=(me,ye)=>{const R={x:0,y:0,scale:0,opacity:0};return k(me,ye,R),R};d&&o.postProcessingEnabled.particles&&o.postProcessing.particles>.01&&Qx(tt,e.particles,gt,{z:t,intensity:o.postProcessing.particles,type:o.postProcessing.particleType,size:o.postProcessing.particleSize??1})&&(ht=!0);const dt={isPixelArt:h,pSize:f,S:a,viewZoom:g,pixelArtSize:o.postProcessing.pixelArtSize,layerRenderModes:o.layerRenderModes,layerGradParams:o.layerGradParams},mt=d&&o.postProcessingEnabled.wiggle,re=ut&&!o.moveAllLayers,pe=o.currentLayerIndex*-Ue;if(s?.ready?(s.drawTo(tt),ht=s.inked):cu(tt,ue,(me,ye)=>{if(ye.points.length===0)return;let R=0,E=0;mt&&(Jf(ye.id,G,o.postProcessing.wiggle,a,h,f,il,ye.type==="image"),R=il.x,E=il.y);let V=ye.points,oe=ye;if(re&&ye.zIndex===pe){const Q=cy(ye,e.transformState);V=Q.points,oe=Q.previewShape}if(ye.type==="text"&&ye.text){ny(me,oe,V[0],gt,R,E,{layerRenderModes:o.layerRenderModes,layerGradParams:o.layerGradParams})&&(ht=!0);return}if(ye.type==="image"){qf(me,ye,V.map(Q=>gt(Q.x,Q.y)),o.images,R,E,{world:V,project:gt})&&(ht=!0);return}ay(me,ye,V,k,gt,R,E,dt)&&(ht=!0)}),s?.keep(tt.canvas,ht),!e.skipLiveStroke&&l&&c.length>0&&t===W&&hy(tt,c,gt,{tool:o.tool,palette:o.palette,currentColorIndex:o.currentColorIndex,currentBrushThickness:o.currentBrushThickness,isDrawBehind:o.isDrawBehind,isDrawInside:o.isDrawInside,isSymmetryEnabled:o.isSymmetryEnabled,viewZoom:g})&&(ht=!0),ht){const me=Math.max(2,o.postProcessing.pixelArtSize||4)*a,ye=h?My(e.pixelCanvasRef,Math.ceil(U/me),Math.ceil(F/me)):null,R={w:U,h:F,scale:a,shapePattern:Y,isPixelArt:h,fxEnabled:d,FL:p,layerAvgZ:ct,fxFocusDist:x,isDarkMode:o.isDarkMode,palette:o.palette,postProcessing:{fog:o.postProcessing.fog,pixelArtSize:o.postProcessing.pixelArtSize,pixelArtDepth:o.postProcessing.pixelArtDepth,pixelArtDither:o.postProcessing.pixelArtDither,glow:o.postProcessing.glow,dof:o.postProcessing.dof},postProcessingEnabled:{fog:o.postProcessingEnabled.fog,glow:o.postProcessingEnabled.glow,dof:o.postProcessingEnabled.dof},dofPrint:i.dofPrint},E=e.helperCanvasRef.current;r&&ye?(dp(tt,R),r.add(tt,U,F,ye,{depth:R.postProcessing.pixelArtDepth??4,dither:R.postProcessing.pixelArtDither??0,palette:R.palette},()=>fp(n,E,R))):yy(tt,n,E,ye,R)}return ht}const vy=new Set(["shapes","history","historyIndex","layerBrushSettings","isDirty","isDrawing"]),Sy=2,Ey={on:typeof window>"u"||new URLSearchParams(window.location.search).get("drawcache")!=="0"};function by(t,e){if(t===e)return!0;const n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(i=>t[i]===e[i]||vy.has(i))}function wy(t,e){return t.length===e.length&&t.every((n,i)=>n===e[i]||n.length===e[i].length&&n.every((r,s)=>r===e[i][s]))}class du{canvas=null;shapes=[];still=0;ready=!1;inked=!1;watch(e){wy(this.shapes,e)?this.still++:(this.still=0,this.ready=!1),this.shapes=e}reset(){this.still=-1,this.ready=!1}drawTo(e){this.inked&&e.drawImage(this.canvas,0,0)}keep(e,n){if(!(this.ready||this.still<Sy)){if(n){this.canvas||(this.canvas=document.createElement("canvas"),this.canvas.addEventListener("contextlost",Ir),this.canvas.addEventListener("contextrestored",Ir));const i=this.canvas;(i.width!==e.width||i.height!==e.height)&&(i.width=e.width,i.height=e.height);const r=i.getContext("2d");if(!r||Th(r)||Th(e.getContext("2d")))return;r.globalCompositeOperation="copy",r.drawImage(e,0,0)}this.inked=n,this.ready=!0}}release(){this.canvas&&(this.canvas.width=this.canvas.height=0),this.canvas=null,this.reset()}}const Th=t=>!t||!!t.isContextLost?.(),Ms=new du,jl=new du;let vs=[];const Ah=()=>[Ms,jl,...vs];let Zo=null;function Ir(){Zo=null}let Rh=!1;function Ty(){Rh||(Rh=!0,window.addEventListener(hf,Ir),document.fonts?.addEventListener?.("loadingdone",Ir),document.addEventListener("visibilitychange",Ir),window.addEventListener("pageshow",Ir))}function Ay(t,e,n,i,r,s){if(e.skipCinematicOverlays||e.renderZsOverride||(e.renderScale??1)!==1)return!1;const o=e.state;if(o.moveAllLayers&&o.tool==="move"&&e.transformState.isActive)return!1;if(!Ey.on||o.mode!=="drawing"||o.isAnimationMode)return Ah().forEach(h=>h.release()),vs=[],Zo=null,!1;Ty();const a=n.currentCamera,l=Zo;(!l||l.canvas!==t.canvas||l.w!==n.w||l.h!==n.h||l.pattern!==n.shapePattern||l.camera.x!==a.x||l.camera.y!==a.y||l.camera.z!==a.z||l.camera.rotation!==a.rotation||!by(l.state,o))&&Ah().forEach(h=>h.reset()),Zo={state:o,canvas:t.canvas,camera:{...a},w:n.w,h:n.h,pattern:n.shapePattern};const c=h=>e.shapesByZ.get(h)??[],u=r.filter(h=>h>n.activeZ),d=r.filter(h=>h<n.activeZ);if(Ms.watch(u.map(c)),Ms.ready)Ms.drawTo(i);else{let h=!1;for(const f of u)s(f,null)&&(h=!0);Ms.keep(i.canvas,h)}for(r.includes(n.activeZ)&&(jl.watch([c(n.activeZ)]),s(n.activeZ,o.tool==="move"&&e.transformState.isActive?null:jl));vs.length>d.length;)vs.pop().release();return d.forEach((h,f)=>{const p=vs[f]??=new du;p.watch([c(h)]),p.ready?p.drawTo(i):p.keep(e.helperCanvasRef.current,s(h,null))}),!0}const Ko=typeof window<"u"?new URLSearchParams(window.location.search).get("pixelbatch"):null,Ry=()=>typeof navigator<"u"&&(/^Apple/.test(navigator.vendor)||/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),Cy=Ko==="1"||Ko==="atlas"||Ko!=="0"&&!Ry(),Ch=new WeakMap,Py=(t,e)=>{if(e===0)return t;let n=Ch.get(t);n||Ch.set(t,n=[]);const i=n[e-1]??(n[e-1]=document.createElement("canvas"));return(i.width!==t.width||i.height!==t.height)&&(i.width=t.width,i.height=t.height),i},Ph=new WeakMap,go=8192,Ly=12;function Iy(t){let e=Ph.get(t);e||Ph.set(t,e={gpu:document.createElement("canvas"),cpu:document.createElement("canvas"),cols:0,tiles:0,tile:null});const n=t.width,i=t.height,r=Math.max(1,Math.min(4,Math.floor(go/n))),s=Math.max(1,Math.min(Math.ceil(Ly/r),Math.floor(go/i)));return(e.gpu.width!==r*n||e.gpu.height!==s*i)&&(e.gpu.width=e.cpu.width=r*n,e.gpu.height=e.cpu.height=s*i,e.tile=null),e.cols=r,e.tiles=n>go||i>go?0:r*s,e}const Dy=(t,e,n,i,r,s,o)=>{const a=t.gpu.getContext("2d");a.imageSmoothingEnabled=!1,e===0&&a.clearRect(0,0,t.gpu.width,t.gpu.height),a.drawImage(n,0,0,i,r,e%t.cols*s,Math.floor(e/t.cols)*o,s,o)},Ny=(t,e,n)=>{const i=t.cpu.getContext("2d",{willReadFrequently:!0});return i.globalCompositeOperation="copy",i.imageSmoothingEnabled=!1,i.drawImage(t.gpu,0,0),i.getImageData(0,0,t.cpu.width,Math.ceil(e/t.cols)*n).data},Oy=(t,e,n,i,r,s)=>{const o=t.gpu.width*4,a=n%t.cols*r*4,l=Math.floor(n/t.cols)*s;for(let c=0;c<s;c++){const u=(l+c)*o+a;i.set(e.subarray(u,u+r*4),c*r*4)}},Fy=()=>Cy;function Uy(){const t=[];let e=null,n=null,i=0;return{add(r,s,o,a,l,c){const u=t.length;u===0&&(e=a,n=Ko==="atlas"?Iy(a):null);let d=null;n&&u<n.tiles?(Dy(n,u,r.canvas,s,o,a.width,a.height),i=u+1):ap(r.canvas,s,o,d=Py(e,u)),t.push({ctx:r,w:s,h:o,buffer:d,alpha:r.globalAlpha,s:l,then:c})},flush(){if(!e||t.length===0)return;const r=e.width,s=e.height,o=n&&i?Ny(n,i,s):null;t.forEach((a,l)=>{if(a.ctx.globalAlpha=a.alpha,a.buffer)cp(a.ctx,a.w,a.h,a.buffer,a.s.depth,a.s.dither,a.s.palette);else{const c=n.tile??(n.tile=new ImageData(r,s));Oy(n,o,l,c.data,r,s),sp(c.data,r,s,a.s.depth,a.s.dither,a.s.palette),e.getContext("2d",{willReadFrequently:!0}).putImageData(c,0,0),lp(a.ctx,a.w,a.h,e)}a.then()}),t.length=0}}}const ky="modulepreload",By=function(t,e){return new URL(t,e).href},Lh={},zy=function(e,n,i){let r=Promise.resolve();if(n&&n.length>0){let o=function(u){return Promise.all(u.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");r=o(n.map(u=>{if(u=By(u,i),u in Lh)return;Lh[u]=!0;const d=u.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!i)for(let x=a.length-1;x>=0;x--){const m=a[x];if(m.href===u&&(!d||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${h}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":ky,d||(p.as="script"),p.crossOrigin="",p.href=u,c&&p.setAttribute("nonce",c),document.head.appendChild(p),d)return new Promise((x,m)=>{p.addEventListener("load",x),p.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return r.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return e().catch(s)})};let Tr=null;const Hy=new Set,Ih=()=>Hy.forEach(t=>t()),Gy=()=>Tr;function Vy(t,e,n,i=!1){if(Tr){i&&!Tr.inExport&&(Tr={...Tr,inExport:!0},Ih());return}Tr={kind:t,inExport:i},console.warn(`[SuperRiso] switched off: ${e}`,n??""),Ih()}let Wy=!1;const Xy=()=>Wy;let Dh=null,rl=!1,Nh=0;function Yy(){return!rl&&performance.now()>=Nh&&!Gy()&&(rl=!0,zy(()=>import("./_sin-super-riso-B2dziO2z.js"),[],import.meta.url).then(t=>{Dh=t}).catch(t=>{rl=!1,Nh=performance.now()+5e3,Vy("load","the engine module failed to load",t)})),Dh}const $y=.4,qy=.22,ds=(t,e,n)=>(t.current||(t.current=document.createElement("canvas")),(t.current.width!==Math.floor(e)||t.current.height!==Math.floor(n))&&(t.current.width=e,t.current.height=n),t.current);function Zy(t,e){const n=e.state,i=e.isDrawing,r=e.currentPoints,s=n.mode==="cinematic",o=s&&n.fxMasterEnabled,a=o&&n.postProcessingEnabled.pixelArt,l=Ri(n),c=performance.now(),u=c-e.lastRenderTimeRef.current;if(i&&n.mode==="drawing"&&u<d0)return;e.lastRenderTimeRef.current=c;const d=a?Math.max(2,n.postProcessing.pixelArtSize||4):1;let h=l?au(n):{...e.cameraRef.current},f=n.viewZoomOffset;const p=t.canvas;f=Ex(h,f,a&&!l,s,n.pointOfInterest,n.currentLayerIndex,n.focalLength,d,e.w||p.width,e.getActiveZ).viewZoomOffset;const x=h.z+(s?f:0);let m=n.focalLength;if(s&&n.cinematicType==="zoom"){const R=(Math.sin(e.accumulatedTimeRef.current*.4)+1)/2;m=1250*Math.pow(32,R)}let g=s?n.postProcessing.focusDist:800;const y=pe=>{const me=pe*-Ue*n.layerSpacingFactor,ye=n.locked3DLayers.includes(pe);return(!s||ye?me:me*Hi)-(ye?0:x)},S=s&&n.postProcessing.focusSweep===1&&n.postProcessingEnabled.dof&&!n.isAnimationMode?e.sortedZs.filter(pe=>(e.shapesByZ.get(pe)?.length??0)>0).map(pe=>Math.round(Math.abs(pe/Ue))).filter(pe=>pe<n.totalLayers&&!n.hiddenLayers.includes(pe)&&!n.locked3DLayers.includes(pe)).sort((pe,me)=>pe-me):null,M=Rx(n.postProcessing.focusSweepHold),b=S?Px(e.exportFrame?e.accumulatedHandheldTimeRef.current/M:Cx(e.accumulatedHandheldTimeRef.current,M),S):null;if(b)g=Math.max(ha-m,y(b.from)+(y(b.to)-y(b.from))*b.k);else if(s&&n.postProcessing.focusTargetLayer!==void 0&&n.postProcessing.focusTargetLayer!==-1){const pe=n.cinematicType==="storytelling"&&n.postProcessingEnabled.dof?e.storyFocusRef.current:null,me=pe!==null?pe:n.postProcessing.focusTargetLayer;me>=0&&me<n.totalLayers&&(g=y(me))}s&&n.isAnimationMode&&(n.isAnimationFlatZ||l)&&(g=h.z-x);const v=e.renderScale??1,_=e.w||p.width,w=e.h||p.height,A=_*v,C=w*v,L=o&&n.postProcessingEnabled.grain&&n.postProcessing.grain>.01;if(p.width!==Math.floor(A)||p.height!==Math.floor(C)){if(p.width=A,p.height=C,L){const me=xh(_,w,v);me&&(e.noiseCanvasRef.current=me)}else e.noiseCanvasRef.current=null;const pe=_h(v);pe&&(e.shapePatternRef.current=t.createPattern(pe,"repeat"))}if(ds(e.offscreenCanvasRef,A,C),ds(e.helperCanvasRef,A,C),ds(e.compositionCanvasRef,A,C),ds(e.tempCanvasRef,A,C),ds(e.pixelCanvasRef,Math.ceil(A/4),Math.ceil(C/4)),L&&!e.noiseCanvasRef.current&&(e.noiseCanvasRef.current=xh(_,w,v)),!e.shapePatternRef.current){const pe=_h(v);pe&&(e.shapePatternRef.current=t.createPattern(pe,"repeat"))}const O=e.offscreenCanvasRef.current.getContext("2d"),P=n.postProcessingEnabled.superRiso&&!Xy()?Yy():null,D=o?P:null,I=D&&{settings:n.postProcessing.superRiso,isDarkMode:n.isDarkMode,isPixelArt:a,shapes:n.shapes,hiddenLayers:n.hiddenLayers,isLive:!e.skipCinematicOverlays,renderScale:v,exportFrame:e.exportFrame,info:{preset:n.cinematicType,speed:n.cinematicSpeed??1}};D&&I&&D.beginSuperRisoFrame(A,C,I),nx(t,A,C,n.isDarkMode,a,e.paperImg);const U=n.mode==="drawing"||l?n.drawingZoom:1;let F=n.mode==="drawing"||l?n.drawingPan:{x:0,y:0};F||(F={x:0,y:0}),n.mode==="cinematic"&&n.cinematicType==="arc"&&(F={x:Math.sin(e.accumulatedTimeRef.current*.2)*15,y:0});const W=Ff(n);W&&(F={x:F.x+W.x,y:F.y+W.y}),a&&(F={x:Math.round(F.x/d)*d,y:Math.round(F.y/d)*d});const G=A/2,Y=C/2,se=_/2,ne=w/2;O.setTransform(1,0,0,1,0,0),O.clearRect(0,0,A,C);const Pe=e.shapesByZ,q=e.sortedZs,ue=e.getActiveZ(n.currentLayerIndex);let de=q;if(i&&r.length>0&&!Pe.has(ue)&&(de=[...de,ue].sort((pe,me)=>me-pe)),e.renderZsOverride&&(de=e.renderZsOverride),n.isAnimationMode){const pe=n.currentLayerIndex*-Ue,me=new Set(n.locked3DLayers.map(ye=>ye*-Ue));de=de.filter(ye=>ye===pe||me.has(ye))}const xe=h.rotation||0,ce=xe!==0?Math.cos(xe):1,ge=xe!==0?Math.sin(xe):0,Se=n.pointOfInterest,Be=Se?Se.x:0,Ne=Se?Se.y:0,Le=Se?Se.z*Hi:(n.totalLayers-1)/2*-Ue*Hi,Ce=(n.cinematicType==="arc"||n.cinematicType==="orbit")&&s,qe=Ce?Le-x:0,tt=Ce?m/(m+qe):0;e.drawnFrameRef.current={camera:{x:h.x,y:h.y,z:h.z,rotation:h.rotation||0},viewZoomOffset:f,focalLength:m,isArcOrOrbit:Ce,arcPivotScale:tt,pivotPoiX:Be,pivotPoiY:Ne,cinematicType:n.cinematicType,shake:{...e.lastShakeRef.current}};const ht=o&&n.postProcessingEnabled.distortion?n.postProcessing.distortion:0,ke=Math.abs(ht)>.01?ht*-.8*(500/m):0,ct=30*n.postProcessing.dof*v,it=Yx()&&I&&n.postProcessingEnabled.dof&&ct>.5?qx(A,C,ct):null,Ye={isCinematic:s,fxEnabled:o,isPixelArt:a,pSize:d,currentCamera:h,effectiveCameraZ:x,FL:m,fxFocusDist:g,viewZoom:U*v,viewPan:{x:F.x*v,y:F.y*v},centerXScreen:G,centerYScreen:Y,logicalCenterX:se,logicalCenterY:ne,w:A,h:C,camRot:xe,cosR:ce,sinR:ge,poiX:Be,poiY:Ne,isArcOrOrbit:Ce,arcPivotScale:tt,distortionK:ke,distortOrigin:ke!==0?ug(n,U):null,activeZ:ue,wiggleFrame:e.wiggleFrameRef.current,shapePattern:e.shapePatternRef.current,dofPrint:it};if(!s&&n.isAnimationMode&&n.isOnionSkinEnabled&&!n.isExporting){const pe=f0(n);pe.prev!==null&&(O.globalAlpha=$y,mo(pe.prev*-Ue,e,O,Ye),O.globalAlpha=1),pe.next!==null&&(O.globalAlpha=qy,mo(pe.next*-Ue,e,O,Ye),O.globalAlpha=1)}const ut=a&&Fy()&&!_y(n.postProcessing.pixelArtDepth??4)?Uy():null;if(Ay(t,e,Ye,O,de,(pe,me)=>mo(pe,e,O,Ye,null,me))||de.forEach(pe=>{mo(pe,e,O,Ye,ut)}),ut?.flush(),I){const pe=e.cameraRef.current,me=e.lastShakeRef.current,ye=R=>Math.round(R*1e4)/1e4;I.scene=n,I.motion=[ye(pe.x-me.x),ye(pe.y-me.y),ye(pe.z-me.z),ye((pe.rotation||0)-(me.r??0)),m,b?b.from+b.k*(b.to-b.from):e.storyFocusRef.current??-1,e.transformState.isActive?c:0],I.anim=[n.postProcessingEnabled.wiggle?Ye.wiggleFrame:0,n.postProcessingEnabled.particles?c:0,me.x,me.y,me.z,me.r??0],I.playing=n.isAnimationMode&&n.isAnimationPlaying}const Ct=D!==null&&I!==null&&D.applySuperRiso(O,A,C,I);o&&n.postProcessingEnabled.riso&&n.postProcessing.riso>.01&&e.risoGrain&&kx(O,A,C,n.postProcessing.riso,e.risoGrain,e.helperCanvasRef.current.getContext("2d"),v),it&&jx(O,e.offscreenCanvasRef.current,it);const k=n.postProcessing.chromaticAberration,gt=o&&n.postProcessingEnabled.chromaticAberration&&k>.01;t.globalCompositeOperation=Ct||n.isDarkMode?"source-over":"multiply",gt?Bx(t,e.offscreenCanvasRef.current,e.helperCanvasRef.current,e.compositionCanvasRef.current,A,C,k,n.isDarkMode):t.drawImage(e.offscreenCanvasRef.current,0,0),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",o&&n.postProcessingEnabled.vignette&&zx(t,A,C,n.postProcessing.vignette);const dt=o&&n.postProcessingEnabled.grain?n.postProcessing.grain:0;if(dt>.01&&e.noiseCanvasRef.current&&Hx(t,e.noiseCanvasRef.current,A,C,dt,e.skipCinematicOverlays?Ua(j_+(e.exportFrame?.index??0)):Math.random),o&&n.postProcessingEnabled.grunge&&e.grungeImg){const pe=e.skipCinematicOverlays?e.exportFrame?Math.floor(e.exportFrame.index*1e3/(e.exportFrame.fps*350)):0:Math.floor(Date.now()/350);Gx(t,e.grungeImg,A,C,n.postProcessing.grungeIntensity??.5,pe)}if(!e.skipCinematicOverlays){if(e.transformHandlesRef.current=ox(t,A,C,n.mode,n.tool,e.transformState,n.currentLayerIndex,n.drawingZoom,n.drawingPan,h.z,e.flipButtonsEl,Ue,n.isLayerSelected&&!n.isExporting),s&&!l&&Se&&e.poiMarkerSetAtRef.current>0){const pe=Se.z*n.layerSpacingFactor*Hi,me=pe-x;if(m+me>ha){const R=ux({z:pe,isLocked3D:!1,camX:h.x,camY:h.y,layerScale:m/(m+me),layerOpacity:1},{isCinematic:s,camera:h,viewZoom:U,viewPan:F,centerXScreen:G,centerYScreen:Y,distortCenterX:se,distortCenterY:ne,camRot:xe,cosR:ce,sinR:ge,poiX:Be,poiY:Ne,isArcOrOrbit:Ce,arcPivotScale:tt,distortionK:ke,distortOrigin:Ye.distortOrigin,cinematicType:n.cinematicType,shake:e.lastShakeRef.current})(Se.x,Se.y);cx(t,R.x,R.y,e.poiMarkerSetAtRef.current,performance.now())}}n.mode==="drawing"&&n.isSymmetryEnabled&&!n.isExporting&&hx(t,A,C,n.drawingPan?.x||0),n.mode==="drawing"&&n.gridEnabled&&!n.isUIHidden&&!n.isExporting&&_x(t,A,C,n.drawingZoom||1,n.drawingPan?.x||0,n.drawingPan?.y||0),(n.mode==="drawing"||l)&&n.format&&!n.isUIHidden&&!n.isExporting&&!Oa(n)&&Sx(t,A,C,n.drawingZoom||1,n.drawingPan||{x:0,y:0},Na(n.format,h.z,n.isAnimationMode),n.isDarkMode)}const mt=Date.now(),re=Math.min((mt-e.lastTimeRef.current)/1e3,.1);if(e.lastTimeRef.current=mt,s){const pe=ex(re,mt,e.accumulatedTimeRef.current,e.accumulatedHandheldTimeRef.current,n.cinematicSpeed??1,n.cinematicType,n.camera,n.totalLayers,n.isHandheldEnabled,n.handheldIntensity,Be,Ne,Le,e.orbitRef.current,e.waypoints,n.focalLength,n.viewZoomOffset,n.layerSpacingFactor,Math.min(_,w));e.accumulatedTimeRef.current=pe.accumulatedTime,e.accumulatedHandheldTimeRef.current=pe.accumulatedHandheldTime,e.wiggleFrameRef.current=pe.wiggleFrame,e.cameraRef.current=pe.newCamera,e.storyFocusRef.current=pe.focusLayerIndex,e.lastShakeRef.current=pe.newShake}}const Ky=(t,e)=>{const n=document.createElement("canvas"),i=n.getContext("2d",{alpha:!1}),r=document.createElement("canvas"),s=document.createElement("canvas"),o=document.createElement("canvas"),a=document.createElement("canvas");a.width=1,a.height=1;const l={current:t.shapePattern},c={current:t.noiseCanvas},u={current:null};return{render:(f=t)=>{const p={current:null},x={state:t.state,isDrawing:!1,currentPoints:[],shapesByZ:f.shapesByZ,waypoints:[],sortedZs:f.sortedZs,transformState:{isActive:!1,mode:"none",startP:{x:0,y:0},startTransform:{x:0,y:0,scale:1,rotation:0},centerX:0,centerY:0,layerBB:null,currentTransform:{x:0,y:0,scale:1,rotation:0},engaged:!1},cameraRef:{current:{...t.camera}},storyFocusRef:{current:null},lastShakeRef:{current:{x:0,y:0,z:0}},transformHandlesRef:p,poiMarkerSetAtRef:{current:0},drawnFrameRef:{current:null},lastRenderTimeRef:{current:0},orbitRef:{current:{azimuth:0,elevation:.2,targetAzimuth:0,targetElevation:.2,panOffsetX:0,panOffsetY:0}},accumulatedTimeRef:{current:0},accumulatedHandheldTimeRef:{current:0},lastTimeRef:{current:Date.now()},wiggleFrameRef:{current:0},shapePatternRef:l,offscreenCanvasRef:{current:r},helperCanvasRef:{current:s},compositionCanvasRef:{current:o},pixelCanvasRef:{current:a},tempCanvasRef:u,noiseCanvasRef:c,paperImg:t.paperImg,risoGrain:t.risoGrain,grungeImg:t.grungeImg,particles:t.particles,flipButtonsEl:null,w:t.w,h:t.h,getActiveZ:t.getActiveZ,skipLiveStroke:!0,skipCinematicOverlays:!0,renderScale:e};return Zy(i,x),{canvas:n,layers:r}},release:()=>{for(const f of[n,r,s,o,a,u.current])f&&(f.width=f.height=0)}}},jy=(t,e,n)=>{const i=Ky({...t,state:{...t.state,isOnionSkinEnabled:!1}},e);return t.state.isDarkMode,{render:o=>{const{layers:a}=i.render(o);return a},release:()=>{i.release()}}},Jy={pharma:["Inter","700",r0],noir:["Courier Prime","700",s0],mansion:["Cinzel","700",o0],comic:["Bangers","400",a0],dungeons:["Inknut Antiqua","700",l0]},Qy=t=>new URL(t,import.meta.url).href,Oh=new Map;function eM(t){const e=new Set;for(const n of t)n.type==="text"&&n.text&&e.add($f(n.font));return Promise.all([...e].map(n=>{let i=Oh.get(n);if(!i){const[r,s,o]=Jy[n];i=new FontFace(r,`url(${Qy(o)})`,{weight:s}).load().then(l=>{document.fonts.add(l)}),Oh.set(n,i)}return i}))}const Fh=new WeakMap;function fu(t){let e=Fh.get(t);if(!e){const n=Lf(t.meta)??Js(),i=w_(Ft,{type:"LOAD_PROJECT",payload:{...t,meta:n}}),r=Object.fromEntries(Object.keys(i.postProcessingEnabled).map(s=>[s,!1]));e={...i,mode:"drawing",drawingZoom:1,drawingPan:{x:0,y:0},postProcessingEnabled:r},Fh.set(t,e)}return e}const tM=t=>{const e=new Map;for(const n of t)e.has(n.zIndex)||e.set(n.zIndex,[]),e.get(n.zIndex).push(n);return e};async function nM(t){const e=JSON.parse(new TextDecoder("utf-8").decode(t));if(!e||typeof e!="object"||!Array.isArray(e.shapes))throw new Error("no es un proyecto de Diorame");const n=e;return await eM(fu(n).shapes),n}var zi=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(zi||{});const iM=[0,1],pp=[1,0],mp=[2,3],gp=[3,2],rM={L:iM,M:pp,Q:mp,H:gp},sM=/^\d*$/,oM=/^[A-Z0-9 $%*+./:-]*$/,sl="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",pu=1,mu=40,Uh=3,aM=3,_o=40,lM=10,_p=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],xp=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]];class cM{constructor(e,n,i,r){if(this.version=e,this.ecc=n,e<pu||e>mu)throw new RangeError("Version value out of range");if(r<-1||r>7)throw new RangeError("Mask value out of range");this.size=e*4+17;const s=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(s.slice()),this.types.push(s.map(()=>0));this.drawFunctionPatterns();const o=this.addEccAndInterleave(i);if(this.drawCodewords(o),r===-1){let a=1e9;for(let l=0;l<8;l++){this.applyMask(l),this.drawFormatBits(l);const c=this.getPenaltyScore();c<a&&(r=l,a=c),this.applyMask(l)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let i=0;i<this.size;i++)this.setFunctionModule(6,i,i%2===0,zi.Timing),this.setFunctionModule(i,6,i%2===0,zi.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);const e=this.getAlignmentPatternPositions(),n=e.length;for(let i=0;i<n;i++)for(let r=0;r<n;r++)i===0&&r===0||i===0&&r===n-1||i===n-1&&r===0||this.drawAlignmentPattern(e[i],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){const n=this.ecc[1]<<3|e;let i=n;for(let s=0;s<10;s++)i=i<<1^(i>>>9)*1335;const r=(n<<10|i)^21522;for(let s=0;s<=5;s++)this.setFunctionModule(8,s,Xn(r,s));this.setFunctionModule(8,7,Xn(r,6)),this.setFunctionModule(8,8,Xn(r,7)),this.setFunctionModule(7,8,Xn(r,8));for(let s=9;s<15;s++)this.setFunctionModule(14-s,8,Xn(r,s));for(let s=0;s<8;s++)this.setFunctionModule(this.size-1-s,8,Xn(r,s));for(let s=8;s<15;s++)this.setFunctionModule(8,this.size-15+s,Xn(r,s));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let i=0;i<12;i++)e=e<<1^(e>>>11)*7973;const n=this.version<<12|e;for(let i=0;i<18;i++){const r=Xn(n,i),s=this.size-11+i%3,o=Math.floor(i/3);this.setFunctionModule(s,o,r),this.setFunctionModule(o,s,r)}}drawFinderPattern(e,n){for(let i=-4;i<=4;i++)for(let r=-4;r<=4;r++){const s=Math.max(Math.abs(r),Math.abs(i)),o=e+r,a=n+i;o>=0&&o<this.size&&a>=0&&a<this.size&&this.setFunctionModule(o,a,s!==2&&s!==4,zi.Position)}}drawAlignmentPattern(e,n){for(let i=-2;i<=2;i++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,n+i,Math.max(Math.abs(r),Math.abs(i))!==1,zi.Alignment)}setFunctionModule(e,n,i,r=zi.Function){this.modules[n][e]=i,this.types[n][e]=r}addEccAndInterleave(e){const n=this.version,i=this.ecc;if(e.length!==jo(n,i))throw new RangeError("Invalid argument");const r=xp[i[0]][n],s=_p[i[0]][n],o=Math.floor(Jl(n)/8),a=r-o%r,l=Math.floor(o/r),c=[],u=xM(s);for(let h=0,f=0;h<r;h++){const p=e.slice(f,f+l-s+(h<a?0:1));f+=p.length;const x=yM(p,u);h<a&&p.push(0),c.push(p.concat(x))}const d=[];for(let h=0;h<c[0].length;h++)c.forEach((f,p)=>{(h!==l-s||p>=a)&&d.push(f[h])});return d}drawCodewords(e){if(e.length!==Math.floor(Jl(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let i=this.size-1;i>=1;i-=2){i===6&&(i=5);for(let r=0;r<this.size;r++)for(let s=0;s<2;s++){const o=i-s,l=(i+1&2)===0?this.size-1-r:r;!this.types[l][o]&&n<e.length*8&&(this.modules[l][o]=Xn(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let i=0;i<this.size;i++){let r;switch(e){case 0:r=(i+n)%2===0;break;case 1:r=n%2===0;break;case 2:r=i%3===0;break;case 3:r=(i+n)%3===0;break;case 4:r=(Math.floor(i/3)+Math.floor(n/2))%2===0;break;case 5:r=i*n%2+i*n%3===0;break;case 6:r=(i*n%2+i*n%3)%2===0;break;case 7:r=((i+n)%2+i*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][i]&&r&&(this.modules[n][i]=!this.modules[n][i])}}getPenaltyScore(){let e=0;for(let s=0;s<this.size;s++){let o=!1,a=0;const l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[s][c]===o?(a++,a===5?e+=Uh:a>5&&e++):(this.finderPenaltyAddHistory(a,l),o||(e+=this.finderPenaltyCountPatterns(l)*_o),o=this.modules[s][c],a=1);e+=this.finderPenaltyTerminateAndCount(o,a,l)*_o}for(let s=0;s<this.size;s++){let o=!1,a=0;const l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][s]===o?(a++,a===5?e+=Uh:a>5&&e++):(this.finderPenaltyAddHistory(a,l),o||(e+=this.finderPenaltyCountPatterns(l)*_o),o=this.modules[c][s],a=1);e+=this.finderPenaltyTerminateAndCount(o,a,l)*_o}for(let s=0;s<this.size-1;s++)for(let o=0;o<this.size-1;o++){const a=this.modules[s][o];a===this.modules[s][o+1]&&a===this.modules[s+1][o]&&a===this.modules[s+1][o+1]&&(e+=aM)}let n=0;for(const s of this.modules)n=s.reduce((o,a)=>o+(a?1:0),n);const i=this.size*this.size,r=Math.ceil(Math.abs(n*20-i*10)/i)-1;return e+=r*lM,e}getAlignmentPatternPositions(){if(this.version===1)return[];{const e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,i=[6];for(let r=this.size-7;i.length<e;r-=n)i.splice(1,0,r);return i}}finderPenaltyCountPatterns(e){const n=e[1],i=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(i&&e[0]>=n*4&&e[6]>=n?1:0)+(i&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,i){return e&&(this.finderPenaltyAddHistory(n,i),n=0),n+=this.size,this.finderPenaltyAddHistory(n,i),this.finderPenaltyCountPatterns(i)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}}function ei(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let i=e-1;i>=0;i--)n.push(t>>>i&1)}function Xn(t,e){return(t>>>e&1)!==0}class gu{constructor(e,n,i){if(this.mode=e,this.numChars=n,this.bitData=i,n<0)throw new RangeError("Invalid argument");this.bitData=i.slice()}getData(){return this.bitData.slice()}}const uM=[1,10,12,14],hM=[2,9,11,13],dM=[4,8,16,16];function yp(t,e){return t[Math.floor((e+7)/17)+1]}function Mp(t){const e=[];for(const n of t)ei(n,8,e);return new gu(dM,t.length,e)}function fM(t){if(!vp(t))throw new RangeError("String contains non-numeric characters");const e=[];for(let n=0;n<t.length;){const i=Math.min(t.length-n,3);ei(Number.parseInt(t.substring(n,n+i),10),i*3+1,e),n+=i}return new gu(uM,t.length,e)}function pM(t){if(!Sp(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");const e=[];let n;for(n=0;n+2<=t.length;n+=2){let i=sl.indexOf(t.charAt(n))*45;i+=sl.indexOf(t.charAt(n+1)),ei(i,11,e)}return n<t.length&&ei(sl.indexOf(t.charAt(n)),6,e),new gu(hM,t.length,e)}function mM(t){return t===""?[]:vp(t)?[fM(t)]:Sp(t)?[pM(t)]:[Mp(_M(t))]}function vp(t){return sM.test(t)}function Sp(t){return oM.test(t)}function gM(t,e){let n=0;for(const i of t){const r=yp(i.mode,e);if(i.numChars>=1<<r)return Number.POSITIVE_INFINITY;n+=4+r+i.bitData.length}return n}function _M(t){t=encodeURI(t);const e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function Jl(t){if(t<pu||t>mu)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){const n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function jo(t,e){return Math.floor(Jl(t)/8)-_p[e[0]][t]*xp[e[0]][t]}function xM(t){if(t<1||t>255)throw new RangeError("Degree out of range");const e=[];for(let i=0;i<t-1;i++)e.push(0);e.push(1);let n=1;for(let i=0;i<t;i++){for(let r=0;r<e.length;r++)e[r]=Ql(e[r],n),r+1<e.length&&(e[r]^=e[r+1]);n=Ql(n,2)}return e}function yM(t,e){const n=e.map(i=>0);for(const i of t){const r=i^n.shift();n.push(0),e.forEach((s,o)=>n[o]^=Ql(s,r))}return n}function Ql(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let i=7;i>=0;i--)n=n<<1^(n>>>7)*285,n^=(e>>>i&1)*t;return n}function MM(t,e,n=1,i=40,r=-1,s=!0){if(!(pu<=n&&n<=i&&i<=mu)||r<-1||r>7)throw new RangeError("Invalid value");let o,a;for(o=n;;o++){const d=jo(o,e)*8,h=gM(t,o);if(h<=d){a=h;break}if(o>=i)throw new RangeError("Data too long")}for(const d of[pp,mp,gp])s&&a<=jo(o,d)*8&&(e=d);const l=[];for(const d of t){ei(d.mode[0],4,l),ei(d.numChars,yp(d.mode,o),l);for(const h of d.getData())l.push(h)}const c=jo(o,e)*8;ei(0,Math.min(4,c-l.length),l),ei(0,(8-l.length%8)%8,l);for(let d=236;l.length<c;d^=253)ei(d,8,l);const u=Array.from({length:Math.ceil(l.length/8)},()=>0);return l.forEach((d,h)=>u[h>>>3]|=d<<7-(h&7)),new cM(o,e,u,r)}function vM(t,e){const{ecc:n="L",boostEcc:i=!1,minVersion:r=1,maxVersion:s=40,maskPattern:o=-1,border:a=1}=e||{},l=typeof t=="string"?mM(t):Array.isArray(t)?[Mp(t)]:void 0;if(!l)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);const c=MM(l,rM[n],r,s,o,i),u=SM({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},a);return e?.invert&&(u.data=u.data.map(d=>d.map(h=>!h))),e?.onEncoded?.(u),u}function SM(t,e=1){if(!e)return t;const{size:n}=t,i=n+e*2;t.size=i,t.data.forEach(s=>{for(let o=0;o<e;o++)s.unshift(!1),s.push(!1)});for(let s=0;s<e;s++)t.data.unshift(Array.from({length:i},o=>!1)),t.data.push(Array.from({length:i},o=>!1));const r=zi.Border;t.types.forEach(s=>{for(let o=0;o<e;o++)s.unshift(r),s.push(r)});for(let s=0;s<e;s++)t.types.unshift(Array.from({length:i},o=>r)),t.types.push(Array.from({length:i},o=>r));return t}const EM=3;function bM(t,e){const{size:n,data:i}=vM(t,{ecc:"Q",border:EM}),r=(n-e.w)/2,s=(n-e.h)/2;let o="";for(let a=0;a<n;a++)for(let l=0;l<n;l++){const c=l>=r&&l<r+e.w&&a>=s&&a<s+e.h;i[a][l]&&!c&&(o+=`M${l} ${a}h1v1h-1z`)}return{size:n,d:o}}const xo=24,kh=2048,wM=16e6;async function Ep(t,e=()=>!0,n=wM){const i=performance.now(),r={...fu(t),isOnionSkinEnabled:!1,isAnimationMode:!1};await i0(r.images);const s=tM(r.shapes),o=[...s.keys()].sort((S,M)=>M-S),a=S=>Math.round(Math.abs(S/Ue)),l=r.format?.rect??null,c=[];for(const S of o){if(r.hiddenLayers.includes(a(S)))continue;const M=$_(s.get(S));if(!M)continue;let b=M.minX-xo,v=M.minY-xo,_=M.maxX+xo,w=M.maxY+xo;l&&(b=Math.max(b,l.x),v=Math.max(v,l.y),_=Math.min(_,l.x+l.w),w=Math.min(w,l.y+l.h)),_-b>=1&&w-v>=1&&c.push({z:S,x:b,y:v,w:_-b,h:w-v})}if(!c.length)throw new Error("vacío");const u=Math.sqrt(n/c.reduce((S,M)=>S+M.w*M.h,0)),d=Math.max(...c.map(S=>S.w*S.h)),h=S=>Math.min(u*Math.min(3,(d/(S.w*S.h))**.25),kh/S.w,kh/S.h),f=c.reduce((S,M)=>S+M.w*M.h*h(M)**2,0),p=Math.min(1,Math.sqrt(n/f)),x=[];for(const S of c){const M=h(S)*p,b=Math.max(1,Math.round(S.w*M)),v=Math.max(1,Math.round(S.h*M)),_=pn/(pn+S.z),w=b/(S.w*_),A=(b+.5)/w,C=(v+.5)/w,L=jy({state:{...r,hiddenLayers:[...new Set([...r.hiddenLayers,...o.map(a).filter(P=>P!==a(S.z))])],drawingPan:{x:-A/2-S.x*_,y:-C/2-S.y*_}},shapesByZ:s,sortedZs:o,camera:{x:0,y:0,z:0,rotation:0},w:A,h:C,paperImg:null,risoGrain:null,grungeImg:null,particles:[],noiseCanvas:null,shapePattern:null,getActiveZ:P=>P*-Ue},w),O=document.createElement("canvas");if(O.width=b,O.height=v,O.getContext("2d").drawImage(L.render(),0,0),L.release(),x.push({index:a(S.z),canvas:O,x:S.x,y:S.y,w:S.w,h:S.h}),await new Promise(P=>setTimeout(P,0)),!e())throw ec(x),new Error("superseded")}TM(x);const m=Math.min(...x.map(S=>S.x)),g=Math.min(...x.map(S=>S.y)),y={x:m,y:g,w:Math.max(...x.map(S=>S.x+S.w))-m,h:Math.max(...x.map(S=>S.y+S.h))-g};return{layers:x,box:y,dark:r.isDarkMode,seconds:(performance.now()-i)/1e3}}function ec(t){for(const e of t)$t(e.canvas)}const $t=t=>{t.width=t.height=0};function TM(t){for(let e=t.length-1;e>=0;e--){const n=t[e],i=n.canvas.width,r=n.canvas.height,s=n.canvas.getContext("2d").getImageData(0,0,i,r).data;let o=i,a=r,l=-1,c=-1;for(let f=0;f<r;f++)for(let p=0;p<i;p++)s[(f*i+p)*4+3]>12&&(p<o&&(o=p),p>l&&(l=p),f<a&&(a=f),c=f);if(l<0){$t(n.canvas),t.splice(e,1);continue}o=Math.max(0,o-2),a=Math.max(0,a-2),l=Math.min(i,l+3),c=Math.min(r,c+3);const u=document.createElement("canvas");u.width=l-o,u.height=c-a,u.getContext("2d").drawImage(n.canvas,-o,-a),$t(n.canvas),n.canvas=u;const d=n.w/i,h=n.h/r;n.x+=o*d,n.y+=a*h,n.w=u.width*d,n.h=u.height*h}}const AM={grunge:!1,particles:!1,wiggle:!1,vignette:!1};function RM(t){if(!t.fxMasterEnabled)return AM;const e=t.postProcessingEnabled,n=t.postProcessing;return{grunge:e.grunge===!0,particles:e.particles===!0&&Number.isFinite(n.particles)&&n.particles>.01,wiggle:e.wiggle===!0,vignette:e.vignette===!0&&Number.isFinite(n.vignette)&&n.vignette>.01}}function CM(t,e){const n=t.postProcessing,i=RM(t),r=i.particles?0:.5;return{grunge:n.grungeIntensity??.5,particles:e.particles?{intensity:Number.isFinite(n.particles)&&n.particles>.01?Math.max(r,Math.min(1,n.particles)):.5,type:n.particleType==="circle"||n.particleType==="square"?n.particleType:"stroke",size:typeof n.particleSize=="number"&&Number.isFinite(n.particleSize)&&n.particleSize>0?Math.min(10,n.particleSize):1}:null,wiggle:n.wiggle,vignette:null}}function PM(t){const e=fu(t),n=CM(e,{particles:!0});return{grunge:(n.grunge??.5)>=.8?.65:.35,motes:n.particles}}const dn=12,kr=4,Rs=.4,ol={x:0,y:0};function bp(t,e){return Jf(`layer-${t}`,e%(dn*kr),.5,1,!1,1,ol,!0),{x:ol.x/800,y:ol.y/800}}function wp(t,e,n,i){const r=d=>{const h=Math.sin((i+n*7)*123.456+d)*1e4;return h-Math.floor(h)},s=Math.hypot(t.w,t.h),o=s*1.3/Math.min(e.width,e.height),a=r(1)*Math.PI*2,l=s*.13,c=o*(r(4)>.5?1:-1),u=o*(r(5)>.5?1:-1);return[Math.cos(a)*c,Math.sin(a)*c,-Math.sin(a)*u,Math.cos(a)*u,t.x+t.w/2+(r(2)-.5)*2*l,t.y+t.h/2+(r(3)-.5)*2*l]}const Cs=1/14;function Tp(t,e,n){const i=Math.max(t.width,t.height),r=i/1400,s=t.width+i*.25,o=t.height+i*.12,a=t.depth+i*.35;return Jx(n).map((l,c)=>{const u=l.rotation,d=Math.cos(u),h=Math.sin(u),f=e.type==="circle"?Array.from({length:14},(p,x)=>[Math.cos(x*Math.PI/7),Math.sin(x*Math.PI/7)]):e.type==="square"?[[-1,-1],[1,-1],[1,1],[-1,1]]:l.strokeShape.map(p=>[p.x,p.y]);return{x:l.x/3e3*s,y:o/2+l.y/2e3*o,z:(l.z/2500+.5)*a,dx:l.vx*i*.5,dy:l.vy*i*.5+i*.03,r:l.r*e.size*r,grey:(l.shade<.5?Math.floor(l.shade*4)*30:195+Math.floor((l.shade-.5)*4)*40)/255,phase:c*.618034%1,outline:f.map(([p,x])=>[p*d-x*h,p*h+x*d])}})}function Ap(t,e){const n=(e/dn+t.phase)%1;return{x:t.x+t.dx*(n-.5),y:Math.max(t.r,t.y+t.dy*(n-.5)),size:Math.max(1e-4,Math.min(1,n/Cs,(1-n)/Cs))}}function LM(t){return[0,...[-t.phase+Cs,1-t.phase-Cs,1-t.phase-1e-4,1-t.phase,1-t.phase+Cs].map(n=>n*dn).filter(n=>n>0&&n<dn),dn]}const Rp=t=>Math.round(40+70*t.intensity),Ss=3,Wi=(t,e)=>{const n=document.createElement("canvas");return n.width=Math.max(1,t),n.height=Math.max(1,e),n},zs=(t,e,n)=>new Promise((i,r)=>t.toBlob(s=>s?i(s):r(new Error("sin memoria para una textura")),e,n));function Cp(t){const e=Wi(t.width,t.height),n=t.getContext("2d").getImageData(0,0,e.width,e.height),i=n.data;for(let r=0;r<i.length;r+=4)i[r]=i[r+1]=i[r+2]=i[r+3],i[r+3]=255;return e.getContext("2d").putImageData(n,0,0),e}async function _u(t,e,n){const i=t.canvas,r=i.width,s=i.height,o=Wi(r,s),a=o.getContext("2d");a.drawImage(i,0,0),a.globalCompositeOperation="destination-over";for(let f=0;f<5;f++)a.drawImage(f?o:i,0,0);let l=i;for(let f=2;f<=256&&Math.min(r,s)/f>=1;f*=2){const p=Wi(Math.round(r/f),Math.round(s/f)),x=p.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(l,0,0,p.width,p.height);for(let m=0;m<3;m++){const g=Wi(p.width,p.height);g.getContext("2d").drawImage(p,0,0),x.drawImage(g,0,0),$t(g)}a.drawImage(p,0,0,r,s),l!==i&&$t(l),l=p}l!==i&&$t(l),a.fillStyle="#404040",a.fillRect(0,0,r,s);const c=Cp(i),u=c.getContext("2d").getImageData(0,0,r,s).data;let d=!0;for(let f=0;d&&f<u.length;f+=4)d=u[f]>=250;const h={color:await zs(o,"image/jpeg",.93),alpha:d?null:await zs(c,"image/png"),dirt:n?await DM(t,e,o,c,n):[]};return $t(o),$t(c),h}async function IM(t){const e=Wi(t.naturalWidth,t.naturalHeight);e.getContext("2d").drawImage(t,0,0);const n=await _u({index:0,canvas:e,x:0,y:0,w:1,h:1},{x:0,y:0,w:1,h:1},null);return $t(e),{color:n.color,alpha:n.alpha}}async function DM(t,e,n,i,r){const s=Math.max(1,n.width>>1),o=Math.max(1,n.height>>1),a=p=>{const x=Wi(s,o).getContext("2d",{willReadFrequently:!0});p(x);const{data:m}=x.getImageData(0,0,s,o);return $t(x.canvas),m},l=a(p=>p.drawImage(n,0,0,s,o)),c=a(p=>p.drawImage(i,0,0,s,o)),u=new Float32Array(s*o);for(let p=0;p<u.length;p++){const x=(l[p*4]+l[p*4+1]+l[p*4+2])/765;u[p]=c[p*4]*r.level*(x<.5?1:(1-x)/x)}const d=s/t.w,h=o/t.h,f=[];for(let p=0;p<Ss;p++){const x=a(S=>{S.setTransform(d,0,0,h,-t.x*d,-t.y*h),S.transform(...wp(e,r.picture,t.index,p)),S.drawImage(r.picture,-r.picture.width/2,-r.picture.height/2)}),m=Wi(s,o),g=m.getContext("2d"),y=g.createImageData(s,o);for(let S=0;S<u.length;S++)y.data[S*4]=y.data[S*4+1]=y.data[S*4+2]=u[S]*Math.max(0,1-x[S*4]/127.5),y.data[S*4+3]=255;g.putImageData(y,0,0),f.push(await zs(m,"image/jpeg",.85)),$t(m)}return f}const Pp=""+new URL("sello-VRDUv80a.png",import.meta.url).href,NM=""+new URL("simbolo-DbGTM2tY.png",import.meta.url).href,OM={"draw-mode":'<path d="M15.5 4.5L19.5 8.5M14 6L18 10L9 19H5V15L14 6Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 19L5.5 15.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"view-mode":'<rect x="2.5" y="6.5" width="19" height="13" rx="2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.5 10.5H21.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M7 6.5V10.5M12 6.5V10.5M17 6.5V10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"hide-ui":'<path d="M3 12C3 12 6 6.5 12 6.5C18 6.5 21 12 21 12C21 12 18 17.5 12 17.5C6 17.5 3 12 3 12Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.5" stroke="currentColor" stroke-width="1.5"/><path d="M4 4L20 20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',sun:'<path d="M12 4V6M12 18V20M4 12H6M18 12H20M6.2 6.2L7.6 7.6M16.4 16.4L17.8 17.8M6.2 17.8L7.6 16.4M16.4 7.6L17.8 6.2M15.6 12C15.6 13.99 13.99 15.6 12 15.6C10.01 15.6 8.4 13.99 8.4 12C8.4 10.01 10.01 8.4 12 8.4C13.99 8.4 15.6 10.01 15.6 12Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',moon:'<path d="M18.45 13.65C16.95 16.65 13.95 18.65 10.95 18.45C6.45 18.15 4.15 12.85 6.45 9.15C8.15 6.45 10.95 5.15 13.45 5.65C10.95 7.65 10.75 11.85 12.95 13.65C14.45 14.85 16.75 14.85 18.45 13.65Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"chevron-left":'<path d="M14 7L9 12L14 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"chevron-right":'<path d="M10 7L15 12L10 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"chevron-up":'<path d="M7 14L12 9L17 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"chevron-down":'<path d="M7 10L12 15L17 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',snapshot:'<path d="M9 4.5H15L16.5 6.5H19.5C20.1 6.5 20.5 6.9 20.5 7.5V17.5C20.5 18.1 20.1 18.5 19.5 18.5H4.5C3.9 18.5 3.5 18.1 3.5 17.5V7.5C3.5 6.9 3.9 6.5 4.5 6.5H7.5L9 4.5ZM12 15.5C13.93 15.5 15.5 13.93 15.5 12C15.5 10.07 13.93 8.5 12 8.5C10.07 8.5 8.5 10.07 8.5 12C8.5 13.93 10.07 15.5 12 15.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',record:'<path d="M4.5 7.5H14.5V16.5H4.5C3.95 16.5 3.5 16.05 3.5 15.5V8.5C3.5 7.95 3.95 7.5 4.5 7.5ZM14.5 10.5L19.5 8V16L14.5 13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"fx-grain":'<circle cx="7" cy="8" r="1" fill="currentColor"/><circle cx="13" cy="6" r="1" fill="currentColor"/><circle cx="18" cy="9" r="1" fill="currentColor"/><circle cx="5" cy="14" r="1" fill="currentColor"/><circle cx="10" cy="12" r="1" fill="currentColor"/><circle cx="16" cy="13" r="1" fill="currentColor"/><circle cx="8" cy="18" r="1" fill="currentColor"/><circle cx="14" cy="17" r="1" fill="currentColor"/><circle cx="19" cy="16" r="1" fill="currentColor"/><circle cx="11" cy="19" r="1" fill="currentColor"/>',"fx-vignette":'<path d="M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" opacity="0.45"/>',"fx-chroma":'<circle cx="10" cy="12" r="5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="14" cy="12" r="5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>',"fx-fog":'<path d="M4 10C6 9 8 11 10 10C12 9 14 11 16 10C18 9 20 11 21 10M4 14C6 13 8 15 10 14C12 13 14 15 16 14C18 13 20 15 21 14M6 18C8 17 10 19 12 18C14 17 16 19 18 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"fx-glow":'<path d="M12 5V3M12 21V19M5 12H3M21 12H19M7.05 7.05L5.64 5.64M18.36 18.36L16.95 16.95M7.05 16.95L5.64 18.36M18.36 5.64L16.95 7.05M12 16C14.21 16 16 14.21 16 12C16 9.79 14.21 8 12 8C9.79 8 8 9.79 8 12C8 14.21 9.79 16 12 16Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"fx-riso":'<circle cx="9.5" cy="13.5" r="5" stroke="currentColor" stroke-width="1.5"/><circle cx="14.5" cy="13.5" r="5" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><circle cx="12" cy="9.5" r="5" stroke="currentColor" stroke-width="1.5" opacity="0.3"/>',"fx-super-riso":'<circle cx="8" cy="8" r="3.4" fill="currentColor" stroke="none"/><circle cx="16" cy="8" r="2.4" fill="currentColor" stroke="none" opacity="0.7"/><circle cx="8" cy="16" r="2.4" fill="currentColor" stroke="none" opacity="0.7"/><circle cx="16" cy="16" r="1.4" fill="currentColor" stroke="none" opacity="0.5"/>',"fx-distortion":'<path d="M4 8C6 7 7 9.5 9 9C11 8.5 11 6 13 6.5C15 7 15 9.5 17 9C19 8.5 20 7 21 8M4 14C5.5 13 7 16 9 15C11 14 11 12 13 12.5C15 13 16 15.5 18 15C19.5 14.5 20.5 13 21 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"fx-wiggle":'<path d="M3 12C4.5 9 6 15 7.5 12C9 9 10.5 15 12 12C13.5 9 15 15 16.5 12C18 9 19.5 15 21 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"fx-grunge":'<path d="M5 6L7 9M9 5L8 8M12 4L11 7M15 5L14 8M18 6L16 9M6 13L4 16M8 11L6 14M11 10L10 13M14 11L13 14M17 12L15 15M19 10L17 13M7 18L9 15M12 19L13 16M16 18L17 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"fx-particles":'<circle cx="6" cy="9" r="1.2" fill="currentColor"/><circle cx="12" cy="5" r="0.9" fill="currentColor"/><circle cx="17" cy="8" r="1.4" fill="currentColor"/><circle cx="4" cy="15" r="0.8" fill="currentColor"/><circle cx="9" cy="14" r="1.3" fill="currentColor"/><circle cx="15" cy="13" r="0.7" fill="currentColor"/><circle cx="19" cy="17" r="1.1" fill="currentColor"/><circle cx="7" cy="19" r="0.9" fill="currentColor"/><circle cx="13" cy="18" r="1.2" fill="currentColor"/>',"fx-dof":'<ellipse cx="12" cy="12" rx="8" ry="5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="12" cy="12" rx="4" ry="2.5" stroke="currentColor" stroke-width="1" stroke-linecap="round" opacity="0.5"/><line x1="4" y1="12" x2="2" y2="12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="20" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"fx-pixel":'<rect x="4" y="4" width="5" height="5" fill="currentColor" stroke="none"/><rect x="10" y="4" width="5" height="5" fill="currentColor" stroke="none" opacity="0.4"/><rect x="16" y="4" width="4" height="5" fill="currentColor" stroke="none"/><rect x="4" y="10" width="5" height="5" fill="currentColor" stroke="none" opacity="0.4"/><rect x="10" y="10" width="5" height="5" fill="currentColor" stroke="none"/><rect x="16" y="10" width="4" height="5" fill="currentColor" stroke="none" opacity="0.4"/><rect x="4" y="16" width="5" height="4" fill="currentColor" stroke="none" opacity="0.4"/><rect x="10" y="16" width="5" height="4" fill="currentColor" stroke="none"/><rect x="16" y="16" width="4" height="4" fill="currentColor" stroke="none" opacity="0.4"/>',"cam-flat":'<rect x="5" y="5" width="14" height="14" rx="1.5" stroke="currentColor" stroke-width="1.5"/><path d="M8.5 10H15.5M8.5 14H13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',"cam-forward":'<path d="M12 19V8M12 5V8M12 8L8 12M12 8L16 12M5 16C5 17.1 5.9 18 7 18H17C18.1 18 19 17.1 19 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"cam-spiral":'<path d="M12 12C12 12 14 10 14 8C14 6 12 5 10 6C8 7 7 9.5 8 12C9 14.5 12 16 14.5 15.5C17 15 18.5 12.5 18 10C17.5 7.5 15 5.5 12 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"cam-yoyo":'<path d="M12 4V20M9 7L12 4L15 7M9 17L12 20L15 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"cam-pulse":'<circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="6" stroke="currentColor" stroke-width="1" opacity="0.5"/><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="0.75" opacity="0.25"/>',"cam-twist":'<path d="M12 4C8.69 4 6 6.69 6 10C6 13 8 14.5 10 15.5M12 20C15.31 20 18 17.31 18 14C18 11 16 9.5 14 8.5M10 15.5C11 16 12 17 12 20M14 8.5C13 8 12 7 12 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"cam-arc":'<path d="M4 12C4 12 7 7 12 7C17 7 20 12 20 12M4 12C4 12 7 17 12 17C17 17 20 12 20 12M8 12H16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"cam-crane":'<path d="M12 19V5M12 5L6 11M12 5L18 11M5 19H19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"cam-truck":'<path d="M5 12H19M5 12L9 8M5 12L9 16M19 12L15 8M19 12L15 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"cam-orbit":'<path d="M20 12C20 16.42 16.42 20 12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C14.1 4 16 4.78 17.46 6.07M20 4L17.46 6.07M17.46 6.07L17 9.5L20.5 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"cam-zoom":'<circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.5"/><path d="M20 20L16.65 16.65M8 11H14M11 8V14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"cam-storytelling":'<path d="M6 17C6 17 8 7 12 7C16 7 14 15 18 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="6" cy="17" r="1.6" fill="currentColor"/><circle cx="12" cy="7" r="1.6" fill="currentColor"/><circle cx="18" cy="15" r="1.6" fill="currentColor"/>',"ctrl-speed":'<path d="M5 18C5 14.13 8.13 11 12 11C15.87 11 19 14.13 19 18M12 11V8M9 9L12 11L15 9M12 18L15.5 14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"ctrl-handshake":'<path d="M6 9L4 11L9 16L11 14M18 15L20 13L15 8L13 10M11 14L10 15.5M13 10L14 8.5M11 14L13 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"ctrl-handshake-off":'<path d="M6 9L4 11L9 16L11 14M18 15L20 13L15 8L13 10M11 14L10 15.5M13 10L14 8.5M11 14L13 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.35"/>',"ctrl-focal":'<path d="M4 8H8L10 5H14L16 8H20M4 8V18H20V8M12 16C13.66 16 15 14.66 15 13C15 11.34 13.66 10 12 10C10.34 10 9 11.34 9 13C9 14.66 10.34 16 12 16Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"ctrl-distance":'<path d="M4 12H20M4 12L7 9M4 12L7 15M20 12L17 9M20 12L17 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"ctrl-spacing":'<path d="M4 6H20M4 10H20M4 14H20M4 18H20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.4"/><path d="M4 8H20M4 16H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',"ctrl-dof-free":'<path d="M3 12H7M17 12H21M7 12C7 9.24 9.24 7 12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17C9.24 17 7 14.76 7 12ZM12 10V12L14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"ctrl-dof-lock":'<path d="M12 5V8M12 16V19M5 12H8M16 12H19M8.5 8.5L10.5 10.5M13.5 13.5L15.5 15.5M15.5 8.5L13.5 10.5M10.5 13.5L8.5 15.5M10 12C10 10.9 10.9 10 12 10C13.1 10 14 10.9 14 12C14 13.1 13.1 14 12 14C10.9 14 10 13.1 10 12Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"line-tapered":'<path d="M2 12 Q6 8 12 8 Q18 8 22 12 Q18 16 12 16 Q6 16 2 12 Z" fill="currentColor" stroke="none"/>',"line-uniform":'<path d="M4 12 Q8 11.7 12 12 Q16 12.3 20 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',"line-ink":'<path d="M4 13 Q7 11 11 12 Q15 13 19 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="7" cy="13.5" r="1" fill="currentColor"/><circle cx="14" cy="11.5" r="0.8" fill="currentColor"/><circle cx="18" cy="12" r="0.6" fill="currentColor"/>',brush:'<path d="M9.52 13.25C7.52 15.25 3.52 18.25 4.02 19.25C5.52 21.25 9.02 16.75 11.02 14.75M16.02 13.25L10.89 8.38L9.44 9.84C8.65 10.62 8.65 11.88 9.44 12.66L11.61 14.84C12.39 15.62 13.65 15.62 14.44 14.84L16.02 13.25ZM16.02 13.25L20.02 9.25L15.02 4.25L10.52 8.75M14.52 8.25L16.52 6.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',eraser:'<path d="M12.05 19.03L5.55 19.03M10.55 8.53L16.55 12.53M12.35 18.73L18.72 10.07C19.06 9.61 18.95 8.96 18.47 8.65L13.22 5.14C12.78 4.85 12.2 4.95 11.88 5.36L5.29 13.77C4.91 14.27 5.07 14.99 5.62 15.28L12.35 18.73Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',blob:'<path d="M16.55 12.05L13.55 15.05M14.55 11.05L10.55 15.05M12.05 11.05L9.05 13.55M9.05 9.05C7.25 6.9 9.15 3.65 12.65 4.25C16.05 4.75 18.95 7.85 19.05 12.05C19.15 15.95 18.25 18.15 14.65 19.35C10.65 20.75 4.95 19.05 4.95 14.85C5.05 11.05 10.84 11.2 9.05 9.05Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',text:'<path d="M4.7 6.4C6.7 6.1 10.7 6 12.7 6C14.7 6 17.9 6 19.3 6.3M11.9 6.4C11.8 9 11.7 12 11.8 17M9.9 18C10.9 17.7 12.7 17.7 13.8 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',move:'<path d="M12 4V20M4 12H20M9.6 6.6L12 4.2L14.4 6.6M9.6 17.4L12 19.8L14.4 17.4M6.6 9.6L4.2 12L6.6 14.4M17.4 9.6L19.8 12L17.4 14.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',symmetry:'<path d="M12 3.5V20.5M4 9C6 8.5 8 9 10 10M20 9C18 8.5 16 9 14 10M19 13.08C17 13.55 15 13.03 14.01 12.02M5 12.92C7 13.44 9 12.97 10.01 11.98M14.54 16.82C12.65 16.01 10.59 16.2 9.45 17.03" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',smooth:'<path d="M3.5 15C6.69 10.2 10.94 8.28 15.19 9.24C18.38 10.2 19.97 12.12 20.5 15M5.7 13.95C5.7 14.34 5.39 14.65 5 14.65C4.61 14.65 4.3 14.34 4.3 13.95C4.3 13.56 4.61 13.25 5 13.25C5.39 13.25 5.7 13.56 5.7 13.95ZM10.1 11.15C10.1 11.65 9.7 12.05 9.2 12.05C8.7 12.05 8.3 11.65 8.3 11.15C8.3 10.65 8.7 10.25 9.2 10.25C9.7 10.25 10.1 10.65 10.1 11.15ZM14.3 10.45C14.3 11.06 13.81 11.55 13.2 11.55C12.59 11.55 12.1 11.06 12.1 10.45C12.1 9.84 12.59 9.35 13.2 9.35C13.81 9.35 14.3 9.84 14.3 10.45ZM17.5 12.15C17.5 12.59 17.14 12.95 16.7 12.95C16.26 12.95 15.9 12.59 15.9 12.15C15.9 11.71 16.26 11.35 16.7 11.35C17.14 11.35 17.5 11.71 17.5 12.15Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',organic:'<path d="M4 10.5C6 6.5 8 14.5 10 10.5C12 6.5 14 14.5 16 10.5C18 6.5 19 11.5 20 10.5M4.5 14.5C6.5 12.5 9 16.5 11 14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"quick-shape":'<path d="M9.5 6H19V15.5H9.5V6ZM3.5 20C4.6 18.6 5.4 20.4 6.5 19C7.2 18.1 7.6 17.4 8.4 17.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"quick-shape-perfect":'<path d="M4 4H12V12H4V4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="16" cy="16" r="4.5" stroke="currentColor" stroke-width="1.5"/>',"draw-behind":'<path d="M13.6 10.22C14.1 7.72 12.1 5.22 9.6 4.72C7.1 4.22 4.1 5.22 4.1 7.72C4.1 10.72 6.1 12.72 9.1 12.72M10.1 11.72C10.1 9.22 13.1 8.22 15.6 8.72C19.1 9.72 20.6 13.22 19.6 16.22C18.6 19.22 14.1 20.22 11.1 18.72C8.6 17.42 8.6 13.72 10.1 11.72Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"draw-inside":'<path d="M8.37 11.05L11.37 14.05M10.37 10.05L14.37 14.05M12.87 10.05L15.87 12.55M4.87 10.05C4.87 5.05 10.87 4.05 13.87 5.05C17.87 6.05 19.87 10.05 18.87 14.05C17.87 18.05 12.87 20.05 8.87 19.05C4.87 18.05 4.87 14.05 4.87 10.05Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',rotate:'<path d="M19.2 11.85C19.1 15.65 16 19.05 12 19.15C8 19.25 4.8 16.05 4.8 12.05C4.8 8.05 8.1 4.85 12 4.85C14.8 4.85 17.2 6.35 18.6 8.55M19.2 5.05L18.8 8.85L15 8.35" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',pen:'<path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',new:'<path d="M13.75 4.5H5.75V19.5H18.25V9M13.75 4.5L18.25 9M13.75 4.5V9H18.25M8.75 14H14.75M11.75 11V17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',open:'<path d="M3.86 6.5C3.86 5.5 4.86 5 5.86 5H9.36L11.06 6.7H18.86C19.76 6.7 20.36 7.5 20.26 8.5L19.36 17.5C19.26 18.4 18.36 19 17.36 19H5.36C4.36 19 3.56 18.2 3.76 17.2L3.86 6.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',save:'<path d="M8 5.25V9.75H15V5.55M8 13.75H16M8 16.25H14M5 5.25H16.5L19 7.75V18.75H5V5.25Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',export:'<path d="M12 4.5V15M12 4.5L8.4 8M12 4.5L15.6 8M5 14.5V19.5H19V14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',undo:'<path d="M8.9 9.7L8.4 6L4.9 9.5C9.4 8 14.4 8.2 17.4 10.5C19.9 12.5 19.4 16 17.4 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',redo:'<path d="M15.1 9.7L15.6 6L19.1 9.5C14.6 8 9.6 8.2 6.6 10.5C4.1 12.5 4.6 16 6.6 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',eye:'<path d="M3 12C5.5 7.5 9 6 12 6C15 6 18.5 7.5 21 12C18.5 16.5 15 18 12 18C9 18 5.5 16.5 3 12Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 14.5C13.38 14.5 14.5 13.38 14.5 12C14.5 10.62 13.38 9.5 12 9.5C10.62 9.5 9.5 10.62 9.5 12C9.5 13.38 10.62 14.5 12 14.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"eye-off":'<path d="M4 4L20 20M3 12C5.5 7.5 9 6 12 6C15 6 18.5 7.5 21 12C18.5 16.5 15 18 12 18C9 18 5.5 16.5 3 12Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',layers:'<path d="M12 3.5L18.5 7L12 10.5L5.5 7L12 3.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 11.5L12 15L18.5 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 16L12 19.5L18.5 16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',duplicate:'<path d="M9 6.25H18V14.75H15M6 8.75H15V17.75H6V8.75Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"layer-image":'<path d="M5.75 6.75H18.25V17.25H5.75V6.75ZM5.75 15.25L9.5 11.75L12.5 14.5L14.5 12.75L18.25 15.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14.75" cy="9.75" r="1" fill="currentColor"/>',"image-wand":'<path d="M5.25 18.75L13.75 10.25M12.25 8.75L15.25 11.75M17 4.75V7.25M15.75 6H18.25M8.5 4.75V6.25M7.75 5.5H9.25M18.25 13.25V14.75M17.5 14H19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"merge-down":'<path d="M12 4.5V13.5M8 9.5L12 13.5L16 9.5M5.5 18.25H18.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',trash:'<path d="M5 7.25H19M9 4.75H15M6.5 7.25L7.5 19.25H16.5L17.5 7.25M10 10.75V16.25M14 10.75V16.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"arrow-up":'<path d="M12 19V5.5M7 10L12 5L17 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"arrow-down":'<path d="M12 5V18.5M7 14L12 19L17 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',opacity:'<path d="M9 15C9 17 10.5 18.3 12 18.3M12 4C8 9 6 12 6 15C6 18 8.8 20 12 20C15.2 20 18 18 18 15C18 12 16 9 12 4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"plus-layer":'<path d="M12 5.5V18.5M5.5 12H18.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',drag:'<circle cx="9"  cy="7"  r="1" fill="currentColor"/><circle cx="15" cy="7"  r="1" fill="currentColor"/><circle cx="9"  cy="12" r="1" fill="currentColor"/><circle cx="15" cy="12" r="1" fill="currentColor"/><circle cx="9"  cy="17" r="1" fill="currentColor"/><circle cx="15" cy="17" r="1" fill="currentColor"/>',"blend-normal":'<path d="M12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6C8.69 6 6 8.69 6 12C6 15.31 8.69 18 12 18Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',camera:'<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9.5 8V6.5C9.5 6.22 9.72 6 10 6H14C14.28 6 14.5 6.22 14.5 6.5V8"/><circle cx="12" cy="13.5" r="2.5"/>',"depth-far":'<path d="M4 7H20M7 12H17M9.5 17H14.5"/>',"align-left":'<line x1="21" y1="6"  x2="3" y2="6"/> <line x1="15" y1="12" x2="3" y2="12"/><line x1="17" y1="18" x2="3" y2="18"/>',"align-center":'<line x1="18" y1="6"  x2="6" y2="6"/> <line x1="21" y1="12" x2="3" y2="12"/><line x1="16" y1="18" x2="8" y2="18"/>',"align-right":'<line x1="21" y1="6"  x2="3" y2="6"/> <line x1="21" y1="12" x2="9" y2="12"/><line x1="21" y1="18" x2="7" y2="18"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',pin:'<path d="M9,10.76h6 M10.44,20h3.12 M9,10.76v4.01 M15,10.76v4.01 M7,14.76h10 M12,14.76v5.24"/>',"pin-off":'<path d="M9,4h6 M9,4v4 M15,4v4 M7,8h10 M12,8v9.17"/>',"flip-horizontal":'<path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3"/><path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3"/><path d="M12 20v2M12 14v2M12 8v2M12 2v2"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/>',"scale-centre":'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="12" r="2"/>',minimize:'<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>',"cloud-fog":'<path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24"/><path d="M16 17H7"/><path d="M17 21H9"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20A14.5 14.5 0 0 0 12 2"/><path d="M2 12h20"/>',"scan-line":'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',"zoom-in":'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M8 11h6M11 8v6"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',loader:'<path d="M21 12a9 9 0 1 1-6.22-8.56"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',tablet:'<rect width="16" height="20" x="4" y="2" rx="2"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/>',phone:'<rect width="10" height="18" x="7" y="3" rx="2"/><circle cx="12" cy="17.5" r="1" fill="currentColor" stroke="none"/>',"qr-code":'<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1"/>',"phone-wide":'<rect width="18" height="10" x="3" y="7" rx="2"/><circle cx="17.5" cy="12" r="1" fill="currentColor" stroke="none"/>',"tablet-wide":'<rect width="20" height="16" x="2" y="4" rx="2"/><circle cx="18.5" cy="12" r="1" fill="currentColor" stroke="none"/>',sparkles:'<path d="m12 3-1.91 5.81a2 2 0 0 1-1.28 1.28L3 12l5.81 1.91a2 2 0 0 1 1.28 1.28L12 21l1.91-5.81a2 2 0 0 1 1.28-1.28L21 12l-5.81-1.91a2 2 0 0 1-1.28-1.28z"/><path d="M5 3v4M19 17v4M3 5h4M17 19h4"/>',guide:'<circle cx="6" cy="6" r="1" fill="currentColor"/><circle cx="12" cy="6" r="1" fill="currentColor"/><circle cx="18" cy="6" r="1" fill="currentColor"/><circle cx="6" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="18" cy="12" r="1" fill="currentColor"/><circle cx="6" cy="18" r="1" fill="currentColor"/><circle cx="12" cy="18" r="1" fill="currentColor"/><circle cx="18" cy="18" r="1" fill="currentColor"/>',"format-frame":'<rect x="7.5" y="5" width="9" height="14" rx="0.5"/><path d="M3 5H5M7.5 1V2.5M16.5 1V2.5M19 5H21M3 19H5M7.5 21.5V23M16.5 21.5V23M19 19H21"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M12 5v14M5 12h14"/>',hand:'<path d="M8 13V5a1 1 0 0 1 2 0v4m0 0V4a1 1 0 0 1 2 0v5m0 0a1 1 0 0 1 2 0v2m0 0a1 1 0 0 1 2 0v2a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6v-2"/>',"move-vertical":'<path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4"/>',"move-horizontal":'<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>',aperture:'<circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16 3.95 6.06M14.31 16H2.83m13.79-4-5.74 9.94"/>',wand:'<path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2 19l3 3 16.36-16.36a1.21 1.21 0 0 0 0-1.72z"/><path d="m14 7 3 3"/>',tornado:'<path d="M21 4H3M18 8H6M17 12H7M14 16h-4M13 20h-2"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',play:'<path d="M8 6.5L18 12L8 17.5V6.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',pause:'<path d="M9 6.5V17.5M15 6.5V17.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',film:'<rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" stroke-width="1.5"/><line x1="7" y1="4" x2="7" y2="20" stroke="currentColor" stroke-width="1.5"/><line x1="17" y1="4" x2="17" y2="20" stroke="currentColor" stroke-width="1.5"/><line x1="2" y1="9" x2="7" y2="9" stroke="currentColor" stroke-width="1.5"/><line x1="17" y1="9" x2="22" y2="9" stroke="currentColor" stroke-width="1.5"/><line x1="2" y1="15" x2="7" y2="15" stroke="currentColor" stroke-width="1.5"/><line x1="17" y1="15" x2="22" y2="15" stroke="currentColor" stroke-width="1.5"/>',bounce:'<path d="M5 19C5 19 6.5 9 9 9C11.5 9 11 16 13 16C15 16 16 5 19 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="5" cy="19" r="1" fill="currentColor"/>',"frame-back":'<path d="M16 6.5L8 12L16 17.5V6.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 6V18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"frame-fwd":'<path d="M8 6.5L16 12L8 17.5V6.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 6V18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"anim-loop":'<path d="M7 7H15C17.21 7 19 8.79 19 11C19 13.21 17.21 15 15 15H5M5 15L8 12M5 15L8 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"anim-pingpong":'<path d="M7 9L4 12L7 15M17 9L20 12L17 15M4 12H20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',onion:'<rect x="9.5" y="6" width="5" height="12" rx="1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 7.5V16.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1.5 2"/><path d="M17.5 7.5V16.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1.5 2"/>',"depth-on":'<path d="M12 4L20 8L12 12L4 8L12 4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 13L12 17L20 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',"depth-off":'<rect x="5" y="8" width="14" height="8" rx="1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 8V16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.4"/><path d="M14 8V16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.4"/>',kofi:'<g transform="translate(0 2.3) scale(0.0996)" stroke="none"><path d="M96.1344 193.911C61.1312 193.911 32.6597 178.256 15.9721 149.829C1.19788 124.912 -0.00585938 97.9229 -0.00585938 67.7662C-0.00585938 49.8876 5.37293 34.3215 15.5413 22.7466C24.8861 12.1157 38.1271 5.22907 52.8317 3.35378C70.2858 1.14271 91.9848 0.958984 114.545 0.958984C151.259 0.958984 161.63 1.4088 176.075 2.85328C195.29 4.76026 211.458 11.932 222.824 23.5955C234.368 35.4428 240.469 51.2624 240.469 69.3627V72.9994C240.469 103.885 219.821 129.733 191.046 136.759C188.898 141.827 186.237 146.871 183.089 151.837L183.006 151.964C172.869 167.632 149.042 193.918 103.401 193.918H96.1281L96.1344 193.911Z" fill="white"/><path d="M174.568 17.9772C160.927 16.6151 151.38 16.1589 114.552 16.1589C90.908 16.1589 70.9008 16.387 54.7644 18.4334C33.3949 21.164 15.2058 37.5285 15.2058 67.7674C15.2058 98.0066 16.796 121.422 29.0741 142.107C42.9425 165.751 66.1302 178.707 96.1412 178.707H103.414C140.242 178.707 160.25 159.156 170.253 143.698C174.574 136.874 177.754 130.058 179.801 123.234C205.947 120.96 225.27 99.3624 225.27 72.9941V69.3577C225.27 40.9432 206.631 21.164 174.574 17.9772H174.568Z" fill="white"/><path d="M15.1975 67.7674C15.1975 37.5285 33.3866 21.164 54.7559 18.4334C70.8987 16.387 90.906 16.1589 114.544 16.1589C151.372 16.1589 160.919 16.6151 174.559 17.9772C206.617 21.1576 225.255 40.937 225.255 69.3577V72.9941C225.255 99.3687 205.932 120.966 179.786 123.234C177.74 130.058 174.559 136.874 170.238 143.698C160.235 159.156 140.228 178.707 103.4 178.707H96.1264C66.1155 178.707 42.9277 165.751 29.0595 142.107C16.7814 121.422 15.1912 98.4563 15.1912 67.7674" fill="#202020"/><path d="M32.2469 67.9899C32.2469 97.3168 34.0654 116.184 43.6127 133.689C54.5225 153.924 74.3018 161.653 96.8117 161.653H103.857C133.411 161.653 147.736 147.329 155.693 134.829C159.558 128.462 162.966 121.417 164.784 112.547L166.147 106.864H174.332C192.521 106.864 208.208 92.09 208.208 73.2166V69.8082C208.208 48.6669 195.024 37.5228 172.058 34.7987C159.102 33.6646 151.372 33.2084 114.538 33.2084C89.7602 33.2084 72.0272 33.4364 58.6152 35.4828C39.7483 38.2134 32.2407 48.8951 32.2407 67.9899" fill="white"/><path d="M166.158 83.6801C166.158 86.4107 168.204 88.4572 171.841 88.4572C183.435 88.4572 189.802 81.8619 189.802 70.9523C189.802 60.0427 183.435 53.2195 171.841 53.2195C168.204 53.2195 166.158 55.2657 166.158 57.9963V83.6866V83.6801Z" fill="#202020"/><path d="M54.5321 82.3198C54.5321 95.732 62.0332 107.326 71.5807 116.424C77.9478 122.562 87.9515 128.93 94.7685 133.022C96.8147 134.157 98.8611 134.841 101.136 134.841C103.866 134.841 106.134 134.157 107.959 133.022C114.782 128.93 124.779 122.562 130.919 116.424C140.694 107.332 148.195 95.7383 148.195 82.3198C148.195 67.7673 137.286 54.8115 121.599 54.8115C112.28 54.8115 105.912 59.5882 101.136 66.1772C96.8147 59.582 90.2259 54.8115 80.9001 54.8115C64.9855 54.8115 54.5256 67.7673 54.5256 82.3198" fill="#FF5A16"/></g>'},FM={table:'<path d="M12 3L18 6L12 9L6 6Z"/><path d="M6 9.5L12 12.5L18 9.5"/><path d="M3 16H21M5.5 16V21M18.5 16V21"/>',headset:'<path d="M3 10C3 8.9 3.9 8 5 8H19C20.1 8 21 8.9 21 10V15.5C21 16.6 20.1 17.5 19 17.5H15.9C15.2 17.5 14.6 17.2 14.2 16.7L13.2 15.4C12.6 14.6 11.4 14.6 10.8 15.4L9.8 16.7C9.4 17.2 8.8 17.5 8.1 17.5H5C3.9 17.5 3 16.6 3 15.5Z"/><path d="M6 8C7 5.9 9.3 4.7 12 4.7C14.7 4.7 17 5.9 18 8"/>',shadow:'<circle cx="9" cy="9" r="5.5"/><ellipse cx="14.5" cy="18.5" rx="7" ry="2.2" fill="currentColor" fill-opacity="0.35"/>'},Lp=(t,e=18)=>{const n=FM[t]??OM[t];if(!n)throw new Error(`No icon: ${t}`);return`<svg class="ico" aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`},Bh=.45,UM=.73,xu=t=>({x:Math.sin(t*Math.PI/180)*Bh,z:-Math.cos(t*Math.PI/180)*Bh}),kM=[{from:-1,full:0,to:.07,blur:.011,weight:1},{from:0,full:.07,to:.4,blur:.03,weight:.72},{from:.07,full:.4,to:1.5,blur:.065,weight:.5}],Jo=(t,e)=>{const n=document.createElement("canvas");return n.width=Math.max(1,Math.round(t)),n.height=Math.max(1,Math.round(e)),n},zh=new WeakMap;function BM(t){let e=zh.get(t);if(!e){const n=Math.min(1,384/Math.max(t.width,t.height));e=Jo(t.width*n,t.height*n);const i=e.getContext("2d");i.imageSmoothingQuality="high",i.drawImage(t,0,0,e.width,e.height),i.globalCompositeOperation="source-in",i.fillRect(0,0,e.width,e.height),zh.set(t,e)}return e}function Ip(t,e,n,i){const r=Math.max(e.width,e.height),s=r*.2,o=e.planes.map(y=>y.z),a=-e.width/2+Math.min(0,i.x)*e.height-s,l=e.width+Math.abs(i.x)*e.height+s*2,c=Math.min(...o)+Math.min(0,i.z)*e.height-s,u=Math.max(...o)+Math.max(0,i.z)*e.height+s-c,d=n/Math.max(l,u),h=Math.round(l*d),f=Math.round(u*d),p=new Float32Array(h*f).fill(1);for(const y of kM){const S=Math.max(1,Math.round(y.blur*r*d)),M=Jo(h,f).getContext("2d",{willReadFrequently:!0});for(const _ of e.planes){const w=BM(t.layers[_.layer].canvas),A=Jo(w.width,w.height),C=A.getContext("2d"),L=_.cy+_.h/2,O=U=>(L-U*r)/_.h*w.height;if((L-_.h)/r>y.to||L/r<y.from){$t(A);continue}C.drawImage(w,0,0),C.globalCompositeOperation="destination-in";const P=C.createLinearGradient(0,O(y.to),0,O(y.from)),D=(y.to-y.full)/(y.to-y.from);P.addColorStop(0,"rgba(0,0,0,0)"),P.addColorStop(D,"#000"),P.addColorStop(1,y.from<0?"#000":"rgba(0,0,0,0)"),C.fillStyle=P,C.fillRect(0,0,A.width,A.height);const I=_.h/w.height*d;M.setTransform(_.w/w.width*d,0,-i.x*I,-i.z*I,(_.cx-_.w/2+i.x*L-a)*d,(_.z+i.z*L-c)*d),M.drawImage(A,0,0),$t(A)}const b=M.getImageData(0,0,h,f).data;$t(M.canvas);let v=new Float32Array(h*f);for(let _=0;_<v.length;_++)v[_]=b[_*4+3]/255;for(let _=0;_<3;_++)v=Hh(Hh(v,h,f,S),f,h,S);for(let _=0;_<v.length;_++)p[_]*=1-v[_]*y.weight*UM}const x=Jo(h,f),m=x.getContext("2d"),g=m.createImageData(h,f);for(let y=0;y<p.length;y++)g.data[y*4+3]=(1-p[y])*255;return m.putImageData(g,0,0),{canvas:x,x:a,z:c,w:l,d:u}}function Hh(t,e,n,i){const r=new Float32Array(e*n),s=2*i+1;for(let o=0;o<n;o++){let a=0;const l=o*e;for(let c=0;c<=i&&c<e;c++)a+=t[l+c];for(let c=0;c<e;c++)r[c*n+o]=a/s,c+i+1<e&&(a+=t[l+c+i+1]),c-i>=0&&(a-=t[l+c-i])}return r}const Ar={Rosa:[230,111,177],Azul:[66,97,161],Acento:[154,15,248]},Qo={Rosa:2e-4,Azul:4e-4,Acento:6e-4},Ps=(t,e,n,i,r)=>({ink:t,at:[[e-i/2,n+r/2],[e+i/2,n+r/2],[e+i/2,n-r/2],[e-i/2,n-r/2]]}),Dp=(t,e,n,i)=>({ink:t,at:Array.from({length:20},(r,s)=>[e+Math.cos(s*Math.PI/10)*i,n-Math.sin(s*Math.PI/10)*i])}),zM=(t,e,n,i,r)=>Array.from({length:28},(s,o)=>{const a=(l,c)=>[e+Math.cos(l*Math.PI/14)*c,n-Math.sin(l*Math.PI/14)*c];return{ink:t,at:[a(o,i-r/2),a(o,i+r/2),a(o+1,i+r/2),a(o+1,i-r/2)]}}),tc=(t,e)=>[...t.map(n=>({ink:"Rosa",at:n.at.map(([i,r])=>[i+e,r+e*.7])})),...t];function yu(t,e,n,i){return[...tc([...zM("Azul",t,e,n,i),Ps("Azul",t,e,n*3.4,i),Ps("Azul",t,e,i,n*3.4)],i*.9),Dp("Acento",t,e,n*.34)]}function Mu(t){const e=Math.max(t.width,t.height),n=e*.02,i=e*.004,r=e*.05,s=e*.018,o=Math.min(t.width/2,Math.max(t.foot,e*.25))+n,a=Math.max(...t.planes.map(u=>u.z))+n,l=(u,d,h)=>[Ps("Azul",u*(o+s+r/2),d,r,i),Ps("Azul",u*o,d+h*(s+r/2),i,r)],c=e*.126;return{front:[...tc([...l(-1,a,1),...l(1,a,1)],i*.9),...yu(o-e*.045,a+e*.045,e*.014,i*.8)],back:tc([...l(-1,-n,-1),...l(1,-n,-1)],i*.9),tick:[-1,1].map(u=>Ps("Azul",u*(o+s+r*.2),0,r*.4,i*.7)),stamp:{x:-o+e*.02+c/2,z:a+e*.055,w:c,h:c*.638,turn:.035},half:o,margin:n}}function HM(t){const e=Mu(t),n=Math.min(...t.planes.map(a=>a.z)),i=Math.max(...t.planes.map(a=>a.z)),r=Math.max(t.width,t.height)*.0045,s=[];for(let a=-Math.floor(e.half/.05)*.05;a<=e.half;a+=.05)for(let l=-Math.floor((e.margin-n)/.05)*.05;l<=i+e.margin;l+=.05)Math.hypot(a,l)>.03&&s.push(Dp("Azul",a,l,r*.6));const o=a=>({...a,at:a.at.map(([l,c])=>[l,c+n])});return[...s,...e.front.slice(0,8),...e.back.map(o),...yu(0,0,.014,r)]}const GM=Uint32Array.from({length:256},(t,e)=>{let n=e;for(let i=0;i<8;i++)n=n&1?3988292384^n>>>1:n>>>1;return n}),VM=t=>{let e=-1;for(let n=0;n<t.length;n++)e=GM[(e^t[n])&255]^e>>>8;return~e>>>0};function WM(t){const e=[],n=[],i=new TextEncoder;let r=0;const s=(c,u,d,h,f,p,x)=>{const m=new Uint8Array(u+h.length+d),g=new DataView(m.buffer),y=x?2:0;return g.setUint32(0,c,!0),x&&g.setUint16(4,20,!0),g.setUint16(4+y,20,!0),g.setUint16(12+y,23073,!0),g.setUint32(14+y,p,!0),g.setUint32(18+y,f.length,!0),g.setUint32(22+y,f.length,!0),g.setUint16(26+y,h.length,!0),g.setUint16(28+y,d,!0),m.set(h,u),d&&(g.setUint16(u+h.length,6534,!0),g.setUint16(u+h.length+2,d-4,!0)),m};for(const[c,u]of t){const d=i.encode(c),h=VM(u);let f=(64-(r+30+d.length)%64)%64;f&&f<4&&(f+=64);const p=s(67324752,30,f,d,u,h,!1),x=s(33639248,46,0,d,u,h,!0);new DataView(x.buffer).setUint32(42,r,!0),e.push(p,u),n.push(x),r+=p.length+u.length}const o=n.reduce((c,u)=>c+u.length,0),a=new Uint8Array(22),l=new DataView(a.buffer);return l.setUint32(0,101010256,!0),l.setUint16(8,t.length,!0),l.setUint16(10,t.length,!0),l.setUint32(12,o,!0),l.setUint32(16,r,!0),new Blob([...e,...n,a],{type:"model/vnd.usdz+zip"})}const jn=[.35,1,2,3.2],Np=1;function nc(t,e){const n=Math.max(...t.planes.map(i=>i.z));return{...t,planes:t.planes.map(i=>({...i,z:n-(n-i.z)*e}))}}const pt=t=>Number(t.toFixed(6)).toString(),Op=1e-4;function Gh(t,e){const n=-t.w/2,i=t.w/2,r=-t.h/2,s=t.h/2,o=t.cx,a=t.cy-e.height/2,l=e.width/2,c=e.height/2,u=Op,d=[[o+n,a+r],[o+i,a+r],[o+i,a+s],[o+n,a+s]],h=[[-l,-c],[-l+u,-c],[-l,-c+u],[l,c],[l-u,c],[l,c-u]],f=[...d,...d,...h],p=[[0,0],[1,0],[1,1],[0,1],[0,0],[1,0],[1,1],[0,1],...h.map(()=>[0,0])],x=f.map((m,g)=>g>=4&&g<8?"(0, 0, -1)":"(0, 0, 1)");return`def Mesh "Recorte" (
			prepend apiSchemas = ["MaterialBindingAPI"]
		)
		{
			uniform bool doubleSided = 0
			uniform token subdivisionScheme = "none"
			float3[] extent = [(${pt(-l)}, ${pt(-c)}, 0), (${pt(l)}, ${pt(c)}, 0)]
			int[] faceVertexCounts = [3, 3, 3, 3, 3, 3]
			int[] faceVertexIndices = [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 8, 9, 10, 11, 12, 13]
			point3f[] points = [${f.map(m=>`(${pt(m[0])}, ${pt(m[1])}, 0)`).join(", ")}]
			normal3f[] normals = [${x.join(", ")}] (
				interpolation = "vertex"
			)
			texCoord2f[] primvars:st = [${p.map(m=>`(${m[0]}, ${m[1]})`).join(", ")}] (
				interpolation = "vertex"
			)
			rel material:binding = </Diorama/Materiales/M${t.layer}>
		}`}function XM(t,e,n,i){const r=t.cx,s=t.cy-e.height/2,o=e.width/2,a=e.height/2,l=Op;return[1,-1].map(c=>{const u=pt(c*i),h=[...[[r-t.w/2,s-t.h/2],[r+t.w/2,s-t.h/2],[r+t.w/2,s+t.h/2],[r-t.w/2,s+t.h/2]],[-o,-a],[-o+l,-a],[-o,-a+l],[o,a],[o-l,a],[o,a-l]];return`			def Mesh "${c>0?"Cara":"Dorso"}" (
				prepend apiSchemas = ["MaterialBindingAPI"]
			)
			{
				uniform bool doubleSided = 0
				uniform token subdivisionScheme = "none"
				float3[] extent = [(${pt(-o)}, ${pt(-a)}, ${u}), (${pt(o)}, ${pt(a)}, ${u})]
				int[] faceVertexCounts = [3, 3, 3, 3]
				int[] faceVertexIndices = [${c>0?"0, 1, 2, 0, 2, 3, 4, 5, 6, 7, 8, 9":"0, 2, 1, 0, 3, 2, 4, 6, 5, 7, 9, 8"}]
				point3f[] points = [${h.map(f=>`(${pt(f[0])}, ${pt(f[1])}, ${u})`).join(", ")}]
				normal3f[] normals = [${h.map(()=>`(0, 0, ${c})`).join(", ")}] (
					interpolation = "vertex"
				)
				texCoord2f[] primvars:st = [(0, 0), (1, 0), (1, 1), (0, 1), (0, 0), (0, 0), (0, 0), (0, 0), (0, 0), (0, 0)] (
					interpolation = "vertex"
				)
				rel material:binding = </Diorama/Materiales/Grunge${t.layer}_${n}>
			}`}).join(`
`)}function YM(t,e){const n=Math.round(dn/Rs);return(t+e+(Math.floor(t/Ss)%2&&t<n-Ss?t%Ss:0))%Ss}function $M(t,e){const n=Math.round(dn/Rs),i=[];for(let r=0;r<n;r++){const s=YM(r,e)===t?"(1, 1, 1)":`(${al}, ${al}, ${al})`;i.push([r*Rs,s],[(r+1)*Rs-1/Br,s])}return i}const al=1e-4;function fs(t,e,n){const i=`/Diorama/Materiales/${t}`,r=(s,o,a,l)=>`
			def Shader "${s}"
			{
				uniform token info:id = "UsdUVTexture"
				asset inputs:file = @texturas/${o}@
				float2 inputs:st.connect = <${i}/UV.outputs:result>
				token inputs:sourceColorSpace = "${a}"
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
		}`}const Br=60,ya=(t,e,n)=>`${t} ${e}.timeSamples = { ${n.map(([i,r])=>`${pt(i*Br)}: ${r}`).join(", ")} }`;function qM(t,e){const n=[];for(let i=0;i<dn*kr;i++){const r=bp(t,i),s=`(${pt(r.x*e)}, ${pt(r.y*e)}, 0)`;n.push([i/kr,s],[(i+1)/kr-1/Br,s])}return n}const ZM=(t,e)=>`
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
		}`,Fp=t=>`Mota${Math.round(t*255)}`,KM=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4;function jM(t,e){const n=t.outline.length,i=[...t.outline,...t.outline].map(([o,a])=>`(${pt(o*t.r)}, ${pt(a*t.r)}, 0)`),r=(o,a)=>Array.from({length:n-2},(l,c)=>a?[o,o+c+2,o+c+1]:[o,o+c+1,o+c+2]).flat(),s=LM(t).map(o=>({t:o,...Ap(t,o===dn?dn-1e-6:o)}));return`		def Xform "Mota${e}"
		{
			${ya("double3","xformOp:translate",s.map(o=>[o.t,`(${pt(o.x)}, ${pt(o.y)}, ${pt(t.z)})`]))}
			${ya("double3","xformOp:scale",s.map(o=>[o.t,`(${pt(o.size)}, ${pt(o.size)}, ${pt(o.size)})`]))}
			uniform token[] xformOpOrder = ["xformOp:translate", "xformOp:scale"]
			def Mesh "G" (
				prepend apiSchemas = ["MaterialBindingAPI"]
			)
			{
				uniform bool doubleSided = 0
				uniform token subdivisionScheme = "none"
				float3[] extent = [(${pt(-2*t.r)}, ${pt(-2*t.r)}, 0), (${pt(2*t.r)}, ${pt(2*t.r)}, 0)]
				int[] faceVertexCounts = [${Array(2*(n-2)).fill(3).join(", ")}]
				int[] faceVertexIndices = [${[...r(0,!1),...r(n,!0)].join(", ")}]
				point3f[] points = [${i.join(", ")}]
				normal3f[] normals = [${i.map((o,a)=>a<n?"(0, 0, 1)":"(0, 0, -1)").join(", ")}] (
					interpolation = "vertex"
				)
				rel material:binding = </Diorama/Materiales/${Fp(t.grey)}>
			}
		}`}const Up={Papel:[255,255,255],Canto:[212,212,212],Tinta:[26,26,26],Gris:[140,140,140],Claro:[205,205,205],Morado:[154,15,249],Lavanda:[241,228,255],...Ar},Dr=4;function JM(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");return Object.values(Up).forEach((n,i)=>{e.fillStyle=`rgb(${n.join(",")})`,e.fillRect(i%Dr*64,Math.floor(i/Dr)*64,64,64)}),zs(t,"image/jpeg",1)}function ic(t,e){const n=e.flatMap(a=>a.at),i=a=>`(${a.map(pt).join(", ")})`,r=a=>{const l=Object.keys(Up).indexOf(a);return`(${(l%Dr+.5)/Dr}, ${1-(Math.floor(l/Dr)+.5)/Dr})`};let s=0;const o=e.flatMap(a=>{const l=s;return s+=a.at.length,Array.from({length:a.at.length-2},(c,u)=>[l,l+u+1,l+u+2]).flat()});return`			def Mesh "${t}" (
				prepend apiSchemas = ["MaterialBindingAPI"]
			)
			{
				uniform bool doubleSided = 0
				uniform token subdivisionScheme = "none"
				float3[] extent = [${i([0,1,2].map(a=>Math.min(...n.map(l=>l[a]))))}, ${i([0,1,2].map(a=>Math.max(...n.map(l=>l[a]))))}]
				int[] faceVertexCounts = [${Array(o.length/3).fill(3).join(", ")}]
				int[] faceVertexIndices = [${o.join(", ")}]
				point3f[] points = [${n.map(i).join(", ")}]
				normal3f[] normals = [${e.flatMap(a=>a.at.map(()=>i(a.up))).join(", ")}] (
					interpolation = "vertex"
				)
				texCoord2f[] primvars:st = [${e.flatMap(a=>a.at.map(()=>r(a.paint))).join(", ")}] (
					interpolation = "vertex"
				)
				rel material:binding = </Diorama/Materiales/Tintas>
			}`}const Ei=(t,e,n="")=>`		def Xform "${t}"
		{
			double3 xformOp:translate = (${e.map(pt).join(", ")})
			uniform token[] xformOpOrder = ["xformOp:translate"]
${n}
		}`,rc=(t,e,n="")=>`		def Xform "${t}"
		{
			double3 xformOp:translate = (0, 0, 0)
			float3 xformOp:rotateXYZ = (${e?180:0}, 0, 0)
			double3 xformOp:scale = ${e?"(0.01, 0.01, 0.01)":"(1, 1, 1)"}
			uniform token[] xformOpOrder = ["xformOp:translate", "xformOp:rotateXYZ", "xformOp:scale"]
${n}
		}`,ll=(t,e=0)=>ic("Tinta",t.map(n=>({paint:n.ink,up:[0,1,0],at:n.at.map(([i,r])=>[i,e+Qo[n.ink],r])}))),yo=(t,e,n,i,r)=>[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].flatMap(([s,o,a])=>Array.from({length:13},(l,c)=>{const u=(a+c/12)*Math.PI/2;return[t+s*(n/2-r)+Math.cos(u)*r,e+o*(i/2-r)+Math.sin(u)*r]}));function Vh(t,e,n){for(const[i,r]of[[e,1],[n,-1]])t=t.flatMap((s,o)=>{const a=t[(o+1)%t.length],l=(s[0]-i)*r>=0,c=(a[0]-i)*r>=0,u=(i-s[0])/(a[0]-s[0]);return[...l?[s]:[],...l!==c?[[i,s[1]+(a[1]-s[1])*u]]:[]]});return t}function QM(t,e){const n=e*.13/2,i=e*.36/2,r=e*.04,s=e*(.085+t*.05);return["Claro","Gris","Tinta"].map((o,a)=>{const l=(a-1)*s,c=(1-a)*s*.12;return{paint:o,up:2.4+a*.3,at:[[l-n,c-i-r],[l+n,c-i+r],[l+n,c+i+r],[l-n,c+i-r]]}})}function ev(t,e,n,i,r){const s=Math.max(t.width,t.height),o=Math.min(.05,Math.max(.024,s*.068)),a=o*.08,l=jn.length,c=o+a*2,u=o*l+a*2,d=Math.PI/6,h=Math.cos(d),f=Math.sin(d),p=o*.025,x=c/2+p,m=Math.max(...t.planes.map(I=>I.z))+s*.09+c+(n&&n.half<s*.32?s*.1:0),g=I=>[(I-(l-1)/2)*o,x*f,m-x*h],y=(I,U,F,W=!1)=>({paint:I,up:[0,W?-h:h,W?-f:f],at:(W?[...U].reverse():U).map(([G,Y])=>[G,Y*f+F/1e3*h,-Y*h+F/1e3*f])}),S=I=>{const U=-g(I)[0],F=I?-o/2:-u,W=I<l-1?o/2:u,G=Vh(yo(U,0,u+p*2,c+p*2,c/2+p),F,W);return ic("G",[y("Canto",G,0),y("Canto",G,0,!0),y("Papel",Vh(yo(U,0,u,c,c/2),F,W),.3),...QM(I,o).map(Y=>y(Y.paint,Y.at,Y.up))])},M=yo(0,0,o,o,o/2),b=yo(0,0,o*.88,o*.88,o*.44),v=ic("G",[y("Lavanda",b,1.5),...M.map((I,U)=>{const F=(U+1)%M.length;return y("Morado",[I,M[F],b[F],b[U]],1.8)})]),_=I=>Math.min(...nc(t,I).planes.map(U=>U.z)),w=[...jn.map((I,U)=>Ei(`Mando${U}`,g(U),S(U))),Ei("Elegido",g(Np),v),...jn.flatMap((I,U)=>[Ei(`Sitio${U}`,g(U)),...n?[Ei(`Meta${U}_Fondo`,[0,0,_(I)])]:[],...nc(t,I).planes.map(F=>Ei(`Meta${U}_${F.layer}`,[0,t.height/2,F.z]))]),...i?[rc("SombraSi",!1),rc("SombraNo",!0)]:[]],A=`				def Preliminary_Trigger "Empezar"
				{
					token info:id = "SceneTransition"
					token type = "enter"
				}`,C=(I,U,F)=>`rel actions = [${F.join(", ")}]
					token info:id = "Group"
					bool loops = ${U?1:0}
					int performCount = ${U?0:1}
					token type = "${I}"`,L=(I,U,F,W,G)=>`					def Preliminary_Action "${I}"
					{
						rel affectedObjects = <${e}/${U}>
						double duration = ${W}
						token easeType = "${G}"
						token info:id = "Transform"
						token type = "absolute"
						rel xformTarget = <${e}/${F}>
					}`,O=r.map((I,U)=>`			def Preliminary_Behavior "Vida${U}"
			{
				rel triggers = [<${e}/Behaviors/Vida${U}/Empezar>]
				rel actions = <${e}/Behaviors/Vida${U}/Bucle>
				uniform bool exclusive = 0
${A}
				def Preliminary_Action "Bucle"
				{
					${C("serial",!0,[`<${e}/Behaviors/Vida${U}/Bucle/Animar>`])}
					def Preliminary_Action "Animar"
					{
						rel affectedObjects = <${e}/${I}>
						double start = 0
						double duration = ${dn}
						double animationSpeed = 1
						bool reversed = 0
						bool reverses = 0
						token info:id = "StartAnimation"
						token multiplePerformOperation = "allow"
					}
				}
			}`),P=i?jn.map((I,U)=>{const F=`${e}/Behaviors/Sombrear${U}`;return`			def Preliminary_Behavior "Sombrear${U}"
			{
				rel triggers = [<${F}/Toque>]
				rel actions = <${F}/Todas>
				uniform bool exclusive = 0
				def Preliminary_Trigger "Toque"
				{
					rel affectedObjects = <${e}/Mando${U}>
					token info:id = "TapGesture"
				}
				def Preliminary_Action "Todas"
				{
					${C("parallel",!1,jn.map((W,G)=>`<${F}/Todas/Cambiar${G}>`))}
${jn.map((W,G)=>L(`Cambiar${G}`,`Sombra${G}`,U===G?"SombraSi":"SombraNo",.01,"none")).join(`
`)}
				}
			}`}):[],D=jn.map((I,U)=>{const F=`${e}/Behaviors/Separar${U}`,W=[...t.planes.map(G=>[`Mover${G.layer}`,`Capa${G.layer}`,`Meta${U}_${G.layer}`,.6]),...n?[["MoverFondo","MarcasFondo",`Meta${U}_Fondo`,.6]]:[],["Elegir","Elegido",`Sitio${U}`,.25]];return`			def Preliminary_Behavior "Separar${U}"
			{
				rel triggers = [<${F}/Toque>]
				rel actions = <${F}/Todas>
				uniform bool exclusive = 1
				def Preliminary_Trigger "Toque"
				{
					rel affectedObjects = <${e}/Mando${U}>
					token info:id = "TapGesture"
				}
				def Preliminary_Action "Todas"
				{
					${C("parallel",!1,W.map(G=>`<${F}/Todas/${G[0]}>`))}
${W.map(G=>L(...G,"inout")).join(`
`)}
				}
			}`});return`${w.join(`
`)}
		def Scope "Behaviors"
		{
${[...O,...D,...P].join(`
`)}
		}`}const Es=9e-4;function kp(t,e,n,i){const r=[0,1,2].map(o=>pt(Math.min(...n.map(a=>a[o])))),s=[0,1,2].map(o=>pt(Math.max(...n.map(a=>a[o]))));return`			def Mesh "${t}" (
				prepend apiSchemas = ["MaterialBindingAPI"]
			)
			{
				uniform bool doubleSided = 0
				uniform token subdivisionScheme = "none"
				float3[] extent = [(${r.join(", ")}), (${s.join(", ")})]
				int[] faceVertexCounts = [3, 3]
				int[] faceVertexIndices = [0, 1, 2, 0, 2, 3]
				point3f[] points = [${n.map(o=>`(${o.map(pt).join(", ")})`).join(", ")}]
				normal3f[] normals = [(0, 1, 0), (0, 1, 0), (0, 1, 0), (0, 1, 0)] (
					interpolation = "vertex"
				)
				texCoord2f[] primvars:st = [${i.map(o=>`(${o.map(pt).join(", ")})`).join(", ")}] (
					interpolation = "vertex"
				)
				rel material:binding = </Diorama/Materiales/${e}>
			}`}const tv=(t,e)=>kp("Mancha",`Sombra${e}`,[[t.x,Es,t.z+t.d],[t.x+t.w,Es,t.z+t.d],[t.x+t.w,Es,t.z],[t.x,Es,t.z]],[[0,0],[1,0],[1,1],[0,1]]);function nv(t){const e=Math.cos(t.turn),n=Math.sin(t.turn);return kp("Sello","Sello",[[-1,1],[1,1],[1,-1],[-1,-1]].map(([i,r])=>{const s=i*t.w/2,o=r*t.h/2;return[t.x+s*e+o*n,Es+6e-4,t.z-s*n+o*e]}),[[0,0],[1,0],[1,1],[0,1]])}async function Bp(t,e,n){const i=Math.max(e.width,e.height),r=t.some(y=>y.dirt.length),s=n.wiggle||r||n.motes.length>0,o=n.shadow?n.buttons?jn.map(n.shadow):[n.shadow(1)]:[],a=n.stamp?Mu(e):null,l=Math.min(...e.planes.map(y=>y.z)),c=e.planes.map(y=>y.z).sort((y,S)=>y-S),u=Math.min(.004,...c.slice(1).map((y,S)=>y-c[S]).filter(y=>y>0)),d=Math.max(2e-4,u*.25*jn[0]),h=y=>Gh(y,e)+t[y.layer].dirt.map((S,M)=>`
		def Xform "Grunge${M}"
		{
			${ya("double3","xformOp:scale",$M(M,y.layer))}
			uniform token[] xformOpOrder = ["xformOp:scale"]
${XM(y,e,M,d)}
		}`).join(""),f=n.buttons?"/Diorama/Scenes/Scene":"/Diorama",p=`${e.planes.map(y=>`	def Xform "Capa${y.layer}"
	{
		double3 xformOp:translate = (0, ${pt(e.height/2)}, ${pt(y.z)})
		uniform token[] xformOpOrder = ["xformOp:translate"]
		${n.wiggle||r?`def Xform "Wiggle"
		{
			${n.wiggle?ya("double3","xformOp:translate",qM(n.layerIndex(y.layer),i)):"double3 xformOp:translate = (0, 0, 0)"}
			uniform token[] xformOpOrder = ["xformOp:translate"]
			${h(y)}
		}`:Gh(y,e)}
${a?ll(a.tick,-e.height/2):""}
	}`).join(`
`)}
${n.motes.length?Ei("Motas",[0,0,0],n.motes.map(jM).join(`
`)):""}
${o.map((y,S)=>rc(`Sombra${S}`,n.buttons&&S!==Np,tv(y,S))).join(`
`)}
${a?Ei("MarcasFrente",[0,0,0],ll(a.front)+`
`+nv(a.stamp))+`
`+Ei("MarcasFondo",[0,0,l],ll(a.back)):""}
${n.buttons?ev(e,f,a,o.length>0,[...n.wiggle||r?e.planes.map(y=>`Capa${y.layer}/Wiggle`):[],...n.motes.length?["Motas"]:[]]):""}`,x=`#usda 1.0
(
	customLayerData = {
		string creator = "Diorame"
	}
	defaultPrim = "Diorama"
	metersPerUnit = 1
	upAxis = "Y"${s?`
	startTimeCode = 0
	endTimeCode = ${dn*Br}
	timeCodesPerSecond = ${Br}
	framesPerSecond = ${Br}`:""}
)

def Xform "Diorama" (
	kind = "component"
)
{
	def Scope "Materiales"
	{${e.planes.map(y=>fs(`M${y.layer}`,`color${y.layer}.jpg`,t[y.layer].alpha?`alfa${y.layer}.png`:null)).join("")}${[...new Set(n.motes.map(y=>y.grey))].map(y=>ZM(Fp(y),Array(3).fill(pt(KM(y))).join(", "))).join("")}${e.planes.flatMap(y=>t[y.layer].dirt.map((S,M)=>fs(`Grunge${y.layer}_${M}`,null,`grunge${y.layer}_${M}.jpg`))).join("")}${o.map((y,S)=>fs(`Sombra${S}`,null,`sombra${S}.png`)).join("")}${a?fs("Sello","sello.jpg","sello.png"):""}${a||n.buttons?fs("Tintas","tintas.jpg",null):""}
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
${p}
		}
	}`:p}
}
`,m=async y=>new Uint8Array(await y.arrayBuffer()),g=[["diorama.usda",new TextEncoder().encode(x)]];for(const y of e.planes){g.push([`texturas/color${y.layer}.jpg`,await m(t[y.layer].color)]);const S=t[y.layer].alpha;S&&g.push([`texturas/alfa${y.layer}.png`,await m(S)]);for(const[M,b]of t[y.layer].dirt.entries())g.push([`texturas/grunge${y.layer}_${M}.jpg`,await m(b)])}for(const[y,S]of o.entries()){const M=Cp(S.canvas);$t(S.canvas),g.push([`texturas/sombra${y}.png`,await m(await zs(M,"image/png"))]),$t(M)}return(n.stamp||n.buttons)&&g.push(["texturas/tintas.jpg",await m(await JM())]),n.stamp&&g.push(["texturas/sello.jpg",await m(n.stamp.color)],["texturas/sello.png",await m(n.stamp.alpha)]),WM(g)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vu="188",zr={ROTATE:0,DOLLY:1,PAN:2},Nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},iv=0,Wh=1,rv=2,ea=1,sv=2,bs=3,Zi=0,cn=1,xn=2,Hr=0,Ls=1,Xh=2,Yh=3,$h=4,zp=5,Rr=100,ov=101,av=102,lv=103,cv=104,uv=200,Hp=201,hv=202,dv=203,Gp=204,Su=205,fv=206,pv=207,mv=208,gv=209,_v=210,xv=211,yv=212,Mv=213,vv=214,sc=0,oc=1,ac=2,Hs=3,lc=4,cc=5,uc=6,hc=7,Vp=0,Sv=1,Ev=2,oi=0,Wp=1,Xp=2,Yp=3,$p=4,qp=5,Zp=6,Kp=7,jp=300,Ci=301,Ki=302,ta=303,na=304,dc=1e3,ni=1001,Ma=1002,Nt=1003,cl=1004,qh=1005,ln=1006,bv=1007,ji=1008,yn=1009,Jp=1010,Qp=1011,Gs=1012,Eu=1013,Bn=1014,An=1015,zn=1016,bu=1017,wu=1018,$r=1020,em=35902,tm=35899,nm=1021,im=1022,Fn=1023,li=1026,ti=1027,rm=1028,Tu=1029,Ji=1030,Au=1031,Ru=1033,ia=33776,ra=33777,sa=33778,oa=33779,fc=35840,pc=35841,mc=35842,gc=35843,_c=36196,xc=37492,yc=37496,Mc=37488,vc=37489,va=37490,Sc=37491,Ec=37808,bc=37809,wc=37810,Tc=37811,Ac=37812,Rc=37813,Cc=37814,Pc=37815,Lc=37816,Ic=37817,Dc=37818,Nc=37819,Oc=37820,Fc=37821,Uc=36492,kc=36494,Bc=36495,zc=36283,Hc=36284,Sa=36285,Gc=36286,wv=3200,Zh=0,Tv=1,On="",tn="srgb",Ea="srgb-linear",ba="linear",Et="srgb",ul=7680,Av=519,Rv=512,Cv=513,Pv=514,sm=515,Lv=516,Iv=517,om=518,am=519,Dv=35044,Kh="300 es",Rn=2e3,wa=2001;function Nv(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Vs(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Ov(){const t=Vs("canvas");return t.style.display="block",t}const jh={};function Jh(...t){const e="THREE."+t.shift();console.log(e,...t)}function lm(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function et(...t){t=lm(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Mt(...t){t=lm(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function ii(...t){const e=t.join(" ");e in jh||(jh[e]=!0,et(...t))}function Fv(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Uv={[sc]:sc,[ac]:uc,[lc]:lc,[Hs]:cc,[oc]:oc,[uc]:ac,[hc]:hc,[cc]:Hs};class Li{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aa=Math.PI/180,Vc=180/Math.PI;function is(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[t&255]+Kt[t>>8&255]+Kt[t>>16&255]+Kt[t>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[n&63|128]+Kt[n>>8&255]+"-"+Kt[n>>16&255]+Kt[n>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function lt(t,e,n){return Math.max(e,Math.min(n,t))}function kv(t,e){return(t%e+e)%e}function hl(t,e,n){return(1-n)*t+n*e}function Wc(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Cu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bv(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=Cu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function zv(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=Cu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Hv={DEG2RAD:aa};class Oe{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ci{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(d!==x||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*x;m<0&&(h=-h,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){const y=Math.acos(m),S=Math.sin(y);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+x*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+x*a;const y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[n]=a*p+u*d+l*f-c*h,e[n+1]=l*p+u*h+c*d-a*f,e[n+2]=c*p+u*f+a*h-l*d,e[n+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),h=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],d=n[10],h=i+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Qh.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Qh.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),d=2*(s*i-o*n);return this.x=n+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dl=new H,Qh=new ci;class Je{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],x=r[0],m=r[3],g=r[6],y=r[1],S=r[4],M=r[7],b=r[2],v=r[5],_=r[8];return s[0]=o*x+a*y+l*b,s[3]=o*m+a*S+l*v,s[6]=o*g+a*M+l*_,s[1]=c*x+u*y+d*b,s[4]=c*m+u*S+d*v,s[7]=c*g+u*M+d*_,s[2]=h*x+f*y+p*b,s[5]=h*m+f*S+p*v,s[8]=h*g+f*M+p*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=n*d+i*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(u*n-r*l)*x,e[5]=(r*s-a*n)*x,e[6]=f*x,e[7]=(i*l-c*n)*x,e[8]=(o*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fl.makeScale(e,n)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fl.makeRotation(-e)),this}translate(e,n){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fl.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fl=new Je,ed=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gv(){const t={enabled:!0,workingColorSpace:Ea,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=ai(r.r),r.g=ai(r.g),r.b=ai(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=Gr(r.r),r.g=Gr(r.g),r.b=Gr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===On?ba:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ea]:{primaries:e,whitePoint:i,transfer:ba,toXYZ:ed,fromXYZ:td,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:ed,fromXYZ:td,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),t}const _t=Gv();function ai(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Gr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let dr;class Vv{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{dr===void 0&&(dr=Vs("canvas")),dr.width=e.width,dr.height=e.height;const r=dr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=dr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Vs("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ai(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ai(n[i]/255)*255):n[i]=ai(n[i]);return{data:n,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wv=0;class Pu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pl(r[o].image)):s.push(pl(r[o]))}else s=pl(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function pl(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Vv.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let Xv=0;const ml=new H;class qt extends Li{constructor(e=qt.DEFAULT_IMAGE,n=qt.DEFAULT_MAPPING,i=ni,r=ni,s=ln,o=ji,a=Fn,l=yn,c=qt.DEFAULT_ANISOTROPY,u=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=is(),this.name="",this.source=new Pu(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){et(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){et(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dc:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dc:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=jp;qt.DEFAULT_ANISOTROPY=1;class Ot{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=lt(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(c+1)/2,M=(f+1)/2,b=(g+1)/2,v=(u+h)/4,_=(d+x)/4,w=(p+m)/4;return S>M&&S>b?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=v/i,s=_/i):M>b?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=v/r,s=w/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=_/s,r=w/s),this.set(i,r,s,n),this}let y=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this.w=lt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this.w=lt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yv extends Li{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ot(0,0,e,n),this.scissorTest=!1,this.viewport=new Ot(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new qt({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){const a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=n,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Pu(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends Yv{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class cm extends qt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $v extends qt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class It{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,s,o,a,l,c,u,d,h,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,d,h,f,p,x,m)}set(e,n,i,r,s,o,a,l,c,u,d,h,f,p,x,m){const g=this.elements;return g[0]=e,g[4]=n,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),s=1/fr.setFromMatrixColumn(e,1).length(),o=1/fr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=o*u,f=o*d,p=a*u,x=a*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=f+p*c,n[5]=h-x*c,n[9]=-a*l,n[2]=x-h*c,n[6]=p+f*c,n[10]=o*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,p=c*u,x=c*d;n[0]=h+x*a,n[4]=p*a-f,n[8]=o*c,n[1]=o*d,n[5]=o*u,n[9]=-a,n[2]=f*a-p,n[6]=x+h*a,n[10]=o*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,p=c*u,x=c*d;n[0]=h-x*a,n[4]=-o*d,n[8]=p+f*a,n[1]=f+p*a,n[5]=o*u,n[9]=x-h*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const h=o*u,f=o*d,p=a*u,x=a*d;n[0]=l*u,n[4]=p*c-f,n[8]=h*c+x,n[1]=l*d,n[5]=x*c+h,n[9]=f*c-p,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const h=o*l,f=o*c,p=a*l,x=a*c;n[0]=l*u,n[4]=x-h*d,n[8]=p*d+f,n[1]=d,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=f*d+p,n[10]=h-x*d}else if(e.order==="XZY"){const h=o*l,f=o*c,p=a*l,x=a*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=h*d+x,n[5]=o*u,n[9]=f*d-p,n[2]=p*d-f,n[6]=a*u,n[10]=x*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qv,e,Zv)}lookAt(e,n,i){const r=this.elements;return un.subVectors(e,n),un.lengthSq()===0&&(un.z=1),un.normalize(),xi.crossVectors(i,un),xi.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),xi.crossVectors(i,un)),xi.normalize(),Mo.crossVectors(un,xi),r[0]=xi.x,r[4]=Mo.x,r[8]=un.x,r[1]=xi.y,r[5]=Mo.y,r[9]=un.y,r[2]=xi.z,r[6]=Mo.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],S=i[7],M=i[11],b=i[15],v=r[0],_=r[4],w=r[8],A=r[12],C=r[1],L=r[5],O=r[9],P=r[13],D=r[2],I=r[6],U=r[10],F=r[14],W=r[3],G=r[7],Y=r[11],se=r[15];return s[0]=o*v+a*C+l*D+c*W,s[4]=o*_+a*L+l*I+c*G,s[8]=o*w+a*O+l*U+c*Y,s[12]=o*A+a*P+l*F+c*se,s[1]=u*v+d*C+h*D+f*W,s[5]=u*_+d*L+h*I+f*G,s[9]=u*w+d*O+h*U+f*Y,s[13]=u*A+d*P+h*F+f*se,s[2]=p*v+x*C+m*D+g*W,s[6]=p*_+x*L+m*I+g*G,s[10]=p*w+x*O+m*U+g*Y,s[14]=p*A+x*P+m*F+g*se,s[3]=y*v+S*C+M*D+b*W,s[7]=y*_+S*L+M*I+b*G,s[11]=y*w+S*O+M*U+b*Y,s[15]=y*A+S*P+M*F+b*se,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*f-c*h,S=a*f-c*d,M=a*h-l*d,b=o*f-c*u,v=o*h-l*u,_=o*d-a*u;return n*(x*y-m*S+g*M)-i*(p*y-m*b+g*v)+r*(p*S-x*b+g*_)-s*(p*M-x*v+m*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return n*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=n*a-i*o,S=n*l-r*o,M=n*c-s*o,b=i*l-r*a,v=i*c-s*a,_=r*c-s*l,w=u*x-d*p,A=u*m-h*p,C=u*g-f*p,L=d*m-h*x,O=d*g-f*x,P=h*g-f*m,D=y*P-S*O+M*L+b*C-v*A+_*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/D;return e[0]=(a*P-l*O+c*L)*I,e[1]=(r*O-i*P-s*L)*I,e[2]=(x*_-m*v+g*b)*I,e[3]=(h*v-d*_-f*b)*I,e[4]=(l*C-o*P-c*A)*I,e[5]=(n*P-r*C+s*A)*I,e[6]=(m*M-p*_-g*S)*I,e[7]=(u*_-h*M+f*S)*I,e[8]=(o*O-a*C+c*w)*I,e[9]=(i*C-n*O-s*w)*I,e[10]=(p*v-x*M+g*y)*I,e[11]=(d*M-u*v-f*y)*I,e[12]=(a*A-o*L-l*w)*I,e[13]=(n*L-i*A+r*w)*I,e[14]=(x*S-p*b-m*y)*I,e[15]=(u*b-d*S+h*y)*I,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,x=o*u,m=o*d,g=a*d,y=l*c,S=l*u,M=l*d,b=i.x,v=i.y,_=i.z;return r[0]=(1-(x+g))*b,r[1]=(f+M)*b,r[2]=(p-S)*b,r[3]=0,r[4]=(f-M)*v,r[5]=(1-(h+g))*v,r[6]=(m+y)*v,r[7]=0,r[8]=(p+S)*_,r[9]=(m-y)*_,r[10]=(1-(h+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=fr.set(r[0],r[1],r[2]).length();const a=fr.set(r[4],r[5],r[6]).length(),l=fr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),vn.copy(this);const c=1/o,u=1/a,d=1/l;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=u,vn.elements[5]*=u,vn.elements[6]*=u,vn.elements[8]*=d,vn.elements[9]*=d,vn.elements[10]*=d,n.setFromRotationMatrix(vn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Rn,l=!1){const c=this.elements,u=2*s/(n-e),d=2*s/(i-r),h=(n+e)/(n-e),f=(i+r)/(i-r);let p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===Rn)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===wa)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Rn,l=!1){const c=this.elements,u=2/(n-e),d=2/(i-r),h=-(n+e)/(n-e),f=-(i+r)/(i-r);let p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===Rn)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===wa)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const fr=new H,vn=new It,qv=new H(0,0,0),Zv=new H(1,1,1),xi=new H,Mo=new H,un=new H,nd=new It,id=new ci;class Qi{constructor(e=0,n=0,i=0,r=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return id.setFromEuler(this),this.setFromQuaternion(id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class um{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kv=0;const rd=new H,pr=new ci,Yn=new It,vo=new H,ps=new H,jv=new H,Jv=new ci,sd=new H(1,0,0),od=new H(0,1,0),ad=new H(0,0,1),ld={type:"added"},Qv={type:"removed"},mr={type:"childadded",child:null},gl={type:"childremoved",child:null};let _l=!0,xl=!0;class Hn extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const e=new H,n=new Qi,i=new ci,r=new H(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new It},normalMatrix:{value:new Je}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=_l,this.matrixWorldAutoUpdate=xl,this.matrixWorldNeedsUpdate=!1,this.layers=new um,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return pr.setFromAxisAngle(e,n),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,n){return pr.setFromAxisAngle(e,n),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(od,e)}rotateZ(e){return this.rotateOnAxis(ad,e)}translateOnAxis(e,n){return rd.copy(e).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(od,e)}translateZ(e){return this.translateOnAxis(ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?vo.copy(e):vo.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(ps,vo,this.up):Yn.lookAt(vo,ps,this.up),this.quaternion.setFromRotationMatrix(Yn),r&&(Yn.extractRotation(r.matrixWorld),pr.setFromRotationMatrix(Yn),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ld),mr.child=e,this.dispatchEvent(mr),mr.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Qv),gl.child=e,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ld),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,jv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Jv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_l=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl=e}}Hn.DEFAULT_UP=new H(0,1,0);class wn extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eS={type:"move"};class yl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=n.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eS)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Ni={h:0,s:0,l:0};function Ml(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class xt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=_t.workingColorSpace){return this.r=e,this.g=n,this.b=i,_t.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=_t.workingColorSpace){if(e=kv(e,1),n=lt(n,0,1),i=lt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Ml(o,s,e+1/3),this.g=Ml(o,s,e),this.b=Ml(o,s,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,n=tn){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=tn){const i=hm[e.toLowerCase()];return i!==void 0?this.setHex(i,n):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return _t.workingToColorSpace(jt.copy(this),e),Math.round(lt(jt.r*255,0,255))*65536+Math.round(lt(jt.g*255,0,255))*256+Math.round(lt(jt.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=_t.workingColorSpace){_t.workingToColorSpace(jt.copy(this),n);const i=jt.r,r=jt.g,s=jt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=_t.workingColorSpace){return _t.workingToColorSpace(jt.copy(this),n),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=tn){_t.workingToColorSpace(jt.copy(this),e);const n=jt.r,i=jt.g,r=jt.b;return e!==tn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+n,Sn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Sn),e.getHSL(Ni),Sn.s===0&&(Sn.h=Ni.h),Ni.s===0&&(Ni.h=Sn.h);const i=hl(Sn.h,Ni.h,n),r=hl(Sn.s,Ni.s,n),s=hl(Sn.l,Ni.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new xt;xt.NAMES=hm;class tS extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const En=new H,$n=new H,vl=new H,qn=new H,gr=new H,_r=new H,cd=new H,Sl=new H,El=new H,bl=new H,wl=new Ot,Tl=new Ot,Al=new Ot;class bi{constructor(e=new H,n=new H,i=new H){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),En.subVectors(e,n),r.cross(En);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){En.subVectors(r,n),$n.subVectors(i,n),vl.subVectors(e,n);const o=En.dot(En),a=En.dot($n),l=En.dot(vl),c=$n.dot($n),u=$n.dot(vl),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return wl.setScalar(0),Tl.setScalar(0),Al.setScalar(0),wl.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,i),Al.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(wl,s.x),o.addScaledVector(Tl,s.y),o.addScaledVector(Al,s.z),o}static isFrontFacing(e,n,i,r){return En.subVectors(i,n),$n.subVectors(e,n),En.cross($n).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),En.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return bi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return bi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;gr.subVectors(r,i),_r.subVectors(s,i),Sl.subVectors(e,i);const l=gr.dot(Sl),c=_r.dot(Sl);if(l<=0&&c<=0)return n.copy(i);El.subVectors(e,r);const u=gr.dot(El),d=_r.dot(El);if(u>=0&&d<=u)return n.copy(r);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),n.copy(i).addScaledVector(gr,o);bl.subVectors(e,s);const f=gr.dot(bl),p=_r.dot(bl);if(p>=0&&f<=p)return n.copy(s);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),n.copy(i).addScaledVector(_r,a);const m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return cd.subVectors(s,r),a=(d-u)/(d-u+(f-p)),n.copy(r).addScaledVector(cd,a);const g=1/(m+x+h);return o=x*g,a=h*g,n.copy(i).addScaledVector(gr,o).addScaledVector(_r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Qs{constructor(e=new H(1/0,1/0,1/0),n=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(bn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(bn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=bn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(s,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),So.copy(i.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ms),Eo.subVectors(this.max,ms),xr.subVectors(e.a,ms),yr.subVectors(e.b,ms),Mr.subVectors(e.c,ms),!Rl(nS,xr,yr,Mr,Eo)))return!1;yi.subVectors(yr,xr),Mi.subVectors(Mr,yr),Oi.subVectors(xr,Mr);let n=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Oi.z,Oi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Oi.z,0,-Oi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Oi.y,Oi.x,0];return Rl(n,xr,yr,Mr,Eo)?(bo.crossVectors(yi,Mi),n=[bo.x,bo.y,bo.z],Rl(n,xr,yr,Mr,Eo)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zn=[new H,new H,new H,new H,new H,new H,new H,new H],bn=new H,So=new Qs,xr=new H,yr=new H,Mr=new H,yi=new H,Mi=new H,Oi=new H,ms=new H,Eo=new H,bo=new H,Fi=new H,nS=[1,0,0,0,1,0,0,0,1];function Rl(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Fi.fromArray(t,s);const a=r.x*Math.abs(Fi.x)+r.y*Math.abs(Fi.y)+r.z*Math.abs(Fi.z),l=e.dot(Fi),c=n.dot(Fi),u=i.dot(Fi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const kt=new H,wo=new Oe;let iS=0;class Xi extends Li{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Dv,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?Cu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)wo.fromBufferAttribute(this,n),wo.applyMatrix3(e),this.setXY(n,wo.x,wo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyMatrix3(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyMatrix4(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyNormalMatrix(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.transformDirection(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Bv(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):zv(e,this.array)}}class dm extends Xi{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class fm extends Xi{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class fn extends Xi{constructor(e,n,i){super(new Float32Array(e),n,i)}}const rS=new Qs,gs=new H,Cl=new H;class Lu{constructor(e=new H,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):rS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);const n=gs.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(gs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(Cl)),this.expandByPoint(gs.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let sS=0;const _n=new It,Pl=new Hn,vr=new H,hn=new Qs,_s=new Qs,Ln=new H,To=new H,Ao=new H;class hi extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sS++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nv(e)?fm:dm)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,n,i){return _n.makeTranslation(e,n,i),this.applyMatrix4(_n),this}scale(e,n,i){return _n.makeScale(e,n,i),this.applyMatrix4(_n),this}lookAt(e){return Pl.lookAt(e),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fn(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(To.addVectors(this.boundingBox.min,hn.min),Ao.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(To),this.boundingBox.expandByPoint(Ao)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lu);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(To.addVectors(hn.min,_s.min),Ao.addVectors(hn.max,_s.max),hn.expandByPoint(To),hn.expandByPoint(Ao)):(hn.expandByPoint(_s.min),hn.expandByPoint(_s.max))}hn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ln));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ln.fromBufferAttribute(a,c),l&&(vr.fromBufferAttribute(e,c),Ln.add(vr)),r=Math.max(r,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new H,l[A]=new H;const u=new H,d=new H,h=new H,f=new Oe,p=new Oe,x=new Oe,m=new H,g=new H;function y(A,C,L){c[A]=c[C]=c[L]=1,u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,L),f.fromBufferAttribute(s,A),p.fromBufferAttribute(s,C),x.fromBufferAttribute(s,L),d.sub(u),h.sub(u),p.sub(f),x.sub(f);const O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(O),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(O),a[A].add(m),a[C].add(m),a[L].add(m),l[A].add(g),l[C].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,C=S.length;A<C;++A){const L=S[A],O=L.start,P=L.count;for(let D=O,I=Math.min(e.count,O+P);D<I;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new H,b=new H,v=new H,_=new H;function w(A){v.fromBufferAttribute(r,A),_.copy(v);const C=a[A];M.copy(C),M.sub(v.multiplyScalar(v.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),b.crossVectors(_,C);const O=b.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,O)}for(let A=0,C=i.count;A<C;++A)c[A]&&w(A);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Xi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,u=new H,d=new H;if(e)for(let h=0,f=e.count;h<f;h+=3){const p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(n,p),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=n.count;h<f;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),o.fromBufferAttribute(n,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Ln.fromBufferAttribute(e,n),Ln.normalize(),e.setXYZ(n,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Xi(h,u,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new hi,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,i);l.push(f)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ll=new H,oS=new H,aS=new Je;class Qn{constructor(e=new H(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Ll.subVectors(i,n).cross(oS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Ll),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||aS.getNormalMatrix(e),r=this.coplanarPoint(Ll).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let lS=0;class ka extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lS++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Ls,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gp,this.blendDst=Su,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Av,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){et(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){et(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Qn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Kn=new H,Il=new H,Ro=new H,Co=new H;class pm{constructor(e=new H,n=new H(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Kn.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,n),Kn.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Il.copy(e).add(n).multiplyScalar(.5),Ro.copy(n).sub(e).normalize(),Co.copy(this.origin).sub(Il);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Ro),a=Co.dot(this.direction),l=-Co.dot(Ro),c=Co.lengthSq(),u=Math.abs(1-o*o);let d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){const x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Il).addScaledVector(Ro,h),f}intersectSphere(e,n){if(e.radius<0)return null;Kn.subVectors(e.center,this.origin);const i=Kn.dot(this.direction),r=Kn.dot(Kn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=n.x-o.x,x=n.y-o.y,m=n.z-o.z,g=i.x-o.x,y=i.y-o.y,S=i.z-o.z,M=Math.abs(l),b=Math.abs(c),v=Math.abs(u);let _,w,A,C,L,O,P,D,I,U,F,W;if(M>=b&&M>=v?(A=l,O=d,I=p,W=g,l>=0?(_=c,w=u,C=h,L=f,P=x,D=m,U=y,F=S):(_=u,w=c,C=f,L=h,P=m,D=x,U=S,F=y)):b>=v?(A=c,O=h,I=x,W=y,c>=0?(_=u,w=l,C=f,L=d,P=m,D=p,U=S,F=g):(_=l,w=u,C=d,L=f,P=p,D=m,U=g,F=S)):(A=u,O=f,I=m,W=S,u>=0?(_=l,w=c,C=d,L=h,P=p,D=x,U=g,F=y):(_=c,w=l,C=h,L=d,P=x,D=p,U=y,F=g)),A===0)return null;const G=_/A,Y=w/A,se=1/A,ne=C-G*O,Pe=L-Y*O,q=P-G*I,ue=D-Y*I,de=U-G*W,xe=F-Y*W,ce=de*ue-xe*q,ge=ne*xe-Pe*de,Se=q*Pe-ue*ne;if(r){if(ce<0||ge<0||Se<0)return null}else if((ce<0||ge<0||Se<0)&&(ce>0||ge>0||Se>0))return null;const Be=ce+ge+Se;if(Be===0)return null;const Ne=se*(ce*O+ge*I+Se*W);return(Be>0?Ne<0:Ne>0)?null:this.at(Ne/Be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Or extends ka{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Vp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ud=new It,Ui=new pm,Po=new Lu,hd=new H,Lo=new H,Io=new H,Do=new H,dd=new H,fd=new H,pd=new H,No=new Oe,Oo=new Oe,Fo=new Oe,Dl=new Ot,Uo=new Ot,md=new H,ko=new H;class an extends Hn{constructor(e=new hi,n=new Or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,n);const l=this.morphTargetInfluences;if(o&&l){Uo.setScalar(0);for(let c=0,u=o.length;c<u;c++){const d=l[c];d!==0&&(Dl.fromBufferAttribute(o[c],n),a?Uo.addScaledVector(Dl,d):Uo.addScaledVector(Dl.sub(i),d))}i.add(Uo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(s),Ui.copy(e.ray).recast(e.near),!(Po.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Po,hd)===null||Ui.origin.distanceToSquared(hd)>(e.far-e.near)**2))&&(ud.copy(s).invert(),Ui.copy(e.ray).applyMatrix4(ud),!(i.boundingBox!==null&&Ui.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Ui)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){const m=h[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,b=S;M<b;M+=3){const v=a.getX(M),_=a.getX(M+1),w=a.getX(M+2);r=Bo(this,g,e,i,c,u,d,v,_,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){const y=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);r=Bo(this,o,e,i,c,u,d,y,S,M),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){const m=h[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,b=S;M<b;M+=3){const v=M,_=M+1,w=M+2;r=Bo(this,g,e,i,c,u,d,v,_,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){const y=m,S=m+1,M=m+2;r=Bo(this,o,e,i,c,u,d,y,S,M),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function cS(t,e,n,i,r,s,o,a){let l;if(e.side===cn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Zi,a),l===null)return null;ko.copy(a),ko.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(ko);return c<n.near||c>n.far?null:{distance:c,point:ko.clone(),object:t}}function Bo(t,e,n,i,r,s,o,a,l,c){t.getVertexAttribute("position",a,Lo),t.getVertexAttribute("position",l,Io),t.getVertexAttribute("position",c,Do);const u=cS(t,e,n,i,Lo,Io,Do,md);if(u){const d=new H;bi.getBarycoord(md,Lo,Io,Do,d),r&&(t.getVertexAttribute("uv",a,No),t.getVertexAttribute("uv",l,Oo),t.getVertexAttribute("uv",c,Fo),u.uv=new Oe().addScaledVector(No,d.x).addScaledVector(Oo,d.y).addScaledVector(Fo,d.z)),s&&(t.getVertexAttribute("uv1",a,No),t.getVertexAttribute("uv1",l,Oo),t.getVertexAttribute("uv1",c,Fo),u.uv1=new Oe().addScaledVector(No,d.x).addScaledVector(Oo,d.y).addScaledVector(Fo,d.z)),o&&(t.getVertexAttribute("normal",a,dd),t.getVertexAttribute("normal",l,fd),t.getVertexAttribute("normal",c,pd),u.normal=new H().addScaledVector(dd,d.x).addScaledVector(fd,d.y).addScaledVector(pd,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new H,materialIndex:0};bi.getNormal(Lo,Io,Do,h.normal),u.face=h,u.barycoord=d}return u}class uS extends qt{constructor(e=null,n=1,i=1,r,s,o,a,l,c=Nt,u=Nt,d,h){super(null,o,a,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ki=new Lu,hS=new Oe(.5,.5),zo=new H;class Ta{constructor(e=new Qn,n=new Qn,i=new Qn,r=new Qn,s=new Qn,o=new Qn){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Rn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],y=s[12],S=s[13],M=s[14],b=s[15];if(r[0].setComponents(c-o,f-u,g-p,b-y).normalize(),r[1].setComponents(c+o,f+u,g+p,b+y).normalize(),r[2].setComponents(c+a,f+d,g+x,b+S).normalize(),r[3].setComponents(c-a,f-d,g-x,b-S).normalize(),i)r[4].setComponents(l,h,m,M).normalize(),r[5].setComponents(c-l,f-h,g-m,b-M).normalize();else if(r[4].setComponents(c-l,f-h,g-m,b-M).normalize(),n===Rn)r[5].setComponents(c+l,f+h,g+m,b+M).normalize();else if(n===wa)r[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ki.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);const n=hS.distanceTo(e.center);return ki.radius=.7071067811865476+n,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(zo.x=r.normal.x>0?e.max.x:e.min.x,zo.y=r.normal.y>0?e.max.y:e.min.y,zo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const gd=new It;class Iu{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];gd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ta),i[r].setFromProjectionMatrix(gd,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Ta),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Iu().copy(this)}}class mm extends qt{constructor(e=[],n=Ci,i,r,s,o,a,l,c,u){super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class la extends qt{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qr extends qt{constructor(e,n,i=Bn,r,s,o,a=Nt,l=Nt,c,u=li,d=1){if(u!==li&&u!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:d};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class gm extends qr{constructor(e,n=Bn,i=Ci,r,s,o=Nt,a=Nt,l,c=li){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,n,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class _m extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class eo extends hi{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,f=0;p("z","y","x",-1,-1,i,n,e,o,s,0),p("z","y","x",1,-1,i,n,-e,o,s,1),p("x","z","y",1,1,e,i,n,r,o,2),p("x","z","y",1,-1,e,i,-n,r,o,3),p("x","y","z",1,-1,e,n,i,r,s,4),p("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new fn(c,3)),this.setAttribute("normal",new fn(u,3)),this.setAttribute("uv",new fn(d,2));function p(x,m,g,y,S,M,b,v,_,w,A){const C=M/_,L=b/w,O=M/2,P=b/2,D=v/2,I=_+1,U=w+1;let F=0,W=0;const G=new H;for(let Y=0;Y<U;Y++){const se=Y*L-P;for(let ne=0;ne<I;ne++){const Pe=ne*C-O;G[x]=Pe*y,G[m]=se*S,G[g]=D,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=v>0?1:-1,u.push(G.x,G.y,G.z),d.push(ne/_),d.push(1-Y/w),F+=1}}for(let Y=0;Y<w;Y++)for(let se=0;se<_;se++){const ne=h+se+I*Y,Pe=h+se+I*(Y+1),q=h+(se+1)+I*(Y+1),ue=h+(se+1)+I*Y;l.push(ne,Pe,ue),l.push(Pe,q,ue),W+=6}a.addGroup(f,W,A),f+=W,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],h=i[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new Oe:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new H,r=[],s=[],o=[],a=new H,l=new It;for(let f=0;f<=e;f++){const p=f/e;r[f]=this.getTangentAt(p,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(lt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(lt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Du extends Gn{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new Oe){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class dS extends Du{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Nu(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const _d=new H,xd=new H,Nl=new Nu,Ol=new Nu,Fl=new Nu;class fS extends Gn{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new H){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(xd.subVectors(r[0],r[1]).add(r[0]),c=xd);const d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(_d.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=_d),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Nl.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,x,m),Ol.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,x,m),Fl.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Nl.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Ol.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Fl.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(Nl.calc(l),Ol.calc(l),Fl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function yd(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function pS(t,e){const n=1-t;return n*n*e}function mS(t,e){return 2*(1-t)*t*e}function gS(t,e){return t*t*e}function Is(t,e,n,i){return pS(t,e)+mS(t,n)+gS(t,i)}function _S(t,e){const n=1-t;return n*n*n*e}function xS(t,e){const n=1-t;return 3*n*n*t*e}function yS(t,e){return 3*(1-t)*t*t*e}function MS(t,e){return t*t*t*e}function Ds(t,e,n,i,r){return _S(t,e)+xS(t,n)+yS(t,i)+MS(t,r)}class xm extends Gn{constructor(e=new Oe,n=new Oe,i=new Oe,r=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Oe){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ds(e,r.x,s.x,o.x,a.x),Ds(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vS extends Gn{constructor(e=new H,n=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new H){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ds(e,r.x,s.x,o.x,a.x),Ds(e,r.y,s.y,o.y,a.y),Ds(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ym extends Gn{constructor(e=new Oe,n=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Oe){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Oe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class SS extends Gn{constructor(e=new H,n=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new H){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new H){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mm extends Gn{constructor(e=new Oe,n=new Oe,i=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Oe){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Is(e,r.x,s.x,o.x),Is(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ES extends Gn{constructor(e=new H,n=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new H){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Is(e,r.x,s.x,o.x),Is(e,r.y,s.y,o.y),Is(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vm extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Oe){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(yd(a,l.x,c.x,u.x,d.x),yd(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new Oe().fromArray(r))}return this}}var Md=Object.freeze({__proto__:null,ArcCurve:dS,CatmullRomCurve3:fS,CubicBezierCurve:xm,CubicBezierCurve3:vS,EllipseCurve:Du,LineCurve:ym,LineCurve3:SS,QuadraticBezierCurve:Mm,QuadraticBezierCurve3:ES,SplineCurve:vm});class bS extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Md[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new Md[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class vd extends bS{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new ym(this.currentPoint.clone(),new Oe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new Mm(this.currentPoint.clone(),new Oe(e,n),new Oe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,o){const a=new xm(this.currentPoint.clone(),new Oe(e,n),new Oe(i,r),new Oe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new vm(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,n+l,i,r,s,o),this}absarc(e,n,i,r,s,o){return this.absellipse(e,n,i,i,r,s,o),this}ellipse(e,n,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,n+u,i,r,s,o,a,l),this}absellipse(e,n,i,r,s,o,a,l){const c=new Du(e,n,i,r,s,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Sm extends vd{constructor(e){super(e),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new vd().fromJSON(r))}return this}}function wS(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=Em(t,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=PS(t,e,s,n)),t.length>80*n){a=t[0],l=t[1];let u=a,d=l;for(let h=n;h<r;h+=n){const f=t[h],p=t[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Ws(s,o,n,a,l,c,0),o}function Em(t,e,n,i,r){let s;if(r===HS(t,e,n,i)>0)for(let o=e;o<n;o+=i)s=Sd(o/i|0,t[o],t[o+1],s);else for(let o=n-i;o>=e;o-=i)s=Sd(o/i|0,t[o],t[o+1],s);return s&&Zr(s,s.next)&&(Ys(s),s=s.next),s}function er(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Zr(n,n.next)||Lt(n.prev,n,n.next)===0)){if(Ys(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Ws(t,e,n,i,r,s,o){if(!t)return;!o&&s&&OS(t,i,r,s);let a=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(s?AS(t,i,r,s):TS(t)){e.push(l.i,t.i,c.i),Ys(t),t=c.next,a=c.next;continue}if(t=c,t===a){o?o===1?(t=RS(er(t),e),Ws(t,e,n,i,r,s,2)):o===2&&CS(t,e,n,i,r,s):Ws(er(t),e,n,i,r,s,1);break}}}function TS(t){const e=t.prev,n=t,i=t.next;if(Lt(e,n,i)>=0)return!1;const r=e.x,s=n.x,o=i.x,a=e.y,l=n.y,c=i.y,u=Math.min(r,s,o),d=Math.min(a,l,c),h=Math.max(r,s,o),f=Math.max(a,l,c);let p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&ws(r,a,s,l,o,c,p.x,p.y)&&Lt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function AS(t,e,n,i){const r=t.prev,s=t,o=t.next;if(Lt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,d=s.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),x=Math.max(a,l,c),m=Math.max(u,d,h),g=Xc(f,p,e,n,i),y=Xc(x,m,e,n,i);let S=t.prevZ,M=t.nextZ;for(;S&&S.z>=g&&M&&M.z<=y;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==r&&S!==o&&ws(a,u,l,d,c,h,S.x,S.y)&&Lt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&ws(a,u,l,d,c,h,M.x,M.y)&&Lt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==r&&S!==o&&ws(a,u,l,d,c,h,S.x,S.y)&&Lt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&ws(a,u,l,d,c,h,M.x,M.y)&&Lt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function RS(t,e){let n=t;do{const i=n.prev,r=n.next.next;!Zr(i,r)&&wm(i,n,n.next,r)&&Xs(i,r)&&Xs(r,i)&&(e.push(i.i,n.i,r.i),Ys(n),Ys(n.next),n=t=r),n=n.next}while(n!==t);return er(n)}function CS(t,e,n,i,r,s){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kS(o,a)){let l=Tm(o,a);o=er(o,o.next),l=er(l,l.next),Ws(o,e,n,i,r,s,0),Ws(l,e,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==t)}function PS(t,e,n,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:t.length,c=Em(t,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(US(c))}r.sort(LS);for(let s=0;s<r.length;s++)n=IS(r[s],n);return n}function LS(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function IS(t,e){const n=DS(t,e);if(!n)return e;const i=Tm(n,t);return er(i,i.next),er(n,n.next)}function DS(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,o;if(Zr(t,n))return n;do{if(Zr(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const d=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>s&&(s=d,o=n.x<n.next.x?n:n.next,d===i))return o}n=n.next}while(n!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&bm(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const d=Math.abs(r-n.y)/(i-n.x);Xs(n,t)&&(d<u||d===u&&(n.x>o.x||n.x===o.x&&NS(o,n)))&&(o=n,u=d)}n=n.next}while(n!==a);return o}function NS(t,e){return Lt(t.prev,t,e.prev)<0&&Lt(e.next,t,t.next)<0}function OS(t,e,n,i){let r=t;do r.z===0&&(r.z=Xc(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,FS(r)}function FS(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<n&&(a++,o=o.nextZ,!!o);c++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=o}s.nextZ=null,n*=2}while(e>1);return t}function Xc(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function US(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function bm(t,e,n,i,r,s,o,a){return(r-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function ws(t,e,n,i,r,s,o,a){return!(t===o&&e===a)&&bm(t,e,n,i,r,s,o,a)}function kS(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!BS(t,e)&&(Xs(t,e)&&Xs(e,t)&&zS(t,e)&&(Lt(t.prev,t,e.prev)||Lt(t,e.prev,e))||Zr(t,e)&&Lt(t.prev,t,t.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Zr(t,e){return t.x===e.x&&t.y===e.y}function wm(t,e,n,i){const r=Go(Lt(t,e,n)),s=Go(Lt(t,e,i)),o=Go(Lt(n,i,t)),a=Go(Lt(n,i,e));return!!(r!==s&&o!==a||r===0&&Ho(t,n,e)||s===0&&Ho(t,i,e)||o===0&&Ho(n,t,i)||a===0&&Ho(n,e,i))}function Ho(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Go(t){return t>0?1:t<0?-1:0}function BS(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&wm(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Xs(t,e){return Lt(t.prev,t,t.next)<0?Lt(t,e,t.next)>=0&&Lt(t,t.prev,e)>=0:Lt(t,e,t.prev)<0||Lt(t,t.next,e)<0}function zS(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Tm(t,e){const n=Yc(t.i,t.x,t.y),i=Yc(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Sd(t,e,n,i){const r=Yc(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ys(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Yc(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function HS(t,e,n,i){let r=0;for(let s=e,o=n-i;s<n;s+=i)r+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return r}class GS{static triangulate(e,n,i=2){return wS(e,n,i)}}class Ns{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Ns.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];Ed(e),bd(i,e);let o=e.length;n.forEach(Ed);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,bd(i,n[l]);const a=GS.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Ed(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function bd(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class ri extends hi{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,h=n/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){const y=g*h-o;for(let S=0;S<c;S++){const M=S*d-s;p.push(M,-y,0),x.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){const S=y+c*g,M=y+c*(g+1),b=y+1+c*(g+1),v=y+1+c*g;f.push(S,M,v),f.push(M,b,v)}this.setIndex(f),this.setAttribute("position",new fn(p,3)),this.setAttribute("normal",new fn(x,3)),this.setAttribute("uv",new fn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ou extends hi{constructor(e=new Sm([new Oe(0,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new fn(r,3)),this.setAttribute("normal",new fn(s,3)),this.setAttribute("uv",new fn(o,2));function c(u){const d=r.length/3,h=u.extractPoints(n);let f=h.shape;const p=h.holes;Ns.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){const y=p[m];Ns.isClockWise(y)===!0&&(p[m]=y.reverse())}const x=Ns.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){const y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){const y=f[m];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){const y=x[m],S=y[0]+d,M=y[1]+d,b=y[2]+d;i.push(S,M,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes;return VS(n,e)}static fromJSON(e,n){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=n[e.shapes[r]];i.push(o)}return new Ou(i,e.curveSegments)}}function VS(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const r=t[n];e.shapes.push(r.uuid)}else e.shapes.push(t.uuid);return e}function Kr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(wd(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(wd(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Qt(t){const e={};for(let n=0;n<t.length;n++){const i=Kr(t[n]);for(const r in i)e[r]=i[r]}return e}function wd(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function WS(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Am(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const XS={clone:Kr,merge:Qt};var YS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$S=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends ka{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=YS,this.fragmentShader=$S,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kr(e.uniforms),this.uniformsGroups=WS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new xt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new It().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class qS extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ZS extends ka{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class KS extends ka{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ul={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(Td(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!Td(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function Td(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class jS{constructor(e,n,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const JS=new jS;class Fu{constructor(e){this.manager=e!==void 0?e:JS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Fu.DEFAULT_MATERIAL_NAME="__DEFAULT";const Sr=new WeakMap;class QS extends Fu{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ul.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){n&&n(o),s.manager.itemEnd(e)},0);else{let d=Sr.get(o);d===void 0&&(d=[],Sr.set(o,d)),d.push({onLoad:n,onError:r})}return o}const a=Vs("img");function l(){u(),n&&n(this);const d=Sr.get(this)||[];for(let h=0;h<d.length;h++){const f=d[h];f.onLoad&&f.onLoad(this)}Sr.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),Ul.remove(`image:${e}`);const h=Sr.get(this)||[];for(let f=0;f<h.length;f++){const p=h[f];p.onError&&p.onError(d)}Sr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ul.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class eE extends Fu{constructor(e){super(e)}load(e,n,i,r){const s=new qt,o=new QS(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}}const Vo=new H,Wo=new ci,In=new H;class Rm extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vo,Wo,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Wo,In.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Vo,Wo,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Wo,In.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const vi=new H,Ad=new Oe,Rd=new Oe;class Tn extends Rm{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Vc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vc*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,n){return this.getViewBounds(e,Ad,Rd),n.subVectors(Rd,Ad)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(aa*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class tE extends Rm{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Er=-90,br=1;class Uu extends Hn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Tn(Er,br,e,n);r.layers=this.layers,this.add(r);const s=new Tn(Er,br,e,n);s.layers=this.layers,this.add(s);const o=new Tn(Er,br,e,n);o.layers=this.layers,this.add(o);const a=new Tn(Er,br,e,n);a.layers=this.layers,this.add(a);const l=new Tn(Er,br,e,n);l.layers=this.layers,this.add(l);const c=new Tn(Er,br,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class nE extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Cd{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(lt(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class iE extends Li{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Pd(t,e,n,i){const r=rE(i);switch(n){case nm:return t*e;case rm:return t*e/r.components*r.byteLength;case Tu:return t*e/r.components*r.byteLength;case Ji:return t*e*2/r.components*r.byteLength;case Au:return t*e*2/r.components*r.byteLength;case im:return t*e*3/r.components*r.byteLength;case Fn:return t*e*4/r.components*r.byteLength;case Ru:return t*e*4/r.components*r.byteLength;case ia:case ra:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case sa:case oa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(t,16)*Math.max(e,8)/4;case fc:case mc:return Math.max(t,8)*Math.max(e,8)/2;case _c:case xc:case Mc:case vc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case yc:case va:case Sc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case wc:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Uc:case kc:case Bc:return Math.ceil(t/4)*Math.ceil(e/4)*16;case zc:case Hc:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Sa:case Gc:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function rE(t){switch(t){case yn:case Jp:return{byteLength:1,components:1};case Gs:case Qp:case zn:return{byteLength:2,components:1};case bu:case wu:return{byteLength:2,components:4};case Bn:case Eu:case An:return{byteLength:4,components:1};case em:case tm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vu}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cm(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function sE(t){const e=new WeakMap;function n(l,c){const u=l.array,d=l.usage,h=u.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){const d=c.array,h=c.updateRanges;if(t.bindBuffer(u,l),h.length===0)t.bufferSubData(u,0,d);else{h.sort(r);let f=0;for(let p=1;p<h.length;p++){const x=h[f],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){const m=h[p];t.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var oE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aE=`#ifdef USE_ALPHAHASH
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
#endif`,lE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dE=`#ifdef USE_AOMAP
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
#endif`,fE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pE=`#ifdef USE_BATCHING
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
#endif`,mE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_E=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yE=`#ifdef USE_IRIDESCENCE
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
#endif`,ME=`#ifdef USE_BUMPMAP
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
#endif`,vE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,SE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,EE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,TE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,AE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,RE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,CE=`#define PI 3.141592653589793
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
} // validated`,PE=`vec3 transformedNormal = objectNormal;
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
#endif`,LE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,IE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,DE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OE="gl_FragColor = linearToOutputTexel( gl_FragColor );",FE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,UE=`#ifdef USE_ENVMAP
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
#endif`,kE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,BE=`#ifdef USE_ENVMAP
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
#endif`,zE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HE=`#ifdef USE_ENVMAP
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
#endif`,GE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,WE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,XE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,YE=`#ifdef USE_GRADIENTMAP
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
}`,$E=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ZE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,KE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jE=`#ifdef USE_ANISOTROPY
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
#endif`,JE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,QE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nb=`PhysicalMaterial material;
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
#endif`,ib=`uniform sampler2D dfgLUT;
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
}`,rb=`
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
#endif`,sb=`#if defined( RE_IndirectDiffuse )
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
#endif`,ob=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ab=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,db=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mb=`#if defined( USE_POINTS_UV )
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
#endif`,gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vb=`#ifdef USE_MORPHTARGETS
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
#endif`,Sb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rb=`#ifdef USE_NORMALMAP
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
#endif`,Cb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ib=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ob=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ub=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wb=`float getShadowMask() {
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
}`,Xb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yb=`#ifdef USE_SKINNING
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
#endif`,$b=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,Zb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qb=`#ifdef USE_TRANSMISSION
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
#endif`,ew=`#ifdef USE_TRANSMISSION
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
#endif`,tw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ow=`uniform sampler2D t2D;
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
}`,aw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lw=`uniform float backgroundBlurriness;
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
}`,cw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hw=`#include <common>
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
}`,dw=`#if DEPTH_PACKING == 3200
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
}`,fw=`#define DISTANCE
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
}`,pw=`#define DISTANCE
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
}`,mw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_w=`uniform float scale;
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
}`,xw=`uniform vec3 diffuse;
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
}`,yw=`#include <common>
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
}`,Mw=`uniform vec3 diffuse;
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
}`,vw=`#define LAMBERT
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
}`,Sw=`#define LAMBERT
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
}`,Ew=`#define MATCAP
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
}`,bw=`#define MATCAP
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
}`,ww=`#define NORMAL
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
}`,Tw=`#define NORMAL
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
}`,Aw=`#define PHONG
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
}`,Rw=`#define PHONG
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
}`,Cw=`#define STANDARD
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
}`,Pw=`#define STANDARD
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
}`,Lw=`#define TOON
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
}`,Iw=`#define TOON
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
}`,Dw=`uniform float size;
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
}`,Nw=`uniform vec3 diffuse;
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
}`,Ow=`#include <common>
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
}`,Fw=`uniform vec3 color;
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
}`,Uw=`uniform float rotation;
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
}`,kw=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:oE,alphahash_pars_fragment:aE,alphamap_fragment:lE,alphamap_pars_fragment:cE,alphatest_fragment:uE,alphatest_pars_fragment:hE,aomap_fragment:dE,aomap_pars_fragment:fE,batching_pars_vertex:pE,batching_vertex:mE,begin_vertex:gE,beginnormal_vertex:_E,bsdfs:xE,iridescence_fragment:yE,bumpmap_pars_fragment:ME,clipping_planes_fragment:vE,clipping_planes_pars_fragment:SE,clipping_planes_pars_vertex:EE,clipping_planes_vertex:bE,color_fragment:wE,color_pars_fragment:TE,color_pars_vertex:AE,color_vertex:RE,common:CE,defaultnormal_vertex:PE,displacementmap_pars_vertex:LE,displacementmap_vertex:IE,emissivemap_fragment:DE,emissivemap_pars_fragment:NE,colorspace_fragment:OE,colorspace_pars_fragment:FE,envmap_fragment:UE,envmap_common_pars_fragment:kE,envmap_pars_fragment:BE,envmap_pars_vertex:zE,envmap_physical_pars_fragment:jE,envmap_vertex:HE,fog_vertex:GE,fog_pars_vertex:VE,fog_fragment:WE,fog_pars_fragment:XE,gradientmap_pars_fragment:YE,lightmap_pars_fragment:$E,lights_lambert_fragment:qE,lights_lambert_pars_fragment:ZE,lights_pars_begin:KE,lights_toon_fragment:JE,lights_toon_pars_fragment:QE,lights_phong_fragment:eb,lights_phong_pars_fragment:tb,lights_physical_fragment:nb,lights_physical_pars_fragment:ib,lights_fragment_begin:rb,lights_fragment_maps:sb,lights_fragment_end:ob,lightprobes_pars_fragment:ab,logdepthbuf_fragment:lb,logdepthbuf_pars_fragment:cb,logdepthbuf_pars_vertex:ub,logdepthbuf_vertex:hb,map_fragment:db,map_pars_fragment:fb,map_particle_fragment:pb,map_particle_pars_fragment:mb,metalnessmap_fragment:gb,metalnessmap_pars_fragment:_b,morphinstance_vertex:xb,morphcolor_vertex:yb,morphnormal_vertex:Mb,morphtarget_pars_vertex:vb,morphtarget_vertex:Sb,normal_fragment_begin:Eb,normal_fragment_maps:bb,normal_pars_fragment:wb,normal_pars_vertex:Tb,normal_vertex:Ab,normalmap_pars_fragment:Rb,clearcoat_normal_fragment_begin:Cb,clearcoat_normal_fragment_maps:Pb,clearcoat_pars_fragment:Lb,iridescence_pars_fragment:Ib,opaque_fragment:Db,packing:Nb,premultiplied_alpha_fragment:Ob,project_vertex:Fb,dithering_fragment:Ub,dithering_pars_fragment:kb,roughnessmap_fragment:Bb,roughnessmap_pars_fragment:zb,shadowmap_pars_fragment:Hb,shadowmap_pars_vertex:Gb,shadowmap_vertex:Vb,shadowmask_pars_fragment:Wb,skinbase_vertex:Xb,skinning_pars_vertex:Yb,skinning_vertex:$b,skinnormal_vertex:qb,specularmap_fragment:Zb,specularmap_pars_fragment:Kb,tonemapping_fragment:jb,tonemapping_pars_fragment:Jb,transmission_fragment:Qb,transmission_pars_fragment:ew,uv_pars_fragment:tw,uv_pars_vertex:nw,uv_vertex:iw,worldpos_vertex:rw,background_vert:sw,background_frag:ow,backgroundCube_vert:aw,backgroundCube_frag:lw,cube_vert:cw,cube_frag:uw,depth_vert:hw,depth_frag:dw,distance_vert:fw,distance_frag:pw,equirect_vert:mw,equirect_frag:gw,linedashed_vert:_w,linedashed_frag:xw,meshbasic_vert:yw,meshbasic_frag:Mw,meshlambert_vert:vw,meshlambert_frag:Sw,meshmatcap_vert:Ew,meshmatcap_frag:bw,meshnormal_vert:ww,meshnormal_frag:Tw,meshphong_vert:Aw,meshphong_frag:Rw,meshphysical_vert:Cw,meshphysical_frag:Pw,meshtoon_vert:Lw,meshtoon_frag:Iw,points_vert:Dw,points_frag:Nw,shadow_vert:Ow,shadow_frag:Fw,sprite_vert:Uw,sprite_frag:kw};class ku extends Un{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new mm(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new eo(5,5,5),s=new ui({name:"CubemapFromEquirect",uniforms:Kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Hr});s.uniforms.tEquirect.value=n;const o=new an(r,s),a=n.minFilter;return n.minFilter===ji&&(n.minFilter=ln),new Uu(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}class Pm{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Uu(1,10,null),this._boxMesh=new an(new eo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Ci||e.mapping===Ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Aa(t,e,n){return new ku(t,{minFilter:ji,generateMipmaps:e,type:zn,colorSpace:Ea,depthBuffer:n})}function rs(t,e,n){return new ui({name:t,uniforms:e,vertexShader:at.cube_vert,fragmentShader:n,side:cn,blending:Hr,depthTest:!1,depthWrite:!1})}function Ld(t){return rs(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Id(t){return rs(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Bw=256,Dd=256,zw=512;class Hw{constructor(e){this._cubeMapGenerator=new Pm(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Wc(6/s),16),Bw),a=Math.min(2*o,Dd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Aa(o,!1,!1),i.texture.minFilter=ln);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Gw());const h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,r=e.mapping===Ci||e.mapping===Ki?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(Wc(r),Dd),zw);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Aa(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Gw(){return rs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Re={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Nn={basic:{uniforms:Qt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Qt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Qt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Qt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Qt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new xt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Qt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Qt([Re.points,Re.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Qt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Qt([Re.common,Re.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Qt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Qt([Re.sprite,Re.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Qt([Re.common,Re.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Qt([Re.lights,Re.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Nn.physical={uniforms:Qt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Xo={r:0,b:0,g:0},Vw=new It,Lm=new Je;Lm.set(-1,0,0,0,1,0,0,0,1);function Ww(t,e,n,i,r,s){const o=new xt(0);let a=r===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function x(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){const _=v.mapping;(_===Ci||_===Ki||_===ta||_===na)&&b.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(b):v=e.get(v)}return v}function m(b){const v=b.background;let _=f.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(b,_));const w=b.backgroundBlurriness;if(_.texture!==v||_.version!==v.pmremVersion||_.blurriness!==w){const A=v.image;if(!(A&&(v.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Hw(t)),_.renderTarget=p.fromTexture(v,w,_.renderTarget),_.texture!==v&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),v.addEventListener("dispose",_.onTextureDispose),_.texture=v),_.version=v.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(b){let v=!1;const _=x(b);_===null?S(o,a):_&&_.isColor&&(S(_,1),v=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(b,v){const _=x(v);_&&_.isCubeTexture?(c===void 0&&(c=new an(new eo(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Kr(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vw.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lm),c.material.toneMapped=_t.getTransfer(_.colorSpace)!==Et,(u!==_||d!==_.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=t.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new an(new ri(2,2),new ui({name:"BackgroundMaterial",uniforms:Kr(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==Et,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=t.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,v){b.getRGB(Xo,Am(t)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,v,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),a=v,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,S(o,a)},render:g,addToRenderList:y,dispose:M}}function Xw(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(L,O,P,D,I){let U=!1;const F=d(L,D,P,O);s!==F&&(s=F,c(s.object)),U=f(L,D,P,I),U&&p(L,D,P,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,M(L,O,P,D),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return t.createVertexArray()}function c(L){return t.bindVertexArray(L)}function u(L){return t.deleteVertexArray(L)}function d(L,O,P,D){const I=D.wireframe===!0;let U=i[O.id];U===void 0&&(U={},i[O.id]=U);const F=L.isInstancedMesh===!0?L.id:0;let W=U[F];W===void 0&&(W={},U[F]=W);let G=W[P.id];G===void 0&&(G={},W[P.id]=G);let Y=G[I];return Y===void 0&&(Y=h(l()),G[I]=Y),Y}function h(L){const O=[],P=[],D=[];for(let I=0;I<n;I++)O[I]=0,P[I]=0,D[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:D,object:L,attributes:{},index:null}}function f(L,O,P,D){const I=s.attributes,U=O.attributes;let F=0;const W=P.getAttributes();for(const G in W)if(W[G].location>=0){const se=I[G];let ne=U[G];if(ne===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),se===void 0||se.attribute!==ne||ne&&se.data!==ne.data)return!0;F++}return s.attributesNum!==F||s.index!==D}function p(L,O,P,D){const I={},U=O.attributes;let F=0;const W=P.getAttributes();for(const G in W)if(W[G].location>=0){let se=U[G];se===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(se=L.instanceColor));const ne={};ne.attribute=se,se&&se.data&&(ne.data=se.data),I[G]=ne,F++}s.attributes=I,s.attributesNum=F,s.index=D}function x(){const L=s.newAttributes;for(let O=0,P=L.length;O<P;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){const P=s.newAttributes,D=s.enabledAttributes,I=s.attributeDivisors;P[L]=1,D[L]===0&&(t.enableVertexAttribArray(L),D[L]=1),I[L]!==O&&(t.vertexAttribDivisor(L,O),I[L]=O)}function y(){const L=s.newAttributes,O=s.enabledAttributes;for(let P=0,D=O.length;P<D;P++)O[P]!==L[P]&&(t.disableVertexAttribArray(P),O[P]=0)}function S(L,O,P,D,I,U,F){F===!0?t.vertexAttribIPointer(L,O,P,I,U):t.vertexAttribPointer(L,O,P,D,I,U)}function M(L,O,P,D){x();const I=D.attributes,U=P.getAttributes(),F=O.defaultAttributeValues;for(const W in U){const G=U[W];if(G.location>=0){let Y=I[W];if(Y===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){const se=Y.normalized,ne=Y.itemSize,Pe=e.get(Y);if(Pe===void 0)continue;const q=Pe.buffer,ue=Pe.type,de=Pe.bytesPerElement,xe=ue===t.INT||ue===t.UNSIGNED_INT||Y.gpuType===Eu;if(Y.isInterleavedBufferAttribute){const ce=Y.data,ge=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Se=Y.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Be=0;Be<G.locationSize;Be++)g(G.location+Be,ce.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Be=0;Be<G.locationSize;Be++)m(G.location+Be);t.bindBuffer(t.ARRAY_BUFFER,q);for(let Be=0;Be<G.locationSize;Be++)S(G.location+Be,ne/G.locationSize,ue,se,ge*de,(Se+ne/G.locationSize*Be)*de,xe)}else{if(Y.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)g(G.location+ce,Y.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ce=0;ce<G.locationSize;ce++)m(G.location+ce);t.bindBuffer(t.ARRAY_BUFFER,q);for(let ce=0;ce<G.locationSize;ce++)S(G.location+ce,ne/G.locationSize,ue,se,ne*de,ne/G.locationSize*ce*de,xe)}}else if(F!==void 0){const se=F[W];if(se!==void 0)switch(se.length){case 2:t.vertexAttrib2fv(G.location,se);break;case 3:t.vertexAttrib3fv(G.location,se);break;case 4:t.vertexAttrib4fv(G.location,se);break;default:t.vertexAttrib1fv(G.location,se)}}}}y()}function b(){A();for(const L in i){const O=i[L];for(const P in O){const D=O[P];for(const I in D){const U=D[I];for(const F in U)u(U[F].object),delete U[F];delete D[I]}}delete i[L]}}function v(L){if(i[L.id]===void 0)return;const O=i[L.id];for(const P in O){const D=O[P];for(const I in D){const U=D[I];for(const F in U)u(U[F].object),delete U[F];delete D[I]}}delete i[L.id]}function _(L){for(const O in i){const P=i[O];for(const D in P){const I=P[D];if(I[L.id]===void 0)continue;const U=I[L.id];for(const F in U)u(U[F].object),delete U[F];delete I[L.id]}}}function w(L){for(const O in i){const P=i[O],D=L.isInstancedMesh===!0?L.id:0,I=P[D];if(I!==void 0){for(const U in I){const F=I[U];for(const W in F)u(F[W].object),delete F[W];delete I[U]}delete P[D],Object.keys(P).length===0&&delete i[O]}}}function A(){C(),o=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Yw(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function $w(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Fn&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==yn&&_!==An&&!w&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),v=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:v}}function qw(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Qn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,f){const p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=t.get(d);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{const y=s?0:i,S=y*4;let M=g.clippingState||null;l.value=M,M=u(p,h,S,f);for(let b=0;b!==S;++b)M[b]=n[b];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,p){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=f+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=f;S!==x;++S,M+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const Nd=256,Zw=3,Kw=20,Im=256,Dm=16,jw=3,Jw=new H,Qw=new xt;class Ra{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pm(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=Jw}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Qw));const m=new Uu(i,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Nd,Wc(e))}_fromTexture(e,n){e.mapping===Ci||e.mapping===Ki?this._setSize(e.image.length===0?Nd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Aa(e,!1,!1),i=Math.log2(e)-Zw;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Aa(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e2(),this._integrationMaterial=t2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Dm);for(let o=0;o<=i;o++){const a=Ra.lodToRoughness(o,i);if(o>i-jw)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(Im*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=n2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function e2(){return rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Im}u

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
	`)}function t2(){return rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dm}},`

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
	`)}function n2(){return rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kw}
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
	`)}function i2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){const f=h.mapping;if(f===ta||f===na)if(e.has(h)){const p=e.get(h).texture;return a(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const x=new ku(p.height);return x.fromEquirectangularTexture(t,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,p=f===ta||f===na,x=f===Ci||f===Ki;if(p||x){let m=n.get(h);const g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Ra(t)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture;if(m!==void 0)return m.texture;{const y=h.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Ra(t)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===ta?h.mapping=Ci:f===na&&(h.mapping=Ki),h}function l(h){let f=0;const p=6;for(let x=0;x<p;x++)h[x]!==void 0&&f++;return f===p}function c(h){const f=h.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const p=n.get(f);p!==void 0&&(n.delete(f),p.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function r2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&ii("WebGLRenderer: "+i+" extension not supported."),r}}}function s2(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);const x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),n.memory.geometries++),x}function u(p){const x=p.attributes;for(const m in x)e.update(x[m],t.ARRAY_BUFFER)}function d(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=x!==null?x.count:m.count-1,S=m.count>=65535?fm:dm,M=new S(Math.ceil(y/3)*6,1),b=M.array;if(x!==null){const _=x.array;g=x.version;for(let w=0,A=0;w<y;w+=3){const C=_[w+0],L=_[w+1],O=_[w+2];b[A++]=C,b[A++]=L,b[A++]=L,b[A++]=O,b[A++]=O,b[A++]=C}}else{g=m.version;for(let _=0,w=0;_<y;_+=3){const A=_+0,C=_+1,L=_+2;b[w++]=A,b[w++]=C,b[w++]=C,b[w++]=L,b[w++]=L,b[w++]=A}}M.version=g;const v=s.get(p);v&&e.remove(v),s.set(p,M)}function h(p){const x=s.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(const p in r){const x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function o2(t,e,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){t.drawElements(i,h,s,d*o),n.update(h,i,1)}function c(d,h,f){f!==0&&(t.drawElementsInstanced(i,h,s,d*o,f),n.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];n.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function a2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:Mt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function l2(t,e,n){const i=new WeakMap,r=new Ot;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let A=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const v=new Float32Array(M*b*4*d),_=new cm(v,M,b,d);_.type=An,_.needsUpdate=!0;const w=S*4;for(let C=0;C<d;C++){const L=m[C],O=g[C],P=y[C],D=M*b*4*C;for(let I=0;I<L.count;I++){const U=I*w;f===!0&&(r.fromBufferAttribute(L,I),v[D+U+0]=r.x,v[D+U+1]=r.y,v[D+U+2]=r.z,v[D+U+3]=0),p===!0&&(r.fromBufferAttribute(O,I),v[D+U+4]=r.x,v[D+U+5]=r.y,v[D+U+6]=r.z,v[D+U+7]=0),x===!0&&(r.fromBufferAttribute(P,I),v[D+U+8]=r.x,v[D+U+9]=r.y,v[D+U+10]=r.z,v[D+U+11]=P.itemSize===4?r.w:1)}}h={count:d,texture:_,size:new Oe(M,b)},i.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function c2(t,e,n,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:o,dispose:a}}const u2={[Wp]:"LINEAR_TONE_MAPPING",[Xp]:"REINHARD_TONE_MAPPING",[Yp]:"CINEON_TONE_MAPPING",[$p]:"ACES_FILMIC_TONE_MAPPING",[Zp]:"AGX_TONE_MAPPING",[Kp]:"NEUTRAL_TONE_MAPPING",[qp]:"CUSTOM_TONE_MAPPING"};function h2(t,e,n,i,r,s){const o=new Un(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new hi;u.setAttribute("position",new fn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new fn([0,2,0,0,2,0],2));const d=new qS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new an(u,d),f=new tE(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,y=null,S=[],M=!1,b=performance.now();this.setSize=function(v,_){o.setSize(v,_),a!==null&&a.setSize(v,_),l!==null&&l.setSize(v,_);for(let w=0;w<S.length;w++){const A=S[w];A.setSize&&A.setSize(v,_)}},this.setEffects=function(v){S=v,M=S.length>0&&S[0].isRenderPass===!0;const _=o.width,w=o.height;S.length>0&&a===null&&(a=new Un(_,w,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new Un(_,w,{type:zn,depthBuffer:!1,stencilBuffer:!1}));const A=r===!0&&S.some(C=>C.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new qr(_,w),s===!0&&(c.format=ti,c.type=$r)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let C=0;C<S.length;C++){const L=S[C];L.setSize&&L.setSize(_,w),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(v,_){if(m||v.toneMapping===oi&&S.length===0)return!1;if(y=_,_!==null){const w=_.width,A=_.height;(o.width!==w||o.height!==A)&&this.setSize(w,A)}return M===!1&&v.setRenderTarget(o),g=v.toneMapping,v.toneMapping=oi,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=g,m=!0;const _=performance.now(),w=(_-b)/1e3;b=_;let A=o,C=a;for(let L=0;L<S.length;L++){const O=S[L];O.enabled!==!1&&(O.render(v,C,A,w),O.needsSwap!==!1&&(A=C,C=C===a?l:a))}if(p!==v.outputColorSpace||x!==v.toneMapping){p=v.outputColorSpace,x=v.toneMapping,d.defines={},_t.getTransfer(p)===Et&&(d.defines.SRGB_TRANSFER="");const L=u2[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,v.setRenderTarget(y),v.render(h,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const Nm=new qt,Om=new qr(1,1),Fm=new gm(1),Um=new cm,km=new $v,Bm=new mm,Od=[],Fd=[],Ud=new Float32Array(16),kd=new Float32Array(9),Bd=new Float32Array(4);function ss(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Od[r];if(s===void 0&&(s=new Float32Array(r),Od[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Ht(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Gt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ba(t,e){let n=Fd[e];n===void 0&&(n=new Int32Array(e),Fd[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function d2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function f2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2fv(this.addr,e),Gt(n,e)}}function p2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ht(n,e))return;t.uniform3fv(this.addr,e),Gt(n,e)}}function m2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4fv(this.addr,e),Gt(n,e)}}function g2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Gt(n,e)}else{if(Ht(n,i))return;Bd.set(i),t.uniformMatrix2fv(this.addr,!1,Bd),Gt(n,i)}}function _2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Gt(n,e)}else{if(Ht(n,i))return;kd.set(i),t.uniformMatrix3fv(this.addr,!1,kd),Gt(n,i)}}function x2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Gt(n,e)}else{if(Ht(n,i))return;Ud.set(i),t.uniformMatrix4fv(this.addr,!1,Ud),Gt(n,i)}}function y2(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function M2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2iv(this.addr,e),Gt(n,e)}}function v2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ht(n,e))return;t.uniform3iv(this.addr,e),Gt(n,e)}}function S2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4iv(this.addr,e),Gt(n,e)}}function E2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function b2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2uiv(this.addr,e),Gt(n,e)}}function w2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ht(n,e))return;t.uniform3uiv(this.addr,e),Gt(n,e)}}function T2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4uiv(this.addr,e),Gt(n,e)}}function za(t){return t.version===0&&(t.compareFunction=am,t.needsUpdate=!0),t}function A2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=za(Om):s=Nm,n.setTexture2D(e||s,r)}function R2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||km,r)}function C2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=za(Fm):s=Bm,n.setTextureCube(e||s,r)}function P2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Um,r)}function L2(t){switch(t){case 5126:return d2;case 35664:return f2;case 35665:return p2;case 35666:return m2;case 35674:return g2;case 35675:return _2;case 35676:return x2;case 5124:case 35670:return y2;case 35667:case 35671:return M2;case 35668:case 35672:return v2;case 35669:case 35673:return S2;case 5125:return E2;case 36294:return b2;case 36295:return w2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return R2;case 35680:case 36300:case 36308:case 36293:return C2;case 36289:case 36303:case 36311:case 36292:return P2}}function I2(t,e){t.uniform1fv(this.addr,e)}function D2(t,e){const n=ss(e,this.size,2);t.uniform2fv(this.addr,n)}function N2(t,e){const n=ss(e,this.size,3);t.uniform3fv(this.addr,n)}function O2(t,e){const n=ss(e,this.size,4);t.uniform4fv(this.addr,n)}function F2(t,e){const n=ss(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function U2(t,e){const n=ss(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function k2(t,e){const n=ss(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function B2(t,e){t.uniform1iv(this.addr,e)}function z2(t,e){t.uniform2iv(this.addr,e)}function H2(t,e){t.uniform3iv(this.addr,e)}function G2(t,e){t.uniform4iv(this.addr,e)}function V2(t,e){t.uniform1uiv(this.addr,e)}function W2(t,e){t.uniform2uiv(this.addr,e)}function X2(t,e){t.uniform3uiv(this.addr,e)}function Y2(t,e){t.uniform4uiv(this.addr,e)}function $2(t,e,n){const i=this.cache,r=e.length,s=Ba(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Gt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=za(Om):o=Nm;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function q2(t,e,n){const i=this.cache,r=e.length,s=Ba(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||km,s[o])}function Z2(t,e,n){const i=this.cache,r=e.length,s=Ba(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Gt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=za(Fm):o=Bm;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function K2(t,e,n){const i=this.cache,r=e.length,s=Ba(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Um,s[o])}function j2(t){switch(t){case 5126:return I2;case 35664:return D2;case 35665:return N2;case 35666:return O2;case 35674:return F2;case 35675:return U2;case 35676:return k2;case 5124:case 35670:return B2;case 35667:case 35671:return z2;case 35668:case 35672:return H2;case 35669:case 35673:return G2;case 5125:return V2;case 36294:return W2;case 36295:return X2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return $2;case 35679:case 36299:case 36307:return q2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return K2}}class J2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=L2(n.type)}}class Q2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=j2(n.type)}}class eT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const kl=/(\w+)(\])?(\[|\.)?/g;function zd(t,e){t.seq.push(e),t.map[e.id]=e}function tT(t,e,n){const i=t.name,r=i.length;for(kl.lastIndex=0;;){const s=kl.exec(i),o=kl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){zd(n,c===void 0?new J2(a,t,e):new Q2(a,t,e));break}else{let d=n.map[a];d===void 0&&(d=new eT(a),zd(n,d)),n=d}}}class ca{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);tT(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Hd(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const nT=37297;let iT=0;function rT(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Gd=new Je;function sT(t){_t._getMatrix(Gd,_t.workingColorSpace,t);const e=`mat3( ${Gd.elements.map(n=>n.toFixed(4))} )`;switch(_t.getTransfer(t)){case ba:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Vd(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+rT(t.getShaderSource(e),a)}else return s}function oT(t,e){const n=sT(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const aT={[Wp]:"Linear",[Xp]:"Reinhard",[Yp]:"Cineon",[$p]:"ACESFilmic",[Zp]:"AgX",[Kp]:"Neutral",[qp]:"Custom"};function lT(t,e){const n=aT[e];return n===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Yo=new H;function cT(){_t.getLuminanceCoefficients(Yo);const t=Yo.x.toFixed(4),e=Yo.y.toFixed(4),n=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function hT(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function dT(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Ts(t){return t!==""}function Wd(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fT=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(t){return t.replace(fT,pT)}function pT(t,e){const n=at[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $c(n)}const mT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(t){return t.replace(mT,gT)}function gT(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function $d(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const _T={[ea]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function xT(t){return _T[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yT={[Ki]:"ENVMAP_MODE_REFRACTION"};function MT(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":yT[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vT={[Vp]:"ENVMAP_BLENDING_MULTIPLY",[Sv]:"ENVMAP_BLENDING_MIX",[Ev]:"ENVMAP_BLENDING_ADD"};function ST(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":vT[t.combine]||"ENVMAP_BLENDING_NONE"}function ET(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=xT(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=MT(n),d=ST(n),h=uT(n),f=hT(s),p=r.createProgram();let x,m,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Ts).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Ts).join(`
`),m.length>0&&(m+=`
`)):(x=[$d(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),m=[$d(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==oi?"#define TONE_MAPPING":"",n.toneMapping!==oi?at.tonemapping_pars_fragment:"",n.toneMapping!==oi?lT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,oT("linearToOutputTexel",n.outputColorSpace),cT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ts).join(`
`)),o=$c(o),o=Wd(o,n),o=Xd(o,n),a=$c(a),a=Wd(a,n),a=Xd(a,n),o=Yd(o),a=Yd(a),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+x+o,S=g+m+a,M=Hd(r,r.VERTEX_SHADER,y),b=Hd(r,r.FRAGMENT_SHADER,S);r.attachShader(p,M),r.attachShader(p,b),n.index0AttributeName!==void 0?r.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function v(C){if(t.debug.checkShaderErrors){const L=r.getProgramInfoLog(p)||"",O=r.getShaderInfoLog(M)||"",P=r.getShaderInfoLog(b)||"",D=L.trim(),I=O.trim(),U=P.trim();let F=!0,W=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,p,M,b);else{const G=Vd(r,M,"vertex"),Y=Vd(r,b,"fragment");Mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+G+`
`+Y)}else D!==""?et("WebGLProgram: Program Info Log:",D):(I===""||U==="")&&(W=!1);W&&(C.diagnostics={runnable:F,programLog:D,vertexShader:{log:I,prefix:x},fragmentShader:{log:U,prefix:m}})}r.deleteShader(M),r.deleteShader(b),_=new ca(r,p),w=dT(r,p)}let _;this.getUniforms=function(){return _===void 0&&v(this),_};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(p,nT)),A},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iT++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}let bT=0;class wT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new TT(e),n.set(e,i)),i}}class TT{constructor(e){this.id=bT++,this.code=e,this.usedTimes=0}}function AT(t){return t===Ji||t===va||t===Sa}function RT(t,e,n,i,r,s){const o=new um,a=new wT,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,A,C,L,O){const P=C.fog,D=L.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||I,U),W=h[_.type];let G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));const Y=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,se=Y!==void 0?Y.length:0;let ne=0;D.morphAttributes.position!==void 0&&(ne=1),D.morphAttributes.normal!==void 0&&(ne=2),D.morphAttributes.color!==void 0&&(ne=3);let Pe,q,ue,de;if(W){const Te=Nn[W];Pe=Te.vertexShader,q=Te.fragmentShader}else{Pe=_.vertexShader,q=_.fragmentShader;const Te=a.getVertexShaderStage(_),nt=a.getFragmentShaderStage(_);a.update(_,Te,nt),ue=Te.id,de=nt.id}const xe=t.getRenderTarget(),ce=t.state.buffers.depth.getReversed(),ge=L.isInstancedMesh===!0,Se=L.isBatchedMesh===!0,Be=!!_.map,Ne=!!_.matcap,Le=!!F,Ce=Le&&F.isPMREMTexture===!0,qe=!!_.aoMap,tt=!!_.lightMap,ht=!!_.bumpMap&&_.wireframe===!1,ke=!!_.normalMap,ct=!!_.displacementMap,it=!!_.emissiveMap,Ye=!!_.metalnessMap,ut=!!_.roughnessMap,Ct=_.anisotropy>0,k=_.clearcoat>0,gt=_.diffuseRoughness>0,dt=_.dispersion>0,mt=_.retroreflectivity>0,re=_.iridescence>0,pe=_.sheen>0,me=_.transmission>0,ye=Ct&&!!_.anisotropyMap,R=k&&!!_.clearcoatMap,E=k&&!!_.clearcoatNormalMap,V=k&&!!_.clearcoatRoughnessMap,oe=gt&&!!_.diffuseRoughnessMap,Q=re&&!!_.iridescenceMap,_e=re&&!!_.iridescenceThicknessMap,Me=pe&&!!_.sheenColorMap,J=pe&&!!_.sheenRoughnessMap,j=!!_.specularMap,fe=!!_.specularColorMap,Ie=!!_.specularIntensityMap,N=me&&!!_.transmissionMap,K=me&&!!_.thicknessMap,ae=!!_.gradientMap,he=!!_.alphaMap,ve=_.alphaTest>0,we=!!_.alphaHash,We=!!_.extensions;let le=oi;_.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(le=t.toneMapping);const Ze=Ce?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ze={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:Pe,fragmentShader:q,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Se,batchingColor:Se&&L._colorsTexture!==null,instancing:ge,instancingColor:ge&&L.instanceColor!==null,instancingMorph:ge&&L.morphTexture!==null,outputColorSpace:xe===null?t.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Be,matcap:Ne,envMap:Le,envMapMode:Le&&F.mapping,envMapPMREM:Ce,envMapMaxLod:Ce?Ze.length-1:null,envMapSize:Ce?Ze[0].width:null,aoMap:qe,lightMap:tt,bumpMap:ht,normalMap:ke,displacementMap:ct,emissiveMap:it,normalMapObjectSpace:ke&&_.normalMapType===Tv,normalMapTangentSpace:ke&&_.normalMapType===Zh,packedNormalMap:ke&&_.normalMapType===Zh&&AT(_.normalMap.format),metalnessMap:Ye,roughnessMap:ut,anisotropy:Ct,anisotropyMap:ye,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:gt,diffuseRoughnessMap:oe,dispersion:dt,retroreflection:mt,iridescence:re,iridescenceMap:Q,iridescenceThicknessMap:_e,sheen:pe,sheenColorMap:Me,sheenRoughnessMap:J,specularMap:j,specularColorMap:fe,specularIntensityMap:Ie,transmission:me,transmissionMap:N,thicknessMap:K,gradientMap:ae,opaque:_.transparent===!1&&_.blending===Ls&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:ve,alphaHash:we,combine:_.combine,mapUv:Be&&f(_.map.channel),aoMapUv:qe&&f(_.aoMap.channel),lightMapUv:tt&&f(_.lightMap.channel),bumpMapUv:ht&&f(_.bumpMap.channel),normalMapUv:ke&&f(_.normalMap.channel),displacementMapUv:ct&&f(_.displacementMap.channel),emissiveMapUv:it&&f(_.emissiveMap.channel),metalnessMapUv:Ye&&f(_.metalnessMap.channel),roughnessMapUv:ut&&f(_.roughnessMap.channel),anisotropyMapUv:ye&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:j&&f(_.specularMap.channel),specularColorMapUv:fe&&f(_.specularColorMap.channel),specularIntensityMapUv:Ie&&f(_.specularIntensityMap.channel),transmissionMapUv:N&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:he&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ke||Ct),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Be||he),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&ke===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ne,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&A.length>0,shadowMapType:t.shadowMap.type,toneMapping:le,decodeVideoTexture:Be&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===Et,decodeVideoTextureEmissive:it&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===Et,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xn,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:We&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&_.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function x(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)w.push(A),w.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){const w=h[_.type];let A;if(w){const C=Nn[w];A=XS.clone(C.uniforms)}else A=_.uniforms;return A}function S(_,w){let A=u.get(w);return A!==void 0?++A.usedTimes:(A=new ET(t,w,_,r),c.push(A),u.set(w,A)),A}function M(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:v}}function CT(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function PT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function qd(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Zd(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,x,m,g){let y=t[e];return y===void 0?(y={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},t[e]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=p,y.materialVariant=o(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=g),e++,y}function l(h,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);const S=a(h,f,p,x,m,g);p.transmission>0?i.push(S):p.transparent===!0?r.push(S):n.push(S)}function c(h,f,p,x,m,g){const y=a(h,f,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?r.unshift(y):n.unshift(y)}function u(h,f){n.length>1&&n.sort(h||PT),i.length>1&&i.sort(f||qd),r.length>1&&r.sort(f||qd)}function d(){for(let h=e,f=t.length;h<f;h++){const p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function LT(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Zd,t.set(i,[o])):r>=s.length?(o=new Zd,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function IT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new xt};break;case"SpotLight":n={position:new H,direction:new H,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new xt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":n={color:new xt,position:new H,halfWidth:new H,halfHeight:new H};break}return t[e.id]=n,n}}}function DT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let NT=0;function OT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function FT(t){const e=new IT,n=DT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new H,s=new It,o=new It;function a(c){let u=0,d=0,h=0,f=0,p=0,x=0,m=0,g=0,y=0,S=0,M=0,b=0,v=0,_=0,w=0,A=0;c.sort(OT);for(let L=0,O=c.length;L<O;L++){const P=c[L],D=P.color,I=P.intensity,U=P.distance;let F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ji?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=D.r*I,d+=D.g*I,h+=D.b*I;else if(P.isSunLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,Y=n.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=Y,i.sunShadowMap[p]=F;const se=G.getViewportCount();for(let ne=0;ne<se;ne++)i.sunShadowMatrix[x+ne]=G.getMatrix(ne),i.sunShadowCascade[x+ne]=G._cascadeData[ne];x+=se,p++}i.sun[f]=W,f++}else if(P.isDirectionalLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,Y=n.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=P.shadow.matrix,b++}i.directional[m]=W,m++}else if(P.isSpotLight){const W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(D).multiplyScalar(I),W.distance=U,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[y]=W;const G=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,G.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[y]=G.matrix,P.castShadow){const Y=n.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[y]=Y,i.spotShadowMap[y]=F,_++}y++}else if(P.isRectAreaLight){const W=e.get(P);W.color.copy(D).multiplyScalar(I),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=W,S++}else if(P.isPointLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const G=P.shadow,Y=n.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=W,g++}else if(P.isHemisphereLight){const W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(I),W.groundColor.copy(P.groundColor).multiplyScalar(I),i.hemi[M]=W,M++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==b||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=S,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=b,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=w,i.version=NT++)}function l(c,u){let d=0,h=0,f=0,p=0,x=0,m=0;const g=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){const M=c[y];if(M.isSunLight){const b=i.sun[d];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const b=i.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),h++}else if(M.isSpotLight){const b=i.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const b=i.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const b=i.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const b=i.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Kd(t){const e=new FT(t),n=[],i=[],r=[];function s(d){u.camera=d,n.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):n.push(d)}function a(d){i.push(d)}function l(){e.setup(n),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(n,d)}const u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function UT(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Kd(t),e.set(r,[a])):s>=o.length?(a=new Kd(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const kT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BT=`uniform sampler2D shadow_pass;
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
}`,zT=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],HT=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],jd=new It,xs=new H,Bl=new H;function GT(t,e,n){let i=new Ta;const r=new Oe,s=new Oe,o=new Ot,a=new ZS,l=new KS,c={},u=n.maxTextureSize,d={[Zi]:cn,[cn]:Zi,[xn]:xn},h=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:kT,fragmentShader:BT}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const p=new hi;p.setAttribute("position",new Xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new an(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let g=this.type;this.render=function(v,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===sv&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);const A=t.getRenderTarget(),C=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),O=t.state;O.setBlending(Hr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const P=g!==this.type;P&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(I=>I.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,I=v.length;D<I;D++){const U=v[D],F=U.shadow;if(F===void 0){et("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const W=F.getFrameExtents();r.multiply(W),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/W.x),r.x=s.x*W.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/W.y),r.y=s.y*W.y,F.mapSize.y=s.y));const G=t.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===bs){if(U.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Un(r.x,r.y,{format:Ji,type:zn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new qr(r.x,r.y,An),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=li,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Nt,F.map.depthTexture.magFilter=Nt}else U.isPointLight?(F.map=new ku(r.x),F.map.depthTexture=new gm(r.x,Bn)):(F.map=new Un(r.x,r.y),F.map.depthTexture=new qr(r.x,r.y,Bn)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=li,this.type===ea?(F.map.depthTexture.compareFunction=G?om:sm,F.map.depthTexture.minFilter=ln,F.map.depthTexture.magFilter=ln):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Nt,F.map.depthTexture.magFilter=Nt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);const Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,w);const se=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let ne=0;ne<Y;ne++){const Pe=F.getCamera(ne);if(U.isPointLight){const q=F.camera,ue=F.matrix,de=U.distance||q.far;de!==q.far&&(q.far=de,q.updateProjectionMatrix()),xs.setFromMatrixPosition(U.matrixWorld),q.position.copy(xs),Bl.copy(q.position),Bl.add(zT[ne]),q.up.copy(HT[ne]),q.lookAt(Bl),q.updateMatrixWorld(),ue.makeTranslation(-xs.x,-xs.y,-xs.z),jd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(jd,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)t.setRenderTarget(F.map,ne),t.clear();else{ne===0&&(t.setRenderTarget(F.map),t.clear());const q=F.getViewport(ne);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),O.viewport(o)}i=F.getFrustum(ne),M(_,w,Pe,U,se,this.type)}F.isPointLightShadow!==!0&&this.type===bs&&y(F,w),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,t.setRenderTarget(A,C,L)};function y(v,_){const w=e.update(x);h.defines.VSM_SAMPLES!==v.blurSamples&&(h.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Un(r.x,r.y,{format:Ji,type:zn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),h.uniforms.shadow_pass.value=v.map.depthTexture,h.uniforms.resolution.value.set(v.map.width,v.map.height),h.uniforms.radius.value=v.radius,t.setRenderTarget(v.mapPass),t.clear(),t.renderBufferDirect(_,null,w,h,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,t.setRenderTarget(v.map),t.clear(),t.renderBufferDirect(_,null,w,f,x,null)}function S(v,_,w,A){let C=null;const L=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)C=L;else if(C=w.isPointLight===!0?l:a,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const O=C.uuid,P=_.uuid;let D=c[O];D===void 0&&(D={},c[O]=D);let I=D[P];I===void 0&&(I=C.clone(),D[P]=I,_.addEventListener("dispose",b)),C=I}if(C.visible=_.visible,C.wireframe=_.wireframe,A===bs?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const O=t.properties.get(C);O.light=w}return C}function M(v,_,w,A,C,L){if(v.visible===!1)return;if(v.layers.test(C)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&L===bs)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);const D=e.update(v),I=v.material;if(Array.isArray(I)){const U=D.groups;for(let F=0,W=U.length;F<W;F++){const G=U[F],Y=I[G.materialIndex];if(Y&&Y.visible){const se=S(v,Y,A,L);v.onBeforeShadow(t,v,_,w,D,se,G),t.renderBufferDirect(w,null,D,se,v,G),v.onAfterShadow(t,v,_,w,D,se,G)}}}else if(I.visible){const U=S(v,I,A,L);v.onBeforeShadow(t,v,_,w,D,U,null),t.renderBufferDirect(w,null,D,U,v,null),v.onAfterShadow(t,v,_,w,D,U,null)}}const P=v.children;for(let D=0,I=P.length;D<I;D++)M(P[D],_,w,A,C,L)}function b(v){v.target.removeEventListener("dispose",b);for(const w in c){const A=c[w],C=v.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function VT(t,e){function n(){let N=!1;const K=new Ot;let ae=null;const he=new Ot(0,0,0,0);return{setMask:function(ve){ae!==ve&&!N&&(t.colorMask(ve,ve,ve,ve),ae=ve)},setLocked:function(ve){N=ve},setClear:function(ve,we,We,le,Ze){Ze===!0&&(ve*=le,we*=le,We*=le),K.set(ve,we,We,le),he.equals(K)===!1&&(t.clearColor(ve,we,We,le),he.copy(K))},reset:function(){N=!1,ae=null,he.set(-1,0,0,0)}}}function i(){let N=!1,K=!1,ae=null,he=null,ve=null;return{setReversed:function(we){if(K!==we){const We=e.get("EXT_clip_control");we?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),K=we;const le=ve;ve=null,this.setClear(le)}},getReversed:function(){return K},setTest:function(we){we?ce(t.DEPTH_TEST):ge(t.DEPTH_TEST)},setMask:function(we){ae!==we&&!N&&(t.depthMask(we),ae=we)},setFunc:function(we){if(K&&(we=Uv[we]),he!==we){switch(we){case sc:t.depthFunc(t.NEVER);break;case oc:t.depthFunc(t.ALWAYS);break;case ac:t.depthFunc(t.LESS);break;case Hs:t.depthFunc(t.LEQUAL);break;case lc:t.depthFunc(t.EQUAL);break;case cc:t.depthFunc(t.GEQUAL);break;case uc:t.depthFunc(t.GREATER);break;case hc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=we}},setLocked:function(we){N=we},setClear:function(we){ve!==we&&(ve=we,K&&(we=1-we),t.clearDepth(we))},reset:function(){N=!1,ae=null,he=null,ve=null,K=!1}}}function r(){let N=!1,K=null,ae=null,he=null,ve=null,we=null,We=null,le=null,Ze=null;return{setTest:function(ze){N||(ze?ce(t.STENCIL_TEST):ge(t.STENCIL_TEST))},setMask:function(ze){K!==ze&&!N&&(t.stencilMask(ze),K=ze)},setFunc:function(ze,Te,nt){(ae!==ze||he!==Te||ve!==nt)&&(t.stencilFunc(ze,Te,nt),ae=ze,he=Te,ve=nt)},setOp:function(ze,Te,nt){(we!==ze||We!==Te||le!==nt)&&(t.stencilOp(ze,Te,nt),we=ze,We=Te,le=nt)},setLocked:function(ze){N=ze},setClear:function(ze){Ze!==ze&&(t.clearStencil(ze),Ze=ze)},reset:function(){N=!1,K=null,ae=null,he=null,ve=null,we=null,We=null,le=null,Ze=null}}}const s=new n,o=new i,a=new r;let l={};const c=new WeakMap;let u={},d={},h={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,S=null,M=null,b=null,v=null,_=null,w=new xt(0,0,0),A=0,C=!1,L=null,O=null,P=null,D=null,I=null;const U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,W=0;const G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=W>=2);let Y=null,se={};const ne=t.getParameter(t.SCISSOR_BOX),Pe=t.getParameter(t.VIEWPORT),q=new Ot().fromArray(ne),ue=new Ot().fromArray(Pe);function de(N,K,ae,he){const ve=new Uint8Array(4),we=t.createTexture();t.bindTexture(N,we),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let We=0;We<ae;We++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(K,0,t.RGBA,1,1,he,0,t.RGBA,t.UNSIGNED_BYTE,ve):t.texImage2D(K+We,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ve);return we}const xe={};xe[t.TEXTURE_2D]=de(t.TEXTURE_2D,t.TEXTURE_2D,1),xe[t.TEXTURE_CUBE_MAP]=de(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[t.TEXTURE_2D_ARRAY]=de(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),xe[t.TEXTURE_3D]=de(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(t.DEPTH_TEST),o.setFunc(Hs),ke(!1),ct(Wh),ce(t.CULL_FACE),tt(Hr);function ce(N){u[N]!==!0&&(t.enable(N),u[N]=!0)}function ge(N){u[N]!==!1&&(t.disable(N),u[N]=!1)}function Se(N,K){return N===t.FRAMEBUFFER?h[t.DRAW_FRAMEBUFFER]===K&&h[t.READ_FRAMEBUFFER]===K?!1:(t.bindFramebuffer(t.FRAMEBUFFER,K),h[t.DRAW_FRAMEBUFFER]=K,h[t.READ_FRAMEBUFFER]=K,!0):h[N]===K?!1:(t.bindFramebuffer(N,K),h[N]=K,!0)}function Be(N){return N===t.FRAMEBUFFER&&(N=t.DRAW_FRAMEBUFFER),h[N]||null}function Ne(N,K){let ae=p,he=!1;if(N){ae=f.get(K),ae===void 0&&(ae=[],f.set(K,ae));const ve=N.textures;if(ae.length!==ve.length||ae[0]!==t.COLOR_ATTACHMENT0){for(let we=0,We=ve.length;we<We;we++)ae[we]=t.COLOR_ATTACHMENT0+we;ae.length=ve.length,he=!0}}else ae[0]!==t.BACK&&(ae[0]=t.BACK,he=!0);he&&t.drawBuffers(ae)}function Le(N){return x!==N?(t.useProgram(N),x=N,!0):!1}const Ce={[Rr]:t.FUNC_ADD,[ov]:t.FUNC_SUBTRACT,[av]:t.FUNC_REVERSE_SUBTRACT};Ce[lv]=t.MIN,Ce[cv]=t.MAX;const qe={[uv]:t.ZERO,[Hp]:t.ONE,[hv]:t.SRC_COLOR,[Gp]:t.SRC_ALPHA,[_v]:t.SRC_ALPHA_SATURATE,[mv]:t.DST_COLOR,[fv]:t.DST_ALPHA,[dv]:t.ONE_MINUS_SRC_COLOR,[Su]:t.ONE_MINUS_SRC_ALPHA,[gv]:t.ONE_MINUS_DST_COLOR,[pv]:t.ONE_MINUS_DST_ALPHA,[xv]:t.CONSTANT_COLOR,[yv]:t.ONE_MINUS_CONSTANT_COLOR,[Mv]:t.CONSTANT_ALPHA,[vv]:t.ONE_MINUS_CONSTANT_ALPHA};function tt(N,K,ae,he,ve,we,We,le,Ze,ze){if(N===Hr){m===!0&&(ge(t.BLEND),m=!1);return}if(m===!1&&(ce(t.BLEND),m=!0),N!==zp){if(N!==g||ze!==C){if((y!==Rr||b!==Rr)&&(t.blendEquation(t.FUNC_ADD),y=Rr,b=Rr),ze)switch(N){case Ls:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Xh:t.blendFunc(t.ONE,t.ONE);break;case Yh:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case $h:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Mt("WebGLState: Invalid blending: ",N);break}else switch(N){case Ls:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Xh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Yh:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $h:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",N);break}S=null,M=null,v=null,_=null,w.set(0,0,0),A=0,g=N,C=ze}return}ve=ve||K,we=we||ae,We=We||he,(K!==y||ve!==b)&&(t.blendEquationSeparate(Ce[K],Ce[ve]),y=K,b=ve),(ae!==S||he!==M||we!==v||We!==_)&&(t.blendFuncSeparate(qe[ae],qe[he],qe[we],qe[We]),S=ae,M=he,v=we,_=We),(le.equals(w)===!1||Ze!==A)&&(t.blendColor(le.r,le.g,le.b,Ze),w.copy(le),A=Ze),g=N,C=!1}function ht(N,K){N.side===xn?ge(t.CULL_FACE):ce(t.CULL_FACE);let ae=N.side===cn;K&&(ae=!ae),ke(ae),N.blending===Ls&&N.transparent===!1?tt(Hr):tt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const he=N.stencilWrite;a.setTest(he),he&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ye(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ce(t.SAMPLE_ALPHA_TO_COVERAGE):ge(t.SAMPLE_ALPHA_TO_COVERAGE)}function ke(N){L!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),L=N)}function ct(N){N!==iv?(ce(t.CULL_FACE),N!==O&&(N===Wh?t.cullFace(t.BACK):N===rv?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ge(t.CULL_FACE),O=N}function it(N){N!==P&&(F&&t.lineWidth(N),P=N)}function Ye(N,K,ae){N?(ce(t.POLYGON_OFFSET_FILL),(D!==K||I!==ae)&&(D=K,I=ae,o.getReversed()&&(K=-K,ae=-ae),t.polygonOffset(K,ae))):ge(t.POLYGON_OFFSET_FILL)}function ut(N){N?ce(t.SCISSOR_TEST):ge(t.SCISSOR_TEST)}function Ct(N){N===void 0&&(N=t.TEXTURE0+U-1),Y!==N&&(t.activeTexture(N),Y=N)}function k(N,K,ae){ae===void 0&&(Y===null?ae=t.TEXTURE0+U-1:ae=Y);let he=se[ae];he===void 0&&(he={type:void 0,texture:void 0},se[ae]=he),(he.type!==N||he.texture!==K)&&(Y!==ae&&(t.activeTexture(ae),Y=ae),t.bindTexture(N,K||xe[N]),he.type=N,he.texture=K)}function gt(){const N=se[Y];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function dt(){try{t.compressedTexImage2D(...arguments)}catch(N){Mt("WebGLState:",N)}}function mt(){try{t.compressedTexImage3D(...arguments)}catch(N){Mt("WebGLState:",N)}}function re(){try{t.texSubImage2D(...arguments)}catch(N){Mt("WebGLState:",N)}}function pe(){try{t.texSubImage3D(...arguments)}catch(N){Mt("WebGLState:",N)}}function me(){try{t.compressedTexSubImage2D(...arguments)}catch(N){Mt("WebGLState:",N)}}function ye(){try{t.compressedTexSubImage3D(...arguments)}catch(N){Mt("WebGLState:",N)}}function R(){try{t.texStorage2D(...arguments)}catch(N){Mt("WebGLState:",N)}}function E(){try{t.texStorage3D(...arguments)}catch(N){Mt("WebGLState:",N)}}function V(){try{t.texImage2D(...arguments)}catch(N){Mt("WebGLState:",N)}}function oe(){try{t.texImage3D(...arguments)}catch(N){Mt("WebGLState:",N)}}function Q(N){return d[N]!==void 0?d[N]:t.getParameter(N)}function _e(N,K){d[N]!==K&&(t.pixelStorei(N,K),d[N]=K)}function Me(N){q.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function J(N){ue.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),ue.copy(N))}function j(N,K){let ae=c.get(K);ae===void 0&&(ae=new WeakMap,c.set(K,ae));let he=ae.get(N);he===void 0&&(he=t.getUniformBlockIndex(K,N.name),t.uniformBlockBinding(K,he,he),ae.set(N,he))}function fe(N,K,ae){const ve=c.get(K).get(N);l[ve]!==ae&&(t.bindBufferBase(t.UNIFORM_BUFFER,ve,ae),l[ve]=ae)}function Ie(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},d={},Y=null,se={},h={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,S=null,M=null,b=null,v=null,_=null,w=new xt(0,0,0),A=0,C=!1,L=null,O=null,P=null,D=null,I=null,q.set(0,0,t.canvas.width,t.canvas.height),ue.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:ge,bindFramebuffer:Se,getBoundFramebuffer:Be,drawBuffers:Ne,useProgram:Le,setBlending:tt,setMaterial:ht,setFlipSided:ke,setCullFace:ct,setLineWidth:it,setPolygonOffset:Ye,setScissorTest:ut,activeTexture:Ct,bindTexture:k,unbindTexture:gt,compressedTexImage2D:dt,compressedTexImage3D:mt,texImage2D:V,texImage3D:oe,pixelStorei:_e,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:fe,texStorage2D:R,texStorage3D:E,texSubImage2D:re,texSubImage3D:pe,compressedTexSubImage2D:me,compressedTexSubImage3D:ye,scissor:Me,viewport:J,reset:Ie}}function WT(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,u=new WeakMap,d=new Set;let h;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):Vs("canvas")}function y(R,E,V){let oe=1;const Q=ye(R);if((Q.width>V||Q.height>V)&&(oe=V/Math.max(Q.width,Q.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const _e=Math.floor(oe*Q.width),Me=Math.floor(oe*Q.height);h===void 0&&(h=g(_e,Me));const J=E?g(_e,Me):h;return J.width=_e,J.height=Me,J.getContext("2d").drawImage(R,0,0,_e,Me),et("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+_e+"x"+Me+")."),J}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function S(R){return R.type===An&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){t.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function v(R,E,V,oe,Q,_e=!1){if(R!==null){if(t[R]!==void 0)return t[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Me;oe&&(Me=e.get("EXT_texture_norm16"),Me||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===t.RED&&(V===t.FLOAT&&(J=t.R32F),V===t.HALF_FLOAT&&(J=t.R16F),V===t.UNSIGNED_BYTE&&(J=t.R8),V===t.UNSIGNED_SHORT&&Me&&(J=Me.R16_EXT),V===t.SHORT&&Me&&(J=Me.R16_SNORM_EXT)),E===t.RED_INTEGER&&(V===t.UNSIGNED_BYTE&&(J=t.R8UI),V===t.UNSIGNED_SHORT&&(J=t.R16UI),V===t.UNSIGNED_INT&&(J=t.R32UI),V===t.BYTE&&(J=t.R8I),V===t.SHORT&&(J=t.R16I),V===t.INT&&(J=t.R32I)),E===t.RG&&(V===t.FLOAT&&(J=t.RG32F),V===t.HALF_FLOAT&&(J=t.RG16F),V===t.UNSIGNED_BYTE&&(J=t.RG8),V===t.UNSIGNED_SHORT&&Me&&(J=Me.RG16_EXT),V===t.SHORT&&Me&&(J=Me.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(V===t.UNSIGNED_BYTE&&(J=t.RG8UI),V===t.UNSIGNED_SHORT&&(J=t.RG16UI),V===t.UNSIGNED_INT&&(J=t.RG32UI),V===t.BYTE&&(J=t.RG8I),V===t.SHORT&&(J=t.RG16I),V===t.INT&&(J=t.RG32I)),E===t.RGB_INTEGER&&(V===t.UNSIGNED_BYTE&&(J=t.RGB8UI),V===t.UNSIGNED_SHORT&&(J=t.RGB16UI),V===t.UNSIGNED_INT&&(J=t.RGB32UI),V===t.BYTE&&(J=t.RGB8I),V===t.SHORT&&(J=t.RGB16I),V===t.INT&&(J=t.RGB32I)),E===t.RGBA_INTEGER&&(V===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),V===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),V===t.UNSIGNED_INT&&(J=t.RGBA32UI),V===t.BYTE&&(J=t.RGBA8I),V===t.SHORT&&(J=t.RGBA16I),V===t.INT&&(J=t.RGBA32I)),E===t.RGB&&(V===t.UNSIGNED_SHORT&&Me&&(J=Me.RGB16_EXT),V===t.SHORT&&Me&&(J=Me.RGB16_SNORM_EXT),V===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),V===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),E===t.RGBA){const j=_e?ba:_t.getTransfer(Q);V===t.FLOAT&&(J=t.RGBA32F),V===t.HALF_FLOAT&&(J=t.RGBA16F),V===t.UNSIGNED_BYTE&&(J=j===Et?t.SRGB8_ALPHA8:t.RGBA8),V===t.UNSIGNED_SHORT&&Me&&(J=Me.RGBA16_EXT),V===t.SHORT&&Me&&(J=Me.RGBA16_SNORM_EXT),V===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),V===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(R,E){let V;return R?E===null||E===Bn||E===$r?V=t.DEPTH24_STENCIL8:E===An?V=t.DEPTH32F_STENCIL8:E===Gs&&(V=t.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Bn||E===$r?V=t.DEPTH_COMPONENT24:E===An?V=t.DEPTH_COMPONENT32F:E===Gs&&(V=t.DEPTH_COMPONENT16),V}function w(R,E){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Nt&&R.minFilter!==ln?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function A(R){const E=new WeakRef(R);i.get(R).__ref=E,p.add(E),x.register(R,E,E)}function C(R){const E=i.get(R).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function L(R){P(R.target)}function O(R){D(R.target)}function P(R){R.removeEventListener("dispose",L),C(R),U(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",O),C(R),W(R)}function I(){for(const R of p){const E=R.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):P(E))}p.clear(),d.clear()}function U(R){const E=i.get(R);if(E.__webglInit===void 0)return;const V=R.source,oe=f.get(V);if(oe){const Q=oe[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&F(R),Object.keys(oe).length===0&&f.delete(V)}i.remove(R)}function F(R){const E=i.get(R);t.deleteTexture(E.__webglTexture);const V=R.source,oe=f.get(V);delete oe[E.__cacheKey],o.memory.textures--}function W(R){const E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();const V=R.depthTexture;if(V&&V.renderTarget===R&&P(V),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let _e=0;_e<E.__webglFramebuffer[Q].length;_e++)t.deleteFramebuffer(E.__webglFramebuffer[Q][_e]);else t.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)t.deleteFramebuffer(E.__webglFramebuffer[Q]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const oe=R.textures;for(let Q=0,_e=oe.length;Q<_e;Q++){const Me=i.get(oe[Q]);Me.__webglTexture&&(t.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(oe[Q])}i.remove(R)}let G=0;function Y(){G=0}function se(){return G}function ne(R){G=R}function Pe(){const R=G;return R>=r.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,R}function q(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function ue(R,E){const V=i.get(R);if(R.isVideoTexture&&pe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const oe=R.image;if(oe===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(V,R,E);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+E)}function de(R,E){const V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){tt(V,R,E);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+E)}function xe(R,E){const V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){tt(V,R,E);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+E)}function ce(R,E){const V=i.get(R);if(R.version>0&&V.__version!==R.version){ht(V,R,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+E)}const ge={[dc]:t.REPEAT,[ni]:t.CLAMP_TO_EDGE,[Ma]:t.MIRRORED_REPEAT},Se={[Nt]:t.NEAREST,[cl]:t.NEAREST_MIPMAP_NEAREST,[qh]:t.NEAREST_MIPMAP_LINEAR,[ln]:t.LINEAR,[bv]:t.LINEAR_MIPMAP_NEAREST,[ji]:t.LINEAR_MIPMAP_LINEAR},Be={[Rv]:t.NEVER,[am]:t.ALWAYS,[Cv]:t.LESS,[sm]:t.LEQUAL,[Pv]:t.EQUAL,[om]:t.GEQUAL,[Lv]:t.GREATER,[Iv]:t.NOTEQUAL};function Ne(R,E){let V=E.magFilter,oe=E.minFilter;if(E.type===An&&E.format!==li&&E.format!==ti&&e.has("OES_texture_float_linear")===!1&&((V!==Nt||oe!==Nt&&oe!==cl)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Nt,oe=oe!==Nt&&oe!==ln&&E.mipmaps.length>0?cl:Nt),t.texParameteri(R,t.TEXTURE_WRAP_S,ge[E.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,ge[E.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,ge[E.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,Se[V]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,Se[oe]),E.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Be[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Nt||E.minFilter!==qh&&E.minFilter!==ji||E.type===An&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Le(R,E){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L),A(E));const oe=E.source;let Q=f.get(oe);Q===void 0&&(Q={},f.set(oe,Q));const _e=q(E);if(_e!==R.__cacheKey){Q[_e]===void 0&&(Q[_e]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[_e].usedTimes++;const Me=Q[R.__cacheKey];Me!==void 0&&(Q[R.__cacheKey].usedTimes--,Me.usedTimes===0&&F(E)),R.__cacheKey=_e,R.__webglTexture=Q[_e].texture}return V}function Ce(R,E,V){return Math.floor(Math.floor(R/V)/E)}function qe(R,E,V,oe){const _e=R.updateRanges;if(_e.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,V,oe,E.data);else{_e.sort((Ie,N)=>Ie.start-N.start);let Me=0;for(let Ie=1;Ie<_e.length;Ie++){const N=_e[Me],K=_e[Ie],ae=N.start+N.count,he=Ce(K.start,E.width,4),ve=Ce(N.start,E.width,4);K.start<=ae+1&&he===ve&&Ce(K.start+K.count-1,E.width,4)===he?N.count=Math.max(N.count,K.start+K.count-N.start):(++Me,_e[Me]=K)}_e.length=Me+1;const J=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),fe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let Ie=0,N=_e.length;Ie<N;Ie++){const K=_e[Ie],ae=Math.floor(K.start/4),he=Math.ceil(K.count/4),ve=ae%E.width,we=Math.floor(ae/E.width),We=he,le=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(t.UNPACK_SKIP_ROWS,we),n.texSubImage2D(t.TEXTURE_2D,0,ve,we,We,le,V,oe,E.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,J),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,fe)}}function tt(R,E,V){let oe=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=t.TEXTURE_3D);const Q=Le(R,E),_e=E.source;n.bindTexture(oe,R.__webglTexture,t.TEXTURE0+V);const Me=i.get(_e);if(_e.version!==Me.__version||Q===!0){if(n.activeTexture(t.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const le=_t.getPrimaries(_t.workingColorSpace),Ze=E.colorSpace===On?null:_t.getPrimaries(E.colorSpace),ze=E.colorSpace===On||le===Ze?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let j=y(E.image,!1,r.maxTextureSize);j=me(E,j);const fe=s.convert(E.format,E.colorSpace),Ie=s.convert(E.type);let N=v(E.internalFormat,fe,Ie,E.normalized,E.colorSpace,E.isVideoTexture);Ne(oe,E);let K;const ae=E.mipmaps,he=E.isVideoTexture!==!0,ve=Me.__version===void 0||Q===!0,we=_e.dataReady,We=w(E,j);if(E.isDepthTexture)N=_(E.format===ti,E.type),ve&&(he?n.texStorage2D(t.TEXTURE_2D,1,N,j.width,j.height):n.texImage2D(t.TEXTURE_2D,0,N,j.width,j.height,0,fe,Ie,null));else if(E.isDataTexture)if(ae.length>0){he&&ve&&n.texStorage2D(t.TEXTURE_2D,We,N,ae[0].width,ae[0].height);for(let le=0,Ze=ae.length;le<Ze;le++)K=ae[le],he?we&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,K.width,K.height,fe,Ie,K.data):n.texImage2D(t.TEXTURE_2D,le,N,K.width,K.height,0,fe,Ie,K.data);E.generateMipmaps=!1}else he?(ve&&n.texStorage2D(t.TEXTURE_2D,We,N,j.width,j.height),we&&qe(E,j,fe,Ie)):n.texImage2D(t.TEXTURE_2D,0,N,j.width,j.height,0,fe,Ie,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,N,ae[0].width,ae[0].height,j.depth);for(let le=0,Ze=ae.length;le<Ze;le++)if(K=ae[le],E.format!==Fn)if(fe!==null)if(he){if(we)if(E.layerUpdates.size>0){const ze=Pd(K.width,K.height,E.format,E.type);for(const Te of E.layerUpdates){const nt=K.data.subarray(Te*ze/K.data.BYTES_PER_ELEMENT,(Te+1)*ze/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,Te,K.width,K.height,1,fe,nt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,j.depth,fe,K.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,le,N,K.width,K.height,j.depth,0,K.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?we&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,j.depth,fe,Ie,K.data):n.texImage3D(t.TEXTURE_2D_ARRAY,le,N,K.width,K.height,j.depth,0,fe,Ie,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{he&&ve&&n.texStorage2D(t.TEXTURE_2D,We,N,ae[0].width,ae[0].height);for(let le=0,Ze=ae.length;le<Ze;le++)K=ae[le],E.format!==Fn?fe!==null?he?we&&n.compressedTexSubImage2D(t.TEXTURE_2D,le,0,0,K.width,K.height,fe,K.data):n.compressedTexImage2D(t.TEXTURE_2D,le,N,K.width,K.height,0,K.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?we&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,K.width,K.height,fe,Ie,K.data):n.texImage2D(t.TEXTURE_2D,le,N,K.width,K.height,0,fe,Ie,K.data)}else if(E.isDataArrayTexture)if(he){if(ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,N,j.width,j.height,j.depth),we)if(E.layerUpdates.size>0){const le=Pd(j.width,j.height,E.format,E.type);for(const Ze of E.layerUpdates){const ze=j.data.subarray(Ze*le/j.data.BYTES_PER_ELEMENT,(Ze+1)*le/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ze,j.width,j.height,1,fe,Ie,ze)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,Ie,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,fe,Ie,j.data);else if(E.isData3DTexture)he?(ve&&n.texStorage3D(t.TEXTURE_3D,We,N,j.width,j.height,j.depth),we&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,Ie,j.data)):n.texImage3D(t.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,fe,Ie,j.data);else if(E.isFramebufferTexture){if(ve)if(he)n.texStorage2D(t.TEXTURE_2D,We,N,j.width,j.height);else{let le=j.width,Ze=j.height;for(let ze=0;ze<We;ze++)n.texImage2D(t.TEXTURE_2D,ze,N,le,Ze,0,fe,Ie,null),le>>=1,Ze>>=1}}else if(E.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const le=t.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==le){le.appendChild(j),d.add(E),le.onpaint=nt=>{const St=nt.changedElements;for(const Zt of d)St.includes(Zt.image)&&(Zt.needsUpdate=!0)},le.requestPaint();return}let Ze;try{Ze=le.getElementImageDefaultSize(j)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;le.requestPaint();return}const ze=Math.ceil(Ze.width),Te=Math.ceil(Ze.height);if(ze===0||Te===0)return;(ve||R.__width!==ze||R.__height!==Te)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,ze,Te,0,t.RGBA,t.UNSIGNED_BYTE,null),R.__width=ze,R.__height=Te),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,j,{width:ze,height:Te}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ae.length>0){if(he&&ve){const le=ye(ae[0]);n.texStorage2D(t.TEXTURE_2D,We,N,le.width,le.height)}for(let le=0,Ze=ae.length;le<Ze;le++)K=ae[le],he?we&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,fe,Ie,K):n.texImage2D(t.TEXTURE_2D,le,N,fe,Ie,K);E.generateMipmaps=!1}else if(he){if(ve){const le=ye(j);n.texStorage2D(t.TEXTURE_2D,We,N,le.width,le.height)}we&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,fe,Ie,j)}else n.texImage2D(t.TEXTURE_2D,0,N,fe,Ie,j);S(E)&&E.mipmapsAutoUpdate===!0&&M(oe),Me.__version=_e.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ht(R,E,V){if(E.image.length!==6)return;const oe=Le(R,E),Q=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+V);const _e=i.get(Q);if(Q.version!==_e.__version||oe===!0){n.activeTexture(t.TEXTURE0+V);const Me=_t.getPrimaries(_t.workingColorSpace),J=E.colorSpace===On?null:_t.getPrimaries(E.colorSpace),j=E.colorSpace===On||Me===J?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const fe=E.isCompressedTexture||E.image[0].isCompressedTexture,Ie=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Te=0;Te<6;Te++)!fe&&!Ie?N[Te]=y(E.image[Te],!0,r.maxCubemapSize):N[Te]=Ie?E.image[Te].image:E.image[Te],N[Te]=me(E,N[Te]);const K=N[0],ae=s.convert(E.format,E.colorSpace),he=s.convert(E.type);let ve=v(E.internalFormat,ae,he,E.normalized,E.colorSpace);const we=E.isVideoTexture!==!0,We=_e.__version===void 0||oe===!0,le=Q.dataReady;let Ze=w(E,K);Ne(t.TEXTURE_CUBE_MAP,E);let ze;if(E.isDepthTexture){if(ve=_(E.format===ti,E.type),We)if(we)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ve,K.width,K.height);else for(let Te=0;Te<6;Te++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,K.width,K.height,0,ae,he,null)}else if(fe){we&&We&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ze,ve,K.width,K.height);for(let Te=0;Te<6;Te++){ze=N[Te].mipmaps;for(let nt=0;nt<ze.length;nt++){const St=ze[nt];E.format!==Fn?ae!==null?we?le&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt,0,0,St.width,St.height,ae,St.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt,ve,St.width,St.height,0,St.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt,0,0,St.width,St.height,ae,he,St.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt,ve,St.width,St.height,0,ae,he,St.data)}}}else{if(ze=E.mipmaps,we&&We){ze.length>0&&Ze++;const Te=ye(N[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ze,ve,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ie){we?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,N[Te].width,N[Te].height,ae,he,N[Te].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,N[Te].width,N[Te].height,0,ae,he,N[Te].data);for(let nt=0;nt<ze.length;nt++){const Zt=ze[nt].image[Te].image;we?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt+1,0,0,Zt.width,Zt.height,ae,he,Zt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt+1,ve,Zt.width,Zt.height,0,ae,he,Zt.data)}}else{we?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ae,he,N[Te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,ae,he,N[Te]);for(let nt=0;nt<ze.length;nt++){const St=ze[nt];we?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt+1,0,0,ae,he,St.image[Te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,nt+1,ve,ae,he,St.image[Te])}}}S(E)&&E.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),_e.__version=Q.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ke(R,E,V,oe,Q,_e){const Me=s.convert(V.format,V.colorSpace),J=s.convert(V.type),j=v(V.internalFormat,Me,J,V.normalized,V.colorSpace),fe=i.get(E),Ie=i.get(V);if(Ie.__renderTarget=E,!fe.__hasExternalTextures){const N=Math.max(1,E.width>>_e),K=Math.max(1,E.height>>_e);Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY?n.texImage3D(Q,_e,j,N,K,E.depth,0,Me,J,null):n.texImage2D(Q,_e,j,N,K,0,Me,J,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),re(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,Q,Ie.__webglTexture,0,mt(E)):(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,oe,Q,Ie.__webglTexture,_e),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ct(R,E,V){if(t.bindRenderbuffer(t.RENDERBUFFER,R),E.depthBuffer){const oe=E.depthTexture,Q=oe&&oe.isDepthTexture?oe.type:null,_e=_(E.stencilBuffer,Q),Me=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;re(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mt(E),_e,E.width,E.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,mt(E),_e,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,_e,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Me,t.RENDERBUFFER,R)}else{const oe=E.textures;for(let Q=0;Q<oe.length;Q++){const _e=oe[Q],Me=s.convert(_e.format,_e.colorSpace),J=s.convert(_e.type),j=v(_e.internalFormat,Me,J,_e.normalized,_e.colorSpace);re(E)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mt(E),j,E.width,E.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,mt(E),j,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,j,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function it(R,E,V){const oe=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(E.depthTexture);Q.__renderTarget=E;const _e=oe?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||_e.width!==E.width||_e.height!==E.height)&&(_e.width=E.width,_e.height=E.height,E.depthTexture.needsUpdate=!0),oe?ce(E.depthTexture,0):ue(E.depthTexture,0);const Me=Q.__webglTexture,J=mt(E),j=oe?t.TEXTURE_CUBE_MAP_POSITIVE_X+V:t.TEXTURE_2D,fe=E.depthTexture.format===ti?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===li)re(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,j,Me,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,fe,j,Me,0);else if(E.depthTexture.format===ti)re(E)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,j,Me,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,fe,j,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(R){const E=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const oe=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",Q)};oe.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=oe}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let oe=0;oe<6;oe++)it(E.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?it(E.__webglFramebuffer[0],R,0):it(E.__webglFramebuffer,R,0);else if(V){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=t.createRenderbuffer(),ct(E.__webglDepthbuffer[oe],R,!1);else{const Q=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer[oe];t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,_e)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),ct(E.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,_e)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ut(R,E,V){const oe=i.get(R);E!==void 0&&ke(oe.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),V!==void 0&&Ye(R)}function Ct(R){const E=R.texture,V=i.get(R),oe=i.get(E);R.addEventListener("dispose",O),A(R);const Q=R.textures,_e=R.isWebGLCubeRenderTarget===!0,Me=Q.length>1;if(Me||(oe.__webglTexture===void 0&&(oe.__webglTexture=t.createTexture()),oe.__version=E.version,o.memory.textures++),_e){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let j=0;j<E.mipmaps.length;j++)V.__webglFramebuffer[J][j]=t.createFramebuffer()}else V.__webglFramebuffer[J]=t.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)V.__webglFramebuffer[J]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(Me)for(let J=0,j=Q.length;J<j;J++){const fe=i.get(Q[J]);fe.__webglTexture===void 0&&(fe.__webglTexture=t.createTexture(),o.memory.textures++)}if(R.samples>0&&re(R)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){const j=Q[J];V.__webglColorRenderbuffer[J]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[J]);const fe=s.convert(j.format,j.colorSpace),Ie=s.convert(j.type),N=v(j.internalFormat,fe,Ie,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),K=mt(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,K,N,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+J,t.RENDERBUFFER,V.__webglColorRenderbuffer[J])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),ct(V.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(_e){n.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),Ne(t.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)ke(V.__webglFramebuffer[J][j],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else ke(V.__webglFramebuffer[J],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(E)?M(t.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(Me){for(let J=0,j=Q.length;J<j;J++){const fe=Q[J],Ie=i.get(fe);let N=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(N,Ie.__webglTexture),Ne(N,fe),ke(V.__webglFramebuffer,R,fe,t.COLOR_ATTACHMENT0+J,N,0),S(fe)&&M(N)}n.unbindTexture()}else{let J=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(J,oe.__webglTexture),Ne(J,E),E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)ke(V.__webglFramebuffer[j],R,E,t.COLOR_ATTACHMENT0,J,j);else ke(V.__webglFramebuffer,R,E,t.COLOR_ATTACHMENT0,J,0);S(E)?M(J):E.mipmaps.length>0&&t.texParameteri(J,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&Ye(R)}function k(R){const E=R.textures;for(let V=0,oe=E.length;V<oe;V++){const Q=E[V];if(S(Q)&&Q.mipmapsAutoUpdate===!0){const _e=b(R),Me=i.get(Q).__webglTexture;n.bindTexture(_e,Me),M(_e),n.unbindTexture()}}}const gt=[];function dt(R){if(R.samples>0){if(re(R)===!1){const E=R.textures,V=R.width,oe=R.height;let Q=t.COLOR_BUFFER_BIT;const _e=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=i.get(R),J=E.length>1;if(J)for(let fe=0;fe<E.length;fe++)n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=t.STENCIL_BUFFER_BIT)),J){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Me.__webglColorRenderbuffer[fe]);const Ie=i.get(E[fe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ie,0)}t.blitFramebuffer(0,0,V,oe,0,0,V,oe,Q,t.NEAREST),l===!0&&(gt.length=0,gt.push(t.COLOR_ATTACHMENT0+fe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&gt.push(_e),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,gt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<E.length;fe++){n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,Me.__webglColorRenderbuffer[fe]);const Ie=i.get(E[fe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,Ie,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const E=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function mt(R){return Math.min(r.maxSamples,R.samples)}function re(R){const E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pe(R){const E=o.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function me(R,E){const V=R.colorSpace,oe=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Ea&&V!==On&&(_t.getTransfer(V)===Et?(oe!==Fn||Q!==yn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",V)),E}function ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=Y,this.getTextureUnits=se,this.setTextureUnits=ne,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=xe,this.setTextureCube=ce,this.rebindTextures=ut,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=re,this.dispose=I}function XT(t,e){function n(i,r=On){let s;const o=_t.getTransfer(r);if(i===yn)return t.UNSIGNED_BYTE;if(i===bu)return t.UNSIGNED_SHORT_4_4_4_4;if(i===wu)return t.UNSIGNED_SHORT_5_5_5_1;if(i===em)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===tm)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jp)return t.BYTE;if(i===Qp)return t.SHORT;if(i===Gs)return t.UNSIGNED_SHORT;if(i===Eu)return t.INT;if(i===Bn)return t.UNSIGNED_INT;if(i===An)return t.FLOAT;if(i===zn)return t.HALF_FLOAT;if(i===nm)return t.ALPHA;if(i===im)return t.RGB;if(i===Fn)return t.RGBA;if(i===li)return t.DEPTH_COMPONENT;if(i===ti)return t.DEPTH_STENCIL;if(i===rm)return t.RED;if(i===Tu)return t.RED_INTEGER;if(i===Ji)return t.RG;if(i===Au)return t.RG_INTEGER;if(i===Ru)return t.RGBA_INTEGER;if(i===ia||i===ra||i===sa||i===oa)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===pc||i===mc||i===gc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===xc||i===yc||i===Mc||i===vc||i===va||i===Sc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===_c||i===xc)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===yc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mc)return s.COMPRESSED_R11_EAC;if(i===vc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===va)return s.COMPRESSED_RG11_EAC;if(i===Sc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ec||i===bc||i===wc||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc||i===Lc||i===Ic||i===Dc||i===Nc||i===Oc||i===Fc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ec)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ic)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uc||i===kc||i===Bc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Uc)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zc||i===Hc||i===Sa||i===Gc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===zc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const YT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$T=`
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

}`;class qT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new _m(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ui({vertexShader:YT,fragmentShader:$T,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new an(new ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ZT extends Li{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",m=new qT,g={},y=n.getContextAttributes();let S=null,M=null;const b=[],v=[],_=new Oe;let w=null,A=null;const C=new Tn;C.viewport=new Ot;const L=new Tn;L.viewport=new Ot;const O=[C,L],P=new nE;let D=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=b[q];return ue===void 0&&(ue=new yl,b[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=b[q];return ue===void 0&&(ue=new yl,b[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=b[q];return ue===void 0&&(ue=new yl,b[q]=ue),ue.getHandSpace()};function U(q){const ue=v.indexOf(q.inputSource);if(ue===-1)return;const de=b[ue];de!==void 0&&(de.update(q.inputSource,q.frame,c||o),de.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",W);for(let q=0;q<b.length;q++){const ue=v[q];ue!==null&&(v[q]=null,b[q].disconnect(ue))}D=null,I=null,m.reset();for(const q in g)delete g[q];if(e.setRenderTarget(S),f=null,h=null,d=null,r=null,M=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),A!==null){const q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",F),r.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,xe=null,ce=null;y.depth&&(ce=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=y.stencil?ti:li,xe=y.stencil?$r:Bn);const ge={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(ge),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Un(h.textureWidth,h.textureHeight,{format:Fn,type:yn,depthTexture:new qr(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,de),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Un(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(q){for(let ue=0;ue<q.removed.length;ue++){const de=q.removed[ue],xe=v.indexOf(de);xe>=0&&(v[xe]=null,b[xe].disconnect(de))}for(let ue=0;ue<q.added.length;ue++){const de=q.added[ue];let xe=v.indexOf(de);if(xe===-1){for(let ge=0;ge<b.length;ge++)if(ge>=v.length){v.push(de),xe=ge;break}else if(v[ge]===null){v[ge]=de,xe=ge;break}if(xe===-1)break}const ce=b[xe];ce&&ce.connect(de)}}function G(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ue=q.near,de=q.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(de=m.depthFar)),P.near=L.near=C.near=ue,P.far=L.far=C.far=de,(D!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,I=P.far),P.layers.mask=q.layers.mask|6,C.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;const xe=q.parent,ce=P.cameras;G(P,xe);for(let ge=0;ge<ce.length;ge++)G(ce[ge],xe);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),Y(q,P,xe)};function Y(q,ue,de){de===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(de.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Vc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(q){return g[q]};let se=null;function ne(q,ue){if(u=ue.getViewerPose(c||o),p=ue,u!==null){const de=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let xe=!1;de.length!==P.cameras.length&&(P.cameras.length=0,xe=!0);for(let Be=0;Be<de.length;Be++){const Ne=de[Be];let Le=null;if(f!==null)Le=f.getViewport(Ne);else{const qe=d.getViewSubImage(h,Ne);Le=qe.viewport,Be===0&&(e.setRenderTargetTextures(M,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(M))}let Ce=O[Be];Ce===void 0&&(Ce=new Tn,Ce.layers.enable(Be),Ce.viewport=new Ot,O[Be]=Ce),Ce.matrix.fromArray(Ne.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Ne.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Le.x,Le.y,Le.width,Le.height),Be===0&&(P.matrix.copy(Ce.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),xe===!0&&P.cameras.push(Ce)}const ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const Be=d.getDepthInformation(de[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,r.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Be=0;Be<de.length;Be++){const Ne=de[Be].camera;if(Ne){let Le=g[Ne];Le||(Le=new _m,g[Ne]=Le);const Ce=d.getCameraImage(Ne);Le.sourceTexture=Ce}}}}for(let de=0;de<b.length;de++){const xe=v[de],ce=b[de];xe!==null&&ce!==void 0&&ce.update(xe,ue,c||o)}se&&se(q,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),p=null}const Pe=new Cm;Pe.setAnimationLoop(ne),this.setAnimationLoop=function(q){se=q},this.dispose=function(){}}}const KT=new It,zm=new Je;zm.set(-1,0,0,0,1,0,0,0,1);function jT(t,e){function n(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Am(t)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,y,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,n(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,n(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,n(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,n(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(KT.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=S*.5,g.map&&(m.map.value=g.map,n(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function JT(t,e,n,i){let r={},s={};function o(y,S){const M=S.program;i.uniformBlockBinding(y,M,r[y.id])}function a(y,S){let M=r[y.id];M===void 0&&(p(y),M=l(y),r[y.id]=M,y.addEventListener("dispose",m));const b=S.program;i.updateUBOMapping(y,b);const v=e.render.frame;s[y.id]!==v&&(c(y),s[y.id]=v)}function l(y){const S=t.createBuffer(),M=y.__size,b=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,M,b),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function c(y){const S=r[y.id],M=y.uniforms,b=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let v=0,_=M.length;v<_;v++){const w=M[v];if(Array.isArray(w))for(let A=0,C=w.length;A<C;A++)u(w[A],v,A,b);else u(w,v,0,b)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(y,S,M,b){if(h(y,S,M,b)===!0){const v=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let A=0;A<_.length;A++){const C=_[A],L=x(C,!0);d(C,y.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,v,y.__data)}}function d(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function h(y,S,M,b){const v=y.value,_=S+"_"+M;if(Array.isArray(v)){b[_]===void 0&&(b[_]=[]);const w=b[_];let A=!1;for(let C=0;C<v.length;C++)f(v[C],w,C)===!0&&(A=!0);return A}return f(v,b,_)}function f(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{const b=S[M];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){const S=y.uniforms;let M=0;const b=16;for(let _=0,w=S.length;_<w;_++){const A=Array.isArray(S[_])?S[_]:[S[_]];for(let C=0,L=A.length;C<L;C++){const O=A[C],P=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(S[_])||Array.isArray(O.value);let I=M;for(let F=0,W=P.length;F<W;F++){const G=P[F],Y=x(G,D),se=M%b,ne=se%Y.boundary,Pe=se+ne;M+=ne,Pe!==0&&b-Pe<Y.storage&&(M+=b-Pe),F===0&&(I=M),M+=Y.storage}const U=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new U((M-I)/Float32Array.BYTES_PER_ELEMENT),O.__offset=I}}const v=M%b;return v>0&&(M+=b-v),y.__size=M,y.__cache={},this}function x(y,S){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):et("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){const S=y.target;S.removeEventListener("dispose",m),t.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function g(){for(const y in r)t.deleteBuffer(r[y]);r={},s={}}return{bind:o,update:a,dispose:g}}const QT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dn=null;function eA(){return Dn===null&&(Dn=new uS(QT,16,16,Ji,zn),Dn.name="DFG_LUT",Dn.minFilter=ln,Dn.magFilter=ln,Dn.wrapS=ni,Dn.wrapT=ni,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}class tA{constructor(e={}){const{canvas:n=Ov(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=yn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const x=f,m=new Set([Ru,Au,Tu]),g=new Set([yn,Bn,Gs,$r,bu,wu]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,v=null;const _=[],w=[];let A=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let L=!1,O=null,P=null,D=null,I=null;this._outputColorSpace=tn;let U=0,F=0,W=null,G=-1,Y=null;const se=new Ot,ne=new Ot;let Pe=null;const q=new xt(0);let ue=0,de=n.width,xe=n.height,ce=1,ge=null,Se=null;const Be=new Ot(0,0,de,xe),Ne=new Ot(0,0,de,xe);let Le=!1;const Ce=new Ta,qe=new Iu;let tt=!1,ht=!1;const ke=new It,ct=new H,it=new Ot,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function Ct(){return W===null?ce:1}let k=i;function gt(T,B){return n.getContext(T,B)}let dt,mt,re,pe,me,ye,R,E,V,oe,Q,_e,Me,J,j,fe,Ie,N,K,ae,he,ve,we;try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${vu}`),n.addEventListener("webglcontextlost",Ze,!1),n.addEventListener("webglcontextrestored",ze,!1),n.addEventListener("webglcontextcreationerror",Te,!1),k===null){const B="webgl2";if(k=gt(B,T),k===null)throw gt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(T){throw n.removeEventListener("webglcontextlost",Ze,!1),n.removeEventListener("webglcontextrestored",ze,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),Mt("WebGLRenderer: "+T.message),T}function We(){dt=new r2(k),dt.init(),he=new XT(k,dt),mt=new $w(k,dt,e,he),re=new VT(k,dt),mt.reversedDepthBuffer&&h&&re.buffers.depth.setReversed(!0),P=k.createFramebuffer(),D=k.createFramebuffer(),I=k.createFramebuffer(),pe=new a2(k),me=new CT,ye=new WT(k,dt,re,me,mt,he,pe),R=new i2(C),E=new sE(k),ve=new Xw(k,E),V=new s2(k,E,pe,ve),oe=new c2(k,V,E,ve,pe),N=new l2(k,mt,ye),j=new qw(me),Q=new RT(C,R,dt,mt,ve,j),_e=new jT(C,me),Me=new LT,J=new UT(dt),Ie=new Ww(C,R,re,oe,p,l),fe=new GT(C,oe,mt),we=new JT(k,pe,mt,re),K=new Yw(k,dt,pe),ae=new o2(k,dt,pe),pe.programs=Q.programs,C.capabilities=mt,C.extensions=dt,C.properties=me,C.renderLists=Me,C.shadowMap=fe,C.state=re,C.info=pe}x!==yn&&(A=new h2(x,n.width,n.height,a,r,s));const le=new ZT(C,k);this.xr=le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const T=dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(T){T===void 0||T===ce||(ce=T,this.setSize(de,xe,!1))},this.getSize=function(T){return T.set(de,xe)},this.setSize=function(T,B,Z=!0){if(le.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}de=T,xe=B,n.width=Math.floor(T*ce),n.height=Math.floor(B*ce),Z===!0&&(n.style.width=T+"px",n.style.height=B+"px"),A!==null&&A.setSize(n.width,n.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(de*ce,xe*ce).floor()},this.setDrawingBufferSize=function(T,B,Z){de=T,xe=B,ce=Z,n.width=Math.floor(T*Z),n.height=Math.floor(B*Z),A!==null&&A.setSize(n.width,n.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===yn){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(se)},this.getViewport=function(T){return T.copy(Be)},this.setViewport=function(T,B,Z,X){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,B,Z,X),re.viewport(se.copy(Be).multiplyScalar(Ct()).round())},this.getScissor=function(T){return T.copy(Ne)},this.setScissor=function(T,B,Z,X){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,B,Z,X),re.scissor(ne.copy(Ne).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(T){re.setScissorTest(Le=T)},this.setOpaqueSort=function(T){ge=T},this.setTransparentSort=function(T){Se=T},this.getClearColor=function(T){return T.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Z=!0){let X=0;if(T){let $=!1;if(W!==null){const Ee=W.texture.format;$=m.has(Ee)}if($){const Ee=W.texture.type,Fe=g.has(Ee),be=Ie.getClearColor(),Ae=Ie.getClearAlpha(),Ve=be.r,$e=be.g,ot=be.b;Fe?(y[0]=Ve,y[1]=$e,y[2]=ot,y[3]=Ae,k.clearBufferuiv(k.COLOR,0,y)):(S[0]=Ve,S[1]=$e,S[2]=ot,S[3]=Ae,k.clearBufferiv(k.COLOR,0,S))}else X|=k.COLOR_BUFFER_BIT}B&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){n.removeEventListener("webglcontextlost",Ze,!1),n.removeEventListener("webglcontextrestored",ze,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),A!==null&&A.dispose(),Ie.dispose(),Me.dispose(),J.dispose(),ye.dispose(),me.dispose(),R.dispose(),oe.dispose(),V.dispose(),ve.dispose(),we.dispose(),Q.dispose(),le.dispose(),le.removeEventListener("sessionstart",ir),le.removeEventListener("sessionend",os),Mn.stop()};function Ze(T){T.preventDefault(),Jh("WebGLRenderer: Context Lost."),L=!0}function ze(){Jh("WebGLRenderer: Context Restored."),L=!1;const T=pe.autoReset,B=fe.enabled,Z=fe.autoUpdate,X=fe.needsUpdate,$=fe.type;We(),pe.autoReset=T,fe.enabled=B,fe.autoUpdate=Z,fe.needsUpdate=X,fe.type=$}function Te(T){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){const B=T.target;B.removeEventListener("dispose",nt),St(B)}function St(T){Zt(T),me.remove(T)}function Zt(T){const B=me.get(T).programs;B!==void 0&&(B.forEach(function(Z){Q.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Z,X,$,Ee){B===null&&(B=Ye);const Fe=$.isMesh&&$.matrixWorld.determinantAffine()<0,be=Wn(T,B,Z,X,$);re.setMaterial(X,Fe);let Ae=Z.index,Ve=1;if(X.wireframe===!0){if(Ae=V.getWireframeAttribute(Z),Ae===void 0)return;Ve=2}const $e=Z.drawRange,ot=Z.attributes.position;let He=$e.start*Ve,rt=($e.start+$e.count)*Ve;Ee!==null&&(He=Math.max(He,Ee.start*Ve),rt=Math.min(rt,(Ee.start+Ee.count)*Ve)),Ae!==null?(He=Math.max(He,0),rt=Math.min(rt,Ae.count)):ot!=null&&(He=Math.max(He,0),rt=Math.min(rt,ot.count));const Pt=rt-He;if(Pt<0||Pt===1/0)return;ve.setup($,X,be,Z,Ae);let z,te=K;if(Ae!==null&&(z=E.get(Ae),te=ae,te.setIndex(z)),$.isMesh)X.wireframe===!0?(re.setLineWidth(X.wireframeLinewidth*Ct()),te.setMode(k.LINES)):te.setMode(k.TRIANGLES);else if($.isLine){let ie=X.linewidth;ie===void 0&&(ie=1),re.setLineWidth(ie*Ct()),$.isLineSegments?te.setMode(k.LINES):$.isLineLoop?te.setMode(k.LINE_LOOP):te.setMode(k.LINE_STRIP)}else $.isPoints?te.setMode(k.POINTS):$.isSprite&&te.setMode(k.TRIANGLES);if($.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))te.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const ie=$._multiDrawStarts,ee=$._multiDrawCounts,Ge=$._multiDrawCount,De=Ae?E.get(Ae).bytesPerElement:1,st=me.get(X).currentProgram.getUniforms();for(let je=0;je<Ge;je++)st.setValue(k,"_gl_DrawID",je),te.render(ie[je]/De,ee[je])}else if($.isInstancedMesh)te.renderInstances(He,Pt,$.count);else if(Z.isInstancedBufferGeometry){const ie=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ee=Math.min(Z.instanceCount,ie);te.renderInstances(He,Pt,ee)}else te.render(He,Pt)};function io(T,B,Z,X){O!==null&&T.isNodeMaterial&&O.setObject(X,T),tt===!0&&j.setState(T,Z,!1),T.transparent===!0&&T.side===xn&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,di(T,B,X),T.side=Zi,T.needsUpdate=!0,di(T,B,X),T.side=xn):di(T,B,X)}this.compile=function(T,B,Z=null){Z===null&&(Z=T),O!==null&&O.renderStart(T,B,Z),v=J.get(Z),v.init(B),w.push(v),Z.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),T!==Z&&T.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),v.setupLights(),O!==null&&O.updateLights(v.state.lightsArray),ht=this.localClippingEnabled,tt=j.init(this.clippingPlanes,ht),tt===!0&&j.setGlobalState(this.clippingPlanes,B),O!==null&&fe.render(v.state.shadowsArray,Z,B);const X=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Ee=$.material;if(Ee)if(Array.isArray(Ee))for(let Fe=0;Fe<Ee.length;Fe++){const be=Ee[Fe];io(be,Z,B,$),X.add(be)}else io(Ee,Z,B,$),X.add(Ee)}),v=w.pop(),O!==null&&O.renderEnd(),X},this.compileAsync=function(T,B,Z=null){const X=this.compile(T,B,Z);return new Promise($=>{function Ee(){if(X.forEach(function(Fe){const Ae=me.get(Fe).currentProgram;(Ae===void 0||Ae.isReady())&&X.delete(Fe)}),X.size===0){$(T);return}setTimeout(Ee,10)}dt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let mn=null;function Ii(T){mn&&mn(T)}function ir(){Mn.stop()}function os(){Mn.start()}const Mn=new Cm;Mn.setAnimationLoop(Ii),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(T){mn=T,le.setAnimationLoop(T),T===null?Mn.stop():Mn.start()},le.addEventListener("sessionstart",ir),le.addEventListener("sessionend",os),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(T,B);const Z=le.enabled===!0&&le.isPresenting===!0,X=A!==null&&(W===null||Z)&&A.begin(C,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,B,W),v=J.get(T,w.length),v.init(B),v.state.textureUnits=ye.getTextureUnits(),w.push(v),ke.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?qe.setFromArrayCamera(B):Ce.setFromProjectionMatrix(ke,Rn,B.reversedDepth),ht=this.localClippingEnabled,tt=j.init(this.clippingPlanes,ht),b=Me.get(T,_.length),b.init(),_.push(b),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Fe=C.xr.getDepthSensingMesh();Fe!==null&&as(Fe,B,-1/0,C.sortObjects)}as(T,B,0,C.sortObjects),b.finish(),O!==null&&O.updateLights(v.state.lightsArray),C.sortObjects===!0&&b.sort(ge,Se),ut=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ut&&Ie.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),tt===!0&&j.beginShadows();const $=v.state.shadowsArray;if(fe.render($,T,B),tt===!0&&j.endShadows(),(X&&A.hasRenderPass())===!1){const Fe=b.opaque,be=b.transmissive;if(v.setupLights(),B.isArrayCamera){const Ae=B.cameras;if(be.length>0)for(let Ve=0,$e=Ae.length;Ve<$e;Ve++){const ot=Ae[Ve];so(Fe,be,T,ot)}ut&&Ie.render(T);for(let Ve=0,$e=Ae.length;Ve<$e;Ve++){const ot=Ae[Ve];ro(b,T,ot,ot.viewport)}}else be.length>0&&so(Fe,be,T,B),ut&&Ie.render(T),ro(b,T,B)}W!==null&&F===0&&(ye.updateMultisampleRenderTarget(W),ye.updateRenderTargetMipmap(W)),X&&A.end(C),T.isScene===!0&&T.onAfterRender(C,T,B),ve.resetDefaultState(),G=-1,Y=null,w.pop(),w.length>0?(v=w[w.length-1],ye.setTextureUnits(v.state.textureUnits),tt===!0&&j.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,O!==null&&O.renderEnd()};function as(T,B,Z,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){const Fe=B.isArrayCamera?qe:Ce;if(!T.frustumCulled||T.intersectsFrustum(Fe)){X&&it.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ke);const be=oe.update(T),Ae=T.material;Ae.visible&&b.push(T,be,Ae,Z,it.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){const Fe=B.isArrayCamera?qe:Ce;if(!T.frustumCulled||T.intersectsFrustum(Fe)){const be=oe.update(T),Ae=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),it.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),it.copy(be.boundingSphere.center)),it.applyMatrix4(T.matrixWorld).applyMatrix4(ke)),Array.isArray(Ae)){const Ve=be.groups;for(let $e=0,ot=Ve.length;$e<ot;$e++){const He=Ve[$e],rt=Ae[He.materialIndex];rt&&rt.visible&&b.push(T,be,rt,Z,it.z,He,B)}}else Ae.visible&&b.push(T,be,Ae,Z,it.z,null,B)}}}const Ee=T.children;for(let Fe=0,be=Ee.length;Fe<be;Fe++)as(Ee[Fe],B,Z,X)}function ro(T,B,Z,X){const{opaque:$,transmissive:Ee,transparent:Fe}=T;v.setupLightsView(Z),tt===!0&&j.setGlobalState(C.clippingPlanes,Z),X&&re.viewport(se.copy(X)),$.length>0&&Vn($,B,Z),Ee.length>0&&Vn(Ee,B,Z),Fe.length>0&&Vn(Fe,B,Z),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function so(T,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[X.id]===void 0){const He=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[X.id]=new Un(1,1,{generateMipmaps:!0,type:He?zn:yn,minFilter:ji,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}const Ee=v.state.transmissionRenderTarget[X.id],Fe=X.viewport||se;Ee.setSize(Fe.z*C.transmissionResolutionScale,Fe.w*C.transmissionResolutionScale);const be=C.getRenderTarget(),Ae=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(Ee),C.getClearColor(q),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),ut&&Ie.render(Z);const $e=C.toneMapping;C.toneMapping=oi;const ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),v.setupLightsView(X),tt===!0&&j.setGlobalState(C.clippingPlanes,X),Vn(T,Z,X),ye.updateMultisampleRenderTarget(Ee),ye.updateRenderTargetMipmap(Ee),dt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let rt=0,Pt=B.length;rt<Pt;rt++){const z=B[rt],{object:te,geometry:ie,material:ee,group:Ge}=z;if(ee.side===xn&&te.layers.test(X.layers)){const De=ee.side;ee.side=cn,ee.needsUpdate=!0,Di(te,Z,X,ie,ee,Ge),ee.side=De,ee.needsUpdate=!0,He=!0}}He===!0&&(ye.updateMultisampleRenderTarget(Ee),ye.updateRenderTargetMipmap(Ee))}C.setRenderTarget(be,Ae,Ve),C.setClearColor(q,ue),ot!==void 0&&(X.viewport=ot),C.toneMapping=$e}function Vn(T,B,Z){const X=B.isScene===!0?B.overrideMaterial:null;for(let $=0,Ee=T.length;$<Ee;$++){const Fe=T[$],{object:be,geometry:Ae,group:Ve}=Fe;let $e=Fe.material;$e.allowOverride===!0&&X!==null&&($e=X),be.layers.test(Z.layers)&&Di(be,B,Z,Ae,$e,Ve)}}function Di(T,B,Z,X,$,Ee){O!==null&&$.isNodeMaterial&&O.setObject(T,$),T.onBeforeRender(C,B,Z,X,$,Ee),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(C,B,Z,X,T,Ee),$.transparent===!0&&$.side===xn&&$.forceSinglePass===!1?($.side=cn,$.needsUpdate=!0,C.renderBufferDirect(Z,B,X,$,T,Ee),$.side=Zi,$.needsUpdate=!0,C.renderBufferDirect(Z,B,X,$,T,Ee),$.side=xn):C.renderBufferDirect(Z,B,X,$,T,Ee),T.onAfterRender(C,B,Z,X,$,Ee)}function rr(T){let B=0;for(const Z of T)Z.texture!==null&&B++;return B}function di(T,B,Z){B.isScene!==!0&&(B=Ye);const X=me.get(T),$=v.state.lights,Ee=v.state.shadowsArray,Fe=$.state.version,be=Q.getParameters(T,$.state,Ee,B,Z,v.state.lightProbeGridArray),Ae=Q.getProgramCacheKey(be);let Ve=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;const $e=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=R.get(T.envMap||X.environment,$e),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",nt),Ve=new Map,X.programs=Ve,X.programVariants=new Map);let ot=Ve.get(Ae);if(ot!==void 0){if(X.currentProgram===ot&&X.lightsStateVersion===Fe)return ao(T,be),ot}else be.uniforms=Q.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,Z,be),T.onBeforeCompile(be,C),ot=Q.acquireProgram(be,Ae),Ve.set(Ae,ot),X.uniforms=be.uniforms;const He=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(He.clippingPlanes=j.uniform),ao(T,be),X.needsLights=lo(T),X.lightsStateVersion=Fe,X.needsLights&&(He.ambientLightColor.value=$.state.ambient,He.sunLights.value=$.state.sun,He.sunLightShadows.value=$.state.sunShadow,He.directionalLights.value=$.state.directional,He.directionalLightShadows.value=$.state.directionalShadow,He.spotLights.value=$.state.spot,He.spotLightShadows.value=$.state.spotShadow,He.rectAreaLights.value=$.state.rectArea,He.ltc_1.value=$.state.rectAreaLTC1,He.ltc_2.value=$.state.rectAreaLTC2,He.pointLights.value=$.state.point,He.pointLightShadows.value=$.state.pointShadow,He.hemisphereLights.value=$.state.hemi,He.sunShadowMatrix.value=$.state.sunShadowMatrix,He.sunShadowCascade.value=$.state.sunShadowCascade,He.directionalShadowMatrix.value=$.state.directionalShadowMatrix,He.spotLightMatrix.value=$.state.spotLightMatrix,He.spotLightMap.value=$.state.spotLightMap,He.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=rr(v.state.lightProbeGridArray),X.currentProgram=ot,X.uniformsList=null,ot}function fi(T,B,Z,X,$){const Ee=me.get(T),Fe=Ee.currentProgram.id+","+X+","+$;let be=Ee.programVariants.get(Fe);return be===void 0?(be=di(T,B,Z),Ee.programVariants.set(Fe,be)):(Ee.currentProgram=be,Ee.uniformsList=null,Ee.outputColorSpace=X,Ee.toneMapping=$),be}function oo(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=ca.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function ao(T,B){const Z=me.get(T);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Wn(T,B,Z,X,$){B.isScene!==!0&&(B=Ye),ye.resetTextureUnits();const Ee=B.fog,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,be=W===null?C.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:_t.workingColorSpace,Ae=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ve=R.get(X.envMap||Fe,Ae),$e=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ot=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),He=!!Z.morphAttributes.position,rt=!!Z.morphAttributes.normal,Pt=!!Z.morphAttributes.color;let z=oi;X.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(z=C.toneMapping);const te=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ie=te!==void 0?te.length:0,ee=me.get(X),Ge=v.state.lights;if(tt===!0&&(ht===!0||T!==Y)){const ft=T===Y&&X.id===G;j.setState(X,T,ft)}let De=!1,st=!1;X.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==Ge.state.version||$.isBatchedMesh&&ee.batching===!1||!$.isBatchedMesh&&ee.batching===!0||$.isBatchedMesh&&ee.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ee.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ee.instancing===!1||!$.isInstancedMesh&&ee.instancing===!0||$.isSkinnedMesh&&ee.skinning===!1||!$.isSkinnedMesh&&ee.skinning===!0||$.isInstancedMesh&&ee.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ee.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ee.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ee.instancingMorph===!1&&$.morphTexture!==null||ee.envMap!==Ve||X.fog===!0&&ee.fog!==Ee||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==j.numPlanes||ee.numIntersection!==j.numIntersection)||ee.vertexAlphas!==$e||ee.vertexTangents!==ot||ee.morphTargets!==He||ee.morphNormals!==rt||ee.morphColors!==Pt||ee.morphTargetsCount!==ie||ee.numLightProbeGrids!==rr(v.state.lightProbeGridArray)?De=!0:(ee.outputColorSpace!==be||ee.toneMapping!==z)&&(st=!0):(De=!0,ee.__version=X.version);let je=ee.currentProgram;(De===!0||st===!0)&&(je=st===!0?fi(X,B,$,be,z):di(X,B,$),O&&X.isNodeMaterial&&O.onUpdateProgram(X,je,ee));let wt=!1,yt=!1,Qe=!1;const Ke=je.getUniforms(),bt=ee.uniforms;if(re.useProgram(je.program)&&(wt=!0,yt=!0,Qe=!0),X.id!==G&&(G=X.id,yt=!0),wt||Y!==T){re.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ke.setValue(k,"projectionMatrix",T.projectionMatrix),Ke.setValue(k,"viewMatrix",T.matrixWorldInverse);const Bt=Ke.map.cameraPosition;Bt!==void 0&&Bt.setValue(k,ct.setFromMatrixPosition(T.matrixWorld)),mt.logarithmicDepthBuffer&&Ke.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ke.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,yt=!0,Qe=!0)}if(ee.needsLights&&(Ge.state.sunShadowMap.length>0&&Ke.setValue(k,"sunShadowMap",Ge.state.sunShadowMap,ye),Ge.state.directionalShadowMap.length>0&&Ke.setValue(k,"directionalShadowMap",Ge.state.directionalShadowMap,ye),Ge.state.spotShadowMap.length>0&&Ke.setValue(k,"spotShadowMap",Ge.state.spotShadowMap,ye),Ge.state.pointShadowMap.length>0&&Ke.setValue(k,"pointShadowMap",Ge.state.pointShadowMap,ye)),$.isSkinnedMesh){Ke.setOptional(k,$,"bindMatrix"),Ke.setOptional(k,$,"bindMatrixInverse");const ft=$.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),Ke.setValue(k,"boneTexture",ft.boneTexture,ye))}$.isBatchedMesh&&(Ke.setOptional(k,$,"batchingTexture"),Ke.setValue(k,"batchingTexture",$._matricesTexture,ye),Ke.setOptional(k,$,"batchingIdTexture"),Ke.setValue(k,"batchingIdTexture",$._indirectTexture,ye),Ke.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&Ke.setValue(k,"batchingColorTexture",$._colorsTexture,ye));const Dt=Z.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&N.update($,Z,je),(yt||ee.receiveShadow!==$.receiveShadow)&&(ee.receiveShadow=$.receiveShadow,Ke.setValue(k,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(bt.envMapIntensity.value=B.environmentIntensity),bt.dfgLUT!==void 0&&(bt.dfgLUT.value=eA()),yt){if(Ke.setValue(k,"toneMappingExposure",C.toneMappingExposure),ee.needsLights&&rn(bt,Qe),Ee&&X.fog===!0&&_e.refreshFogUniforms(bt,Ee),_e.refreshMaterialUniforms(bt,X,ce,xe,v.state.transmissionRenderTarget[T.id]),ee.needsLights&&ee.numLightProbeGrids>0){const ft=M;let Bt=0;for(const Cn of v.state.lightProbeGridArray)Cn.texture!==null&&(ft.textures[Bt]=Cn.texture,ft.min[Bt]=Cn.boundingBox.min,ft.max[Bt]=Cn.boundingBox.max,ft.resolution[Bt]=Cn.resolution,ft.intensity[Bt]=Cn.intensity,Bt++);for(const Cn in ft)ft[Cn].length=Bt;bt.probesSH.value=ft.textures,bt.probesMin.value=ft.min,bt.probesMax.value=ft.max,bt.probesResolution.value=ft.resolution,bt.probesIntensity.value=ft.intensity}ca.upload(k,oo(ee),bt,ye)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ca.upload(k,oo(ee),bt,ye),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ke.setValue(k,"center",$.center),Ke.setValue(k,"modelViewMatrix",$.modelViewMatrix),Ke.setValue(k,"normalMatrix",$.normalMatrix),Ke.setValue(k,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){const ft=X.uniformsGroups;for(let Bt=0,Cn=ft.length;Bt<Cn;Bt++){const $u=ft[Bt];we.update($u,je),we.bind($u,je)}}return je}function rn(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function lo(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,B,Z){const X=me.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),me.get(T.texture).__webglTexture=B,me.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const Z=me.get(T);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Z=0){W=T,U=B,F=Z;let X=null,$=!1,Ee=!1;if(T){const be=me.get(T);if(be.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),se.copy(T.viewport),ne.copy(T.scissor),Pe=T.scissorTest,re.viewport(se),re.scissor(ne),re.setScissorTest(Pe),G=-1;return}else if(be.__webglFramebuffer===void 0)ye.setupRenderTarget(T);else if(be.__hasExternalTextures)ye.rebindTextures(T,me.get(T.texture).__webglTexture,me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const $e=T.depthTexture;if(be.__boundDepthTexture!==$e){if($e!==null&&me.has($e)&&(T.width!==$e.image.width||T.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(T)}}const Ae=T.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Ee=!0);const Ve=me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[B])?X=Ve[B][Z]:X=Ve[B],$=!0):T.samples>0&&ye.useMultisampledRTT(T)===!1?X=me.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?X=Ve[Z]:X=Ve,se.copy(T.viewport),ne.copy(T.scissor),Pe=T.scissorTest}else se.copy(Be).multiplyScalar(ce).round(),ne.copy(Ne).multiplyScalar(ce).round(),Pe=Le;if(Z!==0&&(X=P),re.bindFramebuffer(k.FRAMEBUFFER,X)&&re.drawBuffers(T,X),re.viewport(se),re.scissor(ne),re.setScissorTest(Pe),$){const be=me.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,Z)}else if(Ee){const be=B;for(let Ae=0;Ae<T.textures.length;Ae++){const Ve=me.get(T.textures[Ae]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ae,Ve.__webglTexture,Z,be)}}else if(T!==null&&Z!==0){const be=me.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,Z)}G=-1};function sr(T){const B=me.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=mt.textureFormatReadable(T.format),B.__typeReadable=mt.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Z,X,$,Ee,Fe,be=0){if(!(T&&T.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ae=Ae[Fe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){const Ve=re.getBoundFramebuffer(k.READ_FRAMEBUFFER);re.bindFramebuffer(k.READ_FRAMEBUFFER,Ae);try{const $e=T.textures[be],ot=$e.format,He=$e.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);const rt=sr($e);if(rt.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-X&&Z>=0&&Z<=T.height-$&&k.readPixels(B,Z,X,$,he.convert(ot),he.convert(He),Ee)}finally{re.bindFramebuffer(k.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,B,Z,X,$,Ee,Fe,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ae=Ae[Fe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(B>=0&&B<=T.width-X&&Z>=0&&Z<=T.height-$){const Ve=re.getBoundFramebuffer(k.READ_FRAMEBUFFER);re.bindFramebuffer(k.READ_FRAMEBUFFER,Ae);const $e=T.textures[be],ot=$e.format,He=$e.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);const rt=sr($e);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Pt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Pt),k.bufferData(k.PIXEL_PACK_BUFFER,Ee.byteLength,k.STREAM_READ),k.readPixels(B,Z,X,$,he.convert(ot),he.convert(He),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(k.READ_FRAMEBUFFER,Ve);const z=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Fv(k,z,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Pt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ee),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Pt),k.deleteSync(z),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Z=0){const X=Math.pow(2,-Z),$=Math.floor(T.image.width*X),Ee=Math.floor(T.image.height*X),Fe=B!==null?B.x:0,be=B!==null?B.y:0;ye.setTexture2D(T,0),re.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Fe,be,$,Ee),re.unbindTexture()},this.copyTextureToTexture=function(T,B,Z=null,X=null,$=0,Ee=0){let Fe,be,Ae,Ve,$e,ot,He,rt,Pt;const z=T.isCompressedTexture?T.mipmaps[Ee]:T.image;if(Z!==null)Fe=Z.max.x-Z.min.x,be=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,Ve=Z.min.x,$e=Z.min.y,ot=Z.isBox3?Z.min.z:0;else{const Ke=Math.pow(2,-$);Fe=Math.floor(T.width*Ke),be=Math.floor(T.height*Ke),T.isDataArrayTexture?Ae=z.depth:T.isData3DTexture?Ae=Math.floor(z.depth*Ke):Ae=1,Ve=0,$e=0,ot=0}X!==null?(He=X.x,rt=X.y,Pt=X.z):(He=0,rt=0,Pt=0);const te=he.convert(B.format),ie=he.convert(B.type);let ee;B.isData3DTexture?(ye.setTexture3D(B,0),ee=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ye.setTexture2DArray(B,0),ee=k.TEXTURE_2D_ARRAY):(ye.setTexture2D(B,0),ee=k.TEXTURE_2D),re.activeTexture(k.TEXTURE0),re.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),re.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),re.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);const Ge=re.getParameter(k.UNPACK_ROW_LENGTH),De=re.getParameter(k.UNPACK_IMAGE_HEIGHT),st=re.getParameter(k.UNPACK_SKIP_PIXELS),je=re.getParameter(k.UNPACK_SKIP_ROWS),wt=re.getParameter(k.UNPACK_SKIP_IMAGES);re.pixelStorei(k.UNPACK_ROW_LENGTH,z.width),re.pixelStorei(k.UNPACK_IMAGE_HEIGHT,z.height),re.pixelStorei(k.UNPACK_SKIP_PIXELS,Ve),re.pixelStorei(k.UNPACK_SKIP_ROWS,$e),re.pixelStorei(k.UNPACK_SKIP_IMAGES,ot);const yt=T.isDataArrayTexture||T.isData3DTexture,Qe=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const Ke=me.get(T),bt=me.get(B),Dt=me.get(Ke.__renderTarget),ft=me.get(bt.__renderTarget);re.bindFramebuffer(k.READ_FRAMEBUFFER,Dt.__webglFramebuffer),re.bindFramebuffer(k.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Bt=0;Bt<Ae;Bt++)yt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,me.get(T).__webglTexture,$,ot+Bt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,me.get(B).__webglTexture,Ee,Pt+Bt)),k.blitFramebuffer(Ve,$e,Ve+Fe,$e+be,He,rt,He+Fe,rt+be,k.DEPTH_BUFFER_BIT,k.NEAREST);re.bindFramebuffer(k.READ_FRAMEBUFFER,null),re.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||me.has(T)){const Ke=me.get(T),bt=me.get(B);re.bindFramebuffer(k.READ_FRAMEBUFFER,D),re.bindFramebuffer(k.DRAW_FRAMEBUFFER,I);for(let Dt=0;Dt<Ae;Dt++)yt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.__webglTexture,$,ot+Dt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ke.__webglTexture,$),Qe?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bt.__webglTexture,Ee,Pt+Dt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bt.__webglTexture,Ee),$!==0?k.blitFramebuffer(Ve,$e,Ve+Fe,$e+be,He,rt,He+Fe,rt+be,k.COLOR_BUFFER_BIT,k.NEAREST):Qe?k.copyTexSubImage3D(ee,Ee,He,rt,Pt+Dt,Ve,$e,Fe,be):k.copyTexSubImage2D(ee,Ee,He,rt,Ve,$e,Fe,be);re.bindFramebuffer(k.READ_FRAMEBUFFER,null),re.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Qe?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(ee,Ee,He,rt,Pt,Fe,be,Ae,te,ie,z.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(ee,Ee,He,rt,Pt,z.width,z.height,Ae,te,z.data):k.texSubImage3D(ee,Ee,He,rt,Pt,Fe,be,Ae,te,ie,z):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ee,He,rt,Fe,be,te,ie,z.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ee,He,rt,z.width,z.height,te,z.data):k.texSubImage2D(k.TEXTURE_2D,Ee,He,rt,Fe,be,te,ie,z);re.pixelStorei(k.UNPACK_ROW_LENGTH,Ge),re.pixelStorei(k.UNPACK_IMAGE_HEIGHT,De),re.pixelStorei(k.UNPACK_SKIP_PIXELS,st),re.pixelStorei(k.UNPACK_SKIP_ROWS,je),re.pixelStorei(k.UNPACK_SKIP_IMAGES,wt),Ee===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(ee),re.unbindTexture()},this.initRenderTarget=function(T){me.get(T).__webglFramebuffer===void 0&&ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ye.setTextureCube(T,0):T.isData3DTexture?ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ye.setTexture2DArray(T,0):ye.setTexture2D(T,0),re.unbindTexture()},this.resetState=function(){U=0,F=0,W=null,re.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),n.unpackColorSpace=_t._getUnpackColorSpace()}}const Jd={type:"change"},Bu={type:"start"},Hm={type:"end"},$o=new pm,Qd=new Qn,nA=Math.cos(70*Hv.DEG2RAD),zt=new H,on=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zl=1e-6;class iA extends iE{constructor(e,n=null){super(e,n),this.state=vt.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zr.ROTATE,MIDDLE:zr.DOLLY,RIGHT:zr.PAN},this.touches={ONE:Nr.ROTATE,TWO:Nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new ci,this._lastTargetPosition=new H,this._quat=new ci().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cd,this._sphericalDelta=new Cd,this._scale=1,this._panOffset=new H,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new H,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sA.bind(this),this._onPointerDown=rA.bind(this),this._onPointerUp=oA.bind(this),this._onContextMenu=fA.bind(this),this._onMouseWheel=cA.bind(this),this._onKeyDown=uA.bind(this),this._onTouchStart=hA.bind(this),this._onTouchMove=dA.bind(this),this._onMouseDown=aA.bind(this),this._onMouseMove=lA.bind(this),this._interceptControlDown=pA.bind(this),this._interceptControlUp=mA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Jd),this.update(),this.state=vt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;zt.copy(n).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=on:i>Math.PI&&(i-=on),r<-Math.PI?r+=on:r>Math.PI&&(r-=on),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),n.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=zt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):($o.origin.copy(this.object.position),$o.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($o.direction))<nA?this.object.lookAt(this.target):(Qd.setFromNormalAndCoplanarPoint(this.object.up,this.target),$o.intersectPlane(Qd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>zl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zl||this._lastTargetPosition.distanceToSquared(this.target)>zl?(this.dispatchEvent(Jd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?on/60*this.autoRotateSpeed*e:on/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){zt.setFromMatrixColumn(n,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,n){this.screenSpacePanning===!0?zt.setFromMatrixColumn(n,1):(zt.setFromMatrixColumn(n,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;zt.copy(r).sub(this.target);let s=zt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(on*this._rotateDelta.x/n.clientHeight),this._rotateUp(on*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(on*this._rotateDelta.x/n.clientHeight),this._rotateUp(on*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+n.x)*.5,a=(e.pageY+n.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Oe,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function rA(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function sA(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function oA(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hm),this.state=vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function aA(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case zr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=vt.DOLLY;break;case zr.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=vt.ROTATE}break;case zr.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(Bu)}function lA(t){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function cA(t){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(t.preventDefault(),this.dispatchEvent(Bu),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Hm))}function uA(t){this.enabled!==!1&&this._handleKeyDown(t)}function hA(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Nr.ROTATE:if(this.enableRotate===!1){this.state=vt.NONE;break}this._handleTouchStartRotate(t),this.state=vt.TOUCH_ROTATE;break;case Nr.PAN:if(this.enablePan===!1){this.state=vt.NONE;break}this._handleTouchStartPan(t),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case Nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=vt.TOUCH_DOLLY_PAN;break;case Nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(Bu)}function dA(t){switch(this._trackPointer(t),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=vt.NONE}}function fA(t){this.enabled!==!1&&t.preventDefault()}function pA(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mA(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gA(){const t=document.createElement("canvas"),e=t.getContext("2d"),n=new la(t);n.colorSpace=tn,n.anisotropy=4;const i=new an(new ri(1,1),new Or({map:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));i.renderOrder=5e3,i.frustumCulled=!1,i.visible=!1;let r=.2,s=1,o=1/0,a=!1;const l=new H,c=new H,u="600 44px Manrope, system-ui, sans-serif",d=62,h=44;function f(x,m,g=1/0){if(!x){i.visible=!1;return}const y=x.split(`
`).flatMap(b=>{const v=b.length>44?b.indexOf(" ",b.length/2):-1;return v<0?[b]:[b.slice(0,v),b.slice(v+1)]});e.font=u;const S=Math.ceil(Math.max(...y.map(b=>e.measureText(b).width)))+h*2+36,M=y.length*d+h;(t.width!==S||t.height!==M)&&(t.width=S,t.height=M,n.dispose()),e.clearRect(0,0,S,M),e.font=u,e.textBaseline="middle",e.fillStyle="rgba(38, 38, 42, 0.92)",e.beginPath(),e.roundRect(0,0,S,M,Math.min(M/2,56)),e.fill(),e.fillStyle="#9a0ff9",e.beginPath(),e.arc(h+6,M/2,9,0,7),e.fill(),e.fillStyle="#fff",y.forEach((b,v)=>e.fillText(b,h+36,h/2+d*(v+.5)+2)),n.needsUpdate=!0,r=M/S,s=S/1e3,o=m+g*1e3,i.visible=a=!0}function p(x,m,g){if(!i.visible)return;if(g>o){i.visible=!1;return}x.getWorldPosition(c),m?l.copy(m):(x.getWorldDirection(l),l.y=Math.max(-.5,Math.min(.1,l.y))-.18,l.normalize().multiplyScalar(1.1).add(c)),a||i.position.distanceTo(l)>2?(i.position.copy(l),a=!1):i.position.lerp(l,m?.25:.06);const y=.74*s*Math.max(.5,i.position.distanceTo(c));i.scale.set(y,y*r,1),i.lookAt(c)}return{mesh:i,say:f,follow:p,showing:()=>i.visible}}const ef=new WeakMap;function _A(t){let e=ef.get(t);if(e!==void 0)return e;e=0;const n=t.box.x+t.box.w/2,i=t.box.y+t.box.h*.75;for(const r of t.layers){if(r.y+r.h<i)continue;const s=document.createElement("canvas"),o=s.width=96,a=s.height=96,l=s.getContext("2d",{willReadFrequently:!0});l.drawImage(r.canvas,0,0,o,a);const c=l.getImageData(0,0,o,a).data;for(let u=0;u<o*a;u++)c[u*4+3]>60&&r.y+(Math.floor(u/o)+.5)/a*r.h>i&&(e=Math.max(e,Math.abs(r.x+(u%o+.5)/o*r.w-n)))}return ef.set(t,e),e}function xA(t,e,n){const i=e/Math.max(t.box.w,t.box.h),r=t.layers.map(c=>c.index),s=Math.min(...r),o=Math.max(...r)-s,a=o?n*e:0;return{planes:t.layers.map((c,u)=>({layer:u,cx:(c.x+c.w/2-t.box.x-t.box.w/2)*i,cy:(t.box.y+t.box.h-c.y-c.h/2)*i,z:o?((c.index-s)/o-.5)*a:0,w:c.w*i,h:c.h*i})),width:t.box.w*i,height:t.box.h*i,depth:a,foot:_A(t)*i}}const yA=t=>new ui({uniforms:{map:{value:t},grunge:{value:null},level:{value:0},place:{value:new Je}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D map, grunge; uniform float level; uniform mat3 place; varying vec2 vUv;
		void main(){
			vec4 c = texture2D(map, vUv); if (c.a < 0.004) discard;
			vec4 g = texture2D(grunge, (place * vec3(vUv, 1.0)).xy);
			vec3 b = c.rgb / c.a, o = mix(2.0 * b * g.rgb, 1.0 - 2.0 * (1.0 - b) * (1.0 - g.rgb), step(0.5, b));
			gl_FragColor = vec4(mix(b, o, level * g.a) * c.a, c.a);
		}`,side:xn,transparent:!0,depthWrite:!1,blending:zp,blendSrc:Hp,blendDst:Su,premultipliedAlpha:!0}),MA=4,vA=1.4;function SA(t,e,n){const i=new tA({canvas:t,antialias:!0,alpha:!0});i.setPixelRatio(Math.min(2,devicePixelRatio)),i.xr.enabled=!0;const r=new tS,s=new Tn(32,1,.01,60),o=new iA(s,t);o.enableDamping=!0,o.enablePan=!1,o.addEventListener("change",()=>{a&&n.framed(!0)});let a=!1;o.addEventListener("start",()=>{a=!0}),o.addEventListener("end",()=>{a=!1});const l=new wn,c=new wn;l.add(c),r.add(l);const u=new an(new ri(1,1),new Or({transparent:!0,depthWrite:!1,toneMapped:!1}));u.rotation.x=-Math.PI/2,u.position.y=.001,u.renderOrder=-1e3,l.add(u);const d=new an(new ri(40,40).rotateX(-Math.PI/2),new ui({transparent:!0,depthWrite:!1,uniforms:{ink:{value:new xt(0)},reach:{value:1},foot:{value:1}},vertexShader:"varying vec2 at; void main() { at = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 at; uniform vec3 ink; uniform float reach, foot;
			void main() {
				vec2 px = fwidth(at), d = (fract(at / .05 + .5) - .5) * .05; float r = length(d / max(vec2(.0012), px * .75));      // never thinner than a pixel and a half
				float a = (1. - smoothstep(.65, 1.25, r)) * .3 * smoothstep(foot * .75, foot * 1.9, gl_FragCoord.y) * (1. - smoothstep(reach * .35, reach, length(at))) * smoothstep(.45, .15, max(px.x, px.y) / .02);
				gl_FragColor = vec4(ink, a);
			}`}));d.renderOrder=-2e3,r.add(d);const h=z=>{d.material.uniforms.ink.value.set(z?16777215:2762291)};let f=null,p=null,x=.45,m=.5;const g=[];let y={grunge:!1,wiggle:!1,particles:!1,shadow:!0,marks:!0},S=null,M=[],b=0,v=null;const _=new wn;c.add(_);const w=[];function A(z,te,ie){if(y=z,S=te,ie&&!v){const ee=new la(ie.picture);ee.colorSpace=On,ee.flipY=!1,ee.wrapS=ee.wrapT=Ma,v={texture:ee,width:ie.picture.width,height:ie.picture.height}}C(),W(384),q()}function C(){for(const z of w)_.remove(z),z.geometry.dispose(),z.material.dispose();if(w.length=0,M=[],!(!y.particles||!S||!p||!f)){M=Tp(p,S.motes,Rp(S.motes));for(const z of M){const te=new Ou(new Sm(z.outline.map(([ee,Ge])=>new Oe(ee*z.r,Ge*z.r)))),ie=new an(te,new Or({color:new xt(z.grey,z.grey,z.grey),side:xn,toneMapped:!1,transparent:!0}));ie.position.z=z.z,_.add(ie),w.push(ie)}}}const L=new Je,O=new Je,P=new Je;function D(z){if(b=z,!f||!p)return;const te=Math.max(p.width,p.height),ie=Math.floor(z*kr),ee=Math.floor(z/Rs);p.planes.forEach((Ge,De)=>{const st=f.layers[De],je=y.wiggle?bp(st.index,ie):null,wt=g[De].material.uniforms;if(g[De].position.set(Ge.cx+(je?je.x*te:0),Ge.cy+(je?je.y*te:0),Ge.z),wt.level.value=y.grunge&&v&&S?S.grunge:0,wt.level.value&&v){const[yt,Qe,Ke,bt,Dt,ft]=wp(f.box,v,st.index,ee);O.set(st.w,0,st.x,0,-st.h,st.y+st.h,0,0,1),L.set(yt,Ke,Dt,Qe,bt,ft,0,0,1).invert(),P.set(1/v.width,0,.5,0,1/v.height,.5,0,0,1),wt.place.value.copy(P).multiply(L).multiply(O),wt.grunge.value=v.texture}}),M.forEach((Ge,De)=>{const st=Ap(Ge,z%dn);w[De].position.set(st.x,st.y,Ge.z),w[De].scale.setScalar(st.size)})}let I=xu(20),U=I;function F(z){I=U=z,W(384)}function W(z){if(u.visible=y.shadow&&ke!=="vr",!f||!p||!u.visible)return;const te=Ip(f,p,z,U),ie=u.material;ie.map&&($t(ie.map.image),ie.map.dispose()),ie.map=new la(te.canvas),ie.needsUpdate=!0,u.scale.set(te.w,te.d,1),u.position.set(te.x+te.w/2,.001,te.z+te.d/2)}const G=new wn,Y=new wn;l.add(G);const se=Object.fromEntries(Object.keys(Ar).map(z=>[z,new Or({color:new xt().setRGB(Ar[z][0]/255,Ar[z][1]/255,Ar[z][2]/255,tn),toneMapped:!1,side:xn})])),ne=new an(new ri(1,1).rotateX(-Math.PI/2),new Or({transparent:!0,depthWrite:!1,toneMapped:!1}));new eE().load(Pp,z=>{z.colorSpace=tn,z.anisotropy=8,ne.material.map=z,ne.material.needsUpdate=!0}),ne.renderOrder=-999;function Pe(z,te){for(const ie of[...z.children])z.remove(ie),ie!==ne&&ie.geometry.dispose();for(const ie of Object.keys(Ar)){const ee=[];for(const De of te)if(De.ink===ie)for(let st=1;st<De.at.length-1;st++)for(const je of[De.at[0],De.at[st],De.at[st+1]])ee.push(je[0],0,je[1]+(De.z??0));const Ge=new an(new hi().setAttribute("position",new fn(ee,3)),se[ie]);Ge.name=ie,Ge.position.y=Qo[ie],Ge.frustumCulled=!1,z.add(Ge)}}function q(){if(G.visible=y.marks&&ke!=="vr",!p||!G.visible)return;const z=Mu(p),te=Math.min(...p.planes.map(ie=>ie.z));Pe(G,[...z.front,...z.back.map(ie=>({...ie,z:te})),...p.planes.flatMap(ie=>z.tick.map(ee=>({...ee,z:ie.z})))]),ne.scale.set(z.stamp.w,1,z.stamp.h),ne.position.set(z.stamp.x,.0012,z.stamp.z),ne.rotation.y=z.stamp.turn,G.add(ne)}let ue=-10;function de(z){const te=Math.floor(z*kr),ie=(p?Math.max(p.width,p.height):.45)*.012,ee=Math.floor((z-ue)*12),Ge=Y.getObjectByName("Rosa"),De=G.getObjectByName("Rosa");if(Ge&&Ge.position.set(Math.sin(te*2.4)*ie,Qo.Rosa,Math.cos(te*1.7)*ie),De){const st=ee>=0&&ee<5?[1,.7,-.25,.1,0][ee]:0;De.position.set(st*ie,Qo.Rosa,st*ie*.7)}}let xe=!1,ce=0;function ge(z,te=!1){f&&(p=xA(f,z,m),p.planes.forEach((ie,ee)=>{g[ee].position.set(ie.cx,ie.cy,ie.z),g[ee].scale.set(ie.w,ie.h,1)}),q(),te?xe=!0:(W(384),C()),D(b))}const Se=new H;let Be=1;const Ne=()=>t.clientHeight<480?{top:56,bottom:108}:t.clientWidth<600?{top:118,bottom:146}:{top:66,bottom:146};function Le(z=!1){if(!p)return;const{top:te,bottom:ie}=Ne(),ee=Math.tan(s.fov*Math.PI/360),Ge=Math.max(.3,1-(te+ie)/t.clientHeight),De=y.marks,st=p.width+p.depth*.35,je=p.height*(De?1.1:1)+p.depth*.2,wt=t.clientHeight<480?.8:.62,yt=wt+(1-wt)*Math.min(1,Math.max(0,Math.log10(x/.15))),Qe=(Math.max(je/(ee*Ge),st/(ee*s.aspect*.9))/2+p.depth/2)/yt,Ke=p.height*(De?.44:.5);z?Se.copy(s.position).sub(o.target).multiplyScalar(Qe/Be):Se.set(Qe*.3,Qe*(De?.3:.12),Qe*.93),Be=Qe,d.material.uniforms.reach.value=Qe*.8,z||n.framed(!1),o.target.set(0,Ke,0),s.position.copy(o.target).add(Se),o.minDistance=Qe*.25,o.maxDistance=Qe*2.5,o.update()}function Ce(z){for(const te of g)c.remove(te),te.geometry.dispose(),te.material.uniforms.map.value.dispose(),te.material.dispose();g.length=0,f=z;for(const te of z.layers){const ie=new la(te.canvas);ie.colorSpace=On,ie.premultiplyAlpha=!0,ie.anisotropy=8,ie.generateMipmaps=!0,ie.minFilter=ji;const ee=new an(new ri(1,1),yA(ie));ee.frustumCulled=!1,g.push(ee),c.add(ee)}ge(x),Le()}let qe=m;function tt(z,te){x=z,m=qe=te,ge(x),i.xr.isPresenting||Le(!0)}function ht(z){c.updateWorldMatrix(!0,!1);const te=c.worldToLocal(Se.copy(z)).z;for(const ie of g)ie.renderOrder=-Math.abs(ie.position.z-te);for(const ie of w)ie.renderOrder=-Math.abs(ie.position.z-te)}let ke=null,ct=null,it=null,Ye=!1,ut=!1,Ct=!1,k=!1;const gt=new wn,dt=new wn;gt.add(Y,dt),Pe(dt,yu(0,0,.012,.0012)),gt.matrixAutoUpdate=!1,gt.visible=!1,r.add(gt);async function mt(z){const te=z==="ar"?await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["local-floor"],optionalFeatures:["hit-test","dom-overlay","anchors","light-estimation"],domOverlay:{root:e}}):await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]});ke=z,Ye=ut=he=!1,ct=it=null,Ct=!1,k=!1,Wn=rn=mn=null,sr=0,ve=we=We=0,Ie.length=0,le=0,K=.5,ae=!1,fi=0,z==="ar"&&te.requestLightProbe?.().then(ie=>{Wn=ie}).catch(()=>{}),i.xr.setReferenceSpaceType("local-floor"),te.addEventListener("select",()=>{ke!=="ar"||!ut||re.moved||Ye&&!k||(he=!0)}),te.addEventListener("end",()=>{ke=null,ct?.cancel?.(),it?.cancel?.(),ct=it=null,mn=null,Wn=null,U=I,gt.visible=!1,l.position.set(0,0,0),l.rotation.set(0,0,0),l.scale.setScalar(1),l.visible=!0,d.visible=!0,Te.mesh.visible=!1,r.background=null,m=qe,ge(x),Ve(),Le(),n.session(null)}),z==="ar"?(l.visible=!1,Pe(Y,HM(p)),ze=!te.domOverlayState,Ze=null,St(ze?"lookFar":"look")):(ge(MA),l.position.set(0,0,-(p.depth/2+1.8)),r.background=new xt(f.dark?1052690:16316922)),d.visible=!1,z==="vr"&&(ze=!0,Ze=null,St("walk",12)),i.xr.setFoveation(0),await i.xr.setSession(te),n.session(z)}const re={moved:!1,since:0,stood:!1,x:0,y:0,gap:0,scale:1,angle:0},pe=new Map,me=new H,ye=new H,R=()=>{const[z,te]=[...pe.values()];return{gap:Math.hypot(z.x-te.x,z.y-te.y),angle:Math.atan2(te.y-z.y,te.x-z.x)}};function E(z,te){const ie=i.xr.getCamera().cameras[0]??i.xr.getCamera();ie.getWorldPosition(Se),ye.set(z/innerWidth*2-1,1-te/innerHeight*2,.5).unproject(ie).sub(Se).normalize();const ee=(l.position.y-Se.y)/ye.y;return ee>.1&&ee<6?(ye.multiplyScalar(ee).add(Se),!0):!1}const V=z=>{re.x=z.x,re.y=z.y,E(z.x,z.y)&&me.copy(l.position).sub(ye)};e.addEventListener("pointerdown",z=>{z.target.closest("button, label")||(pe.size||(re.moved=!1,re.since=z.timeStamp,re.stood=Ye,Ye||(re.x=z.clientX,re.y=z.clientY)),pe.set(z.pointerId,{x:z.clientX,y:z.clientY}),Ye&&(pe.size===1&&V({x:z.clientX,y:z.clientY}),pe.size===2&&(Object.assign(re,R()),re.scale=l.scale.x,re.moved=!0)))}),e.addEventListener("pointermove",z=>{if(!(!pe.has(z.pointerId)||!Ye))if(pe.set(z.pointerId,{x:z.clientX,y:z.clientY}),pe.size===2){const te=R(),ie=te.angle-re.angle;re.angle=te.angle,l.rotation.y-=Math.atan2(Math.sin(ie),Math.cos(ie)),l.scale.setScalar(Math.min(12,Math.max(.1,re.scale*te.gap/re.gap))),n.resized()}else pe.size===1&&(re.moved||Math.hypot(z.clientX-re.x,z.clientY-re.y)>10)&&(re.moved=!0,E(z.clientX,z.clientY)&&(rr(),l.position.set(ye.x+me.x,l.position.y,ye.z+me.z)))});const oe={size:z=>l.scale.setScalar(z/x),sizeNow:()=>x*l.scale.x,spread:z=>{m=z,ge(x,!0)},spreadNow:()=>m},Q=z=>{z.type==="pointerup"&&pe.size===1&&pe.has(z.pointerId)&&re.stood&&Ye&&!re.moved&&z.timeStamp-re.since<350&&n.tapped(),pe.delete(z.pointerId);const te=[...pe.values()][0];te&&Ye?V(te):Vn&&(Di=!0)};e.addEventListener("pointerup",Q),e.addEventListener("pointercancel",Q),e.addEventListener("beforexrselect",z=>{z.target.closest("button, label")&&z.preventDefault()});const _e=new It,Me=new H,J=new H,j=new H,fe=new H,Ie=[];let N="-",K=.5,ae=!1,he=!1,ve=0,we=0,We=0,le=0,Ze=null,ze=!1;const Te=gA(),nt=new H;r.add(Te.mesh);const St=(z,te)=>{if(z===Ze)return;Ze=z;const ie=n.hint(z);ze&&Te.say(ie,ot,te)},Zt=(z,te)=>z?.getPose(te)?.transform??null;function io(z,te,ie){const ee=z.session,Ge=[...ee.inputSources].filter(je=>je.targetRayMode==="tracked-pointer"),De=Ge.find(je=>je.handedness==="right")??Ge[0];if(De&&!k&&(k=!0,Ct=!1,ct?.cancel?.(),it?.cancel?.(),ct=it=null),!Ct){Ct=!0;const je=De?Promise.resolve(De.targetRaySpace):ee.requestReferenceSpace("viewer"),wt=k,yt=Qe=>Ke=>{wt===k&&ke==="ar"?Qe(Ke??null):Ke?.cancel?.()};je.then(Qe=>ee.requestHitTestSource?.({space:Qe})).then(yt(Qe=>{ct=Qe})).catch(()=>{}),k||je.then(Qe=>ee.requestHitTestSource?.({space:Qe,entityTypes:["point"]})).then(yt(Qe=>{it=Qe})).catch(()=>{})}let st=null;if(k){st=(ct&&z.getHitTestResults(ct)[0])??null;const je=Zt(st??void 0,te)?.position,wt=je?null:De&&z.getPose(De.targetRaySpace,te);if(ut=!!je,je&&fe.set(je.x,je.y,je.z),wt){_e.fromArray(wt.transform.matrix),Me.setFromMatrixPosition(_e),J.set(0,0,-1).transformDirection(_e);const yt=(.75-Me.y)/J.y;yt>.1&&yt<4&&(ut=!0,fe.copy(Me).addScaledVector(J,yt))}}else if(!Ye){le||=ie,i.xr.getCamera().getWorldPosition(Se);const je=ct&&z.getHitTestResults(ct).find(ft=>(Zt(ft,te)?.matrix[5]??0)>.9),wt=it&&z.getHitTestResults(it)[0],yt=Zt(je??void 0,te)?.position,Qe=Zt(wt??void 0,te)?.position,Ke=yt?Math.hypot(yt.x-Se.x,yt.y-Se.y,yt.z-Se.z):0,bt=Qe?Math.hypot(Qe.x-Se.x,Qe.y-Se.y,Qe.z-Se.z):0;We=yt&&!Qe?We+1:0,K+=((Qe?1:0)-K)*.04,Qe&&(Ie.push(new H(Qe.x,Qe.y,Qe.z)),Ie.length>12&&Ie.shift());let Dt=!1;if(yt&&Ke<4&&(Qe?Ke-bt<.04+bt*.06:We>20))Dt=!0,N="plano",st=je,j.set(yt.x,yt.y,yt.z);else if(Qe&&bt<3&&ie-le>3500&&Ie.length===12){j.set(0,0,0);for(const ft of Ie)j.addScaledVector(ft,1/12);Ie.every(ft=>Math.abs(ft.y-j.y)<.02&&ft.distanceTo(j)<.08)&&(Dt=!0,N="puntos",st=wt)}ve=Dt?ve+1:0,we=Dt?0:we+1,Dt&&fe.lerp(j,!ut||fe.distanceTo(j)>.25?1:.35),ut=ut?we<8:ve>3,ae=it?K<(ae?.35:.2):!1,Ye||St(ut?ae?"plain":"tap":ie-le>7e3?"help":"look")}k&&!Ye&&St(ut?"tapFar":"lookFar"),he&&(ut&&(st||k)?(he=!1,ro(z,te,st)):ut||(he=!1)),gt.matrix.makeTranslation(fe),gt.visible=ut&&(!Ye||k),Y.visible=!Ye,dt.visible=Ye,!Ye&&ut&&X()}let mn=null,Ii=0,ir=0;const os=new H,Mn=new H,as=z=>Math.atan2(2*(z.w*z.y+z.x*z.z),1-2*(z.y*z.y+z.x*z.x));function ro(z,te,ie){l.position.copy(fe),Ye||(i.xr.getCamera().getWorldPosition(Se),l.rotation.y=Math.atan2(Se.x-fe.x,Se.z-fe.z),ue=b),Ye=!0,l.visible=!0,n.resized(),k?(Ze=null,St("onFar",14)):St("on"),di(z,te,ie)}function so(){rr(),Vn=Di=Ye=ut=he=!1,ve=we=We=0,Ie.length=0,le=0,l.visible=!1,St("look")}let Vn=!1,Di=!1;function rr(){Vn=!0,ir++,mn?.delete(),mn=null}function di(z,te,ie){rr(),Vn=Di=!1;const ee=ir,{x:Ge,y:De,z:st}=l.position;(ie?.createAnchor&&!(ae&&z.createAnchor)?ie.createAnchor():z.createAnchor?.(new XRRigidTransform({x:Ge,y:De,z:st}),te))?.then(wt=>{if(ee!==ir||ke!=="ar"){wt?.delete();return}mn=wt??null,Ii=NaN}).catch(()=>{})}let fi=0;function oo(z){k||!Ye||(fi=!z||z.emulatedPosition?Math.min(30,fi+1):Math.max(0,fi-1),fi>20?St("adrift"):fi===0&&Ze==="adrift"&&St("on"))}function ao(z,te){Di&&di(z,te,null);const ie=mn&&z.getPose(mn.anchorSpace,te);if(!ie)return;const ee=ie.transform.position,Ge=as(ie.transform.orientation);Number.isNaN(Ii)||(l.rotation.y+=Math.atan2(Math.sin(Ge-Ii),Math.cos(Ge-Ii))),Ii=Ge,os.set(ee.x,ee.y,ee.z),Mn.copy(os).sub(l.position);const De=Mn.length();De<.004||l.position.addScaledVector(Mn,De>.1?1:.12)}let Wn=null,rn=null,lo=0,sr=0;const T=new H,B=new ci;function Z(z,te,ie){if(!Ye||ie-lo<400)return;lo=ie,sr||=ie,ie-sr>2500&&(Wn=null);const ee=Wn&&z.getLightEstimate?.(Wn),Ge=ee&&z.getPose(Wn.probeSpace,te),De=ee?.primaryLightIntensity;if(ee&&Ge&&De&&Math.max(De.x,De.y,De.z)>0){const Qe=Ge.transform.orientation;T.copy(ee.primaryLightDirection).applyQuaternion(B.set(Qe.x,Qe.y,Qe.z,Qe.w)).normalize();const Ke=Math.hypot(T.x,T.z);if(Ke>.05){const bt=Math.min(.8,Math.max(.15,Ke/Math.max(.2,T.y))),Dt=-T.x/Ke*bt,ft=-T.z/Ke*bt;rn=rn?{x:rn.x+(Dt-rn.x)*.3,z:rn.z+(ft-rn.z)*.3}:{x:Dt,z:ft}}}if(!rn)return;const st=l.rotation.y,je=Math.cos(st),wt=Math.sin(st),yt={x:rn.x*je-rn.z*wt,z:rn.x*wt+rn.z*je};Math.hypot(yt.x-U.x,yt.z-U.z)>.04&&(U=yt,W(192))}function X(){i.xr.getCamera().getWorldPosition(Se),Y.rotation.y=Math.atan2(Se.x-fe.x,Se.z-fe.z)}function $(z){for(const te of i.xr.getSession()?.inputSources??[]){const ie=te.gamepad?.axes;if(!ie)continue;const ee=ie[2]??0,Ge=ie[3]??0;if(te.handedness==="left"){Math.abs(Ge)>.2&&(oe.spread(Math.min(3,Math.max(0,m-Ge*z*.8))),n.resized());continue}Math.abs(ee)>.2&&Math.abs(ee)>Math.abs(Ge)?l.rotation.y+=ee*z*1.5:Math.abs(Ge)>.2&&(l.scale.setScalar(Math.min(12,Math.max(.1,l.scale.x*Math.exp(-Ge*z)))),n.resized())}}const Ee=new H,Fe=new H;function be(z){for(const te of i.xr.getSession()?.inputSources??[]){const ie=te.gamepad?.axes;if(!ie)continue;const ee=ie[2]??ie[0]??0,Ge=ie[3]??ie[1]??0;if(te.handedness==="right"){Ae(Math.abs(ee)>.2?ee*z*1.2:0);continue}Math.hypot(ee,Ge)<.15||(i.xr.getCamera().getWorldDirection(Fe),Fe.y=0,Fe.normalize(),Ee.set(-Fe.z,0,Fe.x).multiplyScalar(ee).addScaledVector(Fe,-Ge).multiplyScalar(vA*z),l.position.sub(Ee))}}function Ae(z){z&&(i.xr.getCamera().getWorldPosition(Se),l.position.sub(Se).applyAxisAngle(Hn.DEFAULT_UP,z).add(Se),l.position.y=0,l.rotation.y+=z)}function Ve(){if(i.xr.isPresenting)return;const z=t.clientWidth,te=t.clientHeight;if(!z||!te)return;i.setSize(z,te,!1),s.aspect=z/te;const{top:ie,bottom:ee}=Ne();s.setViewOffset(z,te,0,(ee-ie)/2,z,te),d.material.uniforms.foot.value=ee*i.getPixelRatio()}new ResizeObserver(()=>{Ve(),i.xr.isPresenting||Le()}).observe(t);const $e=new H;let ot=0,He=null;function rt(z=0,te){const ie=Math.min(.1,(z-ot)/1e3);if(ot=z,D(z/1e3),de(z/1e3),xe&&z-ce>160&&(xe=!1,ce=z,W(192)),te&&ke){const ee=i.xr.getReferenceSpace(),Ge=te.getViewerPose(ee);ke==="ar"&&(io(te,ee,z),oo(Ge),ao(te,ee),Z(te,ee,z),k&&Ye&&$(ie)),ke==="vr"&&be(ie),ze&&Te.follow(i.xr.getCamera(),ke==="vr"||!(ut||Ye)?null:Ye?nt.set(0,p.height+.1/l.scale.y,0).applyMatrix4(l.matrixWorld):nt.copy(fe).setY(fe.y+.16),z);for(const De of Ge?.views??[])De.recommendedViewportScale&&De.requestViewportScale?.(Math.max(.6,De.recommendedViewportScale));Ge&&ht($e.set(Ge.transform.position.x,Ge.transform.position.y,Ge.transform.position.z))}else o.update(),ht(s.position);i.render(r,s),He?.()}return i.setAnimationLoop(rt),Ve(),{state:()=>({found:ut,placed:Ye,anchored:!!mn,by:N,grain:K,said:Ze}),again:so,drop:()=>{he=!0},resetView:()=>Le(),setDark:h,board:Te,onFrame:z=>{He=z},setScene:Ce,setSize:tt,setFx:A,setLight:F,live:oe,animate:D,start:mt,stop:()=>i.xr.getSession()?.end(),layout:()=>p,camera:s,controls:o,meshes:g,diorama:l,draw:rt,renderer:i}}const EA={exit:"Salir",close:"Cerrar",open:"Abrir tu .dior",drawings:"Dibujo",previous:"Dibujo anterior",next:"Dibujo siguiente",reset:"Encuadre inicial",effects:"Efectos",dark:"Ver en oscuro",bright:"Ver en claro",more:"Más ajustes",grunge:"Grunge",particles:"Partículas",wiggle:"Stop Motion",shadow:"Sombra",marks:"Marcas",tiles:"Mando de capas",light:"Sombra",depth:"Separación",size:"Tamaño",table:"Ponerlo en la mesa",inside:"Entrar en el dibujo",here:"Ponerlo aquí",again:"Cambiar de sitio",preview:"Vista previa del diorama. Arrastra para rodearlo.",loading:"Preparando el diorama…",loadingLong:"Los dibujos con muchas capas tardan un poco más.",hintMouse:"Arrastra para rodearlo.",hintTouch:"Rodéalo con el dedo. Un toque esconde los controles.",hintApple:"En la mesa: pellizca para el tamaño y toca la pastilla para separar las capas.",hintHeadset:"Ponlo en tu mesa o métete dentro.",look:"Mueve el móvil despacio, apuntando a la mesa",help:"Si la mesa es lisa, pon debajo una revista o algo con dibujo",tap:"Toca la mesa para ponerlo",plain:"Mesa muy lisa: el dibujo bailará. Pon debajo una revista o algo con dibujo",adrift:"El móvil se ha perdido. Apunta a la mesa y a lo que tenga alrededor",on:"Un dedo lo mueve. Dos lo giran y cambian el tamaño. Un toque esconde los controles",lookFar:"Apunta a la mesa con el mando derecho",tapFar:"Aprieta el gatillo para ponerlo aquí",onFar:`Palanca derecha: girar y tamaño
Palanca izquierda: separar las capas
Gatillo: cambiar de sitio`,walk:`Palanca izquierda: andar
Palanca derecha: girar`,carryTitle:"Ponlo en tu mesa",carryText:"Escanea el código con la cámara del iPad o del móvil. Se abre este mismo dibujo.",carryOwn:"Escanea el código con la cámara del iPad o del móvil y abre allí tu .dior.",qr:"Código QR para abrir esta página en otro dispositivo",carryFoot:"Funciona en iPhone, iPad, Android con ARCore y gafas con WebXR.",safariTitle:"Ábrelo en Safari",safariText:"Esta ventana no deja usar la cámara para ponerlo en la mesa. Safari y Chrome sí.",safari:"Abrir en Safari",safariFoot:"Si el botón no te lleva, copia el enlace y pégalo en Safari.",copy:"Copiar enlace",copied:"Enlace copiado",keep:"Guardar el archivo",empty:"Este dibujo no tiene ninguna capa visible. Toca para cerrar este aviso.",broken:"No se pudo abrir el dibujo. Toca para cerrar este aviso.",tooBig:"El archivo supera los 50 MB. Toca para cerrar este aviso.",lightWay:"Hacia dónde cae la sombra",camera:"No se ha podido abrir la cámara. Comprueba que el navegador tiene permiso para usarla. Toca para cerrar este aviso.",unsafe:"Esta dirección no es segura (https) y el navegador no deja usar la cámara."},bA={exit:"Exit",close:"Close",open:"Open your .dior",drawings:"Drawing",previous:"Previous drawing",next:"Next drawing",reset:"Reset framing",effects:"Effects",dark:"View in dark",bright:"View in light",more:"More settings",grunge:"Grunge",particles:"Particles",wiggle:"Stop Motion",shadow:"Shadow",marks:"Marks",tiles:"Layer control",light:"Shadow",depth:"Spacing",size:"Size",table:"Put it on your table",inside:"Step inside",here:"Place it here",again:"Move it elsewhere",preview:"Preview of the diorama. Drag to look around it.",loading:"Preparing the diorama…",loadingLong:"Drawings with many layers take a little longer.",hintMouse:"Drag to look around it.",hintTouch:"Look around it with your finger. A tap hides the controls.",hintApple:"On the table: pinch to resize, tap the pill to spread the layers.",hintHeadset:"Put it on your table or step inside.",look:"Move your phone slowly, pointing at the table",help:"If the table is plain, put a magazine or something patterned under it",tap:"Tap the table to place it",plain:"Very plain table: the drawing will sway. Put a magazine or something patterned under it",adrift:"The phone has lost its place. Point at the table and what is around it",on:"One finger moves it. Two turn it and resize it. A tap hides the controls",lookFar:"Point at the table with the right controller",tapFar:"Pull the trigger to place it here",onFar:`Right stick: turn and resize
Left stick: spread the layers
Trigger: move it elsewhere`,walk:`Left stick: walk
Right stick: turn`,carryTitle:"Put it on your table",carryText:"Scan the code with your iPad or phone camera. It opens this same drawing.",carryOwn:"Scan the code with your iPad or phone camera and open your .dior there.",qr:"QR code to open this page on another device",carryFoot:"Works on iPhone, iPad, Android with ARCore and headsets with WebXR.",safariTitle:"Open it in Safari",safariText:"This window cannot use the camera to put it on the table. Safari and Chrome can.",safari:"Open in Safari",safariFoot:"If the button does nothing, copy the link and paste it in Safari.",copy:"Copy link",copied:"Link copied",keep:"Save the file",empty:"This drawing has no visible layers. Tap to close this message.",broken:"The drawing could not be opened. Tap to close this message.",tooBig:"The file is over 50 MB. Tap to close this message.",lightWay:"Where the shadow falls",camera:"The camera could not be opened. Check that the browser may use it. Tap to close this message.",unsafe:"This address is not secure (https) and the browser will not allow the camera."},wA=new URLSearchParams(location.search).get("lang")??navigator.language,Ha=/^(es|ca|gl|eu)/i.test(wA)?"es":"en",Vt=t=>(Ha==="es"?EA:bA)[t],tf=t=>t>=100?`${(t/100).toLocaleString(Ha,{minimumFractionDigits:2,maximumFractionDigits:2})} m`:`${Math.round(t)} cm`,Xe=t=>document.getElementById(t),TA=document.documentElement.style;for(const[t,e]of Object.entries({glass:Jt.viewer.glass,card:Jt.viewer.card,raised:Jt.viewer.raised,track:Jt.viewer.track,backdrop:Jt.viewer.backdrop,ink:Jt.viewer.ink,white:Jt.white,purple:Jt.purple,gleam:Jt.purpleLight,blur:ix.viewer,sheet:Jt.loader.paper,pink:Jt.loader.inkPink,blue:Jt.loader.inkBlue,yellow:Jt.loader.inkYellow}))TA.setProperty(`--${t}`,e);document.documentElement.lang=Ha;function AA(t=document){for(const e of t.querySelectorAll("[data-t]"))e.append(Vt(e.dataset.t));for(const e of t.querySelectorAll("[data-l]")){const n=Vt(e.dataset.l);e.setAttribute("aria-label",n),e.tagName!=="DIV"&&(e.title=n)}for(const e of t.querySelectorAll("[data-i]"))e.insertAdjacentHTML("afterbegin",Lp(e.dataset.i,e.classList.contains("round")?20:18))}const RA=t=>t.style.setProperty("--run",`${(Number(t.value)-Number(t.min))/(Number(t.max)-Number(t.min))*100}%`);function Gm(t,e,n){const i=r=>{e.hidden=!r,t.setAttribute("aria-expanded",String(r))};return t.onclick=()=>i(!!e.hidden),i}const Bi=Xe("espera");let nf=0,rf=0,Hl=0,sf=0;function Os(t){if(clearTimeout(nf),clearTimeout(rf),clearTimeout(Hl),t){if(!Bi.hidden&&!Bi.classList.contains("fuera"))return;Xe("espera-pista").textContent="",nf=window.setTimeout(()=>{Xe("espera-texto").textContent=Vt("loading"),Bi.hidden=!1,Bi.classList.remove("fuera"),sf=performance.now()},1e3),rf=window.setTimeout(()=>{Xe("espera-pista").textContent=Vt("loadingLong")},6e3)}else Bi.hidden||(Hl=window.setTimeout(()=>{Bi.classList.add("fuera"),Hl=window.setTimeout(()=>{Bi.hidden=!0},350)},Math.max(0,600-(performance.now()-sf))))}const qc=Xe("aviso"),$s=t=>{qc.hidden=!t,qc.textContent=t?Vt(t):""};qc.onclick=()=>$s(null);function CA(t){if(t.hidden||document.querySelector(".trazo"))return;const e=t.offsetWidth+4,n=t.offsetHeight+4,i=2*Math.max(0,e-n)+Math.PI*n;t.insertAdjacentHTML("beforeend",`<span class="brillo" aria-hidden="true"></span><svg class="trazo" aria-hidden="true" width="${e+2}" height="${n+2}" style="--dash:${i*.3}px;--gap:${i}px;--from:${i*1.3}px"><rect x="1" y="1" width="${e}" height="${n}" rx="${n/2}" fill="none" stroke-width="2" stroke-linecap="round"/></svg>`)}const jr=Xe("tarjeta"),PA=[Xe("vista"),...[...jr.parentElement.children].filter(t=>t!==jr)];let Vm=null;const Wm=t=>{jr.hidden=!t;for(const e of PA)e.inert=t};function Xm(t){Vm=t,Wm(!0),Xe("tarjeta-x").focus()}const zu=(t=!1)=>jr.hidden?!1:(Wm(!1),t&&Vm?.focus(),!0);Xe("tarjeta-x").onclick=t=>zu(t.detail===0);jr.addEventListener("pointerdown",t=>{t.target===jr&&zu()});const LA=t=>t==="ejemplo"?"https://diorame.dumaker.com/examples/diorame_onboarding.dior":`https://diorame.dumaker.com/viewer/${t}.json`,IA="https://diorame.dumaker.com/viewer/grunge.webp",Fr=[["nazgul","Nazgul"],["ejemplo",Ha==="es"?"Mago":"Wizard"],["noel","Noel"],["diorama-3d","Diorama 3D"],["verbena","Verbena"]];AA();const Yi=Xe("capa"),Cr=Xe("pista"),DA=Xe("efectos"),to=Xe("vista"),Jr=new URLSearchParams(location.search),Ti=Xe("ar"),Vr=Xe("vr"),Ca=Xe("llevar"),Hu=Xe("guardar"),tr=Xe("lado"),nr=Xe("fondo"),qs=Xe("luz");to.setAttribute("aria-label",Vt("preview"));let Zc="",Gl=0;const of=t=>{Yi.dataset.modo=t},Rt=SA(to,Yi,{session(t){Gu(!1),Vu(!1),Yi.classList.remove("fuera"),!t&&(clearTimeout(Gl),Cr.classList.remove("leida"),of("pagina"),Cr.textContent=Zc,Va())},hint(t){const e=Vt(t);return clearTimeout(Gl),Cr.classList.remove("leida"),t==="walk"||(of(t==="tap"||t==="plain"?"toca":t==="on"||t==="adrift"?"puesto":"busca"),Cr.textContent=e,t==="on"&&(Gl=window.setTimeout(()=>Cr.classList.add("leida"),7e3))),e},resized(){tr.value=String(Rt.live.sizeNow()*100),nr.value=String(Rt.live.spreadNow()*100),no()},tapped(){Yi.classList.toggle("fuera")},framed(t){Xe("encuadre").hidden=!t}});Xe("salir").onclick=()=>Rt.stop();Xe("aqui").onclick=()=>Rt.drop();Xe("otra").onclick=()=>{Gu(!1),Vu(!1),Rt.again()};Xe("encuadre").onclick=()=>Rt.resetView();const Qr=()=>Rt.renderer.xr.isPresenting;let Ur={x:0,y:0,t:0,id:-1},Pa=0;to.addEventListener("pointerdown",t=>{Ur=++Pa===1?{x:t.clientX,y:t.clientY,t:t.timeStamp,id:t.pointerId}:{...Ur,id:-1}});to.addEventListener("pointercancel",()=>{Pa=0});to.addEventListener("pointerup",t=>{Pa=Math.max(0,Pa-1),t.pointerId===Ur.id&&Math.hypot(t.clientX-Ur.x,t.clientY-Ur.y)<14&&t.timeStamp-Ur.t<400&&Yi.classList.toggle("fuera")});addEventListener("keydown",t=>{t.key==="Escape"&&!zu(!0)&&(Gu(!1),Vu(!1),Yi.classList.remove("fuera"))});const Gu=Gm(Xe("fx"),DA),Vu=Gm(Xe("abre-mas"),Xe("mas"));let Ym=Jr.has("tema"),Gi=Jr.get("tema")==="oscuro";function Wu(){const t=Xe("tema");document.documentElement.dataset.tema=Gi?"oscuro":"claro",Rt.setDark(Gi),t.innerHTML=Lp(Gi?"sun":"moon",20),t.title=Vt(Gi?"bright":"dark"),t.setAttribute("aria-label",t.title)}Xe("tema").onclick=()=>{Ym=!0,Gi=!Gi,Wu()};Wu();const wi=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,NA=document.createElement("a").relList.supports?.("ar")??!1,Kc=NA||wi&&/CriOS\/|EdgiOS\/|FxiOS\/|GSA\/|DuckDuckGo\//.test(navigator.userAgent);let es=null,ts=null,wr=0,Zs="",Pi=null,Vi=null,si=0;const Vl=matchMedia("(prefers-reduced-motion: reduce)").matches,nn={grunge:!Vl,wiggle:!Vl,particles:!Vl,shadow:!0,marks:!0};let af=null;const Xu=()=>!nn.grunge||!Pi?Promise.resolve(null):(af??=FA().catch(()=>(af=null,null))).then(t=>t&&{...t,level:Pi.grunge}),OA=(()=>{const t=new Image;t.src=Pp;let e=null;return()=>e??=new Promise((n,i)=>{t.complete&&t.naturalWidth?n():(t.onload=()=>n(),t.onerror=i)}).then(()=>IM(t))})();async function FA(){const t=new Image;t.crossOrigin="anonymous",t.src=IA,await new Promise((i,r)=>{t.onload=i,t.onerror=r,setTimeout(r,8e3)});const e=document.createElement("canvas"),n=2048/t.width;return e.width=2048,e.height=Math.round(t.height*n),e.getContext("2d").drawImage(t,0,0,e.width,e.height),{picture:e,level:0}}const $i=t=>{Ti.disabled=Hu.disabled=t};let Fs=!1;async function $m(t,e,n,i){const r=++wr;++As,++ua,clearTimeout(Jc),Fs=!0,Os(!0),$s(null),$i(!0),Vr.disabled=!0,Xe("nombre").textContent=e;try{const s=await nM(await t);if(r!==wr)return;const o=await Ep(s,()=>r===wr),a=es;if(r!==wr){ec(o.layers);return}es=o,ts=null,Pi=PM(s),Vi={name:e,scene:n,own:i},Fs=!1,document.title=`${e} · Diorame`,Xe("fila-fondo").hidden=o.layers.length<2,Rt.setSize(Number(tr.value)/100,Number(nr.value)/100),Rt.setScene(o),Vr.disabled=!1,a&&ec(a.layers),Ym||(Gi=o.dark,Wu());const l=await Xu();if(r!==wr)return;if(Rt.setFx(nn,Pi,l),wi){if(!await jc())return}else $i(!1);Os(!1),Jm(!0)}catch(s){if(r!==wr)return;console.error(s),Fs=!1,Os(!1);const o=s.message;if($s(o==="vacío"?"empty":o==="grande"?"tooBig":"broken"),!Vi)return;Xe("nombre").textContent=Vi.name,si=Vi.scene,Vr.disabled=!1,wi?await jc():$i(!1)}}let As=0;async function jc(){const t=++As,e=es;let n,i;$i(!0),ts=null;do{i=nn.grunge,n=[];const r=await Xu();for(const s of e.layers){if(t!==As)return!1;n.push(await _u(s,e.box,r))}if(t!==As)return!1}while(i!==nn.grunge);return ts=n,await Ga(),t===As}let ua=0,Jc=0;async function Ga(){if(!ts||Fs)return;const t=++ua;$i(!0);const e=Rt.layout(),n=es;let i;try{i=await Bp(ts,e,{wiggle:nn.wiggle,layerIndex:r=>n.layers[r].index,motes:nn.particles?Tp(e,Pi.motes,Rp(Pi.motes)):[],buttons:Us.getAttribute("aria-pressed")==="true"&&e.planes.length>1&&e.depth>0,stamp:nn.marks?await OA():null,shadow:nn.shadow?r=>Ip(n,nc(e,r),512,xu(Number(qs.value))):null})}catch(r){if(t===ua)throw r;return}t===ua&&(URL.revokeObjectURL(Zs),Zs=URL.createObjectURL(i),$i(!1))}function UA(){const t=document.createElement("a");t.rel="ar",t.href=Zs,t.download="diorama.usdz",t.append(document.createElement("img")),t.style.display="none",document.body.append(t),t.click(),setTimeout(()=>t.remove(),1e3)}const Us=Xe("mandos-mesa");Us.onclick=()=>{Us.setAttribute("aria-pressed",String(Us.getAttribute("aria-pressed")!=="true")),Ga()};const qm=()=>{Xe("fx").classList.toggle("puesto",Object.values(nn).some(Boolean)),Xe("fila-luz").hidden=!nn.shadow};qm();for(const t of document.querySelectorAll("[data-fx]")){const e=t.dataset.fx;t.setAttribute("aria-pressed",String(nn[e])),t.onclick=async()=>{nn[e]=!nn[e],t.setAttribute("aria-pressed",String(nn[e])),qm(),!(!es||!Pi)&&(Rt.setFx(nn,Pi,await Xu()),wi&&!Fs&&(e==="grunge"?(Os(!0),await jc()&&Os(!1)):await Ga()))}}const Zm=()=>{ts&&($i(!0),clearTimeout(Jc),Jc=window.setTimeout(Ga,250))};function no(){const t=Qr()?Rt.live.sizeNow()*100:Number(tr.value),e=Qr()?Rt.live.spreadNow()*100:Number(nr.value);Xe("lado-v").textContent=tf(t),Xe("fondo-v").textContent=tf(t*e/100),Xe("luz-v").style.setProperty("--turn",`${qs.value}deg`);for(const n of[tr,nr,qs])RA(n)}function Va(){Rt.setSize(Number(tr.value)/100,Number(nr.value)/100),no(),Zm()}tr.oninput=()=>{Qr()?(Rt.live.size(Number(tr.value)/100),no()):Va()};nr.oninput=()=>{Qr()?(Rt.live.spread(Number(nr.value)/100),no()):Va()};qs.oninput=()=>{Rt.setLight(xu(Number(qs.value))),no(),Zm()};Va();const kA=50*1024*1024;function Yu(t){si=(t+Fr.length)%Fr.length,$m(fetch(LA(Fr[si][0])).then(e=>{if(!e.ok)throw new Error(String(e.status));return e.arrayBuffer()}),Fr[si][1],si,!1)}Xe("antes").onclick=()=>Yu(si-1);Xe("despues").onclick=()=>Yu(si+1);Xe("archivo").onchange=t=>{const e=t.target,n=e.files?.[0];n&&($m(n.size>kA?Promise.reject(new Error("grande")):n.arrayBuffer(),n.name.replace(/\.dior(\.json)?$|\.json$/i,""),si,!0),e.value="")};const BA=t=>{console.error(t),$s("camera")};let Wl=!1;const Km=t=>{Wl||(Wl=!0,Rt.start(t).catch(BA).finally(()=>{Wl=!1}))};let jm=()=>{Kc?UA():Km("ar")};Ti.onclick=()=>jm();Vr.onclick=()=>Km("vr");const La=()=>{const t=new URL(location.pathname,location.origin);return Vi?.own||t.searchParams.set("dibujo",Fr[Vi?.scene??si][0]),Jr.has("lang")&&t.searchParams.set("lang",Jr.get("lang")),t.href},lf=Xe("copiar");lf.onclick=async()=>{const t=lf.lastElementChild;try{await navigator.clipboard.writeText(La()),t.textContent=Vt("copied"),setTimeout(()=>{t.textContent=Vt("copy")},2500)}catch{Xe("tarjeta-pie").textContent=La()}};Ca.onclick=()=>{const{size:t,d:e}=bM(La(),{w:11,h:9}),n=2300/360;Xe("qr").innerHTML=`<svg role="img" aria-label="${Vt("qr")}" viewBox="0 0 ${t} ${t}"><path d="${e}" fill="#000" shape-rendering="crispEdges"/><image href="${NM}" x="${(t-10)/2}" y="${(t-n)/2}" width="10" height="${n}"/></svg>`,Xe("qr").hidden=!1,Xe("tarjeta-titulo").textContent=Vt("carryTitle"),Xe("tarjeta-texto").textContent=Vt(Vi?.own?"carryOwn":"carryText"),Xe("tarjeta-pie").textContent=Vt("carryFoot"),Xm(Ca)};Hu.onclick=async()=>{const t=new File([await(await fetch(Zs)).blob()],"diorama.usdz",{type:"model/vnd.usdz+zip"});if(navigator.canShare?.({files:[t]})){await navigator.share({files:[t]}).catch(()=>{});return}const e=document.createElement("a");e.href=Zs,e.download="diorama.usdz",document.body.append(e),e.click(),e.remove()};function zA(){Xe("ir-safari").href=`x-safari-${La()}`,Xe("ir-safari").hidden=Hu.hidden=!1,Xe("tarjeta-titulo").textContent=Vt("safariTitle"),Xe("tarjeta-texto").textContent=Vt("safariText"),Xe("tarjeta-pie").textContent=Vt("safariFoot"),Xm(Ti)}let cf=!1,uf=!1;function Jm(t){t?uf=!0:cf=!0,cf&&uf&&CA(Ti.hidden?Ca:Ti)}(async()=>{const t=s=>navigator.xr?.isSessionSupported(s).catch(()=>!1)??Promise.resolve(!1),[e,n]=await Promise.all([wi?!1:t("immersive-ar"),t("immersive-vr")]),i=/Quest|OculusBrowser/.test(navigator.userAgent),r=matchMedia("(pointer: coarse)").matches;Ti.hidden=!(wi||e),Ca.hidden=!Ti.hidden,Us.hidden=!wi,Vr.hidden=!n||r&&/Android.*Mobile/.test(navigator.userAgent)&&!i,wi&&!Kc&&(jm=zA),Zc=Vt(!Vr.hidden&&!Ti.hidden?"hintHeadset":Kc?"hintApple":r?"hintTouch":"hintMouse"),Qr()||(Cr.textContent=Zc),isSecureContext||$s("unsafe"),Jm(!1)})();Yu(Math.max(0,Fr.findIndex(([t])=>t===Jr.get("dibujo"))));if(Jr.has("datos")){const t=document.createElement("p");t.id="datos",Yi.append(t);let e=0,n=performance.now(),i=0,r=0;Rt.renderer.xr.addEventListener("sessionstart",()=>{i=performance.now(),r=0}),Rt.renderer.xr.addEventListener("sessionend",()=>{t.textContent=""}),Rt.onFrame(()=>{if(!Qr())return;e++;const s=performance.now(),o=Rt.state();o.found&&!r&&(r=s-i),s-n>1e3&&(t.textContent=`${Math.round(e*1e3/(s-n))} fps · mesa ${r?(r/1e3).toFixed(1)+" s":"buscando"} (${o.by}) · ancla ${o.anchored?"sí":"no"} · agarre ${Math.round(o.grain*100)} %`,e=0,n=s)})}Object.assign(window,{__ar:{stage:Rt,buildUsdz:Bp,filesOf:_u,bakeForAr:Ep,scene:()=>es}});
