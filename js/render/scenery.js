import {g,view,VW,R} from './canvas.js';

export function lights(t){const {k,ox,oy}=view,x0=-ox/k,x1=VW+ox/k,y0=8-oy/k,span=68,cols=['#ff4d5a','#ffd84d','#43e08a','#4cc3ff','#ff6fd0'];
 let n=0;for(let x=x0;x<x1;x+=span){
  g.strokeStyle='#1d3a2a';g.lineWidth=2;g.beginPath();g.moveTo(x,y0);g.quadraticCurveTo(x+span/2,y0+22,x+span,y0);g.stroke();
  for(const u of [.17,.5,.83]){const bx=x+span*u,by=y0+44*u*(1-u),col=cols[n%5],on=(Math.floor(t/450)+n)%3!==0;n++;
   if(on){g.globalAlpha=.28;g.fillStyle=col;g.beginPath();g.arc(bx,by+11,11,0,7);g.fill();g.globalAlpha=1}
   R(bx-3,by,6,5,'#5c6b63');
   g.fillStyle=col;g.globalAlpha=on?1:.4;g.beginPath();g.ellipse(bx,by+11,4.5,7,0,0,7);g.fill();g.globalAlpha=1;
   if(on)R(bx-2,by+7,2,3,'#ffffff')}}}
export function tree(x,y,s,theme){R(x-s,y-s*2,s*2,s*2,'#6b4226');for(let t=0;t<3;t++)for(let r=0;r<4;r++){const w=(r+1+t)*s;R(x-w,y-s*2-(3-t)*s*3+r*s,w*2,s,theme.tree)}
 R(x-s,y-s*15,s*2,s*2,'#f2d44e');[['#cc2f74',-2,-5],['#f2d44e',2,-8],['#2292b4',-1,-10],['#cc2f74',3,-4]].forEach(([c,i,j])=>R(x+i*s,y+j*s,s,s,c))}
export function house(x,y,theme){R(x,y-30,44,30,theme.house);R(x+8,y-22,10,10,'#ffd86b');R(x+28,y-20,9,20,'#3a2118');R(x+32,y-50,7,14,'#5a3020');for(let i=0;i<6;i++)R(x-4+i*4,y-34-i*4,52-i*8,4,'#fff')}
