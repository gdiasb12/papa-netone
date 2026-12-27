import {grid,ell,box,any,layer,px,rect} from '../draw.js';

export function ney(){const m=grid(36,42);
 layer(m,box(10,34,14,40,1),'Z');layer(m,box(19,34,23,40,1),'Z');layer(m,box(9,37,15,40,1),'F');layer(m,box(18,37,24,40,1),'F');
 layer(m,any(box(10,31,16,35,1),box(17,31,23,35,1)),'B');
 layer(m,box(9,23,24,32,1),'Y');layer(m,box(5,24,10,28,1),'Y');layer(m,box(23,24,28,28,1),'Y');
 layer(m,box(5,27,8,32,1),'Z');layer(m,box(25,27,28,32,1),'Z');rect(m,'V',13,23,20,24);
 // shirt number 10
 rect(m,'V',13,26,13,30);for(const x of [16,19])rect(m,'V',x,26,x,30);rect(m,'V',17,26,18,26);rect(m,'V',17,30,18,30);
 layer(m,any(ell(17,17,6.8,8.6),box(9,16,11,19),box(23,16,25,19)),'Z');
 for(const x of [13,20]){rect(m,'K',x,15,x+1,15);rect(m,'I',x,16,x+1,17);px(m,'H',[x,16]);px(m,'E',[x+1,17])}
 rect(m,'Q',12,13,15,13);rect(m,'Q',19,13,22,13);
 rect(m,'H',15,21,19,21);px(m,'K',[14,20],[20,20]);
 // short curly platinum top in a single colour, with faded sides
 const curls=[8,6,5,6,4,5,4,5,4,6,5,8];
 layer(m,(x,y)=>x>=11&&x<=22&&y>=curls[x-11]&&y<=11,'J');
 // low beard along the jaw, joined to the hair by the sideburns, and a thin moustache
 const face=ell(17,17,6.8,8.6),cheeks=ell(17,17.5,5,6);
 for(let y=17;y<=25;y++)for(let x=10;x<24;x++)if(face(x,y)&&!cheeks(x,y)&&m[y][x]!=='K')m[y][x]='Q';
 rect(m,'J',11,12,11,15);rect(m,'J',22,12,22,15);rect(m,'Q',11,16,11,18);rect(m,'Q',22,16,22,18);
 rect(m,'Q',15,20,19,20);rect(m,'Q',16,23,18,23);rect(m,'Q',14,24,20,24);
 // soft hairline instead of a dark outline across the forehead
 rect(m,'J',12,11,21,11);
 // wreath ball: leafy ring with berries and a red bow
 const ring=(x,y)=>ell(30.5,36.5,5.4,5.4)(x,y)&&!ell(30.5,36.5,1.8,1.8)(x,y);
 layer(m,ring,'V');for(let y=31;y<42;y++)for(let x=25;x<36;x++)if(m[y][x]==='V'&&(x*3+y*5)%7<2)m[y][x]='v';
 px(m,'R',[27,35],[33,35],[28,39],[32,39],[30,40]);px(m,'H',[27,34],[33,34]);
 layer(m,any(box(26,29,30,33,1),box(30,29,34,33,1)),'R');rect(m,'R',29,31,31,32);px(m,'r',[30,31],[30,32]);px(m,'R',[29,33],[29,34],[31,33],[31,34]);
 return m}
