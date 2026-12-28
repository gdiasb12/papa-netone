// keeps the players of this device and their cloud accounts in step
import {profile,store,save} from '../storage.js';
import * as db from './db.js';
import {merge} from './merge.js';

async function syncPlayer(p){
 if(p.taken)return;
 if(!p.code){p.code=db.newCode();p.pending=true;save()}
 if(p.pending){
  try{await db.createAccount(p)}
  catch(e){if(e.code!=='permission-denied')throw e;
   // the name exists: either an earlier attempt of ours got through, or it belongs to someone else
   try{await db.joinAccount(p.name,p.code)}
   catch(refused){if(!['permission-denied','not-found'].includes(refused.code))throw refused;
    delete p.code;delete p.pending;p.taken=true;save();return}}
  delete p.pending;save()}
 let remote;
 try{remote=await db.readAccount(p.name)}
 catch(e){if(e.code!=='permission-denied')throw e;
  // a new anonymous identity, after the browser data was cleared
  await db.joinAccount(p.name,p.code);remote=await db.readAccount(p.name)}
 merge(p,remote);save();
 await db.writeAccount(p)}

// one sync at a time, so a player is never created twice
let queue=Promise.resolve();
export function sync(players=profile.players){
 queue=queue.then(async()=>{for(const p of players){
  try{await syncPlayer(p)}catch(e){console.warn('sync failed',e.code||e.message)}}
  if(profile.player)profile.best=profile.player.best});
 return queue}

// brings an existing account to this device
export async function restore(name,code){
 name=name.trim();code=db.cleanCode(code);
 await db.joinAccount(name,code);
 const remote=await db.readAccount(name),key=db.nameKey(name);
 let p=profile.players.find(q=>db.nameKey(q.name)===key);
 if(!p){p={name:remote.name,best:0,skin:remote.skin};profile.players.push(p)}
 delete p.taken;delete p.pending;p.code=code;
 merge(p,remote);save();store.set('atual',p.name);
 return p}
