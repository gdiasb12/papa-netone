import {grid,ell,box,any,layer,px,rect,eyes} from '../draw.js';

export function cookie(){const m=grid(36,42);
 layer(m,any(ell(17,13,10,10),box(11,21,22,33),box(3,23,31,28,1),box(9,31,15,40,1),box(19,31,25,40,1)),'O');
 eyes(m,10,[12,20]);rect(m,'R',9,15,10,16);rect(m,'R',24,15,25,16);
 rect(m,'K',14,17,20,17);px(m,'K',[13,16],[21,16]);
 for(const x of [5,28])for(let y=24;y<28;y++)px(m,'H',[x+(y%2),y]);
 for(const x of [10,20])for(let i=0;i<5;i++)px(m,'H',[x+i,36+(i%2)]);
 layer(m,any(box(12,20,16,23,1),box(18,20,22,23,1),box(16,21,18,22)),'R');
 for(const [y,c] of [[25,'R'],[29,'V']]){rect(m,c,16,y,18,y+2);px(m,'H',[16,y])}
 for(const x of [12,15,18,21])px(m,'H',[x,4],[x+1,5]);
 return m}
