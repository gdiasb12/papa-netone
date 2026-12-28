// boot and main loop
import {reset,tick} from './game.js';
import {resize,draw} from './render.js';
import {initMenu} from './ui/menu.js';
import {move} from './cloud/move.js';
import {initPanels} from './ui/panels.js';
import {initInput} from './input.js';

let last=0;
function loop(t){const dt=Math.min(t-last,100);last=t;tick(dt);draw(t);requestAnimationFrame(loop)}

// leaving for the new address, when that is switched on
if(!move()){
 initMenu();initPanels();initInput();
 addEventListener('resize',resize);
 reset();resize();requestAnimationFrame(loop);
}
