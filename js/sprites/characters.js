// every playable character, 36x42
import {grid,ell,box,any,layer,px,rect,recolor,eyes,toImage} from './draw.js';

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

// the light-string doll has two frames so its bulbs can blink
export function custa(frame){const m=grid(36,42),cols=['R','Y','N','B','P'];
 layer(m,any(ell(17,13,9,9),box(11,21,22,33,1),box(4,23,30,26),box(11,32,14,40),box(19,32,22,40)),'v');
 layer(m,ell(17,13,6.5,6.5),'Y');for(const x of [13,19]){rect(m,'K',x,11,x+2,13);px(m,'H',[x,11])}
 rect(m,'K',14,16,20,16);px(m,'K',[13,15],[21,15]);
 const spots=[[16,2],[10,5],[23,5],[7,12],[26,12],[9,19],[24,19],[3,23],[8,23],[25,23],[30,23],[12,22],[20,22],[16,25],[12,29],[20,29],[16,32],[11,35],[21,35],[11,39],[21,39]];
 spots.forEach(([x,y],i)=>{const c=cols[(i+frame*2)%5];layer(m,box(x-1,y-1,x+2,y+2,1),c,false);px(m,(i+frame)%2?'H':c,[x,y])});
 return m}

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

// ---------- skin list ----------
// price 0 means the skin is free
export const skins=[['noel','Nanai Poel',0,santa()],['classico','Papai Noelson',0,classicSanta()],['duende','Gnomio',0,elf()],['rabugento','Rabujo',0,grumpy()],
 ['snowman','Boneve de Neco',5,snowman()],['cookie','Bicoito',5,cookie()],['custa','Custa-custa',10,custa(0),custa(1)],
 ['reindeer','Cabrito das Neves',10,reindeer()],['ney','Nenino Mey',20,ney()]]
 .map(([id,n,price,...frames])=>({id,n,price,frames:frames.map(toImage),get img(){return this.frames[0]}}));
export const owns=(p,sk)=>!sk.price||!!(p&&p.owned&&p.owned.includes(sk.id));
export const equippedSkin=(p,id)=>{const sk=skins.find(x=>x.id===id);return sk&&owns(p,sk)?sk:skins[0]};
