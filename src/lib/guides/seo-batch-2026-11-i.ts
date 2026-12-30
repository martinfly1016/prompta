/**
 * Seventeenth SEO batch (2026-11-14): flowers, hats, animals and pets,
 * logos, and icons.
 * Rendered by the existing /guides/[slug] section + table + code-block parser.
 * Adult, safe-for-work only. No example images are invented here.
 * monthlySearchVolume is 0 in GUIDES — these seeds have no published Semrush volume.
 * Tool wording is limited to official pages checked 2026-11-14.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_17_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'flower-prompt-guide': {
    sections: [
      {
        title: '花は主題か、飾りか、背景かを分ける',
        content: `「花 プロンプト」「背景 花 プロンプト」「髪飾り 花 プロンプト」で探しているのは、花そのものを描く語と、うしろに置く語と、大人の髪や手元に一点だけ乗せる語です。検索では、髪飾りの花、藤、頭に花、背景の花、一輪、梅、たくさんの花、蓮が一緒に出ます。花束、花畑、接写、舞う花びら、花のアーチ、水彩、押し花、植物図、写真のように撮った花も、同じ依頼の中に入ります。

このページは、花が主題のときと、花が髪や手元のアクセントのときを担当します。山や海や街が主役の景色は [風景のプロンプト](/guides/landscape-prompt-guide) です。人物のうしろに場所を短く置くときは [背景プロンプト](/guides/background-prompt-guide) です。髪に一点だけ乗せる花の種類は [髪飾りのプロンプト](/guides/hair-accessory-prompt-guide) です。役割は一行で分けます。景色のページは地形、背景のページは人物のうしろ、このページは花です。髪の長さと結びは [髪型プロンプト](/guides/hairstyle-prompt-guide)、ネックレスや簪の素材は [アクセサリープロンプト](/guides/accessory-prompt-guide)、塗りの媒体の全体は [画風プロンプト](/guides/art-style-prompt-guide)、着物の袖と帯は [着物プロンプト](/guides/kimono-prompt-guide) です。花を水彩にする媒体の細目は [水彩のプロンプト](/guides/watercolor-prompt-guide) です。このページは、花の種類を担当します。

花だけの枚には人数を書きません。人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、カーディガン、シャツ、ロングスカート、着物のように、閉じて丈のある日常着です。実在の人物、作品名、作者名は書きません。

2026年11月時点の書き方です。モデルとバージョンによって、同じ語の効きは違います。表で自然な英語と書いた句は、公式タグとしては断定しません。効かなければ、近い短い語に一つだけ入れ替えます。モデルの配布ページに推奨の書き方があれば、それを優先してください。

重みは目安です。\`(rose:1.2)\` のように、1.1 から 1.3 のあいだで一つだけ上げます。括弧を文字として残すモデルでは \`\\(rose:1.2\\)\` と書きます。NovelAI の強調は \`{rose}\` と \`[rose]\` で、この丸括弧とは別です。記号の意味は [プロンプトの記号の意味](/guides/prompt-symbols-guide) です。LoRA を足すときは、プロンプト末尾の \`<lora:名前:0.6>\` だけにし、説明の文の途中には混ぜません。横長の花畑は、文末の \`--ar\` を置けるツールに限って使います。

一枚につき、花の種類を一つ、置き場所を一つ、画風を一つです。桜と藤と蓮を同じ強さにすると、花びらの形が平均になります。比較は、光と背景を固定して、花の名詞だけを差し替えます。

花束の種類・包み・持つ動作の英語と作例は → [花束プロンプト一覧](/guides/bouquet-prompt-guide)`,
      },
      {
        title: '花の名前',
        content: `名前は、花びらの付き方で分けます。色を先に強くすると、赤い面だけが残って、何の花か分からなくなります。種類が三枚同じに見えてから、色を一つ足してください。

| 花 | 書き方 | 形の手がかり |
|---|---|---|
| 桜 | \`cherry blossoms\` | 枝に付く小さな五弁。春 |
| 藤 | \`wisteria\` | 上から垂れる房。棚と一緒にしやすい |
| 梅 | \`plum blossoms\` | 枝にまばらな花。冬の終わりから春 |
| 蓮 | \`lotus\` | 水面とセットにすると形が残る |
| 薔薇 | \`rose\` | 一輪の確認に向く |
| 向日葵 | \`sunflower\` | 大きな一輪。畑にすると数が多い |
| 百合 | \`lily\` | 先の開いた花。一本から |
| 紫陽花 | \`hydrangea\` | 丸い房。梅雨の頃 |
| チューリップ | \`tulip\` | 杯のような一輪 |
| 秋桜 | \`cosmos\` | 細い茎と疎らな花。秋 |

藤は、垂れる房を書かないと、直立した紫の花に寄ることがあります。\`hanging flower clusters\` は自然な英語です。公式タグとしては断定しません。棚が要る枚では wisteria trellis を自然な英語で一つ足し、花畑の語は入れません。蓮は、葉が主役になると花が小さくなります。花を見せる枚では \`lotus\` を先に、葉は one lotus leaf と自然な英語で一つまでです。

**一輪の薔薇。接写**

\`\`\`
single rose, one flower, centered, soft daylight,
macro photo, simple background, no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra flowers, text
\`\`\`

**垂れる藤。棚は一つ**

\`\`\`
wisteria, hanging flower clusters, wisteria trellis,
spring daylight, garden path, no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, cherry blossoms, text
\`\`\`

桜が混ざる藤は、桜の語が古いファイルから残っています。正向から消して、ネガティブに \`cherry blossoms\` を残します。梅と桜も同時に強くしません。枝の太さと、花の密度が平均になります。季節をまたぐ花は、ファイルを分けてください。

接写で花びらの枚数は書きません。枚数を書くと、中心にもう一輪出ることがあります。見たいのは、外縁が分かれていることです。外縁が一塊のままなら、種類を一つに戻し、光は柔らかい一方向だけにします。光を左右から同時に書くと、影がもう一枚の花びらに見えます。影は、形が分かれてから一つ足します。

藤の房が短く横へ広がるときは、垂れる語を名前の直後へ移し、棚は残します。棚を消して房だけにすると、花が空中の束になります。束が目的の枚は、花束のファイルです。蓮の葉が画面を埋めるときは、葉を一つに減らし、花の名前を先頭へ戻します。葉を全部消すと、蓮が杯だけに見えることがあります。一枚だけ残してください。

梅と桜を隣の枝で見比べるときは、枝の太さと、無地の背景を固定します。庭のままだと、地面の色が花の色に混ざります。無地で三枚ずつそろってから、庭をどちらか一方の枝にだけ戻します。両方へ同じ日に庭を足すと、景色が同じになって、花の差が残りません。色を替える日は、名前のファイルをコピーして、色を一つだけ足します。薔薇の赤を白に替える日に、種類まで百合にしないでください。白が背景に溶けるときは、背景を薄い灰色の一色にします。灰色を柄にすると、縁が柄に吸われます。`,
      },
      {
        title: '一輪、花束、花畑、接写',
        content: `数は、絵の種類です。一輪、束、畑、接写を同じ強さにすると、画面の端に花が増え、中央の形が溶けます。

一輪は single flower と \`one flower\` です。自然な英語と、数の語をセットで一つずつです。花束は \`bouquet\` です。人が持たない静物なら、花瓶を一つ置きます。花畑は \`flower field\` です。接写は \`macro photo\` です。接写の枚に畑の語を残すと、ピントの外に花が増えて、一輪の輪郭が消えます。

| 数と距離 | 書き方 | 一緒にしないもの |
|---|---|---|
| 一輪 | single flower, \`one flower\` | 畑 |
| 花束 | \`bouquet\` | 二種類以上の花 |
| 花瓶 | \`vase\` | 人の手 |
| 花畑 | \`flower field\` | 接写 |
| 接写 | \`macro photo\` | 遠い景色 |

**花瓶の花束。人なし**

\`\`\`
bouquet of tulips, one color, glass vase,
table, soft window light, still life, no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra hands, text
\`\`\`

**秋桜の畑。遠くの花**

\`\`\`
cosmos flower field, thin stems, late afternoon,
soft daylight, landscape, no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, macro photo, text
\`\`\`

花瓶に手を足すと、指が茎と溶けます。持つ枚は、次の節の人物用にファイルを分け、この静物からは \`vase\` を残したまま人の語を入れません。畑で一輪だけを大きくしたいときは、畑の語を消して接写に切り替えます。両方を残したまま重みを上げると、巨大な花のうしろにまた畑が広がります。

数を変える実験は、花の名前を固定します。チューリップの一輪が三枚そろってから、そのファイルをコピーして花束にします。コピーせずに同じ文へ花束の語を足すと、一輪の戻り先が消えます。畑にするときも、花束のファイルからではなく、一輪のファイルからコピーします。花束の本数を畑へ持ち込むと、束が地面に並んだ絵になります。本数は、畑のファイルには書きません。疎らにしたい秋桜は、密度の語を足す前に、茎が三枚続いて見えているかを確認します。茎が無い枚に密度を足すと、色の点が増えるだけです。`,
      },
      {
        title: '背景の花、舞う花びら、花のアーチ',
        content: `背景としての花は、人物のうしろの層です。花が顔より前に出る枚は、主題が花に戻っています。顔を残すなら、花の語を後ろへ下げ、種類は一つにしてください。場所の名詞そのものは背景のページ、地形が主役なら風景のページです。ここでは、花の層だけを足します。

舞う花びらは falling petals と自然な英語です。公式タグとしては断定しません。種類を書かないと、桜に寄ることが多いです。梅なら \`plum blossoms\` を花びらの前に残します。花のアーチは flower arch と自然な英語です。アーチと畑を同じ強さにすると、門の形が花の帯に溶けます。

**舞う梅の花びら。人物のうしろ**

\`\`\`
1 adult woman, adult, white blouse, cardigan, long skirt,
upper body, plum blossoms, falling petals,
soft daylight, simple garden, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cherry blossoms, extra flowers on face, text
\`\`\`

**花のアーチ。種類は一つ**

\`\`\`
flower arch of roses, one color, garden path,
soft daylight, no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, flower field, text
\`\`\`

花びらが顔に張り付くときは、falling petals を弱めるか、外します。顔の上の花は、髪飾りの節で別に書きます。背景の花びらと、髪の花を同じ強さにすると、どちらが飾りの花かが残りません。アーチの下に人を置く枚は、アーチのファイルをコピーしてから \`1 adult woman, adult\` を足し、花の種類は増やしません。`,
      },
      {
        title: '髪飾り、花冠、花束を持つ大人',
        content: `頭の花と、手の花束は別の絵です。両方を同じ強さにすると、花が頭と手の両方に出て、数が増えます。髪の長さは髪型のページ、帯や袖は着物のページ、金属の髪留めはアクセサリーのページです。この節は、花の飾りだけです。

髪の花は \`hair flower\` です。花冠は \`flower crown\` です。どちらも自然な英語として置き、公式タグとしては断定しません。花冠が目まで下がるときは、crown の語を弱め、\`upper body\` で顔の領域を残します。持つ花束は \`holding a bouquet\` と、片手です。もう一方の手の仕事は書きません。

**梅の花の髪飾り。着物**

\`\`\`
1 adult woman, adult, plum blossoms, hair flower,
black hair, hair up, kimono, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
flower crown, bouquet, extra flowers, text
\`\`\`

**片手の花束**

\`\`\`
1 adult man, adult, holding a bouquet, one hand, tulips,
shirt, cardigan, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hands, extra fingers, hair flower, text
\`\`\`

花冠を足す枚は、髪飾りのファイルをコピーしてから \`flower crown\` に替えます。\`hair flower\` を残したまま冠を足すと、頭の上に花が二段になります。着物の枚で洋装のブラウスが残っていると、袖が平均の形になります。コピー元の服の語は、消してから生成してください。指が増えるときは、花の種類を増やさず、持つ手を片手のままに戻します。`,
      },
      {
        title: '水彩、押し花、植物図、写真と季節',
        content: `画風は一つです。水彩と写真と線画を同じ強さにすると、花びらの半分だけが別の媒体になります。媒体の名前の全体は画風のページです。ここでは、花に付けるときに衝突しやすい四つだけを分けます。

水彩は \`watercolor\` です。押し花は pressed flower と自然な英語です。植物図は botanical illustration と自然な英語です。写真は \`photorealistic\` と \`macro photo\` です。押し花と植物図は、紙の上の平面です。庭の語を残すと、紙と地面が重なります。図に文字のラベルを書かせると、崩れた字が余白を埋めます。名前はプロンプトの外で覚えておきます。

| 媒体 | 書き方 | 背景 |
|---|---|---|
| 水彩 | \`watercolor\` | 紙の白。庭は消す |
| 押し花 | pressed flower | 自然な英語。平面 |
| 植物図 | botanical illustration | 自然な英語。文字は入れない |
| 写真 | \`photorealistic\` | 光を一つ |

季節は、花の名前に付いてきます。梅は冬の終わりから春、桜と藤は春、紫陽花と向日葵と蓮は夏に寄ります。秋桜は秋です。季節の語を花と矛盾させると、雪の桜や、紅葉した蓮になります。矛盾させたい枚以外は、季節の名詞は花に任せ、天候は一つだけ足します。

**紙の上の植物図**

\`\`\`
botanical illustration, one lily, fine line,
plain paper background, no people, no text, no labels
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, photorealistic, text
\`\`\`

**水彩の蓮。水面は描かない**

\`\`\`
watercolor, single lotus, soft edges, paper texture,
white background, no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, pond, text
\`\`\`

写真に戻った水彩は、\`photorealistic\` が正向に残っています。消してから、ネガティブに移します。押し花が立体に戻るときも、庭と光の語を外し、平面の紙だけにします。季節の実験は、同じ花のファイルをコピーして、天候の語を一つだけ替えてください。花の名前と天候を同じ日に動かすと、どちらが色を変えたのかが残りません。`,
      },
      {
        title: '花びらが溶ける、花が多すぎる',
        content: `花びらが一塊になるのは、種類が複数残っているか、数が主題より先に強いときです。最初に、正向の花の名詞を数えます。二つあれば、今日の一種類以外を消します。消した名前は、ネガティブに一つだけ残します。全部をネガティブに書くと、花そのものまで弱くなります。

多すぎる花は、\`flower field\` や many flowers が、一輪のファイルに残っている状態です。many flowers は自然な英語です。一輪が目的なら、その語を消して single flower を名詞の直後へ移します。畑が目的なら、接写と \`macro photo\` を消します。目的と反対の語が残ったまま重みを上げると、溶けた花が大きくなるだけです。

重みは、形が見えてから 1.1 から 1.3 の目安で一つです。最初から上げると、色の面が太くなって、花びらの切れ目が消えます。モデルの配布ページに推奨値があれば、それを優先してください。

**一輪に戻す起点**

\`\`\`
single flower, one rose, centered,
soft daylight, simple background, no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra flowers, flower field, text
\`\`\`

人が混ざる花だけの枚は、古い人物の行が残っています。人数のタグを消し、ネガティブに person, people を残します。逆に、髪飾りの枚で花だけになるときは、\`1 adult woman, adult\` が後ろへ落ちています。人数を先頭に戻し、花の語は髪の直後に一つだけ置いてください。

顔に花が張り付く枚は、背景の花びらが強すぎます。falling petals を外し、髪の \`hair flower\` だけを残して一枚見ます。それでも顔に乗るなら、花の重みを戻し、背景を無地にします。無地で飾りの位置が決まってから、庭を弱く戻してください。`,
      },
      {
        title: '自然文で頼み、種類のファイルを残す',
        content: `ChatGPT や Gemini、FLUX のように文で頼むときは、タグの列をそのまま貼りません。種類、数、置き場所、媒体を、短い文で一つずつ書きます。プロンプトの最後に「作成して」と付けるのは、Gemini の公式ヘルプが挙げるヒントです。画面の名前は、バージョンによって違うことがあります。最新の情報は公式ヘルプを確認してください。

**自然文。一輪の蓮**

\`\`\`
一輪の蓮だけを、静かな水面に描いてください。
朝の柔らかい光、写真のような接写、人は描かない、文字は入れない。
作成して。
Negative: ${NEGATIVE_BODY}, ${NEGATIVE_AGE}, person, people, extra flowers, text
\`\`\`

文が通ったあとは、効いた名詞だけをタグに訳して、別のファイルに残します。訳すときに種類を増やさないでください。自然文の「春らしい花」は、タグでは桜か梅かの一方にします。

保存する名前は、種類と役割が分かるものにします。薔薇の接写、藤の棚、秋桜の畑、梅の髪飾り、チューリップの花束、です。役割の違うファイルを一つの文に結合すると、頭と畑と瓶が同じ画面に出ます。今日のファイルが、一輪なのか、背景なのか、髪飾りなのかを、生成の前に声に出して確認してください。

隣のページへ渡すときも、花の名詞は一つだけ持っていきます。風景のページでは、その花を景色の層として弱く足します。背景のページでは、人物のうしろの一語にします。髪型のページでは、長さと結びを先に固定し、花は戻ってから足します。三ページ分のタグを同じ日にコピーしないでください。先頭の種類が後ろへ押し出されて、また平均の花に戻ります。

比較の日は、光と背景の行を固定したメモを先に書きます。メモに無い語が出力に出たら、古いファイルから残った語です。薔薇の接写で藤の房が出たら、藤の語を消して、ネガティブに一つだけ残します。逆に、藤の棚で薔薇の塊が出たら、薔薇の語を消します。消したあとに形が平均の花へ戻るときは、今日の名前が後ろに落ちています。人数が無い枚では名前を先頭へ、人がいる枚では髪か手の直後へ戻してください。

花束の静物と、人が持つ花束は、同じ花束でもファイルが違います。静物は花瓶、持つ枚は片手です。静物に手を足して指を直そうとすると、瓶の縁が指になります。持つ枚に花瓶を残すと、手が瓶と花の両方を持とうとして増えます。どちらを残すかを先に決めて、もう一方の名詞を消します。

髪飾りの実験で、帯の形まで同時に変えないでください。帯は着物のページの語です。このページでは、花が髪のどこに付くかだけを見ます。帯が細いリボンに戻った枚は、花の失敗ではなく、服の語が古い洋装のままです。服を消してから花の位置を見ます。位置が良ければ、その枚をコピーして、着物の帯を一つだけ戻します。

背景の花びらが多すぎる枚は、舞う花びらを外したコピーを先に保存します。そのコピーで顔と髪飾りが見えてから、花びらを弱く戻します。戻したときに顔が隠れたら、その枝は捨て、無地の枚を正とします。畑の枚で空が消えたときは、花の重みが地面を埋めています。重みを戻して、空の語を一つだけ足します。空を先に強くすると、花が細くなって、種類が分からなくなります。

季節をまたいだ失敗は、雪と桜、紅葉と蓮のように、矛盾する名詞が一行に残った状態です。残す季節を一つ決めて、もう一方をネガティブにします。両方を弱く残すと、季節が平均の緑になります。平均の緑に色を足しても、花の名前は戻りません。名前を先に戻してください。

次の日にファイルを開いたら、先頭の三語を声に出します。種類、数、媒体です。三語が今日の目的と違っていたら、生成せずにファイルを選び直します。目的と違うファイルへ語を足すと、昨日の花びらが今日の髪飾りに混ざります。一輪の成功例は、畑の成功例の上に置きません。置き場所が違う絵は、成功であっても、同じフォルダの先頭にはしないでください。`,
      },
    ],
    faq: [
      {
        q: '指定した花が桜になります',
        a: '正向に桜の語が残っていないかを見て、今日の花の名前を先頭近くへ移します。藤なら、垂れる房を一つ足します。桜の語はネガティブに残し、種類は一つにしてください。',
      },
      {
        q: '花びらが一塊になります',
        a: '花の名前が二つ以上残っていないかを先に数えます。一つに減らしてから、重みは 1.1 から 1.3 の目安で一つだけです。色を先に強くすると、形より色面が残ります。',
      },
      {
        q: '花が多すぎます',
        a: '一輪が目的なら flower field や many flowers を消します。畑が目的なら接写の語を消します。反対の語を残したまま重みを上げないでください。',
      },
      {
        q: '髪飾りが背景の花に負けます',
        a: '背景を無地に戻し、hair flower を人数の直後へ一つだけ置きます。舞う花びらと髪の花は、同時に強くしません。',
      },
      {
        q: '花束を持つと指が増えます',
        a: '手は片手、花の種類は一つです。花瓶の静物と、人が持つ枚はファイルを分けます。指の崩れが残るときは、花を増やさず手の仕事を一つに戻します。',
      },
      {
        q: '水彩が写真に戻ります',
        a: 'photorealistic が正向に残っていないかを見て、消してからネガティブへ移します。庭と接写の語も、紙の絵からは外してください。',
      },
    ],
  },

  'hat-prompt-guide': {
    sections: [
      {
        title: '帽子は種類を一つ、かぶり方を一つ',
        content: `「帽子 プロンプト」「帽子 プロンプト 種類」で探しているのは、形の名前と、かぶり方と、髪との境目です。検索では、種類、サンタ帽、魔法使いの帽子、三角帽子、小さい帽子、海賊の帽子、つばの広い帽子、AI で帽子を描く、が一緒に出ます。ベレー、キャップ、ニット、手に持つ、後ろ向き、目深、も同じ依頼の中に入ります。

このページは、頭に乗る帽子だけを担当します。ネックレスや指輪は [アクセサリープロンプト](/guides/accessory-prompt-guide)、ティアラと花冠は [髪飾りのプロンプト](/guides/hair-accessory-prompt-guide)、ローブと杖の全体は [ファンタジー衣装プロンプト](/guides/fantasy-outfit-prompt-guide)、フード付きの布は [マント・ローブのプロンプト](/guides/robe-cape-prompt-guide)、赤い季節の衣装は [クリスマスプロンプト](/guides/christmas-prompt-guide)、コートやマフラーは [雪・冬のプロンプト](/guides/snow-winter-prompt-guide)、長い外着の形は [コートのプロンプト](/guides/coat-prompt-guide)、服の種類は [服装プロンプト一覧](/guides/clothing-prompt-guide)、フレームの形は [眼鏡・メガネのプロンプト](/guides/glasses-prompt-guide) です。

人は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、カーディガン、シャツ、コート、ロングスカートのように閉じた日常着です。園や学びの場のかぶりもの、記章の付いた制式の帽は書きません。実在の組織の印、作品名、作者名も書きません。

2026年12月時点の書き方です。長い句は自然な英語で、公式タグとしては断定しません。モデルの配布ページに推奨があれば、それを優先してください。バージョンによって表示名や仕様が違うことがあります。

重みは目安です。\`(beret:1.2)\` のように 1.1 から 1.3 で一つだけ上げます。文字として残すときは \`\\(beret:1.2\\)\` です。NovelAI は \`{beret}\` と \`[beret]\` です。記号は [プロンプトの記号の意味](/guides/prompt-symbols-guide) です。LoRA は末尾の \`<lora:名前:0.6>\` だけにします。横長は文末の \`--ar\` を置けるツールだけです。

一枚につき、帽子を一つ、かぶり方を一つ、色を一つです。魔女帽とキャップを同じ強さにすると、つばの形が平均になります。比較は、顔と服と背景を固定して、帽子の名詞だけを差し替えます。`,
      },
      {
        title: '欲しい帽子から探す：よく使われる帽子と動き',
        content: `種類の長い表の前に、よく使う帽子と動きだけを置きます。下の節の意味は変えません。今日の帽子は一つ、動きも一つです。

| 欲しい帽子や動き | まず書く英語 | メモ |
|---|---|---|
| ニット帽 | \`beanie\` | 冬の編み帽。knit hat は自然な英語 |
| ベレー帽 | \`beret\` | つばの無い柔らかい円 |
| キャップ | \`baseball cap\` | 前にだけつば |
| キャスケット | \`newsboy cap\` | 丸い山。キャップと同時に強くしない |
| 麦わら帽子 | \`straw hat\` | 夏の屋外 |
| 帽子を押さえる | adjusting hat | 自然な英語。風の日 |
| 帽子を脱ぐ | removing hat | 自然な英語。頭の上の語は弱める |
| 手に持つ | \`holding hat\` | かぶる語は消す |

動きの細目と作例は、うしろの「帽子を使ったポーズ」です。ニットとベレーの追加の作例も、その前後の節に置きます。`,
      },
      {
        title: '帽子の種類と英語の一覧',
        content: `帽子の種類は、場面でグループに分けます。色は、輪郭が三枚同じに見えてから、形の名前とセットで一つ足します。\`navy hat\` ではなく、\`navy baseball cap\` のように形まで書いてください。最初の一手の \`hat\` だけだと、形が平均になります。今日の種類は一つです。2026年12月時点の確認です。モデルによって効き方が違います。

検索の三角帽子は、二つの形に分かれます。つばを三方へ折った帽は \`tricorne\` です。先の尖った円錐は、魔女なら \`witch hat\`、魔法使いなら \`wizard hat\`、祝いの小さな円錐なら \`party hat\` です。二つを同じ強さにすると、先が折れた中間の形になります。旗や骨の印は書きません。

記章、実在の組織、警察や軍の帽、学びの場の帽は書きません。表のバッククォートは、Danbooru の wiki にページがあるタグです。自然な英語と書いた行は、同名のタグとしては使いません。

### カジュアル

前につばのある帽、下向きのつばが一周する帽、短い山の帽です。かぶり方の後ろ向きは、次の節で一つだけ足します。

| 名前 | 書き方 | メモ |
|---|---|---|
| ベースボールキャップ | \`baseball cap\` | 前にだけつば |
| バケットハット | \`bucket hat\` | 下向きのつばが一周 |
| キャスケット | \`newsboy cap\` | wiki の別名にキャスケット |
| ハンチング | \`flat cap\` | wiki の別名にハンチング帽。キャスケットと同時に強くしない |
| サンバイザー | \`visor cap\` | 頭の天が開いたつば。sun visor は自然な英語で、タグ名とは違う |
| スナップバック | snapback cap | 自然な英語。平らなつばと、後ろの留め |
| トラッカー | trucker cap | 自然な英語。前が固く、後ろが網 |

### クラシック

山の形で分けます。小さい帽子は、普通の高さの帽と同時に強くしません。

| 名前 | 書き方 | メモ |
|---|---|---|
| 中折れ帽 | \`fedora\` | 山を一つ押さえた形 |
| シルクハット | \`top hat\` | 高い筒。\`mini hat\` と同時に強くしない |
| 山高帽 | \`bowler hat\` | 丸い山と、狭いつば |
| クロッシェ | \`cloche hat\` | 鐘に近い形 |
| ベレー帽 | \`beret\` | 柔らかい円 |
| 小さい帽子 | \`mini hat\` | 髪飾りに溶けやすい。普通の大きさで安定してから |

### 夏

麦わらと、顔の上に影を作るつばです。麦わらと毛糸は同時に強くしません。

| 名前 | 書き方 | メモ |
|---|---|---|
| 麦わら帽子 | \`straw hat\` | 夏の屋外 |
| つば広・日よけ | \`sun hat\` | wiki の別名につば広帽子。wide brim hat は自然な英語 |
| カンカン帽 | \`boater hat\` | 平らな山と、平らなつば |
| パナマ | panama hat | 自然な英語。軽い麦わら |
| テンガロン | \`cowboy hat\` | つばの両端が反りやすい |

### 冬

頭に沿う編み帽と、耳を覆う帽です。コートとマフラーの全体は [雪・冬のプロンプト](/guides/snow-winter-prompt-guide) です。この表は帽子だけです。

| 名前 | 書き方 | メモ |
|---|---|---|
| ニット帽 | \`beanie\` | 頭に沿う編み帽。knit beanie は自然な英語で、タグ名とは違う |
| ボンボン付き | \`pom pom beanie\` | 頂に一つ。\`santa hat\` と同時に強くしない |
| 耳当て付き | \`earflap beanie\` | 横に耳当て。earflap hat は自然な英語 |
| 毛皮の帽 | \`fur hat\` | 毛の塊。記章は書かない。ニットと同時に強くしない |
| 目出し帽 | \`balaclava\` | 防寒だけ。口と目は見える。顔を隠して誰か分からなくする書き方にはしない |

### イベント・ファンタジー

一枚につき帽子は一つです。サンタ帽の衣装の全体は [クリスマスのプロンプト](/guides/christmas-prompt-guide)、ローブと杖の全体は [ファンタジー衣装プロンプト](/guides/fantasy-outfit-prompt-guide) です。メイドの頭飾りは帽子ではないので、[メイド服のプロンプト](/guides/maid-outfit-prompt-guide) に分けます。

| 名前 | 書き方 | メモ |
|---|---|---|
| サンタ帽 | \`santa hat\` | 先が折れないかだけを、このページで見る |
| 魔女帽子 | \`witch hat\` | 尖った先と、広いつば |
| 魔法使いの帽子 | \`wizard hat\` | 柔らかい円錐。魔女帽と同時に強くしない |
| 三角帽子 | \`tricorne\` | 円錐ではない。旗や骨の印は書かない |
| 祝いの円錐 | \`party hat\` | 小さな円錐。\`tricorne\` とは別 |
| ティアラ | \`tiara\` | 頭の飾り。種類は [髪飾りのプロンプト](/guides/hair-accessory-prompt-guide) |
| 王冠 | \`crown\` | アクセサリー。帽子と同時に強くしない |

### 仕事の帽子（記章・実在組織なし）

厨房と、工事現場の成人だけです。印、文字、実在の組織の名前は書きません。警察、軍、学びの場の帽は書きません。

| 名前 | 書き方 | メモ |
|---|---|---|
| コック帽 | \`chef hat\` | 厨房の成人。印は書かない |
| 工事のヘルメット | \`hard hat\` | 作業用。文字と印は書かない。作品のキャラクター名は書かない |
| 印の無い仕事帽 | plain peaked cap, no badge | 自然な英語。\`peaked cap\` は制式の帽に寄るので使わない |

### 和の被り物

笠は、着物と一緒に置く日だけ [着物プロンプト](/guides/kimono-prompt-guide) から服を一つ借ります。この表では、被り物の名前だけを見ます。陣笠のような武具の帽は書きません。

| 名前 | 書き方 | メモ |
|---|---|---|
| 笠 | \`rice hat\` | 円錐に近い被り物の総称に近いタグ |
| 編み笠 | \`ajirogasa\` | 竹や藤。\`rice hat\` と同時に強くしない |
| 三度笠 | \`sandogasa\` | 縁が下がる丸い麦わら |
| 頭巾 | \`hood\` | wiki の別名に頭巾。コートのフードと同じ語 |
| 円錐の笠を文で書く | straw conical hat | 自然な英語。タグに頼らない日 |

頭巾は \`hood\` です。コートに付いたフードと、和の布の頭巾は、同じ語に寄ります。和服の枚では、現代のフード付きコートの語を消します。帽子と \`hood\` を同じ強さにすると、頭の上に布が二枚乗って、顔が隠れます。フードの枚では帽子の名詞を消し、帽子の枚では \`hood\` を消します。

### 動物モチーフの被り物

被り物です。頭から生えた耳ではありません。\`animal ears\` は、この表では使いません。

| 名前 | 書き方 | メモ |
|---|---|---|
| 動物の帽子 | \`animal hat\` | 動物の頭に似せた被り物 |
| 猫の帽子 | \`cat hat\` | 猫の耳、または猫の頭の形。\`animal hat\` と同時に強くしない |
| 動物の耳の帽を文で書く | animal ear hat | 自然な英語。タグ名は上の二つ |
| 猫耳のニットを文で書く | cat ear beanie | 自然な英語。\`cat hat\` と \`beanie\` を同じ強さにしない |

### 夏・冬・普段着のコピペ

種類が違うので、ファイルを三つに分けます。麦わらのリボンは素材の節です。この三枚は、形と場面だけを見ます。

**麦わら帽子。夏の公園**

\`\`\`
1 adult woman, adult, straw hat, white blouse, long skirt,
standing, full body, summer park, trees, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
beanie, extra hats, text
\`\`\`

**ボンボン付きのニット帽。雪の道**

\`\`\`
1 adult man, adult, pom pom beanie, winter coat, scarf, long trousers,
standing, full body, snowy street, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, santa hat, straw hat, text
\`\`\`

**キャスケット。普段着**

\`\`\`
1 adult woman, adult, newsboy cap, cardigan, long skirt,
standing, full body, city sidewalk, daytime, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
baseball cap, extra hats, text
\`\`\`

夏の枚に毛糸が残るときは、\`beanie\` を正向から消します。雪の枚に麦わらが残るときは、\`straw hat\` を消します。キャスケットがキャップになるときは、\`baseball cap\` が残っています。\`newsboy cap\` だけに戻してください。

**ベレー。胸から上**

\`\`\`
1 adult woman, adult, beret, black hair,
white blouse, cardigan, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, hood, text
\`\`\`

**記章の無い、つば付きの帽**

\`\`\`
1 adult man, adult, plain peaked cap, no badge,
shirt, cardigan, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, text, watermark
\`\`\`

**平らなつばのキャップ**

\`\`\`
1 adult man, adult, snapback cap, shirt, cardigan,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, text
\`\`\`

**丸い山のキャスケット**

\`\`\`
1 adult woman, adult, newsboy cap, coat,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
baseball cap, extra hats, text
\`\`\`

**平たいハンチング**

\`\`\`
1 adult man, adult, flat cap, wool coat,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
newsboy cap, extra hats, text
\`\`\`

**カンカン帽**

\`\`\`
1 adult woman, adult, boater hat, white blouse, long skirt,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
beanie, extra hats, text
\`\`\`

**ポンポン付きのニット**

\`\`\`
1 adult woman, adult, pom pom beanie, coat, scarf,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, extra pom-poms, text
\`\`\`

**折ったつば。円錐ではない**

\`\`\`
1 adult man, adult, tricorne, coat,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
witch hat, party hat, extra hats, text
\`\`\`

バケットハットが容器になるときは、\`bucket hat\` が容器の名詞として読まれています。帽子の語を人数の直後へ移し、ネガティブに bucket, pail を残します。容器を消す語を正向に書かないでください。小さい帽子が髪飾りに溶けるときは、\`mini hat\` を外して、普通の大きさの種類に一度戻します。小ささは、種類が安定してからもう一度だけ足します。`,
      },
      {
        title: 'かぶり方',
        content: `かぶり方は、帽子が頭の上にあることが先です。傾ける、後ろ向き、目深、手に持つ、を同じ強さにすると、帽子が二個になります。

| かぶり方 | 書き方 | 注意 |
|---|---|---|
| 傾ける | tilted hat | 自然な英語。角度は一つ |
| 後ろ向き | backwards cap | 自然な英語。キャップとセット |
| 目深 | hat over eyes | 自然な英語。目は隠れる前提 |
| 手に持つ | holding hat, one hand | 頭の上の語は消す |
| 普通にかぶる | wearing a hat | 自然な英語。他のかぶり方と混ぜない |

後ろ向きは、キャップの枚だけです。ベレーや魔女帽を後ろ向きにすると、つばの位置が平均になります。目深は、目を読ませない枚です。\`looking at viewer\` を強く残すと、つばが上がって普通の位置に戻ります。目が要る枚では、目深の語を使いません。

**キャップを後ろ向きに**

\`\`\`
1 adult man, adult, baseball cap, backwards cap,
shirt, cardigan, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, hat over eyes, text
\`\`\`

**帽子は手の中。頭には無い**

\`\`\`
1 adult woman, adult, holding hat, one hand, straw hat,
white blouse, long skirt, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hands, extra hats, wearing a hat, text
\`\`\`

手に持つのに頭にも帽子が残るときは、wearing a hat や \`hat\` だけの行が正向にあります。持つ語を残して、かぶる語を消します。傾ける枚で角度を二つ書くと、つばが折れます。tilted hat を一つだけにして、左右の指定は足しません。

目深の枚は、口の表情を一つにします。笑顔と、真顔を同じ強さにすると、つばの影の下で口が平均になります。影が要る日は、真顔だけを残し、目の色は書きません。目の色を残したまま目深にすると、目がつばを押し上げて、普通の位置に戻ります。戻った枚は失敗として捨て、目の色の無いコピーからやり直します。

後ろ向きのキャップで、髪がつばに絡むときは、髪の長さを一つに減らします。長い髪の全部の名前を残したまま後ろ向きにすると、つばが髪の中に埋まり、前に戻ったように見えます。長さは髪型のページで決めた一語だけを残し、このページでは向きだけを見ます。向きが安定した枚をコピーしてから、毛先を出す語を一つ足してください。安定する前に毛先を足すと、つばの向きがまた平均になります。`,
      },
      {
        title: '素材と色',
        content: `素材は、形が三枚そろってから一つです。麦わら、毛糸、フェルト、布を同時に強くすると、つばの質感が平均の布になります。

麦わらは \`straw hat\` に任せて、別の素材語を足しません。ニットは \`beanie\` です。knit beanie は自然な英語で、タグ名とは違います。フェルトは felt hat と自然な英語です。色は、帽子の直後に一つ。服と同じ色にすると、境目が消えます。赤は、サンタ帽の枚だけに強くします。ほかの帽子を赤くするときは、服の色を別にしてください。

| 素材か色 | 書き方 | 一緒にしないもの |
|---|---|---|
| 麦わら | \`straw hat\` | 毛糸 |
| 毛糸 | \`beanie\` | 麦わら。knit beanie は自然な英語 |
| フェルト | felt hat | 自然な英語。光沢の布 |
| 一色 | navy baseball cap | 色は形とセット。\`navy hat\` だけにしない |
| リボン | hat ribbon | 自然な英語。一つだけ |
| 花 | hat flower | 自然な英語。リボンと同時に強くしない |
| 羽 | hat feather | 自然な英語。一つだけ |
| 格子 | plaid flat cap | 形が無い格子は、服の柄になる |

**麦わら。服の色は分ける**

\`\`\`
1 adult woman, adult, straw hat, hat ribbon,
white blouse, long skirt, upper body,
soft daylight, simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
beanie, extra hats, text
\`\`\`

**冬のニット帽。色は一つ**

\`\`\`
1 adult man, adult, beanie, one color hat,
coat, scarf, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
straw hat, extra hats, text
\`\`\`

柄を足すのは、無地が三枚そろってからです。チェックと花模様を同時に書くと、つばの線が模様に溶けます。冬のコートやマフラーの細かい指定は、雪と冬のページへ渡します。このページでは、帽子の素材が服の布と別だと分かることまでです。

光沢を足す日は、フェルトか布かが決まってからです。光沢と毛糸を同じ強さにすると、つばが金属のように光って、種類が別の帽に見えます。光は、柔らかい一方向だけにして、つばの下の影と同時に強くしません。影が要る枚は、目深の節へ移り、この節では素材の差だけを見ます。素材の差が見えないときは、色を一度無地の暗い一色に戻します。明るい色の面が、編み目より先に残っていることがあります。色を戻して編み目が出てから、元の色を一つだけ返してください。`,
      },
      {
        title: '髪と帽子',
        content: `髪と帽子は、境界を一つだけ書きます。髪を全部隠す枚と、毛先を出す枚を混ぜると、帽子の中から髪が不規則に増えます。長さの名前は髪型のページです。ここでは、帽子との上下だけを決めます。

毛先を出すときは、hair sticking out from under the hat と自然な英語です。公式タグとしては断定しません。帽子を外したあとの、潰れた髪は hat hair と自然な英語です。この語は、帽子をかぶっていない枚です。かぶったまま潰れた髪を書くと、帽子と髪が同じ層になります。

**つばの下から毛先だけ**

\`\`\`
1 adult woman, adult, beret, black hair,
hair sticking out from under the hat,
white blouse, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, hat hair, text
\`\`\`

**帽子を外したあとの髪。帽子は持たない**

\`\`\`
1 adult man, adult, hat hair, short hair,
shirt, cardigan, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hat, extra hats, text
\`\`\`

髪を長く詳しく書くと、毛先がつばを突き破ります。出す枚では、長さの形容を一つに減らし、帽子の名詞を人数の直後へ置きます。隠す枚では、髪の色だけを残して、長さの語を外します。前髪とつばが同じ線になるときは、前髪の語を一度消し、つばの形が残ってから短い前髪を戻してください。眼鏡のフレームとつばが溶けるときは、フレームの種類を眼鏡のページに任せ、このページではつばの高さを一つだけにします。`,
      },
      {
        title: '溶ける、消える',
        content: `帽子が髪に溶けるときは、境界の語を増やす前に、種類を一つに戻します。魔女帽とフード、キャップとベレー、が残っていると、境目は平均の布です。今日の種類以外を消し、ネガティブに extra hats を残します。

消えるときは、帽子の名詞が後ろに落ちているか、消す意味の語が正向に残っています。\`hat\` か種類の語を、人数の直後へ移します。それでも無ければ、1.1 から 1.3 の目安で重みを一つだけ足します。モデルの配布ページに推奨値があれば、そちらを優先してください。

範囲だけを描き直すときは、[ADetailerの使い方](/guides/adetailer-face-fix-guide) です。README の説明に沿って、顔を検出してその範囲を inpaint する手順は、そちらのページにあります。ADetailer の欄には、帽子の語を一つだけ足し、服や背景は繰り返しません。初期値の数値はこのページでは写しません。マスクを自分で塗る inpaint は [img2imgの使い方](/guides/img2img-guide) です。つばのまわりを小さく塗って、顔全体を塗り直す前に一枚見てください。画面の名前は、バージョンによって違うことがあります。

**種類を人数の直後へ**

\`\`\`
1 adult woman, adult, (cloche hat:1.2), black hair,
white blouse, cardigan, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, hood, no hat, text
\`\`\`

重みを上げても帽子が増えるだけなら、語が二つ残っています。重みは戻し、名詞を一つにしてから、もう一度だけ弱く上げます。つばが顔の肌に溶けた枚は、\`upper body\` に引いて、帽子の全体が画面に入るようにします。顔の接写のまま広いツバを足すと、つばが枠で切れて、切れた先が髪になります。

範囲を塗って直す前に、正向の帽子が一つだけかを見ます。二つ残ったまま一部を描き直すと、描き直した範囲にもう一個のつばが出ます。塗る範囲は、つばの縁の細い帯です。顔の全面を塗ると、目と口まで平均の顔に戻り、帽子の確認が最初からになります。一回塗って境目が残ったら、そこで止めて保存します。同じ範囲を続けて塗ると、肌の色まで帽子の色に寄ることがあります。

消えた帽子を重みだけで戻さない日も作ります。その日は、背景を無地に戻し、髪の長さの語を外し、種類を人数の直後へ置いて、重みは付けません。無地で形が出てから、髪を一つ戻します。髪を戻した瞬間に帽子が消えるなら、その髪の語が帽子より強いので、髪は色だけに減らします。長さの名前は、髪型のページで別に決めてから、このファイルへ一つだけ戻してください。

小さい帽子が画面の外に飛ぶときは、頭の位置が上に寄りすぎています。胸から上の語を残し、頭のてっぺんに余白があると一文で書きます。余白の語と、小さい、を同じ強さにすると、帽子がさらに小さくなって点になります。小ささは、余白が安定してからもう一度だけ足します。点になった枚は、普通の大きさの種類へ戻して、小ささの枝は捨ててください。`,
      },
      {
        title: 'サンタ帽・魔法使いの帽子・三角帽子（イベント・ファンタジー）',
        content: `検索では、サンタ帽、魔法使いの帽子、三角帽子が、種類の依頼と一緒に出ます。この節は、その三つだけです。赤い季節の衣装の全体は [クリスマスのプロンプト](/guides/christmas-prompt-guide)、ローブと杖の全体は [ファンタジー衣装プロンプト](/guides/fantasy-outfit-prompt-guide) です。役割は一行で分けます。あちらのページは衣装の全体、この節は頭の形です。

一枚につき帽子は一つです。サンタ帽と魔法使いの円錐を同じ強さにすると、先が折れた中間の形になります。三角帽子は \`tricorne\` です。先の尖った円錐とは別のファイルにします。旗や骨の印、記章は書きません。印を足すと、既存の物語の帽に寄ります。

2026年12月時点の書き方です。モデルによって効き方が違います。仕様は変わることがあります。\`santa hat\`、\`wizard hat\`、\`tricorne\` は短い語として使われることがあります。公式タグとしては断定しません。

**サンタ帽。閉じたコート**

\`\`\`
1 adult man, adult, santa hat, winter coat, scarf, long trousers,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, wizard hat, tricorne, text
\`\`\`

**魔法使いの円錐。つばの下に顔**

\`\`\`
1 adult woman, adult, wizard hat, robe, long sleeves,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, santa hat, tricorne, hood, text
\`\`\`

**三角帽子。印は無し**

\`\`\`
1 adult man, adult, tricorne, coat, long trousers,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, wizard hat, santa hat, text
\`\`\`

先が折れた枚は、もう一方の尖った帽子の語が残っています。今日の種類以外を消してから、もう一度出します。杖や円陣は、このファイルには足しません。足すと、つばの確認が光で飛びます。`,
      },
      {
        title: '大人のテンプレ',
        content: `テンプレは、種類が違うのでファイルを分けます。魔女帽はファンタジーのページのローブと一緒に置いても、杖や円陣はこのページでは書きません。サンタ帽の赤い衣装の全体はクリスマスのページです。ここでは、帽子の形だけを確認します。

海賊の三角帽子は \`tricorne\` です。旗や骨の印は書きません。印を足すと、既存の物語の帽に寄ります。魔法使いの柔らかい円錐は \`wizard hat\`、つばの広い尖りは \`witch hat\` です。両方を残すと、先が折れた中間の形になります。

**魔女帽。つばの下に顔を残す**

\`\`\`
1 adult woman, adult, witch hat, robe, long sleeves,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hood, wizard hat, extra hats, text
\`\`\`

**サンタ帽。服は閉じたコート**

\`\`\`
1 adult man, adult, santa hat, winter coat, scarf,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, witch hat, text
\`\`\`

**つば広で、目は残す**

つば広のタグは \`sun hat\` です。wide brim hat は自然な英語です。

\`\`\`
1 adult woman, adult, sun hat, white blouse, long skirt,
upper body, soft daylight, simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hat over eyes, extra hats, text
\`\`\`

つばが目を消す枚は、目深にしたときです。目を残すなら hat over eyes を入れず、\`looking at viewer\` を残します。逆に影が要る枚では、目の色を書かず、口の表情を一つにします。小さなシルクハットを普通の \`top hat\` と同時に書くと、高さが平均になります。小さい枚は \`mini hat\` だけ、高い枚は \`top hat\` だけにしてください。`,
      },
      {
        title: 'メンズとレディースの組み合わせ',
        content: `成人の男性と成人の女性で、帽子の名詞は同じでも、服の行を変えます。\`1 adult man\` と \`1 adult woman\` を同じ文に残すと、一人の絵に服が二組出ます。今日の人数は一つです。

男性の例は、ハンチングとウールのコート、キャップとシャツ、中折れとスーツ、です。女性の例は、クロッシェとコート、麦わらとブラウス、ベレーとカーディガン、です。どちらも閉じた服で、\`adult\` を残します。

**男性。中折れとスーツ**

\`\`\`
1 adult man, adult, fedora, suit, necktie,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, text
\`\`\`

**女性。クロッシェとコート**

\`\`\`
1 adult woman, adult, cloche hat, wool coat,
upper body, simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, bonnet, text
\`\`\`

色と飾りは、形のうしろに一つです。リボンの日は hat ribbon、花の日は hat flower、羽の日は hat feather です。三つを同時に書くと、つばが飾りで埋まります。

**麦わらに、リボンを一つ**

\`\`\`
1 adult woman, adult, straw hat, hat ribbon,
white blouse, long skirt, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hat flower, hat feather, extra hats, text
\`\`\`

ティアラや王冠に進む日は、帽子の名詞を消してから [髪飾りのプロンプト](/guides/hair-accessory-prompt-guide) を開きます。ローブのフードと一緒にする日は [マント・ローブのプロンプト](/guides/robe-cape-prompt-guide) です。現代の服の並びへ戻るときは [服装プロンプト一覧](/guides/clothing-prompt-guide) です。`,
      },
      {
        title: '自然文と、種類のファイル',
        content: `文で頼むときは、種類、かぶり方、色、髪を出すかどうかを、一つずつ書きます。タグの列をそのまま貼ると、かぶり方が平均に戻ります。

**自然文。後ろ向きのキャップ**

\`\`\`
成人の男性を一人描いてください。1 adult man, adult。
シャツとカーディガン、胸から上。
キャップは一つ、つばは後ろ。色は一つ。
無地の背景、柔らかい昼の光、カメラを見る。
文字は入れない。作成して。
Negative: ${NEGATIVE_BODY}, ${NEGATIVE_AGE}, extra hats, text
\`\`\`

通った文は、種類の名前で保存します。ベレー、後ろ向きキャップ、手に持つ麦わら、魔女帽、サンタ帽、です。かぶり方の枝は、種類が三枚そろったファイルをコピーしてから、傾ける語か、後ろ向きの語かを一つ足します。元のファイルは、普通にかぶった戻り先です。

フードの実験は、さらに別です。帽子の名詞を全部消してから \`hood\` を足します。消さずに足すと、布が二重になります。今日のファイルが、帽子なのか、フードなのかを、生成の前に確認してください。隣のページへ渡すときも、帽子の名詞は一つだけ持っていきます。

比較のメモには、顔、服、背景を固定して、帽子の名詞だけを空欄にします。空欄に入れた語が、その日のファイル名です。ベレーの日にキャップの語が出力へ出たら、古い行が残っています。消してから、ベレーを人数の直後へ戻します。色を同時に変えた枚は、比較に使いません。色が違っていると、形が変わったのか、色の面が勝ったのかが残りません。

かぶり方の枝は、普通にかぶったファイルをコピーしてから、傾けるか、後ろ向きか、手に持つか、を一つ足します。三つを順に足した一枚は、どの仕草も中間で止まります。止まった枚は捨て、コピー元から仕草を一つだけにしてやり直します。手に持つ枝では、かぶる語を消したことを、生成の前にもう一度見ます。消し忘れると、頭と手に同じ帽子が出ます。

髪を出す枝と、隠す枝も混ぜません。出す枝は毛先の語が一つ、隠す枝は髪の色だけです。両方のファイルを一つのプロンプトに貼ると、つばの下から毛が不規則に増えます。眼鏡を足す日は、帽子の形が三枚そろったあとで、フレームの語を一つだけ借ります。つばの高さとフレームの太さを同じ日に動かすと、線が一本になります。

素材を替える日は、形のファイルをコピーして、麦わらか毛糸かを一つだけ替えてください。リボンは、素材がそろってから一つです。リボンの色を帽子の色と同じにすると、リボンがつばに溶けます。服の色とも分けます。三つの色が同じ枚は、境目を見る枚になりません。

魔女帽をファンタジーのページへ持っていくときは、帽子の名詞を一つだけ残し、円陣や杖の光はこのページのファイルに足しません。足すと、つばの確認が光で飛びます。サンタ帽をクリスマスのページへ持っていくときも、赤いコートの詳細は向こうで足し、このページでは帽子の先が折れていないかだけを見ます。先が折れた枚は、もう一方の尖った帽子の語が残っています。

次の日の最初の一枚は、昨日の最後のファイルではなく、種類の名前が付いた起点です。起点には、かぶり方の枝の語が無いことを確認してから、今日の差を一つ足します。確認を省くと、昨日の後ろ向きが今日のベレーに残ります。`,
      },
      {
        title: 'ニット帽と冬の帽子',
        content: `ニット帽は \`beanie\` です。頂の玉は \`pom pom beanie\` です。編み目を見せたい日は ribbed knit beanie と自然な英語を足します。公式タグとしては断定しません。三つ編みとニット帽を同じ枚にする日は、髪のページで三つ編みを決めてから、このページの \`beanie\` を一つ残します。コートの丈は [コートのプロンプト](/guides/coat-prompt-guide)、雪の降り方は [雪・冬のプロンプト](/guides/snow-winter-prompt-guide) です。

**ボンボン付き。成人の女性**

\`\`\`text
1 adult woman, adult, pom pom beanie, winter coat, scarf,
upper body, snowy street, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
santa hat, extra hats, straw hat
\`\`\`

**畝のある編み。成人の男性**

\`\`\`prompt
1 adult man, adult, beanie, ribbed knit beanie, wool coat, scarf,
upper body, winter street, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
baseball cap, extra hats
\`\`\`

**三つ編みとニット帽**

\`\`\`text
1 adult woman, adult, beanie, twin braids, winter coat,
upper body, snowy park, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, pom pom beanie
\`\`\`

ニット帽と麦わらを同じ強さにしません。冬の枚では \`straw hat\` を消します。`,
      },
      {
        title: 'ベレー帽の傾きと髪型',
        content: `ベレーは \`beret\` です。傾ける日は tilted beret と自然な英語を一つ足します。角度を二つ書くと、円が折れます。短い髪と、長い波の髪は、別のファイルです。長さの名前は髪型のページです。ここでは、ベレーとの上下だけを見ます。

**傾けたベレー。短い髪**

\`\`\`text
1 adult woman, adult, beret, tilted beret, short hair,
white blouse, cardigan, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, baseball cap
\`\`\`

**ベレー。長い波の髪**

\`\`\`prompt
1 adult woman, adult, beret, long wavy hair,
cream knit, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, short hair
\`\`\`

傾けと、後ろ向きのキャップを同じ枚にしません。ベレーに backwards cap を足すと、つばの位置が平均になります。`,
      },
      {
        title: '帽子を使ったポーズ',
        content: `ポーズは一つです。押さえる、風でつばを持つ、脱ぐ、手に持つ、軽く持ち上げる、を同じ強さにすると、帽子が二個になります。手に持つ日は、頭の上の wearing を消します。

| ポーズ | 書き方 | 注意 |
|---|---|---|
| 帽子を直す | adjusting hat | 自然な英語。手は一つ |
| 風でつばを押さえる | holding hat brim in wind | 自然な英語。風は一つ |
| 帽子を脱ぐ | removing hat | 自然な英語。頭の帽子は残るか外すかを一つ |
| 手に持つ | \`holding hat\` | かぶる語は消す |
| つばを軽く上げる | tipping hat | 自然な英語。挨拶の仕草 |
| 帽子を押さえる | hand on headwear | よく使われる短い語。adjusting と同時に強くしない |

**風でつばを押さえる**

\`\`\`text
1 adult woman, adult, straw hat, holding hat brim in wind,
white blouse, long skirt, upper body,
outdoor, wind, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, extra hands
\`\`\`

**帽子を脱ぐ。成人の男性**

\`\`\`prompt
1 adult man, adult, removing hat, fedora,
wool coat, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, holding two hats
\`\`\`

**つばを軽く上げる**

\`\`\`text
1 adult man, adult, tipping hat, fedora,
suit, necktie, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra hats, extra hands
\`\`\`

押さえる手と、持つ手を同じ枚にしません。今日の手の仕事は一つです。`,
      },
      {
        title: 'つばの影と季節の光',
        content: `つばの影は、帽子の形が三枚そろってから足します。夏の強い光と、冬の低い光を同じ強さにすると、影の向きが平均になります。目を残す日は、目深の語を使いません。

**夏。つばの下に薄い影**

\`\`\`text
1 adult woman, adult, straw hat, white blouse, long skirt,
upper body, summer sunlight, soft shadow under the brim,
looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hat over eyes, beanie
\`\`\`

**冬。低い光とニット帽**

\`\`\`prompt
1 adult man, adult, beanie, winter coat, scarf,
upper body, winter afternoon light, soft daylight,
looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
straw hat, extra hats
\`\`\`

影を強くしすぎると、目が消えます。目が要る枚では、影の語を弱め、\`looking at viewer\` を残します。`,
      },
    ],
    faq: [
      {
        q: '帽子の種類は英語で何と書けばいいですか？',
        a: '形の名前を一つ書きます。キャップは baseball cap、ベレー帽は beret、ニット帽は beanie、麦わら帽子は straw hat、つば広は sun hat です。wide brim hat と knit beanie と sun visor は自然な英語で、タグ名とは違います。モデルによって効き方が違います。',
      },
      {
        q: '帽子が描かれません',
        a: '種類の語を人数の直後へ移し、消す意味の語が正向に残っていないかを見ます。それでも無ければ、1.1 から 1.3 の目安で重みを一つだけ足します。モデルの配布ページに推奨があればそちらを優先してください。',
      },
      {
        q: '髪と帽子が溶けます',
        a: '種類を一つに減らし、毛先を出すのか隠すのかを決めます。両方の語が残っていると、境目が平均の布になります。つばのまわりだけを描き直す手順は、ADetailer と img2img のページです。',
      },
      {
        q: 'バケットハットが容器になります',
        a: 'bucket hat を人数の直後へ移し、ネガティブに bucket と pail を残します。容器を消す語を正向には書きません。',
      },
      {
        q: '魔女帽とフードが重なります',
        a: '帽子の枚では hood を消し、フードの枚では帽子の名詞を消します。witch hat と wizard hat も同時に強くしません。',
      },
      {
        q: '後ろ向きにしても、つばが前に戻ります',
        a: 'backwards cap は baseball cap とセットで一つずつです。ベレーや魔女帽の語が残っていると、つばの位置が平均になります。',
      },
      {
        q: 'つばで目が消えます',
        a: '目を残す枚では hat over eyes を入れず、looking at viewer を残します。目を隠すと決めた枚だけ、目の色を書かずに口の表情で顔を作ります。',
      },
      {
        q: '帽子が髪に溶けます',
        a: '種類を一つに減らし、毛先を出すのか隠すのかを決めます。色だけの navy hat は形が平均になるので、navy baseball cap のように形とセットにしてください。つばのまわりだけを描き直す手順は、ADetailer と img2img のページです。',
      },
      {
        q: '帽子が二つ出ます',
        a: '近い種類が二つ残っています。キャップとベレー、魔女帽と円錐の祝い帽、帽子とフード、の片方を消します。ネガティブに extra hats を残し、かぶり方は一つにしてください。',
      },
      {
        q: 'ニット帽とベレー帽はどう書き分けますか？',
        a: 'ニット帽は beanie、ベレー帽は beret です。knit hat は自然な英語で、beanie と同時に強くしなくて足ります。ボンボンは pom pom beanie です。二つを同じ強さにすると、頭の形が平均になります。',
      },
      {
        q: '帽子を押さえる・脱ぐポーズの英語は？',
        a: '押さえるは adjusting hat か hand on headwear、脱ぐは removing hat、手に持つは holding hat です。長い句は自然な英語で、公式タグとしては断定しません。持つ日は、かぶる語を消してください。頭と手に同じ帽子が出ます。',
      },
    ],
  },

  'animal-pet-prompt-guide': {
    sections: [
      {
        title: '動物は一種類、ペットは一匹',
        content: `「動物 プロンプト」「猫 プロンプト」「犬 プロンプト」「ペット プロンプト」で探しているのは、種類と毛色、ポーズ、毛並み、飼い主と一緒の絵、自分のペットの写真を文で頼む書き方です。検索では、可愛い動物、Stable Diffusion の動物、ChatGPT の動物、猫のポーズ、三毛、ハチワレ、宇宙を背景にした猫、飛ぶように跳ぶ犬、ペットの擬人化が一緒に出ます。動物占いや診断は、画像生成ではないので扱いません。

このページは、毛や羽や鱗のある動物と、その写真を担当します。縫い目と布のおもちゃは [ぬいぐるみのプロンプト](/guides/plush-toy-prompt-guide) です。役割は一行で分けます。ぬいぐるみのページは布、このページは動物です。頭身を下げる描き方の全体は [デフォルメ・ちびキャラ](/guides/chibi-deformed-prompt-guide)、立体の台座は [フィギュア化プロンプト](/guides/figure-ai-prompt-guide)、画像を文章で頼む手順の全体は [ChatGPTの画像生成](/guides/chatgpt-image-generation-guide) です。人の書類用の写真は [証明写真プロンプト](/guides/id-photo-ai-prompt-guide) です。ペットの顔を無地で整える文はこちらで書けますが、公的な書類の代わりにはなりません。

動物だけの枚には人数を書きません。人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、カーディガン、シャツ、コートのように閉じた日常着です。実在の人物、作品名、作者名、有名な動物のキャラクター名は書きません。

2026年11月時点の書き方です。長い句は自然な英語で、公式タグとしては断定しません。モデルの配布ページに推奨があれば、それを優先してください。バージョンによって表示名や仕様が違うことがあります。

重みは目安です。\`(cat:1.2)\` のように 1.1 から 1.3 で一つです。文字として残すときは \`\\(cat:1.2\\)\`、NovelAI は \`{cat}\` と \`[cat]\` です。記号は [プロンプトの記号の意味](/guides/prompt-symbols-guide) です。LoRA は末尾の \`<lora:名前:0.6>\` だけです。横長は文末の \`--ar\` を置けるツールだけです。

一枚につき、種類を一つ、ポーズを一つ、画風を一つです。猫と犬を同じ強さにすると、耳と足が混ざります。

種類の英語を先に引きたいときは、次の早見表です。森の背景は [森のプロンプト](/guides/forest-prompt-guide)、雪の景色は [雪・冬のプロンプト](/guides/snow-winter-prompt-guide) です。水彩の媒体は [水彩のプロンプト](/guides/watercolor-prompt-guide)、正月の絵柄は [AI年賀状プロンプト](/guides/new-year-card-ai-prompt-guide) です。`,
      },
      {
        title: '動物の英語の早見表',
        content: `「動物 プロンプト」「可愛い 動物 プロンプト」で先に欲しいのは、種類の英語を一覧で引くことです。猫と犬の毛色や犬種の細目は、次の「名前と毛色」の表です。この表は、ペットに加えて、野生、鳥、海の動物までを足します。住む場所は、種類が三枚そろってから一つ足します。場所を先に強くすると、動物より背景が勝ちます。

| 日本語 | まず書く英語 | 住む場所の手がかり |
|---|---|---|
| 猫 | \`cat\` | 室内か、短い庭。毛色は次の表 |
| 犬 | \`dog\` | 道か、短い芝生。犬種は一つ |
| うさぎ | \`rabbit\` | 草の上。耳は二本まで |
| ハムスター | \`hamster\` | 接写。小物は足さない |
| ライオン | \`lion\` | 草原。たてがみはオスだけ |
| 鹿 | \`deer\` | 森の縁。角は種類による |
| 狐 | \`fox\` | 林の縁。人の耳と混ぜない |
| 狼 | \`wolf\` | 雪か、針葉樹。犬と同時に強くしない |
| 熊 | \`bear\` | 森。ぬいぐるみの語は入れない |
| フクロウ | \`owl\` | 枝の上。夜か、夕方 |
| ペンギン | \`penguin\` | 氷か、雪の岸 |
| イルカ | \`dolphin\` | 海面。跳ねるなら一つ |
| 錦鯉 | \`koi\` | 水面。人は書かない |
| 羊 | \`sheep\` | 牧草地。2027年の干支でも使う |
| 馬 | \`horse\` | 草原か、短い柵。たてがみは一つ |
| 小鳥 | \`small bird\` | 枝。種類の固有名は一つまで |
| 象 | \`elephant\` | 草原。鼻は一本 |

住む場所は、動物の名詞のうしろに一つです。lion, savanna のように、種類の直後へ置きます。森と海を同じ強さにすると、足元が平均になります。今日の場所は一つです。表の英語は、よく使われる短い語です。公式タグとしては断定しません。モデルによって効き方が違います。

**早見から借りる。鹿と森の縁**

\`\`\`text
deer, standing, forest edge,
soft daylight, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra legs, extra deer, text
\`\`\`

場所を二つ書いた枚は、種類の確認に使いません。場所を一つに戻してから、次の野生の節へ進みます。`,
      },
      {
        title: '名前と毛色',
        content: `毛色は、種類が三枚同じに見えてから一つ足します。色を先に強くすると、模様の境界が平均の茶色になります。猫の模様は、三毛、ハチワレ、縞を同時に書かないでください。

| 動物 | 書き方 | 手がかり |
|---|---|---|
| 猫 | \`cat\` | 最初の一手 |
| 三毛 | \`calico cat\` | 黒、橙、白。境目を一つ |
| ハチワレ | tuxedo cat | 自然な英語。顔の黒白 |
| 縞 | \`tabby cat\` | 縞は一つ。三毛と混ぜない |
| 柴 | \`shiba inu\` | 犬種は一つ |
| レトリバー | \`golden retriever\` | 長めの毛。毛並みは後の節 |
| コーギー | \`corgi\` | 短い足。足の数は書かない |
| 兎 | \`rabbit\` | 耳は二本まで、とネガティブで守る |
| ハムスター | \`hamster\` | 小さい。接写向き |
| 小鳥 | \`small bird\` | 種類の固有名は一つまで |
| 狐 | \`fox\` | 人の耳と混ぜない |
| 狼 | \`wolf\` | 犬と同時に強くしない |
| 熊 | \`bear\` | ぬいぐるみの語は入れない |
| 魚 | \`koi\` | 水面とセット。人は書かない |

犬種の名前は、一般的な品種の名詞だけです。作品の犬の名前は書きません。宇宙を背景にした猫は、猫そのものに星空を置く枚です。服や物語の印は足しません。跳ぶ犬は、次の節のポーズです。空を背景にしても、翼は書きません。

**三毛。模様は三つまで**

\`\`\`
calico cat, black and orange and white, sitting,
soft daylight, simple background, no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra legs, extra cats, text
\`\`\`

**星空を背景にした猫。服は無い**

\`\`\`
cat, sitting, starry sky background,
soft light, no people, no text, no costume
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra legs, text
\`\`\`

三毛が縞に戻るときは、\`tabby cat\` が残っています。消して、ネガティブに tabby を一つ残します。ハチワレと三毛も同時に強くしません。顔の黒と、橙の斑が平均になります。熊の枚に plush が残っていると、布のおもちゃになります。生きた熊のファイルからは、布の語を消してください。

犬種を見比べる日は、座るポーズと、短い毛か長い毛かの一方を固定します。柴の短い毛のファイルに、レトリバーの長い毛を残したまま犬種だけを替えると、耳の形が毛に隠れます。隠れた耳を重みで大きくすると、頭の輪郭まで変わります。毛の長さを先に合わせてから、犬種の名詞を入れ替えてください。兎の耳が二本を超える枚は、数を正向に足さず、ネガティブの extra ears を残して、横からの一枚に戻します。正面と横を同時に強くすると、耳が放射状に増えます。ハムスターは接写のまま、背景の小物を足しません。小物が種や皿になると、体が小物の数だけ増えることがあります。`,
      },
      {
        title: 'ポーズ',
        content: `ポーズは一つです。寝る、丸まる、伸び、走る、カメラを見る、を同じ強さにすると、足が二組になります。

| ポーズ | 書き方 | 足 |
|---|---|---|
| 寝る | \`sleeping\` | 体の下に隠れる。数は書かない |
| 丸まる | curled up | 自然な英語。尻尾と混ぜない |
| 伸び | \`stretching\` | 前足だけ。後ろ足の指定は足さない |
| 走る | \`running\` | 横から。正面と同時に強くしない |
| こちらを見る | looking at camera | 自然な英語。顔が主題 |
| 跳ぶ | mid leap | 自然な英語。翼は書かない |

**丸まった猫**

\`\`\`
cat, curled up, sleeping, soft daylight,
simple background, no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra legs, running, text
\`\`\`

**跳ぶ犬。翼は無い**

\`\`\`
dog, mid leap, simple scarf, sky background,
soft daylight, no people, no wings, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra legs, wings, text
\`\`\`

走る枚で足が増えるときは、正面の語と横の語が両方残っています。横からの \`running\` だけにして、looking at camera は外します。カメラを見る枚では、走る語を消して、座るか立つに戻します。伸びの枚で後ろ足の形まで書くと、関節がもう一つ増えます。前足の伸びだけにしてください。`,
      },
      {
        title: '写真、イラスト、ちび、毛並み',
        content: `画風は一つ、毛の長さも一つです。写真と、平たい塗りと、頭を大きくする描き方を同じ強さにすると、顔の半分だけが別の絵になります。頭身の手順はちびのページです。このページでは、動物の種類を固定したまま媒体を一つ選ぶところまでです。

写真は \`photorealistic\` です。イラストは \`illustration\` です。頭を大きくする動物は \`chibi\` と種類を一つです。年齢の語は入れません。動物の \`chibi\` は頭身の描き方で、人の年齢ではありません。毛並みは、短い毛か、長い毛かです。detailed fur と soft fur を両方強くすると、毛が二重になります。どちらか一つにしてください。どちらも自然な英語で、公式タグとしては断定しません。

**写真のような柴**

\`\`\`
shiba inu, sitting, short fur, photorealistic,
soft daylight, simple background, looking at camera,
no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra legs, illustration, text
\`\`\`

**平たい塗りの兎**

\`\`\`
rabbit, illustration, flat color, sitting,
simple background, no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra ears, photorealistic, text
\`\`\`

毛がプラスチックのように光る枚は、質感の語が無い写真です。short fur か long fur かを一つ足し、光は soft daylight のままにします。光を二種類足すと、毛より光沢が主題になります。ちびの動物で足の本数を詳しく書くと、大きな頭の下に足が増えます。ちびの枚では、ポーズを座るに固定し、走る語は使いません。

写真の枚で背景をぼかすときは、ぼかしの語を一つだけ足します。ぼかしと、毛の一本までの指定を同時に強くすると、輪郭の毛が背景に溶けます。輪郭が見えてから、ぼかしを弱く戻してください。イラストの枚に写真の光沢を足さないでください。足すと、塗りの半分だけが写真になります。ちびの枚は、線を太めの一つにして、毛並みの語は外します。太い線と、一本ずつの毛は同時に残りません。

鳥の枚では、翼の枚数を書きません。数を書くと、翼がもう一対出ることがあります。止まっている鳥なら、枝を一つ、翼は閉じた、までです。飛ぶ鳥と、止まる鳥はファイルを分けます。魚は、水面の反射を強くすると、魚の形が反射の側に二重になります。反射は、魚の輪郭が三枚そろってから弱く足します。狐と狼を同じ日に見比べるときは、座るポーズと、無地の背景を固定し、耳の形だけを見ます。背景の森を両方に足すと、耳より木の線が勝って、種類の差が残らなくなります。`,
      },
      {
        title: '大人の飼い主と一緒',
        content: `人と動物が同じ画面にいる枚は、人が大人で、服を着て、動物は一匹です。抱く、膝に乗せる、並んで歩く、のどれか一つにしてください。寝室や寝具の上にはしません。椅子か、立って歩くか、です。

歩く犬には simple harness と書きます。紐や輪の小物の別名は使いません。抱く猫は \`holding a cat\` と片手の仕事だけです。もう一方の手に荷物を持たせると、指と足が溶けます。

**膝の上の猫**

\`\`\`
1 adult woman, adult, white blouse, cardigan, long skirt,
sitting on a chair, holding a cat, one cat,
soft daylight, simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra legs, extra cats, extra people, text
\`\`\`

**並んで歩く。簡単なハーネス**

\`\`\`
1 adult man, adult, coat, walking, one dog,
simple harness, full body, soft daylight,
simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra legs, extra dogs, extra people, text
\`\`\`

動物の顔が人の顔に溶けたときは、人と動物の距離が近すぎます。抱く枚では胸から上に引き、歩く枚では全身で距離を空けます。距離の語を増やすより、ポーズを一つに戻した方が境目は残ります。人が二人になると、動物の足が人の足と数を共有します。人数は一人にしてください。

歩く枚で人が動物を見下ろす語を強くすると、首の角度だけが勝って、ハーネスの形が消えます。見下ろすのは、距離が安定してから一つです。先に足すと、顔の向きのページの仕事と、このページの仕事が混ざります。抱く枚で動物の毛色を三色同時に詳しく書くと、人の服の色まで平均になります。毛色は、動物だけのファイルで決めた一語を持ってきて、このファイルでは服の色とずらします。同じ色のままでは、腕と胴の境目が残りません。

椅子の枚に、立つ語が残っていないかも見ます。両方が残ると、膝の位置が二段になって、猫の足が増えます。座るなら椅子だけ、歩くなら椅子を消します。地面に直接座る指定は、このページでは使いません。椅子か、立って歩くか、に戻してください。`,
      },
      {
        title: '自分の写真を文で頼む',
        content: `使う写真は、自分のペットだけです。他人のペット、有名人、作品の動物は使いません。残したいのは、毛色と模様と耳の形です。変えるのは、画風か、小さな服を一枚か、背景か、のどれか一つです。

2026年11月時点の ChatGPT の公式ヘルプは、既存の画像をアップロードして、変更を文章で頼める、と書いています。写真を参考として保存し、あとから名前を \`@\` で呼ぶ説明があり、例は犬の写真です。水彩の肖像、という頼み方の例も同じ記事にあります。選択は常に正確ではなく、編集は選んだ範囲の外まで及ぶことがある、とも書いています。表示名は言語やバージョンで違うことがあります。出典は <a href="https://help.openai.com/en/articles/11084440-images-in-chatgpt" rel="nofollow noopener" target="_blank" class="text-sky-600 hover:underline">Images in ChatGPT</a> です。

Gemini の公式ヘルプは、アップロードした画像の編集を頼め、画像の編集は18歳以上が対象だと書いています。人物やキャラクターの外見を、生成のあいだ維持できる機能も挙がっています。ペットの模様が必ず残る、とは書いていません。残したい色は、文章でも繰り返してください。プロンプトの最後に「作成して」と付けるのは、ヘルプのヒントです。出典は <a href="https://support.google.com/gemini/answer/14286560?hl=ja" rel="nofollow noopener" target="_blank" class="text-sky-600 hover:underline">Gemini アプリで画像を生成、編集する</a> です。料金や枚数の上限は書きません。最新の情報は公式ヘルプを確認してください。

**自然文。模様を残して水彩に**

\`\`\`
添付した、自分のペットの写真だけを使ってください。
毛色と模様と耳の形は、写真のまま残します。
このペットの水彩の肖像を作成して。背景は単色。
人は描かない。文字は入れない。
Negative: ${NEGATIVE_BODY}, ${NEGATIVE_AGE}, person, people, extra legs, text
\`\`\`

**自然文。小さなベストだけ**

\`\`\`
同じ自分のペットの写真です。模様は変えない。
小さなニットのベストを一枚だけ着せてください。
ほかの服や小物は足さない。背景は単色。作成して。
Negative: ${NEGATIVE_BODY}, ${NEGATIVE_AGE}, person, extra legs, text
\`\`\`

模様が平均の色に戻ったときは、変えるものを一つに減らします。画風と服と背景を同じ文に書くと、模様が先に動きます。通った文は、水彩、肖像、ベスト、と名前を分けて保存し、次の依頼は最初の写真からやり直してください。加工を重ねた枚を入力にすると、耳の形がずれます。`,
      },
      {
        title: '擬人化は成人の着衣だけ',
        content: `ペットの擬人化は、このページでは、毛色をヒントにした大人の人物です。頭身を落として幼く見える人型にはしません。耳を足すときも、\`1 adult woman, adult\` か \`1 adult man, adult\` から書き、服は閉じた日常着で、全身の輪郭が大人だと分かるようにします。動物と人が半分ずつ溶けた体は書きません。

猫の耳は \`cat ears\` を一つです。犬の耳は dog ears と自然な英語で一つです。両方を残すと、耳が四本になります。毛色は、三毛なら黒と橙と白を髪の色として一つずつ書きます。動物の胴体の語は、人の枚からは消します。

**三毛の色を髪にした大人**

\`\`\`
1 adult woman, adult, cat ears,
long hair in black and orange and white,
white blouse, cardigan, long skirt, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra ears, extra arms, paws, text
\`\`\`

**犬の耳。着衣の大人**

\`\`\`
1 adult man, adult, dog ears, short hair,
shirt, cardigan, upper body,
simple background, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra ears, paws, extra arms, text
\`\`\`

顔が動物の鼻に戻るときは、動物の種類の名詞が人より強く残っています。\`cat\` や \`dog\` を消し、耳の語だけを残します。逆に、耳が消えるときは、耳の語を人数の直後へ移します。ちびと耳を同じ日に足すと、頭身と年齢の印象が一緒に動きます。この節では \`chibi\` を使いません。頭身を変えたい日は、ちびのページへ移り、耳は戻ってから一つだけ足してください。`,
      },
      {
        title: '足が増える、動物が溶ける',
        content: `足が増えるのは、ポーズが二つ残っているか、人が同じ画面にいるときです。正向のポーズを一つにし、ネガティブの extra legs を残します。本数を正向に書かないでください。本数を書くと、その数より多い足が出ることがあります。

二匹が一体になるのは、cat と dog、または二匹の猫を同じ強さで書いたときです。一匹に戻し、もう一方の種類はネガティブに残します。二匹が本当に要る枚は、ファイルを分けてから、距離を空けた構図だけを新しく書きます。このページの起点は、一匹です。

**一匹に戻す起点**

\`\`\`
one cat, sitting, soft daylight,
simple background, no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra legs, extra cats, dog, text
\`\`\`

布の質感が混ざる枚は、ぬいぐるみの語が残っています。plush を消して、short fur か long fur かを一つ戻します。生きた動物と、布のおもちゃは、保存するフォルダも分けてください。フォルダを混ぜると、次の枚の先頭に縫い目が戻ります。

今日のファイルが、種類なのか、ポーズなのか、自分の写真なのか、擬人化なのかを、生成の前に確認します。写真の枝は、最初の写真へ戻れる名前で残します。擬人化の枝に、動物の胴の語を戻さないでください。戻すと、人の腕と前足が同じ関節を共有します。

比較のメモは、種類、毛色、ポーズの三行です。三行のうち、その日に動かすのは一行だけです。三毛を縞に替える日は、座るポーズと、無地の背景を固定します。ポーズも一緒に走らせると、毛色が変わったのか、足の位置が変わったのかが残りません。犬種を替える日も同じです。柴の座るファイルをコピーして、犬種の名詞だけを入れ替えます。

自分の写真の枝は、タグのファイルとは別のフォルダです。タグの猫がうまくいったからといって、そのタグを写真の依頼の末尾に足さないでください。足すと、写真の模様よりタグの平均の色が勝つことがあります。写真の依頼に書く色は、見えている色を短く繰り返すだけです。新しい模様の名前は足しません。

飼い主と一緒の枝は、動物だけの成功例をコピーしてから、大人の人数を先頭に足します。コピーせずに同じファイルへ人を足すと、動物だけの戻り先が消えます。人を消したくなったときに、動物のポーズまで一緒に消えます。戻り先を残したまま、人のファイルを別名で保存してください。

擬人化の枝は、さらに別名です。耳の語を足す前に、動物の種類の名詞が残っていないかを見ます。残った名詞は、人の体の上に動物の頭を戻します。耳だけになったことを確認してから生成します。頭身の語を、この確認の日に足さないでください。頭の大きさと耳の数を同じ日に動かすと、耳が頭の輪郭に溶けます。

二匹にしたくなったときは、一匹のファイルが三枚そろってからです。そろったファイルをコピーし、距離を空けた構図を新しく書きます。一匹の正向に、もう一匹の名詞を足すだけでは、体がつながります。つながった枚は直さず、コピー元からやり直します。

布の語が混ざった枚は、ぬいぐるみのフォルダへ移すか、捨てます。毛の語を足して布を消したつもりでも、縫い目が残ることがあります。残ったら、そのファイルは生きた動物の起点に戻しません。起点は、布の語を一度も書いていない枚です。`,
      },
      {
        title: '野生動物・鳥・海の動物',
        content: `野生の枚は、種類を一つ、住む場所を一つです。ライオンと鹿を同じ強さにすると、たてがみと角が平均になります。森の樹種そのものは [森のプロンプト](/guides/forest-prompt-guide) です。この節では、動物のうしろに場所を短く置くところまでです。人は置きません。

**ライオン。草原**

\`\`\`prompt
lion, standing, savanna,
soft daylight, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra legs, extra lions, text
\`\`\`

**鹿。森の縁**

\`\`\`text
deer, standing, forest edge,
soft daylight, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra legs, extra deer, text
\`\`\`

**フクロウ。枝の上**

\`\`\`prompt
owl, perched on a branch, dusk,
soft light, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra wings, extra owls, text
\`\`\`

**ペンギン。雪の岸**

\`\`\`text
penguin, standing, snowy shore,
soft daylight, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra penguins, text
\`\`\`

**イルカ。海面**

\`\`\`prompt
dolphin, leaping above the sea surface,
soft daylight, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra dolphins, fish, text
\`\`\`

ライオンのたてがみが消えるときは、種類の語が lioness になっていないかを見ます。たてがみが要る日は \`lion\` を残します。鹿の角が増えすぎるときは、角の数を書かず、横からの一枚に戻します。フクロウの翼の枚数は書きません。ペンギンが鳥の平均に戻るときは、雪の岸を残し、\`small bird\` を消します。イルカが魚になるときは、\`fish\` をネガティブに残し、海面を一つにします。`,
      },
      {
        title: '動物の動き・しぐさ',
        content: `動きは一つです。既存のポーズ表にある寝る、丸まる、伸び、走る、跳ぶに加えて、あくび、転がる、飛ぶ、泳ぐを足します。二つを同じ強さにすると、足が二組になります。猫のポーズの細目は、前の「ポーズ」の節のままです。

| 動き | まず書く英語 | メモ |
|---|---|---|
| 走る | \`running\` | 横から。正面と同時に強くしない |
| 跳ぶ | mid leap | 自然な英語。翼は書かない |
| 寝る | \`sleeping\` | 体の下に足が隠れる |
| 丸まる | curled up | 自然な英語。尻尾と混ぜない |
| 伸び | \`stretching\` | 前足だけ |
| あくび | yawning | 自然な英語。口は一つ |
| 転がる | rolling over | 自然な英語。仰向けは短く |
| 飛ぶ | flying | 鳥だけ。猫や犬には足さない |
| 泳ぐ | swimming | 水面か、水中を一つ |

**あくびをする猫**

\`\`\`text
cat, yawning, sitting,
soft daylight, simple background, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra mouths, extra legs, text
\`\`\`

**転がる犬。短い毛**

\`\`\`prompt
dog, rolling over, short fur,
soft daylight, simple background, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra legs, running, text
\`\`\`

**飛ぶ小鳥。翼の数は書かない**

\`\`\`text
small bird, flying, sky background,
soft daylight, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra wings, extra birds, text
\`\`\`

あくびの枚で口が二つになるときは、looking at camera を外し、横顔に戻します。転がる枚で足が増えるときは、走る語が残っています。消して、rolling over だけにします。飛ぶ枚に猫の語が残っていると、翼のある猫になります。飛ぶのは鳥のファイルだけです。泳ぐ枚では、水面と水中を同時に強くしません。`,
      },
      {
        title: 'かわいい動物イラストを素材にする',
        content: `素材にする枚は、動物を一つ、背景を白か無地、媒体を一つです。写真と水彩とフラットを同じ強さにすると、輪郭が平均になります。水彩の紙とにじみは [水彩のプロンプト](/guides/watercolor-prompt-guide) です。この節では、動物を素材として切り出しやすいところまでです。文字は入れません。

**水彩のうさぎ。白背景**

\`\`\`prompt
rabbit, watercolor illustration, sitting,
white background, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra ears, photorealistic, text
\`\`\`

**フラットなステッカー風の猫**

\`\`\`text
cat, flat sticker illustration, sitting,
simple white background, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra legs, photorealistic, text
\`\`\`

**白い背景の小鳥。素材用**

\`\`\`prompt
small bird, illustration, perched,
white background, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra wings, photorealistic, text
\`\`\`

背景に模様が残るときは、景色の語を消して white background だけに戻します。ステッカーの縁が厚いときは、sticker の語を弱め、flat illustration に言い換えます。切り出し用の枚に影を強く足すと、背景が灰色になります。影は、輪郭が三枚そろってから弱く足します。`,
      },
      {
        title: '冬とお正月の動物',
        content: `季節は一つです。雪と正月を同じ強さにすると、地面の色が平均になります。雪の降り方そのものは [雪・冬のプロンプト](/guides/snow-winter-prompt-guide) です。年賀状の余白と、文字を入れない書き方は [AI年賀状プロンプト](/guides/new-year-card-ai-prompt-guide) です。2027年は未年なので、羊を主題にする枚を置きます。文字の「未」や賀詞は、画像の中に書かせません。

**雪の中の猫**

\`\`\`text
cat, sitting, light snow,
soft daylight, no people, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra legs, text
\`\`\`

**2027年の未年。羊。文字は無い**

\`\`\`prompt
sheep, standing, grassy field,
soft daylight, no people, no text, no letters
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra sheep, text, letters
\`\`\`

雪の枚で猫が白く溶けるときは、毛色を一つ残し、雪は light snow までにします。羊の枚に goat が混ざるときは、goat をネガティブに残し、\`sheep\` だけにします。正月の飾りを足す日は、動物の種類が三枚そろってからです。飾りと文字を同じ日に足すと、賀詞の崩れた字が先に出ます。`,
      },
      {
        title: 'ペットの証明写真・ポートレートをChatGPT・Geminiで作る',
        content: `「ペット 証明写真 プロンプト」「chatgpt 動物 プロンプト」「gemini 犬 プロンプト」で欲しいのは、自分のペットの模様を残したまま、無地の背景で顔を整える文です。使う写真は、自分のペットだけです。他人のペットは使いません。公的な書類の代わりにはなりません。人の証明写真は [証明写真プロンプト](/guides/id-photo-ai-prompt-guide) です。模様を残す一般の頼み方は、前の「自分の写真を文で頼む」の節です。

**自然文。模様を残して証明写真風**

\`\`\`text
添付した、自分のペットの写真だけを使ってください。
毛色と模様と耳の形は、写真のまま残します。
無地の薄い灰色の背景で、正面を向いたポートレートを作成して。
人は描かない。文字は入れない。首輪の文字も消す。
\`\`\`

**自然文。犬の顔を残して背景だけ替える**

\`\`\`prompt
同じ自分の犬の写真です。顔の模様と耳の形は変えない。
背景だけを無地の白にして、胸から上のポートレートを作成して。
ほかの犬や人は足さない。文字は入れない。
\`\`\`

模様が平均の色に戻ったときは、変えるものを背景だけに減らします。画風と背景を同じ文に書くと、模様が先に動きます。通った文は、証明写真風、白背景、と名前を分けて保存し、次の依頼は最初の写真からやり直してください。`,
      },
    ],
    faq: [
      {
        q: '足が増えます',
        a: 'ポーズを一つにし、本数は正向に書きません。ネガティブの extra legs を残します。人と一緒の枚では、人数を一人、動物を一匹に戻してください。',
      },
      {
        q: '猫の毛色が平均になります',
        a: '三毛、ハチワレ、縞のうち、今日の一つ以外を消します。色は、種類が三枚同じに見えてから足してください。',
      },
      {
        q: '自分のペットの模様が変わります',
        a: '変えるものを、画風か服か背景のどれか一つに減らします。公式ヘルプは、模様が必ず残るとは書いていません。残したい色は文章でも繰り返し、次の依頼は最初の写真からやり直します。',
      },
      {
        q: '擬人化が幼く見えます',
        a: '1 adult woman または 1 adult man と adult を先頭に残し、閉じた日常着にします。頭身を下げる語と、動物の胴の語は、この節では使いません。',
      },
      {
        q: '二匹が一体になります',
        a: '種類を一匹に戻し、もう一方はネガティブに残します。二匹が要る枚は、一匹のファイルが安定してから、距離を空けた新しいファイルにします。',
      },
      {
        q: 'ぬいぐるみと生きた動物はどう分けますか',
        a: '布と縫い目はぬいぐるみのページ、毛のある動物と自分のペットの写真はこのページです。plush が残った生きた動物のファイルは、布の語を消してから再生成します。',
      },
      {
        q: 'ライオンやフクロウの英語は何と書きますか',
        a: 'ライオンは lion、鹿は deer、フクロウは owl、ペンギンは penguin、イルカは dolphin です。種類の直後に、草原や森の縁や枝の上など、住む場所を一つ足します。場所を二つ書くと、足元が平均になります。',
      },
      {
        q: 'ペットの証明写真風はどう頼みますか',
        a: '自分のペットの写真だけを使い、毛色と模様と耳の形は写真のまま残す、と文で繰り返します。変えるのは背景を無地にすることだけです。公的な書類の代わりにはなりません。',
      },
    ],
  },

  'logo-prompt-guide': {
    sections: [
      {
        title: 'ロゴは種類を一つにする',
        content: `「ロゴ プロンプト」「chatgpt ロゴ プロンプト」「ai ロゴ プロンプト」で探しているのは、文字の組み方と、印の形と、背景の抜き方と、できた文字の確認です。検索では、ChatGPT や Gemini でロゴを頼む、生成AIのロゴ、タイトルロゴ、配信のロゴ、服の上の印、画像生成のロゴが一緒に出ます。

このページは、オリジナルの印と、オリジナルの短い名前を担当します。SNS やアプリのアイコンとしての枠は [アイコンのAIプロンプト](/guides/icon-prompt-guide) です。役割は一行で分けます。アイコンのページは使う枠、このページは印と名前です。括弧や重みの記号は [プロンプトの記号の意味](/guides/prompt-symbols-guide)、画像を文章で頼む手順は [ChatGPTの画像生成](/guides/chatgpt-image-generation-guide)、主題から書く順番は [画像生成AIのプロンプトの書き方](/guides/image-generation-prompt-guide) です。モデルごとの利用条件は [Stable Diffusionの商用利用](/guides/stable-diffusion-commercial-use-guide) です。このページは、法的な保証をしません。

既存のブランドのロゴ、有名なタイトルの文字組み、他人のマスコットは真似しません。例に出す名前は架空です。自分の新しい名前に替えてください。実在の店や配信者の名前には替えません。

2026年11月時点の書き方です。バージョンによって表示名や仕様が違うことがあります。最新の情報は公式ヘルプを確認してください。表の長い句は自然な英語で、公式タグとしては断定しません。

重みは目安です。\`(emblem:1.2)\` のように 1.1 から 1.3 で一つです。文字として残すときは \`\\(emblem:1.2\\)\`、NovelAI は \`{emblem}\` と \`[emblem]\` です。LoRA は末尾の \`<lora:名前:0.6>\` だけです。横長のタイトルは、文末の \`--ar\` を置けるツールに限って使います。

一枚につき、種類を一つ、色を一つ、背景を一つです。文字のロゴと、絵のマスコットを同じ強さにすると、字が絵の中に溶けます。`,
      },
      {
        title: 'ロゴの種類',
        content: `種類は、文字が主役か、印が主役かで分けます。両方を同じ強さにすると、読めない字と、平均の紋章が同時に出ます。

| 種類 | 書き方 | 中身 |
|---|---|---|
| 名前の文字 | wordmark | 自然な英語。単語が一つ |
| 頭文字 | lettermark | 自然な英語。文字は少ない |
| 紋章 | \`emblem\` | 形が先。文字は入れない方が安定する |
| マスコット | mascot logo | 自然な英語。動物は一種類。人は大人 |
| 印だけ | icon mark | 自然な英語。枠の使い方はアイコンのページ |
| 抽象的な印 | abstract mark | 自然な英語。モチーフは一つ |

マスコットに人を置くときは、\`1 adult\` を残し、閉じた服にします。動物のマスコットは人数を書かず、種類を一つにします。既存のキャラクターのシルエットは書きません。

**文字の無い紋章**

\`\`\`
simple emblem, one circle and one leaf,
flat color, centered, white background, no letters, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, letters, text, watermark
\`\`\`

**抽象的な印。モチーフは一つ**

\`\`\`
abstract mark, one mountain shape, flat color,
centered, white background, no letters, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, letters, text, photorealistic
\`\`\`

頭文字と名前の全文を同じ強さにすると、字が二重になります。名前を出す枚では wordmark だけ、頭文字の枚では lettermark だけにしてください。紋章に単語を足したくなったら、いったん文字の無い版を保存し、文字は後の節の手順で確認してから足します。先に足すと、崩れた字が円の中を埋めます。

マスコットを試す日は、印のファイルとは別にします。人を置くなら、\`1 adult woman, adult\` か \`1 adult man, adult\` から書き、閉じた服、胸から上、文字は無し、です。動物のマスコットは人数を書かず、種類を一つにします。人の行と動物の行を同じ文に残すと、耳と腕が同じ関節になります。マスコットが決まったあとに、円の枠を弱く一つ足すかどうかは、次の日です。同じ日に枠と服と種類を動かすと、どれも平均の形になります。

抽象的な印で、山と波と葉を見比べるときは、色と余白と白背景を固定します。三つを一つの文に書いてから消すより、一語だけのファイルを三枚保存した方が、輪郭の差が残ります。差が見えない枚は、モチーフが小さすぎます。余白を少し減らす前に、モチーフの語を先頭へ移してください。余白を先に削ると、形が枠で切れて、切れた線が別の記号に見えます。切れた枚は採用しません。`,
      },
      {
        title: 'スタイル、色、背景',
        content: `スタイルは一つ、色は一つか二つまでです。フラットと、立体と、写真を同じ強さにすると、影だけが別のロゴになります。

| スタイル | 書き方 | 向き |
|---|---|---|
| フラット | \`flat design\` | 影を弱く |
| ミニマル | \`minimal\` | モチーフは一つ |
| ベクター風 | vector style | 自然な英語。実ファイルは後で作る |
| 線 | \`line art\` | 塗りを足しすぎない |
| グラデーション | \`gradient\` | 色は二つまで |
| レトロ | \`retro\` | 時代を一つ |
| 和の余白 | japanese style, ample margin | 自然な英語。作品名は書かない |

背景は、白か、単色かです。2026年11月時点の ChatGPT の公式ヘルプは、ChatGPT Images が、背景を透明にする指示に従える、と書いています。同じ記事は、文字を足す指示と、画像の中の細部を足す指示にも従える、と書いています。保存形式の名前は版で違うことがあるので、このページでは書きません。出典は <a href="https://help.openai.com/en/articles/11084440-images-in-chatgpt" rel="nofollow noopener" target="_blank" class="text-sky-600 hover:underline">Images in ChatGPT</a> です。Gemini で同じ指定が通るかは、そのときのヘルプを確認してください。白背景は、どちらにも文章で頼めます。

**線だけの印。白背景**

\`\`\`
line art, one leaf, centered, ample margin,
white background, no letters, no text, no people
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, letters, text, photorealistic
\`\`\`

**自然文。透明な背景を頼む**

\`\`\`
文字の無い抽象的な印を作成して。
円が一つ、葉の形が一つ。フラットな一色。
背景は透明。ほかの文字は入れない。人は描かない。
Negative: ${NEGATIVE_BODY}, ${NEGATIVE_AGE}, person, letters, text
\`\`\`

ダウンロードしたファイルの背景がまだ白いときは、その枚を下絵にして、デザインツールで背景を抜きます。生成の指示を長くして、同じ失敗を繰り返さないでください。色が三つを超えた枚は、主色を一つに戻してから、差の色を一つだけ足します。`,
      },
      {
        title: 'タイトルロゴと、ブランドの説明',
        content: `動画、配信、ゲームのタイトルに使う文字は、自分で考えた新しい名前だけです。既存の作品、既存の配信者、既存の会社の文字組みは参考にしません。例の KITAMADO は架空の名前です。生成の前に、自分の名前へ替えてください。

ChatGPT の公式ヘルプは、ポスターやロゴなどのテンプレートから始められる、と書いています。サイドバーから Images を開き、Templates を選ぶ、という手順です。表示名は、言語やバージョンで違うことがあります。テンプレートが無い画面では、文章だけで頼んでください。同じヘルプは、画像をアップロードして変更を頼む方法と、範囲を選ぶ方法も書いています。選択は常に正確ではなく、編集は選んだ範囲の外まで及ぶことがある、とも書いています。

ブランドを文章で説明するときは、誰向けか、何の印か、色は何か、文字は何字か、を短く分けます。歴史や理念を長く書くと、画面の中に説明文が描かれます。説明はプロンプトの外に残し、画像には見える要素だけを書きます。

**自然文。架空のタイトルを一行**

\`\`\`
配信のタイトルロゴを作成して。
文字は KITAMADO の一語だけ。架空の名前です。
太めの字、一色、横一列、余白を広く。
ほかの単語は入れない。人は描かない。背景は白。
Negative: ${NEGATIVE_BODY}, ${NEGATIVE_AGE}, person, extra words, text errors
\`\`\`

服の上に置く印は、文字の無い形にします。布の上の小さい字は、さらに崩れやすいです。シャツにオリジナルの円を一つ、までにして、単語は後からデザインツールで載せるかどうかを決めてください。既存ブランドの形に似せる指示は書きません。

名前を替えたあとは、前の名前が会話に残っていないかを見ます。残っていると、二つの単語が同じ行に出ます。新しいチャットで、今日の名前だけを書き直した方が確実です。`,
      },
      {
        title: '文字は確認して、デザインツールで仕上げる',
        content: `画像の中の文字は、ツールごとに公式の書き方が違います。この節は、2026年11月時点に公式ページで読めた範囲だけを転記します。

OpenAI の Learn は、画像の中の文字は短くし、正確な文言を引用符で囲み、大文字と小文字を保ち、書体、大きさ、色、位置を指定する、としています。珍しい名前は、正確さが要るときに一文字ずつ示す、とも書いています。情報量の多い文字や、本番で使う組版は、一語ずつ確認し、必要なときはデザインツールで仕上げる、とも書いています。出典は <a href="https://learn.chatgpt.com/docs/image-generation" rel="nofollow noopener" target="_blank" class="text-sky-600 hover:underline">Image generation（ChatGPT Learn）</a> です。綴りが必ず正しい、とは書いていません。

Gemini の公式ヘルプは、テキストの描画が改善され、対応している言語では、より正確な綴りの文字を画像に足せる、としています。同じヘルプは、モデルによって機能が違う、とも書いています。出典は <a href="https://support.google.com/gemini/answer/14286560?hl=ja" rel="nofollow noopener" target="_blank" class="text-sky-600 hover:underline">Gemini アプリで画像を生成、編集する</a> です。Google の別の案内は、小さい文字や細かい部分、正確な綴りは、完全にはいかないことがある、と制限を書いています。出典は <a href="https://blog.google/products-and-platforms/products/gemini/prompting-tips-nano-banana-pro/" rel="nofollow noopener" target="_blank" class="text-sky-600 hover:underline">Nano Banana Pro のプロンプトのヒント</a> です。

タグ型のモデルでは、文字を正向に書くと、崩れた字が出ることがあります。このページのシンボルは、文字を書かせません。単語が必要な枚は、自然文のツールで短い一語を試し、一文字ずつ見て、違っていればデザインツールで置き換えます。特定の製品名は勧めません。ベクターとして拡大するときも、同じ道具で線を引き直します。生成した画像は、多くの場合、点の集まりです。

**確認してから仕上げるメモ**

\`\`\`
確認すること
1. 単語は一つか
2. 一文字ずつ、指定した綴りと一致するか
3. ほかの単語が余白に無いか
違っていたら、デザインツールで文字を置き、印の形だけを下絵に残す
\`\`\`

一文字だけ違う枚を、プロンプトを長くして直そうとしないでください。Learn の手順でも、本番の組版は確認したうえでデザインツールに回します。直した版を、生成画像と別の名前で保存すると、どの字を手で置いたかが残ります。

引用符の中には、置きたい単語だけを入れます。書体や色の指示を引用符の中へ入れると、その指示まで字として描かれることがあります。書体、大きさ、色、位置は、引用符の外です。大文字で残したい名前は、引用符の中も大文字のままにします。小文字に直した会話と、大文字の会話を混ぜると、字の高さが平均になります。

一文字ずつ示すのは、珍しい名前で、正確さが要るときだけにします。普通の短い単語まで一文字ずつに分解すると、文字のあいだに余白が空きすぎることがあります。まず一語を引用符で試し、違っていたらデザインツールへ回す、の順です。分解は、その一語が短いのに何度も違うときだけです。

小さい字を隅に足す依頼は、Google の案内が制限として書いている範囲に当たりやすいです。隅の標語は、画像に入れず、余白の外のキャプションにします。画像の中に残すなら、短い一語を、広い余白の中央か上に、大きく一つです。二行に分けた枚は、行のあいだで字が混ざることがあります。一行に戻してから、もう一度だけ見てください。`,
      },
      {
        title: 'シンボルをタグで書く',
        content: `Stable Diffusion のようにタグで書く枚は、文字の無い印に限定します。単語、頭文字、標語は正向に置きません。ネガティブの text を残します。

モチーフは一つです。葉、山、波、円、のどれかです。四つを並べると、紋章が説明図になります。色は一つ。背景は白。人を足す枚は、マスコットとして \`1 adult\` と閉じた服を書き、印とはファイルを分けます。

**葉が一つ。白背景**

\`\`\`
flat design, minimal, one leaf shape, centered,
ample margin, white background, no letters, no text, no people
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, letters, words, watermark, text
\`\`\`

**波が一つ。線だけ**

\`\`\`
line art, one wave shape, centered,
white background, no letters, no text, no people
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, letters, text, gradient
\`\`\`

印が端で切れるときは、余白の語をモチーフの直後へ移します。切れた先を重みで太くすると、形が枠いっぱいに広がって、また切れます。太さより、余白を先に戻してください。写真のような陰影が乗った枚は、\`photorealistic\` が残っています。消して、\`flat design\` を先頭に戻します。`,
      },
      {
        title: '権利と、真似ないこと',
        content: `ロゴは、形が既存の標章に似ているだけで、使えなくなることがあります。このページは、法律の判断をしません。商用に使う前に、同じ名前や似た形が無いかを、自分で調べてください。調べた記録は、生成した日と一緒に残します。

OpenAI の Learn は、特定のブランドや製品や作者や作品を真似るのではなく、一般的な、またはオリジナルのデザインを頼む、としています。出典は、前の節と同じ Learn のページです。既存ロゴの画像をアップロードして、それに似せる手順は書きません。

Stable Diffusion を使う枚は、モデルと、足したファイルのライセンスが別です。確認の順番は商用利用のページにあります。あのページの要約は、許可の一覧ではありません。原文とこのページの文が違って見えたときは、ライセンスの原文を採ってください。売ってよいかを、このガイドが保証することはありません。

**オリジナルの円。既存の形は指定しない**

\`\`\`
original abstract mark, one circle, flat color,
white background, no letters, no text, no people
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, letters, text, watermark
\`\`\`

出力を見たときに、知っているロゴを思い出せる枚は、採用しません。思い出したら、モチーフを一つ別の形に替えて、最初から出します。色を変えただけでは、輪郭の記憶が残ります。輪郭を替えてください。`,
      },
      {
        title: 'アイコンと分けて残す',
        content: `アイコンは、プロフィールやアプリの枠です。ロゴは、名前と印です。枠の中にロゴを縮小して置く枚は、両方のファイルが安定してから作ります。最初から枠と文字とマスコットを一つに書くと、どれも中途半端になります。

**自然文。印だけで、枠は指定しない**

\`\`\`
オリジナルの印を一つ作成して。
山の形が一つ、フラットな一色、中央、余白は広く、背景は白。
文字は入れない。人は描かない。既存のロゴには似せない。
Negative: ${NEGATIVE_BODY}, ${NEGATIVE_AGE}, person, letters, text
\`\`\`

保存名は、種類です。紋章、抽象、線の葉、タイトルの下絵、です。文字を手で置いた版は、下絵と違う名前にします。下絵の上に字が残ったファイルを、次の生成の入力にしないでください。崩れた字が、次の印の中に戻ります。

今日直すのは、種類か、色か、文字の確認か、の一つです。三つを同じ会話で直すと、透明にしたつもりが、モチーフまで別の形になります。一つ直したら、その版を保存して、会話を分けるか、変更点を一文に減らしてください。

比較のメモは、種類、色、背景の三行です。文字を試す日は、印の形を固定し、単語を一つだけ足します。形も同時に替えると、字が崩れたのか、形が字を押したのかが分かりません。崩れた字の枚は、下絵のフォルダに戻しません。下絵は、文字を一度も書かせていない版です。

名前を替えた会話は、古い名前を検索してから送ります。会話の上の方に前の単語が残っていると、新しい一語の横に古い一語が出ます。見つからなければ、新しいチャットで今日の名前だけを書き、色と余白は短く繰り返します。繰り返すのは、見える要素だけです。由来や標語は、画像の外のメモに残します。

服の上の印を試す日は、ロゴの下絵が文字を含んでいないかを先に見ます。文字の無い円を、閉じたシャツの胸に一つ、までです。シャツの柄と印の形を同じ日に変えないでください。柄が勝つと、印がボタンに見えます。柄の無いシャツで印の位置が決まってから、服のページの語を一つだけ足します。

セットで色だけを替えるときは、形のファイルをコピーして、色の語を一つ入れ替えます。グラデーションをその日に足すと、色の比較になりません。グラデーションは、単色が三枚そろったあとの別の枝です。枝には、色が二つまで、と書いてから生成します。三つ目の色が余白に出たら、その枝は捨てます。

権利のメモは、生成の日、モチーフの名詞、調べた名前、の三行です。三行が空のファイルは、公開用のフォルダへ移しません。似ていると感じた輪郭は、その場で捨てて、名詞を別の形にします。あとから色だけを変えて残すと、輪郭の記録が消えて、なぜ捨てなかったのかが残りません。

アイコンの枠へ縮小するのは、文字の確認が終わった版だけです。確認前の下絵を枠に入れると、崩れた字が小さい余白でさらに読めなくなります。枠の作業はアイコンのページ、文字の置き直しはこのページ、と日を分けてください。`,
      },
    ],
    faq: [
      {
        q: '文字が崩れます',
        a: '単語を一つに減らし、引用符で綴りを指定して、一文字ずつ見ます。違っていたら、デザインツールで文字を置き、印だけを下絵に残します。公式ページは、本番の組版を確認するよう書いていて、綴りが必ず正しいとは書いていません。',
      },
      {
        q: '背景が透明になりません',
        a: '背景を透明にする指示に従える、と書いているのは、2026年11月時点の ChatGPT の公式ヘルプです。保存された背景がまだ白いときは、デザインツールで抜きます。Gemini で同じ結果になるかは、そのときのヘルプを確認してください。',
      },
      {
        q: '既存のロゴに似てしまいます',
        a: 'その枚は採用せず、輪郭を別のモチーフに替えて最初から出します。色を変えるだけでは輪郭が残ります。既存ロゴの画像を渡して似せる手順は使いません。',
      },
      {
        q: '文字と絵が同時に崩れるのはなぜですか',
        a: 'wordmark と emblem を同じ強さで書いているときです。文字の枚と、印の枚はファイルを分け、印の枚では文字をネガティブに残します。',
      },
      {
        q: '商用に使えますか',
        a: 'このページは法的な保証をしません。商標が無いかを自分で調べ、Stable Diffusion を使うときはモデルごとのライセンスを商用利用のページの順で確認してください。原文が優先です。',
      },
      {
        q: 'アイコンとの違いは何ですか',
        a: 'ロゴは名前と印、アイコンはSNSやアプリの枠です。枠の中に縮小して置くのは、両方のファイルが安定してからです。',
      },
    ],
  },

  'icon-prompt-guide': {
    sections: [
      {
        title: 'アイコンは使い方、ちびは頭身',
        content: `「アイコン プロンプト」「sns アイコン プロンプト」「ai アイコン プロンプト」で探しているのは、プロフィール、自分の写真、アプリ、ペット、ゲームの道具を、小さい枠で見えるように書くことです。検索では、AI のアイコン、イラストのアイコン、メッセージ用の丸い絵、アプリのアイコン、ChatGPT、生成AIが一緒に出ます。

このページは、枠と余白と用途を担当します。頭と体の比率は [デフォルメ・ちびキャラ](/guides/chibi-deformed-prompt-guide) です。役割は一行で分けます。ちびのページは描き方、このページはアイコンとしての使い方です。枠の中をドット絵にするときは [ドット絵のプロンプト](/guides/pixel-art-prompt-guide) です。塗りの名前は [画風プロンプト](/guides/art-style-prompt-guide)、顔の向きは [目線・視線のプロンプト一覧](/guides/gaze-direction-prompt-guide)、書類に出す写真は [証明写真プロンプト](/guides/id-photo-ai-prompt-guide) です。名前と印は [ロゴ作成のAIプロンプト](/guides/logo-prompt-guide)、ペットの種類と毛色は [動物・ペットのプロンプト](/guides/animal-pet-prompt-guide) です。

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、カーディガン、シャツのように閉じた日常着です。胸から上で、顔を中央に置きます。実在の他人、作品のキャラクター、作者名は書きません。自分の写真を使うときだけ、本人の顔を残すよう頼んでください。

2026年11月時点の書き方です。バージョンによって表示名や仕様が違うことがあります。最新の情報は公式ヘルプを確認してください。長い句は自然な英語で、公式タグとしては断定しません。

重みは目安です。\`(portrait:1.2)\` のように 1.1 から 1.3 で一つです。文字として残すときは \`\\(portrait:1.2\\)\`、NovelAI は \`{portrait}\` と \`[portrait]\` です。記号は [プロンプトの記号の意味](/guides/prompt-symbols-guide) です。LoRA は末尾の \`<lora:名前:0.6>\` だけです。正方形に近い枠は、文末の \`--ar\` を置けるツールに限って、正方形として書きます。ピクセル数は書きません。

一枚につき、用途を一つ、画風を一つ、背景を一つです。全身のステッカーと、顔のアイコンを同じ強さにすると、体が枠で切れます。`,
      },
      {
        title: 'SNSのプロフィール',
        content: `プロフィールの絵は、胸から上、顔が中央、背景が単純、です。円に切り抜く前提で、顔のまわりに余白を残します。余白が無いと、円にしたときに耳や肩が欠けます。正方形のまま使う枚も、同じ余白を残しておけば、あとから円にできます。

各サービスの推奨サイズは、そのサービスのヘルプが変わります。このページには書きません。投稿の前に、各サービスの推奨サイズを確認してください。

目線は、カメラを見るのを基本にします。そらす枚は、視線のページの語を一つだけ借り、このページの枠は変えないでください。証明写真は、書類の規格です。アイコンは、プロフィール用です。書類に出す手順は、証明写真のページに残します。

**胸から上。顔は中央**

\`\`\`
1 adult woman, adult, portrait, centered face, bust up,
black hair, white blouse, cardigan,
simple background, soft daylight, looking at viewer, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
full body, extra people, text, watermark
\`\`\`

**円に切り抜く余白**

\`\`\`
1 adult man, adult, portrait, centered face, bust up,
ample margin around the head, shirt, cardigan,
simple background, soft daylight, looking at viewer, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cropped face, full body, text
\`\`\`

背景に景色を足すと、小さい枠で顔が消えます。無地で三枚そろってから、背景の色を一つだけ変えます。柄と景色は、アイコンの枚には入れません。文字を隅に書かせると、崩れた字が肩に乗ります。名前は、画像の外に表示されるプロフィール欄へ置いてください。

円に切り抜く前に、正方形のまま顔の位置を見ます。顔が上に寄った枚を円にすると、あごが残って頭が欠けます。中央の語を人数の直後へ移し、肩の線が枠の下に少し残るところで止めます。肩を完全に消す指定を強くすると、首だけが枠の中に浮くことがあります。胸から上、を残したまま、余白だけを足してください。

左右を向いた枚は、円にすると鼻が端に当たります。プロフィールで横顔が必要な日だけ、視線のページの語を一つ借り、余白は鼻の側を広くします。正面の枚と横顔の枚を一つのセットにしないでください。セットの中で向きが混ざると、余白のルールが平均になります。カメラを見る枚をセットの起点にして、横顔は別名で保存します。

背景の色を肌の色に近付けないでください。近いと、円の境界で顔の輪郭が背景に溶けます。服の色も、背景と一つずらします。三つの色が同じ枚は、小さい枠では一色の円に見えます。差が見えてから、その色をセットの固定色にします。固定したあとに、髪の色まで同じにしないでください。髪まで同じだと、また輪郭が消えます。`,
      },
      {
        title: '自分の写真をイラストにする',
        content: `使う写真は、自分のものだけです。他人の顔、有名人、作品の絵は渡しません。残すのは、顔の特徴と髪型です。変えるのは、線のタッチか、背景を単色にするか、のどれか一つです。

2026年11月時点の ChatGPT の公式ヘルプは、既存の画像をアップロードして、変更を文章で頼める、と書いています。参考として保存した写真を、あとから \`@\` で呼ぶ説明もあります。選択は常に正確ではなく、編集は選んだ範囲の外まで及ぶことがある、とも書いています。出典は <a href="https://help.openai.com/en/articles/11084440-images-in-chatgpt" rel="nofollow noopener" target="_blank" class="text-sky-600 hover:underline">Images in ChatGPT</a> です。OpenAI の Learn は、実在の人物を描くときは参考の写真を渡し、使う許可があることを確認する、としています。出典は <a href="https://learn.chatgpt.com/docs/image-generation" rel="nofollow noopener" target="_blank" class="text-sky-600 hover:underline">Image generation（ChatGPT Learn）</a> です。

Gemini の公式ヘルプは、アップロードした画像の編集を頼め、編集は18歳以上が対象だと書いています。人物やキャラクターの外見を維持できる機能も挙がっています。必ず同じ顔になる、とは書いていません。出典は <a href="https://support.google.com/gemini/answer/14286560?hl=ja" rel="nofollow noopener" target="_blank" class="text-sky-600 hover:underline">Gemini アプリで画像を生成、編集する</a> です。料金や枚数は書きません。最新の情報は公式ヘルプを確認してください。

**自然文。顔を残して胸から上**

\`\`\`
添付した、成人の自分の写真だけを使ってください。
顔の特徴と髪型は残します。年齢の印象も変えない。
胸から上、顔は中央、背景は単色、イラストの線にする。
文字は入れない。作成して。
Negative: ${NEGATIVE_BODY}, ${NEGATIVE_AGE}, different person, text
\`\`\`

顔が別人になった枚は、次の入力にしません。最初の写真に戻り、変えるものを線のタッチだけに減らします。服と背景とタッチを同じ文に書くと、顔が先に動きます。通った版は、線、単色背景、と名前を分けて保存してください。`,
      },
      {
        title: 'アニメ、ちび、フラット、水彩',
        content: `画風は一つです。アニメの線、頭を大きくする描き方、影の無い塗り、水彩を同じ強さにすると、枠の中で媒体が割れます。頭身の衝突はちびのページ、媒体の名前の全体は画風のページです。

アイコンで使うときも、人は大人です。\`chibi\` は頭身の語で、年齢を下げる語ではありません。\`adult\` を消さないでください。水彩の紙の質感を、フラットの枚に残すと、背景が汚れます。

| 画風 | 書き方 | アイコンでの注意 |
|---|---|---|
| アニメの線 | \`anime style\` | 線は太めの一つ |
| 頭を大きく | \`chibi\` | それでも成人。全身にはしない |
| 影を少なく | \`flat color\` | 背景も単色 |
| 水彩 | \`watercolor\` | 紙の汚れが枠を埋めることがある |

**フラット。胸から上**

\`\`\`
1 adult woman, adult, flat color, portrait, centered face,
black hair, white blouse, simple background, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
photorealistic, full body, text
\`\`\`

**頭は大きい。年齢の語は残す**

\`\`\`
1 adult man, adult, chibi, portrait, centered face,
shirt, simple background, looking at viewer, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
full body, photorealistic, text
\`\`\`

水彩が写真に戻るときは、\`photorealistic\` を消します。ちびが普通の頭身に戻るときは、\`chibi\` が後ろに落ちています。人数の直後へ移し、全身の語は外します。アイコンの枠で全身を残すと、顔が点になります。

線の太さを変える日は、画風の名前を固定します。アニメの線を太くする枚で、フラットの語を消すと、太さが変わったのか、塗りが変わったのかが残りません。太さの語は一つだけ足し、色は前日のファイルのままにします。水彩の紙の色を変える日は、線の太さを動かしません。紙が汚れて顔が隠れたら、紙の質感を外して、単色の背景に一度戻します。戻した枚で顔の位置が中央なら、その枚を起点にして、紙の質感を弱く再挑戦します。強い紙のまま顔を中央へ直そうとすると、染みが顔の輪郭として残ります。`,
      },
      {
        title: 'アプリのアイコン',
        content: `アプリの絵は、角の丸い正方形、フラット、モチーフが一つ、文字が無い、です。単語をアイコンの中に書かせると、小さい枠で字が崩れます。名前は、ストアの表示名の欄に置きます。ピクセル数と、角の半径の数値は、各ストアのヘルプを確認してください。このページには書きません。

モチーフは、葉、星、杯、本、のどれか一つです。四つを並べると、説明図になります。人を置くアプリの絵も、大人の胸から上にします。既存のアプリの形は真似しません。

**角の丸い正方形。葉が一つ**

\`\`\`
app icon, rounded square, flat color, one leaf,
centered, ample margin, no letters, no text, no people
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, letters, text, photorealistic
\`\`\`

**星が一つ。影は弱い**

\`\`\`
app icon, rounded square, flat color, one star,
centered, simple background, no letters, no text, no people
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, letters, words, text
\`\`\`

角が直角のままの枚は、rounded square が後ろに落ちています。先頭へ移します。モチーフが枠に当たる枚は、余白の語を足す前に、モチーフを一つに減らします。二つ残っていると、余白を増やしても、もう一方が端に張り付きます。

アプリの絵に影を足す日は、形が三枚そろってからです。影の方向は一つです。左右から同時に書くと、モチーフが二重に見えます。光沢の語は、フラットの枚には足しません。足すと、角の丸い面だけが別の素材になります。立体が欲しいセットは、フラットのセットとはフォルダを分け、同じ日に両方を直しません。

人をアプリの絵の中央に置くときは、プロフィールの節と同じく、大人の胸から上です。全身の語をアプリの正方形に残すと、顔が点になって、モチーフとしての強さが消えます。顔の点を大きくするために重みを上げる前に、全身を消してください。消したあとも点が残るなら、そのファイルはプロフィール用に戻し、アプリの絵は葉か星かの物体にします。人と物体を同じアイコンに置かないでください。置いた枚は、セットの起点にしません。`,
      },
      {
        title: 'ペットと、ゲームの道具',
        content: `ペットのアイコンは、顔が中央の一匹です。毛色の表と、自分の写真の頼み方は動物のページです。この節は、枠だけを足します。ぬいぐるみの縫い目は入れません。

ゲームの道具は、オリジナルの形を一つです。既存の作品のアイテム名、既存の記号は書きません。瓶、鍵、本、のどれか一つにします。人が持つ枚は、大人の手を一つだけで、道具のアイコンとはファイルを分けます。

**猫の顔。中央**

\`\`\`
cat, face, centered, simple background,
soft daylight, no people, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, extra cats, text
\`\`\`

**オリジナルの鍵。文字は無い**

\`\`\`
game item icon, one simple key, flat color,
centered, ample margin, no letters, no text, no people
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, letters, text, extra items
\`\`\`

ペットの耳が枠で切れるときは、余白を顔のまわりに足し、全身の語を消します。鍵が実在のロゴに見える枚は、採用せず、歯の形を単純な波に替えて最初から出します。動物のページで決めた毛色を、この枠のファイルへ持ってくるときは、色の語を一つだけにして、ポーズは座るか、顔だけかに固定します。瓶のセットを作る日は、鍵のファイルをコピーせず、瓶だけの文を新しく書きます。コピーした鍵の歯が瓶のラベルに残ると、文字の無い約束が破れます。ラベルは描かせず、瓶の輪郭だけを一つ残してください。`,
      },
      {
        title: 'セットで揃える、サイズは確認する',
        content: `セットは、線の太さ、背景、余白、モチーフの数を固定して、中身だけを替えます。葉のセットなら、色を一つずつ替えるか、葉の種類を一つ替えるかです。両方を同じ日に替えると、どの条件が揃えたのかが残りません。

サイズは、書き出しの前に各サービスの推奨を見ます。正方形で作った枚を、横長のバナーに引き伸ばさないでください。引き伸ばすと、顔が楕円になります。円に切るときは、顔が中央の枚だけを使います。

| 揃えるもの | 固定 | 替えるもの |
|---|---|---|
| 線 | 同じ太さ | モチーフ |
| 背景 | 同じ単色 | モチーフの色を一つ |
| 余白 | 同じ広さ | 中身 |
| 人数 | ゼロか、大人一人 | 髪か小物を一つ |

**セットの起点。葉**

\`\`\`
app icon, rounded square, flat color, one leaf,
same margin, centered, no letters, no text, no people
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, letters, text, gradient
\`\`\`

二枚目は、この文をコピーして、葉の色の語を一つだけ替えます。角の丸みの語を同時に変えないでください。セットの途中で画風を水彩にすると、その一枚だけ紙の質感が混ざります。画風を変える日は、セットを最初から別のフォルダで作ります。

推奨サイズの数字を、プロンプトの中に書いても、出力の画素がその数になるとは限りません。数字は各サービスのヘルプに残し、プロンプトには正方形か、余白かを書きます。`,
      },
      {
        title: '自然文と、ロゴとの分担',
        content: `文で頼むときも、用途を先頭に書きます。プロフィールなのか、アプリなのか、道具なのかです。ロゴのページで作った印を、アイコンの中央に置きたいときは、印のファイルが文字を含んでいないかを先に見ます。崩れた字が付いた下絵を渡すと、アイコンの余白に字が戻ります。

**自然文。プロフィール**

\`\`\`
成人の女性のプロフィール用の絵を作成して。1 adult woman, adult。
胸から上、顔は中央、白いブラウス、単色の背景。
円に切り抜いても顔が欠けない余白。文字は入れない。
Negative: ${NEGATIVE_BODY}, ${NEGATIVE_AGE}, full body, text
\`\`\`

**自然文。文字の無いアプリの絵**

\`\`\`
アプリのアイコンを作成して。角の丸い正方形。
フラットな一色、星を一つ、中央、余白あり。
文字は入れない。人は描かない。既存のアプリには似せない。
Negative: ${NEGATIVE_BODY}, ${NEGATIVE_AGE}, person, letters, text
\`\`\`

保存名は、用途です。プロフィール、自分の写真の線、アプリの葉、猫の顔、鍵、です。ロゴのタイトル文字は、このフォルダに入れません。今日のファイルが、枠なのか、印なのかを、生成の前に確認してください。枠を直す日に、単語の綴りまで直そうとすると、顔の位置が動きます。綴りはロゴのページの、デザインツールの手順に戻します。

比較のメモは、用途、画風、背景の三行です。三行のうち、動かすのは一行です。プロフィールで線を太くする日は、顔の位置と余白を固定します。余白も同時に広げると、顔が小さくなったのか、線が細く見えているだけなのかが分かりません。円に切り抜く確認は、余白がそろった枚だけで行います。欠けた枚は、余白を足す前に、全身の語が残っていないかを見ます。

自分の写真の枝は、タグの人物テンプレとフォルダを分けます。テンプレが安定したからといって、その服の語を写真の依頼へ全部貼らないでください。貼ると、写真の顔よりテンプレの顔が勝つことがあります。写真の依頼で繰り返すのは、残すものと、今日変える一つだけです。

アプリのセットは、一枚目の文をコピーして色だけを替える、までを同じ日にします。角の丸み、モチーフの数、背景の色を同時に動かしたセットは、揃ったことにしません。揃っていないセットをストア用の書き出しフォルダへ移さないでください。移すと、どの条件が違うのかを後から追えません。

ペットの顔を枠に入れる日は、動物のページで決めた毛色を一つだけ持ってきます。ポーズの語まで一緒に貼ると、顔のアイコンなのに全身の足が出ます。足が出た枚は、顔の語を先頭へ戻し、走るや跳ぶを消します。ゲームの道具のセットも同じです。鍵のセットに瓶を混ぜたファイルは、セットではなく、別の用途です。

ロゴの印を中央に置く日は、文字が無い版だけを入力にします。入力の余白に単語が見えたら、そのファイルは使わず、ロゴのページの下絵に戻ります。アイコン側で単語を消す指示を足すと、顔やモチーフの位置まで動くことがあります。消す作業は、文字を担当するページで終えてから、枠のページへ渡してください。

次の日の一枚目は、用途の名前が付いた起点です。昨日の最後の色替えを、起点の上に開き直さないでください。色替えは枝です。起点には、単色と、モチーフ一つと、文字が無いことが残っています。その三つのどれかが欠けていたら、生成する前にファイルを選び直します。`,
      },
    ],
    faq: [
      {
        q: '顔が枠の端で切れます',
        a: '胸から上に戻し、顔を中央に、頭のまわりの余白を一つ足します。全身の語が残っていると、顔が小さくなって、円にしたときに欠けます。',
      },
      {
        q: '自分の写真の顔が変わります',
        a: 'その枚は次の入力にせず、最初の写真に戻ります。変えるものは、線のタッチか背景の一方だけにします。公式ヘルプは、外見を維持できる機能を挙げていますが、必ず同じ顔になるとは書いていません。',
      },
      {
        q: '文字が入ってしまいます',
        a: '名前やアプリ名を正向から消し、ネガティブに text を残します。単語はプロフィール欄やストアの名前の欄に置き、画像の中には書かせません。',
      },
      {
        q: 'セットの絵柄が揃いません',
        a: '線、背景、余白を固定して、モチーフか色の一方だけを替えます。画風を変える枚は、別のセットとして最初から作ります。',
      },
      {
        q: 'ちびのページとどう分けますか',
        a: 'ちびのページは頭と体の比率、このページはSNSやアプリの枠です。アイコンで頭を大きくするときも、adult は残し、全身にはしません。',
      },
      {
        q: '何ピクセルで書き出しますか',
        a: 'このページには書きません。各サービスの推奨サイズを確認してください。プロンプトには、正方形か、余白かを書きます。',
      },
    ],
  },
}
