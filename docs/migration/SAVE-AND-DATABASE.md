# セーブとデータベース

## 保存媒体

サーバーDB、D1/R2 binding、SQL migration、APIは現プロジェクトに存在しない。ゲームはlocalStorageにJSONを保存。

|キー|形|処理|
|---|---|---|
|arcana100-v1|SオブジェクトのJSON、またはnull|save()で自動保存。読込時は主にdeck配列を検査|
|arcana100-checkpoint-v1|{version:1,at:ISO日時,state:S}|手動1スロット。読込検査はversion/deck/floor1〜10/phase型|

## Sの構造

|領域|主なフィールド|
|---|---|
|基本|hp,max,floor,deck,phase,log|
|カード領域|draw,discard,hand,manaCards,exhausted|
|戦闘|enemy{hp,max,poison,weak},turn,energy,block,focus,played,intent,lastSchool,comboCount|
|マナ|manaMax,charged|
|場|creatures[],relics[]|
|クリーチャー|id,attack,hp,max,fusions,passives[],materials[],tapped,order,enteredTurn,awakened,empowered等|
|成長|skills[],upgrades{id:level},usedSkills[],fusionUsed,summonsMade,reward,rewardPicksLeft,skillOffers|
|旅|journeyRelics[],seenEvents[],journeyHistory[],journeyUsed,nextFloor,routeEvent,eventId,eventResult,eliteBattle|
|人物|companion,companionUsed,personalQuests,personalEquipment,personalEvent,personalResult|
|追加戦闘フラグ|armorReady,spellsThisTurn等。各モジュールが必要時に初期化|

phaseはbattle/companion/reward/skill/camp/route/event/personalEvent/won/lost等。モジュールごとの遅延初期化があるため、初期状態だけを完全スキーマとみなさない。未知フィールドを維持する。
`data/initialState.json`は原本コードで新規ゲームを作り、アリアを選んだ合成サンプル。山札・手札はランダム。本人の実セーブではない。
全体の参照用フィールド索引はstate-field-index.json（静的抽出。正式バリデーションスキーマではない）。

## 移行上の注意

localStorageはorigin単位。SitesからGitHub Pages等へドメインが変わると旧保存は読めない。同じ端末・ブラウザの旧サイトで取り出して転送する必要がある。現在のUIにはファイルへのexport/importはない。
今回は端末実データの取得も元ゲームへのexport/import追加も行っていない。本人のゲーム進行を保持する場合、この対応を公開前の必須作業とする。
保存失敗は自動save()で通知されず、手動チェックポイントには通知がある。完全な型・カードID検査は未実装。将来導入するなら既存セーブのバックアップと互換性を確認する。
