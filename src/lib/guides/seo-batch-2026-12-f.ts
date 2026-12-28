/**
 * Thirty-fourth SEO batch (2026-12-07): hand pose actions.
 * Adult, clothed, safe-for-work only. Original characters only.
 * One action per image. Hands do not touch another person.
 * Tag effects vary by model. Specs can change.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_34_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'hand-pose-prompt-guide': {
    sections: [
      {
        title: '手のポーズは、動作を一つにする',
        content: `「手のポーズ プロンプト」「手を振る プロンプト」「手を伸ばす プロンプト」「手の位置 プロンプト」で欲しいのは、今の手が何をしているかを英語で一つに固定する文です。指の本数そのものの直しは [手・指のプロンプト一覧](/guides/hand-finger-prompt-guide) です。役割は一行で分けます。指のページは崩れた指と、位置の表です。このページは、振る、伸ばす、合わせる、置く、という動きごとのコピペです。

立つ、座る、歩くの入口は [ポーズプロンプト](/guides/stable-diffusion-pose-prompt) です。座った膝の上に手を置く日は [座り方のプロンプト](/guides/sitting-pose-prompt-guide) です。壁に手のひらを付ける日は [壁に手をつく・もたれるプロンプト](/guides/wall-pose-prompt-guide) です。二人で手のひらを合わせるのは [恋人つなぎ・手をつなぐプロンプト](/guides/hand-holding-prompt-guide)、腕で体を包むのは [抱きつく・抱き合うプロンプト](/guides/hug-prompt-guide) です。このページの人は一人です。相手の体には触れません。

人は \`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、シャツ、カーディガン、コート、長いスカート、長いズボンのように、胴と腕を覆う日常着です。2026年12月時点の書き方です。短い語も長い句も、モデルによって効き方が違います。仕様は変わることがあります。長い句は自然な英語で、公式タグとしては断定しません。

一枚につき、動作は一つです。振ると、腰に手を当てるを同じ強さにすると、腕が三本に見えます。今日足す行は一つです。もう片方の手は、下ろすか、ポケットか、を短く一つだけ添えます。二つ目の動作は、次のファイルです。

検索の一覧は、ジェスチャーの名前を長く並べます。このページは場面で分けます。朝の挨拶、駅の別れ、棚の本、礼、拍手、腰、ポケット、閉じた本、です。名前を五つ残した一枚は、どの動きも中間で止まります。止まった枚は捨て、コピー元から動きを一つにしてやり直します。

入れないものの全体は [ネガティブプロンプト](/guides/negative-prompt-guide) です。このページの負向は、体の崩れと、年齢の語を毎回残します。実在の人物、生きている作者、作品の名前は書きません。

ファイル名には、動きの名前を残します。挨拶、別れ、棚、差し出す、祈る、を同じ名前で上書きすると、翌日にどれへ戻ればよいかが消えます。戻る先が無い状態で背景を足しても、手が安定した理由は残りません。比べるときは、服と背景を固定して、手の行だけを差し替えます。`,
      },
      {
        title: '手を振る・手を合わせる・手を伸ばすは英語で？',
        content: `手を振るは、会話では wave です。プロンプトでは \`waving\` です。手を合わせるは、英辞郎では put one's palms together と press one's hands together が並びます。プロンプトでは \`palms together\` か \`own hands together\` です。手を伸ばすは、会話では reach out と書くことが多いです。プロンプトでは \`reaching\` か \`outstretched arm\` です。2026年12月時点の確認です。モデルによって効き方が違います。

Cambridge の wave は、挨拶や合図のために手を上げて左右へ動かす、という説明です。海の波とは別なので、\`waving\` を人数の近くへ置きます。英辞郎の「手を合わせる」には、両手を合わせる訳として put one's palms together と press one's hands together が並んでいました。指を絡める形とは分けます。

| 日本語 | 英語（会話） | プロンプトでの書き方 | メモ |
|---|---|---|---|
| 手を振る | wave | \`waving\` | wiki あり。左右に動かす合図 |
| バイバイ | wave goodbye | \`waving\` に goodbye | goodbye は自然な英語 |
| 手を合わせる | put one's palms together | \`palms together\` | 手のひらを合わせ、指は絡めない。\`own hands together\` は自分の両手を触れる総称 |
| 合掌・祈る | put one's palms together in prayer | \`praying\` | 祈りの日だけ。合わせると同時に強くしない |
| 手を伸ばす | reach out | \`reaching\` | 片腕なら \`outstretched arm\`。両腕は \`outstretched arms\` |
| こちらへ手を伸ばす | reach toward the viewer | \`reaching towards viewer\` | 画面の手前へ。\`pov\` は入れない |
| 手を差し伸べる | offer a hand | \`offering hand\` | 空の手を見る人へ出すタグ。物を渡す枚とは分ける |
| 拍手 | clap | \`clapping\` | 自分の両手。腰の前 |
| 手を上げる | raise one's hand | \`arm up\` か \`hand up\` | 目より上は \`arm up\`。胸から目の高さは \`hand up\` |
| 手を広げる | spread one's arms | \`spread arms\` | 腕を体の横へほぼ水平に開く。前へ伸ばす両腕は \`outstretched arms\` |
| 腕を組む | cross one's arms | \`crossed arms\` | 自分の腕。相手は抱かない |

表の短い語は、Danbooru の wiki にページがあるものだけをタグとして書きました（2026年12月時点）。waving at viewer、both hands waving、wave goodbye、reach out は自然な英語です。同名の wiki ページはありません。\`hands together\` は \`own hands together\` へ移された名前なので、新しいファイルでは使いません。

一枚につき動作は一つです。振ると合わせるを同じ強さにすると、手が平均の位置で止まります。今日の行は一つ。もう片方の手は、下ろす、を短く一つだけ添えます。

**食卓で手を合わせる。いただきますの前**

画像の中に文字は書きません。食卓と、食事の前、だけを残します。社殿や祭具は書きません。信仰をからかう書き方は使いません。

\`\`\`
1 adult woman, adult, palms together,
sitting, dining table, before a meal, smile,
white blouse, long skirt, upper body, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers
\`\`\`

祈りの絵に寄るときは、\`praying\` が残っていないかを見ます。残っていなければ、\`palms together\` を外して \`own hands together\` だけにします。食卓の語は残します。

**こちらへ手を伸ばす。上半身。視点の語は入れない**

\`\`\`
1 adult man, adult, reaching towards viewer, outstretched arm,
one arm, other arm at side, upper body, from front,
shirt, cardigan, plain background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers, short arms
\`\`\`

手が巨大になるときは、\`pov\` が残っていないかを先に見ます。このファイルには入れません。腕の長さが平均で止まるときは、\`outstretched arm\` を消して、\`reaching towards viewer\` だけに戻します。空の手を差し出す日は、\`reaching towards viewer\` を消して \`offering hand\` を一つにします。両方を同じ強さにすると、腕の先が平均で止まります。相手の体は画面に入れません。`,
      },
      {
        title: '手を振る（挨拶と、別れ）',
        content: `手を振るプロンプトの片手・両手・バイバイの作例は [手を振るプロンプト](/guides/waving-hand-prompt-guide) ガイドで詳しく解説しています。

「手を振る プロンプト」「プロンプト 手を振る」は、合図の手です。短い語は \`waving\` です。こちらへ振るなら \`waving at viewer\` を一つ足します。公式の長い句としては断定しません。モデルによって効き方が違います。

片手か両手かを先に決めます。片手なら one hand と自然な英語を一つ、もう片方は other arm at side と書きます。両手なら both hands waving と自然な英語です。\`waving\` だけが片手に戻るときは、both hands を人数の近くへ移します。両手は指が二組見えるので、最初の確認は片手です。片手が三枚そろってから、両手のファイルを別名で作ります。

### 片手・両手・こちらへ（書き分け）

\`waving\` だけだと、片手に戻ることが多いです。こちらへ振る一文は waving at viewer と自然な英語です。同名のタグは、2026年12月時点の wiki にはありません。両手は both hands waving と自然な英語です。高さは分けます。目より上まで上げるなら \`arm up\`、胸から目の高さまでなら \`hand up\` です。振る、と上げるを同じ強さにすると、腕が二本に見えます。一枚につき動作は一つです。高さの語を足す日は、\`waving\` を主にして、\`arm up\` か \`hand up\` かを一つだけ添えます。

挨拶は、笑顔と、こちらを見る、を足します。目線の層は [カメラ目線・目線のプロンプト](/guides/gaze-direction-prompt-guide) です。このページでは \`looking at viewer\` を一つ残すところまでです。別れは、同じ \`waving\` に goodbye を自然な英語で一つ。挨拶と別れを同じ強さにすると、口元が平均になります。今日の表情は一つです。

動きのぼかしは、振る枚では外します。残像が指の本数に見えます。手は画面の端で切らないでください。切れると、枠の外で指が増えたように見えます。画面に入る範囲は、上半身です。全身で振り始めると、手が点になって、振っているのか下ろしているのかが残りません。範囲の名前は [構図・アングルのプロンプト一覧](/guides/composition-angle-prompt-guide) です。

**片手で、朝の挨拶**

\`\`\`
1 adult woman, adult, waving, waving at viewer, one hand,
other arm at side, smile, upper body, white blouse, long skirt,
plain background, looking at viewer, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers, motion blur
\`\`\`

**片手で、駅の別れ**

\`\`\`
1 adult man, adult, waving, one hand, small wave, goodbye,
other arm at side, smile, coat, long trousers,
upper body, city street, daytime, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers, motion blur
\`\`\`

指が六本以上に見える枚は、ぼかしが残っていないか、ピースや指さしが正向に残っていないかを先に見ます。残っていれば消し、\`waving\` だけに戻します。両手に進む日は、この片手のファイルをコピーして both hands waving を一つ足し、other arm at side は消します。消し忘れると、片手と両手が同じ文に残ります。`,
      },
      {
        title: '手を伸ばす（届ける、上げる、POV）',
        content: `片手・両手で手を伸ばす・差し伸べる・POV視点の作例は → [手を伸ばすプロンプト](/guides/reaching-hand-prompt-guide)

「手を伸ばす プロンプト」「プロンプト 手を伸ばす」は、腕の長さを見せる動きです。\`reaching\` は伸ばす動作の短い語です。腕を前へ出すのは \`outstretched arm\`、棚や空へ上げるのは \`reaching up\`、こちらへ届けるのは \`reaching towards viewer\` です。四つを同じ強さにすると、腕の長さが平均で止まります。今日は一つを主にして、補助は一つまでです。

手前に伸びた腕は、短縮で手が巨大になり、腕が短く見えます。直すときは、手を画面の三分の一までに戻し、\`from front\` の上半身にして、\`pov\` を一度外します。外しても短いときは、\`outstretched arm\` を人数の近くへ移し、\`reaching towards viewer\` は消します。両方を同じ強さにすると、腕の長さが平均で止まります。モデルによって効き方が違います。

POV の枚は、背景を単純にします。看板の多い街だと、伸びた腕より線が優先されます。手を画面いっぱいにすると、指は増えやすくなります。このページの見本は、\`pov\` を外した上半身です。巨大な手が出たファイルは、\`pov\` を消してから保存し直します。

手を差し出すのは offering hand と自然な英語です。空いた手をこちらへ向ける、で止めます。相手の手をつかんだ瞬間は描きません。杯を渡す直前も、杯は自分の手の中で、相手の体は画面に入れません。棚の上は \`from side\` で、腕の長さが見える向きにします。正面から棚へ伸ばすと、腕が胴に溶けて短くなります。

**棚の本へ、横から**

\`\`\`
1 adult woman, adult, reaching up, outstretched arm, one arm,
other arm at side, standing, white blouse, long skirt,
indoor room, shelf, upper body, from side, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers, short arms
\`\`\`

**空いた手を差し出す。触れない**

\`\`\`
1 adult man, adult, offering hand, outstretched arm, one arm,
other arm at side, upper body, from front, knit sweater,
plain background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers, short arms
\`\`\`

空へ伸ばす日は、棚の語を消して、open sky を自然な英語で一つにします。棚と空を同時に強くすると、腕の先が平均の高さで止まります。杯を持たせる日は、差し出す語を消して、次の節の持つ物へファイルを分けます。同じ文に残すと、空いた手と杯の手が両方出ます。`,
      },
      {
        title: '合わせる、組む、招く、拍手する',
        content: `「手を合わせる プロンプト」は、自分の両手です。礼と、祈る、感謝、までです。短い語は \`own hands together\` です。祈るは \`praying\`、組んだ形は \`clasped hands\` です。三つを同時に強くすると、指が平均の位置で溶けます。今日は \`own hands together\` を主にし、祈る日だけ \`praying\` を一つ足します。胸の前へ押しつけません。腰の前で、指を軽く合わせます。

手を組むも、自分の指同士です。\`clasped hands\` を一つ。相手の指と組む日は、手をつなぐページへ移ります。このページには残しません。合わせると組むを同じ強さにすると、指の重なりが平均になります。祈る日は合わせる、考える日は組む、とファイルを分けてください。

手招きは \`beckoning\` です。こちらへ来る合図で、人差し指だけを大きく曲げると本数が増えやすいです。最初は、手のひらを上か横にして、指は軽く揃えます。もう片方の手は下ろします。招きと、振るを同じ日に残すと、手が両方の動きを取ろうとして増えます。

拍手は \`clapping\` です。自分の両手のひらが合う瞬間なので、指は隠れやすい一方、境界が溶けやすいです。上半身で、腰の前、にします。胸へ押しつける書き方はしません。拍手と、合わせるを同時に強くすると、手が止まった中間の形になります。

**祈る。自分の両手**

\`\`\`
1 adult woman, adult, own hands together, praying,
standing, white blouse, long skirt, upper body,
plain background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers
\`\`\`

**手招き。もう片方は下ろす**

\`\`\`
1 adult man, adult, beckoning, one hand, other arm at side,
smile, upper body, shirt, cardigan,
plain background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers
\`\`\`

**拍手。腰の前**

\`\`\`
1 adult woman, adult, clapping,
upper body, coat, long skirt,
plain background, soft daylight, smile
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers
\`\`\`

指が溶けた枚は、\`praying\` と \`clapping\` の両方を消して、\`own hands together\` だけに戻します。戻した一枚で境界が見えてから、祈るか、拍手か、を一つ足します。`,
      },
      {
        title: '上げる、下ろす、腕を組む、腰に置く',
        content: `手を上げるは \`hand up\`、片腕を上げるは \`arm up\`、両腕は \`arms up\` です。挙手のように一本だけ上げる日は \`hand up\` で止めます。両腕を上げると、指が二組見えて崩れやすいです。上げる高さを二つ書くと、肘の位置が平均になります。肩の上か、肩の横か、を一つにしてください。

手を下げる、腕を下ろすは \`arms at sides\` です。検索の「手を引く」が、自分の手を体の横へ戻す意味なら、この語です。相手の手を引いて歩く意味なら、手をつなぐページです。このページでは、自分の腕を体側へ戻すところまでです。下ろすと、ポケットを同じ強さにすると、手が服の中と外の両方に出ます。

腕を組むは \`crossed arms\` です。指は袖に隠れやすいので、崩れの確認には向きません。服の袖が手首まで覆っていることを先に書きます。組むと、腰に手を当てるを同時に強くすると、腕が四本に見えます。組む日は、腰の語を消します。

腰に手は \`hand on own hip\` です。自分の腰です。片手から始め、もう片方は下ろします。両手は hands on own hips と自然な英語で、片手の語とは同時に強くしません。腰の語を、胸の高さとして書き換えないでください。位置の言葉を増やすほど、手は平均の場所に戻ります。

**両腕を、体の横へ**

\`\`\`
1 adult man, adult, arms at sides, standing,
shirt, long trousers, upper body,
plain background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers, extra arms
\`\`\`

**自分の腰に、片手**

\`\`\`
1 adult woman, adult, hand on own hip, one hand,
other arm at side, standing, smile, upper body,
white blouse, long skirt, plain background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers, extra arms
\`\`\`

腕を組む日は、この腰のファイルをコピーせず、新しいファイルで \`crossed arms\` を一つにします。コピーして腰の語を消し忘れると、組んだ腕と腰の手が同時に出ます。上げる日も同じです。\`hand up\` を足す前に、\`arms at sides\` を消します。`,
      },
      {
        title: '頬、顎、頭の後ろ、ポケット、持つ',
        content: `頬に手は \`hand on own cheek\` です。顎に手は \`hand on chin\`、顎の下へ添えるのは hand under chin と自然な英語です。頬と顎を同じ日に残すと、肘の位置が平均になります。肘を置く家具が無いと、腕が空中で折れます。頬杖の日は、机か椅子を一つ。家具の名前を二つにすると、肘の高さが平均になります。

頭の後ろは \`arms behind head\` です。両腕です。閉じた服のまま、肘が画面の端で切れない距離にします。端で切れると、肘の先で腕が増えたように見えます。頭の後ろと、ポケットを同じ文に残すと、見えない手が二種類になります。

ポケットは \`hands in pockets\` です。服にポケットがあることを先に書きます。コートか、長いズボンか、を一つ。両方に手を入れると、腕の付け根が服に溶けます。最初は片手です。one hand in pocket と自然な英語にし、もう片方は下ろします。

物を持つは一つです。\`holding cup\`、\`holding book\` です。本は開くか閉じるかを一つ。開いたページは指と溶けやすいので、最初は閉じた本です。杯の中の文字は書かせません。電話と本を同時に書かないでください。手が二つ必要になり、指が融合します。持つ物が手より大きいときは、\`upper body\` で物の全体が入るかを見てから、全身に戻します。

**頬に手。肘は机**

\`\`\`
1 adult woman, adult, hand on own cheek, elbow on table, sitting,
blouse, long sleeves, long skirt, upper body,
soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers
\`\`\`

**閉じた本を、片手**

\`\`\`
1 adult man, adult, holding book, closed book, one hand,
other arm at side, standing, coat, long trousers,
upper body, library aisle, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra digits, fused fingers
\`\`\`

顎に替える日は、頬の語を消して \`hand on chin\` を一つにします。両方を残すと、手が顔の横で二枚に見えます。杯に替える日は、本の語を全部消してから \`holding cup\` を足します。消し忘れると、本と杯が同じ手に溶けます。`,
      },
      {
        title: '手の位置は、置き場所を一つ',
        content: `「手の位置 プロンプト」「プロンプト 手の位置」は、置き場所を一つ決めるページです。体の横、自分の腰、座った膝の上、ポケット、のどれか一つです。胸の前には置きません。腿の付け根にも置きません。場所を二つ残すと、腕が平均の高さで止まり、三本目が出ます。

座った膝の上は hands resting on knees と自然な英語、または \`hands on lap\` です。立った腿の上には置きません。座り方の足の形は座り方のページです。このページでは、手を膝の上に戻すところまでです。壁に付ける場所は、壁のページです。この表には入れません。

| 置き場所 | 書き方 | もう片方 |
|---|---|---|
| 体の横 | \`arms at sides\` | 何も持たない |
| 自分の腰 | \`hand on own hip\` | 下ろす |
| 座った膝 | \`hands on lap\` | 物は持たない |
| ポケット | \`hands in pockets\` | 服にポケットがある |
| 頭の後ろ | \`arms behind head\` | 両腕なので、分けない |
| 頬 | \`hand on own cheek\` | 肘は机か椅子 |
| 顎 | \`hand on chin\` | 頬と同時にしない |

崩れにくい順は、隠す、単純、複雑、です。ポケットや、手首まで覆った袖は、指が見えないので、最初の確認に向きます。次は、下ろす、自分の腰、自分の両手を合わせる、です。最後が、振る、伸ばす、拍手、物を持つ、です。複雑な形を、最初の一枚で手のアップにしないでください。隠した手が三枚そろってから、単純な置き場所へ進み、それがそろってから複雑な動きへ進みます。順番を飛ばすと、どの段階で指が増えたのかが残りません。

画面の外に手を出すときは、手のタグを足さず、胸から上に切ります。枠の外と、ポケットと、頭の後ろを同じ文に残すと、見えない手が三種類になります。今日隠すなら、隠し方は一つです。

比べるメモは三行です。今日の場所、消した場所、もう片方の手。三行が無い枚は、良く見えても翌日に再現できません。場所を変えた日に服の色まで変えると、手が動いたのか、色の面が勝ったのかが残りません。服は固定し、場所の名詞だけを空欄にして、入れた語をファイル名にします。

置き場所が胸の前に戻る枚は、古い行が残っています。合わせる、持つ、拍手、のどれかが正向に無いかを見て、今日の場所以外を消します。消したあとに、\`arms at sides\` を人数の近くへ一つ戻すと、平均の高さから外れやすいです。戻しても胸の前のままなら、その日は上半身をやめて、ポケットのファイルへ戻ってください。`,
      },
      {
        title: '全身、上半身、手のアップ',
        content: `全身は、腕の付け根から指先までが入るときだけです。手を振る確認を全身で始めると、手が点になって、振っているのか下ろしているのかが残りません。最初は \`upper body\` です。全身に進む日は、上半身のファイルをコピーして \`full body\` を一つ足し、\`upper body\` は消します。両方を残すと、枠が平均の高さで切れて、指先だけが枠の外に出ます。

手のアップは、形が単純なときだけです。合わせた手、下ろした手、です。振る手や、伸ばした手を画面いっぱいにすると、本数が増えます。アップの日は、背景を無地にし、顔は画面の端に小さく残すか、胸から上に戻します。アップと全身を同じ強さにすると、手が巨大なまま足が切れます。

| 範囲 | 書き方 | 向く動き |
|---|---|---|
| 上半身 | \`upper body\` | 振る、招く、合わせる。最初の確認 |
| 全身 | \`full body\` | 下ろす、腰。腕の付け根まで見る日 |
| 手の寄り | close-up of hands | 自然な英語。合わせるか、下ろすだけ |

まだ指が溶けるときは、動作を一つ減らしてから [手・指のプロンプト一覧](/guides/hand-finger-prompt-guide) を開きます。文章を直したあとに、検出で手の範囲だけを描き直す手順は [ADetailerの使い方](/guides/adetailer-face-fix-guide) です。このページでは、手のモデルの名前を手順にしません。先に文を短くします。検出の前に、動きが一つであることを、正向で確認してください。二つ残ったまま範囲を描き直すと、描き直した手にもう一つの動きが残ります。

負向を長くするより、正向の動きを一つに減った方が先に効くことが多いです。負向の体の崩れと、年齢の語は、短くしたあとも残します。残さずに動きだけを消すと、人数の見た目が別の世代へ寄ることがあります。年齢の語は足しません。成人の語を前へ移して、もう一度出します。`,
      },
      {
        title: '自然文で頼むとき',
        content: `ChatGPT と Gemini では、左右と、動作を一つ、もう片方の置き場所を一文で書きます。タグの列をそのまま貼ると、両手で同じ動きになります。文の前半に、成人であることと、動作を置きます。背景は短く、一つです。

**自然文。片手の挨拶**

\`\`\`
成人の女性を一人描いてください。1 adult woman, adult。
白いブラウスと、長いスカート。胸から上。
右手で、こちらへ小さく手を振る。左手は体の横に下ろす。
笑顔で、カメラを見る。無地の背景、柔らかい昼の光。
相手の体には触れない。文字は入れない。
Negative: ${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

Stable Diffusion に戻すときは、\`1 adult woman, adult, waving, one hand, other arm at side, upper body\` に分解し、負向の年齢の語を残します。自然文の「右手」は、タグ列では one hand と other arm at side の役割です。左右をタグに五つ書かないでください。書いた分だけ、もう片方の指定が後ろに沈みます。

Midjourney では、同じ内容を短い文にし、括弧の重みは外します。縦の構図なら、文の末尾で縦横を指定します。指が溶けるときは、動きを一つ減らして再生成します。NovelAI の強調記号は、Stable Diffusion の括弧をそのまま貼りません。貼ると、括弧が文字として残るか、動きの語が読まれないことがあります。

左右を書き忘れた文は、両手で同じ動きになりやすいです。右手の合図と、左手の置き場所は、文を二つに分けてから、一つの段落にまとめます。Gemini で写真の手を直す回は、このページの新規生成とは別です。顔を変えないことを先頭に書き、直す手を右手か左手かで指定します。新規の一枚に、写真の修正文を混ぜないでください。

通った文は、動きの名前で保存します。挨拶、棚、祈る、腰、本、です。次の日の最初の一枚は、昨日の最後のファイルではなく、動きの名前が付いた起点です。起点には、二つ目の動きが無いことを確認してから、今日の差を一つ足します。`,
      },
    ],
    faq: [
      {
        q: '手を振るは英語で何と言いますか？',
        a: '会話では wave です。Cambridge では、挨拶や合図のために手を上げて左右へ動かす、と説明されています。プロンプトでは waving です。バイバイは wave goodbye と自然な英語で添え、タグは waving のままにします。こちらへは waving at viewer と自然な英語です。モデルによって効き方が違います。',
      },
      {
        q: '手を合わせるは英語で？プロンプトではどう書きますか？',
        a: '英辞郎では put one\'s palms together と press one\'s hands together が並びます。プロンプトでは palms together か own hands together です。食卓で食事の前に合わせる枚は、社殿や祭具を書かず、palms together を一つにします。祈る日だけ praying を足してください。',
      },
      {
        q: '手を振ると指が増えます',
        a: 'ぼかしを外し、ピースや指さしが正向に残っていないかを見ます。片手の waving だけに戻し、もう片方は体の横へ下ろします。両手は、片手が三枚そろってから別名のファイルで足してください。',
      },
      {
        q: '手を伸ばすと手が巨大になります',
        a: 'pov を外し、from front の上半身に戻して、手を画面の三分の一までにします。reaching towards viewer と outstretched arm を同じ強さに残さず、棚の日は from side と reaching up を一つにしてください。',
      },
      {
        q: '手の位置が胸の前に戻ります',
        a: '合わせる、持つ、拍手のどれかが残っています。今日の場所以外を消し、arms at sides を人数の近くへ一つ戻します。それでも戻るときは、ポケットのファイルへ戻って、複雑な動きは翌日にしてください。胸の前には置きません。',
      },
      {
        q: '手を合わせると指が溶けます',
        a: 'praying と clapping と clasped hands を同時に強くしないでください。own hands together だけに戻し、腰の前で軽く合わせます。相手の指と組む日は、手をつなぐページへ移ります。',
      },
      {
        q: '本や杯を持つと指が増えます',
        a: '持つ物を一つにします。本は閉じた状態から始め、杯と電話を同じ文に残しません。空の手が三枚崩れていないあとに、持つ物を足してください。',
      },
      {
        q: '指のページと、このページの違いは何ですか',
        a: 'このページは、振る、伸ばす、合わせる、置く、という動きごとの文です。指の本数や、溶けた境界の直しは手・指のプロンプト一覧です。検出で手の範囲だけを描き直す前に、動きを一つへ戻してから ADetailer のページを開きます。',
      },
    ],
  },
}
