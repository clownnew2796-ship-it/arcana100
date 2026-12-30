// Character identity is independent from species and card strength.
const heroines=[
{name:'焔の剣士アリア',age:24,race:'人間',story:'故郷の灯を守る剣士。率直で、危険には自分から踏み込む。'},
{name:'潮読みのミレイ',age:26,race:'人魚',story:'失われた航路を探す案内人。静かな観察で流れを読む。'},
{name:'樹冠の祈祷師セレナ',age:25,race:'精霊',story:'森と旅人を結ぶ祈祷師。小さな命の成長を信じる。'},
{name:'雷槍のリゼ',age:23,race:'竜人',story:'嵐の峰を越えて来た槍使い。大胆だが仲間の退路を忘れない。'},
{name:'月影の魔女ノエル',age:28,race:'魔族',story:'月の古文書を追う研究者。慎重な言葉の奥に好奇心を隠す。'},
{name:'白銀の衛士エリナ',age:27,race:'機械人形',story:'守る相手を自ら選んだ衛士。長い旅の中で感情を知る。'},
{name:'時渡りのクロエ',age:29,race:'人間',story:'壊れた時計塔を巡る技師。限られた時間に最善を尽くす。'},
{name:'星詠みのルシア',age:24,race:'精霊',story:'星の兆しを記録する旅人。予言よりも人の選択を尊ぶ。'},
{name:'深淵の契約士ヴェラ',age:30,race:'魔族',story:'危険な契約を解き明かす交渉人。代償を曖昧にしない。'},
{name:'暁の治癒師フィオナ',age:26,race:'人間',story:'夜明けとともに旅立つ治癒師。穏やかさの内に強い決意を持つ。'}];
for(const c of cards){if(c.kind===1){c.character=heroines[c.school];c.name=c.character.name;c.race=c.character.race}else if(typeOf(c)==='クリーチャー')c.race=c.kind===0?'竜族':'獣族'}
const companions=[
{id:'aria',character:0,role:'攻撃支援',text:'各ターン最初に攻撃する味方のダメージ+1。'},
{id:'serena',character:2,role:'成長支援',text:'各ターンのマナチャージ成功時、自分のHPを1回復。'},
{id:'noel',character:4,role:'呪文支援',text:'各ターン最初の呪文使用後、防御を2得る。'}];
const characterNewRun=newRun,characterRender=render,characterInspect=inspect,characterOrder=orderUnit,characterCharge=chargeMana,characterPlay=play,characterBegin=beginTurn;
newRun=function(){characterNewRun();S.phase='companion';S.companion=null;save();render()};
function chooseCompanion(id){if(S.phase!=='companion'||!companions.some(c=>c.id===id))return;S.companion=id;S.phase='battle';S.companionUsed={};say('相棒：'+heroines[companions.find(c=>c.id===id).character].name);save();render()}
beginTurn=function(){S.companionUsed={};characterBegin()};
chargeMana=function(k,id){let success=characterCharge(k,id);if(success&&S.companion==='serena'){S.hp=Math.min(S.max,S.hp+1);save();render()}return success};
orderUnit=function(index,order){S.companionUsed??={};let u=S.creatures[index],boost=S.companion==='aria'&&order==='attack'&&u&&!u.tapped&&!S.companionUsed.attack;if(boost)u.attack++;let success;try{success=characterOrder(index,order)}finally{if(boost)u.attack--}if(success&&boost)S.companionUsed.attack=true;save();render();return success};
play=function(k){S.companionUsed??={};let c=card(S.hand[k]),boost=c&&canPlay(c)&&typeOf(c)==='呪文'&&S.companion==='noel'&&!S.companionUsed.spell;characterPlay(k);if(boost){S.companionUsed.spell=true;S.block+=2;save();render()}};
inspect=function(id,k=-1,reward=false){characterInspect(id,k,reward);let c=card(id);if(c.character){let h=c.character;document.querySelector('#detail .detail-actions').insertAdjacentHTML('beforebegin',`<section class="character-profile"><h3>${h.name}</h3><p>成人女性・${h.age}歳 / ${h.race}</p><p>${h.story}</p><p class="sub">融合は契約・共闘による覚醒として扱い、カードの属性と種族は別々に記録します。</p></section>`)}};
function showCharacters(){gameDialog('旅の人物図鑑',heroines.map((h,i)=>`<section class="field-entry"><span class="badge">${schools[i][0]} / ${h.race}</span><h3>${h.name}</h3><p>${h.age}歳 · ${h.story}</p><button onclick="closeGrowthDialog();inspect(${i*10+1})">人物カードを見る</button></section>`).join(''))}
render=function(){if(view==='battle'&&S?.phase==='companion'){document.body.classList.remove('battle-mode');document.querySelector('#app').innerHTML=`<section class="growth-screen"><div class="eyebrow">CHOOSE YOUR COMPANION</div><h1>星の塔を、誰と歩く？</h1><p class="sub">相棒の支援は冒険中ずっと有効です。相棒は召喚枠を使わず、人物カードとは別の存在として支援します。</p><div class="skill-choices">${companions.map(c=>{let h=heroines[c.character];return `<article class="skill-choice"><span class="badge">${c.role} / ${h.race}</span><h2>${h.name}</h2><p>${h.story}</p><p>${c.text}</p><button class="primary" onclick="chooseCompanion('${c.id}')">この相棒と冒険する</button></article>`}).join('')}</div></section>`;return}characterRender();if(view==='codex'){document.querySelector('.filters').insertAdjacentHTML('beforeend','<button onclick="showCharacters()">人物図鑑 10人</button>')}if(view==='battle'&&S?.phase==='battle'&&S.companion){let c=companions.find(c=>c.id===S.companion);if(c)document.querySelector('.turn-status>span').textContent+=' · 相棒 '+heroines[c.character].name.split('の').at(-1)}};
render();
