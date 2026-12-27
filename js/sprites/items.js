import {grid,ell,box,any,layer,px,rect,toImage} from './draw.js';

export function gift(a,b,r){const m=grid(16,16);layer(m,box(2,6,13,14),a);rect(m,b,4,8,5,13);rect(m,b,10,8,11,13);layer(m,box(1,5,14,8),a);
 rect(m,r,7,6,8,13);layer(m,box(3,1,7,5,1),r);layer(m,box(8,1,12,5,1),r);return m}
export function panettone(){const m=grid(16,16);layer(m,any(ell(8,7,7,5.5),box(2,6,13,9)),'O');px(m,'o',[4,4],[5,3],[6,3],[10,3]);px(m,'U',[5,6],[9,5],[11,7],[7,4],[8,8]);
 layer(m,any(box(3,9,12,11),box(4,12,11,14)),'P');for(const x of [5,8,10])rect(m,'Y',x,10,x,13);return m}
export function candyCane(){const m=grid(16,16);layer(m,any((x,y)=>ell(9,6,5.5,5)(x,y)&&!ell(9,6.5,2,2)(x,y)&&y<=6,box(4,5,7,14,1)),'F');
 for(let y=0;y<16;y++)for(let x=0;x<16;x++)if(m[y][x]==='F'&&(x+y)%4<2)m[y][x]='R';return m}
export function starCookie(){const m=grid(16,16);
 layer(m,any(box(6,1,9,5),box(5,3,10,6),box(1,5,14,8,1),box(3,7,12,10),box(3,10,7,14,1),box(8,10,12,14,1)),'O');
 rect(m,'H',7,3,8,4);px(m,'H',[3,6],[12,6],[5,12],[10,12]);px(m,'R',[7,7],[8,8]);px(m,'V',[8,7],[7,8]);return m}
export function xmasTree(color,shade,balls){const m=grid(24,30);
 layer(m,box(10,24,13,29),'c');
 // tiers from bottom to top, with a jagged hem
 const tier=(top,bottom,topWidth,bottomWidth)=>(x,y)=>{if(y<top||y>bottom)return false;const w=topWidth+(bottomWidth-topWidth)*(y-top)/(bottom-top);
  return Math.abs(x+.5-12)<=w&&!(y===bottom&&x%4===1)};
 for(const [t,b,a,z] of [[18,25,5,11.5],[13,20,4,10],[9,15,3,8],[5,11,1,6]]){const f=tier(t,b,a,z);layer(m,f,color);
  for(let x=0;x<24;x++)if(f(x,b-1)&&f(x-1,b-1)&&f(x+1,b-1)&&x%3)m[b-1][x]=shade}
 balls.forEach(([x,y,k])=>{rect(m,k,x,y,x+1,y+1);px(m,'H',[x,y])});
 layer(m,any(box(10,2,13,5,1),box(11,0,12,6),box(8,3,15,3)),color==='Y'?'G':'Y');
 return m}
export const ballSpots=[[11,8],[8,12],[14,13],[11,16],[5,18],[16,18],[10,21],[18,22],[6,22]];
export const yellowTree=xmasTree('Y','y',ballSpots.map(([x,y])=>[x,y,'G']));
export const greenTree=xmasTree('V','v',ballSpots.map(([x,y],i)=>[x,y,['R','B','P','A'][i%4]]));
export function bigGift(){const m=grid(24,24);
 layer(m,box(3,10,20,23,1),'P');for(const x of [5,16])rect(m,'Y',x,12,x+2,22);
 layer(m,box(1,8,22,13),'P');rect(m,'D',2,12,21,12);rect(m,'B',10,9,13,22);
 layer(m,any(box(4,1,11,8,1),box(2,3,11,6)),'B');layer(m,any(box(12,1,19,8,1),box(12,3,21,6)),'B');
 rect(m,'b',6,4,8,5);rect(m,'b',15,4,17,5);layer(m,box(10,5,13,9),'B');
 return m}
export function wreath(){const m=grid(24,30);
 layer(m,(x,y)=>ell(12,17,11.5,11.5)(x,y)&&!ell(12,17,5,5)(x,y),'V');
 for(let y=0;y<30;y++)for(let x=0;x<24;x++)if(m[y][x]==='V'&&(x*3+y*5)%7<2)m[y][x]='v';
 for(const [x,y] of [[4,12],[18,12],[3,20],[19,20],[8,25],[15,25]]){rect(m,'R',x,y,x+1,y+1);px(m,'H',[x,y])}
 layer(m,any(box(5,3,11,8,1),box(13,3,19,8,1),box(9,8,11,13,1),box(13,8,15,13,1)),'R');layer(m,box(10,4,14,9,1),'R');return m}
export const imgGifts=[gift('P','Y','B'),gift('G','Y','P'),gift('B','A','P'),gift('Y','P','G')].map(toImage);
export const imgBig=toImage(bigGift());
export const imgTreats=[panettone(),candyCane(),starCookie()].map(toImage);
export const imgBonus=[yellowTree,greenTree,wreath()].map(toImage);
