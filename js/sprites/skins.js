import {toImage} from './draw.js';
import {santa,classicSanta} from './characters/santa.js';
import {elf} from './characters/elf.js';
import {grumpy} from './characters/grumpy.js';
import {snowman} from './characters/snowman.js';
import {cookie} from './characters/cookie.js';
import {custa} from './characters/custa-custa.js';
import {reindeer} from './characters/reindeer.js';
import {ney} from './characters/nenino-mey.js';

// price 0 means the skin is free
export const skins=[['noel','Nanai Poel',0,santa()],['classico','Papai Noelson',0,classicSanta()],['duende','Gnomio',0,elf()],['rabugento','Rabujo',0,grumpy()],
 ['snowman','Boneve de Neco',5,snowman()],['cookie','Bicoito',5,cookie()],['custa','Custa-custa',10,custa(0),custa(1)],
 ['reindeer','Cabrito das Neves',10,reindeer()],['ney','Nenino Mey',20,ney()]]
 .map(([id,n,price,...frames])=>({id,n,price,frames:frames.map(toImage),get img(){return this.frames[0]}}));
export const owns=(p,sk)=>!sk.price||!!(p&&p.owned&&p.owned.includes(sk.id));
export const equippedSkin=(p,id)=>{const sk=skins.find(x=>x.id===id);return sk&&owns(p,sk)?sk:skins[0]};
