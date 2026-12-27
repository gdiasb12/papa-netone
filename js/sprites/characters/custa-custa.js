import {grid,ell,box,any,layer,px,rect} from '../draw.js';

// the light-string doll has two frames so its bulbs can blink
export function custa(frame){const m=grid(36,42),cols=['R','Y','N','B','P'];
 layer(m,any(ell(17,13,9,9),box(11,21,22,33,1),box(4,23,30,26),box(11,32,14,40),box(19,32,22,40)),'v');
 layer(m,ell(17,13,6.5,6.5),'Y');for(const x of [13,19]){rect(m,'K',x,11,x+2,13);px(m,'H',[x,11])}
 rect(m,'K',14,16,20,16);px(m,'K',[13,15],[21,15]);
 const spots=[[16,2],[10,5],[23,5],[7,12],[26,12],[9,19],[24,19],[3,23],[8,23],[25,23],[30,23],[12,22],[20,22],[16,25],[12,29],[20,29],[16,32],[11,35],[21,35],[11,39],[21,39]];
 spots.forEach(([x,y],i)=>{const c=cols[(i+frame*2)%5];layer(m,box(x-1,y-1,x+2,y+2,1),c,false);px(m,(i+frame)%2?'H':c,[x,y])});
 return m}
