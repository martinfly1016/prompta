/**
 * Thirty-ninth SEO batch (2026-12-14): healthy adult slim / slender build.
 * Adult, clothed, safe-for-work only. Original characters only.
 * One build word per image. No body-part emphasis. No extreme thinness.
 * Tag effects vary by model. Specs can change.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

const NEGATIVE_SICKLY = 'underweight, gaunt, bony, skeletal, anorexic, emaciated'

export const SEO_BATCH_39_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'slim-body-prompt-guide': {
    sections: [
      {
        title: '細身・スレンダーは英語で？',
        content: `「細身 プロンプト」「スレンダー プロンプト」「痩せ型 プロンプト」「華奢 プロンプト」で先に欲しいのは、細さの英語を一つに決める表です。ぽっちゃりの丸みは [ぽっちゃりプロンプト](/guides/plump-body-prompt-guide)、筋肉の段階は [筋肉質プロンプト](/guides/muscular-prompt-guide)、体型の入口は [体型プロンプト](/guides/body-type-prompt-guide) です。役割は一行で分けます。入口のページは体型の全体、このページは健康的な大人の細身だけです。

人は \`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はロングドレス、ブラウス、ロングスカート、コート、ニット、スラックスのように、胴と腕を覆う日常着です。一枚につき、細さの語は一つです。四つを同じ強さにすると、どれでもない平均の幅に戻ります。

2026年12月時点の確認です。モデルによって効き方が違います。仕様は変わることがあります。表で「自然な英語」と書いた句は、公式タグとしては断定しません。

| 日本語 | 書き方 | 強さの目安 | 2026年12月の確認 |
|---|---|---|---|
| 細身 | \`slim\` | このページの基本。健康的な細さ | タグはあるが非推奨（ambiguous）。現行タグとしては断定しない。自然な英語として一つ |
| スレンダー | \`slender\` | 細身より、線が長く見える | \`skinny\` へのエイリアス。自然な英語。骨ばったら外す |
| 痩せ型 | \`thin\` | slender より細い印象 | \`skinny\` へのエイリアス。自然な英語 |
| 華奢 | delicate frame, narrow shoulders | 肩の幅が狭い輪郭 | どちらも自然な英語。同名の wiki はない |
| すらっとした | \`long legs\` | 脚の長さ。細さとは別 | wiki あり。高さの調整は [高身長プロンプト](/guides/tall-height-prompt-guide) |
| モデル体型 | model-like proportions | 評価の句は一つまで | 自然な英語。\`model\` 単体は別物のタグなので使わない |
| 小柄で細い | \`petite\` | 身長の軸。細さとは別 | wiki あり。必ず \`adult, mature, adult face\` とセット。小柄の全体は [低身長・小柄プロンプト](/guides/short-height-petite-prompt) |
| ひょろっと背が高い | lanky | いちばん細く、長く見える | 自然な英語。wiki はない。健康的な一枚には使わない |

強い順の目安は、lanky、thin、slender、slim です。今日使うのは slim か slender の一方です。\`skinny\` は次の節で、正向には置きません。

\`slim\` は 2026年12月時点で非推奨の曖昧タグです。新しいファイルでは、自然な英語として人数の直後に一つ置きます。\`slender\` と \`thin\` は、同じ時点で \`skinny\` へのエイリアスです。Danbooru 系のモデルでは、書いた語が骨ばった体へ読み替えられることがあります。読み替えで骨ばった枚は捨て、\`slim\` に戻します。

モデル体型は、背の高さと服の直線で見せます。\`model\` だけを足すと、乗り物や建物の縮小模型の方へ寄ることがあります。句は model-like proportions を自然な英語で一つです。身長のセンチは書きません。

\`petite\` は小柄のタグです。細身と同時に強くすると、頭が小さく、顔が若くなります。小柄が要る日だけ、\`adult, mature, adult face\` を離さず、\`petite\` を一つ足します。要らない日は置きません。男性の細身から幅のある段は [男性の体型プロンプト](/guides/male-body-type-prompt-guide) です。このページの男性は、細身の一段だけです。

服の系統そのものは [ファッション系統のプロンプト](/guides/fashion-style-prompt-guide)、丈のあるドレスの種類は [ドレスプロンプト](/guides/dress-prompt-guide) です。このページでは、細さが服の輪郭に残る組み合わせを一つ残します。`,
      },
      {
        title: 'ガリガリ・skinny はどう書く？',
        content: `「ガリガリ プロンプト」で検索される語は、\`skinny\` です。2026年12月時点で wiki があります。意味は、標準より体の脂肪が少なく、骨の線が見える細い体です。このページの正向には置きません。健康的な大人の細身で止めます。

\`skinny\` と very thin は、骨ばった見た目へ押しやすい語です。褒め言葉としては使いません。食事の指導も、体重の数値も、このページでは書きません。

正向に置かない語は、underweight、gaunt、bony、skeletal、anorexic、emaciated です。体が病的に細くなった枚の負向に、この並びを入れます。正向の見本には入れません。

健康的に戻す一手は、\`slender\` を自然な英語で一つ、または \`slim\` を一つ、です。healthy は自然な英語で、wiki はありません。足すなら一つまでです。\`skinny\` と同時に残しません。

骨ばった枚の直しは、うしろの「うまくいかないとき」です。先に正向を \`slim\` だけへ戻し、負向に \`skinny\` と上の並びを残します。\`slender\` や \`thin\` を残したまま \`skinny\` を負向に入れると、エイリアスで打ち消し合うことがあります。その枚では、正向の slender と thin を消してください。`,
      },
      {
        title: '細い腰・細い脚は服のシルエットで出す',
        content: `「細い腰 プロンプト」「細い足 プロンプト」「細い脚 プロンプト」は、部位の名前を重ねると、体の一部だけが主題になります。このページでは、部位の強調は書きません。腰の細さは、締めたコートか、ブラウスをタックインしたハイウエストのズボンで出します。脚の細さは、ストレートの長いズボンか、ロングドレスと、全身の枠で出します。

\`narrow waist\` は、2026年12月時点で wiki があるタグです。胴の位置が、着た服の上で狭く見える、という輪郭です。ベルトを締めたコートと一緒に一つ置きます。腰の語を三つにしないでください。\`long legs\` は長さのタグで、脚の細さそのものではありません。長さが要る日だけ、高身長のページの語を一つ借ります。このページの正向には、脚の細さを直接言う語は置きません。

**ベルトを締めたコート。全身**

細さは \`slim\` を一つ。コートのベルトが、腰の位置を布で見せます。

\`\`\`
1 adult woman, adult, slim, narrow waist,
belted coat, long skirt, boots,
full body, standing, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
${NEGATIVE_SICKLY}, skinny
\`\`\`

ブラウスをタックインする日は、belted coat を外して、white blouse, tucked in, high-waisted trousers を自然な英語で一つずつに替えます。コートとタックインを同じ強さにすると、腰に帯が二重に出ます。今日の服は一組です。

ストレートの長いズボンは \`straight pants\` を自然な英語で一つです。ロングドレスの日は、ズボンの語を消します。全身を切ると、裾が枠の外に出て、細さの判定ができません。\`full body\` を残してください。`,
      },
      {
        title: '場面別のコピペ',
        content: `ここからの枚は、服を着た成人だけです。一枚につき場面は一つ、細さの語は一つです。背景は無地か、街の昼を一つ。実在の人物、生きている作者、店や服のブランド、作品の名前は書きません。

### スレンダー × ロングドレス

\`slender\` は自然な英語です。Danbooru 系では \`skinny\` へ読み替えられることがあるので、この枚の負向には \`skinny\` を入れません。骨ばったら、次の枚で \`slim\` に戻します。ドレスは長袖で、丈はくるぶしまでです。種類の表は [ドレスプロンプト](/guides/dress-prompt-guide) です。

\`\`\`
1 adult woman, adult, slender,
long dress, long sleeves, ankle-length,
full body, standing, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
${NEGATIVE_SICKLY}
\`\`\`

### 痩せ型 × カジュアル

\`thin\` も \`skinny\` へのエイリアスです。この枚も負向の \`skinny\` は外します。服はフード付きのスウェットと、長いジーンズです。フードとキャップは同時に強くしません。今日はフードを下ろしたままです。

\`\`\`
1 adult woman, adult, thin,
hoodie, jeans, sneakers,
full body, standing, city street, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
${NEGATIVE_SICKLY}
\`\`\`

フードの服が体を全部隠したら、うしろの直しへ移ります。先にこの正向で、細さの語が人数の直後にあるかを見てください。

### 華奢 × ブラウスとロングスカート

華奢は、\`delicate frame\` と \`narrow shoulders\` を自然な英語で書きます。二つを同じ強さにすると、肩の線だけが残って丈が平均になります。今日は narrow shoulders を一つ、服で輪郭を出します。\`petite\` は置きません。

\`\`\`
1 adult woman, adult, mature, adult face, narrow shoulders,
white blouse, long skirt, cardigan,
full body, standing, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
${NEGATIVE_SICKLY}, skinny
\`\`\`

### モデル体型 × トレンチコート

モデル体型は \`model-like proportions\` を自然な英語で一つです。\`model\` 単体は使いません。背を高くする語を同じ強さで足すと、細さなのか高さなのかが残りません。高さは [高身長プロンプト](/guides/tall-height-prompt-guide) に分け、この枚はコートの直線だけです。スーツにする日は、トレンチを blazer と trousers に替え、コートの語は消します。一枚につき一組です。

\`\`\`
1 adult woman, adult, slim, model-like proportions,
trench coat, long sleeves, trousers,
full body, standing, city street, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
${NEGATIVE_SICKLY}, skinny
\`\`\`

### 細身の男性

男性は \`1 adult man\` です。\`slim\` を一つ、肩は narrow shoulders を自然な英語で一つ。服はニットとスラックスです。幅のある段や、厚い筋肉は [男性の体型プロンプト](/guides/male-body-type-prompt-guide) へ渡します。この枚では渡しません。

\`\`\`
1 adult man, adult, slim, narrow shoulders,
knit sweater, slacks,
full body, standing, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
${NEGATIVE_SICKLY}, skinny
\`\`\`

### 細身 × 細マッチョ寄り

細マッチョ寄りは、\`toned\` を一つです。2026年12月時点で wiki があります。引き締まっているが、極端な筋肉ではない、という段です。lean は自然な英語で、wiki はありません。今日は \`toned\` だけにします。それより厚い段は [筋肉質プロンプト](/guides/muscular-prompt-guide) です。服はニットと長いズボンのままです。

\`\`\`
1 adult man, adult, toned, slim,
knit sweater, trousers,
full body, standing, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
${NEGATIVE_SICKLY}, skinny, bodybuilder
\`\`\`

\`toned\` で肩だけ厚くなりすぎたら、\`toned\` を外して \`slim\` に戻します。筋肉の語を二つに増やしても、細さは戻りません。

### 二人の体格差

二人は \`2 adults\` です。片方を \`slim\`、もう片方の肩を \`broad shoulders\` にします。\`broad shoulders\` は 2026年12月時点で wiki があります。差の全体、肩幅と高さの組み立ては [体格差プロンプト](/guides/body-size-difference-prompt-guide) です。この枚は、細身と肩幅の広い成人が並ぶところまでです。

\`\`\`
2 adults, adult,
1 adult woman, slim, long coat,
1 adult man, broad shoulders, knit sweater, slacks,
standing side by side, full body, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
${NEGATIVE_SICKLY}, skinny, extra people
\`\`\`

二人の服が溶けるときは、コートを一人、ニットを一人、と文で役割を分けます。両方に同じコートを強くしないでください。

### 文章で頼む（ChatGPT・Gemini）

タグの列が通らないツールでは、一つの文にします。成人であることを文の前半に書きます。細さの語は一つです。

\`\`\`
成人の女性が一人。健康的な細身の大人で、長袖のロングドレスを着ている。
丈はくるぶしまで。全身で立ち、昼の柔らかい光。背景は無地。
文字は入れない。骨ばった体にはしない。
Avoid: ${NEGATIVE_AGE}
\`\`\`

通った枚をタグへ戻すときは、\`1 adult woman, adult, slim\` と、ロングドレスの行に訳します。slim と slender と thin を三つ残した訳は、保存しません。`,
      },
      {
        title: 'うまくいかないとき',
        content: `崩れは一つずつ直します。同じ枚で、頭と、腕と、年齢と、服を同時に動かさないでください。重みは一つだけ、1.1 から試して、まだ平均なら次の枚で 1.2 です。1.2 を超えて、別の語にも重みを足しません。

**頭や顔が小さくなる**

細さの重みが、頭の大きさまで縮めることがあります。重みを外し、\`adult face\` を人数の近くへ足します。\`petite\` が残っていたら消します。頭の語を三つにしても、顔は戻りません。

**腕や脚が棒になる**

lanky や \`thin\` が残っていると、手足だけが細くなります。その語を消し、\`slim\` を一つに戻します。全身の \`full body\` を残し、手足の部位の語は足しません。負向には \`skinny\` と、病的に細い語の並びを戻します。\`slender\` を残した枚では、負向の \`skinny\` は外したまま、正向を \`slim\` に替えてください。

**子どもっぽくなる**

\`adult\`、\`mature\`、\`adult face\` を足します。\`petite\` は消します。年齢を下げる語は、正向に置きません。小柄が本当に要る日だけ、低身長のページの条件で \`petite\` を戻します。このページの直しでは戻しません。

**平均の体に戻る**

細さの語が服より後ろにあると、服の形が勝って平均の幅に戻ります。\`slim\` を人数の直後へ移します。まだ戻るときだけ、次の重みを一つ足します。

**重みは 1.1 を一つ**

\`\`\`
1 adult woman, adult, (slim:1.1),
long dress, long sleeves, ankle-length,
full body, standing, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
${NEGATIVE_SICKLY}, skinny
\`\`\`

1.1 でまだ平均なら、括弧の中だけを 1.2 に変えます。ドレスの行は動かしません。1.2 でも骨ばるなら、重みを外して \`slim\` だけに戻します。数字を上げ続けると、頭が先に縮みます。

**服が体を飲み込む**

オーバーサイズのフードが、細さごと隠すことがあります。その枚は、フードを外して、タックインしたブラウスか、ベルトを締めたコートに替えます。隠す服と、線を出す服を同じ強さで残さないでください。系統の名前を増やすより、今日の一組を短くした方が、輪郭は残ります。系統の辞典は [ファッション系統のプロンプト](/guides/fashion-style-prompt-guide) です。`,
      },
    ],
    faq: [
      {
        q: '細身とスレンダーの違いは？',
        a: '細身は slim を自然な英語で一つ置きます。2026年12月時点で slim は非推奨の曖昧タグです。スレンダーは slender で、線が長く見える自然な英語です。同じ時点で slender は skinny へのエイリアスなので、骨ばったら slim に戻します。一枚につき一つです。',
      },
      {
        q: '華奢は英語で？',
        a: 'delicate frame と narrow shoulders を自然な英語で書きます。2026年12月時点で、どちらにも wiki はありません。今日は narrow shoulders を一つにし、ブラウスとロングスカートで輪郭を出します。petite は小柄のタグなので、華奢の訳としては使いません。',
      },
      {
        q: 'ガリガリにしたいときは？',
        a: 'このページは健康的な大人の細身で止めます。skinny はより強く、骨ばった見た目へ寄ります。正向には置かず、体が病的に細くなったときの負向に、underweight、gaunt、bony、skeletal、anorexic、emaciated と一緒に入れます。食事や体重の数値は書きません。',
      },
      {
        q: '痩せ型の男性は？',
        a: '1 adult man と adult を残し、slim を一つ、narrow shoulders を自然な英語で一つ足します。服はニットとスラックスです。幅や筋肉の段は男性の体型プロンプトへ分け、このページでは細身の一段だけにします。',
      },
    ],
  },
}
