import {grid,ell,box,any,layer,px,rect,eyes} from '../draw.js';

export function reindeer(){const m=grid(36,42);
 layer(m,any(box(7,3,9,13,1),box(3,5,8,7,1),box(4,1,6,6,1),box(10,6,13,8,1)),'y');
 layer(m,any(box(24,3,26,13,1),box(25,5,30,7,1),box(27,1,29,6,1),box(20,6,23,8,1)),'y');
 layer(m,box(10,35,15,40,1),'c');layer(m,box(19,35,24,40,1),'c');rect(m,'k',11,38,14,39);rect(m,'k',20,38,23,39);
 layer(m,ell(17,30,9,8),'c');layer(m,ell(17,31,5,6),'o');
 layer(m,any(ell(6,16,4,3),ell(28,16,4,3)),'c');
 layer(m,ell(17,18,9.5,9),'c');layer(m,ell(17,23,6,5),'o');
 eyes(m,14);layer(m,ell(17,21,3,2.6),'R');px(m,'H',[16,20]);rect(m,'K',15,25,19,25);
 layer(m,box(9,27,25,29,1),'R');layer(m,ell(17,31,2.4,2.4),'Y');rect(m,'K',17,31,17,32);
 return m}
