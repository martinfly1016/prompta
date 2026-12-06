/**
 * Thirty-third SEO batch (2026-12-06): height specification hub.
 * Adult, clothed, safe-for-work only. Original characters only.
 * Height is stature words plus composition. Age is never lowered to make
 * someone short. Tag effects vary by model. Specs can change.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_33_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'height-prompt-guide': {
    sections: [
      {
        title: '身長は「言葉＋全身＋比較物」で決まる',
        content: `「身長 プロンプト」「プロンプト 身長」「身長指定 プロンプト」で欲しいのは、背の高さをどの英語で、どの構図で見せるかです。このページはその入口です。一人を高くする調整は [高身長プロンプト](/guides/tall-height-prompt-guide)、成人のまま低くする調整は [低身長・小柄プロンプト](/guides/short-height-petite-prompt)、二人の差は [身長差プロンプト](/guides/height-difference-pair-prompt) です。数字とポーズから文を組むときは [身長差メーカー](/tools/height-difference-maker) です。役割は一行で分けます。このページは指定の仕方、先の三ページは高低と二人の差、ツールは文の組み立てです。

身長は、比較が無いと絵に出ません。一人が無地の中央に立っているだけだと、モデルは平均的な頭身に戻します。必要なのは三つです。背を言う言葉を一つ、頭から靴まで入る全身、高さの分かる物を一つ。この三つが揃ってから、服や場所を足します。

年齢を下げて身長を作りません。背を低くするために年少者の語を足す書き方は、このページでは使いません。低い人も高い人も、画面にいる人は成人です。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。\`petite\` や \`short stature\` を置くときは、\`adult, mature\` を同じ文に残します。世代の語そのものは [年齢プロンプト](/guides/age-prompt-guide) です。このページでは、成人であることを強くする側だけを借ります。

体型の入口は [体型プロンプト](/guides/body-type-prompt-guide) です。細さや筋肉はあちらです。頭を大きくするデフォルメは [デフォルメ・ちびキャラのプロンプト](/guides/chibi-deformed-prompt-guide) です。このページの低身長は、頭身を崩した絵ではありません。

2026年12月時点の書き方です。\`tall\` も \`petite\` も、モデルによって効き方が違います。仕様は変わることがあります。公式のタグ一覧が一つの正解を保証している、とは書きません。通った文は別名で保存し、次の日は一語だけ動かします。

服はブラウス、シャツ、長いスカート、長いズボン、コート、ニットのように、胴と腕と脚を覆う日常着です。実在の人物、生きている作者、作品の名前は書きません。

**普通の背。全身。ドアを一つ**

\`\`\`
1 adult woman, adult, mature female, average height,
full body, standing, white blouse, long skirt, loafers,
standing beside a doorway, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cropped feet, out of frame, extra people
\`\`\`

この一枚が、あとから \`tall\` や \`petite\` を足すときの比較相手です。服とドアを固定したまま、背の語だけを差し替えます。ドアと街灯と車を同じ日に足すと、どれが背を見せたのかが残りません。

ファイル名には、背の語を残します。高い、普通、低い、の三枚を同じ名前で上書きすると、翌日にどれへ戻ればよいかが消えます。戻る先が無い状態で髪や背景を足しても、背が安定した理由は残りません。Stable Diffusion では、負向の末尾に体の崩れと年齢の語を毎回残します。Midjourney では負向の欄が無いので、除外は末尾の短い語に分け、括弧の重みは付けません。NovelAI の強調記号は、Stable Diffusion の括弧をそのまま貼らないでください。貼ると、括弧が文字として残るか、背の語が読まれないことがあります。

比べる順番は、普通、高い、低い、です。最初から very tall や towering にすると、普通の枚が無く、伸びた脚が基準になります。低い枚は、高い枚のファイルをコピーせず、普通の枚から別名で作ります。コピーして \`tall\` を消し忘れると、低い指示と高い指示が同じ欄に残ります。`,
      },
      {
        title: '身長の英語タグ一覧',
        content: `日本語の「高い」「普通」「低い」は、英語では一つに決まりません。短い語と、説明の文を混ぜると、どちらが効いたのかが残りません。今日足す行は一つです。

短い語の \`tall\`、\`petite\`、\`long legs\`、\`short legs\` は、イラスト向けモデルのタグ欄で並ぶことが多い書き方です。Danbooru 形式の公式一覧と一語ずつ照合した表ではありません。\`tall stature\`、\`very tall\`、\`average height\`、\`short stature\`、\`towering\` は、背の高さを説明する自然な英語です。公式タグとしては断定しません。

| 日本語 | 英語 | 種類 | 使い方 |
|---|---|---|---|
| 高い | \`tall\` | タグ寄りの短い語 | 最初の一つ。人数の直後 |
| 長身 | tall stature | 自然な英語 | \`tall\` の補助。単独より一緒 |
| とても高い | very tall | 自然な英語 | 次の一手。頭身が崩れたら外す |
| 普通 | average height | 自然な英語 | 極端な高低を消したいとき |
| 低い | short stature | 自然な英語 | \`petite\` と一緒。成人とセット |
| 小柄 | \`petite\` | タグ寄りの短い語 | 必ず \`adult, mature\` と一緒 |
| 脚が長い | \`long legs\` | タグ寄りの短い語 | \`full body\` とセット |
| 脚が短い | \`short legs\` | タグ寄りの短い語 | 補助。強くするとバランスが崩れる |
| そびえる | towering | 自然な英語 | 日常の一人絵では強すぎることが多い |

\`tall\` と \`petite\` を同じ強さにすると、中間の背になります。普通に戻したい日は、両方を消して average height を一つにしてください。very tall と towering を最初から重ねると、首と脚だけが伸びます。日常の長身は \`tall\` で止め、まだ平均に戻るときだけ tall stature を一つ足します。

\`short\` だけだと、髪や袖の短さと混ざります。身長の意味で低くするなら、\`short stature\` か \`petite\` です。どちらも \`adult, mature\` と離しません。\`tiny\` は人が縮んでデフォルメに寄ります。このページの低い例には置きません。

\`long legs\` は身長そのものではなく、脚の長さです。全身が切れている枚に足すと、脚の寄り絵になります。\`short legs\` を強くすると、膝の位置が上がって頭が大きく見えることがあります。そのときは語を外し、\`adult, mature\` と全身を残します。年齢の語は足しません。

**高い。語は tall だけ**

\`\`\`
1 adult man, adult, mature male, tall,
full body, standing, coat, trousers, boots,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cropped feet, disproportionate legs, extra people
\`\`\`

表の行を二行同時に前へ移さないでください。\`tall\` の三枚が揃ってから、tall stature か \`long legs\` かの一方を足します。低い側も同じです。\`petite\` が安定してから \`short stature\` を足すか、逆の順かを先に決め、両方を 1.2 以上にはしません。`,
      },
      {
        title: 'cm で身長を指定する',
        content: `センチの数字は、モデルが巻尺で測る実寸にはなりません。\`175cm\` とだけ書いても、画面の人物が 175cm である保証はありません。数字は、高い方か低い方かへの相対のヒントです。効き方はモデルによって違います。何割の確率で当たる、という数はこのページでは書きません。

数字を使うときは、形容詞と併記します。高い成人なら \`tall adult woman, about 175cm\` です。低い成人なら \`short stature, petite, adult, mature female, about 155cm\` です。数字だけを前に出すと、服のサイズや背景の文字として読まれることがあります。形容詞を人数の直後に置き、数字はそのあとです。

同じ日に 150 と 180 を一人の文へ両方書かないでください。平均の背に戻ります。比べるのは、服と構図を固定した二つのファイルです。

ChatGPT や Gemini では、タグの列より一つの文です。例は「身長175cmくらい、隣のドアと比べて分かるように」です。ドアが肩に来る、カウンターが胸に来る、と見える関係を一文で書きます。センチだけを頼まないでください。

**高い成人。175cm はヒント**

\`\`\`
1 adult woman, adult, mature female, tall, tall stature,
tall adult woman, about 175cm,
full body, standing, long coat, trousers, boots,
standing beside a doorway, the door reaches her shoulder, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cropped feet, disproportionate legs, extra people
\`\`\`

**低い成人。数字と petite は成人とセット**

\`\`\`
1 adult woman, adult, mature female, short stature, petite,
about 155cm, adult proportions,
full body, standing, white blouse, long skirt, loafers,
standing next to a shop counter, the counter reaches her chest, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cropped feet, extra people
\`\`\`

**自然文。ドアと比べる**

\`\`\`
成人の女性が一人、ドアの横に立っています。
身長は175cmくらいで、ドアの上枠が肩のあたりに来るので、背の高さが分かります。
白いブラウス、長いスカート、ローファー。全身、立ったまま、柔らかい昼の光。
文字は入れません。
\`\`\`

155cm の枚で顔が丸くなりすぎたら、数字を先に消して \`adult, mature female\` を前へ移します。数字を 140 や 130 に下げて幼さを作る書き方は使いません。低くしたいのに顔だけが変わる日は、センチを外し、[低身長・小柄プロンプト](/guides/short-height-petite-prompt) の全身と比較物に戻ってください。高くしたい日の細目は [高身長プロンプト](/guides/tall-height-prompt-guide) です。`,
      },
      {
        title: '身長を見せる構図と比較物',
        content: `上半身だけだと、背の高さはほぼ伝わりません。\`full body\` と \`standing\` を先に置きます。引きで頭と靴を同時に入れる日は \`wide shot\` を一つ足します。\`portrait\` や \`close-up\` が残っていると、顔が勝って足が切れます。切れた足の枚では、センチを足しても背は動きません。

比べる物は一つです。ドア、カウンター、街灯、車、のどれかです。四つを同じ強さにすると、背景が街の平均になり、人の頭身が読めません。物は、人の肩か胸か頭の先と、画面の中で並ぶ位置に置きます。文章で「ドアが肩に届く」「カウンターが胸に届く」と一度だけ書いてください。届く位置を二種類書くと、腕の長さが平均になります。

カメラを下げる \`from below\` は、同じ人でも高く見えます。背を高く見せたい日の補助です。低くしたい日には入れません。下からの全体は [下からのアングル](/guides/low-angle-prompt-guide)、ショットの名前の全体は [構図・アングルのプロンプト一覧](/guides/composition-angle-prompt-guide) です。このページの下からの例は、コートとズボンの全身だけです。顔の下からの寄りは書きません。

| 見せ方 | 書き方 | 注意 |
|---|---|---|
| 全身 | \`full body\` | 頭と靴が両方入る |
| 立つ | \`standing\` | 座ると脚の長さが隠れる |
| 引き | \`wide shot\` | 人が小さくなる。物は一つ残す |
| 下から | \`from below\` | 高く見える。低い人には使わない |
| ドア | standing beside a doorway | 自然な英語。肩か頭と比べる |
| カウンター | standing next to a shop counter | 自然な英語。胸と比べる |
| 街灯 | standing next to a streetlight | 自然な英語。頭より高い柱 |
| 車 | standing next to a parked car | 自然な英語。屋根と肩を比べる |

**カウンター。低い成人**

\`\`\`
1 adult woman, adult, mature female, short stature, petite,
full body, standing, white blouse, long skirt, loafers,
standing next to a shop counter, the counter reaches her chest,
soft daylight, simple interior
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cropped feet, from below, extra people
\`\`\`

**街灯。下から。高い成人**

\`\`\`
1 adult man, adult, mature male, tall, tall stature,
full body, standing, from below, wide shot,
coat, trousers, boots,
standing next to a streetlight, the lamp is above his head,
overcast daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cropped feet, disproportionate legs, extra people
\`\`\`

車を比べる日は、屋根が肩の近くか、屋根が頭よりかなり高いか、を一文だけ書きます。車種の名前は書きません。ドアと車を同じ枚に置くと、室内と路上の床が割れます。場所は一つです。

足が切れるときは、背景の名詞を減らして \`full body\` を前へ移します。移す前に \`upper body\` が残っていないかを音読してください。残っていると、全身の語と打ち消し合います。

二人を置く前に、一人の全身が三枚揃っているかを見ます。揃う前に二人にすると、地面の線が二人で別々になり、背の差に見えます。同じ地面に立たせる文は、二人の節で足します。この節の比較物は、一人と物の関係です。物が画面の端で切れているときは、\`wide shot\` を一つ足して、背の語は動かさないでください。引きと背の語を同じ日に強くすると、人が小さくなったのか、背が変わったのかが残りません。

座った絵では、椅子の座面が比較になります。ただし脚が隠れるので、身長の確認には向きません。座る日は [座り方のプロンプト](/guides/sitting-pose-prompt-guide) に渡し、このページの見本は立った全身のまま残します。立ったファイルに座る語を足すと、膝がドアの高さで折れます。`,
      },
      {
        title: '男性・女性の身長',
        content: `女性の長身と、男性の長身は、同じ \`tall\` で始めます。性別の語を背の代わりにしないでください。\`1 adult woman\` は女性の成人、\`1 adult man\` は男性の成人です。どちらも \`adult\` を残します。低い側は、女性も男性も \`adult, mature\` と \`short stature\` をセットにします。\`petite\` は小柄の短い語で、このページでは女性の低い例に置きます。男性の低い例は \`short stature\` を主にして、\`petite\` は重ねません。重ねると、体の幅まで平均になることがあります。

各例は、服と場所を固定した見本です。髪の色と背の語を同じ日に変えないでください。

**女性。高い。ドアが肩**

\`\`\`
1 adult woman, adult, mature female, tall, tall stature,
full body, standing, long coat, trousers, boots,
standing beside a doorway, the door reaches her shoulder,
soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cropped feet, disproportionate legs, extra people
\`\`\`

**女性。低い。カウンターが胸。成人のまま**

\`\`\`
1 adult woman, adult, mature female, short stature, petite,
adult proportions, full body, standing,
knit sweater, long skirt, loafers,
standing next to a shop counter, the counter reaches her chest,
soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cropped feet, extra people
\`\`\`

**男性。高い。車の屋根が肩の近く**

\`\`\`
1 adult man, adult, mature male, tall,
full body, standing, coat, knit sweater, trousers, boots,
standing next to a parked car, the car roof is near his shoulder,
overcast daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cropped feet, disproportionate legs, extra people
\`\`\`

**男性。低い。ドアが頭より上。成人のまま**

\`\`\`
1 adult man, adult, mature male, short stature,
adult proportions, full body, standing,
shirt, trousers, loafers,
standing beside a doorway, the door frame is above his head,
soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cropped feet, extra people
\`\`\`

男性を高くするときの肩幅や筋肉は [男性の体型プロンプト](/guides/male-body-type-prompt-guide) です。このページでは、高さの語を一つ足すところまでです。幅の語を同じ強さにすると、背が変わったのか肩が変わったのかが残りません。

女性の低い例で顔が幼くなったら、\`petite\` を外さずに \`adult, mature female\` を文の前へ移し、ネガティブの年齢の語を残したままもう一度出します。年齢を下げる語は足しません。まだ顔が変わるときは、[低身長・小柄プロンプト](/guides/short-height-petite-prompt) を開いて、このページの数字は持っていかないでください。`,
      },
      {
        title: '同じ身長の二人・身長差の二人',
        content: `同じ身長は、二人を同じ地面の線に立たせ、目の高さを揃える書き方です。\`same height\` と \`eye level\` を一つずつ、\`standing side by side\` と、同じ地面に立っていることを一文で書きます。一人の \`tall\` を残したまま二人にすると、片方だけが伸びます。二人のファイルでは、一人の高低の語を消してから \`same height\` を置きます。

人数は \`2 adults\` です。\`1 adult woman\` と \`1 adult man\` のように、誰がいるかを書きます。どちらも \`adult\` を残します。服はコートとズボンのように、全身の輪郭が分かる閉じた服です。地面の線が分かれると、段差の分だけ背が違って見えます。段差、階段、座っている人は、同じ身長の枚には入れません。

差を付けたい日は、このページの \`same height\` を消して [身長差プロンプト](/guides/height-difference-pair-prompt) を開きます。身長の数字と並びから文を作るときは [身長差メーカー](/tools/height-difference-maker) です。両方のページの語を一つの欄に残すと、同じ高さに揃えたい指示と、差を付けたい指示が同時に残ります。

**同じ地面。目の高さが揃う**

\`\`\`
2 adults, 1 adult woman and 1 adult man, adult,
same height, eye level, standing side by side,
standing on the same ground line,
full body, long coats, trousers, boots,
plain wall, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
height difference, cropped feet, extra people
\`\`\`

目の高さがまだずれるときは、\`from below\` と \`from above\` が残っていないかを見ます。カメラの高低は、二人の背の差に見えます。カメラは \`eye level\` に戻し、壁は無地のままもう一度出してください。

二人の距離や、手のつなぎ方は [二人構図](/guides/two-person-composition-prompt-guide) です。このページでは、頭の高さが揃っているかだけを見ます。腕のポーズを同じ日に足すと、肩の位置が平均になって、背が揃ったのか肩が下がったのかが残りません。

揃った枚を保存してから、差のページへ移ります。移すときに \`same height\` を残したまま \`height difference\` を足さないでください。残った同じ高さの語が、差の指示を平均に戻します。差の枚は別名です。同じ身長の見本は、差が失敗したときに戻る場所なので、上書きしません。

女性二人、男性二人でも、書き方は同じです。人数の直後に \`2 adults\` と、それぞれが成人であることを残し、\`same height\` は一人にだけ付けません。片方にだけ付けると、もう片方が平均の背に戻ります。`,
      },
      {
        title: 'ChatGPT・Geminiの自然文',
        content: `ChatGPT と Gemini は、カンマ区切りのタグより、一つの文の方が安定します。成人であること、背の言葉、全身、比べる物を、この順で書いてください。センチを書くときも、ドアかカウンターかの関係を同じ文に残します。作家の名前や、実在の人物は書きません。

Stable Diffusion や NovelAI に戻すときは、上のタグ例に戻してください。自然文の「くらい」は、タグ側では about と形容詞です。Midjourney では、英語の文のうしろに比率のパラメータを足せます。パラメータの全体は [Midjourneyプロンプト](/guides/midjourney-prompt-guide) です。

2026年12月時点の頼み方です。画面や機能名は変わることがあります。

**一人。ドアと比べて高く**

\`\`\`
成人の男性が一人、街灯の横に立っています。
背は高く、街灯の柱は頭より上にあります。
コート、タートルネック、長いズボン、ブーツ。
頭から靴まで入り、立ったまま、曇りの昼の光です。
文字は入れません。
\`\`\`

**二人。同じ身長**

\`\`\`
成人の女性と成人の男性が二人、同じ地面に並んで立っています。
身長は同じで、目の高さも揃っています。
二人とも長いコートと長いズボンとブーツです。
全身が見え、無地の壁、柔らかい昼の光です。
段差はありません。文字は入れません。
\`\`\`

低くする文では、「成人の女性」「小柄」「カウンターが胸の高さ」を同じ文に書きます。「子どもっぽく」「年齢を下げて」とは書きません。顔が変わった差分は、次の一文で「成人の顔のまま、背の関係だけ」と頼んでください。一度に服と背と人数を変えると、顔まで平均になります。

二人の文で差が欲しくなったら、同じ身長の文を消してから、身長差のページの自然文を開きます。このページの文を残したまま差の文を足すと、頭の位置が平均の高さで止まります。`,
      },
      {
        title: 'うまくいかないとき',
        content: `失敗は、だいたい三つです。脚だけが伸びる、頭が大きくなる、子どもっぽくなる。三つとも、年齢を下げて直しません。成人の語を前へ移し、ネガティブに年齢の語を残します。

脚だけが伸びるときは、\`long legs\` と very tall と towering が重なっています。\`tall\` を一つ残し、脚の語を外して \`full body\` を残します。負向に disproportionate legs を足しても、正向の脚の語が強いままだと伸び続けます。先に正向を減らしてください。

頭が大きくなるときは、\`short legs\` か \`petite\` が頭身の語と喧嘩しています。低身長の意図なら、\`short stature\` と \`adult, mature\` と \`adult proportions\` を残し、\`chibi\` が入っていないかを見ます。頭を大きくしたい日は、このファイルを閉じて [デフォルメ・ちびキャラのプロンプト](/guides/chibi-deformed-prompt-guide) を開きます。両方の語を残すと、中間の頭になります。

子どもっぽくなるときは、低い背の語が、年齢の語より前で勝っています。\`adult, mature female\` または \`adult, mature male\` を人数の直後へ移し、ネガティブは各作例の末尾にある年齢の語を残します。顔を幼くする語、年少の語は正向に足しません。センチの数字をさらに小さくする直しも使いません。

足が切れている枚は、背の失敗に見えがちです。先に \`full body\` と \`standing\` で頭と靴を入れてから、背の語を判断してください。切れた枚に \`tall\` を足しても、画面の外の脚が伸びるだけです。

**戻す。高い語は tall だけ。成人を前に**

\`\`\`
1 adult woman, adult, mature female, tall,
adult proportions, full body, standing,
long coat, trousers, boots,
standing beside a doorway, the door reaches her shoulder,
soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cropped feet, disproportionate legs, extra people
\`\`\`

戻した枚で肩とドアの関係が読めてから、次の一語を足します。足す候補は tall stature か \`long legs\` かの一方です。低い側へ戻すときは、\`tall\` を消して \`short stature, petite, adult, mature\` に替え、\`from below\` は残しません。替えたファイルは別名で保存し、高い見本を上書きしないでください。

比較物が背景の模様になったときは、物の文が品質の語より後ろに落ちています。ドアかカウンターかの一文を、全身の直後へ移して、もう一度だけ出します。移しても物が出ない日は、モデルによって効き方が違います。語を五つ足すより、物を一つにした無地の枚に戻してください。`,
      },
    ],
    faq: [
      {
        q: '身長は何cmと書けばいい？',
        a: '実寸の正解はありません。高い成人なら tall と about 175cm のように、形容詞と一緒にヒントとして書きます。低い成人なら short stature と petite と about 155cm を、adult と mature から離さずに書きます。数字だけを前に出さないでください。',
      },
      {
        q: 'cm指定は効く？',
        a: '実寸として守られるとは限りません。相対のヒントです。効き方はモデルによって違います。全身と、ドアやカウンターなどの比較物を先に書いて、数字は形容詞のあとです。精度の割合は書きません。',
      },
      {
        q: '背を低くすると幼く見える',
        a: '年齢を下げて直しません。adult と mature を人数の直後へ移し、ネガティブに年齢の語を残します。petite と short stature は成人とセットのままです。頭を大きくしたいときはデフォルメのページへ分けます。',
      },
      {
        q: '同じ身長に揃えたい',
        a: '2 adults と書き、same height、eye level、standing side by side、同じ地面、を置きます。一人の tall や petite は消します。段差と、上から下からのカメラは残さないでください。',
      },
      {
        q: '身長差はどう作る？',
        a: 'このページの same height を消して、[身長差プロンプト](/guides/height-difference-pair-prompt) を開きます。数字と並びから文を作るときは [身長差メーカー](/tools/height-difference-maker) です。一人を高く、または低くするだけなら [高身長プロンプト](/guides/tall-height-prompt-guide) と [低身長・小柄プロンプト](/guides/short-height-petite-prompt) です。',
      },
    ],
  },
}
