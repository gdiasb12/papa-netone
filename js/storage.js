// everything saved on the device; keys and skin ids must not change
import {themes} from './config.js';
import {equippedSkin} from './sprites/characters.js';

export const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

let players=[];try{const v=JSON.parse(store.get('jogadores'));if(Array.isArray(v))players=v.filter(p=>p&&typeof p.name==='string')}catch(e){}
const player=players.find(p=>p.name===store.get('atual'))||players[0]||null;
const skin=equippedSkin(player,player?player.skin:store.get('skin'));

// current selection; viewed is the skin selected in the menu, possibly still locked
export const profile={players,player,skin,viewed:skin,best:player?player.best:0,theme:themes[+store.get('tema')]||themes[0]};
export const save=()=>store.set('jogadores',JSON.stringify(profile.players));
