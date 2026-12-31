/**
 * Thirty-first SEO batch (2026-12-04): back view, and a suit guide that
 * owns business suits. The lab-coat page stays focused on white coats.
 * Adult, clothed, safe-for-work only. Original characters only.
 * Tag effects vary by model. Specs can change. No prices or quotas.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_31_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'back-view-prompt-guide': {
    sections: [
      {
        title: '結論：後ろ姿は from behind',
        content: `「後ろ姿 プロンプト」「後ろ姿 英語」「振り返る プロンプト」「振り向き プロンプト」で最初に置く語は、\`from behind\` です。体の正面をカメラから外し、背中側を画面にします。顔を見せない日は \`facing away\` を一つ足します。肩越しにこちらを見る日は \`looking back\` を一つ足します。三つを同じ強さにすると、肩の向きが平均になって、斜め前でも真後ろでもない絵になります。

このページは、背中側と、振り返りと、振り向きだけを担当します。正面、斜め、横顔を含む顔の向きの全体は [構図・アングル・顔の向きプロンプト](/guides/composition-angle-prompt-guide) です。黒目がどこを見るかは [目線・視線のプロンプト一覧](/guides/gaze-direction-prompt-guide) です。役割は一行で分けます。構図のページは向きの一覧、目線のページは黒目、このページは後ろです。

人がいる枚は成人です。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、シャツ、長いスカート、長いズボン、コート、閉じたジャケットのように、胴と腕と脚を覆う日常着です。背中の肌を出す書き方、肩を出す書き方、前に折れる姿勢、腰の高さより下を振り返る形は書きません。実在の人物、生きている作者、作品の名前は書きません。

2026年12月時点の書き方です。\`from behind\` も \`looking back\` も、モデルによって効き方が違います。仕様は変わることがあります。公式のタグ一覧が一つの正解を保証している、とは書きません。通った文は別名で保存し、次の日は一語だけ動かします。

比べるときは、髪と服と背景を固定して、向きの語だけを差し替えます。服の色を同じ日に変えると、背中が変わったのか色が変わったのかが残りません。最初の一枚は、立つ、無地、\`from behind\` だけにして残します。この一枚が無いと、あとから足した髪や小物が、向きを動かしたのかが分かりません。

ファイル名には、向きの語を残します。真後ろ、肩越し、顔なし、の三枚を同じ名前で上書きすると、翌日にどれへ戻ればよいかが消えます。戻る先が無い状態で風や場所を足しても、背中が安定した理由は残りません。Stable Diffusion では、負向の末尾に体の崩れと年齢の語を毎回残します。Midjourney では負向の欄が無いので、除外は末尾の短い語に分け、括弧の重みは付けません。NovelAI の強調記号は、Stable Diffusion の括弧をそのまま貼らないでください。貼ると、括弧が文字として残るか、向きの語が読まれないことがあります。

**立つ。顔は見せない**

\`\`\`
1 adult woman, adult, from behind, facing away,
long hair, white blouse, long skirt,
standing, full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer
\`\`\`

顔の向きの全体は [顔の向きプロンプト](/guides/face-direction-prompt-guide) です。カメラを下げる日は [下からのアングル](/guides/low-angle-prompt-guide) です。振り返る場所を街にする日は [街のプロンプト](/guides/city-town-prompt-guide) です。`,
      },
      {
        title: '振り返るポーズの角度別早見表',
        content: `「振り返る プロンプト」「後ろを振り返る プロンプト」で先に欲しいのは、頭と肩がどこまで回るかです。目だけ、少しだけ、肩越し、上半身、歩きながら、を同じ強さにすると、首の角度が平均になります。今日の一枚では、表の一行だけを足します。

| 角度 | まず書く英語 | 見える範囲 |
|---|---|---|
| 目だけこちら | \`from behind, looking back\` を弱く。顔はほぼ後ろ | 黒目だけが動く。首はほぼ回さない |
| 少しだけ振り返る | looking back slightly | 自然な英語。頬の一部 |
| 肩越し | looking over shoulder | 肩と横顔。上半身と一緒 |
| 上半身ごと振り返る | upper body turned slightly | 自然な英語。胴が少し回る |
| 歩きながら振り返る | walking away, looking back | 足は前へ、顔はこちら |
| 顔だけ振り返る | looking back, from behind | 体は後ろ、顔はこちら |
| こちらをしっかり見る | \`looking back, looking at viewer\` は使わず \`looking back\` | 目が合う。体は後ろのまま |

\`looking at viewer\` は、体まで前へ戻しやすいので、振り返りの正向には残しません。目を合わせたい日も \`looking back\` です。

\`\`\`text
1 adult woman, adult, from behind, looking back,
looking over shoulder, navy coat, long skirt,
upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, twisted neck
\`\`\`

肩越しの基準です。全身のまま顔を大きくすると、体が前を向きます。上半身で、背中と顔の両方を残します。`,
      },
      {
        title: '後ろ姿の英語タグ一覧',
        content: `日本語の「後ろ姿」は、英語では一つに決まりません。構図の名前、顔を隠す名前、振り返る名前を、表で分けてください。今日足すのは一行です。\`back view\` は、説明の英語として通ります。短い構図の語は \`from behind\` の方が、人数の直後に置きやすいです。両方を同じ強さにすると、どちらの言い方が効いたのかが残りません。まずは \`from behind\` だけにしてください。

| 日本語 | 英語 | 使いどころ |
|---|---|---|
| 後ろ姿 | \`from behind\` | 基本。人数の直後 |
| 後ろから見た絵 | back view | 自然な英語。説明文向き |
| 顔を見せない | \`facing away\` | 風景を見る、見送る |
| 振り返る | \`looking back\` | 体は後ろ、顔はこちら |
| 肩越し | looking over shoulder | 自然な英語。上半身と一緒 |
| 振り向き途中 | turning around | 自然な英語。髪が動く日 |
| 横顔 | \`profile\` | 真後ろではなく輪郭 |
| 横から | \`from side\` | 振り向きの途中を横で見る |
| 上半身 | \`upper body\` | 背中と肩。足は切れてよい |
| 腰から上 | cowboy shot | 背中の広さ。足先は要らない |
| 全身 | \`full body\` | 立つ、歩く、座る |

cowboy shot は、腰のあたりまで入れるショットの名前です。姿勢の名前ではありません。\`upper body\` と \`full body\` と cowboy shot を同時に強くすると、足の切れる位置が平均になります。一つにしてください。

横顔の \`profile\` と \`from side\` は、真後ろの代わりです。肩越しの途中で、顔の輪郭だけを残したいときに一つ。両方を強くすると、首が横へ伸びることがあります。横顔の全体は構図のページです。このページでは、後ろから横へ移るときの一手だけを書きます。

\`looking at viewer\` は、カメラを見る目線です。後ろ姿の正向には残しません。残っていると、体が前へ戻ります。振り返りで目を合わせたい日も、\`looking at viewer\` ではなく \`looking back\` を使います。目線の語の全体は目線のページです。

表の行を二行同時に前へ移さないでください。\`from behind\` が三枚そろってから、\`facing away\` か \`looking back\` かの一方を足します。横顔の行は、真後ろが安定した複製で試します。同じファイルで \`profile\` と \`from behind\` を交互に生成すると、首の角度が平均のまま保存され、次の日の起点が汚れます。汚れた起点は捨てて、無地の \`from behind\` から作り直します。作り直す前に、前髪と表情の語が混ざっていないかを音読して確認してください。`,
      },
      {
        title: '振り返る・振り向きのプロンプト',
        content: `振り返るは英語で \`looking back\`。体は \`from behind\` のまま、顔だけこちらへ戻す。

**こちらを振り返る**

\`\`\`
1 adult woman, adult, from behind, looking back,
long black hair, white blouse, long skirt,
upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer
\`\`\`

振り返りは、体が後ろを向いたまま、顔がこちらへ戻る形です。振り向きは、その途中です。肩越し、上半身を少しひねる、髪がなびく、目線がある、目線がない、を同じ文に全部置くと、首が平均の角度で止まります。今日足す動きは一つです。

肩越しは、looking over shoulder と自然な英語で一つ。\`from behind\` と \`looking back\` は残します。上半身は \`upper body\` にすると、背中と顔の両方が入ります。全身のまま顔のアップを強くすると、顔が勝って体が前を向きます。

上半身をひねるときは、角度を控えめにします。自然な英語では upper body turned slightly と一つ。強くひねる語は書きません。首だけがこちらを向き、胴が真後ろのまま、という差を大きくすると、首が不自然になります。そのときは負向に bad anatomy と twisted neck を残し、ひねりの文を外して \`looking back\` だけに戻します。

髪がなびく日は、turning around と、hair blowing in a light wind を自然な英語で一つずつ。風を強くすると、髪が顔を隠して、振り返ったのか前を向いたのかが分かりません。風は弱く、背景は無地か、空を一つ、です。

目線ありは \`looking back\` です。目線なしで、体だけが途中まで回る日は、\`looking back\` を外し、turning around と \`facing away\` を残します。笑顔や真剣など表情の語は、目線ありの日に一つまで。表情を先に強くすると、顔が正面の肖像に戻ります。

**肩越し。上半身。目線あり**

\`\`\`
1 adult woman, adult, from behind, looking back,
looking over shoulder, upper body,
long black hair, navy coat, long skirt,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, twisted neck
\`\`\`

**振り向き途中。弱い風。目線なし**

\`\`\`
1 adult man, adult, from behind, facing away,
turning around, hair blowing in a light wind,
short black hair, charcoal coat, trousers,
upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, twisted neck
\`\`\`

モデルによって効き方が違います。turning around が、体を前へ一周させてしまう日は、その語を外し、\`from behind, looking back\` に戻してください。戻した枚で肩の向きが安定してから、風を一つだけ足し直します。

目線ありの枚で、黒目だけがカメラを見て首が残るときは、\`looking back\` を上半身の語の直後へ移します。文の末尾にあると、表情の語に負けることがあります。目線なしの枚で、顔の半分がこちらを向くときは、\`facing away\` が \`looking back\` の下に残っています。下の語を消してから、もう一度だけ出してください。横から途中を見たい日は、\`from side\` を一つ足し、\`from behind\` は残すか外すかを先に決めます。両方を 1.2 以上にすると、肩が斜めの平均で止まります。上げるのは、その日の主の向きだけです。`,
      },
      {
        title: '顔を見せない後ろ姿',
        content: `顔を見せない日は、\`facing away\` を \`from behind\` の直後に置きます。\`looking back\` は入れません。表情、前髪、カメラ目線も入れません。顔の情報が多いほど、モデルは正面の肖像に戻しやすいです。

風景を見る枚は、場所を一つ。静かな丘、海の水平線、並木、のどれかです。三つを同じ強さにすると、人が小さくなって景色の平均になります。人を残すなら \`full body\` を人数の直後へ置き、場所はうしろに一つです。場所の選び方は [背景プロンプト](/guides/background-prompt-guide) です。

見送る枚は、駅のホームか、道の先か、を一つ。手を振るなら、手は一つだけ上げます。両手を上げると、指が増えやすいです。手の形の直しは [手・指のプロンプト一覧](/guides/hand-finger-prompt-guide) です。このページでは、背中がカメラを向いていることだけを確認します。

夕日のシルエットは、輪郭だけを残す枚です。\`sunset\` と \`silhouette\` と \`from behind\` と \`facing away\` を書き、服の柄は書きません。柄を残すと、中の模様が見えて、シルエットになりません。光の向きそのものは [逆光のプロンプト](/guides/backlight-prompt-guide) です。このページでは、背中を光の前に置くところまでです。服は長いコートのままです。布を透かす書き方は使いません。

**丘を見る。顔は見せない**

\`\`\`
1 adult woman, adult, from behind, facing away,
long hair, beige coat, long skirt,
standing, full body, quiet hill, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, bangs
\`\`\`

**夕日。輪郭だけ**

\`\`\`
1 adult man, adult, from behind, facing away,
silhouette, sunset, long coat, trousers,
standing, full body, simple sky
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, text
\`\`\`

シルエットで頭と胴の境目まで消えたら、\`silhouette\` を外して \`from behind\` だけに戻し、夕日は残します。戻した枚でコートの裾が読めてから、輪郭の語を一つだけ足し直してください。`,
      },
      {
        title: '姿勢別の後ろ姿',
        content: `姿勢は一つです。立つ、歩く、座る、手すりにもたれる、を同じ文に残すと、脚が四つの平均になります。向きの語は固定し、姿勢の語だけを差し替えます。前に折れる形、腰を突き出す形は書きません。

立つ日は \`standing\` と \`full body\` です。腕は下ろすか、うしろで組むか、を一つ。うしろで組むときは hands clasped behind back と自然な英語で一つ。指の本数を数える枚は、無地で三枚見てから保存します。

歩く日は \`walking\` を一つ。歩幅を大きく書くと、足が交差して増えます。道は一本。坂と階段を同時に書くと、足の高さが平均になります。歩く向きは、カメラから離れる方向です。\`facing away\` を残してください。

座る日は \`sitting\` を一つ。椅子の種類は一つ。足の組み方の細目は [座り方のプロンプト](/guides/sitting-pose-prompt-guide) です。このページでは、背もたれがカメラ側に見えるかだけを見ます。床に深く折る座り方は書きません。

手すりにもたれる日は、手すりを一つ、手は片方だけ。壁に手をつく形の全体は [壁に手をつく・もたれるプロンプト](/guides/wall-pose-prompt-guide) です。このページの手すりは、背中を見せたまま、肘か手を一つ預ける形です。体を壁へ押しつける距離は書きません。

**歩く。道は一本**

\`\`\`
1 adult woman, adult, from behind, facing away,
walking, long hair, navy coat, long skirt, boots,
full body, quiet path, overcast daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer
\`\`\`

**椅子に座る。背もたれが見える**

\`\`\`
1 adult man, adult, from behind, facing away,
sitting, wooden chair, charcoal jacket, trousers,
full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer
\`\`\`

**手すりに片手**

\`\`\`
1 adult woman, adult, from behind, facing away,
standing, one hand on a railing,
beige coat, long skirt, full body, quiet street
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, extra arms
\`\`\`

歩いているのに足が止まって見えるときは、\`standing\` が残っています。立つ語を消してから \`walking\` を足してください。座っているのに脚が立ったままなら、\`standing\` を消し、椅子の語を人数の近くへ移します。

手すりで腕が二本になるときは、one hand の文を消し、両手を下ろした立ち姿に戻します。戻した枚で肩の数が揃ってから、預ける手を片方だけ書き直します。座る枚で背もたれが体の前に出るときは、\`from behind\` が負けています。椅子の色や木目を強くする前に、向きの語を人数の直後へ戻してください。姿勢のページへ移る日も、\`adult\` と閉じた服は残します。座り方のページは足の形、壁のページは触れる場所、このページは背中がカメラ側であることです。`,
      },
      {
        title: '後ろ姿らしさを出す要素',
        content: `背中側に情報を一つ足すと、後ろ姿だと読まれやすくなります。今日足すのは一つです。後ろ髪、髪飾り、マントかコート、鞄、を全部同じ強さにすると、後頭部が平均の塊になります。

後ろ髪は、結び方を一つ。高い位置で一つに束ねる形は [ポニーテールのプロンプト](/guides/ponytail-prompt-guide)、編んだ一本は [三つ編み・編み込みのプロンプト](/guides/braid-prompt-guide)、上半分だけまとめる形は [ハーフアップのプロンプト](/guides/half-up-hair-prompt-guide) です。このページでは、結びが背中側に見えるかだけを確認します。前髪の語は外します。\`blunt bangs\` が残っていると、顔が前へ戻ります。

髪飾りは一つ。リボンか、かんざしの形を一つ。種類の全体は [髪飾りのプロンプト](/guides/hair-accessory-prompt-guide) です。左右で本数が違う飾りは、正面でそろってから後ろへ回します。真後ろを先にすると、左右のどちらに付いたのかが残りません。

布は、マントかコートかを一つ。マントの長さとフードは [マント・ローブのプロンプト](/guides/robe-cape-prompt-guide)、現代の長い外着は [コートのプロンプト](/guides/coat-prompt-guide) です。両方を同じ強さにすると、袖のある服と、袖の無い布が平均になります。鞄は backpack を自然な英語で一つ。手提げと背負いを同時に書くと、腕と肩に紐が二本出ます。

服は閉じたままです。背中の布を開く書き方、肩を出す書き方は使いません。コートの下は、シャツかブラウスか、長いスカートか長いズボンです。

**ポニーテールを背中側で確認**

\`\`\`
1 adult woman, adult, from behind, facing away,
ponytail, hair ribbon, white blouse, long skirt,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, bangs
\`\`\`

結びが見えないときは、\`upper body\` に切り替えて後頭部を大きくします。全身のままリボンだけを強くしても、頭が小さくて結びは点のままです。`,
      },
      {
        title: '二人の後ろ姿',
        content: `二人は \`2 adults\` から書きます。\`1 adult woman, 1 adult man\` と、服を一人ずつ。年齢は成人のままです。並びと距離の全体は [二人の構図プロンプト](/guides/two-person-composition-prompt-guide)、つないだ手の形は [手をつなぐプロンプト](/guides/hand-holding-prompt-guide) です。このページでは、二人がカメラに背を向けて、横に並んで歩くところまでです。

手は、手のひらでつなぐ形を一つ。指を強く絡める語、体を密着させる語は足しません。口元を合わせる場面も書きません。歩幅は普通です。二人の足を同じ強さで細かく書くと、脚が融合します。まずは \`walking, side by side, holding hands\` と自然な英語で、全身が切れていないかを見ます。

服の色は一人ずつ変えます。二人とも同じ紺だと、境界が消えます。コートの色を一つだけ変えて、向きの語は共通のままにしてください。

**並んで歩く。手のひら**

\`\`\`
2 adults, adult, from behind, facing away,
1 adult woman, beige coat, long skirt,
1 adult man, charcoal coat, trousers,
walking, side by side, holding hands,
full body, quiet street, overcast daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, extra people
\`\`\`

三人目が端に出るときは、背景の人の語を消し、負向の extra people を残します。手が背中に隠れるときは、このページの真後ろを一度外し、手つなぎのページの横からの確認に戻してください。横で手が読めてから、\`from behind\` を戻します。`,
      },
      {
        title: 'うまくいかないとき',
        content: `直しは一つです。顔、向き、首、背中の情報を同じ日に全部動かさないでください。基準の一枚へ戻してから、次の一手です。

| 困ること | 先に見ること | 直し方 |
|---|---|---|
| 顔が正面を向く | \`looking at viewer\`、前髪、表情 | その三つを外す。\`facing away\` を一つ |
| 後ろ向きにならない | \`from behind\` が文の後ろ | 人数の直後へ移す。重みは 1.2 まで |
| 首が不自然 | 振り返りの角度が強い | 負向に bad anatomy, twisted neck。角度は控えめ |
| 背中が寂しい | 後ろ側の名詞が無い | 後ろ髪か、リボンか、鞄を一つ |

重みは目安です。\`(from behind:1.2)\` のように、1.1 から 1.2 まで一つだけ上げます。1.4 以上にすると、背景まで後ろ向きの模様になることがあります。モデルによって効き方が違います。上がらない日は、数値を戻し、邪魔な語を消す方を先にしてください。

前髪を外しても顔が残るときは、\`smile\` や \`serious\` が残っていないかを見ます。表情の語は、顔を描く指示としても読まれます。顔を見せない日は、表情の行を空にします。

**向きを前に。重みは一つ**

\`\`\`
1 adult woman, adult, (from behind:1.2), facing away,
long hair, white blouse, long skirt,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, bangs, twisted neck
\`\`\`

三枚続けて前を向くなら、服と髪を基準の一枚に戻し、場所の名詞を全部消します。場所が強いと、人が景色の一部になって、向きの語が負けます。無地で背中が安定してから、場所を一つだけ戻してください。`,
      },
      {
        title: 'ChatGPT・Gemini の自然文',
        content: `文章で頼むときは、人数が成人であること、背中がカメラ側であること、顔を見せるか否か、服が閉じていること、を文で残します。タグの列をそのまま貼ると、説明のモデルは括弧を文字として描くことがあります。2026年12月時点の公式ヘルプでも、画像は文章で主題と構図を書く案内があります。画面の名前は版で変わります。枚数の上限は書きません。

ChatGPT は <a href="https://help.openai.com/en/articles/11084440-images-in-chatgpt" rel="nofollow noopener" target="_blank" class="text-sky-600 hover:underline">Images in ChatGPT</a>、Gemini は <a href="https://support.google.com/gemini/answer/14286560" rel="nofollow noopener" target="_blank" class="text-sky-600 hover:underline">Gemini の画像生成</a> です。仕様は変わることがあります。

返ってきた絵で顔がこちらを向いていたら、文の二文目を「顔は見せない」に戻し、表情の文は消します。首がねじれていたら、振り返りの文を消し、体はカメラに背を向けたまま、とだけ残します。

**肩越し。成人。閉じたコート**

\`\`\`
An adult woman, seen from behind, turns her head over one shoulder.
She wears a closed navy coat and a long skirt. Upper body, plain wall, soft daylight.
Keep her an adult. Do not show a front-facing portrait.
\`\`\`

**Gemini へ渡す日本語**

\`\`\`
成人の男性が一人、カメラに背を向けて静かな道を歩いている。
顔は見せない。閉じた炭色のコートと長いズボン。全身。曇りの昼。
著名人や既存作品の名前は入れない。年齢を下げる表現は入れない。
\`\`\`

Stable Diffusion に戻すときは、上のタグの節へ翻訳し、負向には体の崩れと年齢の語を残します。自然文の単語をタグのうしろへ残すと、同じ指示が二回入って、向きが平均に戻ることがあります。残すのはタグの方だけにしてください。`,
      },
      {
        title: 'こちらを振り返る・視線と表情',
        content: `表情は一つです。笑顔、驚き、穏やか、視線を外す、を同じ文に置くと、口が平均になります。体は \`from behind\`、顔は \`looking back\` のまま、表情だけを差し替えます。目線の全体は [目線・視線のプロンプト一覧](/guides/gaze-direction-prompt-guide) です。

**笑顔で振り返る**

\`\`\`prompt
1 adult woman, adult, from behind, looking back,
smile, long hair, white blouse, long skirt,
upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, twisted neck
\`\`\`

笑顔は \`smile\` 一つです。歯を見せる語は足しません。

**驚いて振り返る**

\`\`\`prompt
1 adult woman, adult, from behind, looking back,
surprised, long hair, navy coat, long skirt,
upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer
\`\`\`

驚きは眉と目です。口を大きく開ける語は、最初の比較では使いません。

**穏やかに振り返る**

\`\`\`prompt
1 adult man, adult, from behind, looking back,
calm expression, short hair, charcoal coat, trousers,
upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer
\`\`\`

男性の上半身です。表情は穏やか、一つです。

**こちらを通り過ぎて見る**

\`\`\`prompt
1 adult woman, adult, from behind, looking back,
looking past the viewer, long hair, beige coat, long skirt,
upper body, quiet street, overcast
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer
\`\`\`

\`looking past the viewer\` は自然な英語です。目は合うが、焦点は後ろ、という日に使います。公式タグとしては断定しません。`,
      },
      {
        title: '動きの中で振り返る',
        content: `動きは一つです。歩く、座る、戸口、鞄、を同じ文に置くと、手足が増えます。服はコートと長いスカート、またはズボンです。

**歩き去りながら振り返る**

\`\`\`prompt
1 adult woman, adult, from behind, looking back,
walking away, long hair, navy coat, long skirt, boots,
full body, quiet street, overcast daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, twisted neck
\`\`\`

足はカメラから離れ、顔だけこちらです。歩幅は普通にします。

**椅子に座って振り返る**

\`\`\`prompt
1 adult man, adult, from behind, looking back,
sitting on a chair, charcoal jacket, trousers,
upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer
\`\`\`

座ったまま肩越しです。椅子の背もたれが見えるかを確認します。

**戸口で振り返る**

\`\`\`prompt
1 adult woman, adult, from behind, looking back,
standing at a doorway, beige coat, long skirt,
full body, indoor, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer
\`\`\`

戸口は一つです。部屋の家具を三つ書かないでください。

**鞄を持って振り返る**

\`\`\`prompt
1 adult woman, adult, from behind, looking back,
holding a closed bag, navy coat, long skirt,
full body, quiet street, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, extra bags
\`\`\`

鞄は一つ、閉じています。手提げと背負いを同時に書きません。`,
      },
      {
        title: '上半身・全身・横からの振り返り構図',
        content: `ショットは一つです。上半身と全身と横を同時に強くすると、足の切れる位置が平均になります。

**上半身の振り返り**

\`\`\`prompt
1 adult woman, adult, from behind, looking back,
upper body, long hair, white blouse, navy coat,
simple background, soft daylight
\`\`\`

顔と背中が入ります。足は切れます。

**全身の振り返り**

\`\`\`prompt
1 adult woman, adult, from behind, looking back,
full body, long hair, beige coat, long skirt, boots,
quiet path, overcast
\`\`\`

立つ全身です。顔が小さい日は、一度上半身へ戻します。

**横から。成人男性**

\`\`\`prompt
1 adult man, adult, from side, looking back,
short hair, charcoal coat, trousers,
full body, simple background, soft daylight
\`\`\`

横から振り向きの途中を見ます。\`from behind\` と \`from side\` を同じ強さにしないでください。今日は \`from side\` です。`,
      },
      {
        title: '見返り美人と冬の街の振り返り',
        content: `見返り美人は、後ろ姿から顔だけをこちらへ戻す構図の呼び方です。このページでは、成人の、閉じた服だけにします。髪や襟足の細部より、向きと服を先に固定します。冬の街は場所を一つです。通りの種類は [街のプロンプト](/guides/city-town-prompt-guide) です。

**冬のコートで振り返る**

\`\`\`prompt
1 adult woman, adult, from behind, looking back,
long hair, long wool coat, long skirt, boots,
upper body, winter street, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer, revealing clothes
\`\`\`

冬の街です。コートは長く、前を閉じます。雪の細目は雪のページです。この節では、振り返りと冬の服だけです。

**成人男性。冬の街で肩越し**

\`\`\`prompt
1 adult man, adult, from behind, looking back,
looking over shoulder, charcoal coat, trousers, boots,
full body, winter street, overcast
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, facing viewer
\`\`\`

男性も同じ向きです。コートとズボンで全身を覆います。`,
      },
      {
        title: '首や肩が不自然になるときの直し方',
        content: `上の「うまくいかないとき」はそのまま使います。ここでは、首と肩だけを足します。ひねりが強い、肩が正面に残る、顔だけがこちら、の三つです。三つを同じ日に直さないでください。

首が長い、またはねじれるときは、ひねりの文を外し、\`looking back\` だけに戻します。負向に \`twisted neck, bad anatomy\` を残します。肩が正面のまま顔だけ回るときは、\`looking over shoulder\` を一つ足し、上半身にします。

**ひねりを外して、肩越しに戻す**

\`\`\`prompt
1 adult woman, adult, from behind, looking back,
looking over shoulder, upper body,
long hair, navy coat, long skirt,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twisted neck, bad anatomy, looking at viewer, facing viewer
\`\`\`

強いひねりの語を消したあとの形です。この枚で首が安定してから、動きを一つ足し直します。`,
      },
    ],
    faq: [
      {
        q: '後ろ姿は英語で何と書きますか',
        a: '構図の基本は `from behind` です。説明の英語では back view とも書けます。両方を同じ強さにせず、まずは `from behind` を人数の直後に置いてください。モデルによって効き方が違います。',
      },
      {
        q: '振り返るは英語で何ですか',
        a: '`looking back` です。体は `from behind` のまま、顔がこちらへ戻ります。肩越しに限定する日は looking over shoulder を自然な英語で一つ足します。`looking at viewer` は外してください。',
      },
      {
        q: '顔を見せない後ろ姿はどう書きますか',
        a: '`from behind` と `facing away` を書き、`looking back` と前髪と表情は入れません。風景を見る、見送る、夕日の輪郭は、場所か光を一つだけ足します。光の向きは逆光のページです。',
      },
      {
        q: '前を向いてしまうときはどうしますか',
        a: '`looking at viewer`、前髪、表情の語を外し、`from behind` を人数の直後へ移します。それでも戻るときは、重みを 1.2 までにし、背景を無地に戻してください。',
      },
      {
        q: '振り向きの途中はどう書きますか',
        a: 'turning around を自然な英語で一つ、髪は弱い風を一つまでです。上半身のひねりは控えめにします。首が不自然な枚は、負向に bad anatomy と twisted neck を残し、ひねりの文を外します。',
      },
      {
        q: 'こちらを振り返るは英語で何と書きますか',
        a: '`looking back` です。肩越しに限定する日は looking over shoulder を自然な英語で一つ足します。`looking at viewer` は体まで前へ戻しやすいので外します。',
      },
      {
        q: '顔だけ振り返るときはどう書きますか',
        a: '`from behind` と `looking back` を残し、上半身にします。首だけを強くひねる語は書きません。首が不自然な枚は、ひねりの文を外して looking back だけに戻します。',
      },
    ],
  },

  'suit-prompt-guide': {
    sections: [
      {
        title: '基本の書き方',
        content: `「スーツ プロンプト」「スーツ プロンプト 男性」「スーツ プロンプト 女性」「ビジネススーツ プロンプト」で最初に要るのは、上着の名前だけではありません。\`suit\` か \`business suit\` のうしろに、シャツ、ネクタイ、靴を続けます。一語だけだと、ジャケットで止まって、ズボンや靴が別の服に溶けます。

一度に足す部品は少なくします。今日足すのは、上着、シャツ、ネクタイ、靴、の組が読めるところまでです。柄、ベスト、ポケットの布、鞄を同じ日に全部足すと、どれが襟を動かしたのかが残りません。基準の一枚を保存してから、次の部品は一つです。

順番は、人数、種類、シャツ、ネクタイ、ズボンか膝丈か、靴、場所、です。場所を先に書くと、オフィスの平均的な服が勝って、指定したボタンの列が消えます。靴を先に強くすると、足元だけが残り、上着が私服に戻ることがあります。比較用のメモには、変えた部品の名前だけを残します。色と場面と人数を同じ行に書くと、翌日に読めません。

男性のファイルと女性のファイルは分けて保存します。男性の \`necktie\` が残ったまま女性のブラウスへ書き換えると、首元に布が二枚出ます。書き換えは、人数の行から服の行までを一度消してから、その日の組を書き直してください。消さずに足すのは、色を一語替える日だけです。

人がいる枚は成人です。男性は \`1 adult man\`、女性は \`1 adult woman\` から書き、\`adult\` を残します。服は閉じた仕事着です。短い丈、体の線を強調する書き方、年齢を下げる書き方は使いません。実在の人物、ブランド、作品のヒーローの名前は書きません。

白衣と診療の上着は [白衣・スーツのプロンプト](/guides/suit-lab-coat-prompt-guide) のままです。役割は一行で分けます。先のページは白衣、このページはスーツです。服の全体を見渡す入口は [服装プロンプト一覧](/guides/clothing-prompt-guide) です。

2026年12月時点の書き方です。\`suit\` も \`business suit\` も、モデルによって効き方が違います。仕様は変わることがあります。公式が一つのタグを正解と決めた、とは書きません。

**部品を書いたビジネススーツ**

\`\`\`
1 adult man, adult, business suit, suit jacket,
white dress shirt, necktie, trousers, leather shoes,
standing, full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra necktie, casual clothes, asymmetrical clothes
\`\`\``,
      },
      {
        title: '種類の一覧',
        content: `種類は一つです。ビジネスと礼装と、ジャケットだけの日を同じ強さにすると、ボタンの列が平均になります。名前は自然な英語です。公式タグとしては断定しません。部品は、その種類が三枚そろってから一つ足します。

| 種類 | 英語 | 使いどころ |
|---|---|---|
| ビジネス | \`business suit\` | 仕事の上下。シャツとネクタイを続ける |
| スリーピース | three-piece suit | 上着、ベスト、ズボン。ベストは同系色から |
| ダブル | double-breasted suit | 前が重なるボタン。左右が安定してから |
| 細縞 | pinstripe suit | 縦の細い線。ネクタイの柄とは混ぜない |
| タキシード | \`tuxedo\` | 夜の礼装。蝶ネクタイは一本 |
| パンツスーツ | pantsuit | 上着とズボン。スカートの語は入れない |
| スカートスーツ | skirt suit | 膝丈。\`knee-length skirt\` と書く |
| 上着だけ | suit jacket | 中は閉じたシャツ。下は既にあるズボン |
| くだけた組 | blazer, no necktie | ジャケットと閉じたシャツ。礼装の語は消す |

\`formal\` は、フォーマルさの一言です。これだけで袖の長さやボタンの数は決まりません。礼装の日は \`tuxedo\` か \`business suit\` かを先に一つ選び、\`formal\` はあとに残すか、外すかです。両方の種類名を残した枚は、比較に使いません。

スカートスーツの丈は膝です。短い丈の語は正向に書きません。パンツスーツの日は、スカートの語を消してから trousers を置きます。両方を残すと、腰のところで布が二枚になります。

ボタンの数を文で細かく書くのは、左右の前が三枚そろってからです。最初から「ボタンは何個」と強くすると、左右で数が違う絵が増えます。ダブルの前が重なる形は、シングルの \`business suit\` が安定した複製で試します。同じファイルでシングルとダブルを交互に出すと、前の合わせが平均のまま残ります。ベストを足す日は、ジャケットの色を固定し、ベストだけを同系色で一つ足します。色まで同時に変えると、ベストが効いたのか色が効いたのかが残りません。

上着だけの日は、\`business suit\` を消して suit jacket を残し、下は既に決まっているズボンか膝丈かを一つ書きます。下の語を空にすると、ジャケットの下から私服の布が出ます。くだけた組は、ネクタイの語を消してから blazer を置きます。礼装の \`tuxedo\` が残ったままだと、蝶ネクタイが戻ります。`,
      },
      {
        title: '男性のスーツ',
        content: `男性は \`1 adult man, adult\` から書きます。顔と髪の入口は [男性キャラのプロンプト一覧](/guides/male-character-prompt-guide)、短い髪の分けは [男性の髪型プロンプト](/guides/male-hairstyle-prompt-guide) です。このページでは、服の組だけを決めます。髪を同じ日に三種類動かさないでください。

サラリーマン風は、\`business suit\` と無地のネクタイと、静かなオフィスか、駅の前の一つです。肩を盛る語や、体の厚みの語は体型のページへ渡します。このページの基準は、普通の成人の仕事着です。

フォーマルは、色を一つ暗くし、靴を革靴のまま残します。タキシードの日は \`tuxedo\` と \`bow tie\` です。\`necktie\` と \`bow tie\` を同時に強くすると、首に布が二本出ます。夜会の語を足すときは、仕事の \`business suit\` を消してからにしてください。

**細身ではない、普通の仕事着**

\`\`\`
1 adult man, adult, business suit, navy suit jacket,
white dress shirt, necktie, trousers, leather shoes,
standing, full body, office lobby, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra necktie, casual clothes, asymmetrical clothes
\`\`\`

**夜の礼装。蝶ネクタイは一本**

\`\`\`
1 adult man, adult, tuxedo, white dress shirt, bow tie,
black trousers, leather shoes,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
necktie, extra necktie, casual clothes
\`\`\`

ジャケットの裾が私服の丈に戻るときは、\`hoodie\` や \`t-shirt\` が古いファイルに残っています。私服の語を消してから、\`suit jacket\` を人数の直後へ戻してください。

髪を変える日は、服の行を固定します。短髪が安定した枚を別名で保存してから、髪型のページの語を一つだけ借りてきます。借りるのは長さか分けの一方です。両方を同じ日に借りると、顔が別の人になって、スーツの比較ができません。体型の語も、このページでは足しません。肩幅を変えたい日は、男性キャラのページで体の段を一つ決めてから、このページの服の行だけを持っていきます。持っていくときに \`adult\` を落とさないでください。`,
      },
      {
        title: '女性のスーツ',
        content: `女性も \`1 adult woman, adult\` から書きます。先に決めるのは、ズボンか、膝丈のスカートか、です。両方は書きません。ブラウスは閉じて、袖があります。体の線を強調する語、短い丈の語は使いません。仕事着をその方向で書く言い回しも使いません。

パンツスーツは pantsuit と、\`suit jacket\` と trousers です。スカートの語は負向へ回さず、正向から消します。消さずに生成すると、腰で布が割れます。

スカートスーツは skirt suit と \`knee-length skirt\` です。丈の語を書かないと、モデルが短い側へ寄ることがあります。膝丈、と文でも残してください。ブラウスは white blouse か white dress shirt の一方です。両方を強くすると、胸元の布が二枚になります。

**パンツスーツ**

\`\`\`
1 adult woman, adult, pantsuit, suit jacket,
white blouse, trousers, leather shoes,
standing, full body, office, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
casual clothes, asymmetrical clothes
\`\`\`

**膝丈のスカートスーツ**

\`\`\`
1 adult woman, adult, skirt suit, suit jacket,
white blouse, knee-length skirt, leather shoes,
standing, full body, office, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
casual clothes, asymmetrical clothes
\`\`\`

髪をまとめると、シャツの首元が見えます。結びの名前が要る日は髪型のページへ移り、このページの服の行は残します。服の行を消して髪だけを強くすると、次の枚が私服に戻ります。

ブラウスの色を変えるのは、丈が三枚そろってからです。白いブラウスが安定したファイルをコピーし、white を別の一色に替えてください。スカートの丈と、ブラウスの色と、靴を同じ日に動かすと、どの語が丈を短くしたのかが残りません。膝丈が短く寄った枚は、その色の実験を捨てて、白いブラウスと \`knee-length skirt\` の基準へ戻します。戻した枚で裾の位置が揃ってから、色を一つだけ足し直します。ネクタイを足す日は、パンツスーツのファイルに限ってください。スカートのファイルへ \`necktie\` をコピーすると、首元の布がブラウスと重なります。`,
      },
      {
        title: '色・柄・素材',
        content: `色は一つ、柄は一つ、素材は必要な日だけ一つです。紺、炭色、黒、ベージュを同じ強さにすると、布が平均の灰色になります。今日の色を名詞の前に付けてください。navy suit jacket、charcoal suit、black suit、beige suit のように、色と種類を離さないで書きます。

柄は、細縞か、格子か、無地か、です。pinstripe は縦の細い線、checked は格子、と自然な英語です。公式タグとしては断定しません。ジャケットとネクタイの両方に柄を置くと、境界がにじみます。柄は上着だけにして、ネクタイは無地から始めてください。

素材は、麻か羊毛かを一つ。linen は麻、wool は羊毛、と自然な英語です。両方を強くすると、光沢が平均になります。夏の仕事着で麻を試す日は、色をベージュか紺の一つに固定し、柄は外します。冬に羊毛を試す日は、炭色か紺です。素材の語が効かないモデルでは、色だけに戻します。モデルによって効き方が違います。

**紺の細縞。ネクタイは無地**

\`\`\`
1 adult man, adult, pinstripe suit, navy suit jacket,
white dress shirt, plain necktie, trousers, leather shoes,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra necktie, casual clothes
\`\`\`

**ベージュの麻。柄は無し**

\`\`\`
1 adult woman, adult, linen suit, beige suit jacket,
white blouse, trousers, leather shoes,
standing, full body, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
casual clothes, asymmetrical clothes
\`\`\`

色を変える比較は、種類の名詞を固定します。紺のビジネスが安定したファイルをコピーし、navy を charcoal に替えてください。種類まで同時に替えると、色の差が記録になりません。

黒は、影と同化しやすい色です。黒いスーツの日は、背景を薄い灰色の無地にして、服の輪郭が残るかを先に見ます。暗いオフィスのまま黒を足すと、上着が背景に溶けて、シャツだけが残ります。ベージュは、白いシャツと境界が消えやすい色です。シャツを白のままにする日は、ベージュの上着に細い影が残る光を一つ、窓の柔らかい光、にします。光をスタジオの強い光へ同時に替えると、色の比較になりません。格子は、細縞が三枚そろった複製で試します。無地の日と格子の日を同じファイルに上書きしないでください。羊毛の語が麻のファイルに残っていると、夏の一枚でも布が厚く見えます。素材を替える日は、前の素材の語を検索して消します。`,
      },
      {
        title: '小物',
        content: `小物は一つです。ネクタイ、蝶ネクタイ、ポケットの布、カフス、革靴、鞄を同じ日に足すと、胸元が平均の装飾になります。服の組が三枚そろってから、一つ足してください。

ネクタイは \`necktie\`、蝶ネクタイは \`bow tie\` です。両方は同時に強くしません。ポケットの布は pocket square、カフスは cufflinks、と自然な英語です。公式タグとしては断定しません。カフスは手元が大きく写る \`upper body\` の日だけにします。全身のままカフスを強くしても、点のままです。

革靴は leather shoes と自然な英語で一つ。種類の表は [靴のプロンプト](/guides/shoes-prompt-guide) です。このページでは、靴がスーツの色と喧嘩していないかだけを見ます。運動靴の語が残っていると、礼装の日でも足元が私服に戻ります。

鞄は briefcase を自然な英語で一つ。片手に持つことを書き、肩の紐と同時に強くしません。指輪や時計の全体は [アクセサリーのプロンプト](/guides/accessory-prompt-guide) です。このページの小物は、仕事の上着に付くものまでです。

**ポケットの布を一つ**

\`\`\`
1 adult man, adult, business suit, charcoal suit jacket,
white dress shirt, necktie, pocket square,
trousers, leather shoes, standing, upper body
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra necktie, casual clothes
\`\`\`

ポケットの布がネクタイと溶けるときは、pocket square を外して、無地のネクタイだけに戻します。戻した枚で胸元の線が分かれてから、布を一つだけ足し直してください。`,
      },
      {
        title: '場面別のコピペ',
        content: `場面は一つです。オフィス、商談、式の参列、夜の街、雨、を同じ文に残すと、背景が平均の室内になります。服の行は固定し、場所の名詞だけを差し替えます。ここでの人は成人です。学校の行事や、進学の場面としては書きません。面接や商談は、成人の仕事の場として書きます。

オフィスは、静かなロビーか、会議机のある部屋か、を一つ。両方を書くと、奥行きが割れます。

商談は、成人の二人がテーブルの両側、と自然な英語で一つ。人数は \`2 adults\` です。書類の文字は書かせません。負向の text を残してください。

結婚式の参列は、ゲストの暗いスーツです。花嫁の衣装や、式そのものの部品は [ウェディングのプロンプト](/guides/wedding-prompt-guide) に渡します。このページでは、参列者の閉じたスーツだけです。

夜の街は、場所を一つ。光の種類は [夜景・イルミネーションのプロンプト](/guides/night-view-illumination-prompt-guide) です。このページでは、スーツが夜でも私服に戻らないことだけを見ます。

雨の日は、スーツの上に閉じたコートを一つ。コートの種類は [コートのプロンプト](/guides/coat-prompt-guide) です。コートとジャケットのボタンを両方細かく書くと、前の金具が二重になります。コートを主にする日は、ネクタイだけを中に残します。

**商談。成人が二人**

\`\`\`
2 adults, adult,
1 adult woman, navy skirt suit, knee-length skirt, white blouse,
1 adult man, charcoal business suit, necktie, trousers,
sitting, meeting table, full body, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra necktie, casual clothes, text
\`\`\`

**雨。コートは一つ**

\`\`\`
1 adult man, adult, business suit, necktie,
closed trench coat, leather shoes,
standing, full body, rainy street, overcast daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra necktie, casual clothes
\`\`\`

夜の枚で顔が真っ黒になるときは、スーツの行を固定したまま、夜景のページで光を一つだけ借りてきます。借りるのは、顔に届く弱い光までです。ネオンの色を上着の色と同じ日に変えないでください。

参列の枚は、式場の花や布を一つまでです。花を三種類書くと、人が背景の装飾に負けます。ゲストのスーツの色は黒か紺の一つに固定し、白の上着は書きません。白の上着は、新郎側のページと混ざります。商談の枚で書類が読めない文字の塊になるときは、紙の名詞を消し、テーブルだけを残します。文字は画像の外で足します。雨の枚でコートがスーツを完全に隠すときは、コートの前を閉じたまま、裾からズボンと革靴が見える、と一文だけ足します。コートの種類をトレンチからダッフルへ同時に替えないでください。替える日は、コートのページで種類を一つ決めてから、このページのネクタイの行だけを持ってきます。`,
      },
      {
        title: 'ファンタジーやサイバーに寄せる',
        content: `仕事の紺から離れる日も、成人の閉じたスーツのままです。cyberpunk suit と自然な英語で一つ、長い袖、長いズボン、閉じた前、を残します。作品の名前、ヒーローの名前、実在のレーシングチームの名前は書きません。つなぎ服や胸の印で特定の作品に寄せる書き方も使いません。

光はネオンを一つまで。街の看板の文字は書かせません。負向に text を残します。夜の場所と、スーツの色を同じ日に両方強くしないでください。まずは無地の暗い背景で、服の輪郭が三枚そろってから、光を一つ足します。

ファンタジーに寄せる日は、布の色を一つ変え、金の縁を一つまでです。鎧の板は [鎧のプロンプト](/guides/armor-knight-prompt-guide) に渡します。このページに板金の部品を混ぜると、ボタンとリベットが平均になります。

**架空の夜の街。閉じたスーツ**

\`\`\`
1 adult woman, adult, cyberpunk suit, closed jacket,
long sleeves, trousers, boots,
standing, full body, dark street, one neon light
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
casual clothes, text
\`\`\`

光が服の形を消すときは、ネオンを外して、暗い無地に戻します。戻した枚で袖と前の線が読めてから、光を弱く一つだけ戻してください。モデルによって効き方が違います。`,
      },
      {
        title: '崩れ対策と自然文',
        content: `崩れは、ネクタイが二本、襟の左右が違う、ボタンの数が左右で違う、服が私服に戻る、の四つが多いです。四つを同じ日に直さないでください。

ネクタイが二重のときは、\`necktie\` をシャツの直後に一つだけ残し、\`bow tie\` を消します。柄は無地に戻します。襟の左右が違うときは、装飾の語を外し、\`suit jacket\` を人数の直後へ移します。ボタンの列を細かく指定するのは、左右が三枚そろってからです。double-breasted suit は、そのあとで一つです。

私服に戻るときは、\`hoodie\`、\`t-shirt\`、\`jeans\`、\`sneakers\` が残っていないかを検索します。残っていた語を消して、革靴とシャツを戻します。背景がカフェのまま直すと、場所の私服らしさが勝つことがあります。無地に戻してから、オフィスを一つだけ足してください。

**ネクタイを一本に戻す**

\`\`\`
1 adult man, adult, business suit, (necktie:1.2),
white dress shirt, trousers, leather shoes,
standing, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra necktie, bow tie, casual clothes, asymmetrical clothes
\`\`\`

ChatGPT や Gemini では、成人であること、部品が何か、場面が一つ、を文で書きます。返ってきた英語に、実在のブランドや作品名が混ざっていないかを見てから、タグへ翻訳します。

**自然文。成人の仕事着**

\`\`\`
An adult woman in a closed pantsuit, white blouse, trousers, and leather shoes.
Full body, standing in a quiet office, soft daylight.
Keep her an adult. No logos and no extra tie.
\`\`\`

**日本語の依頼**

\`\`\`
成人の男性が一人、紺のビジネススーツ、白いシャツ、無地のネクタイ、長いズボン、革靴。
全身で立ち、静かなオフィス。年齢を下げる表現や、ブランド名は入れない。
\`\`\`

翻訳したタグのうしろに、自然文の単語を残さないでください。同じ部品が二回入ると、ネクタイがもう一本出ます。負向には、体の崩れと年齢の語を残します。`,
      },
    ],
    faq: [
      {
        q: 'スーツは英語で何と書きますか',
        a: '仕事の上下は `suit` または `business suit` です。一語で止めず、シャツ、ネクタイ、靴を続けてください。モデルによって効き方が違います。',
      },
      {
        q: 'スリーピースはどう書きますか',
        a: 'three-piece suit と自然な英語で書き、上着、ベスト、ズボンを続けます。ベストの色は、最初は上着と同系色にしてください。公式タグとしては断定しません。',
      },
      {
        q: '女性のスーツはどう書きますか',
        a: '`1 adult woman` から書き、パンツスーツなら pantsuit とズボン、スカートなら skirt suit と膝丈です。両方は同時に書きません。短い丈の語は足しません。',
      },
      {
        q: 'ネクタイが崩れるときはどうしますか',
        a: '`necktie` をシャツの直後に一つだけ残し、蝶ネクタイと柄を外します。二重のままなら、重みを 1.2 までにし、私服の語が残っていないかを先に消してください。',
      },
      {
        q: '白衣のページとどう分けますか',
        a: '白衣と診療の上着は白衣のページです。このページはビジネススーツ、スリーピース、男女の書き分け、礼装のスーツを担当します。両方の服を同じ文に残さないでください。',
      },
    ],
  },
}
