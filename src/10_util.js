// ===== Clutch Franchise: small shared helpers =====
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
const angDiff=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
function mkRng(s){let a=s>>>0||1;const r=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 r.i=(n,m)=>m===undefined?Math.floor(r()*n):n+Math.floor(r()*(m-n+1));r.f=(a,b)=>a+r()*(b-a);r.pick=l=>l[Math.floor(r()*l.length)];
 r.g=()=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(TAU*v)};
 r.w=o=>{let t=0;for(const k in o)t+=Math.max(0,o[k]);let x=r()*t;for(const k in o){x-=Math.max(0,o[k]);if(x<0)return k}return Object.keys(o)[0]};
 r.sh=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};return r}
const RND=mkRng((Date.now()^0x5bd1e995)>>>0);
const money=v=>{const a=Math.abs(v),s=a>=1e6?(a/1e6).toFixed(a>=1e7?1:2)+"M":a>=1e4?Math.round(a/1e3)+"K":a>=1e3?(a/1e3).toFixed(1).replace(".0","")+"K":Math.round(a)+"";return(v<0?"-$":"$")+s};
