import {W,H,delay} from '../config.js';
import {game} from '../game.js';
import {profile} from '../storage.js';
import {imgGifts,imgBig,imgTreats} from '../sprites/items.js';
import {cv,g,view,VW,VH,CELL,BX,BY,PAUSE_BUTTON,R} from './canvas.js';
import {lights,tree,house} from './scenery.js';

function text(s,x,y,size,align){g.fillStyle=profile.theme.ink;g.font='bold '+size+'px monospace';g.textAlign=align;g.fillText(s,x,y)}
export function draw(t){
 const {snake,prev,bonus,food,score,state,packed,face,acc}=game,{theme,skin,player,best}=profile,{k,ox,oy}=view;
 g.setTransform(1,0,0,1,0,0);R(0,0,cv.width,cv.height,theme.sky);
 g.setTransform(k,0,0,k,ox,oy);g.imageSmoothingEnabled=false;
 for(let i=0;i<60;i++){const s=i%5?2:4;R((i*97)%VW,((i*53)+t*(.012+(i%4)*.004))%VH,s,s,theme.snow)}
 lights(t);
 text('Pontos: '+score,BX+4,70,19,'left');if(player)text(player.name,BX+4,92,13,'left');text('Recorde: '+best,BX+W*CELL-4,70,14,'right');
 if(player){const x=BX+W*CELL-4;g.fillStyle='#f2d44e';g.beginPath();g.arc(x-6,87,6,0,7);g.fill();R(x-7,84,2,6,'#c9802f');
  text((player.coins||0)+'',x-18,92,13,'right')}
 if(state==='play'||state==='paused'){const {x,y,w,h}=PAUSE_BUTTON;
  R(x,y,w,h,'#f4efe6');g.strokeStyle='#241418';g.lineWidth=2;g.strokeRect(x,y,w,h);R(x+13,y+7,5,h-14,'#241418');R(x+w-18,y+7,5,h-14,'#241418')}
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
