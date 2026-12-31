/**
 * Forty-eighth SEO batch (2026-12-31): NovelAI emphasis syntax and gradient hair.
 * Adult, clothed, safe-for-work only. Original examples only.
 * Tag effects vary by model. Descriptive phrases are natural English.
 * NovelAI multipliers follow the official Strengthening & Weakening page checked 2026-12-31.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_48_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'novelai-emphasis-prompt-guide': {
    sections: [
      {
        title: '強調の早見表',
        content: `「novelai 強調 プロンプト」「novelai 強調」「novelai 強調構文」で先に欲しいのは、強める記号、弱める記号、数値の書き方を一枚で見ることです。呪文全体の順番は [NovelAIのプロンプト・呪文の書き方](/guides/novelai-prompt-guide) です。除外の欄は [ネガティブプロンプト](/guides/negative-prompt-guide) です。Stable Diffusion 側の括弧は [Stable Diffusionプロンプト](/guides/stable-diffusion-prompt-guide) です。品質の語は [品質タグ一覧](/guides/quality-tags-prompt-guide) です。画像から呪文を読み返す手順は [NovelAI呪文抽出](/guides/novelai-prompt-extraction-guide) です。このページは、強調と弱めだけを担当します。

直接の答えです。NovelAI で強める記号は \`{ }\`、弱める記号は \`[ ]\` です。数値で指定する形は \`1.5::タグ ::\` で、公式ドキュメントでは V4 以降です。1 未満の数値は弱めます。負の数値は V4.5 以降です。Stable Diffusion の \`(tag:1.2)\` は、NovelAI の強調ではありません。

公式の説明は <a href="https://docs.novelai.net/en/image/strengthening-weakening/" rel="nofollow noopener" target="_blank" class="text-sky-600 hover:underline">Strengthening & Weakening Vectors</a> です。2026年12月31日時点の確認です。画面の表示が違うときは、画面と公式を優先してください。仕様は変わることがあります。このページでは、公式が書いていない上限値は書きません。

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、カーディガン、コート、長いズボンのように閉じた日常着です。公式の作例にある短い人数の語は、本サイトでは使いません。

| 書き方 | 働き | 使える版 | 用途 |
|---|---|---|---|
| \`{tag}\` | 注目を 1.05 倍 | 括弧の強調 | 少し強める |
| \`{{tag}}\` | 1.05 を二回。1.1025 | 括弧の強調 | もう一段だけ足す |
| \`[tag]\` | 注目を 1.05 で割る | 括弧の強調 | 少し弱める |
| \`[[tag]]\` | 1.05 で二回割る | 括弧の強調 | もう一段だけ弱める |
| \`1.5::tag ::\` | 数値で強める | V4 以降 | 倍率を自分で決める |
| \`0.6::tag ::\` | 1 未満で弱める | V4 以降 | 数値で弱める |
| \`-1::tag ::\` | 負の数値 | V4.5 以降 | 一点を外す、反対へ寄せる |
| \`(tag:1.2)\` | NovelAI の強調ではない | Stable Diffusion 側 | 貼り替えない |

閉じ括弧の代わりに、公式は \`::\` でも括弧を閉じられる、と書いています。開きっぱなしの \`{{{\` を数えたくない日は、強調したい範囲のうしろへ \`::\` を置きます。複雑な組み合わせも、各記号の値で計算される、と同じページにあります。まずは、囲むか、数値で閉じるか、のどちらか一つにしてください。

Undesired Content の中では、括弧の見え方が正向と逆になります。\`{ }\` の中はより避けられ、\`[ ]\` の中は避け方が弱くなります。除外側では、最初は括弧を使わない方が安全です。`,
      },
      {
        title: '{}で強める・[]で弱める',
        content: `括弧は、同じタグの強さだけを変えます。髪も服も背景も同じ日に囲むと、どれが効いたのかが残りません。今日囲むのは一つです。

重ねると、その都度 1.05 が掛かります。\`{{white blouse}}\` は二回分です。三段以上は、手が崩れたり、その部品だけが画面いっぱいになったりしやすいので、最初の比較では使いません。

**強調なし。基準**

\`\`\`text
1 adult woman, adult, white blouse, cardigan, long skirt,
upper body, simple background, soft daylight
\`\`\`

ネガティブ（Undesired Content）:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

ブラウスの白が弱い日の基準です。強調を足す前に、この枚を保存します。

**{}でブラウスを強める**

\`\`\`text
1 adult woman, adult, {white blouse}, cardigan, long skirt,
upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

\`{white blouse}\` は、白いブラウスへの注目を 1.05 倍します。カーディガンとスカートはそのままです。白が画面全体へ広がったら、括弧を外して基準へ戻します。

**[]でカーディガンを弱める**

\`\`\`text
1 adult woman, adult, white blouse, [cardigan], long skirt,
upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

\`[cardigan]\` は、カーディガンを 1.05 で割ります。消す指定ではありません。カーディガンがまだ強い日に、もう一段だけ \`[[cardigan]]\` を試します。消したい日は、弱めるより、その語を正向から外す方が先です。

三枚を比べるときは、seed か、同じ設定の再生成か、を固定します。服の色を同じ日に変えないでください。`,
      },
      {
        title: '数値で強調する',
        content: `数値の強調は V4 以降です。\`1.5::\` のうしろから、次の \`::\` までが、その倍率です。閉じの \`::\` を忘れると、そのうしろの語まで同じ倍率になります。公式の例でも、強める範囲の終わりに \`::\` を置いています。

1 未満は弱めます。公式は、弱める数値として 0.0 から 1.0 を挙げています。0 に近いほど弱くなります。消す指定とは別です。

同じ数値グループに、複数のタグを入れられます。公式の例は \`1.5::rain, night ::\` のように、雨と夜を一つの範囲にしています。関係のない部品を同じ範囲へ入れると、両方同時に強くなります。今日の範囲は、一つの意図だけです。

**服を数値で強める**

\`\`\`prompt
1 adult woman, adult, 1.3::white blouse, navy cardigan ::, long skirt,
upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

\`1.3::white blouse, navy cardigan ::\` は、ブラウスとカーディガンを同じ範囲で少し強めます。スカートは範囲の外です。閉じの \`::\` のうしろに、スカートが残っているかを見てください。

**照明と背景を一つの範囲で強める**

\`\`\`prompt
1 adult man, adult, charcoal coat, trousers,
standing, full body, 1.4::soft daylight, quiet street ::
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

人物の服が決まってから、光と場所を一つの範囲にします。人物より先に背景を 1.5 以上へ上げると、人が小さくなることがあります。まずは 1.2 から 1.4 です。これは目安で、公式の上限ではありません。

**コートだけ数値で弱める**

\`\`\`prompt
1 adult woman, adult, white blouse, long skirt,
0.7::long coat ::, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

\`0.7::long coat ::\` は、コートを弱めます。コートを消したい日は、この弱めではなく、コートの語を外します。弱めたまま別の上着を足すと、二枚が平均になります。

**髪色だけ数値で強める**

\`\`\`prompt
1 adult woman, adult, 1.4::silver hair ::, long hair,
white blouse, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
blonde hair, black hair
\`\`\`

髪色は \`hair\` まで書いてから囲みます。\`silver\` だけを強くすると、服や背景まで銀色に寄ることがあります。品質の語を同じ範囲へ入れないでください。`,
      },
      {
        title: 'マイナス指定とUndesired Content',
        content: `マイナス指定と Undesired Content は、役割が違います。公式は、負の数値強調を、一点を外すことや、概念の反対へ寄せることに向く、と説明しています。Undesired Content は、避けたい語を長く並べて、それらの概念から離す欄です。負の数値は、Undesired Content の全面的な代わりではありません。

負の数値は V4.5 以降です。公式の例では、帽子を外すときに \`-1::hat ::\`、足りなければより強い負の値、と書かれています。このページでは、無害な小物だけを外します。人物の年齢や体を負の値で操作する書き方はしません。

**正向から、置いてあるカップを外す**

\`\`\`prompt
1 adult woman, adult, white blouse, cardigan,
sitting at a wooden table, upper body, simple background,
-1::cup ::
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

テーブルの上のカップだけを外したい日の例です。カップの語が正向に残っていると、負の値と打ち消し合います。先に正向から \`cup\` を消してから、まだ残るときに \`-1::cup ::\` を足します。

**Undesired Content に、出したくない小物を書く**

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cup, extra objects, text, watermark
\`\`\`

こちらは除外の欄です。カップ、余分な小物、文字を、まとめて避けます。一点だけを狙う日は負の数値、避けたいものの一覧は Undesired Content、と分けてください。同じカップを、負の数値と除外の両方へ強く書く必要はありません。

公式は、色が足りないときに \`-1::monochrome ::\` のように、反対の概念へ寄せる例も書いています。このページの作例では、まず小物を外す使い方だけにします。反対へ寄せる書き方は、画面で一枚確認してからにしてください。`,
      },
      {
        title: 'テーマ別の実践例',
        content: `テーマは一つです。髪色、背景の細部、表情を同じ日に全部強調すると、顔と背景が同時に動きます。今日触る層を一つにしてください。

複数人のときは、V4 以降のキャラクタープロンプトで欄が分かれます。公式の強調ページは、Text Prompt と Undesired Content の両方で括弧が使える、と書いています。各キャラクターの欄でも同じ記号が使えるかは、画面で一枚確認してください。このページでは、欄ごとの動作を断定しません。二人の分け方は [NovelAIの呪文の書き方](/guides/novelai-prompt-guide) です。

**髪色を強める**

\`\`\`prompt
1 adult woman, adult, {black hair}, long hair,
white blouse, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
blonde hair
\`\`\`

\`{black hair}\` は、黒髪への注目を少し上げます。服まで黒くなったら、括弧を外し、\`black hair\` を人数の直後へ戻します。

**背景の細部を数値で足す**

\`\`\`prompt
1 adult man, adult, navy sweater, trousers,
standing, full body, 1.3::bookshelf, wooden floor ::, indoor, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

本棚と床を一つの範囲で少し強めます。人物の服は範囲の外です。背景の語を人数より前へ出すと、人が背景に埋もれることがあります。

**表情だけを強める**

\`\`\`prompt
1 adult woman, adult, brown hair, white blouse,
{gentle smile}, looking at viewer, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

\`{gentle smile}\` は、穏やかな笑顔を少し強めます。\`smile\` と \`serious\` を同時に囲まないでください。表情の語の全体は表情のページです。この節では、強調の位置だけを見ます。`,
      },
      {
        title: 'Stable Diffusionとの違いと変換',
        content: `Stable Diffusion の丸括弧を、NovelAI へそのまま貼ると、括弧が文字として残るか、意図と違う強さになります。変換は、記号の種類を先に合わせます。数字が同じでも、計算が同じとは限りません。

| Stable Diffusion | NovelAI | メモ |
|---|---|---|
| \`(white blouse:1.2)\` | \`1.2::white blouse ::\` | V4 以降の数値。計算は同じとは限らない |
| \`(white blouse:0.8)\` | \`0.8::white blouse ::\` | 1 未満は弱める |
| \`(white blouse:1.1)\` を重ねる | \`{{white blouse}}\` | 括弧の 1.05 倍とは別物 |
| 強調しない | タグをそのまま置く | 最初の基準 |
| Negative prompt | Undesired Content | 欄の名前が違う |
| BREAK | 使わない | NovelAI の強調記号ではない |
| LoRA の \`<lora:>\` | 書かない | 画面の別機能 |

\`\`\`text
Stable Diffusion: 1 adult woman, adult, (white blouse:1.2), cardigan
NovelAI V4以降: 1 adult woman, adult, 1.2::white blouse ::, cardigan
\`\`\`

V4 未満では、数値の \`::\` は公式上使えません。その版では \`{white blouse}\` に戻します。1.2 倍と 1.05 倍は同じ強さではありません。見た目が足りなければ、括弧を一段足すか、語を人数の近くへ移します。

\`\`\`text
V4未満へ戻す: 1 adult woman, adult, {white blouse}, cardigan
\`\`\`

移植したあとに絵が別人になるのは、数字のせいより、品質タグの位置が違うことが多いです。品質の語は [品質タグ一覧](/guides/quality-tags-prompt-guide) の、その版の語だけに減らします。`,
      },
      {
        title: '強調が効かない・効きすぎるとき',
        content: `効かないときは、数値を上げる前に、記号が閉じているかを見ます。開き括弧だけが残っていると、そのうしろの語まで強くなります。閉じ忘れは、公式も \`::\` で閉じる方法を書いています。

効きすぎるときは、強調を一段戻します。\`{{{tag}}}\` や 2 以上の数値を、最初の修正に使わないでください。手が崩れ、服の形が画面いっぱいになってから戻すことになります。

直す順番は、閉じ忘れ、矛盾する語、語順、強調、の四つです。四つを同じ日に動かさないでください。今日変えるのは一つです。

プロンプトガイダンスは、文全体をどれだけ指示へ寄せるかの層です。強調は、特定の語の層です。同じ日に、括弧とガイダンスと語順を全部動かさないでください。ガイダンスの説明は [NovelAIの呪文の書き方](/guides/novelai-prompt-guide) です。

**閉じ忘れを直した形**

\`\`\`prompt
1 adult woman, adult, 1.3::white blouse ::, cardigan, long skirt,
upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

\`1.3::white blouse\` のままカンマで続けると、カーディガンまで 1.3 になることがあります。閉じの \`::\` をブラウスのうしろへ置いてください。

**強調を外して基準へ戻す**

\`\`\`text
1 adult woman, adult, white blouse, cardigan, long skirt,
upper body, simple background, soft daylight
\`\`\`

手が崩れた枚は、この基準へ戻します。戻した枚で手が安定してから、強調を一つだけ足し直します。`,
      },
    ],
    faq: [
      {
        q: 'NovelAIの強調はどの記号ですか？',
        a: '強めるのは { }、弱めるのは [ ] です。公式では、{ } が 1.05 倍、[ ] が 1.05 で割る、です。V4 以降は 1.5::タグ :: のような数値も使えます。負の数値は V4.5 以降です。',
      },
      {
        q: 'Stable Diffusionの (tag:1.2) を貼ってもよいですか？',
        a: 'そのままは貼りません。V4 以降なら 1.2::tag :: に置き換えます。同じ数字でも計算は同じとは限りません。V4 未満では {tag} に戻します。',
      },
      {
        q: '数値強調の最大値はいくつですか？',
        a: '2026年12月31日時点の公式の強調ページは、使える上限の数字を書いていません。このページでも最大値は書きません。まずは 1.2 から 1.5 を目安にし、崩れたら戻してください。画面と公式が違うときは、画面を優先します。',
      },
      {
        q: 'マイナス指定と Undesired Content はどう違いますか？',
        a: '負の数値は V4.5 以降で、一点を外すときに向きます。Undesired Content は、避けたい語の一覧です。負の数値は、除外欄の全面的な代わりではありません。',
      },
      {
        q: '強調が効かないときは何を見ますか？',
        a: '閉じ括弧か閉じの :: があるか、矛盾する語が残っていないか、を先に見ます。そのあとで、語を人数の近くへ移します。数値を上げるのは最後です。',
      },
    ],
  },

  'gradient-hair-prompt-guide': {
    sections: [
      {
        title: 'グラデーションヘアは英語で？',
        content: `「グラデーションヘア プロンプト」「髪 グラデーション プロンプト」で先に欲しいのは、根元から毛先へ色が移る髪を、一つの英語にすることです。髪色の全体は [髪色のプロンプト一覧](/guides/hair-color-prompt-guide) です。筋と内側の色は [メッシュ・インナーカラーのプロンプト](/guides/mesh-inner-color-hair-prompt-guide) です。色の名前は [色プロンプト](/guides/color-prompt-guide) です。髪型の全体は [髪型プロンプト](/guides/hairstyle-prompt-guide) です。長い髪は [ロングヘア](/guides/long-hair-prompt-guide)、短い髪は [ショートヘア](/guides/short-hair-prompt-guide) です。このページは、根元と毛先のグラデーションだけを担当します。髪色のページにあるグラデーションの節は、入口のまま残します。

直接の答えです。グラデーションヘアは英語で \`gradient hair\` です。根元が暗く毛先が明るい方向では、\`ombre hair\` が使われることがあります。毛先だけを染めた説明では、\`dip-dyed hair\` という自然な英語もあります。三つを同じ強さにすると、境目の位置が平均になります。今日の一枚では、どれか一つを主にします。

| 日本語 | まず書く英語 | 2026年12月時点 |
|---|---|---|
| グラデーションヘア | \`gradient hair\` | よく使われる短い語。向きは別に書く |
| 根元が暗く毛先が明るい | \`ombre hair\` | 自然な英語。公式タグとしては断定しない |
| 毛先を浸して染めた説明 | dip-dyed hair | 自然な英語。公式タグとしては断定しない |
| 毛先の帯だけ | \`colored tips\` | 境目がはっきりしやすい。グラデーションとは別 |

基本の型です。人数、\`adult\`、\`gradient hair\`、根元の色、毛先の色、髪型、服、構図、の順です。向きが無い \`gradient hair\` は、モデルが好きな方向へ色を流します。

\`\`\`text
1 adult woman, adult, gradient hair,
black hair at the roots fading to blue at the tips,
long hair, white blouse, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
rainbow hair, extra colors
\`\`\`

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服は白いブラウス、シャツ、コートのように、色が髪以外へ移りにくい無地です。染毛剤の商品名は書きません。Danbooru 系でよく使われる短い語と、自然な英語は、表で分けます。同名の公式タグとしては断定しません。モデルによって効き方が違います。`,
      },
      {
        title: 'グラデーション・ツートン・メッシュ・インナーカラーの違い',
        content: `違いを先に決めます。境目がにじむのか、左右で分かれるのか、筋なのか、内側なのか、毛先の帯なのか、です。二つを同じ強さにすると、一色に混ざります。

| 種類 | まず書く英語 | 境目 | このページとの関係 |
|---|---|---|---|
| グラデーション | \`gradient hair\` | にじむ | このページの主題 |
| 根元暗く毛先明るい | \`ombre hair\` | にじむ。向きが決まりやすい | グラデーションの一種として使う |
| ツートン | \`two-tone hair\` | 分かれやすい | 境目をくっきりさせたい日 |
| 左右で分かれる | \`split-color hair\` | 左右 | グラデーションではない |
| メッシュ | \`streaked hair\` | 筋 | メッシュのページ |
| インナーカラー | \`colored inner hair\` | 内側 | メッシュのページ |
| 毛先カラー | \`colored tips\` | 毛先の帯 | 帯を残したい日 |
| 三色以上 | \`multicolored hair\` | 増えやすい | 色数を抑える |

ツートンは、二色あることです。境目の鋭さはモデルによります。左右ではっきり分けたい日は \`split-color hair\` を一つにし、\`gradient hair\` は外します。メッシュとインナーカラーは、地の色に二色目を足す書き方です。根元から毛先へ流したい日は、それらの語を外して、このページの型へ戻ります。`,
      },
      {
        title: '色の組み合わせ一覧',
        content: `組み合わせは一つです。二つの色名を同じ強さで並べると、一色に混ざります。根元を先、毛先を後、と方向を書いてください。表の長い句は自然な英語です。公式タグとしては断定しません。

| 日本語 | 書き方の例 | メモ |
|---|---|---|
| 黒から青 | black hair at the roots fading to blue at the tips | 定番。青は毛先だけ |
| 黒から銀 | black hair fading to silver tips | 銀が顔へ移りやすい |
| 茶からベージュ | dark brown roots fading to beige tips | 自然な差 |
| 茶からミルクティー | dark brown roots fading to milk tea beige tips | 明るい毛先 |
| 金から桃 | blonde hair fading to pastel pink tips | 淡い色 |
| 桃からラベンダー | pastel pink fading to lavender tips | 近い色。差を一文で |
| 銀から水色 | silver hair fading to light blue tips | 寒色 |
| 黒から紫 | black hair fading to purple tips | 紫は服へ移りやすい |
| 赤茶から金 | auburn roots fading to blonde tips | 暖色 |
| 三色 | dark roots, mid-length rose, blonde tips | 三色。最初は二色が安定 |
| 虹 | rainbow gradient hair | 服と背景へ移りやすい |
| 男性の短い黒から灰 | short black hair fading to gray at the tips | 成人男性。長さは short hair |

**自然な、控えめな差**

\`\`\`prompt
1 adult woman, adult, gradient hair,
dark brown roots fading to beige tips, long hair,
white blouse, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
rainbow hair
\`\`\`

茶からベージュは、差が小さい組み合わせです。派手な色を足さないでください。

**パステルの桃からラベンダー**

\`\`\`prompt
1 adult woman, adult, gradient hair,
pastel pink hair at the roots fading to lavender at the tips,
long hair, cream knit, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
black hair, rainbow hair
\`\`\`

近い色同士です。境目が見えない日は、根元と毛先の色名を残したまま、背景を無地にします。

**黒から青**

\`\`\`prompt
1 adult woman, adult, gradient hair, ombre hair,
black hair at the roots fading to blue at the tips,
long hair, white shirt, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
rainbow hair, blue clothes
\`\`\`

\`gradient hair\` と \`ombre hair\` を並べる日は、向きの文を必ず残します。青がシャツへ移ったら、ネガティブに \`blue clothes\` を足します。

**銀から水色**

\`\`\`prompt
1 adult woman, adult, gradient hair,
silver hair at the roots fading to light blue at the tips,
long hair, white blouse, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
blonde hair
\`\`\`

銀は金髪に寄りやすいです。ネガティブに \`blonde hair\` を残し、水色は毛先だけ、と書きます。

**三色。根元、中間、毛先**

\`\`\`prompt
1 adult woman, adult, gradient hair,
dark brown roots, rose mid-length, blonde tips,
long hair, white blouse, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
rainbow hair, extra colors
\`\`\`

三色は、位置を三つ書きます。色名だけを三つ並べると、虹に近づきます。最初の比較は二色の方が安定します。`,
      },
      {
        title: '根元と毛先の向きを指定する',
        content: `向きは、始まりの色と終わりの色です。\`gradient hair\` だけでは、根元が明るいのか毛先が明るいのかが決まりません。\`roots\` と \`tips\` を一文に入れてください。

逆にしたい日は、色名を入れ替えます。語順だけを入れ替えて、\`roots\` と \`tips\` を残さないと、また平均になります。

**根元が黒、毛先が銀**

\`\`\`text
1 adult woman, adult, gradient hair,
black hair at the roots, silver hair at the tips,
long hair, white blouse, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
silver clothes
\`\`\`

始まりは \`roots\`、終わりは \`tips\` です。銀が服へ移ったら、ネガティブに \`silver clothes\` を足します。

**向きを逆にする。根元が明るく、毛先が暗い**

\`\`\`text
1 adult woman, adult, gradient hair,
beige hair at the roots, dark brown hair at the tips,
long hair, white blouse, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

\`ombre hair\` は、根元が暗く毛先が明るい方向で使われることが多い、と髪色のページでも書いています。逆向きの日は \`ombre hair\` を外し、\`gradient hair\` と根元・毛先の色だけを残します。`,
      },
      {
        title: '髪型別のグラデーション',
        content: `髪型は一つです。ロングとボブとポニーテールを同じ強さにすると、長さが平均になります。色の向きが三枚そろってから、髪型を一つ足します。

**ロング**

\`\`\`prompt
1 adult woman, adult, gradient hair,
black hair at the roots fading to blue at the tips,
long hair, white blouse, long skirt, full body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

長い髪は、毛先の色が見えやすいです。全身でも、毛先が画面に入るかを見てください。

**ボブ・ショート**

\`\`\`prompt
1 adult woman, adult, gradient hair,
dark brown roots fading to beige tips,
bob cut, white blouse, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
long hair
\`\`\`

短い髪は、根元と毛先の距離が短いです。差が消えたら、色の差を一段大きくします。ネガティブに \`long hair\` を残します。

**ウェーブ**

\`\`\`prompt
1 adult woman, adult, gradient hair,
black hair at the roots fading to purple at the tips,
long wavy hair, white blouse, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
purple clothes
\`\`\`

波があると、境目がさらににじみます。くっきりさせたい日は、ウェーブを外して直毛に戻します。

**ポニーテール**

\`\`\`prompt
1 adult woman, adult, gradient hair,
dark brown roots fading to milk tea beige tips,
ponytail, white blouse, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE}
\`\`\`

束ねると、毛先が一点に集まります。根元の色は頭の上、毛先の色は束の先、と見えるかを確認します。

**成人男性の短い髪**

\`\`\`prompt
1 adult man, adult, gradient hair,
black hair at the roots fading to gray at the tips,
short hair, navy shirt, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
long hair
\`\`\`

男性の短い髪では、グラデーションが刈り上げの影に見えることがあります。\`short hair\` を残し、色の向きを一文で書いてください。`,
      },
      {
        title: 'ChatGPT・Geminiで髪色だけ変える',
        content: `文章で頼むときは、顔と服と背景を残し、髪色だけを変える、と先に書きます。タグの列をそのまま貼ると、説明のモデルは括弧を文字として描くことがあります。元の画像は、自分で撮影したもの、自分で作ったもの、使用が許されたものだけです。

**顔と服を残して、根元と毛先だけ変える**

\`\`\`prompt
成人の女性の肖像です。顔、髪型の長さ、白いブラウス、背景はそのまま残してください。髪色だけを、根元が黒、毛先が青のグラデーションに変えてください。adult。年齢を下げる表現は入れないでください。文字は入れないでください。
\`\`\`

残すものを先に書くと、顔まで別人になりにくくなります。髪色以外の変更を頼まないでください。

**成人男性。短い髪のグラデーション**

\`\`\`prompt
Keep the adult man's face, short hair length, navy shirt, and plain background unchanged. Change only the hair color so the roots stay black and the tips fade to gray. Do not change age. No text.
\`\`\`

英語でも、残す項目を先に置きます。長さまで変えると、グラデーションの確認ができません。`,
      },
      {
        title: '色が逆になる・境目がくっきり・服や目に移るときの直し方',
        content: `直しは一つです。向き、境目、移り、を同じ日に全部動かさないでください。

色が逆になるときは、\`roots\` と \`tips\` の色名を入れ替えます。\`ombre hair\` が残っていると、根元が暗い方向へ戻りやすいです。逆向きの日は、その語を外します。

境目がくっきりするときは、\`colored tips\` や \`two-tone hair\` が残っていないかを見ます。にじませたい日は、それらの語を消し、\`gradient hair\` と向きの文だけを残します。

服や目に色が移るときは、髪の色を \`hair\` まで書き、服は無地に戻します。ネガティブに、移った色の服の語を一つ足します。背景の色も、髪と違う無地にしてください。

**向きを固定して、移りを止める**

\`\`\`text
1 adult woman, adult, gradient hair,
black hair at the roots fading to blue hair at the tips,
long hair, white blouse, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
blue clothes, blue eyes, colored tips, two-tone hair
\`\`\`

毛先の帯やくっきりした二色が残っていると、グラデーションが帯に戻ります。にじませたい日は、ネガティブにそれらの語を残します。`,
      },
    ],
    faq: [
      {
        q: 'グラデーションヘアは英語で何と書きますか？',
        a: 'よく使う短い語は gradient hair です。根元が暗く毛先が明るい説明では ombre hair、毛先を染めた説明では dip-dyed hair という自然な英語もあります。向きは根元と毛先の色で別に書いてください。',
      },
      {
        q: 'グラデーションとツートンはどう違いますか？',
        a: 'グラデーションは境目がにじみ、ツートンは二色あることです。左右ではっきり分けたい日は split-color hair を使い、gradient hair は外します。',
      },
      {
        q: '毛先カラーとグラデーションはどう使い分けますか？',
        a: '毛先の帯だけを残したい日は colored tips です。根元から毛先へ色を流したい日は gradient hair と、根元と毛先の色を書きます。両方を同じ強さにすると、帯とにじみが平均になります。',
      },
      {
        q: '色が逆になるときはどうしますか？',
        a: 'roots と tips の色名を入れ替えます。ombre hair が残っていると、根元が暗い方向へ戻りやすいです。逆向きの日はその語を外してください。',
      },
      {
        q: '髪色のページとの違いは何ですか？',
        a: '髪色のページは、単色からグラデーションまでの入口です。このページは、根元と毛先の向き、配色、髪型別、直し方を詳しく担当します。髪色のページのグラデーションの節はそのまま残しています。',
      },
    ],
  },
}
