// pause and coin help panel
import {SQUASH,BONUS_PER_COIN} from '../config.js';
import {game} from '../game.js';
import {profile} from '../storage.js';
import {skins} from '../sprites/characters.js';
import {playMusic,pauseMusic} from '../audio.js';
import {showMenu} from './menu.js';

const $=id=>document.getElementById(id);
let panelKind=null; // 'pause', 'coins' or null
export const isPanelOpen=()=>!!panelKind;
export function openPanel(kind){panelKind=kind;const {score}=game;
 $('panelTitle').textContent=kind==='pause'?'Pausa':'Moedas';
 $('panelText').textContent=kind==='pause'?'Você está com '+score+(score===1?' ponto.':' pontos.'):coinHelp();
 $('panelOk').textContent=kind==='pause'?'Continuar':'Entendi';
 $('panelQuit').hidden=kind!=='pause';$('panel').hidden=false}
function closePanel(){panelKind=null;$('panel').hidden=true}
function coinHelp(){const {player}=profile,coins=player&&player.coins||0,left=BONUS_PER_COIN-(player&&player.trees||0)%BONUS_PER_COIN;
 const prices=[...new Set(skins.filter(x=>x.price).map(x=>x.price))].map(price=>
  price+' moedas: '+skins.filter(x=>x.price===price).map(x=>x.n).join(' e '));
 return 'A partir de '+SQUASH+' pontos, uma árvore ou guirlanda pisca em um dos cantos. A cada '+BONUS_PER_COIN+' que você pegar, ganha 1 moeda.\n\n'+
  'Use as moedas para desbloquear personagens:\n'+prices.join('\n')+'\n\n'+
  'Você tem '+coins+(coins===1?' moeda':' moedas')+'. Faltam '+left+(left===1?' enfeite':' enfeites')+' para a próxima.'}
export function pause(){if(game.state!=='play')return;game.state='paused';game.queue=[];pauseMusic();openPanel('pause')}
function resume(){closePanel();game.state='play';playMusic()}
// the coin help returns to the pause panel when opened during a game
export function confirmPanel(){if(panelKind==='coins'){if(game.state==='paused')openPanel('pause');else closePanel()}else resume()}
function quit(){closePanel();showMenu()}

export function initPanels(){
 $('wallet').onclick=()=>openPanel('coins');$('panelOk').onclick=confirmPanel;$('panelQuit').onclick=quit;
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})}
