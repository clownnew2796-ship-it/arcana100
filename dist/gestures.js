// Pointer gestures are shortcuts; buttons retain all functionality.
function classifyHandGesture(dx,dy,elapsed){if(Math.abs(dx)>=55&&Math.abs(dx)>Math.abs(dy)*1.5)return dx<0?'next':'previous';if(Math.hypot(dx,dy)<=10&&elapsed>=450)return 'hold';return 'tap'}
(()=>{let active=null,suppress=null,preview=null;
function stopTimer(){if(active?.timer)clearTimeout(active.timer)}
function rememberSuppression(){suppress={until:Date.now()+700}}
function release(){stopTimer();active=null;if(preview){if(preview.open)preview.close();preview=null}}
document.addEventListener('pointerdown',e=>{if(active){rememberSuppression();release();return}if(e.pointerType==='mouse'&&e.button!==0)return;let hand=e.target.closest('.battle-hand');if(!hand||S?.phase!=='battle'||view!=='battle')return;let button=e.target.closest('.card-play'),tile=button?.closest('.hand-card'),k=tile?handPage*handPageSize+Array.from(hand.children).indexOf(tile):-1;active={pointer:e.pointerId,x:e.clientX,y:e.clientY,time:Date.now(),moved:false,held:false,k,id:k>=0?S.hand[k]:null,timer:null};if(button){active.timer=setTimeout(()=>{if(!active||active.moved||S.phase!=='battle'||S.hand[active.k]!==active.id)return;active.held=true;rememberSuppression();inspect(active.id);preview=document.querySelector('#detail')},450)}},{passive:true});
document.addEventListener('pointermove',e=>{if(!active||e.pointerId!==active.pointer)return;if(Math.hypot(e.clientX-active.x,e.clientY-active.y)>10){active.moved=true;stopTimer()}},{passive:true});
document.addEventListener('pointerup',e=>{if(!active||e.pointerId!==active.pointer)return;let a=active,kind=classifyHandGesture(e.clientX-a.x,e.clientY-a.y,Date.now()-a.time);if(a.held||a.moved){rememberSuppression();if(!a.held&&S?.phase==='battle'&&view==='battle'){if(kind==='next')changeHandPage(1);if(kind==='previous')changeHandPage(-1)}}release()},{capture:true});
document.addEventListener('pointercancel',()=>{if(active){rememberSuppression();release()}},{capture:true});
document.addEventListener('click',e=>{if(suppress&&Date.now()<suppress.until&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation();suppress=null}},true);
document.addEventListener('contextmenu',e=>{if(e.target.closest('.card-play'))e.preventDefault()});
window.addEventListener('blur',()=>{if(active)rememberSuppression();release()});document.addEventListener('visibilitychange',()=>{if(document.hidden){if(active)rememberSuppression();release()}});
})();
