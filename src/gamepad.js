/* MINI FC27 — suporte básico a controles Gamepad API.
   Mapeamento padrão: analógico esquerdo, A=passe, B=chute, X=trocar atleta. */
(()=>{'use strict';
let previous=[],connected=false;
const keys=['w','a','s','d'];
function key(name,down){window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{key:name,code:name===' '?'Space':name.toUpperCase(),bubbles:true}))}
function poll(){
 const pads=Array.from(navigator.getGamepads?.()||[]).filter(Boolean);
 const pad=pads[0];
 if(pad){
  if(!connected){connected=true;console.info('MINI FC27: controle conectado',pad.id)}
  const x=pad.axes[0]||0,z=pad.axes[1]||0;
  key('a',x<-.22);key('d',x>.22);key('w',z<-.22);key('s',z>.22);
  const now=pad.buttons.map(b=>!!b.pressed);
  if(now[0]&&!previous[0])key('e',true);
  if(!now[0]&&previous[0])key('e',false);
  if(now[1]&&!previous[1])key(' ',true);
  if(!now[1]&&previous[1])key(' ',false);
  if(now[2]&&!previous[2])key('q',true);
  if(!now[2]&&previous[2])key('q',false);
  previous=now;
 }else if(connected){connected=false;previous=[];keys.forEach(k=>key(k,false));}
 requestAnimationFrame(poll);
}
window.addEventListener('gamepadconnected',e=>console.info('MINI FC27: Gamepad conectado',e.gamepad.id));
window.addEventListener('gamepaddisconnected',()=>{connected=false;previous=[];keys.forEach(k=>key(k,false))});
if('getGamepads'in navigator)requestAnimationFrame(poll);
})();