// Firestore access; every function rejects when offline or refused, so the game never depends on it
import {firebaseConfig,SDK} from './config.js';

// no look-alike characters (0/O, 1/I)
const ALPHABET='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const newCode=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(n=>ALPHABET[n%32]).join('');
export const cleanCode=text=>text.toUpperCase().replace(/[^A-Z0-9]/g,'');
// the name in lower case is the document id, which makes names unique; firestore.rules only lowers
// ASCII letters by itself, so both sides convert this same set of accented ones
export const nameKey=name=>name.trim().replace(/[A-ZÀÁÂÃÄÇÈÉÊËÌÍÎÏÑÒÓÔÕÖÙÚÛÜ]/g,c=>c.toLowerCase());

let connection=null;
function connect(){
 connection=connection||(async()=>{
  // loaded on demand: the game still works where the SDK is blocked
  const [app,auth,fs]=await Promise.all(['app','auth','firestore-lite'].map(n=>import(SDK+'firebase-'+n+'.js')));
  const instance=app.initializeApp(firebaseConfig),session=auth.getAuth(instance),db=fs.getFirestore(instance);
  await session.authStateReady();
  if(!session.currentUser)await auth.signInAnonymously(session);
  return {fs,db,uid:session.currentUser.uid}})();
 connection.catch(()=>connection=null);
 return connection}

const ref=(c,collection,name)=>c.fs.doc(c.db,collection,nameKey(name));
const publicData=(p,c)=>({name:p.name,best:p.best||0,skin:p.skin||'noel',updatedAt:c.fs.serverTimestamp()});
const privateData=p=>({coins:p.coins||0,trees:p.trees||0,owned:p.owned||[],at:p.at||0});

export async function nameTaken(name){const c=await connect();return (await c.fs.getDoc(ref(c,'players',name))).exists()}

export async function createAccount(p){const c=await connect(),batch=c.fs.writeBatch(c.db);
 batch.set(ref(c,'players',p.name),publicData(p,c));
 batch.set(ref(c,'accounts',p.name),{...privateData(p),code:p.code,devices:[c.uid],updatedAt:c.fs.serverTimestamp()});
 await batch.commit()}

// adds this device to an account; refused unless the code is right
export async function joinAccount(name,code){const c=await connect();
 await c.fs.updateDoc(ref(c,'accounts',name),{devices:c.fs.arrayUnion(c.uid),proof:code+':'+c.uid,updatedAt:c.fs.serverTimestamp()})}

export async function readAccount(name){const c=await connect();
 const [player,account]=await Promise.all(['players','accounts'].map(x=>c.fs.getDoc(ref(c,x,name))));
 return {...player.data(),...account.data()}}

export async function writeAccount(p){const c=await connect(),batch=c.fs.writeBatch(c.db);
 batch.update(ref(c,'players',p.name),publicData(p,c));
 batch.update(ref(c,'accounts',p.name),{...privateData(p),updatedAt:c.fs.serverTimestamp()});
 await batch.commit()}

export async function topPlayers(size=10){const c=await connect(),{fs}=c;
 const found=await fs.getDocs(fs.query(fs.collection(c.db,'players'),fs.orderBy('best','desc'),fs.limit(size)));
 return found.docs.map(d=>d.data())}
