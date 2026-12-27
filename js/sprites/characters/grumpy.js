import {grid,ell,box,any,layer,px,rect} from '../draw.js';

export function grumpy(){const m=grid(36,42);
 layer(m,ell(27,31,8,9),'c');rect(m,'k',24,23,29,24);
 layer(m,box(8,36,15,40,1),'v');layer(m,box(19,36,26,40,1),'v');
 // horns
 layer(m,any(box(7,6,10,13,1),box(5,3,8,7,1)),'Y');layer(m,any(box(23,6,26,13,1),box(25,3,28,7,1)),'Y');
 layer(m,ell(16.5,23,13,15),'V');px(m,'N',[9,13],[10,12],[11,12],[8,16],[22,11],[24,14]);
 layer(m,ell(16.5,30,7,6),'N');
 layer(m,box(2,24,6,32,1),'V');layer(m,box(27,24,31,32,1),'V');
 for(const x of [9,19]){layer(m,box(x,15,x+5,20,1),'Y');rect(m,'E',x+2,17,x+3,19);px(m,'H',[x+2,17])}
 // frowning eyebrows
 rect(m,'K',8,13,11,14);rect(m,'K',11,14,14,15);rect(m,'K',22,13,25,14);rect(m,'K',19,14,22,15);
 rect(m,'K',11,24,22,24);px(m,'K',[10,25],[23,25],[9,26],[24,26]);px(m,'H',[13,25],[20,25]);
 layer(m,box(6,27,27,30,1),'R');for(let x=9;x<26;x+=5)rect(m,'F',x,28,x+1,29);layer(m,box(22,29,26,36,1),'R');rect(m,'F',23,32,25,33);
 return m}
