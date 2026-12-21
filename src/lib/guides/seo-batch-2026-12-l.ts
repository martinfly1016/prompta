/**
 * Forty-third SEO batch (2026-12-21): face direction, reaching hand.
 * Adult, clothed, safe-for-work only. Original characters only.
 * One change per turn. Tag effects vary by model.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_43_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'face-direction-prompt-guide': {
    sections: [
      {
        title: '顔の向きは英語で？— 正面・斜め・横顔の基本タグ',
        content: `「顔の向き プロンプト」「横顔 プロンプト」「斜め前から プロンプト」で先に欲しいのは、顔がどちらを向いているかを一つの英語にすることです。ショットの大きさやカメラの高さは [構図・アングルプロンプト一覧](/guides/composition-angle-prompt-guide) です。黒目がどこを見るかは [目線・視線のプロンプト一覧](/guides/gaze-direction-prompt-guide) です。このページは、顔の向きだけを担当します。

2026年12月時点の Danbooru wiki では、真正面は \`straight-on\` です。頭と胴が、見る人の方を向いて、横へ振れていない状態です。\`facing viewer\` は、体がこちらを向いているが、目は閉じている、隠れている、別の方向を見ている、というときに使います。目が開いてこちらを見ているなら \`looking at viewer\` です。正面の肖像で、目までこちらを向かせたい日は、\`straight-on\` と \`looking at viewer\` を分けて書きます。

横顔は \`profile\` です。顔の片側だけが見える状態です。\`from side\` は、被写体を横から見た構図で、真横から、左右へ最大およそ45度までの範囲です。斜め前の three-quarter view は、2026年12月時点でタグとしては見当たりません。自然な英語です。振り向きは \`looking back\`、見上げるは \`looking up\`、見下ろすは \`looking down\`、顔を傾けるは \`head tilt\` です。右向き・左向きの facing left / facing right も、タグとしては見当たりません。自然な英語です。

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、シャツ、ジャケット、長いスカート、コートのように、閉じて丈のあるものです。2026年12月時点の話です。モデルによって効き方が違います。仕様は変わることがあります。

| したい向き | 書き方 | 2026年12月時点 |
|---|---|---|
| 正面 | \`straight-on\` | タグ。頭と胴がこちら向き |
| 体はこちら、目は別 | \`facing viewer\` | タグ。\`looking at viewer\` とは別 |
| 斜め前 | three-quarter view | 自然な英語 |
| 横顔 | \`profile\` | タグ。顔の片側 |
| 横から見た構図 | \`from side\` | タグ。真横から斜めまで |
| 振り向き | \`looking back\` | タグ。後ろを見る |
| 見上げる | \`looking up\` | タグ。頭も上へ |
| 見下ろす | \`looking down\` | タグ。頭も下へ |
| 顔を傾ける | \`head tilt\` | タグ。左右へ傾ける |

**正面。目もこちら**

\`\`\`
1 adult woman, adult, straight-on, looking at viewer,
white blouse, long skirt, portrait, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra faces, deformed face, ${NEGATIVE_AGE}
\`\`\`

\`straight-on\` と \`from side\` を同じ強さにすると、向きが平均になります。今日の向きは一つです。`,
      },
      {
        title: '横顔（profile）をきれいに描くプロンプト',
        content: `横顔で先に分けるのは、顔の片側が見えることと、カメラが横にあることです。\`profile\` は顔の向きです。\`from side\` は、体ごと横から見た構図です。両方を強くすると、鼻の線と肩の線が同時に引っ張られて、首が伸びることがあります。顔の輪郭だけが欲しい日は \`profile\` を一つにします。立ち姿の横全体が欲しい日は \`from side\` を一つにします。

右を向く、左を向く、は facing right / facing left と自然な英語で書きます。公式タグとしては断定しません。左右を同じ文に残すと、顔が正面へ戻るか、左右が毎回折れます。今日の向きは一つです。モデルが左右を守らない日は、出た枚を見て、逆ならその枚を捨てて再生成します。文章を長くしても、鏡の戻りは止まりません。

鼻や顎のラインが崩れにくいのは、顔が大きいショットです。\`portrait\` か \`upper body\` にします。全身のまま横顔を書くと、顔が小さくなって、鼻が点になります。距離の名前は [構図・アングルプロンプト一覧](/guides/composition-angle-prompt-guide) です。このページでは、横顔の線が見える大きさだけを見ます。

横顔では、両目が揃うことを期待しないでください。奥の目は隠れます。両目が見えていたら、横顔が負けて斜めか正面に戻っています。

**右向きの横顔。上半身**

\`\`\`
1 adult woman, adult, profile, facing right,
black hair, white blouse, upper body,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, looking at viewer, straight-on, deformed face, ${NEGATIVE_AGE}
\`\`\`

**左向きの横顔。肖像**

\`\`\`
1 adult man, adult, profile, facing left,
short hair, shirt, jacket, portrait,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, looking at viewer, from side, deformed face, ${NEGATIVE_AGE}
\`\`\`

横顔の日に \`looking at viewer\` が残っていると、黒目だけがこちらを向いて、首がねじれます。横顔のファイルでは、視線の語を外します。目線の全体は [目線・視線のプロンプト一覧](/guides/gaze-direction-prompt-guide) です。`,
      },
      {
        title: '斜め前から・斜め45度の書き方',
        content: `「斜め前から プロンプト」「プロンプト 顔の向き 斜め」で欲しいのは、正面と横顔のあいだです。顔の片面と、もう片方の頬の一部が同時に見える向きです。英語は three-quarter view と自然な英語で書きます。2026年12月時点で、この句はタグとしては見当たりません。45度、と数字で書いても、モデルが角度を守るとは限りません。数字は約束にしません。

斜めが正面に戻るときは、three-quarter view を人数の近くへ移し、\`straight-on\` と \`facing viewer\` を外します。正面の語が残っていると、斜めは負けます。\`from side\` を同時に強くすると、斜めが横顔まで回ります。斜めの日は、横顔の語も外します。

体の向きと顔の向きは、別々に指定できます。体は横、顔だけカメラ側、なら \`from side, looking at viewer\` です。体まで正面にしたい日は、\`from side\` を消して three-quarter view に戻します。両方を同じ強さにすると、肩は横、顔は正面、の途中で止まります。

後ろ姿の全体は [後ろ姿のプロンプト](/guides/back-view-prompt-guide) です。このページの斜めは、顔が見える斜め前だけです。

**斜め前の立ち姿。上半身**

\`\`\`
1 adult woman, adult, three-quarter view, looking at viewer,
brown hair, cardigan, long skirt, upper body,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, straight-on, from side, profile, ${NEGATIVE_AGE}
\`\`\`

**体は横、顔だけこちら**

\`\`\`
1 adult man, adult, from side, looking at viewer,
shirt, jacket, upper body, simple background, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, profile, looking away, ${NEGATIVE_AGE}
\`\`\`

斜めの確認は、片方の耳が見えて、もう片方の頬が少し残ることです。両耳が同じ大きさなら正面です。奥の目が消えていれば横顔です。三枚見て、向きが揃ってから、服や背景を足します。`,
      },
      {
        title: '見上げる・見下ろす・顔を傾ける（上下と傾き）',
        content: `上下と傾きは、顔の向きの別の層です。\`looking up\` は、頭を後ろへ反らして上を見る状態です。目だけが上なら、wiki は upturned eyes を案内します。このページでは、頭ごと上を向ける日だけ \`looking up\` を使います。\`looking down\` は、頭を下げて下を見る状態です。目だけが下なら downturned eyes です。頭を下げずに目だけ、という日は、このページの上下の語を使いません。

\`head tilt\` は、頭を左右どちらかへ傾ける状態です。傾きが小さいと、タグとしては付きません。上へ反らすのは \`head tilt\` ではなく、見上げる側です。回すのと傾けるのを同じ強さにすると、首が斜めに伸びます。今日は、回すか、傾けるか、上下か、の一つです。

カメラの高さと混ぜないでください。\`from above\` はカメラが上、\`from below\` はカメラが下です。本人が見上げていても、カメラは目の高さのまま、という組み合わせがあります。一回に一つ、です。見上げる顔が欲しい日は \`looking up\` だけを足し、カメラは動かしません。下から撮る日は [下からのアングル](/guides/low-angle-prompt-guide) の \`from below\` だけを足し、視線は必要なときだけです。上から撮る日は [見下ろす構図・俯瞰](/guides/high-angle-prompt-guide) です。

| したいこと | 顔の語 | カメラの語 | 同時に書かない |
|---|---|---|---|
| 本人が見上げる | \`looking up\` | 目の高さのまま | \`from below\` |
| 本人が見下ろす | \`looking down\` | 目の高さのまま | \`from above\` |
| 下から撮る | 必要なときだけ | \`from below\` | \`looking up\` を強くしない |
| 上から撮る | 必要なときだけ | \`from above\` | \`looking down\` を強くしない |
| 顔を傾ける | \`head tilt\` | 目の高さ | \`looking up\` |

**少し見上げる。カメラは目の高さ**

\`\`\`
1 adult man, adult, looking up, straight-on,
shirt, jacket, portrait, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, from below, from above, ${NEGATIVE_AGE}
\`\`\`

**顔を傾けて微笑む**

\`\`\`
1 adult woman, adult, head tilt, smile, looking at viewer,
white blouse, portrait, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, looking up, looking down, ${NEGATIVE_AGE}
\`\`\`

あごが伸びる枚は、\`looking up\` と \`from below\` が両方残っています。先にカメラの語を消し、顔の語だけに戻します。`,
      },
      {
        title: '体の向きと顔の向きの組み合わせ作例（成人）',
        content: `組み合わせは、体の向きを一つ、顔の向きを一つ、です。三つ目の向きを足すと、肩と顔が平均になります。以下は成人の作例です。服は閉じています。

**正面のポートレート**

\`\`\`
1 adult woman, adult, straight-on, looking at viewer,
black hair, white blouse, portrait, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, profile, from side, ${NEGATIVE_AGE}
\`\`\`

**斜め前の立ち姿**

\`\`\`
1 adult woman, adult, three-quarter view, standing,
cardigan, long skirt, cowboy shot, simple background, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, straight-on, profile, cropped, ${NEGATIVE_AGE}
\`\`\`

**窓辺の横顔**

\`\`\`
1 adult woman, adult, profile, facing left,
white blouse, upper body, window, indoor, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, looking at viewer, straight-on, ${NEGATIVE_AGE}
\`\`\`

**肩越しに振り返る成人女性**

\`\`\`
1 adult woman, adult, looking back, from behind,
coat, long skirt, upper body, city street, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, facing viewer, straight-on, ${NEGATIVE_AGE}
\`\`\`

後ろ姿の細目は [後ろ姿のプロンプト](/guides/back-view-prompt-guide) です。振り返りの日は \`facing viewer\` を外します。

**少し見上げる成人男性**

\`\`\`
1 adult man, adult, looking up, three-quarter view,
shirt, jacket, portrait, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, from below, looking down, ${NEGATIVE_AGE}
\`\`\`

**顔を傾けて微笑むポートレート**

\`\`\`
1 adult woman, adult, head tilt, smile, looking at viewer,
brown hair, knit sweater, portrait, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, looking up, from side, ${NEGATIVE_AGE}
\`\`\`

**ChatGPT / Gemini。成人女性の斜め前**

\`\`\`
成人の女性を一人描いてください。顔は斜め前から。
白いブラウスと長いスカート。上半身。無地の背景。
成人であることを残し、年齢を下げないでください。文字は入れないでください。
\`\`\`

**ChatGPT / Gemini。成人男性の横顔**

\`\`\`
大人の男性を一人描いてください。顔は横顔で、画面の右を向く。
シャツとジャケット。肖像。柔らかい昼の光。
成人であることを残し、年齢を下げないでください。
\`\`\`

自然文では、タグを並べず、向きを一文にします。Stable Diffusion に戻すときは、上のタグの列へ翻訳します。`,
      },
      {
        title: '顔の向きが正面に戻ってしまうときの直し方',
        content: `横顔や斜めが正面に戻る原因は、正面の語が残っていることです。\`looking at viewer\` は目の向き、\`facing viewer\` と \`straight-on\` は体と顔の向きです。横顔のファイルにこれらが残っていると、モデルは正面の学習へ引っ張られます。

外す順番は、まず \`looking at viewer\`、次に \`facing viewer\`、最後に \`straight-on\` です。三つを一度に消して向きの語まで消すと、今度は向きが指定なしになります。消したあと、\`profile\` か three-quarter view を人数の直後へ戻します。

それでも正面なら、重みを一つだけ上げます。目安は \`profile\` なら \`(profile:1.1)\` から \`(profile:1.2)\` です。1.3 を超えると、顔が横に伸びることがあります。数字は目安です。モデルによって効き方が違います。NovelAI の強調は丸括弧ではありません。書き方は [NovelAIの呪文の書き方](/guides/novelai-prompt-guide) です。

ネガティブには、戻したくない向きを短く置きます。横顔の日は straight-on, looking at viewer です。年齢の安全語と、人体の崩れの語は、下のネガティブの列に残します。ネガティブを長くしても、正向に残った正面の語は消えません。先に正向から外します。

**横顔に戻す。正面の語を外したあと**

\`\`\`
1 adult woman, adult, (profile:1.2), facing right,
white blouse, portrait, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, straight-on, facing viewer, looking at viewer, ${NEGATIVE_AGE}
\`\`\`

**斜め前に戻す**

\`\`\`
1 adult man, adult, three-quarter view, looking at viewer,
shirt, upper body, simple background, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, straight-on, profile, from side, ${NEGATIVE_AGE}
\`\`\`

直す日は、服と背景を動かしません。向きの語だけを変えたファイルを別名で保存します。元のファイルを上書きすると、正面に戻った原因が残りません。`,
      },
    ],
    faq: [
      {
        q: '顔の向きは英語のプロンプトで何と書きますか？',
        a: '正面は straight-on、横顔は profile、振り向きは looking back です。斜め前は three-quarter view と自然な英語です。facing viewer は体がこちら向きで、目は別の方向、というときに使います。目までこちらなら looking at viewer です。',
      },
      {
        q: '横顔が出ずに正面になってしまうときは？',
        a: 'looking at viewer、facing viewer、straight-on が残っていないかを先に見ます。残っていれば外し、profile を人数の近くへ戻します。重みは 1.1 から 1.2 の一つです。portrait か upper body にすると、輪郭が残りやすくなります。',
      },
      {
        q: '斜め前から描くときの英語プロンプトは？',
        a: 'three-quarter view と自然な英語で書きます。2026年12月時点で公式タグとしては見当たりません。straight-on と from side は同時に強くしないでください。体は横で顔だけこちら、なら from side, looking at viewer です。',
      },
      {
        q: '顔の向きと視線（目線）のプロンプトはどう違いますか？',
        a: '顔の向きは、顔全体がどちらを向いているかです。視線は、その顔の上で黒目がどこを見ているかです。横顔で looking at viewer を残すと、首がねじれます。目線の細目は目線・視線のガイドです。',
      },
    ],
  },

  'reaching-hand-prompt-guide': {
    sections: [
      {
        title: '手を伸ばすは英語で？— reaching と reaching towards viewer の意味',
        content: `「手を伸ばす プロンプト」「手を差し伸べる プロンプト」で先に欲しいのは、腕が何かを取りにいく動きを、一つの英語にすることです。手の位置の全体は [手のポーズのプロンプト](/guides/hand-pose-prompt-guide) です。指が増えるときの深い直し方は [手・指のプロンプト一覧](/guides/hand-finger-prompt-guide) です。このページは、手を伸ばす・差し伸べるだけです。

2026年12月時点の Danbooru wiki では、\`reaching\` は、手や足などで何かを物理的に取りにいく動きです。こちらへ伸ばしているなら、\`reaching\` ではなく \`reaching towards viewer\` です。\`reaching towards viewer\` の意味は、腕を見る人の方向へ伸ばし、画面の外へ届こうとしているように見えることです。

\`outstretched arm\` は、片腕を体から離して伸ばした状態です。両腕なら \`outstretched arms\` です。\`outstretched hand\` は、手のひらを開いて伸ばした状態で、上腕は体の近くに残っていても付きます。上腕まで伸びているなら、\`outstretched arm\` も一緒に見ます。\`offering hand\` は、見る人へ差し出された手です。手をつなぐ、地面から起こす、ダンスに誘う、の前触れとして使われます。物を渡す手とは分けます。

reaching out は、2026年12月時点でタグとしては見当たりません。自然な英語です。日常の英語では reach out と書きます。タグの列に戻すときは \`reaching\` か \`reaching towards viewer\` です。

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、シャツ、ジャケット、長いスカート、コートのように、閉じて丈のあるものです。相手の体は画面に入れません。触れる直前で止めます。2026年12月時点の話です。モデルによって効き方が違います。

**こちらへ片手。上半身**

\`\`\`
1 adult woman, adult, reaching towards viewer, outstretched arm,
white blouse, long skirt, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, waving, ${NEGATIVE_AGE}
\`\`\`

\`reaching towards viewer\` と \`waving\` を同じ強さにすると、伸ばした手が左右に振れます。今日の動きは一つです。`,
      },
      {
        title: '方向・本数別の手を伸ばすプロンプト一覧',
        content: `先に決めるのは、方向と本数です。こちら、上、横、前、のどれか一つ。片手か両手か、です。二つを同じ強さにすると、腕の長さが平均で止まります。

空や上へ伸ばす reaching up は、2026年12月時点でタグとしては確認しきれませんでした。自然な英語です。上へ上げる片手なら、確認できた \`arm up\` も使えます。\`arm up\` は、手が目の高さか、それより上にある片手です。物を取りにいく意図が無い上げ方です。取りにいくなら \`reaching\` を残します。

POV は、カメラが手の持ち主に近い見え方です。差し出される手が大きくなりやすいので、最初の確認は \`pov\` を外した上半身です。

| したい手 | 書き方 | 本数と注意 |
|---|---|---|
| こちらに片手を伸ばす | \`reaching towards viewer\`, \`outstretched arm\` | 片手。もう片方は体の横 |
| 両手を伸ばす | \`outstretched arms\` | \`outstretched arm\` は消す |
| 手を差し伸べる | \`offering hand\` | 空の手。物は持たせない |
| 手を取る直前 | \`reaching towards viewer\`, \`outstretched hand\` | つかんだ瞬間は描かない |
| 空・上へ伸ばす | reaching up（自然な英語）, \`arm up\` | 横へ伸ばす語は消す |
| 横へ伸ばす | \`reaching\`, \`outstretched arm\`, \`from side\` | 正面の語は弱める |
| 前へ伸ばす | \`reaching\`, \`outstretched arm\` | こちら向きなら towards viewer |
| POVで差し出される手 | \`pov\`, \`offering hand\` | 手が巨大なら pov を外す |
| 座ったまま差し出す | \`offering hand\`, sitting | 立ち上がる語は足さない |

**両手を伸ばす**

\`\`\`
1 adult woman, adult, outstretched arms, reaching towards viewer,
white blouse, long skirt, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, extra arms, waving, ${NEGATIVE_AGE}
\`\`\`

**空へ片手を伸ばす**

\`\`\`
1 adult man, adult, reaching up, arm up, outstretched arm,
shirt, jacket, upper body, open sky, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, reaching towards viewer, ${NEGATIVE_AGE}
\`\`\`

reaching up と open sky は自然な英語です。公式タグとしては断定しません。`,
      },
      {
        title: '手を差し伸べる（助ける・誘う）と「手を振る」の違い',
        content: `差し伸べる手と、振る手は、動きの向きが違います。\`reaching towards viewer\` は、腕をこちらへ伸ばして止める動きです。\`offering hand\` は、空の手を見る人へ出す動きです。\`waving\` は、手や腕を左右に振る合図です。こんにちは、さようなら、こっちだよ、のどれかです。振る手の全体は [手を振るプロンプト](/guides/waving-hand-prompt-guide) です。

同じ文に \`reaching towards viewer\` と \`waving\` を残すと、伸ばした手が途中で振れ始め、指の本数が増えやすくなります。助ける・誘う日は \`waving\` を正向から消し、ネガティブへ移します。挨拶の日は、このページの伸ばす語を消し、振るページの \`waving\` だけにします。

誘う手は、相手の体を画面に入れません。差し出した手と、見る人の位置だけです。二人目を足すと、どちらの手が伸びているのかが平均になります。二人の位置が主題なら、このページを閉じて二人構図のページへ移ります。

目がこちらを見るかどうかは、別の層です。手は伸ばしたまま、目は窓の外、という組み合わせがあります。目線の全体は [目線・視線のプロンプト一覧](/guides/gaze-direction-prompt-guide) です。このページでは、手の動きだけを決めます。

| したいこと | 残す語 | 外す語 |
|---|---|---|
| 助ける・誘う | \`offering hand\` | \`waving\` |
| こちらへ届ける | \`reaching towards viewer\` | \`waving\` |
| 挨拶・別れ | \`waving\` | \`reaching towards viewer\`, \`offering hand\` |
| 物を渡す直前 | \`reaching\`, holding | \`offering hand\` |

**差し伸べる。振る語は外す**

\`\`\`
1 adult woman, adult, offering hand, outstretched arm,
looking at viewer, white blouse, upper body,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, waving, extra digits, fused fingers, ${NEGATIVE_AGE}
\`\`\`

**振る日。伸ばす語は外す**

\`\`\`
1 adult man, adult, waving, arm at side, smile,
jacket, upper body, simple background, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, reaching towards viewer, offering hand, extra digits, ${NEGATIVE_AGE}
\`\`\`

比較する日は、ファイルを二つにします。一つの文に両方を残した枚は、比較に使いません。`,
      },
      {
        title: '場面別の手を伸ばすプロンプト作例（成人）',
        content: `場面は一つです。カメラ、窓、街、座る、を同じ強さにすると、腕の先が平均の場所で止まります。以下は成人の作例です。相手の体には触れさせません。

**カメラに向かって優しく手を差し伸べる成人女性**

\`\`\`
1 adult woman, adult, offering hand, outstretched arm, gentle smile,
white blouse, long skirt, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, waving, ${NEGATIVE_AGE}
\`\`\`

**POV視点で手を取ろうとする場面**

\`\`\`
1 adult woman, adult, pov, reaching towards viewer, outstretched hand,
coat, upper body, city street, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, extra arms, ${NEGATIVE_AGE}
\`\`\`

手が画面いっぱいになったら、\`pov\` を外して \`upper body\` に戻します。

**両手を広げて差し伸べる**

\`\`\`
1 adult woman, adult, outstretched arms, offering hand,
knit sweater, long skirt, cowboy shot, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra arms, extra digits, waving, ${NEGATIVE_AGE}
\`\`\`

**窓の光へ片手を伸ばす**

\`\`\`
1 adult woman, adult, reaching, outstretched arm, arm up,
white blouse, upper body, window light, indoor
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, reaching towards viewer, ${NEGATIVE_AGE}
\`\`\`

**夕暮れの街で手を伸ばす成人男性**

\`\`\`
1 adult man, adult, reaching towards viewer, outstretched arm,
shirt, jacket, upper body, city street, sunset
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, extra arms, ${NEGATIVE_AGE}
\`\`\`

**座った姿勢で手を差し出す**

\`\`\`
1 adult man, adult, sitting, offering hand, outstretched arm,
shirt, chair, upper body, indoor, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, standing, ${NEGATIVE_AGE}
\`\`\`

**ChatGPT / Gemini。成人女性が手を差し伸べる**

\`\`\`
成人の女性が、こちらへ優しく片手を差し伸べている絵を描いてください。
白いブラウスと長いスカート。上半身。手は画面の端で切らない。
成人であることを残し、年齢を下げないでください。相手の体は描かないでください。
\`\`\`

**ChatGPT / Gemini。成人男性が窓の光へ手を伸ばす**

\`\`\`
大人の男性が、窓から入る光へ片手を伸ばしている絵を描いてください。
シャツとジャケット。上半身。手を振る動きにはしない。
成人であることを残し、年齢を下げないでください。
\`\`\`

自然文では、「手を振る」と「手を伸ばす」を同じ文に入れないでください。`,
      },
      {
        title: '遠近感で手が大きくなりすぎる・指が増えるときの直し方',
        content: `手前に伸びた手は、遠近で大きく見えます。2026年12月時点の wiki では、\`foreshortening\` は、対象を斜めから描いて、実際より短く見せる技法です。効きすぎると、手が画面の大半を占め、腕が短く見えます。直しは、\`foreshortening\` を正向から外し、手を画面の三分の一までに戻すことです。

手先を画面内に収めるコツは、ショットを \`upper body\` か \`cowboy shot\` にすることです。全身のまま手前へ伸ばすと、手が点になるか、逆に巨大になります。\`pov\` が残っていると、巨大化が強くなります。最初の直しは \`pov\` を外すことです。

指が増えるときは、伸ばす語を一つに戻します。\`reaching towards viewer\` と \`outstretched arm\` と \`outstretched hand\` を同じ強さにすると、手先の指定が三重になります。主は一つ、補助は一つまでです。重みは \`(outstretched arm:1.1)\` から \`(outstretched arm:1.2)\` の一つです。1.3 を超えると、腕が画面の外へ伸びて切れます。

ネガティブには extra digits, fused fingers を残します。年齢の安全語と、人体の崩れの語も、下のネガティブの列に残します。指の本数そのものの深い直し方は [手・指のプロンプト一覧](/guides/hand-finger-prompt-guide) です。このページでは、伸ばした手が巨大になるところまでです。

**巨大な手を戻す。pov を外す**

\`\`\`
1 adult woman, adult, reaching towards viewer, outstretched arm,
white blouse, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, foreshortening, pov, ${NEGATIVE_AGE}
\`\`\`

**cowboy shot で手先を画面内へ**

\`\`\`
1 adult man, adult, offering hand, outstretched arm,
shirt, jacket, cowboy shot, simple background, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, cropped hands, close-up, ${NEGATIVE_AGE}
\`\`\`

手が枠で切れた枚は、指の失敗ではなく、ショットの失敗です。先に大きさを戻してから、指を見ます。`,
      },
    ],
    faq: [
      {
        q: '手を伸ばすは英語のプロンプトで何と書きますか？',
        a: '取りにいく動きは reaching です。片腕を伸ばすなら outstretched arm、両腕なら outstretched arms です。reaching out は自然な英語で、タグの列では reaching に戻します。',
      },
      {
        q: 'reaching towards viewer はどういう意味ですか？',
        a: '腕を見る人の方向へ伸ばし、画面の外へ届こうとしているように見える、という意味です。横や上へ伸ばす日は reaching のまま、方向の語を別に足します。',
      },
      {
        q: '両手を伸ばすプロンプトはどう書きますか？',
        a: 'outstretched arms です。outstretched arm は片手なので、両手の日は消します。こちらへ両手なら reaching towards viewer を一つ足します。',
      },
      {
        q: '手前に伸ばした指が崩れるときの対策は？',
        a: 'pov と foreshortening を外し、upper body か cowboy shot に戻して、手を画面の三分の一までにします。伸ばす語は一つにし、ネガティブに extra digits を残します。指の細目は手・指のガイドです。',
      },
    ],
  },
}
