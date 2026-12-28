// moving to the new address: saved data stays with the old one, so it travels in the link
import {profile,store,save} from '../storage.js';
import {NEW_SITE,MOVE_TO_NEW_SITE} from './config.js';
import {merge} from './merge.js';

const PREFERENCES=['atual','tema','som','skin','recorde'];

export function packData(){const prefs={};for(const k of PREFERENCES){const v=store.get(k);if(v!==null)prefs[k]=v}
 return encodeURIComponent(JSON.stringify({players:profile.players,prefs}))}

export function importData(text){let data;try{data=JSON.parse(decodeURIComponent(text))}catch(e){return false}
 if(!data||!Array.isArray(data.players))return false;
 for(const incoming of data.players){if(!incoming||typeof incoming.name!=='string')continue;
  const p=profile.players.find(q=>q.name.toLowerCase()===incoming.name.toLowerCase());
  if(p)merge(p,incoming);else profile.players.push(incoming)}
 // what is already chosen on the new address wins
 for(const k of PREFERENCES)if(data.prefs&&typeof data.prefs[k]==='string'&&store.get(k)===null)store.set(k,data.prefs[k]);
 save();return true}

// runs before the game starts; returns true when the page is leaving
export function move(){
 if(MOVE_TO_NEW_SITE&&location.hostname.endsWith('.github.io')){location.replace(NEW_SITE+'#mover='+packData());return true}
 if(location.hash.startsWith('#mover=')){const ok=importData(location.hash.slice(7));
  history.replaceState(null,'',location.pathname);
  // reload so the imported choices are read from the start
  if(ok){location.reload();return true}}
 return false}
