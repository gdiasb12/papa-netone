// synthesized xylophone soundtrack that follows the game speed; no audio files
import {delay} from './config.js';
import {game} from './game.js';
import {store} from './storage.js';

// "Jingle Bells" chorus (public domain) as [midi note, beats]
const E=76,F=77,G=79,C=72,D=74;
const START=[[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1],[D,1],[E,4],[F,1],[F,1],[F,1],[F,1],[F,1],[E,1],[E,1],[E,.5],[E,.5]];
const SONG=[...START,[E,1],[D,1],[D,1],[E,1],[D,2],[G,2],...START,[G,1],[G,1],[F,1],[D,1],[C,4]];

let ctx=null,bus=null,timer=null,index=0,next=0;
export let soundOn=store.get('som')!=='off';

// a struck bar: fundamental plus a higher partial that dies away sooner
function strike(midi,at,volume=.18){const f=440*2**((midi-69)/12);
 for(const [ratio,level,length] of [[1,1,.45],[3,.35,.12]]){const o=ctx.createOscillator(),v=ctx.createGain();
  o.frequency.value=f*ratio;v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(volume*level,at+.005);
  v.gain.exponentialRampToValueAtTime(.001,at+length);o.connect(v).connect(bus);o.start(at);o.stop(at+length)}}

// queues the notes that are about to play, so each one uses the current speed
function schedule(){while(next<ctx.currentTime+.1){const [midi,beats]=SONG[index++%SONG.length];
 strike(midi,next);next+=beats*(150+delay(game.score))/1000}}

function silence(){clearInterval(timer);timer=null;if(!bus)return;
 const old=bus;bus=null;old.gain.setTargetAtTime(0,ctx.currentTime,.02);setTimeout(()=>old.disconnect(),200)}
function newBus(){bus=ctx.createGain();bus.connect(ctx.destination)}

// must be called from a tap or key press the first time, or the browser stays mute
export function playMusic(fromStart){silence();if(fromStart)index=0;
 const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
 // unlocked even with the sound off, so it can be switched on in the middle of a game
 ctx=ctx||new Audio();ctx.resume();if(!soundOn)return;newBus();next=ctx.currentTime+.05;timer=setInterval(schedule,25)}
export const pauseMusic=silence;
// the song breaks off and two soft low notes close the game
export function stopMusic(){if(!timer)return;silence();newBus();
 strike(67,ctx.currentTime+.08,.14);strike(60,ctx.currentTime+.26,.14)}
export function toggleSound(){soundOn=!soundOn;store.set('som',soundOn?'on':'off');if(!soundOn)silence();return soundOn}
