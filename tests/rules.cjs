const vm=require('node:vm'),fs=require('node:fs');const context={document:{querySelector:()=>({innerHTML:''})},localStorage:{getItem:()=>null,setItem:()=>{}},console};vm.createContext(context);for(const file of ['game.js','expansion.js'])vm.runInContext(fs.readFileSync('dist/'+file,'utf8'),context);vm.runInContext(`render=()=>{};function ok(v,m){if(!v)throw Error(m)}
ok(cards.length===100,'100 cards');for(const [t,n]of [['クリーチャー',30],['呪文',60],['遺物',10]])ok(cards.filter(c=>typeOf(c)===t).length===n,t);
newRun();S.hand=[0,1,2];S.energy=9;S.enemy.hp=1000;play(0);ok(S.creatures.length===1&&S.discard.length===0,'summon persists');play(0);ok(S.comboCount===1,'same-school combo');let before=S.enemy.hp;endTurn();ok(S.enemy.hp<before&&S.creatures.every(u=>u.hp===u.max-2),'auto attack and guard health');
S.hand=[7];S.energy=3;play(0);ok(S.relics.length===1&&S.focus===1,'relic');let hp=S.enemy.hp;endTurn();ok(S.enemy.hp<hp,'passive next turn');
S.hand=[10,20,30];S.energy=9;play(0);ok(S.creatures.length===3,'board capacity');let hand=S.hand.length;play(0);ok(S.hand.length===hand,'fourth creature rejected');
S.creatures=[];S.hand=[2,12,13];S.energy=9;S.lastSchool=-1;S.comboCount=0;play(0);play(0);ok(S.comboCount===0,'different school breaks combo');play(0);ok(S.comboCount===1,'spell combo');
S.creatures=[{id:0,attack:99,hp:1,max:5}];S.enemy.hp=1;endTurn();ok(S.phase==='reward','creature kill reward');choose(S.reward[0]);ok(S.creatures.length===0&&S.relics.length===0&&S.floor===2,'battle reset');
for(let id=0;id<100;id++){newRun();S.hand=[id];S.energy=9;S.enemy.hp=1000;play(0);ok(Number.isFinite(S.hp)&&Number.isFinite(S.enemy.hp),'valid effect '+id)}
console.log('PASS: 100 card effects, type counts, summon persistence, capacity, passive, combo, rewards, battle reset');`,context);
