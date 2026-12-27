// canvas, logical layout and the mapping from screen to logical coordinates
export const cv=document.getElementById('c'),g=cv.getContext('2d');
export const VW=340,VH=750,CELL=32,BX=10,BY=124;
export const PAUSE_BUTTON={x:VW/2-22,y:62,w:44,h:32},COIN_AREA={x:VW-90,y:76,w:90,h:28};
export const view={k:1,ox:0,oy:0};

export function resize(){const dpr=devicePixelRatio||1,sw=cv.clientWidth,sh=cv.clientHeight;cv.width=sw*dpr;cv.height=sh*dpr;
 const s=Math.min(sw/VW,sh/VH);view.k=s*dpr;view.ox=(cv.width-VW*view.k)/2;view.oy=(cv.height-VH*view.k)/2}
export const R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
export const hit=(e,a)=>{const dpr=devicePixelRatio||1,x=(e.clientX*dpr-view.ox)/view.k,y=(e.clientY*dpr-view.oy)/view.k;
 return x>=a.x&&x<=a.x+a.w&&y>=a.y&&y<=a.y+a.h};
