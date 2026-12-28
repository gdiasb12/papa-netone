// game rules; no drawing and no DOM here
import {W,H,SQUASH,BONUS_PER_COIN,CORNERS,delay} from './config.js';
import {profile,save} from './storage.js';
import {imgTreats,imgBonus} from './sprites/items.js';

export const game={state:'menu',snake:[],prev:[],dir:{x:1,y:0},queue:[],food:null,score:0,face:1,acc:0,
 bonus:null,treeAt:SQUASH,packed:0,trees:0,onEnd:()=>{},onBonus:()=>{}};

const same=(a,b)=>a.x===b.x&&a.y===b.y;
export function placeFood(){const {snake,bonus}=game,free=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!snake.some(s=>s.x===x&&s.y===y)&&!(bonus&&bonus.x===x&&bonus.y===y))free.push({x,y});
 const c=free[Math.floor(Math.random()*free.length)];
 return c?{...c,type:Math.floor(Math.random()*imgTreats.length)}:null}
export function reset(){const snake=[{x:4,y:9},{x:3,y:9}];
 Object.assign(game,{snake,prev:snake.map(s=>({...s})),dir:{x:1,y:0},queue:[],score:0,face:1,acc:0,bonus:null,treeAt:SQUASH,packed:0});
 game.food=placeFood()}
// the tree blinks in a corner for 3 to 5 seconds, then jumps to another one
export function placeTree(){const {bonus,food,snake}=game;
 const free=CORNERS.filter(c=>!(bonus&&same(c,bonus))&&!(food&&same(c,food))&&!snake.some(s=>same(s,c)));
 if(!free.length){game.bonus=null;return}
 const c=free[Math.floor(Math.random()*free.length)];
 game.bonus={x:c.x,y:c.y,left:3000+Math.random()*2000,img:imgBonus[game.trees++%imgBonus.length]}}
// every few trees or wreaths collected are worth one coin
export function collectBonus(){const p=profile.player;
 p.trees=(p.trees||0)+1;p.at=Date.now();
 const coin=p.trees%BONUS_PER_COIN===0;if(coin)p.coins=(p.coins||0)+1;save();game.onBonus(coin)}
// packs every gift in the tail into one big gift, labelled with the points delivered so far
function squash(){game.packed=game.score;game.snake.length=2;game.prev.length=2;game.bonus=null;game.treeAt=game.score+SQUASH}
export function turn(x,y){if(game.state!=='play')return;const {queue}=game,d=queue.length?queue[queue.length-1]:game.dir;
 if((d.x===x&&d.y===y)||(d.x===-x&&d.y===-y)||queue.length>1)return;queue.push({x,y})}
export function step(){
 if(game.queue.length)game.dir=game.queue.shift();if(game.dir.x)game.face=game.dir.x;
 const {snake,dir,food}=game;
 // leaving one edge brings the player back on the opposite one
 const head={x:(snake[0].x+dir.x+W)%W,y:(snake[0].y+dir.y+H)%H};
 const eats=food&&same(head,food);
 const body=eats?snake:snake.slice(0,-1); // the tail tip moves away on this step
 if(body.some(s=>same(s,head)))return end('Ho ho... tropeçou nos presentes!');
 game.prev=snake.map(s=>({...s}));
 snake.unshift(head);
 if(eats){game.prev.push({...game.prev[game.prev.length-1]});game.score++;
  if(game.score>profile.best){profile.best=game.score;profile.player.best=game.score;save()}
  game.food=placeFood();if(!game.food)return end('Você entregou o Natal inteiro!')}
 else snake.pop();
 if(game.bonus&&same(head,game.bonus)){collectBonus();squash()}
 if(!game.bonus&&game.score>=game.treeAt)placeTree();
}
function end(text){game.state='menu';game.prev=game.snake.map(s=>({...s}));game.onEnd(text)}
// advances the clock while a game is running
export function tick(dt){if(game.state!=='play')return;
 if(game.bonus&&(game.bonus.left-=dt)<=0)placeTree();
 game.acc+=dt;const d=delay(game.score);if(game.acc>=d){game.acc-=d;step()}}
