// main menu: players, skin shop, scenery picker and ranking
import {BONUS_PER_COIN,themes} from '../config.js';
import {game,reset} from '../game.js';
import {profile,store,save} from '../storage.js';
import {playMusic,stopMusic,playEffect} from '../audio.js';
import {sync,restore} from '../cloud/sync.js';
import {nameTaken,nameKey,topPlayers} from '../cloud/db.js';
import {skins,owns,equippedSkin} from '../sprites/characters.js';

const $=id=>document.getElementById(id);
const menu=$('menu'),msg=$('msg'),play=$('play'),picker=$('themes'),chips=$('chips'),skinBox=$('skins'),rank=$('rank');
const INTRO=msg.textContent;

// code of the current player, or the way out when the name belongs to someone else
function renderAccount(){const {player}=profile;
 $('code').textContent=player&&player.code&&!player.pending?'Seu código para outro celular: '+player.code:'';
 $('rename').hidden=!(player&&player.taken);
 if(player&&player.taken)$('renameText').textContent='Já existe um "'+player.name+'" no ranking. Escolha outro nome:'}

async function renderRanking(){let top;try{top=await topPlayers()}catch(e){return}
 $('globalTitle').hidden=!top.length;
 $('global').replaceChildren(...top.map(p=>{const li=document.createElement('li');li.textContent=p.name+': '+p.best;return li}))}

// sends what changed, then shows the result
export const refreshCloud=()=>sync().then(()=>{renderPlayers();return renderRanking()});

// a name already used by someone else; offline it is accepted and checked later
async function refused(name){
 if(profile.players.some(p=>nameKey(p.name)===nameKey(name)))return false;
 try{return await Promise.race([nameTaken(name),new Promise(r=>setTimeout(r,3000,false))])}catch(e){return false}}

const cleanName=text=>text.replace(/\//g,'-').replace(/^(\.+|__.*__)$/,'').trim();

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
 renderAccount();$('rankTitle').hidden=!players.length;
 play.disabled=!player}

function choose(p){profile.player=p;profile.best=p.best;profile.skin=profile.viewed=equippedSkin(p,p.skin);game.score=0;store.set('atual',p.name);renderPlayers()}
function equip(sk){const {player}=profile;profile.skin=sk;store.set('skin',sk.id);if(player){player.skin=sk.id;save()}}
export function start(){if(!profile.player)return;reset();game.state='play';menu.hidden=true;playMusic(true)}
export function showMenu(){game.state='menu';game.score=0;msg.textContent=INTRO;play.textContent='Jogar';renderPlayers();menu.hidden=false}
function showGameOver(text){
 stopMusic();
 msg.textContent=text+' Pontos: '+game.score+'. Recorde: '+profile.best+'.';play.textContent='Jogar de novo';renderPlayers();
 setTimeout(()=>menu.hidden=false,500);refreshCloud()}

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
  player.coins-=viewed.price;player.owned=[...player.owned||[],viewed.id];player.at=Date.now();equip(viewed);renderPlayers();refreshCloud()};
 $('add').onsubmit=async e=>{e.preventDefault();const {players}=profile,name=cleanName($('name').value);if(!name)return;
  let p=players.find(q=>nameKey(q.name)===nameKey(name));
  if(!p&&await refused(name)){$('note').textContent='Esse nome já existe. Escolha outro, ou toque em "Já tenho conta".';return}
  // the first player inherits the record from the previous version
  if(!p){p={name,best:players.length?0:+store.get('recorde')||0,skin:profile.skin.id};players.push(p);save()}
  $('note').textContent='';$('name').value='';$('name').blur();choose(p);refreshCloud()};
 $('rename').onsubmit=async e=>{e.preventDefault();const p=profile.player,name=cleanName($('newName').value);if(!p||!name)return;
  if(profile.players.some(q=>q!==p&&nameKey(q.name)===nameKey(name))||await refused(name)){$('note').textContent='Esse nome também já existe.';return}
  p.name=name;delete p.taken;save();$('note').textContent='';$('newName').value='';choose(p);refreshCloud()};
 $('haveAccount').onclick=()=>$('restore').hidden=!$('restore').hidden;
 $('restore').onsubmit=async e=>{e.preventDefault();
  try{const p=await restore($('oldName').value,$('oldCode').value);$('restore').hidden=true;$('note').textContent='';choose(p);refreshCloud()}
  catch(err){$('note').textContent=['permission-denied','not-found'].includes(err.code)?'Nome ou código não conferem.':'Sem conexão. Tente de novo.'}};
 play.onclick=start;
 renderPlayers();refreshCloud()}
