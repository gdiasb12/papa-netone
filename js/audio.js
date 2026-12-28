// soundtrack and effects, played from our own recordings; the music follows the game speed
import {delay} from './config.js';
import {game} from './game.js';
import {store} from './storage.js';

// "Jingle Bells" (public domain) as [midi note, beats]
const G4=67,A4=69,B4=71,C=72,D=74,E=76,F=77,G=79,A=81;
// chorus: "Bate o sino, pequenino"
const START=[[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1],[D,1],[E,4],[F,1],[F,1],[F,1],[F,1],[F,1],[E,1],[E,1],[E,.5],[E,.5]];
const CHORUS=[...START,[E,1],[D,1],[D,1],[E,1],[D,2],[G,2],...START,[G,1],[G,1],[F,1],[D,1],[C,4]];
// verse: "Hoje a noite é bela"
const RISE=[[G4,1],[E,1],[D,1],[C,1]];
const VERSE=[...RISE,[G4,3],[G4,.5],[G4,.5],...RISE,[A4,4],[A4,1],[F,1],[E,1],[D,1],[B4,4],[G,1],[G,1],[F,1],[D,1],[E,4],
 ...RISE,[G4,4],...RISE,[A4,3],[A4,1],[A4,1],[F,1],[E,1],[D,1],[G,1],[G,1],[G,1],[G,1],[A,1],[G,1],[F,1],[D,1],[C,2],[G,2]];
const SONG=[...CHORUS,...VERSE];
const NOTE=E; // the pitch of note.mp3; other notes change its playback rate

// light reverb shared by every sound: length in seconds and how much of it is heard
const REVERB_SECONDS=1.1,REVERB_LEVEL=.18;

let ctx=null,out=null,bus=null,timer=null,index=0,next=0;
const buffers={};
export let soundOn=store.get('som')!=='off';

function load(name){fetch('assets/sounds/'+name+'.mp3').then(r=>r.arrayBuffer())
 .then(data=>new Promise((ok,fail)=>ctx.decodeAudioData(data,ok,fail)))
 .then(b=>buffers[name]=b).catch(e=>console.error('sound not loaded: '+name,e))}

// every sound goes to the speakers dry and through the reverb, so none of them ends abruptly
function createOutput(){const input=ctx.createGain(),room=ctx.createConvolver(),wet=ctx.createGain();
 const length=Math.round(ctx.sampleRate*REVERB_SECONDS),impulse=ctx.createBuffer(2,length,ctx.sampleRate);
 for(let c=0;c<2;c++){const d=impulse.getChannelData(c);for(let i=0;i<length;i++)d[i]=(Math.random()*2-1)*Math.exp(-6*i/length)}
 room.buffer=impulse;wet.gain.value=REVERB_LEVEL;
 input.connect(ctx.destination);input.connect(room).connect(wet).connect(ctx.destination);return input}

// must be called from a tap or key press the first time, or the browser stays mute
function unlock(){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return false;
 if(!ctx){ctx=new Audio();out=createOutput();['note','coin','tree'].forEach(load)}
 ctx.resume();return true}

function play(name,out,{at=0,rate=1,volume=1}={}){const buffer=buffers[name];if(!buffer)return;
 const source=ctx.createBufferSource(),gain=ctx.createGain();
 source.buffer=buffer;source.playbackRate.value=rate;gain.gain.value=volume;
 source.connect(gain).connect(out);source.start(at)}
const note=(midi,at,volume=.45)=>play('note',bus,{at,rate:2**((midi-NOTE)/12),volume});

// queues the notes that are about to play, so each one uses the current speed
function schedule(){if(!buffers.note){next=ctx.currentTime+.05;return}
 while(next<ctx.currentTime+.1){const [midi,beats]=SONG[index++%SONG.length];
  note(midi,next);next+=beats*(150+delay(game.score))/1000}}

function silence(){clearInterval(timer);timer=null;if(!bus)return;
 const old=bus;bus=null;old.gain.setTargetAtTime(0,ctx.currentTime,.02);setTimeout(()=>old.disconnect(),200)}
function newBus(){bus=ctx.createGain();bus.connect(out)}

export function playMusic(fromStart){silence();if(fromStart)index=0;
 // unlocked even with the sound off, so it can be switched on in the middle of a game
 if(!unlock()||!soundOn)return;
 newBus();next=ctx.currentTime+.05;timer=setInterval(schedule,25)}
export const pauseMusic=silence;
// the song breaks off and two soft low notes close the game
export function stopMusic(){if(!timer)return;silence();newBus();
 note(67,ctx.currentTime+.08,.35);note(60,ctx.currentTime+.3,.35)}
export function playEffect(name){if(ctx&&soundOn)play(name,out,{volume:.8})}
export function toggleSound(){soundOn=!soundOn;store.set('som',soundOn?'on':'off');if(!soundOn)silence();return soundOn}
