/**
 * Forty-fifth SEO batch (2026-12-28): brown hair, skirts, holding objects.
 * Adult, clothed, safe-for-work only. Original characters only.
 * One change per turn. Tag effects vary by model.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_45_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'brown-hair-prompt-guide': {
    sections: [
      {
        title: '茶髪は英語で？— brown hair と濃淡の早見表',
        content: `「茶髪 プロンプト」「茶髪 英語」「明るい茶髪 プロンプト」で先に欲しいのは、茶色を髪だけに残す一つの英語です。髪色の全体は [髪色のプロンプト一覧](/guides/hair-color-prompt-guide) です。金色は [金髪のプロンプト](/guides/blonde-hair-prompt-guide)、銀と白は [銀髪・白髪のプロンプト](/guides/silver-hair-prompt-guide)、黒は [黒髪のプロンプト](/guides/black-hair-prompt-guide) です。内側の色やメッシュは [メッシュ・インナーカラーのプロンプト](/guides/mesh-inner-color-hair-prompt-guide) です。このページは、茶髪の濃淡だけを担当します。

直接の答えです。茶髪は \`brown hair\` です。これはタグです。明るい茶は \`light brown hair\`、暗い茶は \`dark brown hair\` です。色名だけを置くと、服や背景まで茶色くなりやすいので、必ず \`hair\` まで書きます。

2026年12月時点の確認です。Danbooru 系のタグとして安定しやすいのは \`brown hair\`、\`light brown hair\`、\`dark brown hair\` です。栗色の chestnut hair、チョコの chocolate brown hair、灰みの ash brown hair、ミルクティーの milk tea brown hair、赤みの reddish brown hair と auburn hair は、自然な英語として足します。同名の公式タグとしては断定しません。モデルによって効き方が違います。仕様は変わることがあります。

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、シャツ、ニットのように、閉じて丈のあるものです。

| 日本語 | まず書く英語 | 2026年12月時点 |
|---|---|---|
| 茶髪 | \`brown hair\` | タグ |
| 明るい茶髪 | \`light brown hair\` | タグ。ミルクティーが散るときの戻り先 |
| 暗い茶髪 | \`dark brown hair\` | タグ。黒髪に近い茶 |
| 栗色 | chestnut hair | 自然な英語。赤みの少ない茶 |
| チョコレートブラウン | chocolate brown hair | 自然な英語。濃い茶 |
| アッシュブラウン | ash brown hair | 自然な英語。青み・灰みの茶 |
| ミルクティーブラウン | milk tea brown hair | 自然な英語。地は light brown hair |
| 赤茶 | reddish brown hair | 自然な英語。赤を強くしない |
| オーバーン | auburn hair | 自然な英語。赤茶より赤み |

**標準の茶髪。基本**

\`\`\`text
1 adult woman, adult, brown hair, long hair,
white blouse, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
blonde hair, black hair, orange hair
\`\`\`

\`brown hair\` と \`blonde hair\` を同じ強さにすると、茶と金が平均になります。今日の色は一つです。`,
      },
      {
        title: '明るさ・色味別の茶髪プロンプト一覧',
        content: `明るさは色名の前に一つです。\`light\` と \`dark\` と \`pale\` を同時に強くすると、平均の茶に戻ります。色味の長い句は、地の \`brown hair\` か \`light brown hair\` が三枚そろってから足します。

| したい茶 | 書き方 | メモ |
|---|---|---|
| 明るい茶髪 | \`light brown hair\` | タグ。黄ばむときはネガティブに blonde hair |
| 明るめの茶髪 | light brown hair, slightly lighter | 自然な英語。light を一つ |
| 薄い茶髪 | pale brown hair | 自然な英語。白飛びするときは pale を外す |
| ミルクティーブラウン | milk tea brown hair | 自然な英語。地は light brown hair |
| アッシュブラウン | ash brown hair | 自然な英語。金の語は外す |
| 標準の茶髪 | \`brown hair\` | タグ。濃淡の起点 |
| 栗色 | chestnut hair | 自然な英語。赤みは弱く |
| チョコレートブラウン | chocolate brown hair | 自然な英語。暗さは dark brown hair でも近い |
| 暗い茶髪 | \`dark brown hair\` | タグ。黒髪に寄るときは black hair をネガティブへ |
| 暗めの茶髪 | dark brown hair, slightly darker | 自然な英語。dark を一つ |
| 赤茶・オーバーン | reddish brown hair / auburn hair | 自然な英語。今日は一方 |

**明るい茶。ロング**

\`\`\`prompt
1 adult woman, adult, light brown hair, long hair,
cream knit, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
blonde hair, yellow hair
\`\`\`

**暗い茶。ショート**

\`\`\`prompt
1 adult man, adult, dark brown hair, short hair,
white shirt, upper body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
black hair, grey hair
\`\`\`

ミルクティーが肌へ散るときは、色味の句を外し、\`light brown hair\` だけに戻します。アッシュが銀に寄るときは、\`grey hair\` と \`silver hair\` をネガティブへ入れます。`,
      },
      {
        title: '髪型・シーン別の茶髪作例（成人）',
        content: `髪型は一つ、色は一つです。長さと結び方の全体は [髪型プロンプト](/guides/hairstyle-prompt-guide) です。この節では、茶の濃淡が髪型の上で読める作例だけを置きます。

**成人女性。長い明るい茶**

\`\`\`text
1 adult woman, adult, long light brown hair,
white blouse, long skirt, standing, full body,
looking at viewer, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
blonde hair, short hair
\`\`\`

**成人男性。短い暗い茶**

\`\`\`text
1 adult man, adult, short dark brown hair,
navy shirt, trousers, standing, full body,
looking at viewer, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
black hair, long hair
\`\`\`

**栗色のボブ。成人女性**

\`\`\`prompt
1 adult woman, adult, chestnut hair, bob cut,
beige cardigan, upper body, looking at viewer,
cafe interior, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
red hair, blonde hair
\`\`\`

**アッシュブラウンのポニーテール**

\`\`\`prompt
1 adult woman, adult, ash brown hair, ponytail,
white shirt, long skirt, standing, full body,
park path, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
grey hair, silver hair, blonde hair
\`\`\`

**ミルクティーのウェーブ**

\`\`\`text
1 adult woman, adult, milk tea brown hair, wavy hair, long hair,
cream blouse, upper body, looking at viewer,
simple background, indoor light
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
blonde hair, orange hair
\`\`\`

**赤茶のハーフアップ**

\`\`\`prompt
1 adult woman, adult, reddish brown hair, half updo, long hair,
navy blouse, long skirt, standing, upper body,
looking at viewer, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
red hair, orange hair
\`\`\`

**チョコレートブラウン。室内の成人男性**

\`\`\`text
1 adult man, adult, chocolate brown hair, short hair,
grey sweater, upper body, looking at viewer,
library, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
black hair, blonde hair
\`\`\`

**標準の茶。オフィスの成人女性**

\`\`\`prompt
1 adult woman, adult, brown hair, shoulder-length hair,
white blouse, navy skirt, knee-length skirt,
standing, full body, office, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
blonde hair, black hair
\`\`\`

髪型を変える日は、色の行を残します。色と髪型を同じ日に動かすと、明るさが変わった原因がボブなのか light なのかが残りません。`,
      },
      {
        title: 'ChatGPT・Gemini の自然文で茶髪にする',
        content: `文章で頼むときは、成人であること、顔と服は残すこと、変えるのは髪の色だけ、を一つの文にします。髪型まで同時に変えると、色の確認ができません。

**顔と服はそのまま。標準の茶へ**

\`\`\`text
成人の女性です。顔立ちと白いブラウスはそのまま残し、髪の色だけを落ち着いた茶色（brown hair）にしてください。髪型の長さは変えません。adult。
\`\`\`

**明るい茶へ。金髪にしない**

\`\`\`prompt
Keep the same adult woman, the same face, and the same cream knit. Change only the hair colour to light brown hair. Do not turn the hair blonde or yellow. She is an adult.
\`\`\`

**暗い茶へ。黒髪にしない**

\`\`\`text
同じ成人男性の顔と紺のシャツを残し、髪だけを暗い茶色（dark brown hair）にしてください。真っ黒にはしないでください。adult。
\`\`\`

通った文は、タグのファイルへ別に保存します。Stable Diffusion や NovelAI では、このページのタグ例に戻してください。`,
      },
      {
        title: '茶髪が金髪・黒髪・オレンジになるときの直し方',
        content: `茶が金へ寄るときは、\`light brown hair\` を弱め、ネガティブに \`blonde hair\` と \`yellow hair\` を入れます。照明が \`warm lighting\` や \`sunset\` だと、茶まで黄ばみます。昼の \`soft daylight\` に戻してください。

茶が黒へ寄るときは、\`dark brown hair\` を人数の直後へ移し、ネガティブに \`black hair\` を入れます。夜の背景と暗い照明を同時に強くすると、茶が黒に沈みます。

茶がオレンジへ寄るときは、\`reddish brown hair\` と \`orange hair\` を同じ強さにしないでください。赤みは auburn hair か reddish brown hair の一方です。ネガティブに \`orange hair\` を足します。

色が目や服へ移るときは、色名を \`hair\` まで書き、服は無地の白か紺に戻します。色の分け方の全体は [色プロンプト一覧](/guides/color-prompt-guide) です。目の色は [目・瞳のプロンプト一覧](/guides/eye-prompt-guide) で、髪とは別に一つ決めます。

| 症状 | 先にやること | まだ残るとき |
|---|---|---|
| 金髪・黄ばむ | light を外し brown hair へ | ネガティブに blonde hair, yellow hair |
| 黒髪に沈む | dark brown hair を前へ | ネガティブに black hair。照明を昼へ |
| オレンジになる | 赤みの句を一つに | ネガティブに orange hair |
| 目や服に移る | 色名 + hair | 服を無地に戻す |
| 明るすぎ・暗すぎ | light / dark を一つ | pale を外す |

**黄ばみを止める。明るい茶**

\`\`\`text
1 adult woman, adult, light brown hair, long hair,
white blouse, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
blonde hair, yellow hair, warm lighting, sunset
\`\`\`

直す日は、髪型と服を動かしません。色と照明だけを変えたファイルを別名で保存します。`,
      },
    ],
    faq: [
      {
        q: '茶髪は英語のプロンプトで何と書きますか？',
        a: 'brown hair です。色名だけだと服まで茶色くなるので、hair まで書きます。人数の直後に置くと安定しやすいです。',
      },
      {
        q: '明るい茶髪・明るめの茶髪を指定する英語は？',
        a: 'light brown hair です。明るめは light を一つ足すところまでです。ミルクティーにしたい日は、light brown hair が三枚そろってから milk tea brown hair を自然な英語で足します。',
      },
      {
        q: '暗い茶髪・黒髪に近い茶髪にするプロンプトは？',
        a: 'dark brown hair です。真っ黒に沈むときはネガティブに black hair を入れ、照明を soft daylight に戻します。chocolate brown hair も自然な英語で使えます。',
      },
      {
        q: '茶髪とミルクティーブラウン・アッシュブラウンの違いは？',
        a: '標準の茶は brown hair です。ミルクティーは乳を足したような明るい茶で、milk tea brown hair と自然な英語です。アッシュは灰み・青みの茶で、ash brown hair です。三つを同じ強さにすると、平均の茶に戻ります。',
      },
    ],
  },

  'skirt-prompt-guide': {
    sections: [
      {
        title: 'スカートの基本タグ',
        content: `「スカート プロンプト」「プリーツスカート プロンプト」で先に欲しいのは、スカートの形と丈を英語で一つにすることです。服の全体は [服装プロンプト一覧](/guides/clothing-prompt-guide) です。ワンピースとドレスは [ドレスプロンプト](/guides/dress-prompt-guide)、普段着の組み合わせは [私服・カジュアルのプロンプト](/guides/casual-outfit-prompt-guide)、系統は [ファッション系統のプロンプト](/guides/fashion-style-prompt-guide)、足元は [靴のプロンプト](/guides/shoes-prompt-guide) です。このページは、成人女性のファッションとしてのスカートだけを担当します。

直接の答えです。スカートの総称は \`skirt\` です。ひだは \`pleated skirt\`、裾が広がる形は \`flared skirt\`、長い丈は \`long skirt\`、膝で止める丈は \`knee-length skirt\` です。形と丈は別の語です。\`pleated skirt\` だけだと、丈が平均になります。

人がいる枚は大人の女性だけです。\`1 adult woman\` から書き、\`adult\` を残します。作例の丈は、膝丈、ミディ、ロングです。服はブラウス、ニット、ジャケットのように、上半身を覆うものです。

| 日本語 | 英語 | メモ |
|---|---|---|
| スカート | \`skirt\` | 総称。形と丈は次の語 |
| プリーツスカート | \`pleated skirt\` | 規則的なひだ |
| フレアスカート | \`flared skirt\` | 裾が広がる |
| ロングスカート | \`long skirt\` | 足首に近い丈 |
| 膝丈スカート | \`knee-length skirt\` | 膝で止める起点 |
| ミディスカート | \`midi skirt\` | ふくらはぎ付近 |

**プリーツ。膝丈。基本**

\`\`\`text
1 adult woman, adult, white blouse, navy pleated skirt, knee-length skirt,
standing, full body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt, see-through
\`\`\`

形と丈を同じ日に二つずつ置くと、ひだと裾が平均になります。今日の形は一つ、丈は一つです。`,
      },
      {
        title: '形・シルエット別一覧',
        content: `シルエットは、腰から裾への広がり方です。丈は次の節で別に決めます。表の長い句は自然な英語で、公式タグとしては断定しません。

| 日本語 | 書き方 | メモ |
|---|---|---|
| プリーツ | \`pleated skirt\` | ひだ。丈は別に書く |
| フリル | frilled skirt | 自然な英語。裾か腰にひだ飾り |
| フレア | \`flared skirt\` | 裾が大きく広がる |
| Aライン | a-line skirt | 自然な英語。腰からゆるく広がる |
| タイト・ペンシル | pencil skirt | 自然な英語。膝丈で止める |
| マーメイド | mermaid skirt | 自然な英語。膝下から広がる長い形 |
| チューリップ | tulip skirt | 自然な英語。前が重なる丸い裾 |
| サーキュラー | circle skirt | 自然な英語。円形に広がる |
| ティアード | tiered skirt | 自然な英語。段になった裾 |
| ラップ | wrap skirt | 自然な英語。前で重ねる |
| サスペンダー | suspender skirt | 自然な英語。肩ひも。上はブラウス |
| デニム | denim skirt | 自然な英語。丈は膝丈かロング |

**フレア。ロング**

\`\`\`prompt
1 adult woman, adult, cream knit, long flared skirt,
standing, full body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt, pencil skirt
\`\`\`

**ペンシル。膝丈。通勤**

\`\`\`text
1 adult woman, adult, white blouse, navy pencil skirt, knee-length skirt,
standing, full body, office lobby, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt, flared skirt
\`\`\`

フレアと Aラインを同じ強さにすると、裾の広がりが平均になります。今日の形は一つです。`,
      },
      {
        title: '丈別一覧',
        content: `丈は、裾が体のどこで止まるかです。膝丈は \`knee-length skirt\`、ふくらはぎ付近は \`midi skirt\`、足首付近は \`long skirt\` か \`maxi skirt\` です。ミニやマイクロは、ファッションの丈の呼び方として表に置きます。このページのコピーできる場面の作例は、膝丈か、それより長い丈だけです。

| 日本語 | 書き方 | 作例での扱い |
|---|---|---|
| 膝丈 | \`knee-length skirt\` | 起点。通勤と外出 |
| ミディ | \`midi skirt\` | ふくらはぎ。カフェと公園 |
| ロング | \`long skirt\` | 足首に近い |
| マキシ | \`maxi skirt\` | さらに長い |
| ミニ | mini skirt | 丈の用語。場面の作例には使わない |
| マイクロ | micro skirt | 丈の用語。場面の作例には使わない |

**ミディ。公園**

\`\`\`prompt
1 adult woman, adult, white blouse, beige midi skirt,
standing, full body, park, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt, long skirt
\`\`\`

丈の語を二つ残すと、裾の位置が平均になります。今日の丈は一つです。`,
      },
      {
        title: '素材・柄別一覧',
        content: `素材と柄は、形と丈が三枚そろってから一つ足します。素材を二つ、柄を二つ、同じ強さにすると、布がまだらになります。

| 日本語 | 書き方 | メモ |
|---|---|---|
| デニム | denim skirt | 自然な英語。青は一つ |
| レザー | leather skirt | 自然な英語。膝丈かロング |
| シフォン | chiffon skirt | 自然な英語。透けの語は足さない |
| チュール | tulle skirt | 自然な英語。重ねは一つ |
| レース | lace skirt | 自然な英語。柄は裾まで均一にしない |
| サテン | satin skirt | 自然な英語。光沢は弱く |
| ニット | knit skirt | 自然な英語。冬の外出 |
| チェック | plaid skirt | 自然な英語。色は二色まで |
| ギンガム | gingham skirt | 自然な英語。小さな格子 |
| 花柄 | floral skirt | 自然な英語。花は小さく |
| ストライプ | striped skirt | 自然な英語。縦か横を一つ |
| 水玉 | polka dot skirt | 自然な英語。点の大きさは一つ |

**チェック。膝丈のプリーツ**

\`\`\`text
1 adult woman, adult, white blouse, plaid pleated skirt, knee-length skirt,
standing, full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt, floral print
\`\`\`

チェックと花柄を同時に書くと、格子の上に花が乗ります。今日の柄は一つです。`,
      },
      {
        title: 'スカートの動き・しぐさ（成人女性・控えめな作例）',
        content: `動きは一つです。裾を指でつまむは \`skirt hold\`、風で布が流れるは \`wind\` と flowing skirt です。歩くは \`walking\`、回るは twirling と自然な英語です。作例の丈は、膝丈かロングです。裾を大きく持ち上げる語は使いません。

**裾をつまむ。膝丈**

\`\`\`prompt
1 adult woman, adult, white blouse, navy pleated skirt, knee-length skirt,
skirt hold, standing, full body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt
\`\`\`

**風になびく。ロング**

\`\`\`text
1 adult woman, adult, cream knit, long flared skirt,
wind, flowing skirt, standing, full body,
seaside path, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt
\`\`\`

**歩く。ミディ**

\`\`\`prompt
1 adult woman, adult, beige cardigan, midi skirt,
walking, full body, from the side,
city sidewalk, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt, standing
\`\`\`

**ゆっくり回る。ロング**

\`\`\`text
1 adult woman, adult, white blouse, long circle skirt,
twirling, full body, park, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt
\`\`\`

つまむと風を同じ強さにすると、手が布に溶けます。今日の動きは一つです。`,
      },
      {
        title: 'コーデ・シーン別の作例（成人女性）',
        content: `コーデは、上、スカート、靴、場所、の順です。靴の種類は [靴のプロンプト](/guides/shoes-prompt-guide) です。

**プリーツスカートとニット**

\`\`\`text
1 adult woman, adult, cream knit, navy pleated skirt, knee-length skirt,
loafers, standing, full body, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt
\`\`\`

**ロングフレアとカフェ**

\`\`\`prompt
1 adult woman, adult, white blouse, long flared skirt,
sitting on chair, cafe, upper body, looking at viewer,
soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt
\`\`\`

**マーメイドスカートと通勤**

\`\`\`text
1 adult woman, adult, navy jacket, white blouse, mermaid skirt, long skirt,
pumps, standing, full body, office lobby, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt, flared skirt
\`\`\`

**デニムスカートとカジュアル**

\`\`\`prompt
1 adult woman, adult, white t-shirt, denim skirt, knee-length skirt,
sneakers, standing, full body, park path, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt
\`\`\`

**チュールスカートと公園**

\`\`\`text
1 adult woman, adult, pale blue blouse, tulle skirt, midi skirt,
flats, standing, full body, park, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt, see-through
\`\`\`

**ティアードのロング。街**

\`\`\`prompt
1 adult woman, adult, beige cardigan, tiered skirt, long skirt,
ankle boots, walking, full body, city sidewalk, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt
\`\`\`

**ChatGPT・Gemini。スカートだけ変える**

\`\`\`text
成人の女性です。顔と白いブラウスはそのまま残し、下だけを紺の膝丈プリーツスカート（pleated skirt, knee-length skirt）にしてください。adult。丈は膝で止めてください。
\`\`\`

**英語の自然文。ロングフレア**

\`\`\`prompt
Keep the same adult woman and the same cream knit. Change only the skirt to a long flared skirt. She is an adult. Keep the hem near the ankles.
\`\`\`

上とスカートを同じ日に変えると、丈が違って見えても、どちらのせいなのかが残りません。`,
      },
      {
        title: '丈が変わる・プリーツが出ない・柄が崩れるときの直し方',
        content: `丈が短くなるときは、\`knee-length skirt\` か \`long skirt\` をスカートの名詞の直後へ移し、ネガティブに short skirt を残します。ミニの語が正向に残っていないかも見ます。

プリーツが出ないときは、\`pleated skirt\` を人数の近くへ移し、フレアや無地の \`skirt\` だけが残っていないかを見ます。ひだとフレアを同じ強さにすると、ひだが消えます。

柄が崩れるときは、柄を一つに戻します。チェックと花柄を同時に書かないでください。布が透ける語は正向に置きません。

| 症状 | 先にやること | まだ残るとき |
|---|---|---|
| 丈が短い | knee-length か long を前へ | ネガティブに short skirt |
| ひだが消える | pleated skirt を前へ | フレアの語を外す |
| 柄が混ざる | 柄を一つに | 服を無地に戻す |
| 裾が持ち上がる | 動きの語を一つに | skirt hold 以外の持ち上げ語を消す |

**丈を膝で止める**

\`\`\`text
1 adult woman, adult, white blouse, pleated skirt, knee-length skirt,
standing, full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
short skirt, mini skirt
\`\`\`

直す日は、上の服と場所を動かしません。スカートの形か丈か柄の、一つだけを変えます。`,
      },
    ],
    faq: [
      {
        q: 'プリーツスカートは英語のプロンプトで何と書きますか？',
        a: 'pleated skirt です。丈は別に knee-length skirt か long skirt を足します。pleated だけだと、ひだが別の服に移ることがあります。',
      },
      {
        q: 'スカートの丈（膝丈・ロング丈）を正確に指定するコツは？',
        a: '形の直後に丈を一つ書きます。膝丈は knee-length skirt、ロングは long skirt です。丈の語を二つ残すと、裾が平均になります。ネガティブに short skirt を置くと、短くなる失敗を減らせます。',
      },
      {
        q: 'フレアスカートとAラインスカートのプロンプトの違いは？',
        a: 'フレアは flared skirt で、裾が大きく広がります。Aラインは a-line skirt で、腰からゆるく広がる自然な英語です。両方を同じ強さにすると、広がりの量が平均になります。',
      },
      {
        q: 'スカートが風になびく自然な動きを出す英語は？',
        a: 'wind と flowing skirt です。丈は long skirt か knee-length skirt のまま残します。つまむ skirt hold と同じ日に強くしないでください。',
      },
    ],
  },

  'holding-object-prompt-guide': {
    sections: [
      {
        title: '手に持つは英語で？— holding と持ち物タグの基本構文',
        content: `「手に持つ プロンプト」「物を持つ プロンプト」「holding プロンプト」で先に欲しいのは、手が何を持っているかを一つの英語にすることです。指の崩れは [手・指のプロンプト一覧](/guides/hand-finger-prompt-guide) です。手の位置やポーズは [手のポーズのプロンプト](/guides/hand-pose-prompt-guide)、手を伸ばすは [手を伸ばすプロンプト](/guides/reaching-hand-prompt-guide) です。花そのものは [花のプロンプト](/guides/flower-prompt-guide)、雨と傘の天候は [雨のプロンプト](/guides/rain-prompt-guide) です。このページは、物を持つことだけを担当します。

直接の答えです。持つは \`holding\` です。物の名前とつなげて、\`holding phone\`、\`holding book\`、\`holding cup\`、\`holding umbrella\`、\`holding bouquet\`、\`holding bag\` のように書きます。\`holding\` と物の名前を離すと、物が机に置かれやすいです。運ぶ・かかえるは \`carrying\` です。

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。持つ物は一つです。服はブラウス、シャツ、コートのように、腕を覆うものです。

| 日本語 | 英語 | メモ |
|---|---|---|
| 持つ | \`holding\` | 物の名前とつなげる |
| スマホを持つ | \`holding phone\` | 画面の文字は書かせない |
| 本を持つ | \`holding book\` | 開くか閉じるかを一つ |
| カップを持つ | \`holding cup\` | カフェと一緒にしやすい |
| 傘を持つ | \`holding umbrella\` | 天候とセット |
| 花束を持つ | \`holding bouquet\` | 両手の方が安定しやすい |
| バッグを持つ | \`holding bag\` | 肩にかけるなら carrying |
| 運ぶ | \`carrying\` | 大きな荷物。holding と同時に強くしない |

**カップを持つ。基本**

\`\`\`text
1 adult woman, adult, holding cup, white blouse,
upper body, looking at viewer, cafe, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
empty hands, extra fingers
\`\`\`

持つ物を二つ書くと、手が足りなくなります。今日の物は一つです。`,
      },
      {
        title: '持ち物別プロンプト一覧',
        content: `物は、大きく形がはっきりしているほど手が安定します。スマホやペンのような小さい物は、最初は上半身で確認します。表の長い句は自然な英語です。

| 分類 | 持ち物 | 書き方 |
|---|---|---|
| 飲み物 | カップ | \`holding cup\` |
| 飲み物 | マグ | holding mug |
| 飲み物 | コーヒーカップ | holding coffee cup |
| 本・文具 | 本 | \`holding book\` |
| 本・文具 | ノート | holding notebook |
| 本・文具 | ペン | holding pen |
| デバイス | スマホ | \`holding phone\` |
| デバイス | カメラ | holding camera |
| 天候 | 傘 | \`holding umbrella\` |
| 花 | 花束 | \`holding bouquet\` |
| 花 | 一輪 | holding flower |
| バッグ・トレイ | ハンドバッグ | holding handbag |
| バッグ・トレイ | トート | holding tote bag |
| バッグ・トレイ | トレイ | holding tray |
| ボード | サイン | holding sign |
| 食べ物 | サンドイッチ | holding sandwich |
| 食べ物 | アイス | holding ice cream |

**マグ。カフェ**

\`\`\`prompt
1 adult woman, adult, holding mug, cream knit,
upper body, cafe, looking at viewer, indoor light
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
holding cup, extra fingers
\`\`\`

**閉じた本**

\`\`\`text
1 adult man, adult, holding book, closed book, shirt,
upper body, library, looking at viewer, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
open book, extra fingers
\`\`\`

同じ物を別名で二回書かないでください。\`cup\` と \`holding cup\` を両方置くと、カップが増えます。`,
      },
      {
        title: '片手・両手・持ち方の指定',
        content: `持ち方は、物が決まってから一つ足します。片手は holding with one hand、両手は holding with both hands、肩にかけるは carrying over shoulder、しっかり握るは clutching、差し出すは presenting、と自然な英語です。公式タグとしては断定しません。

| 持ち方 | 書き方 | メモ |
|---|---|---|
| 片手 | holding with one hand | もう片方は下ろす |
| 両手 | holding with both hands | カップや花束で安定しやすい |
| 肩にかける | carrying over shoulder | バッグ。holding と同時にしない |
| 握る | clutching | 自然な英語。強く握りすぎない |
| 差し出す | presenting | 見る人へ。物は一つ |

**両手でカップ**

\`\`\`prompt
1 adult woman, adult, holding cup, holding with both hands,
white blouse, upper body, cafe, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
one hand, extra fingers
\`\`\`

**肩にトート**

\`\`\`text
1 adult man, adult, carrying tote bag, carrying over shoulder,
coat, standing, full body, street, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
holding bag, extra arms
\`\`\`

片手と両手を同じ強さにすると、腕が増えます。今日の持ち方は一つです。もう片方の手は、体の横に下ろす、と短く書きます。`,
      },
      {
        title: '場面別の作例（成人）',
        content: `場面は一つ、物は一つです。手が崩れたら、場面を足す前に物を大きいものへ戻します。

**カフェでマグカップを持つ成人女性**

\`\`\`text
1 adult woman, adult, holding mug, holding with both hands,
cream knit, upper body, cafe, looking at viewer, indoor light
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
empty hands, extra fingers
\`\`\`

**スマホを見る成人男性**

\`\`\`prompt
1 adult man, adult, holding phone, looking at phone,
shirt, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
text, extra fingers, fused fingers
\`\`\`

**雨の日に傘を持つ**

\`\`\`text
1 adult woman, adult, holding umbrella, coat,
standing, full body, rainy street, overcast
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra arms, extra fingers
\`\`\`

**本を抱える**

\`\`\`prompt
1 adult woman, adult, holding book, closed book, clutching,
cardigan, upper body, library aisle, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
open book, extra fingers
\`\`\`

**花束を両手で持つ**

\`\`\`text
1 adult woman, adult, holding bouquet, holding with both hands,
white blouse, long skirt, standing, full body,
looking at viewer, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra fingers, fused fingers
\`\`\`

**カメラを構える**

\`\`\`prompt
1 adult man, adult, holding camera, looking through camera,
jacket, upper body, park, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra fingers, extra arms
\`\`\`

**ChatGPT・Gemini。手にカップだけ足す**

\`\`\`text
成人の女性です。顔と白いブラウスはそのまま残し、両手でマグカップを持たせてください。物は一つです。adult。指は五本のままにしてください。
\`\`\`

**英語の自然文。傘**

\`\`\`prompt
Keep the same adult man, the same coat, and the same rainy street. Add one umbrella held in one hand. The other hand stays at his side. He is an adult.
\`\`\`

物と場面を同じ日に二つずつ変えると、手が崩れた原因がスマホなのか雨なのかが残りません。`,
      },
      {
        title: '持つ物が消える・手と物が溶ける・指が増えるときの直し方',
        content: `物が消えるときは、\`holding\` と物の名前が離れていないかを見ます。\`holding book\` のように一つに戻します。物の名前だけが残っていると、本は机に置かれます。

手と物が溶けるときは、構図を \`upper body\` に戻し、物を大きくします。重みは \`(holding book:1.2)\` のように、持つ句を一つだけ上げます。括弧を文字として残すモデルでは \`\\(holding book:1.2\\)\` と書きます。

指が増えるときは、持つ物を一つに減らし、もう片方の手を下ろします。ネガティブに extra fingers と fused fingers を残します。手の形の全体は [手・指のプロンプト一覧](/guides/hand-finger-prompt-guide) です。

| 症状 | 先にやること | まだ残るとき |
|---|---|---|
| 物が消える | holding + 物を一つに | 物の単独タグを消す |
| 物が増える | 別名の重複を消す | 物は一回だけ書く |
| 手と物が溶ける | upper body に戻す | 重みを 1.2 一つ |
| 指が増える | 物を一つ、片手 | ネガティブに extra fingers |
| 手が三本 | 二つ目の動作を外す | もう片方は下ろす |

**溶けを止める。本は閉じる**

\`\`\`text
1 adult woman, adult, holding book, closed book,
coat, upper body, library, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
open book, extra fingers, fused fingers, empty hands
\`\`\`

直す日は、服と背景を動かしません。持つ物か持ち方の、一つだけを変えます。`,
      },
    ],
    faq: [
      {
        q: '手に持つ・物を持つは英語プロンプトで何と書きますか？',
        a: 'holding に物の名前をつなげます。スマホは holding phone、本は holding book、傘は holding umbrella です。holding と物を離すと、物が手から外れやすいです。',
      },
      {
        q: '両手で持つ・片手で持つを指定する英語は？',
        a: '両手は holding with both hands、片手は holding with one hand と自然な英語です。公式タグとしては断定しません。効きが弱いときは、持つ物を一つに戻してください。',
      },
      {
        q: '持たせたい小物（スマホや本）が消えたり崩れたりするときの対策は？',
        a: 'holding と物を一つにつなげ、物は一つにします。構図は upper body から始め、ネガティブに extra fingers と fused fingers を入れます。本は開くか閉じるかを一つにしてください。',
      },
      {
        q: 'holding と carrying はどう使い分けますか？',
        a: '手の中に収まる物は holding です。肩にかけるバッグや、腕でかかえる荷物は carrying です。同じ物に両方を同じ強さで書くと、持ち方が平均になります。',
      },
    ],
  },
}
