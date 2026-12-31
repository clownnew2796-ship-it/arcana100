const enemyTraits=[
{name:'群れ狩り',text:'ターン終了時、味方が3体以上なら全員のHP-1。融合で少数精鋭に。'},
{name:'封呪',text:'各ターン3枚目以降の呪文を使うと自分のHP-2。召喚を活用。'},
{name:'重装甲',text:'各ターン最初の直接ダメージを3軽減。毒は軽減されない。'},
{name:'溜め攻撃',text:'3ターンごとの大振りがさらに+4。攻撃前に倒すか防御を。'},
{name:'巨獣狙い',text:'ターン終了時、攻撃5以上の味方1体のHP-2。交代で分散。'},
{name:'再生',text:'敵の行動後、HPを3回復。毒を3以上付与すると再生停止。'}];
const fusionRecipes=[
{pair:[0,2],name:'再生の炎獣',text:'ターン開始時、自分のHPを2回復。',effect:'heal'},
{pair:[1,3],name:'雷潮の竜',text:'ターン開始時、敵に3ダメージ。',effect:'hit'},
{pair:[4,5],name:'月銀の守護者',text:'ターン開始時、防御を4得る。',effect:'guard'},
{pair:[6,7],name:'時星の賢獣',text:'ターン開始時、1枚引く。',effect:'draw'},
{pair:[8,9],name:'黎明の深淵獣',text:'ターン開始時、毒を2付与。',effect:'poison'},
{pair:[0,1],name:'蒸気の巨竜',text:'ターン開始時、敵に1ダメージ、防御を2得る。',effect:'steam'}];
function trait(){return enemyTraits[(S.floor-1)%6]}
function recipeFor(u,id){return fusionRecipes.find(r=>r.pair.includes(card(u.id).school)&&r.pair.includes(card(id).school)&&card(u.id).school!==card(id).school)}
const tacticsStart=startBattle,tacticsBegin=beginTurn,tacticsEnd=endTurn,tacticsPlay=play,tacticsDamage=damage,tacticsFusionPreview=fusionPreview,tacticsFuse=fuseUnit,tacticsReview=showFusionReview,tacticsField=showField,tacticsRender=render,tacticsAttack=attackValue;
startBattle=function(){S.armorReady=true;S.spellsThisTurn=0;tacticsStart()};
beginTurn=function(){S.armorReady=true;S.spellsThisTurn=0;tacticsBegin();if(S.phase!=='battle')return;for(const u of S.creatures){let r=fusionRecipes.find(r=>r.name===u.special);if(!r)continue;switch(r.effect){case 'heal':S.hp=Math.min(S.max,S.hp+2);break;case 'hit':damage(3);break;case 'guard':S.block+=4;break;case 'draw':draw(1);break;case 'poison':S.enemy.poison+=2;break;case 'steam':damage(1);S.block+=2}say(r.name+'：特殊融合効果')}checkWin();save();render()};
damage=function(n){if((S.floor-1)%6===2&&S.armorReady&&n>0&&!S.poisonTick){n=Math.max(0,n-3);S.armorReady=false}tacticsDamage(n)};
attackValue=function(){return tacticsAttack()+((S.floor-1)%6===3&&S.intent==='heavy'?4:0)};
play=function(k){let c=card(S.hand[k]);if(!c||!canPlay(c))return;let spell=typeOf(c)==='呪文';if(spell){S.spellsThisTurn=(S.spellsThisTurn||0)+1;if((S.floor-1)%6===1&&S.spellsThisTurn>=3){S.hp=Math.max(0,S.hp-2);say('封呪：HP-2');if(!S.hp){S.phase='lost';save();render();return}}}tacticsPlay(k)};
endTurn=function(){if(S.phase!=='battle')return;let t=(S.floor-1)%6;if(t===0&&S.creatures.length>=3)for(const u of S.creatures)u.hp--;if(t===4){let u=S.creatures.find(u=>u.attack+S.focus>=5);if(u)u.hp-=2}S.creatures=S.creatures.filter(u=>{if(u.hp>0)return true;S.discard.push(u.id);say(unitName(u)+'が敵の特性で退場');return false});let floor=S.floor; // Poison bypasses armor; ordinary attacks are processed first by the existing rules.
tacticsEnd();if(S.phase==='battle'&&S.floor===floor&&t===5&&S.enemy.poison<3)S.enemy.hp=Math.min(S.enemy.max,S.enemy.hp+3);save();render()};
fusionPreview=function(index,id){let p=tacticsFusionPreview(index,id),u=S.creatures[index];if(!p)return null;let r=recipeFor(u,id);p.special=r?.name||u.special||null;return p};
fuseUnit=function(k,id,index,baseId){let p=fusionPreview(index,id);if(!tacticsFuse(k,id,index,baseId))return false;if(p.special){S.creatures[index].special=p.special;say('特殊融合：'+p.special)}save();render();return true};
const oldUnitName=unitName;unitName=function(u){return u.special?u.special+'・融合'+u.fusions:oldUnitName(u)};
showFusionReview=function(k,id,index,baseId){tacticsReview(k,id,index,baseId);let p=fusionPreview(index,id),d=document.querySelector('#battle-info');if(p?.special){let r=fusionRecipes.find(r=>r.name===p.special);d.querySelector('.fusion-preview').insertAdjacentHTML('beforeend',`<h3>特殊融合：${r.name}</h3><p>${r.text}</p>`)} };
showField=function(){tacticsField();let d=document.querySelector('#battle-info');d.querySelector('.detail-actions').insertAdjacentHTML('beforebegin',S.creatures.filter(u=>u.special).map(u=>`<p class="upgrade-note">${u.special}：${fusionRecipes.find(r=>r.name===u.special).text}</p>`).join('')+'<button onclick="closeGrowthDialog();showTactics()">敵の特性・特殊融合図鑑</button>')};
function showTactics(){gameDialog('敵の特性と特殊融合',`<h3>現在の敵：${trait().name}</h3><p>${trait().text}</p><h3>特殊融合6種</h3><p>場と手札のクリーチャーの系統を組み合わせます。順序は問いません。特殊効果は次の自分のターンから発動。1体に1つ、新しい特殊融合で上書き。</p>${fusionRecipes.map(r=>`<section class="field-entry"><strong>${r.name}</strong><p>${r.pair.map(i=>schools[i][0]).join(' ＋ ')}<br>${r.text}</p></section>`).join('')}`)}
let rewardStyle='balanced';
const genericRewardOptions=rewardOptions;
rewardOptions=function(){let pool=cards.filter(c=>!S.deck.includes(c.id)),wanted=rewardStyle==='poison'?c=>[3,4].includes(c.kind):rewardStyle==='summon'?c=>typeOf(c)==='クリーチャー':rewardStyle==='spell'?c=>typeOf(c)==='呪文':null;if(!wanted)return genericRewardOptions();let chosen=shuffle(pool.filter(wanted)).slice(0,3).map(c=>c.id);for(const c of shuffle(pool))if(chosen.length<5&&!chosen.includes(c.id))chosen.push(c.id);return chosen};
function setRewardStyle(value){if(S.phase!=='reward'||S.rewardStyleKey===S.floor+':'+S.rewardPicksLeft)return;S.rewardStyleKey=S.floor+':'+S.rewardPicksLeft;rewardStyle=value;S.reward=rewardOptions();save();render()}
render=function(){tacticsRender();if(view!=='battle'||!S)return;if(S.phase==='battle'){let intent=document.querySelector('.enemy-intent');intent.insertAdjacentHTML('afterend',`<button class="trait-hint" onclick="showTactics()">特性：${trait().name} · 対策・融合図鑑</button>`)}else if(S.phase==='reward'){let screen=document.querySelector('.growth-screen');screen.insertAdjacentHTML('afterbegin',`<div class="filters"><label>報酬の傾向 <select onchange="setRewardStyle(this.value)"><option value="balanced">バランス</option><option value="summon">召喚・融合</option><option value="spell">呪文</option><option value="poison">毒・妨害</option></select></label></div>`);screen.querySelector('select').value=rewardStyle;screen.querySelector('select').disabled=S.rewardStyleKey===S.floor+':'+S.rewardPicksLeft}};
if(S){S.armorReady??=true;S.spellsThisTurn??=0}render();
