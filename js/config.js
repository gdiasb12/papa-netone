// board size and game balance
export const W=10,H=17;
export const SQUASH=5; // points before the first bonus item, and between one and the next
export const BONUS_PER_COIN=3;
export const CORNERS=[{x:0,y:0},{x:W-1,y:0},{x:0,y:H-1},{x:W-1,y:H-1}];
// milliseconds per cell: one step faster at each mark, the gaps doubling up to the top speed
export const SPEED_UPS=[5,10,20,40];
export const delay=score=>260-30*SPEED_UPS.filter(mark=>score>=mark).length;

export const themes=[
 {n:'Noite de Natal',sky:'#101c40',a:'#1b2f5c',b:'#203667',edge:'#f2d44e',snow:'#ffffff',tree:'#1f6e52',ground:'#dfeaf7',house:'#8a3b3b',ink:'#fff'},
 {n:'Neve',sky:'#bfe0f2',a:'#f4f9fd',b:'#e4f0f9',edge:'#c0303a',snow:'#ffffff',tree:'#2f8f66',ground:'#ffffff',house:'#c0303a',ink:'#17324d'},
 {n:'Vermelho festivo',sky:'#7c1420',a:'#96202c',b:'#a32835',edge:'#f2d44e',snow:'#ffe9c2',tree:'#1f6e4a',ground:'#f7efe2',house:'#5a3020',ink:'#fff'},
 {n:'Verde pinheiro',sky:'#0f3b2c',a:'#17513c',b:'#1c5c45',edge:'#d93a46',snow:'#eafff3',tree:'#4fa06f',ground:'#eef6ee',house:'#9a2c34',ink:'#fff'}];
