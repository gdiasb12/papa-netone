// main menu: players, skin shop, scenery picker and ranking
import {BONUS_PER_COIN,themes} from '../config.js';
import {game,reset} from '../game.js';
import {profile,store,save} from '../storage.js';
import {playMusic,stopMusic,playEffect,toggleSound,soundOn} from '../audio.js';
import {skins,owns,equippedSkin} from '../sprites/characters.js';

const $=id=>document.getElementById(id);
const menu=$('menu'),msg=$('msg'),play=$('play'),picker=$('themes'),chips=$('chips'),skinBox=$('skins'),rank=$('rank');
const INTRO=msg.textContent;

export function renderPlayers(){const {players,player,viewed}=profile;
 chips.replaceChildren(...players.map(p=>{const b=document.createElement('button');b.textContent=p.name;b.setAttribute('aria-pressed',p===player);
  b.onclick=()=>choose(p);return b}));
 rank.replaceChildren(...[...players].sort((a,b)=>b.best-a.best).slice(0,5).map(p=>{const li=document.createElement('li');li.textContent=p.name+': '+p.best;return li}));
 [...skinBox.children].forEach((b,i)=>{const sk=skins[i],locked=!owns(player,sk);
  b.setAttribute('aria-pressed',sk===viewed);b.classList.toggle('locked',locked);b.lastChild.hidden=!locked});
 const coins=player&&player.coins||0;
 $('wallet').textContent=player?'Moedas: '+coins+' · como ganhar?':'';
 $('skinName').textContent=viewed.n+(owns(player,viewed)?'':' (bloqueado)');
 $('buy').hidden=!player||owns(player,viewed);$('buy').disabled=coins<viewed.price;
 $('buy').textContent=coins<viewed.price?'Custa '+viewed.price+' moedas':'Desbloquear por '+viewed.price+' moedas';
 $('sound').textContent=soundOn?'Música: ligada':'Música: desligada';
 play.disabled=!player}

function choose(p){profile.player=p;profile.best=p.best;profile.skin=profile.viewed=equippedSkin(p,p.skin);game.score=0;store.set('atual',p.name);renderPlayers()}
function equip(sk){const {player}=profile;profile.skin=sk;store.set('skin',sk.id);if(player){player.skin=sk.id;save()}}
export function start(){if(!profile.player)return;reset();game.state='play';menu.hidden=true;playMusic(true)}
export function showMenu(){game.state='menu';game.score=0;msg.textContent=INTRO;play.textContent='Jogar';renderPlayers();menu.hidden=false}
function showGameOver(text){
 stopMusic();
 msg.textContent=text+' Pontos: '+game.score+'. Recorde: '+profile.best+'.';play.textContent='Jogar de novo';renderPlayers();
 setTimeout(()=>menu.hidden=false,500)}

export function initMenu(){
 game.onEnd=showGameOver;
 game.onBonus=coin=>playEffect(coin?'coin':'tree');
 themes.forEach((th,i)=>{const b=document.createElement('button');b.style.background=th.sky;b.title=th.n;b.setAttribute('aria-label',th.n);
  b.setAttribute('aria-pressed',th===profile.theme);
  b.onclick=()=>{profile.theme=th;store.set('tema',i);document.body.style.background=th.sky;[...picker.children].forEach(c=>c.setAttribute('aria-pressed',c===b))};picker.appendChild(b)});
 skins.forEach(sk=>{const b=document.createElement('button'),i=new Image(),tag=document.createElement('small');
  i.src=sk.img.toDataURL();i.alt=sk.n;b.title=sk.n;tag.textContent=sk.price;b.append(i,tag);
  b.onclick=()=>{profile.viewed=sk;if(owns(profile.player,sk))equip(sk);renderPlayers()};skinBox.appendChild(b)});
 $('buy').onclick=()=>{const {player,viewed}=profile;if(!player||owns(player,viewed)||(player.coins||0)<viewed.price)return;
  player.coins-=viewed.price;player.owned=[...player.owned||[],viewed.id];equip(viewed);renderPlayers()};
 $('add').onsubmit=e=>{e.preventDefault();const {players}=profile,name=$('name').value.trim();if(!name)return;
  let p=players.find(q=>q.name.toLowerCase()===name.toLowerCase());
  // the first player inherits the record from the previous version
  if(!p){p={name,best:players.length?0:+store.get('recorde')||0,skin:profile.skin.id};players.push(p);save()}
  $('name').value='';$('name').blur();choose(p)};
 $('sound').onclick=()=>{toggleSound();renderPlayers()};
 play.onclick=start;
 renderPlayers()}
