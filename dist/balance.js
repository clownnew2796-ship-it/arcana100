// Cost bands and preparation requirements for the growing-mana rules.
for(const c of cards){c.cost=({0:2,1:3,2:2,3:3,4:2,5:6,6:1,7:4,8:4,9:8})[c.kind]+(c.school>=7&&[5,9].includes(c.kind)?1:0)}
const balanceStats=creatureStats,balancePlay=play,balanceBegin=beginTurn,balanceRender=render,balanceAttack=orderUnit;
creatureStats=function(c){let u=balanceStats(c);if(c.kind===5){u.attack+=5;u.hp+=8}return u};
play=function(k){let c=card(S.hand[k]);if(!c||!canPlay(c))return;let before=S.creatures.length;balancePlay(k);if(typeOf(c)==='クリーチャー'&&S.creatures.length>before){let u=S.creatures.at(-1);u.tapped=true;u.order='summoned';say('召喚酔い：次のターンから攻撃・採掘可能')}if(c.kind===9&&S.phase!=='lost'){if(S.phase==='battle')damage(14);S.hp=Math.min(S.max,S.hp+3);checkWin()}save();render()};
const balanceMainText=mainText;
mainText=function(c){let text=balanceMainText(c);if(c.kind===9)text+=' さらに14ダメージ、HPを3回復。';if(typeOf(c)==='クリーチャー')text=text.replace('ターン終了時に自動攻撃。','次のターンから攻撃・護衛・採掘。');return text};
render=function(){balanceRender();if(view==='battle'&&S?.phase==='battle'){let field=document.querySelector('.enemy-intent');field.insertAdjacentHTML('beforeend',`<span class="pressure-warning"> 味方攻撃${1+Math.floor(S.floor/4)} / 長期戦+${Math.max(0,S.turn-6)}</span>`)}};
render();
