import {grid,ell,box,any,layer,px,rect} from '../draw.js';

export function elf(){const m=grid(36,42);
 layer(m,ell(27,32,7,8),'c');rect(m,'k',24,26,29,26);
 layer(m,box(11,34,15,39),'F');layer(m,box(18,34,22,39),'F');for(const y of [35,37]){rect(m,'R',12,y,14,y);rect(m,'R',19,y,21,y)}
 layer(m,any(box(8,37,15,40,1),box(6,35,9,38,1)),'V');layer(m,any(box(18,37,25,40,1),box(24,35,27,38,1)),'V');
 layer(m,any(box(10,24,23,32),box(9,30,24,35,1)),'V');rect(m,'k',11,30,22,31);layer(m,box(14,29,19,32),'Y');
 layer(m,box(6,25,10,31,1),'V');layer(m,box(23,25,27,31,1),'V');layer(m,box(6,30,9,33,1),'M');layer(m,box(24,30,27,33,1),'M');
 layer(m,any(box(2,17,8,19),box(4,19,8,21),box(25,17,31,19),box(25,19,29,21)),'M');
 layer(m,ell(16.5,19,10,8),'M');
 layer(m,any(box(11,24,22,26,1),box(14,26,19,28)),'R');
 for(const x of [10,20]){rect(m,'E',x,16,x+3,19);rect(m,'H',x+1,16,x+2,17);rect(m,'c',x,14,x+3,14)}
 rect(m,'m',16,20,17,21);rect(m,'K',14,23,19,23);px(m,'K',[13,22],[20,22]);px(m,'R',[8,21],[9,21],[24,21],[25,21]);
 layer(m,any(box(8,8,25,12),box(11,5,24,8),box(15,3,27,5,1),box(23,4,30,8,1),box(28,7,31,12)),'V');
 layer(m,box(7,10,26,13,1),'R');for(let x=9;x<25;x+=4)rect(m,'Y',x,11,x+1,12);
 layer(m,ell(30,14,2.8,2.8),'Y');px(m,'K',[29,15],[30,15]);
 return m}
