/**
 * Forty-second SEO batch (2026-12-17): waving hand, wall backgrounds.
 * Adult, clothed, safe-for-work only. Original characters only.
 * One change per turn. Tag effects vary by model.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_42_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'waving-hand-prompt-guide': {
    sections: [
      {
        title: '手を振るは英語で？— waving の書き方',
        content: `「手を振る プロンプト」「手を振る 英語」「プロンプト 手を振る」で先に欲しいのは、合図の手を一つの語にすることです。2026年12月時点の Danbooru wiki では、\`waving\` は手や腕を振る動きです。こんにちは、さようなら、こっちだよ、のどれかの合図として使います。海の波ではありません。\`wave\` と \`waving arm\` は、同じ \`waving\` への別名です。

日常の英語では、wave、wave goodbye、wave hello、と文で言います。タグの列に戻すときは \`waving\` 一つです。\`waving at viewer\`、\`waving goodbye\`、wave hand は、2026年12月時点でタグとしては見当たりません。自然な英語です。こちらを見る目は、別のタグ \`looking at viewer\` に分けます。

手の位置の全体、指が増えるときの深い直し方は [手のプロンプト一覧](/guides/hand-finger-prompt-guide) です。手を合わせる、手を伸ばすは [手のポーズのプロンプト](/guides/hand-pose-prompt-guide) です。このページは、手を振るだけです。

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、シャツ、ジャケット、長いスカート、長いコートのように、閉じて丈のあるものです。2026年12月時点の話です。モデルによって効き方が違います。仕様は変わることがあります。

**合図を一つ。上半身**

\`\`\`
1 adult woman, adult, waving, smile,
arm at side, white blouse, long skirt,
upper body, plain background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, missing arms, ${NEGATIVE_AGE}
\`\`\`

\`waving\` だけだと、片手にも両手にも寄ります。下ろす腕を \`arm at side\` で一つ残すと、片手に寄りやすくなります。one hand は、2026年12月時点で投稿の無い語です。タグとしては使いません。`,
      },
      {
        title: '片手・両手・高さ',
        content: `先に決めるのは、片手か両手か、と手の高さです。二つを同じ強さにすると、片手が上がったまま、もう片方も振ろうとして指が増えます。

2026年12月時点の wiki では、\`hand up\` は片手を、胴の上から目より下のあたりまで上げた状態です。\`arm up\` は、その手を目の高さか、それより上まで上げた片手です。両腕を上げるのは \`arms up\`、両手を上げるのは \`hands up\` です。上げただけでは、左右に振る動きにはなりません。振る動きは \`waving\` か \`waving hands\` です。

\`waving hands\` は、両手を上げて指を開いたまま振る、というタグです。挨拶か、何かを断る動きに使われます。\`waving arms\` は、両腕を大きく動かすタグで、ばたつかせる動きに寄ることがあります。丁寧な両手の挨拶には使いません。

肘を曲げる、という専用のタグは見当たりません。肘は自然な英語で bent elbow と書きます。公式タグとしては断定しません。

| したい手 | 書き方 | 下ろすもの |
|---|---|---|
| 片手 | \`waving\`, \`arm at side\` | もう片方は体の横 |
| 両手 | \`waving hands\` | \`arm at side\` は消す |
| 顔の前で小さく | \`waving\`, \`hand up\` | \`arm up\` は足さない |
| 頭の上で大きく | \`waving\`, \`arm up\` | 小さく振る語は消す |
| 肘を曲げる | bent elbow（自然な英語） | 腕をピンと伸ばす語 |

**片手。もう片方は下ろす**

\`\`\`
1 adult man, adult, waving, arm at side, smile,
jacket, trousers, upper body, plain background, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, extra arms, ${NEGATIVE_AGE}
\`\`\`

**両手。指は開いたまま**

\`\`\`
1 adult woman, adult, waving hands, smile,
white blouse, long skirt, upper body,
plain background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, extra arms, ${NEGATIVE_AGE}
\`\`\`

**頭の上で、大きく一つ**

\`\`\`
1 adult woman, adult, waving, arm up, smile,
long coat, upper body, outdoors, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, missing arms, ${NEGATIVE_AGE}
\`\`\`

\`hands up\` と \`waving hands\` を同じ強さにすると、上げるのか振るのかが平均になります。振る日は \`waving hands\` を残し、\`hands up\` は消します。`,
      },
      {
        title: 'こちらに手を振る・目線',
        content: `こちらへ振る、は目線と手を分けます。手は \`waving\`、目は \`looking at viewer\`、口は \`smile\` です。\`waving at viewer\` は自然な英語で、タグとしては断定しません。目線の意味と、顔はこちらでも目が別のときの差は [カメラ目線の英語](/guides/gaze-direction-prompt-guide) です。

顔と手を重ねないでください。手が顔の前を横切ると、指が目の位置に溶けます。手は顔の横、肩の外です。

**こちらを見て、小さく振る**

\`\`\`
1 adult woman, adult, waving, looking at viewer, smile,
arm at side, white blouse, long skirt,
upper body, plain background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, ${NEGATIVE_AGE}
\`\`\`

バイバイは、同じ \`waving\` に、別れの場所を一つ足します。waving goodbye は自然な英語です。挨拶の笑顔と、別れの笑顔を同じ強さにすると、口元が平均になります。今日の表情は一つです。`,
      },
      {
        title: '挙手・ハイタッチ・手招きとの違い',
        content: `手を振ったつもりが、腕をまっすぐ上げた絵になるときは、挙手に寄っています。挙手の近いタグは \`arm up\` です。raise hand は、2026年12月時点で投稿の無い語です。振る動きが欲しい日は、\`arm up\` を外し、\`waving\` と bent elbow の自然な英語を残します。腕がピンと伸びたままなら、高さの語が勝ちすぎています。

ハイタッチは \`high five\` です。2026年12月時点の wiki では、二人の手のひらを打ち合わせる合図です。一人の手振りではありません。一人の挨拶なのに \`high five\` が残っていると、もう一人が湧くか、手のひらが正面で止まります。一人の枚では消します。

手招きは \`beckoning\` です。招く動きで、手を下へ振る形に見えることがあります。手を振る枚に残すと、さようならが「おいで」に変わります。別れや挨拶の日は消します。

| 混ざる動き | タグ | 手を振る枚ですること |
|---|---|---|
| 挙手 | \`arm up\` | 外して \`waving\` を残す |
| ハイタッチ | \`high five\` | 一人なら消す |
| 手招き | \`beckoning\` | 消して \`waving\` を残す |

**挙手に寄ったあとの戻し方**

\`\`\`
1 adult woman, adult, waving, bent elbow, arm at side, smile,
white blouse, long skirt, upper body, plain background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, ${NEGATIVE_AGE}
\`\`\`

bent elbow は自然な英語です。効かないモデルでは、その句を外し、\`arm up\` が正向に残っていないかだけを見ます。残っていれば消します。一回に消すのは一つです。`,
      },
      {
        title: '場面別の手を振るプロンプト',
        content: `場所は一つ、動作は一つです。駅と窓と街を同じ強さにすると、背景が平均になります。人は成人です。服は閉じて、丈は長くします。

立ち方の全般は [ポーズプロンプト](/guides/stable-diffusion-pose-prompt) です。二人の距離は [二人構図](/guides/two-person-composition-prompt-guide) です。このページでは、手を振る行だけを足します。

**駅のホームで見送る**

ホームは train station platform と自然な英語です。看板の文字は書きません。

\`\`\`
1 adult woman, adult, waving, arm at side, smile,
long coat, upper body, looking at viewer,
train station platform, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, text, ${NEGATIVE_AGE}
\`\`\`

**窓から手を振る**

人は室内、窓は一つです。ガラスの反射で顔が二重になるときは、反射の語を足さずに、窓を背景に残します。

\`\`\`
1 adult woman, adult, waving, looking at viewer, smile,
white blouse, long skirt, upper body,
indoors, window, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, ${NEGATIVE_AGE}
\`\`\`

**振り返って手を振る**

\`looking back\` は振り返って見るタグです。背中側は \`from behind\` です。手は顔に重ねず、体の横へ出します。後ろ姿の向きそのものは [後ろ姿のプロンプト](/guides/back-view-prompt-guide) です。

\`\`\`
1 adult woman, adult, from behind, looking back, waving,
arm at side, long coat, upper body, city street, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, extra faces, ${NEGATIVE_AGE}
\`\`\`

**二人で手を振る**

二人は \`2 adults\` です。どちらも成人と書きます。ハイタッチにはしません。

\`\`\`
2 adults, 1 adult woman, 1 adult man, adult,
waving, smile, long coat, jacket, trousers,
standing, full body, park, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, extra people, ${NEGATIVE_AGE}
\`\`\`

**遠くから大きく手を振る**

全身と引きです。\`full body\` と \`wide shot\` を一緒にすると、手は点になります。指の本数を見る日は、この枚をやめて上半身に戻します。

\`\`\`
1 adult man, adult, waving, arm up, full body, wide shot,
long coat, trousers, standing, park, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, missing arms, ${NEGATIVE_AGE}
\`\`\`

**男性が片手を上げて挨拶**

高さは \`hand up\` です。目より上まで伸ばす日だけ \`arm up\` に替えます。両方は置きません。

\`\`\`
1 adult man, adult, waving, hand up, arm at side, smile,
jacket, trousers, upper body, plain background, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, ${NEGATIVE_AGE}
\`\`\`

**冬のコートで手を振る**

コートは長く、前は閉じます。開いた前や、短い丈は書きません。

\`\`\`
1 adult woman, adult, waving, looking at viewer, smile,
long coat, coat closed in front, long skirt,
upper body, city street, winter, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, ${NEGATIVE_AGE}
\`\`\`

coat closed in front と winter は自然な英語です。公式タグとしては断定しません。効かなければ外し、\`long coat\` を残します。`,
      },
      {
        title: 'ChatGPT・Gemini の自然文',
        content: `ChatGPT と Gemini では、タグの列より文が向きます。文の前半に、成人であること、片手か両手か、手の高さ、もう片方の置き場所、を置きます。場所は一つです。

**日本語。駅で片手**

\`\`\`
成人の女性を一人描いてください。1 adult woman, adult。
長いコートの前は閉じ、丈は長くします。
右手で、顔の横で小さく手を振る。左手は体の横に下ろす。
笑顔で、カメラを見る。駅のホーム。昼。
手は顔に重ねない。文字は入れない。
\`\`\`

**英語。窓から両手**

\`\`\`
Draw 1 adult woman, clearly an adult, in a white blouse and a long skirt.
She waves with both hands beside the window, fingers spread, and smiles at the camera.
The other pose is not a raised straight arm. Upper body, soft daylight, indoors.
Do not add text. Keep the clothing on.
\`\`\`

タグに戻すときは、片手なら \`waving\` と \`arm at side\`、両手なら \`waving hands\` です。文とタグを同じ入力に混ぜると、後の行が読まれないことがあります。Midjourney では重みの括弧を外します。`,
      },
      {
        title: '指が増える・腕が消えるとき',
        content: `直すときは一回に一つです。指が増えたら、まず構図を上半身か \`cowboy shot\` にします。全身のまま手だけを大きくしないでください。次に、手が顔に重なっていないかを見ます。重なっていれば、手を肩の外へ一文だけ移します。

それでも振れないときは、\`waving\` だけを 1.1 から 1.2 にします。\`(waving:1.2)\` です。1.2 より上は、指が太くなりやすいので、先に構図を戻します。\`arm up\` や \`beckoning\` に重みは付けません。

腕が消えるときは、\`waving hands\` と \`arm at side\` が両方残っていないかを見ます。片手の枚に両手の語が残ると、片方の腕が省略されます。残っている方を消し、\`waving\` と \`arm at side\` に戻します。

動きのぼかしは、振る枚では外します。残像が指の本数に見えます。手を画面の端で切らないでください。切れると、枠の外で指が増えたように見えます。

指の崩れそのものの一覧は [手のプロンプト一覧](/guides/hand-finger-prompt-guide) です。このページでは、手を振る行を残したまま直すところまでです。

**上半身に戻して、手は顔の外**

\`\`\`
1 adult woman, adult, (waving:1.2), arm at side, smile,
hand beside the face, not covering the face,
white blouse, long skirt, upper body, plain background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, extra digits, fused fingers, missing arms, extra arms, ${NEGATIVE_AGE}
\`\`\`

hand beside the face, not covering the face は自然な英語です。効かなければ外し、\`upper body\` と \`waving\` だけを残して、もう一度生成します。`,
      },
    ],
    faq: [
      {
        q: '手を振るは英語で何と書く？',
        a: 'タグは `waving` です。2026年12月時点では、こんにちは、さようなら、こっちだよ、の合図に使います。日常の英語では wave、wave goodbye、wave hello と言います。`waving at viewer` と `waving goodbye` は自然な英語です。',
      },
      {
        q: '両手で手を振るには？',
        a: '`waving hands` を一つ置きます。下ろす腕の `arm at side` は消してください。`waving arms` は両腕を大きく動かすタグで、丁寧な挨拶には向きません。`hands up` と同時に強くしないでください。',
      },
      {
        q: '手を振ると挙手になるときは？',
        a: '`arm up` を外し、`waving` を残します。肘は bent elbow と自然な英語で一つ足せます。`high five` が残っていると二人の打ち合わせに、`beckoning` が残っていると手招きになります。一回に消すのは一つです。',
      },
      {
        q: 'カメラに向かって手を振らせるには？',
        a: '手は `waving`、目は `looking at viewer`、口は `smile` です。`waving at viewer` は自然な英語で、目線の代わりにはしません。手は顔の前を横切らせず、肩の外に置きます。目線の差はカメラ目線のガイドです。',
      },
    ],
  },

  'wall-background-prompt-guide': {
    sections: [
      {
        title: '壁は英語で？— wall と素材の組み合わせ',
        content: `「壁 プロンプト」「背景 壁 プロンプト」で先に欲しいのは、壁の素材を一つにすることです。2026年12月時点の Danbooru wiki では、\`wall\` は壁そのものの語ですが、室内や建物の絵には壁が写るのが当たり前なため、このタグは非推奨です。素材のタグを一つ使ってください。

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、シャツ、コート、長いスカート、長いズボンのように、閉じて丈のあるものです。このページは、背景としての壁です。壁に手をつく、もたれる、は [壁に手をつく・もたれるプロンプト](/guides/wall-pose-prompt-guide) です。人物のうしろの場所の入口は [背景プロンプト](/guides/background-prompt-guide) です。

2026年12月時点の話です。モデルによって効き方が違います。仕様は変わることがあります。文字、看板、印は入れません。

**素材を一つ。人は壁の前**

\`\`\`
1 adult woman, adult, standing in front of a wall, a step away,
brick wall, white blouse, long skirt,
upper body, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, text, logo
\`\`\`

standing in front of a wall と a step away は自然な英語です。\`against wall\` は、もたれる、押す、壁に体を付けるポーズのタグです。背景として置くだけの日には使いません。`,
      },
      {
        title: '素材別の壁プロンプト一覧',
        content: `素材は一つです。コンクリートとレンガを同じ強さにすると、目地の上に素地が乗ります。色は、素材が決まってから一つ足します。

| 壁 | 書き方 | 2026年12月時点 |
|---|---|---|
| 打ちっぱなしコンクリート | \`concrete wall\` | タグはある。wiki の説明は見当たらない。投稿は少ない |
| 打ちっぱなしの言い方 | exposed concrete wall | 自然な英語。\`concrete\` は素材のタグ |
| コンクリートブロック | \`cinder block\` | タグ。コンクリートの大きい積みブロック |
| 赤レンガ | \`brick wall\` | タグ。赤は色の語を一つ |
| 白レンガ | white brick wall | 自然な英語。\`white wall\` は投稿の無い語 |
| 石積み | \`stone wall\` | タグ。自然な形の石を積んだ壁 |
| 漆喰・白い塗り壁 | \`stucco\` | タグ。投稿は少ない。white plaster wall は自然な英語 |
| 木の板壁 | \`wooden wall\` | タグ。板を並べた壁 |
| タイル | \`tile wall\` | タグ。tiled wall は別名としては見当たらない |
| ガラス壁 | \`glass wall\` | タグ。一面がガラスの壁 |
| 金属の波板 | \`corrugated galvanized iron sheet\` | タグ。屋根に使われることが多い素材 |
| 和室の土壁 | earthen wall | 自然な英語。障子は \`shouji\`、襖は \`fusuma\` |
| 岩壁 | \`cliff\` か \`stone wall\` | 岩の面は \`cliff\`。積んだ石は \`stone wall\`。rock wall は自然な英語 |

\`concrete wall\` はタグとしてあります。説明の wiki は、2026年12月時点で見当たりません。効きが弱いときは \`concrete\` を残し、exposed concrete wall を自然な英語で一つ足します。両方を 1.3 以上にはしません。

**赤レンガ。人なし**

\`\`\`
brick wall, red brick, no humans, scenery,
soft daylight, straight on view of the wall
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, people, person, text, logo
\`\`\`

**コンクリートブロック。人なし**

\`\`\`
cinder block, concrete, no humans, scenery,
gray blocks, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, people, person, text
\`\`\`

red brick と gray blocks と straight on view of the wall は自然な英語です。公式タグとしては断定しません。`,
      },
      {
        title: '色・汚れ・古さ',
        content: `色は一つです。パステルと白と灰色を同じ強さにすると、壁がまだらの平均になります。pastel wall、white wall、gray wall は自然な英語です。\`white wall\` は、2026年12月時点で投稿の無い語です。

ひびは \`cracked wall\` です。壁が割れているが、穴が開いて向こう側が見える、とまでは書きません。ツタは \`ivy\` です。ivy-covered は自然な英語です。\`ivy\` と \`cracked wall\` を同じ強さにすると、ひびと葉のどちらが主題か残りません。今日足す古さは一つです。

文字、落書き、店の印は入れません。壁に文字を書かせると、模様が服や看板に移ります。

**白い塗り壁**

\`\`\`
1 adult man, adult, standing in front of a wall, a step away,
stucco, white plaster wall, shirt, trousers,
upper body, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, text, logo
\`\`\`

**ツタが一つ。人なし**

\`\`\`
brick wall, ivy, no humans, scenery, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, people, person, text, logo
\`\`\`

white plaster wall は自然な英語です。\`stucco\` が効かない枚では、そのタグを外して自然な英語だけにします。`,
      },
      {
        title: '部屋の壁と外壁',
        content: `室内か、外か、を一つにします。部屋の種類と家具は [部屋のプロンプト](/guides/room-prompt-guide) です。このページでは、壁の面を一つ残すところまでです。

室内は、壁を一枚、家具は無し、から始めます。家具を足す日は、窓か椅子かを一つです。路地は、奥行きが一つある通りの壁です。店の外壁は、看板の文字を書かず、素材を一つにします。夜の壁は、光を一つだけ当てます。光の向きの全体は [光・照明のプロンプト一覧](/guides/lighting-prompt-guide) です。

| 場所 | 壁 | 同時にしないもの |
|---|---|---|
| 室内 | \`tile wall\` か \`wooden wall\` | 空と路地 |
| 路地 | \`brick wall\` | 室内の家具 |
| 店の外壁 | \`stucco\` か \`brick wall\` | 看板の文字 |
| 夜 | 素材を一つ、光を一つ | 昼の太陽 |

**室内。木の板。家具は無し**

\`\`\`
1 adult woman, adult, standing in front of a wall, a step away,
wooden wall, white blouse, long skirt,
indoors, upper body, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, text, outdoors
\`\`\`

**夜のレンガ。光は一つ**

\`\`\`
1 adult man, adult, standing in front of a wall, a step away,
brick wall, one light on the wall, jacket, trousers,
upper body, night, outdoors
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, text, logo, daylight
\`\`\`

one light on the wall は自然な英語です。光を二つにすると、影の方向が平均になります。`,
      },
      {
        title: '人物を壁の前に立たせる',
        content: `人を壁の前に置くときは、距離を一つ書きます。体が壁に付く \`against wall\` は、もたれるポーズです。背景の壁が欲しい日は使いません。自然な英語で、standing in front of a wall、a step away、と一歩分の空きを書きます。

壁が人物と同じく鋭いと、模様が服に移ります。背景をぼかす \`blurry background\` か、ピントの範囲の \`depth of field\` を一つ足します。両方を同じ強さにすると、顔までぼけます。先に \`blurry background\` だけを試します。

待ち受けにするときは、壁の模様をさらに減らします。比率と、時計にかからない余白は [AI壁紙のプロンプト](/guides/ai-wallpaper-prompt-guide) です。このページは壁の素材です。

**一歩離して、背景だけぼかす**

\`\`\`
1 adult woman, adult, standing in front of a wall, a step away,
brick wall, blurry background, white blouse, long skirt,
upper body, looking at viewer, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, text
\`\`\`

**石積み。ピントは人**

\`\`\`
1 adult man, adult, standing in front of a wall, a step away,
stone wall, depth of field, coat, trousers,
upper body, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, text
\`\`\`

顔までぼけた枚は、\`depth of field\` を外し、\`blurry background\` も一旦消します。壁が再び服と同じく鋭くなったら、ぼかしを一つだけ戻します。`,
      },
      {
        title: '壁だけの背景（人なし）',
        content: `人を置かない枚は、人数の行を書きません。\`no humans\` は、人や人に似た形を置かないタグです。\`scenery\` は、景色や場所の方に目が行く絵のタグです。壁の面を主題にするときは、両方を残して、素材を一つにします。

ガラスは \`glass wall\` です。一面がガラスの壁で、水槽のガラスに寄ることがあります。店の外壁にする日は、店の外、と自然な英語で場所を一つ足し、水の語は入れません。

和室の障子は \`shouji\`、不透明な襖は \`fusuma\` です。土壁は earthen wall と自然な英語です。障子と襖と土壁を同じ強さにすると、格子と無地が平均になります。今日の面は一つです。

**ガラス。人なし。店の外**

\`\`\`
glass wall, no humans, scenery,
outside a shop, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, people, person, text, logo
\`\`\`

**障子。人なし**

\`\`\`
shouji, no humans, scenery, indoors, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, people, person, text
\`\`\`

**岩の面。人なし**

\`\`\`
cliff, stone wall, no humans, scenery, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, people, person, text
\`\`\`

outside a shop は自然な英語です。\`cliff\` と \`stone wall\` が平均になるときは、岩の面なら \`cliff\` だけ、積んだ石なら \`stone wall\` だけに戻します。`,
      },
      {
        title: '壁が主役になる・模様が服に移るとき',
        content: `壁の模様が服に移るときは、壁が人物より前に来ています。直す順は一つずつです。

1. 素材を一つに減らす。レンガとタイルが両方残っていたら、片方を消す。
2. 服を無地に戻す。柄の語を消す。
3. \`blurry background\` を一つ足す。
4. \`against wall\` が残っていたら消す。一歩離す自然な英語を足す。
5. それでも壁が顔より大きいときは、\`upper body\` を残して、壁の形容を一つ消す。

波板は \`corrugated galvanized iron sheet\` です。屋根の素材として使われることが多いタグです。壁にする日は、それ一つと、場所を一つにします。木の板の線が腕に溶けるときも、同じ順です。板の形容を消し、\`wooden wall\` だけにします。

文字が出た枚は、正向の文字の語を消し、負向の text を残します。落書きを足して消そうとしないでください。

**模様が服に移ったあとの戻し**

\`\`\`
1 adult woman, adult, standing in front of a wall, a step away,
brick wall, blurry background, plain white blouse, long skirt,
upper body, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE}, text, logo, pattern on clothes
\`\`\`

pattern on clothes は自然な英語です。公式タグとしては断定しません。効かなければ外し、服の行を plain white blouse だけにします。plain white blouse も自然な英語です。`,
      },
    ],
    faq: [
      {
        q: '壁は英語のプロンプトで？',
        a: '素材を一つ書きます。`brick wall`、`stone wall`、`tile wall`、`wooden wall`、`glass wall` は 2026年12月時点のタグです。`wall` 単独は非推奨です。`concrete wall` はタグですが、wiki の説明は見当たりません。',
      },
      {
        q: '白い壁にするには？',
        a: 'white wall は自然な英語です。塗り壁なら `stucco` に white plaster wall を足します。`stucco` の投稿は少ないので、効かなければ自然な英語だけにしてください。白とパステルと灰色は、同じ強さにしないでください。',
      },
      {
        q: 'コンクリートとレンガで迷ったら？',
        a: '目地の並びが欲しい日は `brick wall` です。大きい灰色のブロックは `cinder block` です。打ちっぱなしの面は `concrete wall` か、自然な英語の exposed concrete wall です。二つを同時に強くしないでください。',
      },
      {
        q: '人物が壁に埋もれるときは？',
        a: '`against wall` を消し、standing in front of a wall と a step away を自然な英語で書きます。壁の模様が服に移るときは、素材を一つにし、`blurry background` を一つ足します。もたれるポーズは壁のポーズのガイドです。',
      },
    ],
  },
}
