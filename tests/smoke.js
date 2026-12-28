// browser smoke test: node tests/smoke.js (needs playwright)
const {chromium,devices}=require('playwright');const assert=require('assert');const path=require('path');
const root=path.join(__dirname,'..');
(async()=>{const browser=await chromium.launch();const page=await browser.newPage({...devices['iPhone 13']});const errors=[];
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>m.type()==='error'&&errors.push(m.text()));
// records when each note was queued
await page.addInitScript(()=>{window.notes=[];const start=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(at){window.notes.push(Math.round(this.buffer.duration*100));return start.call(this,at)}});
// ES modules need http: serve the repository without starting a server
await page.route('http://game/**',r=>r.fulfill({path:path.join(root,new URL(r.request().url()).pathname.replace(/\/$/,'/index.html'))}));
await page.goto('http://game/');
const delays=await page.evaluate(async()=>{const {delay}=await import('/js/config.js');return [0,4,5,10,20,39,40,99].map(delay)});
assert.deepStrictEqual(delays,[260,260,230,200,170,170,140,140]);
await page.fill('#name','Ana');await page.press('#name','Enter');
await page.click('#skins button[title="Nenino Mey"]');assert(await page.isDisabled('#buy'));
await page.click('#wallet');assert((await page.textContent('#panelText')).includes('ganha 1 moeda'));await page.click('#panelOk');
await page.click('#play');await page.keyboard.press('Escape');assert.strictEqual(await page.textContent('#panelTitle'),'Pausa');
await page.click('#panelOk');
const result=await page.evaluate(async()=>{
 const {game,step}=await import('/js/game.js'),{profile}=await import('/js/storage.js');
 game.state='test';const out={};
 game.snake=[{x:9,y:5},{x:8,y:5}];game.prev=game.snake.slice();game.dir={x:1,y:0};game.queue=[];game.food={x:2,y:2};step();out.wrap=game.snake[0];
 for(let i=0;i<3;i++){game.snake=[{x:4,y:9},{x:3,y:9}];game.prev=game.snake.slice();game.dir={x:1,y:0};game.food={x:0,y:0};game.bonus={x:5,y:9,left:4000};step()}
 out.coins=profile.player.coins;
 game.snake=[{x:5,y:5},{x:5,y:6},{x:4,y:6},{x:4,y:5},{x:3,y:5}];game.prev=game.snake.slice();game.dir={x:-1,y:0};step();out.state=game.state;
 return out});
assert.deepStrictEqual(result,{wrap:{x:0,y:5},coins:1,state:'menu'});
await page.waitForSelector('#menu:not([hidden])');
// the big gift shows the score, grouping after grouping
const labels=await page.evaluate(async()=>{const {game,step,reset}=await import('/js/game.js');reset();game.state='test';game.treeAt=1e9;const seen=[];
 for(let round=0;round<3;round++){for(let i=0;i<4;i++){const h=game.snake[0];game.dir={x:1,y:0};game.queue=[];game.food={x:(h.x+1)%10,y:h.y};step()}
  const h=game.snake[0];game.food={x:0,y:0};game.bonus={x:(h.x+1)%10,y:h.y,left:4000};step();game.treeAt=1e9;seen.push([game.score,game.packed])}
 return seen});
for(const [score,packed] of labels)assert.strictEqual(packed,score,'big gift differs from the score');
// music: plays during the game, stops on pause and can be switched off
const count=()=>page.evaluate(()=>window.notes.length);
const playing=async()=>{const before=await count();await page.waitForTimeout(1200);return await count()>before};
await page.click('#play');assert(await playing(),'music did not start');
await page.keyboard.press('Escape');assert(!await playing(),'music kept playing on pause');
await page.click('#panelOk');assert(await playing(),'music did not resume');
// effects: a tree sound for two bonuses, the coin sound on the third
const effects=await page.evaluate(async()=>{const {game,collectBonus}=await import('/js/game.js');window.notes.length=0;const acc=game.acc;game.acc=-1e9;
 const heard=[];for(let i=0;i<3;i++){const before=window.notes.length;collectBonus();heard.push(window.notes.slice(before).pop())}game.acc=acc;return heard});
assert(effects[0]&&effects[0]===effects[1]&&effects[2]!==effects[0],'wrong effects: '+effects);
// the button under the coins switches the music without pausing the game
const tapMusic=async()=>{const spot=await page.evaluate(async()=>{const {view,MUSIC_BUTTON:b}=await import('/js/render.js');return {x:(view.ox+(b.x+b.w/2)*view.k)/devicePixelRatio,y:(view.oy+(b.y+b.h/2)*view.k)/devicePixelRatio}});await page.mouse.click(spot.x,spot.y)};
// kept still so the game does not end while listening
await page.evaluate(async()=>{const {game}=await import('/js/game.js');game.acc=-1e9});
await tapMusic();assert(!await playing(),'music button did not mute');
await tapMusic();assert(await playing(),'music button did not unmute');
// the score and the record never reach the pause button, however large they get
const overlaps=await page.evaluate(async()=>{const {g,draw,PAUSE_BUTTON:p}=await import('/js/render.js'),{game}=await import('/js/game.js'),{profile}=await import('/js/storage.js');
 const {score}=game,{best}=profile,fill=g.fillText,bad=[];let seen=0;
 g.fillText=function(s,x,y){const w=g.measureText(s).width;
  if(/^Pontos/.test(s)){seen++;if(x+w>=p.x)bad.push(s)}if(/^Recorde/.test(s)){seen++;if(x-w<=p.x+p.w)bad.push(s)}return fill.call(this,s,x,y)};
 for(const n of [0,99,194,1000,99999]){game.score=profile.best=n;draw(0)}
 delete g.fillText;game.score=score;profile.best=best;return {seen,bad}});
assert.deepStrictEqual(overlaps,{seen:10,bad:[]});
// a tap on the coins still opens their panel, right above the sound button
const coins=await page.evaluate(async()=>{const {view}=await import('/js/render.js');return {x:(view.ox+320*view.k)/devicePixelRatio,y:(view.oy+87*view.k)/devicePixelRatio}});
await page.mouse.click(coins.x,coins.y);assert((await page.textContent('#panelText')).includes('ganha 1 moeda'));
// the coin panel leads back to the pause panel, and that one to the game
await page.click('#panelOk');await page.click('#panelOk');
// switched off, the button also silences the effects, and the choice is remembered
await tapMusic();
const muted=await page.evaluate(async()=>{const {collectBonus}=await import('/js/game.js');const before=window.notes.length;collectBonus();return window.notes.length-before});
assert.strictEqual(muted,0,'effect played with the sound off');
await page.keyboard.press('Escape');await page.click('#panelQuit');
await page.click('#play');assert(!await playing(),'sound switch ignored on a new game');
await page.reload();assert.strictEqual(await page.evaluate(()=>localStorage.getItem('som')),'off');assert.strictEqual(await page.textContent('#chips button'),'Ana');
assert.deepStrictEqual(errors,[]);console.log('ok');await browser.close()})();
