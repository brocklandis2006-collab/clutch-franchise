// ===== Finding the way: cells of a metre, joined through doors, windows, holes, stairs, hatches and ropes =====
{const P=House.prototype;
 P.nid=function(l,x,y){return this.cid(l,x,y)};
 P.npos=function(n){const x=n%this.W,r=(n/this.W)|0;return[(r/this.H)|0,x,r%this.H]};
 // can someone stand in this cell
 P.stand=function(l,x,y){if(x<1||y<1||x>=this.W-1||y>=this.H-1||l<0||l>this.F||l<this.G&&this.room(l,x,y)===".")return false;const c=this.cid(l,x,y);if(l>0&&this.stair[c]<0){const s=this.S[c];if(!s)return false;if(!this.slabAt(l,x+.5,y+.5)&&!(s[18]&&s[45]))return false}const p=this.pc.get(c);if(p)for(const q of p){if(q.z0>l*SH+1.7||q.soft)continue;if(q.x1>x+.24&&q.x0<x+.76&&q.y1>y+.24&&q.y0<y+.76)return false}return true};
 P.edgeAt=function(l,x,y,d){return d===0?this.ev(l,x+1,y):d===1?this.ev(l,x,y):d===2?this.eh(l,x,y+1):this.eh(l,x,y)};
 const DX=[1,-1,0,0],DY=[0,0,1,-1];
 // every way out of a node: [node, cost, how, edge]. at: 1 for attackers (they carry ropes)
 P.links=function(n,at,out){const[l,x,y]=this.npos(n),c=n,k=this.stair[c],W=this.W;out.length=0;
  for(let d=0;d<4;d++){const X=x+DX[d],Y=y+DY[d];if(X<1||Y<1||X>=W-1||Y>=this.H-1)continue;const e=this.edgeAt(l,x,y,d),m=this.cid(l,X,Y),k2=this.stair[m],s=k>=0?this.stairs[k]:null,s2=k2>=0?this.stairs[k2]:null;
   // onto the stairs only at the bottom, off them only at the top or the bottom
   if(k2>=0&&k!==k2){const bot=s2.d==="e"?(d===0&&X===s2.x):s2.d==="w"?(d===1&&X===s2.x+s2.w-1):s2.d==="s"?(d===2&&Y===s2.y):(d===3&&Y===s2.y+s2.h-1);if(!bot)continue}
   if(k>=0&&k2!==k){const D="ewsn"[d];if(D===s.d&&(s.d==="e"?x===s.x+s.w-1:s.d==="w"?x===s.x:s.d==="s"?y===s.y+s.h-1:y===s.y)){const u=this.cid(l+1,X,Y);if(this.stand(l+1,X,Y))out.push([u,1.3,"walk",-1]);continue}
    const bot=s.d==="e"?(d===1&&x===s.x):s.d==="w"?(d===0&&x===s.x+s.w-1):s.d==="s"?(d===3&&y===s.y):(d===2&&y===s.y+s.h-1);if(!bot)continue}
   // from upstairs down onto the stairs
   if(l>0&&k<0){const q=this.stair[this.cid(l-1,X,Y)];if(q>=0){const s=this.stairs[q],top=s.d==="e"?(d===1&&X===s.x+s.w-1):s.d==="w"?(d===0&&X===s.x):s.d==="s"?(d===3&&Y===s.y+s.h-1):(d===2&&Y===s.y);if(top)out.push([this.cid(l-1,X,Y),1.3,"walk",-1]);continue}}
   const p=this.pass(e);if(!p.k)continue;if(!this.stand(l,X,Y)){
    // a hole in the floor over there: jump down
    if(l>0&&p.k==="w"&&!p.brk&&this.S[m]&&this.stand(l-1,X,Y)&&this.stair[this.cid(l-1,X,Y)]<0&&this.open9(l,X,Y))out.push([this.cid(l-1,X,Y),2.2,"drop",e]);continue}
   out.push([m,(p.k==="w"?1:p.k==="c"?2:2.6)+(p.brk?p.brk>1?11:3.2:0),p.k==="v"?"vault":p.k==="c"?"duck":"walk",e])}
  // ropes: up the outside wall to a window or the roof, and from the roof down to a window
  if(at){const rp=this.ropes||(this.ropes=this.findRopes()),L=rp.get(n);if(L)for(const r of L){if(r.e<0){out.push([r.to,r.c,"rope",-1,r]);continue}const p=this.pass(r.e);if(p.k)out.push([r.to,r.c+(p.brk?p.brk>1?10:3:0),"rope",r.e,r])}}
  return out};
 P.open9=function(l,x,y){for(const[i,j]of[[.5,.5],[.25,.25],[.75,.25],[.25,.75],[.75,.75]])if(this.slabAt(l,x+i,y+j))return false;return true};
 P.findRopes=function(){const M=new Map(),add=(n,r)=>{if(!M.has(n))M.set(n,[]);M.get(n).push(r)};for(let y=1;y<this.H-1;y++)for(let x=1;x<this.W-1;x++){const G=this.G;if(this.room(G,x,y)!=="."||!this.stand(G,x,y))continue;for(let d=0;d<4;d++){const X=x+DX[d],Y=y+DY[d];if(this.room(G,X,Y)===".")continue;const g=this.cid(G,x,y),tl=this.topAt(X,Y),top=this.cid(tl,X,Y);if(tl<=G)continue;const up=this.stand(tl,X,Y);if(up)add(g,{to:top,c:5+(tl-G)*3,e:-1,x:x+.5,y:y+.5,d,l:tl});for(let l=G+1;l<tl;l++){const e=this.edgeAt(l,x,y,d),m=this.meta.get(e);if(m&&(m.k==="win"||m.soft)&&this.stand(l,X,Y)){add(g,{to:this.cid(l,X,Y),c:8,e,x:x+.5,y:y+.5,d,l});if(up)add(top,{to:this.cid(l,X,Y),c:6,e,x:x+.5,y:y+.5,d,l,dn:1})}}}}return M};
 // the cheapest way. goal: a node or a test. tax(n): extra cost of a cell
 P.path=function(a,goal,at,tax,cap=400){const N=this.W*this.H*(this.F+1),D=this._d||(this._d=new Float64Array(N)),pr=this._p||(this._p=new Int32Array(N)),pl=this._l||(this._l=new Array(N)),hp=[],T=typeof goal==="number"?n=>n===goal:goal;D.fill(1e9);const push=(n,c)=>{let i=hp.length;hp.push([c,n]);while(i){const p=(i-1)>>1;if(hp[p][0]<=c)break;hp[i]=hp[p];i=p}hp[i]=[c,n]},pop=()=>{const t=hp[0],e=hp.pop();if(hp.length){let i=0;for(;;){let j=2*i+1;if(j>=hp.length)break;if(j+1<hp.length&&hp[j+1][0]<hp[j][0])j++;if(hp[j][0]>=e[0])break;hp[i]=hp[j];i=j}hp[i]=e}return t};
  D[a]=0;pr[a]=-1;push(a,0);const o=[];while(hp.length){const[c,n]=pop();if(c>D[n])continue;if(T(n)){const r=[];let q=n;while(pr[q]>=0){r.push({n:q,how:pl[q][2],e:pl[q][3],r:pl[q][4]});q=pr[q]}r.reverse();r.cost=c;return r}if(c>cap)break;for(const L of this.links(n,at,o)){const w=c+L[1]+(tax?tax(L[0],L):0);if(w<D[L[0]]){D[L[0]]=w;pr[L[0]]=n;pl[L[0]]=L;push(L[0],w)}}}return null};
 // how far everything is from here
 P.field=function(a,at,max=200){this.path(a,()=>false,at,null,max);return this._d.slice()};
 P.near=function(x,y,z){const l=clamp(Math.floor((z+.6)/SH),0,this.F),X=x|0,Y=y|0;const st=l>0?this.stair[this.cid(l-1,X,Y)]:-1;if(st>=0&&z<l*SH-.05)return this.cid(l-1,X,Y);if(this.stand(l,X,Y))return this.cid(l,X,Y);let b=-1,bd=9;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(this.stand(l,X+i,Y+j)){const d=Math.hypot(X+i+.5-x,Y+j+.5-y);if(d<bd){bd=d;b=this.cid(l,X+i,Y+j)}}return b>=0?b:this.cid(l,X,Y)};
 P.nz=function(n){const[l,x,y]=this.npos(n),k=this.stair[n];return k>=0?this.rampZ(k,x+.5,y+.5):l*SH};
}
