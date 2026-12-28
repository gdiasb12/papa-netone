// canvas, scenery and board drawing
import {W,H,delay} from './config.js';
import {game} from './game.js';
import {profile} from './storage.js';
import {soundOn} from './audio.js';
import {imgGifts,imgBig,imgTreats} from './sprites/items.js';

// canvas, logical layout and the mapping from screen to logical coordinates
export const cv=document.getElementById('c'),g=cv.getContext('2d');
export const VW=340,VH=750,CELL=32,BX=10,BY=124;
export const PAUSE_BUTTON={x:VW/2-22,y:62,w:44,h:32},MUSIC_BUTTON={x:VW-34,y:97,w:20,h:18};
// tap areas on the right, larger than what is drawn; they meet between the coins and the sound button
export const COIN_AREA={x:VW-90,y:67,w:90,h:28},MUSIC_AREA={x:VW-64,y:95,w:64,h:28};
export const view={k:1,ox:0,oy:0};

export function resize(){const dpr=devicePixelRatio||1,sw=cv.clientWidth,sh=cv.clientHeight;cv.width=sw*dpr;cv.height=sh*dpr;
 const s=Math.min(sw/VW,sh/VH);view.k=s*dpr;view.ox=(cv.width-VW*view.k)/2;view.oy=(cv.height-VH*view.k)/2}
export const R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
export const hit=(e,a)=>{const dpr=devicePixelRatio||1,x=(e.clientX*dpr-view.ox)/view.k,y=(e.clientY*dpr-view.oy)/view.k;
 return x>=a.x&&x<=a.x+a.w&&y>=a.y&&y<=a.y+a.h};

// ---------- scenery ----------
function lights(t){const {k,ox,oy}=view,x0=-ox/k,x1=VW+ox/k,y0=8-oy/k,span=68,cols=['#ff4d5a','#ffd84d','#43e08a','#4cc3ff','#ff6fd0'];
 let n=0;for(let x=x0;x<x1;x+=span){
  g.strokeStyle='#1d3a2a';g.lineWidth=2;g.beginPath();g.moveTo(x,y0);g.quadraticCurveTo(x+span/2,y0+22,x+span,y0);g.stroke();
  for(const u of [.17,.5,.83]){const bx=x+span*u,by=y0+44*u*(1-u),col=cols[n%5],on=(Math.floor(t/450)+n)%3!==0;n++;
   if(on){g.globalAlpha=.28;g.fillStyle=col;g.beginPath();g.arc(bx,by+11,11,0,7);g.fill();g.globalAlpha=1}
   R(bx-3,by,6,5,'#5c6b63');
   g.fillStyle=col;g.globalAlpha=on?1:.4;g.beginPath();g.ellipse(bx,by+11,4.5,7,0,0,7);g.fill();g.globalAlpha=1;
   if(on)R(bx-2,by+7,2,3,'#ffffff')}}}
function tree(x,y,s,theme){R(x-s,y-s*2,s*2,s*2,'#6b4226');for(let t=0;t<3;t++)for(let r=0;r<4;r++){const w=(r+1+t)*s;R(x-w,y-s*2-(3-t)*s*3+r*s,w*2,s,theme.tree)}
 R(x-s,y-s*15,s*2,s*2,'#f2d44e');[['#cc2f74',-2,-5],['#f2d44e',2,-8],['#2292b4',-1,-10],['#cc2f74',3,-4]].forEach(([c,i,j])=>R(x+i*s,y+j*s,s,s,c))}
function house(x,y,theme){R(x,y-30,44,30,theme.house);R(x+8,y-22,10,10,'#ffd86b');R(x+28,y-20,9,20,'#3a2118');R(x+32,y-50,7,14,'#5a3020');for(let i=0;i<6;i++)R(x-4+i*4,y-34-i*4,52-i*8,4,'#fff')}

// ---------- board ----------
// with a maximum width, text that would not fit is drawn in a smaller size
function text(s,x,y,size,align,max=Infinity){g.fillStyle=profile.theme.ink;g.font='bold '+size+'px monospace';g.textAlign=align;
 const w=g.measureText(s).width;if(w>max)g.font='bold '+size*max/w+'px monospace';g.fillText(s,x,y)}
// a music note, struck through while the sound is off
function musicButton(){const {x,y,w,h}=MUSIC_BUTTON,ink='#241418';
 R(x,y,w,h,'#f4efe6');g.strokeStyle=ink;g.lineWidth=1.5;g.strokeRect(x,y,w,h);
 R(x+10,y+3,2,10,ink);R(x+12,y+3,3,3,ink);R(x+6,y+10,6,5,ink);
 if(!soundOn){g.strokeStyle='#cc2f74';g.lineWidth=2;g.beginPath();g.moveTo(x+3,y+h-3);g.lineTo(x+w-3,y+3);g.stroke()}}

export function draw(t){
 const {snake,prev,bonus,food,score,state,packed,face,acc}=game,{theme,skin,player,best}=profile,{k,ox,oy}=view;
 g.setTransform(1,0,0,1,0,0);R(0,0,cv.width,cv.height,theme.sky);
 g.setTransform(k,0,0,k,ox,oy);g.imageSmoothingEnabled=false;
 for(let i=0;i<60;i++){const s=i%5?2:4;R((i*97)%VW,((i*53)+t*(.012+(i%4)*.004))%VH,s,s,theme.snow)}
 lights(t);
 // score and record stay clear of the pause button between them, however many digits they have
 const left=BX+4,right=BX+W*CELL-4,gap=6;
 text('Pontos: '+score,left,70,19,'left',PAUSE_BUTTON.x-gap-left);if(player)text(player.name,left,92,13,'left');
 text('Recorde: '+best,right,70,14,'right',right-PAUSE_BUTTON.x-PAUSE_BUTTON.w-gap);
 if(player){const x=BX+W*CELL-4;g.fillStyle='#f2d44e';g.beginPath();g.arc(x-6,87,6,0,7);g.fill();R(x-7,84,2,6,'#c9802f');
  text((player.coins||0)+'',x-18,92,13,'right')}
 if(state==='play'||state==='paused'){const {x,y,w,h}=PAUSE_BUTTON;
  R(x,y,w,h,'#f4efe6');g.strokeStyle='#241418';g.lineWidth=2;g.strokeRect(x,y,w,h);R(x+13,y+7,5,h-14,'#241418');R(x+w-18,y+7,5,h-14,'#241418');musicButton()}
 // discreet game name under the pause button
 g.globalAlpha=.6;text('papanetone.io',VW/2,111,11,'center');g.globalAlpha=1;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)R(BX+x*CELL,BY+y*CELL,CELL,CELL,(x+y)%2?theme.a:theme.b);
 g.strokeStyle=theme.edge;g.lineWidth=5;g.strokeRect(BX-2.5,BY-2.5,W*CELL+5,H*CELL+5);
 const ground=VH-22;for(let i=-Math.ceil(ox/k/20)*20;i<VW+ox/k;i+=20)R(i,ground-(i%60?0:6),21,30+oy/k,theme.ground);
 tree(34,VH-14,3,theme);tree(74,VH-8,2,theme);house(140,VH-14,theme);tree(250,VH-8,2,theme);tree(304,VH-14,3,theme);
 g.fillStyle='#4a5a6e';g.font='8px monospace';g.textAlign='center';g.fillText('By Laura, Isaque e Gabriel',VW/2,VH-3);
 const f=state==='play'||state==='paused'?Math.min(acc/delay(score),1):1;
 // shortest step between two cells on a board that wraps around
 const delta=(a,b,size)=>{const d=b-a;return d>1?d-size:d<-1?d+size:d};
 // draws one segment; while it crosses an edge it is drawn on both sides, clipped to the board
 const segment=(i,paint)=>{const a=prev[i],b=snake[i],dx=delta(a.x,b.x,W),dy=delta(a.y,b.y,H);
  const x=BX+(a.x+dx*f)*CELL,y=BY+(a.y+dy*f)*CELL;
  if(dx===b.x-a.x&&dy===b.y-a.y)return paint(x,y);
  g.save();g.beginPath();g.rect(BX,BY-36,W*CELL,H*CELL+36);g.clip();
  paint(x,y);paint(x-Math.sign(dx)*W*CELL,y-Math.sign(dy)*H*CELL);g.restore()};
 for(let i=snake.length-1;i>0;i--)segment(i,(x,y)=>{
  if(i===1&&packed){const d=CELL*1.5;g.drawImage(imgBig,x+(CELL-d)/2,y+CELL-d,d,d);
   g.fillStyle='#fff';g.strokeStyle='#241418';g.lineWidth=3;g.font='bold 12px monospace';g.textAlign='center';
   g.strokeText(packed,x+CELL/2,y+CELL-6);g.fillText(packed,x+CELL/2,y+CELL-6)}
  else g.drawImage(imgGifts[(i-1)%4],x,y,CELL,CELL)});
 const img=skin.frames[Math.floor(t/300)%skin.frames.length],sW=img.width*1.6,sH=img.height*1.6;
 segment(0,(x,y)=>{g.save();g.translate(x+CELL/2,y+CELL);g.scale(face,1);g.drawImage(img,-sW/2,-sH+3,sW,sH);g.restore()});
 // bonus tree: blinks in the corner, faster during the last second
 if(bonus){const on=Math.floor(t/(bonus.left<1000?90:220))%2===0,x=BX+bonus.x*CELL+CELL/2,y=BY+bonus.y*CELL+CELL;
  g.globalAlpha=on?.45:.12;g.fillStyle='#fff';g.fillRect(x-CELL/2,y-CELL,CELL,CELL);
  g.globalAlpha=on?1:.35;g.drawImage(bonus.img,x-19,y-46,38,47.5);g.globalAlpha=1}
 // treat on top, so the player never hides it
 if(food){const b=Math.sin(t/200)*2;g.drawImage(imgTreats[food.type||0],BX+food.x*CELL,BY+food.y*CELL+b,CELL,CELL)}
}
