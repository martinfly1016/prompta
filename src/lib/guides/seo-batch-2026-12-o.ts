/**
 * Forty-sixth SEO batch (2026-12-29): eyebrows, bouquets, train interiors.
 * Adult, clothed, safe-for-work only. Original characters only.
 * One change per turn. Tag effects vary by model.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_46_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'eyebrow-prompt-guide': {
    sections: [
      {
        title: '眉毛は英語で？— eyebrows と形・表情の分け方',
        content: `「眉毛 プロンプト」「眉 プロンプト」「眉毛 英語」で先に欲しいのは、眉そのものの英語と、眉が動いた表情の英語を分けることです。顔全体の感情は [表情プロンプト一覧](/guides/stable-diffusion-expression-prompt) です。目の色と形は [目・瞳のプロンプト一覧](/guides/eye-prompt-guide) です。前髪が眉にかかるかどうかは [前髪プロンプト](/guides/bangs-prompt-guide) です。目の下の点は眉ではなく、[ほくろ・そばかすのプロンプト](/guides/mole-freckles-prompt-guide) です。まぶたを閉じる指定は [目を閉じるプロンプト一覧](/guides/closed-eyes-prompt-guide) です。このページは、眉の形、太さ、色、角度、見え方だけを担当します。

直接の答えです。眉毛は英語で \`eyebrows\` です。複数形が基本です。片方だけを動かす日以外は、単数の eyebrow を使いません。形の指定と、表情で眉が動く指定は別です。形は、細い、太い、弧、まっすぐ、短い、です。表情は、寄せる、上げる、片方だけ上げる、です。二つを同じ強さにすると、細い眉なのに怒り顔になる、といった平均になります。

基本の型です。人数、\`adult\`、髪、眉の形を一つ、服、構図、光、の順です。

\`\`\`text
1 adult woman, adult, black hair, thin eyebrows,
white blouse, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
thick eyebrows, extra eyebrows
\`\`\`

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、シャツ、ニットのように、閉じて丈のあるものです。2026年12月時点の確認です。Danbooru 系でよく使われる短い語と、自然な英語は、表で分けます。同名の公式タグとしては断定しません。モデルによって効き方が違います。仕様は変わることがあります。まつげの長さは眉の形ではないので、このページでは足しません。目のページでまつげを決めてから、眉の語を一つ戻します。`,
      },
      {
        title: '形・太さ別一覧',
        content: `形と太さは、一枚に一つです。細いと太い、弧とまっすぐ、を同じ強さにすると、平均の眉になります。色は、形が三枚そろってから足します。

| 日本語 | まず書く英語 | 2026年12月時点 |
|---|---|---|
| 眉毛 | \`eyebrows\` | よく使われる短い語。複数形 |
| 細い眉 | \`thin eyebrows\` | よく使われる短い語 |
| 太い眉 | \`thick eyebrows\` | よく使われる短い語。困り眉と同時に強くしない |
| 短い眉 | \`short eyebrows\` | よく使われる短い語 |
| 弧を描く眉 | arched eyebrows | 自然な英語。公式タグとしては断定しない |
| まっすぐな眉 | straight eyebrows | 自然な英語 |
| 整えられた眉 | groomed eyebrows | 自然な英語。細い、とは別 |
| 低い位置の眉 | low eyebrows | 自然な英語。目に近い |
| 高い位置の眉 | high eyebrows | 自然な英語。額が広く見える |
| 薄い眉 | sparse eyebrows | 自然な英語。細い、とは別。薄い、は量が少ない |
| 濃い眉 | dark eyebrows | 自然な英語。色の濃さ。太さではない |
| 引いた眉 | hikimayu | よく使われる短い語。現代の細い眉とは別の枚にする |

**細い眉。胸から上**

\`\`\`prompt
1 adult woman, adult, black hair, thin eyebrows,
cream knit, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
thick eyebrows, short eyebrows
\`\`\`

**太い眉。成人の男性**

\`\`\`text
1 adult man, adult, short hair, thick eyebrows,
navy shirt, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
thin eyebrows, v-shaped eyebrows
\`\`\`

**まっすぐな眉。自然な英語**

\`\`\`prompt
1 adult woman, adult, brown hair, straight eyebrows,
white blouse, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

細い、と書いたのに太くなる日は、困り眉や怒りの語が残っています。形の語を一つに戻してから、太さの語を人数の近くへ置きます。`,
      },
      {
        title: '表情・角度別一覧',
        content: `角度は、眉だけが動く指定です。目と口を同時に強くすると、眉の角度より感情の名前が勝ちます。今日の角度は一つです。目と口は、角度が三枚そろってから一つずつ足します。

| 日本語 | まず書く英語 | 目と口の組み合わせ |
|---|---|---|
| 眉をひそめる | \`furrowed brow\` | 目は細め、口は閉じる。考え込み |
| 眉を上げる（両方） | \`raised eyebrows\` | 目を開き、口は閉じるか少し開く |
| 片方の眉を上げる | raised eyebrow | 自然な英語。両方の語と同時に強くしない |
| つり眉・怒り眉 | \`v-shaped eyebrows\` | 目つきを鋭くする語は別に一つ |
| 困り眉・八の字 | troubled eyebrows | 自然な英語として広く使われる。眉尻が下がる |
| 眉頭だけ上げる | raised inner eyebrows | 自然な英語。八の字の別の作り方 |
| 下がり眉 | drooping eyebrows | 自然な英語。悲しみ寄り |
| 驚きの眉 | \`raised eyebrows, surprised\` | 目を開き、口を開けるかは一つ |
| 心配の眉 | worried eyebrows | 自然な英語。口は閉じる |
| 決意の眉 | furrowed brow, serious | 口は閉じる。笑顔と同時にしない |
| 力を抜いた眉 | relaxed eyebrows | 自然な英語。弱い笑顔と組む |
| 左右で違う眉 | asymmetrical eyebrows | 自然な英語。片方上げと同時にしない |

**眉をひそめる。口は閉じる**

\`\`\`text
1 adult woman, adult, black hair, furrowed brow, closed mouth,
white blouse, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
smile, open mouth, raised eyebrows
\`\`\`

**片方の眉。疑問**

\`\`\`prompt
1 adult man, adult, short hair, raised eyebrow, closed mouth,
grey shirt, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
raised eyebrows, angry
\`\`\`

**困り眉。口は閉じる**

\`\`\`text
1 adult woman, adult, brown hair, troubled eyebrows, closed mouth,
cardigan, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

\`angry\` を強く残すと、細い眉の指定よりつり眉が勝ちます。静かな顔の日は、感情の名前を外し、眉の角度だけを残します。`,
      },
      {
        title: '眉毛の色',
        content: `眉の色は、髪の色が決まってから一つです。髪と眉を同じ色にする日は、髪色の語を残し、眉の色は書きません。対比させたい日だけ、眉の色を髪の直後に一つ足します。

髪と同じ色にするときは、\`brown hair\` のように髪まで書きます。色名だけだと、服までその色になります。眉だけを明るくする、または暗くする、は自然な英語です。公式タグとしては断定しません。

年配の成人で、眉だけが灰色に見える枚は、髪も灰色か白に寄せます。若い顔のまま眉だけを灰色にすると、年齢の指定とぶつかります。年齢は \`adult\` のまま、顔のしわは足しすぎません。

| したい色 | 書き方 | メモ |
|---|---|---|
| 髪と同じ茶 | \`brown hair\` を残し、眉の色は書かない | 対比の語を消す |
| 髪と同じ黒 | \`black hair\` | 眉が茶に寄るときは dark eyebrows を自然な英語で一つ |
| 髪と違う眉 | contrasting eyebrow color | 自然な英語。今日は一方 |
| 灰色の眉 | grey eyebrows | 自然な英語。年配の成人の枚 |
| 白い眉 | white eyebrows | 自然な英語。髪も白か銀に寄せる |

**髪と同じ黒。眉の色は書かない**

\`\`\`text
1 adult woman, adult, black hair, thin eyebrows,
white blouse, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

**年配の成人。灰色の眉**

\`\`\`prompt
1 adult man, adult, grey hair, grey eyebrows, short hair,
navy cardigan, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
black hair, blonde hair
\`\`\`

眉だけが金髪になる日は、髪の色が後ろへ落ちています。色の語を人数の直後へ戻し、眉の色の別名は消します。`,
      },
      {
        title: '場面別の作例（成人）',
        content: `作例は、形か角度かを一つにします。場面を変える日も、眉の語は一つ残します。

**1. 細い眉。室内の成人女性**

\`\`\`text
1 adult woman, adult, black hair, thin eyebrows,
white blouse, long skirt, sitting, upper body,
cafe, soft daylight, looking at viewer
\`\`\`

細い眉を残したまま、口は弱い笑顔一つです。

**2. 太い眉。屋外の成人男性**

\`\`\`prompt
1 adult man, adult, short hair, thick eyebrows,
olive jacket, upper body, standing,
park, soft daylight, looking at viewer
\`\`\`

太い眉と、つり眉を同時に強くしません。今日は太さだけです。

**3. つり眉。静かな真剣さ**

\`\`\`text
1 adult woman, adult, black hair, v-shaped eyebrows, closed mouth,
navy blouse, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

\`angry\` は外します。つり眉だけを残すと、叫び顔になりにくいです。

**4. 困り眉。相談の場面**

\`\`\`prompt
1 adult man, adult, brown hair, troubled eyebrows, closed mouth,
grey sweater, upper body, looking at viewer,
office, soft daylight
\`\`\`

困り眉と、眉をひそめる、を同じ強さにしません。

**5. 両方の眉を上げる。軽い驚き**

\`\`\`text
1 adult woman, adult, blonde hair, raised eyebrows, closed mouth,
white shirt, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

口を開ける日は、次の生成で \`open mouth\` を一つ足します。

**6. 弧を描く眉。整えられた顔**

\`\`\`prompt
1 adult woman, adult, brown hair, arched eyebrows, groomed eyebrows,
black blouse, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

弧とまっすぐを同時に書きません。

**7. 短い眉。成人の男性**

\`\`\`text
1 adult man, adult, short hair, short eyebrows,
white shirt, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

短い眉と、太い眉を同じ強さにしません。

**8. 力を抜いた眉。弱い笑顔**

\`\`\`prompt
1 adult woman, adult, black hair, relaxed eyebrows, slight smile, closed mouth,
cream cardigan, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

力を抜いた眉と、眉をひそめる、は別のファイルです。`,
      },
      {
        title: '前髪で眉毛が見えない・左右が不自然なときの直し方',
        content: `前髪が眉を隠すときは、眉の語を増やす前に、前髪を短くするか、額を出すかを一つ決めます。額を出す短い語は \`forehead\` です。長い前髪の語が残っていると、眉の指定は隠れます。前髪の形の全体は [前髪プロンプト](/guides/bangs-prompt-guide) です。

左右が不自然なときは、片方上げと両方上げが両方残っていないかを見ます。今日の角度は一つです。眉が二重に見えるときは、ネガティブに extra eyebrows を残します。

| 症状 | 先にやること | まだ残るとき |
|---|---|---|
| 前髪で眉が見えない | 前髪を短くするか forehead | 長い前髪の語を消す |
| 左右の角度が違う | 角度の語を一つに | 片方上げと両方上げを分ける |
| 眉が太い | thick eyebrows を消す | 困り眉の語を弱める |
| 眉が二つ重なる | extra eyebrows をネガティブへ | 形の語を一つに |
| 表情だけ変わって形が残る | 感情の名前を外す | 形の語を人数の近くへ |

**前髪を短くして、眉を出す**

\`\`\`text
1 adult woman, adult, black hair, short bangs, thin eyebrows, forehead,
white blouse, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hair over eyes, long bangs, extra eyebrows
\`\`\`

**ChatGPT・Gemini。眉だけ直す**

\`\`\`text
成人の女性です。顔、髪、白いブラウスはそのまま残し、眉毛だけを細い眉にしてください。前髪は眉にかからない長さです。adult。左右の眉の角度は同じにしてください。
\`\`\`

**英語の自然文。片方の眉**

\`\`\`prompt
Keep the same adult man, the same shirt, and the same plain background. Raise only one eyebrow. The mouth stays closed. He is an adult.
\`\`\`

直す日は、髪色と服を動かしません。眉の形か、前髪の長さか、一つだけを変えます。`,
      },
    ],
    faq: [
      {
        q: '眉毛は英語プロンプトで何と書きますか？',
        a: 'eyebrows です。複数形が基本です。細い眉は thin eyebrows、太い眉は thick eyebrows です。片方だけを動かす日以外は、単数の eyebrow を使いません。',
      },
      {
        q: '困り眉・八の字眉の英語は？',
        a: 'troubled eyebrows が、自然な英語として広く使われます。公式タグとしては断定しません。眉頭だけを上げたい日は raised inner eyebrows です。太い眉になりやすいので、ネガティブに thick eyebrows を残すと安定しやすいです。',
      },
      {
        q: 'つり眉と怒り顔はどう分けますか？',
        a: 'つり眉の形は v-shaped eyebrows です。angry を強く残すと、叫び顔になりやすいです。静かな真剣さの日は、感情の名前を外し、眉の角度だけを残します。',
      },
      {
        q: '前髪で眉毛が見えません',
        a: '眉の語を増やす前に、前髪を短くするか、forehead で額を出します。長い前髪の語が残っていると、眉の指定は隠れます。',
      },
      {
        q: '眉の形と表情は同時に書けますか？',
        a: '同じ強さでは書かない方が安定します。先に形を三枚そろえ、そのあと角度を一つ足します。細い眉と angry を同時に強くすると、形より怒りが勝ちます。',
      },
    ],
  },

  'bouquet-prompt-guide': {
    sections: [
      {
        title: '花束は英語で？— bouquet と holding bouquet',
        content: `「花束 プロンプト」「花束を持つ プロンプト」「ブーケ 英語」で先に欲しいのは、花束そのものの英語と、手に持つ英語を分けることです。花の種類の全体は [花のプロンプト一覧](/guides/flower-prompt-guide) です。物を持つ手の全体は [物を持つ・手に持つプロンプト](/guides/holding-object-prompt-guide) です。婚礼の衣装は [ウェディングのプロンプト](/guides/wedding-prompt-guide) です。指の形は [手・指のプロンプト一覧](/guides/hand-finger-prompt-guide) です。渡す・受け取る二人の距離は [二人の構図プロンプト](/guides/two-person-composition-prompt-guide) です。このページは、花束の中身、包み、持ち方だけを担当します。

直接の答えです。花束は \`bouquet\` です。花の束、と長く書くなら \`flower bouquet\` です。手に持つときは \`holding bouquet\` です。婚礼の花束は \`bridal bouquet\` です。\`bouquet\` だけだと、花束がテーブルに置かれ、手が空くことがあります。持たせる日は、持つ語を人数の近くへ置きます。

基本の型です。人数、\`adult\`、持つ語、花の種類を一つ、服、構図、光、の順です。

\`\`\`text
1 adult woman, adult, holding bouquet, bouquet of roses,
white blouse, long skirt, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra flowers, fused fingers, empty hands
\`\`\`

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。二人なら \`2 adults\` を先に置きます。服はブラウス、シャツ、コートのように、閉じて丈のあるものです。花だけの静物には人数を書きません。2026年12月時点の確認です。\`bouquet\` と \`holding bouquet\` は、よく使われる短い語です。長い句は自然な英語で、公式タグとしては断定しません。モデルによって効き方が違います。`,
      },
      {
        title: '花の種類別の花束',
        content: `花の種類は、一枚に一つです。薔薇とチューリップとひまわりを同じ強さにすると、花びらの形が平均になります。種類が三枚そろってから、包みの色を一つ足します。

| 日本語 | まず書く英語 | 2026年12月時点 |
|---|---|---|
| 薔薇の花束 | bouquet of roses | 自然な英語。\`rose\` はよく使われる短い語 |
| チューリップの花束 | bouquet of tulips | 自然な英語 |
| ひまわりの花束 | bouquet of sunflowers | 自然な英語 |
| 百合の花束 | bouquet of lilies | 自然な英語 |
| カスミソウ | baby's breath | 自然な英語。主役の花と同時に強くしない |
| カーネーション | bouquet of carnations | 自然な英語 |
| 紫陽花 | bouquet of hydrangeas | 自然な英語。花の房が大きい |
| ガーベラ | bouquet of gerberas | 自然な英語 |
| ラベンダー | bouquet of lavender | 自然な英語。穂の形 |
| ドライフラワー | dried flower bouquet | 自然な英語。生花の語と同時に強くしない |
| 花束（総称） | \`bouquet\` | よく使われる短い語。種類は次の行 |
| 白い花の花束 | white flower bouquet | 自然な英語。種類は一つに戻せる |

**薔薇の花束。胸から上**

\`\`\`prompt
1 adult woman, adult, holding bouquet, bouquet of roses,
cream blouse, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
tulips, sunflowers, extra bouquets
\`\`\`

**ひまわりの花束。成人の男性**

\`\`\`text
1 adult man, adult, holding bouquet, bouquet of sunflowers,
navy shirt, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

カスミソウを添える日は、主役の花が三枚そろってから、baby's breath を一つ足します。最初から二種類を同じ強さにすると、手元が色の点になります。`,
      },
      {
        title: '大きさ・配色・ラッピング',
        content: `包みは、花の種類が決まってから一つです。クラフト紙、包装紙、リボンを同時に強くすると、手元が布の塊になります。大きさも一つです。小さい花束と大きい花束を同じ強さにすると、腕の長さが平均になります。

| したいこと | 書き方 | メモ |
|---|---|---|
| クラフト紙 | kraft paper wrapping | 自然な英語。茶色の紙 |
| 包装紙 | wrapping paper | 自然な英語。色は一つ |
| リボン | ribbon on bouquet | 自然な英語。一つだけ |
| 小さい花束 | small bouquet | 自然な英語。片手で足りる |
| 大きい花束 | large bouquet | 自然な英語。両手が安定しやすい |
| パステル | pastel bouquet | 自然な英語。色数は少なく |
| 単色 | monochrome bouquet | 自然な英語。一色 |
| 婚礼の白い花束 | \`bridal bouquet\`, white flowers | 婚礼のページと役割を分ける |

**クラフト紙と、一つのリボン**

\`\`\`text
1 adult woman, adult, holding bouquet, bouquet of tulips,
kraft paper wrapping, ribbon on bouquet,
white blouse, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra ribbons, extra bouquets
\`\`\`

**パステルの小さい花束**

\`\`\`prompt
1 adult woman, adult, holding bouquet, small bouquet, pastel bouquet,
bouquet of carnations, cardigan, upper body,
simple background, soft daylight
\`\`\`

包みの色と花の色を同じ日に変えると、種類が変わったのか、紙の色が勝ったのかが残りません。`,
      },
      {
        title: '持つ・渡す・受け取る動作',
        content: `動作は一つです。持つ、抱える、渡す、受け取る、香りをかぐ、を同じ強さにすると、手が三つになります。もう片方の手の仕事は書きません。

| 動作 | 書き方 | メモ |
|---|---|---|
| 片手で持つ | \`holding bouquet\`, one hand | よく使われる短い語と、自然な英語 |
| 両手で持つ | holding bouquet with both hands | 自然な英語。手が安定しやすい |
| 胸に抱える | hugging bouquet | 自然な英語。大きい花束 |
| 差し出す | offering bouquet | 自然な英語。相手は次の枚でもよい |
| 受け取る | receiving bouquet | 自然な英語。渡す人と同時なら二人 |
| 香りをかぐ | smelling flowers | 自然な英語。顔を花に寄せる |
| 花束を持つ（短い） | \`holding bouquet\` | 動作の起点 |
| 腕に抱える | carrying bouquet in arms | 自然な英語。持つ、とは別の枚 |

**両手で持つ**

\`\`\`text
1 adult woman, adult, holding bouquet with both hands, large bouquet,
bouquet of roses, white blouse, upper body,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
one hand, extra arms, fused fingers
\`\`\`

**差し出す。相手はまだ描かない**

\`\`\`prompt
1 adult man, adult, offering bouquet, bouquet of tulips,
navy coat, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

**受け取る。二人**

\`\`\`text
2 adults, adult, 1 adult woman, 1 adult man,
offering bouquet, receiving bouquet, bouquet of roses,
coats, upper body, simple background, soft daylight
\`\`\`

二人の枚では、花束は一つです。両方に holding bouquet を同じ強さで書くと、花束が二つになります。渡す側に offering、受け取る側に receiving、と役割を分けます。距離の全体は [二人の構図プロンプト](/guides/two-person-composition-prompt-guide) です。`,
      },
      {
        title: '場面別の作例（成人）',
        content: `場面が変わっても、花の種類と持ち方は一つずつです。婚礼の枚以外でも、花束は使えます。

**1. 誕生日の贈り物。室内**

\`\`\`text
1 adult woman, adult, holding bouquet, bouquet of roses,
kraft paper wrapping, white blouse, long skirt,
standing, full body, living room, soft daylight
\`\`\`

**2. 演奏会のあと。花束を抱える**

\`\`\`prompt
1 adult woman, adult, hugging bouquet, large bouquet,
bouquet of lilies, black dress, long sleeves, long skirt,
upper body, concert hall lobby, soft indoor light
\`\`\`

**3. 婚礼。白い花束**

\`\`\`text
1 adult woman, adult, bridal bouquet, holding bouquet, white flowers,
white wedding dress, long sleeves, long skirt,
standing, full body, simple background, soft daylight
\`\`\`

衣装の細目は婚礼のページです。この枚では、花束が一つあるかだけを見ます。

**4. 花屋。成人の店員**

\`\`\`prompt
1 adult man, adult, holding bouquet, bouquet of sunflowers,
apron, shirt, upper body, flower shop, soft daylight
\`\`\`

**5. 静物。人はいない**

\`\`\`text
bouquet of tulips, kraft paper wrapping, ribbon on bouquet,
wooden table, window light, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, person, people, hands
\`\`\`

**6. 香りをかぐ。成人の女性**

\`\`\`prompt
1 adult woman, adult, smelling flowers, holding bouquet,
bouquet of lavender, cream knit, upper body,
garden, soft daylight
\`\`\`

**7. 受け取る。成人の男性**

\`\`\`text
1 adult man, adult, receiving bouquet, bouquet of carnations,
grey coat, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

**8. ドライフラワー。室内の静物に近い上半身**

\`\`\`prompt
1 adult woman, adult, holding bouquet, dried flower bouquet,
beige blouse, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

生花の語が残っていると、ドライフラワーが瑞々しい花に戻ります。今日は dried を残します。`,
      },
      {
        title: '手と花が溶ける・花の種類が混ざるときの直し方',
        content: `手と花が溶けるときは、花の種類を一つに戻し、構図を \`upper body\` にします。花を大きくし、指の本数はネガティブで守ります。手の形の全体は [手・指のプロンプト一覧](/guides/hand-finger-prompt-guide) です。

花の種類が混ざるときは、別名の重複を消します。\`rose\` と bouquet of roses と red flowers を同時に強くすると、手元が平均の赤になります。今日の花は一つです。

| 症状 | 先にやること | まだ残るとき |
|---|---|---|
| 花束が置かれる | holding bouquet を人数の近くへ | bouquet だけの行を消す |
| 花束が二つ | 別名の重複を消す | extra bouquets をネガティブへ |
| 手と花が溶ける | upper body に戻す | 両手持ちにする |
| 指が増える | 花は一つ、動作は一つ | extra fingers をネガティブへ |
| 種類が混ざる | 花の名前を一つに | カスミソウは後から一つ |

**溶けを止める。薔薇は一つ**

\`\`\`text
1 adult woman, adult, holding bouquet with both hands,
bouquet of roses, white blouse, upper body,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra fingers, fused fingers, extra bouquets, tulips
\`\`\`

**ChatGPT・Gemini。花束だけ足す**

\`\`\`text
成人の女性です。顔と白いブラウスはそのまま残し、両手で薔薇の花束を持たせてください。花束は一つです。adult。指は五本のままにしてください。
\`\`\`

**英語の自然文。渡す**

\`\`\`prompt
Keep the same adult man and the same coat. Add one bouquet of tulips offered forward in both hands. There is only one bouquet. He is an adult.
\`\`\`

直す日は、服と背景を動かしません。花の種類か、持ち方か、一つだけを変えます。`,
      },
    ],
    faq: [
      {
        q: '花束は英語プロンプトで何と書きますか？',
        a: 'bouquet です。花の束と長く書くなら flower bouquet です。手に持つときは holding bouquet です。bouquet だけだと、花束がテーブルに置かれることがあります。',
      },
      {
        q: '花束を持つと指が増えます',
        a: '花の種類は一つ、動作は一つです。両手で持つと安定しやすいです。構図は upper body から始め、ネガティブに extra fingers と fused fingers を入れます。',
      },
      {
        q: 'bridal bouquet と bouquet はどう違いますか？',
        a: 'bridal bouquet は婚礼の花束です。誕生日や花屋の花束は bouquet で足ります。婚礼の衣装の全体はウェディングのページです。',
      },
      {
        q: '渡す・受け取るを二人で描くときの注意は？',
        a: '人数は 2 adults から書きます。花束は一つです。渡す側は offering bouquet、受け取る側は receiving bouquet、と役割を分けます。両方に holding bouquet を同じ強さで書くと、花束が二つになります。',
      },
      {
        q: '花の種類を二つ入れてもよいですか？',
        a: '最初は一つです。主役が三枚そろってから、カスミソウなどを一つ足します。薔薇とチューリップを同じ強さにすると、花びらの形が平均になります。',
      },
    ],
  },

  'train-interior-prompt-guide': {
    sections: [
      {
        title: '電車内は英語で？— train interior と背景だけ・人物あり',
        content: `「電車内 プロンプト」「電車 プロンプト」「車内 英語」で先に欲しいのは、車両の中を指す一つの英語です。車やバスの全体は [車のプロンプト一覧](/guides/car-vehicle-prompt-guide) です。人物のうしろの場所は [背景プロンプト一覧](/guides/background-prompt-guide) です。駅の外の街並みは [街のプロンプト一覧](/guides/city-town-prompt-guide) です。座る姿勢の全体は [座りポーズのプロンプト](/guides/sitting-pose-prompt-guide) です。夜の街の光は [夜景・イルミネーションのプロンプト](/guides/night-view-illumination-prompt-guide) です。このページは、電車の室内、座席、車窓、日常の旅の動作だけを担当します。

直接の答えです。電車内は \`train interior\` です。電車の中、と文で書くなら \`inside a train\` です。乗り物としての電車は \`train\` です。\`train\` だけだと、外から見た車体になりやすいです。室内が欲しい日は、interior まで書きます。

背景だけの枚には人数を書きません。人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。二人なら \`2 adults\` です。服はコート、シャツ、ニット、ロングスカートのように、閉じて丈のある日常着です。実在の鉄道会社の名前、ロゴ、路線名、行き先の文字は書きません。

背景だけ。基本

\`\`\`text
train interior, rows of seats, windows, handrails,
daytime, empty car, no people, no text, no logo
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY},
person, people, letters, numbers, logo
\`\`\`

人物あり。窓側の席

\`\`\`prompt
1 adult woman, adult, sitting by the window, train interior,
coat, long skirt, looking out the window,
daytime scenery, soft daylight
\`\`\`

2026年12月時点の確認です。\`train interior\` は、よく使われる短い語です。座席の細かい名前や、吊り革の句は、自然な英語として足します。公式タグとしては断定しません。モデルによって効き方が違います。カメラは目の高さか、通路の水平です。座っている人を低い位置から見上げる構図は使いません。`,
      },
      {
        title: '車内の部品一覧',
        content: `部品は、室内の語が三枚そろってから一つずつ足します。座席と吊り革と荷物を同時に強くすると、手が足りなくなります。人が持つ物は一つです。

| 日本語 | まず書く英語 | 2026年12月時点 |
|---|---|---|
| 電車内 | \`train interior\` | よく使われる短い語 |
| 座席 | train seats | 自然な英語 |
| ロングシート | longitudinal bench seats | 自然な英語。壁に沿う長い席 |
| ボックス席・向かい合わせ | facing seats | 自然な英語。旅行の車両 |
| 窓 | train window | 自然な英語 |
| 吊り革 | hanging straps | 自然な英語。持つときは一つ |
| 手すり | handrails | 自然な英語。縦の棒 |
| ドア | train doors | 自然な英語。文字は書かない |
| 通路 | train aisle | 自然な英語 |
| 荷物棚 | luggage rack | 自然な英語。頭上 |
| スーツケース | suitcase | よく使われる短い語。床か足元 |
| 窓側の席 | window seat | 自然な英語 |

**ロングシートと、縦の手すり**

\`\`\`text
train interior, longitudinal bench seats, handrails, windows,
daytime, empty car, no people, no text
\`\`\`

**向かい合わせの席。人はいない**

\`\`\`prompt
train interior, facing seats, windows, luggage rack,
daytime, empty car, no people, no text, no logo
\`\`\`

部品の名前を一度に全部書くと、座席の形が平均になります。今日見せたい部品は、二つまでです。`,
      },
      {
        title: '車両の種類',
        content: `車両は一つです。通勤の車両と、新幹線に近い高速の車両と、木の内装の古い車両を同じ強さにすると、窓の形が平均になります。実在の形式名は書きません。

| 車両 | 書き方 | メモ |
|---|---|---|
| 通勤の車両 | commuter train interior | 自然な英語。ロングシートと相性がよい |
| 高速の車両の室内 | bullet train interior | 自然な英語。広い窓、落ち着いた席 |
| 木の内装の古い車両 | retro wooden train interior | 自然な英語。木の壁と席 |
| 寝台に近い豪華な車両 | luxury sleeper train interior | 自然な英語。個室寄りの室内 |
| モノレールの室内 | monorail interior | 自然な英語。大きな窓 |
| 地下鉄に近い室内 | subway interior | よく使われる短い語。文字と路線図は書かない |

**高速の車両。背景だけ**

\`\`\`text
bullet train interior, wide windows, rows of seats,
daytime, empty car, no people, no text, no logo
\`\`\`

**木の内装。背景だけ**

\`\`\`prompt
retro wooden train interior, wooden seats, windows,
daytime, empty car, no people, no text
\`\`\`

**モノレール。大きな窓**

\`\`\`text
monorail interior, large windows, seats,
daytime city scenery outside, empty car, no people, no text
\`\`\`

種類を変える日は、座席の語を一度外し、車両の名前だけを差し替えます。内装が三枚そろってから、ロングシートか向かい合わせかを戻します。`,
      },
      {
        title: '車窓と時間帯',
        content: `窓の外は、室内が決まってから一つです。海と雪と夜の街を同じ強さにすると、窓の外が平均の灰色になります。窓への映り込みは、外の景色が三枚そろってから足します。

| 窓の外 | 書き方 | メモ |
|---|---|---|
| 朝の景色 | morning scenery through the window | 自然な英語 |
| 海沿い | seaside through the train window | 自然な英語 |
| 田園 | countryside through the train window | 自然な英語 |
| 雪 | snowy scenery through the window | 自然な英語 |
| 夜の街 | night city through the train window | 自然な英語。夜景のページと役割を分ける |
| 窓への映り込み | reflection in the train window | 自然な英語。顔の反射は弱く |

**朝。田園の窓**

\`\`\`text
1 adult man, adult, sitting by the window, train interior,
coat, looking out the window,
countryside through the train window, morning light
\`\`\`

**海沿い。昼**

\`\`\`prompt
train interior, window seat, seaside through the train window,
daytime, empty car, no people, no text
\`\`\`

**夜の街。映り込みは弱く**

\`\`\`text
1 adult woman, adult, sitting by the window, train interior,
coat, looking out the window,
night city through the train window, soft interior light
\`\`\`

夜の枚で外のネオンを詳しく書くと、室内ではなく夜景のページの画面になります。外は、色の面として短く置きます。`,
      },
      {
        title: '人物の動作（成人）',
        content: `動作は一つです。座る、読む、吊り革を持つ、窓を見る、ドアの近くに立つ、話す、荷物を持つ、を同じ強さにすると、手が三つになります。カメラは目の高さです。

**1. 窓側に座る**

\`\`\`text
1 adult woman, adult, sitting by the window, train interior,
navy coat, long skirt, looking out the window,
daytime scenery, soft daylight
\`\`\`

**2. 本を読む**

\`\`\`prompt
1 adult man, adult, sitting on train seat, reading a book,
train interior, grey coat, window light, daytime
\`\`\`

本は閉じずに、開いた一冊です。もう片方の手は膝の上です。

**3. 吊り革を一つ持つ**

\`\`\`text
1 adult woman, adult, standing, holding a hanging strap,
train interior, beige coat, upper body,
daytime, looking at viewer
\`\`\`

吊り革は一本です。手すりと荷物を同時に持たせません。

**4. 窓の外を見る。立ったまま**

\`\`\`prompt
1 adult man, adult, standing by the window, looking out the window,
train interior, dark coat, daytime countryside
\`\`\`

**5. ドアの近くに立つ**

\`\`\`text
1 adult woman, adult, standing near the train door,
train interior, camel coat, full body, daytime,
looking at viewer
\`\`\`

ドアの文字と路線図は書きません。

**6. 成人の友人同士が話す**

\`\`\`prompt
2 adults, adult, 1 adult woman, 1 adult man,
sitting on facing seats, talking, train interior,
coats, daytime, window light
\`\`\`

二人だけです。周囲に人を増やしません。

**7. スーツケースと旅をする**

\`\`\`text
1 adult man, adult, standing, suitcase beside him,
train interior, navy coat, full body, daytime,
looking at viewer
\`\`\`

荷物は一つです。持つ手と、吊り革を同時に書きません。

**8. ロングシートに座る。成人の女性**

\`\`\`prompt
1 adult woman, adult, sitting on longitudinal bench seat,
train interior, cream knit, long skirt,
daytime, looking at viewer
\`\`\`

座る姿勢の細目は [座りポーズのプロンプト](/guides/sitting-pose-prompt-guide) です。このページでは、席の種類と窓だけを足します。`,
      },
      {
        title: '構図 — 通路の左右対称、横から、人のいない背景',
        content: `構図は一つです。通路を正面から見る、横から席を見る、人のいない背景、を同じ強さにすると、カメラの位置が平均になります。

| 構図 | 書き方 | メモ |
|---|---|---|
| 通路の左右対称 | symmetrical aisle perspective | 自然な英語。奥へ続く通路 |
| 横から席を見る | side view of train seats | 自然な英語。窓と席の並び |
| 人のいない背景 | empty train interior, no people | 人数を書かない |
| 窓側からの眺め | view from the window seat | 自然な英語。外が主題になりすぎない |
| ドア付近の水平 | eye-level view near the door | 自然な英語。低い位置から見上げない |

**通路の左右対称。人はいない**

\`\`\`text
train interior, symmetrical aisle perspective, rows of seats,
windows, daytime, empty car, no people, no text
\`\`\`

**横から。ロングシート**

\`\`\`prompt
train interior, side view of longitudinal bench seats, windows,
daytime, empty car, no people, no text
\`\`\`

**人のいない高速の車両**

\`\`\`text
bullet train interior, empty car, wide windows,
daytime, no people, no text, no logo
\`\`\`

人物を入れる日は、背景だけのファイルをコピーしてから、人数と動作を一つ足します。背景のファイルに人の語を残さないでください。`,
      },
      {
        title: '車内と車外が混ざる・窓が崩れるときの直し方',
        content: `室内と外の車体が混ざるときは、\`train\` だけの語を消し、\`train interior\` を先頭近くへ戻します。外から見た車両が欲しい日は、このページではなく、車のページです。

窓が崩れるときは、外の景色を一つに減らし、窓の数を増やしすぎません。行き先の文字や路線図を書くと、窓の枠が文字の板になります。文字は書きません。

| 症状 | 先にやること | まだ残るとき |
|---|---|---|
| 外の車体が混ざる | train interior を残し train だけを消す | 車体の色の語を消す |
| 窓が歪む | 外の景色を一つに | 窓の接写をやめて室内へ戻す |
| 文字が出る | 路線名と行き先を消す | ネガティブに text と letters |
| 座席が自動車になる | car interior を消す | 手すりと吊り革を一つ |
| 人が増えすぎる | 人数を一人か二人に戻す | 背景の群衆の語を消す |

**室内に戻す。文字は無い**

\`\`\`text
train interior, rows of seats, windows, handrails,
daytime, empty car, no people, no text, no logo, no route map
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY},
car interior, exterior, letters, numbers, logo, crowd
\`\`\`

**ChatGPT・Gemini。窓の外だけ替える**

\`\`\`text
成人の女性が、電車の窓側の席に座っています。室内とコートはそのまま残し、窓の外だけを朝の田園にしてください。adult。行き先の文字とロゴは入れないでください。カメラは目の高さです。
\`\`\`

**英語の自然文。背景だけ**

\`\`\`prompt
An empty train interior with longitudinal bench seats, windows, and handrails. Daytime. No people, no text, no logos, no railway company names.
\`\`\`

直す日は、車両の種類と時間帯を同時に動かしません。室内か、窓の外か、一つだけを変えます。`,
      },
    ],
    faq: [
      {
        q: '電車内は英語プロンプトで何と書きますか？',
        a: 'train interior です。電車の中と文で書くなら inside a train です。train だけだと、外から見た車体になりやすいです。室内が欲しい日は interior まで書きます。',
      },
      {
        q: 'ロングシートとボックス席はどう書き分けますか？',
        a: 'ロングシートは longitudinal bench seats、向かい合わせは facing seats と自然な英語で書きます。公式タグとしては断定しません。二つを同じ強さにすると、座席の形が平均になります。',
      },
      {
        q: '背景だけの車内を描くときは？',
        a: '人数を書かず、empty car と no people を置きます。ネガティブに person と people を残します。行き先の文字とロゴも書きません。',
      },
      {
        q: '実在の鉄道会社の名前は書けますか？',
        a: '書きません。ロゴ、路線名、行き先の文字も正向に足しません。車両は、通勤の車両、高速の車両、木の内装、のように一般的な言葉で分けます。',
      },
      {
        q: '車内と車外が混ざります',
        a: 'train だけの語を消し、train interior を先頭近くへ戻します。外から見た車両が目的なら、車のプロンプトのページへ移ります。',
      },
    ],
  },
}
