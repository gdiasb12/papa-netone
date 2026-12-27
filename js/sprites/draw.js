// palette and pixel-art primitives shared by every sprite
export const C={K:'#241418',P:'#cc2f74',D:'#96205a',G:'#2f9e72',g:'#1c6e4e',L:'#5cc596',B:'#2292b4',b:'#176681',Y:'#f2d44e',S:'#85493a',s:'#62301f',W:'#ffffff',E:'#120c0c',O:'#c9802f',o:'#f0b964',U:'#5a1f2e',A:'#8fd3e6',T:'#2f9e72',R:'#d62f3a',r:'#99202b',F:'#f7f7f7',f:'#c3ccd6',H:'#ffffff',k:'#2b2b33',M:'#f1b98f',m:'#d4936a',V:'#3d9b45',v:'#2a7233',N:'#8ac34a',c:'#8a5a2b',y:'#d4ad2a',Z:'#a46a4e',z:'#804f39',J:'#efebdc',j:'#c2bba3',I:'#4fae6a',Q:'#57392a'};
export const grid=(w,h)=>Array.from({length:h},()=>Array(w).fill('.'));
export const ell=(cx,cy,rx,ry)=>(x,y)=>((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2<=1;
export const box=(x0,y0,x1,y1,cut=0)=>(x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&!(cut&&(x==x0||x==x1)&&(y==y0||y==y1));
export const any=(...f)=>(x,y)=>f.some(q=>q(x,y));
// draws a shape with a 1px inner outline
export function layer(m,f,c,outline=true){const H=m.length,W=m[0].length;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(f(x,y)){
 const edge=outline&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>!f(x+a,y+b));m[y][x]=edge?'K':c}}
export const px=(m,c,...p)=>p.forEach(([x,y])=>m[y][x]=c);
export const rect=(m,c,x0,y0,x1,y1)=>layer(m,box(x0,y0,x1,y1),c,false);
export function toImage(m){const c=document.createElement('canvas');c.width=m[0].length;c.height=m.length;const x=c.getContext('2d');
 m.forEach((r,j)=>r.forEach((k,i)=>{if(k!=='.'){x.fillStyle=C[k];x.fillRect(i,j,1,1)}}));return c}
export const recolor=(m,map)=>m.map(r=>r.map(k=>map[k]||k));
export const eyes=(m,y,xs=[11,20])=>{for(const x of xs){rect(m,'E',x,y,x+2,y+3);px(m,'H',[x+1,y])}};
