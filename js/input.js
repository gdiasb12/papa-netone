// touch and keyboard controls
import {game,turn} from './game.js';
import {profile} from './storage.js';
import {cv,hit,PAUSE_BUTTON,MUSIC_BUTTON,COIN_AREA} from './render.js';
import {playMusic,toggleSound} from './audio.js';
import {pause,openPanel,confirmPanel,isPanelOpen} from './ui/panels.js';

const KEYS={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};

export function initInput(){
 let touch=null;
 addEventListener('pointerdown',e=>{
  if(e.target===cv&&(game.state==='play'||game.state==='paused')){
   if(hit(e,PAUSE_BUTTON))return pause();
   if(game.state==='play'&&hit(e,MUSIC_BUTTON)){if(toggleSound())playMusic();return}
   if(profile.player&&hit(e,COIN_AREA)){pause();return openPanel('coins')}}
  touch={x:e.clientX,y:e.clientY}});
 addEventListener('pointermove',e=>{if(!touch)return;const dx=e.clientX-touch.x,dy=e.clientY-touch.y;
  if(Math.max(Math.abs(dx),Math.abs(dy))<22)return;
  Math.abs(dx)>Math.abs(dy)?turn(Math.sign(dx),0):turn(0,Math.sign(dy));touch={x:e.clientX,y:e.clientY}});
 addEventListener('pointerup',()=>touch=null);addEventListener('pointercancel',()=>touch=null);
 addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const d=KEYS[e.key];
  if(d){e.preventDefault();turn(...d)}
  if(e.key==='Escape'||e.key==='p'){if(isPanelOpen())confirmPanel();else pause()}})}
