import {grid,ell,box,any,layer,px,rect,eyes} from '../draw.js';

export function snowman(){const m=grid(36,42);
 layer(m,ell(17,33,11,8.5),'F');layer(m,ell(17,23,8.5,6.5),'F');
 rect(m,'f',9,37,11,38);rect(m,'f',22,38,25,38);
 layer(m,any(box(2,22,8,23),box(2,19,3,22)),'c');layer(m,any(box(26,22,32,23),box(31,19,32,22)),'c');
 layer(m,ell(17,13,8,7),'F');
 eyes(m,11,[12,20]);layer(m,any(box(16,14,21,16),box(21,15,24,16)),'O');
 for(const x of [13,15,18,20])px(m,'K',[x,x===13||x===20?17:18]);
 layer(m,box(9,18,25,21,1),'R');layer(m,box(20,20,24,29,1),'R');rect(m,'F',21,26,23,27);
 for(const y of [25,30,34])rect(m,'k',15,y,16,y+1);
 layer(m,box(9,6,25,8),'k');layer(m,box(12,1,22,7,1),'k');rect(m,'R',13,5,21,5);
 return m}
