import {grid,ell,box,any,layer,px,rect,recolor} from '../draw.js';

export function santa(){const m=grid(36,42);
 layer(m,any(ell(27,32,8,9),box(23,21,27,25,1)),'P');rect(m,'D',23,25,28,25);rect(m,'D',31,30,32,36);
 // body, trousers and boots
 layer(m,box(10,34,15,40,1),'B');layer(m,box(18,34,23,40,1),'B');rect(m,'P',11,38,13,39);rect(m,'P',20,38,22,39);
 layer(m,box(9,24,24,35,1),'P');layer(m,box(9,33,16,36,1),'T');layer(m,box(17,33,24,36,1),'T');
 rect(m,'B',10,30,23,31);layer(m,box(14,29,19,32),'Y');rect(m,'b',16,30,17,31);
 layer(m,box(5,25,10,29,1),'P');layer(m,box(23,25,28,29,1),'P');
 layer(m,box(5,28,9,32,1),'B');layer(m,box(24,28,28,32,1),'B');
 // face and sideburns
 layer(m,box(7,13,26,24,1),'S');
 layer(m,box(6,14,9,17,1),'G');layer(m,box(24,14,27,17,1),'G');
 // beard and moustache
 layer(m,any(box(9,22,24,26,1),box(11,26,22,28),box(14,28,19,30)),'G');
 layer(m,any(box(10,21,16,24,1),box(17,21,23,24,1)),'L');
 layer(m,box(15,19,18,22,1),'s',false);px(m,'S',[16,20]);rect(m,'K',15,25,18,25);
 // eyes and eyebrows
 for(const x of [10,20]){rect(m,'E',x,16,x+3,19);rect(m,'W',x+1,16,x+2,17);px(m,'B',[x,19],[x+3,19]);rect(m,'g',x,14,x+3,14)}
 // hat
 layer(m,any((x,y)=>y<=10&&ell(16.5,11,11,10)(x,y),box(22,4,28,8,1),box(26,6,30,12,1)),'P');
 rect(m,'D',23,8,25,9);px(m,'D',[11,4],[12,3],[13,3]);
 layer(m,ell(30,11,3.2,3.2),'P');
 // hat brim
 layer(m,box(4,9,29,13,1),'G');for(let x=6;x<28;x+=4){px(m,'L',[x,10],[x+1,10]);px(m,'g',[x+2,12])}
 return m}
export const classicSanta=()=>recolor(santa(),{P:'R',D:'r',G:'F',g:'f',L:'H',B:'k',b:'k',T:'R',S:'M',s:'m'});
