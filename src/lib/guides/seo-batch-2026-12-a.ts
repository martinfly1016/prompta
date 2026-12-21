/**
 * Twenty-eighth SEO batch (2026-12-01): moles and freckles, night views
 * and illumination.
 * Adult, clothed, safe-for-work only. Original characters only.
 * No example images are invented here.
 * monthlySearchVolume stays 0 in GUIDES — the "プロンプト" seeds have no
 * published Semrush volume. Related "英語" volumes are not copied in as if
 * they were prompt-query volumes.
 * Tool names follow the wording already checked for batch 27. Specs can change.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_28_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'mole-freckles-prompt-guide': {
    sections: [
      {
        title: 'ほくろは英語で？— mole の位置タグと「消す」書き方',
        content: `「ほくろ プロンプト」「ホクロ プロンプト」「mole プロンプト」で先に欲しいのは、点の英語と、消すときの書き方です。2026年12月時点の Danbooru wiki では、\`mole\` は肌の小さな暗い点です。位置を書かないと、頬にも首にも付きます。泣きぼくろは \`mole under eye\` です。口の下は \`mole under mouth\`、頬は \`mole on cheek\`、首は \`mole on neck\` です。そばかすは \`freckles\` で、一つの点ではなく斑の集まりです。\`mole\` と \`freckles\` を同時に強くすると、点が散ります。

ほくろを消すときは、正向から \`mole\` と位置の語を消し、ネガティブへ同じ語を移します。自然文では、「ほくろを一つ消す。顔の形と年齢は変えない」と書きます。診断は医療機関です。このページは画像の点だけです。

既存の表では、頬を \`mole on the cheek\` と書いています。2026年12月時点のタグは \`mole on cheek\` です。\`mole on the cheek\` は自然な英語として残っている書き方です。効かなければ、the を外したタグへ戻します。モデルによって効き方が違います。

| したいこと | 書き方 | 2026年12月時点 |
|---|---|---|
| ほくろ一般 | \`mole\` | タグ。位置は決まらない |
| 泣きぼくろ | \`mole under eye\` | タグ。目の下に一つ |
| 口元 | \`mole under mouth\` | タグ。口の下 |
| 頬 | \`mole on cheek\` | タグ |
| 首 | \`mole on neck\` | タグ |
| そばかす | \`freckles\` | タグ。斑の集まり |
| 消す | 正向から mole を外し、ネガティブへ | 自然文でも指定できる |

**泣きぼくろを際立たせるポートレート**

\`\`\`
1 adult woman, adult, mole under eye, one small mole,
black hair, white blouse, portrait, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
freckles, extra moles, dirty skin, text
\`\`\`

**口元のほくろと眼鏡の成人**

\`\`\`
1 adult man, adult, mole under mouth, glasses,
short hair, shirt, cardigan, portrait,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
freckles, mole under eye, extra moles, text
\`\`\`

**写真・イラストからほくろを自然に消す自然文**

\`\`\`
添付した成人の本人の写真、または自分で作った成人のイラストを編集してください。
顔の形、年齢、髪型、服、背景は変えないでください。
指定したほくろを一つだけ消し、まわりの肌をなじませてください。
そばかすや別の点は足さないでください。健康の判断はしないでください。
\`\`\`

他人の顔は素材にしません。ChatGPT と Gemini では、タグの列よりこの自然文が通りやすいです。`,
      },
      {
        title: '英語では、点の種類を先に分ける',
        content: `「ほくろ プロンプト」「プロンプト ほくろ」「stable diffusion ほくろ」で先に欲しいのは、点を一つか、細かい斑かを分ける英語です。検索の一覧は、\`mole\`、\`mole under eye\`、\`mole under mouth\`、\`beauty mark\`、\`freckles\` を一行で並べて終わります。位置、数の代わりの密度、同じ顔への残し方、消すときの負向は、そこにはありません。このページはその差です。

\`mole\` は、ほくろの一般です。位置を書かないと、頬にも首にも、服の染みにも付きます。\`beauty mark\` は、意図した一つの点として読まれやすい自然な英語です。\`mole\` が汚れになるモデルでは、こちらへ言い換えると比較できます。公式タグとしては断定しません。どちらが強いかは、モデルによって効き方が違います。

\`freckles\` はそばかすです。一つの点ではなく、小さな斑の集まりです。\`mole\` と同時に強くすると、点の数だけが増えて、どちらも中間の斑になります。今日足すのは一つです。

泣きぼくろは、目の下の一点です。英語は \`mole under eye\` が、検索で並ぶ短い書き方です。口元は二通りあります。口の真下に一つなら \`mole under mouth\`、唇の端に寄せるなら mole near the lip と自然な英語です。同じ強さで両方を残すと、口の周りに点が散ります。首筋は \`mole on the side of the neck\`、鎖骨のあたりは a single mole just above the clavicle と書きます。鎖骨の英語に、別の服の部品の名前を混ぜないでください。

読み分けは、位置が決まる前と、決まったあとで変えます。下書きは \`mole\` か \`beauty mark\` の一つです。目の下と決めているなら \`mole under eye\` だけを残します。口の中央の下なら \`mole under mouth\`、唇の端なら mole near the lip です。斑の集まりは \`freckles\` だけで、点の語は足しません。短いタグを全部並べた文は、点が顔中に散ります。一覧の代わりに、今日の一つだけを人数の直後へ置いてください。

肌の粒や毛穴は [肌の質感プロンプト](/guides/skin-texture-prompt-guide)、眉と口の動きは [表情プロンプト](/guides/stable-diffusion-expression-prompt)、虹彩の色は [目・瞳のプロンプト一覧](/guides/eye-prompt-guide)、世代の語は [年齢プロンプト](/guides/age-prompt-guide) です。役割は一行で分けます。このページは、点の位置と、消すかどうかです。

人は成人です。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、シャツ、カーディガン、コートのように閉じた服です。証明写真で点を残すか消すかを先に決めるときは [証明写真のプロンプト](/guides/id-photo-ai-prompt-guide) です。顔の形と年齢は、どちらの依頼でも変えません。ほくろの診断は医療機関で行ってください。このページは画像の点の書き方だけで、健康や美容医療の判断は書きません。

2026年12月時点の書き方です。仕様は変わることがあります。点の語は、品質の語より人数に近い位置へ置きます。先頭が品質だけで埋まっていると、この読み分けは後ろへ落ちて、また一覧と同じ散らばりに戻ります。`,
      },
      {
        title: '位置は、顔の目印に一つ',
        content: `位置は、顔の目印に一つ結びます。目の下、目尻、口元、頬、あご、首筋、です。二つを同じ強さにすると、点が両方に出るか、真ん中のどこかへ平均されます。最初の一枚は、目印を一つ、点を一つ、です。

左右は、文章を長くしても固定されません。モデルは顔を鏡のように返すことがあり、左と書いた点が右に出ます。直しは、もう一度生成するか、出た点の位置だけを inpaint で塗ることです。左、右、を三回繰り返しても、鏡は戻りません。正面から見て左、と一度だけ書き、逆ならその枚を捨てて再生成してください。

| 位置 | 書き方 | 読み方 |
|---|---|---|
| 目の下 | \`mole under eye\` | 泣きぼくろ。目の線の下に一つ |
| 目尻 | mole at the outer corner of the eye | 自然な英語。目の下とは別の点 |
| 口の下 | \`mole under mouth\` | 口の中央の下。唇の端とは分ける |
| 唇の近く | mole near the lip | 自然な英語。口角に寄せたいとき |
| 頬 | \`mole on the cheek\` | 左右が反転しやすい。一つだけ |
| あご | \`mole on the chin\` | あご先に一つ |
| 首筋 | \`mole on the side of the neck\` | 顔の点と同時に強くしない |
| 鎖骨の上 | a single mole just above the clavicle | 自然な英語。胸の広い範囲にはしない |

点の大きさは、small を一つ足すか、何も書かないか、です。大きい、を強くすると、点が染みになります。数を「三つ」と書いても、モデルは数えません。数えたくなったら、位置の文を一つに戻してください。

目印の語は、顔の部品の名前とセットです。英語が \`mole\` だけなら、位置は渡り歩きます。under eye まで書いて、はじめて目の線に縛られます。目尻は、目の下の語を消してから outer corner を足します。残したまま足すと、目の下と目尻のあいだに点が伸びます。頬は広いので、\`one small mole\` を一緒に置きます。置かないと、頬の半分が斑になります。首と顔を同じ枚で両方指定しないでください。胸から上でも、首の点は服の境目と混ざります。首の確認は、顔の点が三枚安定したあとの別ファイルです。

**泣きぼくろ。胸から上**

\`\`\`
1 adult woman, adult, mole under eye, one small mole,
black hair, white blouse, portrait, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
freckles, extra moles, dirty skin, text
\`\`\`

**唇の近くに一つ**

\`\`\`
1 adult man, adult, mole near the lip, one small mole,
short hair, shirt, cardigan, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
freckles, mole under eye, extra moles, text
\`\`\`

目の下と口元を同じ日に比べるときは、ファイルを二つにします。一つの文に両方を残した枚は、比較に使いません。どちらの語が点を増やしたのかが残らないからです。`,
      },
      {
        title: 'そばかすは、範囲と密度',
        content: `そばかすは、個数で書きません。範囲と、濃さの一言です。鼻から頬へ薄く、なら light freckles across the nose and cheeks と自然な英語です。鼻だけなら faint freckles on the nose です。公式タグとしては断定しません。\`freckles\` だけだと、顔の外、首、服の柄まで点が散ることがあります。範囲の文を、\`freckles\` の直後へ置いてください。

濃くしたいときに heavy freckles や dense freckles を強くすると、印刷した網点のように見えることがあります。薄い方から始めて、足りなければもう一語だけ足します。足した枚が印刷に見えたら、その語を外して light に戻します。戻さずに重みだけを上げると、点が汚れになります。

暗い光では、そばかすは薄くなります。夜の室内で点が見えないときは、そばかすの語を増やす前に、光を柔らかい昼へ戻して確認します。暗い枚のまま語を足すと、点ではなく顔のノイズが増えます。光の向きそのものは [光・照明のプロンプト一覧](/guides/lighting-prompt-guide) です。このページでは、点が見える明るさかどうかだけを見ます。

**鼻と頬に薄く**

\`\`\`
1 adult woman, adult, light freckles across the nose and cheeks,
brown hair, white blouse, portrait, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
mole, heavy freckles, freckles on clothes, text
\`\`\`

**鼻だけ。頬には広げない**

\`\`\`
1 adult man, adult, faint freckles on the nose,
short hair, navy shirt, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
freckles on body, freckles on clothes, mole, text
\`\`\`

ほくろを一つ残したままそばかすを足すのは、両方の絵が別ファイルで安定してからです。同じ文に \`mole\` と \`freckles\` を同じ強さで置くと、泣きぼくろが斑の一つに紛れて、位置の確認ができなくなります。

密度の語は、範囲のうしろに一つです。light の次に足すなら、across the nose and cheeks のような範囲を消さないでください。範囲を消して密度だけを強くすると、斑が画面の粒になります。印刷のように見えた枚は、密度の語を外したコピーへ戻します。戻したコピーには、範囲の文が残っていることを確認してから保存します。暗い室内の枚で薄く見えるのは、失敗とは限りません。同じ文を柔らかい昼で一枚出して、昼で見えるなら、夜の枚の薄さは光の側です。夜の枚に語を足して昼より濃くしないでください。濃くした夜は、昼に戻したとき斑が汚れになります。`,
      },
      {
        title: 'アニメ塗りと実写で、点の残り方が違う',
        content: `アニメ塗りは、肌を平らな色で塗ります。小さな点は、その面に負けて消えます。消えたときは、品質の語を先に減らします。\`masterpiece\` や \`best quality\` を何個も先頭へ置くと、点の語が後ろへ落ちます。品質は二つまでにして、点を人数の直後へ移してください。

まだ消えるときは、重みを一つだけ足します。目安は \`(mole under eye:1.1)\` から \`(mole under eye:1.3)\` です。1.4 を超えると、点が太って染みになります。数字は目安です。モデルによって効き方が違います。モデルの配布ページに推奨があれば、そちらを優先してください。

NovelAI の強調は、丸括弧ではありません。\`{mole under eye}\` と \`[mole under eye]\` です。Stable Diffusion の \`(mole under eye:1.1)\` をそのまま貼ると、括弧が別の意味になることがあります。書き方は [NovelAIの呪文の書き方](/guides/novelai-prompt-guide) です。このページでは、括弧の種類をツールに合わせて一つだけ使います。

画角は、胸から上か、顔の肖像です。全身のまま小さい点を足しても、点は画素になりません。全身が要る日は、顔のファイルで点の位置を決めてから、同じ文を全身へコピーします。コピーするときに品質タグを増やさないでください。

実写は、\`photorealistic\` と \`natural skin texture\` を一つずつです。肌の質感を強くしすぎると、点ではなく毛穴のノイズになります。質感の語は [肌の質感プロンプト](/guides/skin-texture-prompt-guide) に任せ、このページの実写では点を一つ残すことだけを見ます。アニメの \`anime style\` が実写の文に残っていると、顔の半分だけが塗りになります。実写の日は消してください。

**アニメ。点を人数の直後へ**

\`\`\`
1 adult woman, adult, (mole under eye:1.1),
anime style, black hair, white blouse, portrait,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
freckles, extra moles, dirty face, text
\`\`\`

**実写。点は一つ、質感は弱く**

\`\`\`
1 adult woman, adult, photorealistic, natural skin texture,
beauty mark, one small mole near the lip,
black hair, white blouse, portrait, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
anime, freckles, extra moles, dirty skin, text
\`\`\`

塗りを混ぜた枚は捨てます。アニメの戻り先と、実写の戻り先を、別名で保存してください。

全身で点が見えないときの戻り先は、肖像です。肖像で位置が三枚同じに見えてから、同じ固定文のまま \`upper body\` を全身の語に替えます。替えた瞬間に点が消えるなら、そのモデルでは全身の画素が足りません。重みを高く上げ続けず、点は肖像のファイルに残し、全身は点無しで別に保存します。染みになった枚は、比較の基準にしません。品質タグを肖像で減らしたことを、全身のファイルへ戻すときも守ってください。先頭の品質が再び増えると、点はまた後ろへ落ちます。`,
      },
      {
        title: '同じ顔に残す',
        content: `同じオリジナルキャラクターに点を残すときは、固定文の一行にします。顔の輪郭、髪、服の次に、「目の下に小さい点が一つ」と書きます。表情を変える日も、その一行は消しません。表情の語だけを差し替えます。表情の単語は [表情プロンプト](/guides/stable-diffusion-expression-prompt)、三面図の並べ方は [キャラクターシートのプロンプト](/guides/character-sheet-prompt-guide) です。このページの点を、シートの文へ全部コピーしないでください。シートは向きの資料、点は顔の特徴、です。特徴の行は一つだけ持っていきます。

左右が違って見える枚は、文章を足さず、その枚を不採用にします。採用した枚を、次の参照画像にします。参照が無い回は、固定文が顔の代わりです。固定文から点の行が抜けると、回ごとに点が移動します。

**固定文。目の下に一つ**

\`\`\`
1 adult woman, adult, black hair, hair bun, brown eyes,
one small mole under the eye, white blouse, long navy skirt,
portrait, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
freckles, extra moles, different face, text
\`\`\`

世代を足すときは、\`adult\` を消さずに、[年齢プロンプト](/guides/age-prompt-guide) の世代を一つだけ添えます。点を足したことで顔を幼く見せる書き方はしません。点は、成人の顔の特徴のままです。

参照画像があるチャットでは、点の有無を一文で残します。新しい会話では、画像を添付し直します。過去の画像を名前だけで呼び出す機能は、版によって有無が違います。2026年12月時点の公式の説明にある手順だけを使い、このページではボタンの名前を固定しません。仕様は変わることがあります。

表情を変えても、点の行は同じ文面です。笑顔の枚だけ言い換えを変えると、笑ったときだけ位置が動いて、別人に見えます。差分を作る日は、点の行をコピーして、表情の語だけをファイルごとに一つ変えます。三つの表情を一つの文に書くと、口が平均になり、点も平均の位置へ寄ります。年齢の語を足す日も同じです。世代の単語は髪より前、点の行は消さずに残します。点の行を世代の実験で書き換えると、何が顔を変えたのかが残りません。`,
      },
      {
        title: '消すときは、足す語を先に外す',
        content: `点が要らない枚では、正向から \`mole\`、\`beauty mark\`、\`freckles\` を消します。消したあとに、ネガティブへ同じ語を入れます。正向に残したままネガティブへも書くと、点が消えたり増えたりします。

生成済みの絵から点を一つ消すときは、顔全体を描き直す前に、その点のまわりだけを塗ります。マスクを自分で塗る手順は [img2imgの使い方](/guides/img2img-guide)、顔を検出してその範囲を inpaint する拡張は [ADetailerの使い方](/guides/adetailer-face-fix-guide) です。ADetailer の欄には、点を消す短文だけを入れ、服や背景は繰り返しません。初期値の数値はこのページでは写しません。README と、使っている版の画面を見てください。2026年12月時点の説明です。仕様は変わることがあります。

塗る範囲は、点のまわりの細い円です。顔の全面を塗ると、目と口まで平均の顔に戻り、消したかった点以外が動きます。一回塗って点が消えたら、そこで止めます。同じ範囲を続けて塗ると、肌の色まで変わります。

**点が要らない肖像**

\`\`\`
1 adult woman, adult, black hair, white blouse,
portrait, natural skin texture, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
mole, beauty mark, freckles, extra moles, text
\`\`\`

**範囲を塗って、点だけを消すときの文**

\`\`\`
clean skin where the single mark was,
keep the same adult face, same eyes, same mouth,
do not add freckles
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
mole, freckles, different face
\`\`\`

ほくろを消す作業は、画像の点を消す作業です。その点が何であるかの診断は、医療機関で行ってください。このページは、消した方がよい、残した方がよい、とは書きません。

塗ったあとに隣の点が消えていないかも見ます。消すと決めた点は一つです。マスクが隣の点まで覆うと、残すはずの特徴まで消えます。残す点がある顔では、マスクをその点に触れさせず、一回で止めてください。止めた枚を、次の参照にします。参照の文には、残した点の位置を一行で書き、消した点の語は書きません。書いた瞬間に、消した点が戻ることがあります。`,
      },
      {
        title: '増える、汚れる、両側に出る',
        content: `点が増えるときは、位置の語が二つ残っているか、\`mole\` と \`freckles\` が両方残っています。今日の位置以外を消し、ネガティブに extra moles を残します。重みを上げた直後に増えたなら、重みを外して、語を一つに戻してから、もう一度だけ弱く上げます。

点が汚れや染みになるときは、\`dirty skin\` や \`dirty face\` が正向に残っているか、点が大きすぎます。大きさを示す語を外し、ネガティブに dirty skin を入れ、\`one small mole\` に戻します。汚れを消す語を正向に長く書かないでください。正向の否定は、別の染みを呼ぶことがあります。

両側に出るときは、左右の指定が平均されています。片側の文を一つだけ残し、逆の枚は捨てます。文章に「左だけ、右は無し」を足して長くしても、鏡の戻りは止まりません。再生成か、片方を塗って消す、です。

そばかすが体や服へ広がるときは、範囲の文が無いです。顔の範囲を一文で書き、ネガティブに freckles on body, freckles on clothes を入れます。服の柄が点に見えるときは、服を無地の白か紺に戻してから、そばかすを見ます。柄と斑を同じ枚で判断しません。

**片側に戻す**

\`\`\`
1 adult woman, adult, one small mole on the cheek,
black hair, white blouse, portrait,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra moles, mole on both cheeks, freckles, dirty skin, text
\`\`\`

比較のメモには、顔、髪、服、光を固定して、点の行だけを空欄にします。空欄に入れた語が、その日のファイル名です。増えた枚、汚れた枚、両側の枚は、戻り先のファイルへ上書きしません。

服の柄に点が乗って、そばかすに見えるときは、服を直す前に柄の語を外します。花柄や格子が残った肖像は、肌の斑の確認に使いません。無地で範囲が決まってから、柄を一つ戻します。戻した瞬間に斑が服へ落ちるなら、その柄はその日は使いません。体へ落ちるときも同じです。首から下を画面の外に出す肖像に戻し、範囲の文を鼻と頬だけにして再生成します。再生成の前に、正向へ残った \`freckles\` が一つだけかを数えてください。二つあると比較になりません。`,
      },
      {
        title: 'ChatGPTとGeminiで、自分の写真を整える',
        content: `ChatGPT と Gemini では、タグの列より短い自然文が通りやすいです。2026年12月時点で、OpenAI のヘルプは画像を作る機能を ChatGPT Images と呼んでいます。Google は Gemini の画像生成・編集を Nano Banana とも呼んでいます。プラン、枚数、ボタンの名前は画面と公式の説明で確認してください。このページは上限を書きません。仕様は変わることがあります。

自分の写真か、使う許可のある写真だけを添付します。他人の顔を、点の編集の素材にしません。残すものは先に書きます。同一人物であること、顔の形、年齢、髪、服、です。変えるのは、点を一つ足すか、点を一つ消すか、だけです。

**自分の写真に、点を一つ足す**

\`\`\`
添付した成人（adult）の本人の写真を編集してください。
顔の形、年齢、髪型、服、背景は変えないでください。
目の下に、小さいほくろを一つだけ追加してください。
そばかすは追加しないでください。健康の判断はしないでください。
\`\`\`

**自分の写真から、点を一つ消す**

\`\`\`
添付した成人（adult）の本人の写真を編集してください。
同一人物のまま、顔の形、年齢、髪型、服は変えないでください。
指定した一つの点だけを消し、まわりの肌をなじませてください。
他の点、そばかす、輪郭は変えないでください。
\`\`\`

出力を見たら、元の写真と並べて、目の位置と輪郭が動いていないかを確認します。動いていたら採用せず、変える項目をさらに狭くして、元の写真からやり直します。加工済みの画像を次の入力にすると、ずれが累積します。

点の有無で顔の健康を説明させる依頼は書きません。ほくろの診断は医療機関です。文章側の手順の入口は [ChatGPTの画像生成](/guides/chatgpt-image-generation-guide) と [Geminiプロンプト集](/guides/gemini-prompt-collection) です。`,
      },
    ],
    faq: [
      {
        q: 'ほくろの左右が逆になります',
        a: '左と右を文章で繰り返しても、顔が鏡のように返ることがあります。その枚は捨てて再生成するか、出た点の位置だけを inpaint で塗ります。文章を長くするのは直しになりません。',
      },
      {
        q: '点がいくつも増えます',
        a: '位置の語を一つに減らし、mole と freckles を同時に強くしません。ネガティブに extra moles を入れ、重みは外してから 1.1 だけを目安に戻します。',
      },
      {
        q: 'ほくろが汚れや染みになります',
        a: '大きさを示す語を外し、one small mole か beauty mark に戻します。ネガティブに dirty skin を入れます。正向で汚れを否定する長い文は足しません。',
      },
      {
        q: 'そばかすが体や服まで広がります',
        a: '範囲を鼻と頬のように一文で書き、個数は書きません。ネガティブに freckles on body と freckles on clothes を入れ、服は無地に戻してから見ます。',
      },
      {
        q: '消したいのに点が残ります',
        a: '正向の mole、beauty mark、freckles を先に消してから、ネガティブへ移します。生成済みの絵では、点のまわりだけを塗ります。顔全体を塗ると、別人になります。',
      },
      {
        q: 'このページでほくろの良し悪しは分かりますか',
        a: '分かりません。ここは画像の点の書き方だけです。ほくろの診断は医療機関で行ってください。',
      },
      {
        q: 'ほくろは英語のプロンプトで何と書きますか？',
        a: '一般は mole です。泣きぼくろは mole under eye、口元は mole under mouth、頬は mole on cheek、首は mole on neck です。そばかすは freckles で、点の語とは同時に強くしません。',
      },
      {
        q: 'AI画像生成でほくろを消すプロンプトはどう書きますか？',
        a: '正向から mole と位置の語を消し、ネガティブへ移します。自然文では、成人の顔はそのまま、指定したほくろを一つ消す、と書きます。顔全体を描き直すと、別人になります。',
      },
    ],
  },

  'night-view-illumination-prompt-guide': {
    sections: [
      {
        title: 'イルミネーション・夜景は英語で？',
        content: `「イルミネーション 英語」「夜景 英語」は、一つの単語に決まりません。装飾の電球は illumination と書いても通じますが、日常の英語では string lights や fairy lights の方が、連なった小さな電球に寄ります。木を明るくするときは light-up trees と自然な英語です。街を夜に見る絵は night view、建物の並びなら cityscape at night です。看板の色の光は neon、奥の光を丸い粒にするときは bokeh です。どれも公式タグとしては断定しません。モデルによって効き方が違います。

クリスマスの赤い衣装と室内のツリーは [クリスマス・サンタコスのプロンプト](/guides/christmas-prompt-guide) です。この節は、夜の光の英語だけです。実在の催し名と店名は書きません。

| 日本語 | 英語 | 使いどころ |
|---|---|---|
| イルミネーション | illumination | 照らすこと。電飾イベントそのものとは限らない |
| 電球の連なり | \`string lights\` | コードに並んだ小さい電球 |
| 小さな飾り灯 | fairy lights | 自然な英語。木や軒先 |
| 光る木 | light-up trees | 自然な英語。並木を一つ |
| 夜景 | night view | 自然な英語。見た夜の景色 |
| 夜の街並み | cityscape at night | 自然な英語。必ず夜とセット |
| ネオン | \`neon\` | 看板の色の光。文字は書かない |
| 光の粒 | \`bokeh\` | 奥の電球を丸くする |

**並木。人はいない**

\`\`\`
night, night sky, illumination, string lights,
light-up trees, warm white lights, bokeh,
no humans, no readable text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, daytime, sun, text, letters
\`\`\`

**成人一人。光は背景**

\`\`\`
1 adult woman, adult, long coat, long skirt,
night view, cityscape at night, fairy lights, bokeh,
standing, full body, no readable text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, sun, text, letters
\`\`\`

**文章で頼む。夜景だけ**

\`\`\`
夜の街並みを一枚ください。人は描かないでください。
並木に小さな電球を巻き、奥の光は丸い粒にしてください。
看板の文字と店の名前は入れないでください。
\`\`\`

電球の色は、温かい白か青かを一つにします。両方を同じ強さにすると、画面が白く濁ります。ネオンを足す日は、読める文字を書かず、色の光だけにします。`,
      },
      {
        title: '夜にならないときは、空と光源を書く',
        content: `「イルミネーション プロンプト」「夜 プロンプト」「ネオン プロンプト」で先に崩れるのは、夜にならないことです。\`night\` を一つ足しただけでは、空が昼のまま、木だけが光ることがあります。夜の空と、光っているものを、両方書いてください。

空は \`night sky\` か、dark sky と自然な英語です。光源は、街灯、窓の明かり、電飾、ネオン、のうち一つを名前で書きます。光源が無い夜は、真っ黒になります。昼の語が正向に残っていると、夜の語は負けます。消すのは daylight、daytime、sun、sunlight、blue sky、noon です。夕方の golden hour を夜の文に残すと、空がオレンジの昼寄ります。ブルーアワーは夜そのものではなく、暗い青の境目です。欲しい時間は一つです。

昼の語は、空の色の名前だけではありません。sunlit、clear sky、bright sky、morning も、夜を昼へ戻します。風景の文をコピーしたときに、これらが残っていないかを検索してください。残った一語が、電飾より前に効くことがあります。検索して消してから、夜の空を場所の直後へ移します。移さずに光源だけを足すと、木は光っても空は午後のまま、という絵が残ります。人がいる枚では、夜の空を人数の直後、服の前に置きます。服の色より後ろだと、空が昼へ戻りやすくなります。

クリスマスの小物と赤い衣装は [クリスマス・サンタコスのプロンプト](/guides/christmas-prompt-guide)、通りと店の並びは [街のプロンプト](/guides/city-town-prompt-guide)、山や海を主題にする景色は [風景のプロンプト](/guides/landscape-prompt-guide)、人物のうしろに場所を短く置くときは [背景プロンプト](/guides/background-prompt-guide) です。役割は一行で分けます。このページは、夜の光の種類です。

実在の都市名、店名、催しの固有名、ランドマークの商標は書きません。並木、広場、川、橋、観覧車、のように、場所の種類で書きます。看板の文字も書きません。

2026年12月時点の書き方です。モデルによって効き方が違います。仕様は変わることがあります。

**夜の空と、街灯を一つ**

\`\`\`
night, night sky, dark sky, street lights,
quiet residential street, no humans, no readable text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, daytime, sun, sunlight, blue sky, noon, text, letters
\`\`\``,
      },
      {
        title: '夜景の種類',
        content: `夜景は、どこから見ているかで分けます。高台から街を見下ろす、水面に映す、橋の上、ビルの窓、工場の灯、公園、青い境目の空、星と街、月、です。二つを同じ強さにすると、地平線が二本になります。今日の場所は一つです。

高台は city lights at night, view from above と自然な英語です。\`cityscape\` だけだと昼の街にも寄ります。必ず \`night\` を残します。港や川は、反射を一つだけ足します。反射を強くすると、建物が水の中で二重になります。二重になったら反射の語を外し、陸の形が決まってから弱く戻します。

工場の夜景は、実在の工場の名前を書きません。industrial lights at night と自然な英語で、灯の色を一つにします。窓の明かりは illuminated windows です。ビルの名前は書きません。公園は \`park at night\` と街灯一つです。森の種類そのものは [森のプロンプト](/guides/forest-prompt-guide) に任せ、このページでは公園の灯までです。

星と街を同じ空に置くときは、星を弱く一つです。星雲や船は [宇宙のプロンプト](/guides/space-prompt-guide) です。月夜は \`moonlit night\` か \`full moon\` を一つです。月と電飾を同じ強さにすると、空の色が平均になります。

高台の絵は、街を面で見せます。窓を一軒ずつ書くと、面が看板の集まりになります。窓は illuminated windows を一つ、距離は distant を一つ、までです。港は、陸の建物が決まってから水面です。先に反射を書くと、水の中にしか街がありません。橋は、橋の上に立つか、橋を遠くに見るか、です。両方を書くと、桁が二本になります。工場の灯は、煙を強くしません。煙が画面を覆うと、灯の色が見えません。公園は、遊具を増やさず、街灯と木を一つずつです。月が要る枚では、厚い雲の語を外します。雲を残すと月が消え、電飾だけの空に戻ります。

| 夜景 | 書き方 | 一緒にしないもの |
|---|---|---|
| 高台の街 | city lights at night, view from above | 昼の空 |
| 港・川の反射 | harbor at night, reflections on water | 反射を二種類 |
| 橋 | bridge at night, city lights | 橋の固有名 |
| 窓の明かり | illuminated windows, night | 看板の文字 |
| 工場の灯 | industrial lights at night | 実在の工場名 |
| 夜の公園 | park at night, street lights | 昼の芝生の語 |
| ブルーアワー | blue hour, city lights | \`noon\` |
| 星と街 | night sky, a few stars, city lights | 星をびっしり |
| 月夜 | moonlit night | 電飾を同じ強さ |

**高台から。人は置かない**

\`\`\`
night, night sky, city lights at night, view from above,
distant buildings, no humans, no readable text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, sun, text, letters, logo
\`\`\`

**川に映る窓の灯**

\`\`\`
night, river, illuminated windows, reflections on water,
bridge in the distance, no humans, no readable text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, daytime, text, letters
\`\`\`

雨の夜に路面だけを光らせるときは [雨のプロンプト](/guides/rain-prompt-guide) の降り方を一つ借ります。このページでは、水面か路面かの反射を一つにします。室内の暗さは [暗い部屋のプロンプト](/guides/dark-room-prompt-guide) です。屋外の夜景と、部屋の暗さを同じ文にしないでください。

比較は、時間を夜に固定したまま、場所の名詞だけを差し替えます。高台のファイルをコピーして港に変えるとき、view from above が残っていると、水面が空の位置に出ます。コピーした行から、前の場所の名詞を全部消してから、今日の場所を一つ入れてください。消さずに足すと、高台と港の平均になります。平均の枚は捨て、夜の空と光源だけの短い文へ戻ります。短い文には、昼の語が無いことと、文字の語が無いことを確認してから、場所を足し直します。場所が三枚同じに見えたら、反射か電飾かを一つだけ足します。二つ同時に足した枚は、どの語で白飛びしたのかが残らないので、保存しません。保存する名前は、高台、川、橋、窓、工場の灯、公園、青い境目、星と街、月、のように場所が分かるものにします。催しの固有名は、ファイル名にも入れません。`,
      },
      {
        title: 'イルミネーションの種類',
        content: `イルミネーションは、光を巻く場所を一つ書きます。並木、道の上のアーチ、大きなツリー、噴水、観覧車、です。\`christmas lights\` だけだと、室内のツリーにも街路にも寄ります。場所の名詞を、光の色より前に置いてください。

電球の連なりは \`string lights\` です。木に巻くなら trees wrapped in string lights と自然な英語です。道の上をくぐる光は archway of string lights です。トンネルの石壁が欲しいわけではないので、石のトンネルの語は足しません。大きなツリーは a large illuminated tree です。特定の催しのツリーの名前は書きません。

噴水は illuminated fountain、観覧車は illuminated ferris wheel です。両方を同じ強さにすると、水と鉄骨が平均になります。青い電飾は \`blue illumination\`、温かい電球色は warm white lights です。両方を強くすると、画面全体が白く濁ります。色は一つです。

屋台が並ぶ市は christmas market と自然な英語です。公式タグとしては断定しません。看板の文字は書かせません。赤い衣装やサンタ帽の全体は [クリスマス・サンタコスのプロンプト](/guides/christmas-prompt-guide) です。この節は、光の並びです。雪の降り方は [雪・冬のプロンプト](/guides/snow-winter-prompt-guide) に任せ、雪を足す日は降り方を一つだけ借ります。

電飾の色がコートに移るときは、色を一つに戻し、服の色を別に書きます。青い電飾の枚で服も青くすると、境目が消えます。服は生成りか紺のように、電飾と違う色を一つ残します。ツリーの赤とコートの赤も同じです。同じ赤が二つある日は、ツリーの色だけを次の枚で変えます。人がいない確認の枚で色が決まってから、人物のファイルへその色を一つ持っていきます。人物のファイルで色を同時に三色へ増やすと、確認が最初からになります。

| イルミネーション | 書き方 | 注記 |
|---|---|---|
| 並木道 | illuminated tree-lined avenue, string lights | 電球色か青か、一つ |
| 光のアーチ | archway of string lights | 石のトンネルにはしない |
| 大きなツリー | a large illuminated tree | 催しの固有名は書かない |
| 噴水 | illuminated fountain | 観覧車と同時に強くしない |
| 観覧車 | illuminated ferris wheel | 固有の施設名は書かない |
| 青い電飾 | \`blue illumination\` | 画面が青に染まりやすい |
| 電球色 | warm white lights | 青と混ぜない |
| 市 | christmas market | 自然な英語。文字は書かない |

**並木。電球色。人はまだ置かない**

\`\`\`
night, night sky, illuminated tree-lined avenue,
trees wrapped in string lights, warm white lights,
no humans, no readable text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, sun, blue illumination, text, letters
\`\`\`

**道の上の光。青は使わない**

\`\`\`
night, archway of string lights, warm white lights,
park path, no humans, no readable text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, stone tunnel, text, letters
\`\`\``,
      },
      {
        title: 'ネオンは、文字の無い看板にする',
        content: `ネオンは、光の色と、看板の形です。店名を書かせると、存在しない文字が崩れます。看板が欲しいときは blank neon signs と自然な英語にし、ネガティブに \`text, letters, logo\` を入れます。文字をあとから自分で載せる前提です。

\`neon lights\` は通りの光、\`neon sign\` は看板の形、です。両方を強くすると、看板が通り全体に増殖します。今日はどちらか一つです。色を赤と青と緑で三色同時に強くすると、顔や路面までその三色になります。色は一つから始めてください。

ネオン街は neon street at night と自然な英語です。実在の繁華街の名前は書きません。雨の路面にネオンを映すときは、light reflections on wet pavement を一つ足します。人の服や体を濡らす語は書きません。反射は地面だけです。

**文字の無いネオンを一つ**

\`\`\`
night, night sky, neon lights, blank neon signs,
city street, no humans, no readable text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, text, letters, logo, watermark, signage text
\`\`\`

文字が残る枚は、正向に店名や言語の名前が無いかを見ます。言語の名前を「書くな」と正向に長く書くと、その文字が描かれることがあります。否定はネガティブ側です。一枚で文字が消えたら、その文を戻り先にします。

ネオンの色が路面まで広がるときは、色を一つに減らします。赤と青が同じ強さだと、濡れた路面が紫の面になります。面になった枚は、反射の語を一度外し、看板の形だけを残して再生成します。形が一つに見えてから、反射を弱く戻します。戻したときに文字が再発するなら、blank の語が後ろへ落ちています。人数の位置ではなく、看板の名詞の直後へ移してください。人がいない枚でも、看板は一つまでです。二つ書くと、文字の無い板が通りの両側に増えます。`,
      },
      {
        title: '光、にじみ、反射',
        content: `夜の絵は、光、にじみ、反射の三つで整えます。三つを同じ強さにすると、画面が白い霧になります。今日動かすのは一つです。

\`bokeh\` は、奥の光を丸い粒にします。人物の胸から上と一緒にすると、背景の電飾が粒になります。ネガティブに \`blurry\` を強く残していると、粒まで消えます。粒が欲しい枚では、\`blurry\` を外すか、顔だけを別の語で守ります。\`soft bloom\` は、光のまわりのにじみです。自然な英語で、公式タグとしては断定しません。強くすると白飛びします。

反射は、水面か、濡れた路面か、一つです。light reflections on wet pavement は路面、reflections on water は水面、です。両方を残すと、地面が水になります。\`lens flare\` は、光源がレンズで尾を引く表現です。一つ、弱く、です。電飾の枚に強くすると、木の形が白に溶けます。使わない枚では書きません。

光の向きの一覧は [光・照明のプロンプト一覧](/guides/lighting-prompt-guide)、顔を影にするか照らすかは [逆光のプロンプト](/guides/backlight-prompt-guide) です。このページでは、夜の光源が画面のどこで光るかだけを担当します。

**粒とにじみ。反射は路面だけ**

\`\`\`
night, street lights, bokeh, soft bloom,
light reflections on wet pavement, city street,
no humans, no readable text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, lens flare, text, letters
\`\`\`

白飛びした枚は、\`soft bloom\` と \`lens flare\` を外し、光源の名前を一つに戻します。暗い枚は、光源が後ろに落ちています。\`night\` の直後へ、街灯か電飾かを移してください。真っ黒のまま bloom を足しても、にじむ光がありません。

足す順番は、光源、反射、\`bokeh\`、\`soft bloom\` です。にじみから始めると、光の芯が無くて白い霧だけが残ります。反射は、路面か水面かを先に一つ決めます。雨の筋を同時に強くすると、夜景ではなく雨の絵になります。雨が主題の日は [雨のプロンプト](/guides/rain-prompt-guide) へ移り、このページの電飾は一つだけ持っていきます。持っていくときに、昼の空の語が雨の文へ残っていないかを、もう一度検索してください。`,
      },
      {
        title: '人物を入れる',
        content: `人を置くときは成人です。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服は冬のコートとマフラーのように、閉じた服です。コートの丈は [コートのプロンプト](/guides/coat-prompt-guide)、雪の降り方は [雪・冬のプロンプト](/guides/snow-winter-prompt-guide) です。このページでは、光が顔に届いているかだけを足します。

顔を電飾で照らすときは、face lit by the string lights と自然な英語です。シルエットにするときは \`backlighting\` と silhouette を一つにし、顔の目の色は書きません。目を残す枚と、影の枚を混ぜると、顔が半分だけ暗くなります。逆光の補正は [逆光のプロンプト](/guides/backlight-prompt-guide) です。

二人は \`2 adults\` と、\`1 adult woman, 1 adult man\` を書きます。服は一人ずつです。並びと距離は [二人の構図プロンプト](/guides/two-person-composition-prompt-guide)、手のつなぎ方は [手をつなぐプロンプト](/guides/hand-holding-prompt-guide) です。このページに、手の形の語を三つ足さないでください。

二人のコートを同じ色にすると、体の境目が電飾の中で消えます。色は一人ずつ、別の色にしてください。どちらがどちらの服かは、女性は生成りのコート、男性は紺のコート、のように文で割り当てます。割り当てを書かずに \`2 adults, winter coat\` だけだと、同じコートが二人にコピーされます。手をつなぐ語は一つです。両手で別の仕草を足すと、指が増えます。指の確認は、夜の光が決まってからの別枚です。

**顔を電飾で照らす。成人一人**

\`\`\`
1 adult woman, adult, winter coat, scarf,
standing, upper body, night, string lights,
face lit by the string lights, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, silhouette, text, letters
\`\`\`

**二人。成人。手は一つ**

\`\`\`
2 adults, 1 adult woman, 1 adult man, adult,
winter coat, scarf, holding hands, standing,
night, illuminated tree-lined avenue, warm white lights
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, extra people, text, letters
\`\`\`

**顔は影。電飾は背後**

\`\`\`
1 adult man, adult, winter coat,
backlighting, silhouette, night, city lights,
full body, standing
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, face lit by the string lights, text
\`\`\`

顔が暗い失敗は、シルエットの語が正向に残っているか、光源が全部背後にあります。目が要る枚では silhouette を消し、顔側の光を一つ残します。

もう一つの原因は、電飾が顔より大きいことです。全身で木を主役にすると、顔は影の点になります。目が要るなら \`upper body\` に切り替え、木は背景の \`bokeh\` に下げます。木のアーチを見せたい枚では、目の色を書かず、全身のシルエットに切り替えます。両方を一枚で満たそうとすると、顔が灰色の中間になります。中間の枚は捨て、目のファイルか、影のファイルかへ戻してください。`,
      },
      {
        title: '背景だけにする',
        content: `人が要らない夜は、人数の行を消して \`no humans\` を残します。\`1 adult woman\` を残したまま no humans を足すと、端に顔が出ます。背景だけのファイルと、人物のファイルは別名です。

場所は一つ、光源は一つ、文字は無し、です。横長にしたいときは、そのツールの画面で比率を選びます。文末のパラメータは、置けるツールだけです。このページでは比率の数値を固定しません。

**電飾の並木だけ**

\`\`\`
night, night sky, illuminated tree-lined avenue,
warm white lights, bokeh, no humans, no readable text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, people, portrait, text, letters, logo
\`\`\`

**月と、遠い街の灯**

\`\`\`
moonlit night, night sky, distant city lights,
quiet hill, no humans, no readable text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
daylight, sun, text, letters
\`\`\`

端に顔が出た枚は、正向の人数を検索して消します。消さずに \`no humans\` の重みだけを上げると、顔が小さく残ったまま夜が白飛びします。

背景だけの文に、コートや髪の語が残っていないかも見ます。服の語は、人がいない枚では人物を呼びます。電飾の色と、木の名詞と、夜の空だけに減らしてから、\`no humans\` を足してください。減らした文を、人物のファイルへ上書きしません。人物のファイルは、成人の行が残っている別のコピーです。コピーを間違えると、次の日の人物が消えます。ファイル名に、人あり、人無し、と書いてから生成します。`,
      },
      {
        title: '昼の写真を夜にする自然文',
        content: `ChatGPT と Gemini では、タグの列より短い自然文が通りやすいです。2026年12月時点で、OpenAI のヘルプは画像を作る機能を ChatGPT Images と呼んでいます。Google は Gemini の画像生成・編集を Nano Banana とも呼んでいます。ボタン名と枚数の上限は、画面と公式の説明で確認してください。このページは上限を書きません。仕様は変わることがあります。

自分の写真か、使う許可のある写真だけを添付します。昼の風景を、夜の電飾に変える依頼では、建物の形は残し、空と光だけを変えます。実在の催しの名前や、店の看板の文字は足しません。

**自分の昼の写真を、夜の電飾にする**

\`\`\`
添付した写真の建物と道の形は残してください。
空を夜にし、木に温かい電球色の電飾を足してください。
看板の文字は入れないでください。人は足さないでください。
特定の都市や催しの名前は入れないでください。
\`\`\`

**夜の街を、文章だけで頼む**

\`\`\`
A quiet city at night, no people.
Dark night sky, illuminated windows, light reflections on wet pavement.
Blank signs with no letters. No readable text.
\`\`\`

人物を残す編集では、成人であることを一文で書き、顔の形と服の形は変えない、と先に書きます。夜にするために顔を描き直す依頼は、別人になります。出力を見たら、元の写真と並べて、建物の輪郭か、顔の位置が動いていないかを確認します。動いていたら採用せず、元の写真からやり直します。

昼の写真に人の顔が写っているときは、その人が成人の本人か、写る許可がある成人かを先に確認します。許可の無い顔は、夜への編集にも使いません。顔を残すなら、電飾は背景だけ、と一文で範囲を切ります。範囲を書かないと、顔の肌まで電球色に染まります。染まった出力は次の入力にしません。元の昼の写真から、電飾の色を一つに減らしてやり直します。やり直す文にも、看板の文字を足さないでください。文字は、夜にしても崩れます。

**成人の顔を残して、背景だけを夜にする**

\`\`\`
添付した成人（adult）の本人の写真を編集してください。
顔の形、年齢、髪型、服、ポーズは変えないでください。
背景の空だけを夜にし、背後の木に温かい電飾を足してください。
看板の文字は入れないでください。顔の肌の色は変えないでください。
\`\`\`

文章側の入口は [ChatGPTの画像生成](/guides/chatgpt-image-generation-guide) と [Geminiプロンプト集](/guides/gemini-prompt-collection) です。通った自然文は、タグのファイルへ翻訳して別に保存します。翻訳するとき、昼の語を混ぜ戻さないでください。保存したタグで夜にならないときは、このページの最初の節へ戻り、空と光源が残っているかを先に見ます。`,
      },
    ],
    faq: [
      {
        q: '夜になりません。昼のままです',
        a: 'night と night sky を残し、daylight、sun、blue sky、noon が正向に無いかを消します。光源を街灯か電飾か一つ、名前で書いてください。',
      },
      {
        q: '夜が真っ暗になります',
        a: '暗さの語を足す前に、光源が文の前の方にあるかを見ます。街灯、窓の明かり、電飾のどれか一つが無い夜は、黒だけが残ります。',
      },
      {
        q: '光が白飛びします',
        a: 'soft bloom と lens flare を外し、光の色を一つに戻します。青と電球色を同じ強さにしているときも、白く濁ります。',
      },
      {
        q: '看板の文字が崩れます',
        a: '店名を書かず、blank neon signs にします。ネガティブに text、letters、logo を入れます。正向で文字を禁止する長い文は、その文字を描くことがあります。',
      },
      {
        q: '人物の顔が暗いです',
        a: 'silhouette と backlighting を、目が要る枚から消します。face lit by the string lights のように、顔側の光を一つ残してください。',
      },
      {
        q: '昼の自分の写真を夜にできますか',
        a: '自分の写真か、使う許可のある写真だけです。建物の形は残し、空と光だけを変える、と書いてください。催しの固有名と看板の文字は足しません。2026年12月時点の機能名は画面で確認し、仕様は変わることがあります。',
      },
    ],
  },
}
