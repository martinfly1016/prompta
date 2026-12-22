/**
 * Forty-fourth SEO batch (2026-12-22): NovelAI prompt extraction,
 * closed eyes / wink, silver and white hair.
 * Adult, clothed, safe-for-work only. Original characters only.
 * One change per turn. Tag effects vary by model.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_44_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'novelai-prompt-extraction-guide': {
    sections: [
      {
        title: 'NovelAIの呪文抽出とは？— 公式機能で画像からプロンプトを確認できる仕組み',
        content: `「novelai 呪文抽出」「NovelAI プロンプト 抽出 公式」で先に欲しいのは、自分で保存した画像から、生成時の指示を読み返す方法です。呪文の書き方そのものは [NovelAIのプロンプト・呪文の書き方](/guides/novelai-prompt-guide) です。除外の語は [ネガティブプロンプト](/guides/negative-prompt-guide) です。Stable Diffusion 側の順番は [Stable Diffusionプロンプト](/guides/stable-diffusion-prompt-guide) です。このページは、抽出と確認だけを担当します。

直接の答えです。NovelAI で生成し、公式の保存操作で残した PNG には、生成時のプロンプト、Undesired Content（除外したい要素）、シード、ステップ数、モデルなどの設定が、画像の付帯情報として残ることがあります。公式の Inspect Image（画像検査）へそのファイルを渡すか、画像生成の画面へドラッグ＆ドロップすると、それらの項目を確認し、必要なら生成欄へ戻せます。画面の文言は版で変わるので、違うときは画面を優先してください。2026年12月時点の話です。

読み返せるのは、付帯情報が残っているファイルだけです。JPEG へ変換した画像、SNS へ上げて保存し直した画像、画面のスクリーンショットには、同じ情報が残っていないことが多いです。抽出できない原因は、うしろの節の表です。

対象は、自分が生成して保存した画像です。他人の画像から指示を取り出して使う手順は書きません。公開や再利用の前に、作者の許可とサービスの規約を確認してください。

人がいる作例は大人だけです。読み込んだあとに整えるときは \`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、シャツ、ジャケットのように、閉じて丈のあるものです。

**保存した PNG を、あとで読み返す前提の一枚**

\`\`\`text
best quality,
1 adult woman, adult, black hair, long hair,
white blouse, cardigan,
upper body, looking at viewer,
simple background, soft daylight
\`\`\`

除外したい要素:

\`\`\`text
${NEGATIVE_AGE},
${NEGATIVE_BODY}
\`\`\`

この一枚を保存アイコンから PNG で残し、翌日 Inspect Image で開く、が抽出の基本です。クリップボードへコピーした画像では、同じ確認ができないことがあります。`,
      },
      {
        title: '【公式手順】NovelAIで画像からプロンプトを抽出する方法',
        content: `公式の入口は二つです。一つは Inspect Image で中身を見る操作、もう一つは生成画面へ画像を渡してメタデータを読み込む操作です。どちらも、元の PNG ファイルを使います。

### 公式 Inspect Image（画像検査）を使う手順

2026年12月時点の公式の案内では、画像検査のページは https://novelai.net/inspect です。画面の名前が「Inspect Image」や「画像検査」と違うときは、画面を優先します。

| 手順 | すること | 確認すること |
|---|---|---|
| 1 | 生成した画像を、画面の保存操作で PNG として残す | ダウンロードしたファイルが手元にある |
| 2 | 公式の画像検査のページを開く | ログインの有無は画面に従う |
| 3 | PNG をアップロードするか、窓へドラッグする | ファイルが JPEG やスクリーンショットになっていない |
| 4 | 表示されたプロンプトと設定を読む | Prompt と Undesired Content が空でない |
| 5 | 必要な項目だけをコピーする | シードとモデル名もメモする |

検査の画面は、読むための場所です。絵を直す場所ではありません。直すときは、読んだプロンプトを生成欄へ戻してから、一語だけ動かします。

### 生成画面へドラッグして Import Metadata する手順

英語の FAQ は、保存した画像をサイトへドラッグすると、元の設定を再利用するか尋ねられる、と書いています。尋ねる文言が「Import Metadata」や「メタデータ読み込み」と違うときは、画面を優先します。

| 手順 | すること | 確認すること |
|---|---|---|
| 1 | 画像生成の画面を開く | 新しい生成の前に、今の欄の内容をメモする |
| 2 | 保存した PNG を生成画面へドラッグする | 検査ページではなく、生成の窓へ渡す |
| 3 | メタデータを読み込むかを尋ねられたら、戻したい項目だけ残す | プロンプト、除外、設定を一度に全部戻す必要はない |
| 4 | 戻った欄を読み、人数と服が落ちていないか見る | \`adult\` が残っている |
| 5 | 今日変えたい一語だけを足す | 髪と服と背景を同時に動かさない |

ドラッグしたあとに欄が空のままなら、そのファイルには付帯情報がありません。検査ページでも空なら、原因の表へ進みます。履歴に残っている画像は、公式の説明では CTRL + クリックでプロンプトと設定を戻せることがあります。ファイルが無いときの一手は、そちらです。

### 抽出できる項目

読める項目の名前は、画面で少し違います。下の表は、確認するときの目安です。

| 項目 | 何が分かるか | 戻したあとにすること |
|---|---|---|
| Prompt | 正向の呪文 | 人数と \`adult\` が残っているか見る |
| Undesired Content | 除外したい要素 | 年齢の語と崩れの語が残っているか見る |
| Model | 使ったモデル | 別モデルへ移すときは品質の語を見直す |
| Steps | ステップ数 | 再現する日は同じ数から始める |
| Scale / Guidance | プロンプトへの忠実さ | 強すぎ・弱すぎの切り分けに使う |
| Sampler | サンプラー | 再現する日は同じ名前を残す |
| Seed | 乱数の種 | 同じ絵に近づけるときに残す |
| Resolution | 幅と高さ | 構図が変わる原因の切り分けに使う |

シードが同じでも、モデルや解像度が違うと絵は一致しません。再現の日は、表の項目を一つずつ揃えます。アレンジの日は、シードを固定したまま、光か服か背景のどれか一つだけを変えます。

**読み込んだあとに整える型**

\`\`\`prompt
1 adult woman, adult, black hair, long hair,
white blouse, cardigan,
upper body, looking at viewer,
simple background, soft daylight
\`\`\`

除外したい要素:

\`\`\`text
${NEGATIVE_AGE},
${NEGATIVE_BODY}
\`\`\`

読み込んだ文に人数が無いときは、先に \`1 adult woman, adult\` を足します。品質の語を増やしてから直すと、どの層を触ったかが残りません。`,
      },
      {
        title: 'PNG InfoとステルスPNG（アルファチャンネル埋め込み）の違い',
        content: `抽出の話で混ざりやすいのが、普通の PNG テキストと、NovelAI が使う埋め込み方です。どちらも「画像の見た目以外の情報」ですが、読む道具が違います。

PNG には、テキストの塊をファイルへ足す仕組みがあります。Stable Diffusion の WebUI は、生成時のプロンプトをそのテキストへ書くことが多く、PNG Info のタブで読めます。NovelAI の画像は、見た目を変えずに、画素の側へ情報を隠す方式（いわゆるステルス PNG）を使うことがあります。アルファチャンネルのわずかな差に載せる、という説明がよく出ます。画面の実装は版で変わるので、読めないときは公式の検査を先に使ってください。

| 読み方 | 向いているファイル | 読めないときに多い原因 |
|---|---|---|
| NovelAI の Inspect Image | 公式の保存操作で残した PNG | JPEG 化、SNS 再保存、スクリーンショット |
| 生成画面へのドラッグ | 同じ PNG | 付帯情報が落ちたファイル |
| WebUI の PNG Info | テキスト塊にプロンプトがある PNG | ステルス側にしか無い、またはテキストが消えている |
| 一般の画像ビューア | 見た目の確認だけ | メタデータ欄が空でも、ステルス側に残っていることがある |

WebUI の PNG Info で空でも、NovelAI の検査では読める、という食い違いは珍しくありません。逆に、他ツールで出した PNG を NovelAI の検査へ渡しても、NovelAI の項目としては空のことがあります。互換は「PNG だから読める」ではありません。書いた側の形式と、読む側の対応が揃ったときだけです。

他ツールで読みたい日は、先に NovelAI の検査で中身をコピーし、テキストとして残します。画像ファイルだけを別ツールへ渡して、同じ欄が自動で埋まることは期待しないでください。

**検査で読めた文を、テキストとして残す例**

\`\`\`text
Prompt:
1 adult man, adult, short hair, shirt, jacket,
upper body, simple background, daytime
Undesired Content:
${NEGATIVE_AGE}, ${NEGATIVE_BODY}
Seed: （検査画面の数字をそのままメモ）
Steps: （検査画面の数字をそのままメモ）
\`\`\`

数字は、このページでは作りません。検査画面に出た値を、自分のメモへ写します。`,
      },
      {
        title: '呪文抽出ができない・プロンプトが空になるときの主な原因と対処法',
        content: `プロンプトが空になるときは、抽出の操作より先に、ファイルの来歴を見ます。操作を繰り返しても、落ちた付帯情報は戻りません。

| 原因 | 何が起きるか | 対処 |
|---|---|---|
| JPEG へ変換した | PNG の付帯情報が落ちやすい | 元の PNG を保存し直す。JPEG は見た目用に分ける |
| X など SNS へ上げて保存し直した | 投稿時にメタデータが消えることが多い | 投稿前の PNG を手元に残す |
| スクリーンショットで保存した | 画面の画素だけが残る | 保存アイコンかダウンロードからファイルを取る |
| 画像編集ソフトで開いて再保存した | 書き出し時に付帯情報が落ちることがある | 加工前の PNG を別名で残す |
| 他サービスで生成した画像 | NovelAI の項目としては空 | そのサービスの情報欄を使う。NovelAI の検査は使わない |
| クリップボードや右クリック保存 | 公式の説明ではメタデータが含まれないことがある | 画面の保存操作でファイルを取る |

元の PNG が無いときは、生成履歴に同じ絵が残っていないかを見ます。履歴から戻せるなら、そこからプロンプトをコピーし、改めて PNG で保存します。履歴にも無いときは、抽出では戻せません。覚えている範囲で、人数、髪、服、構図から書き直します。

スマホで保存したときも、同じ切り分けです。公式の保存操作でファイルとして残っていれば、パソコンへ移して検査できます。チャットアプリを経由した画像は、途中で再圧縮されていることがあります。抽出したいファイルは、アプリを通さず、保存した PNG のまま移してください。

**空だったときに書き直す短い型**

\`\`\`prompt
1 adult woman, adult, brown hair, medium hair,
white blouse, long skirt,
upper body, looking at viewer,
simple background, soft daylight
\`\`\`

除外したい要素:

\`\`\`text
${NEGATIVE_AGE},
${NEGATIVE_BODY}
\`\`\`

書き直した型は、抽出できた文の代わりです。元のシードは分からないので、同じ絵の再現ではなく、近い条件からの作り直しになります。`,
      },
      {
        title: '抽出したプロンプトを活かして再現・アレンジするコツ（成人の作例）',
        content: `抽出した文は、そのまま貼るより、層に分けてから触ります。人数、髪、服、構図、背景、光、の順に読み、今日変える層を一つにします。NovelAI の強調は \`{}\` が強く、\`[]\` が弱く、です。Stable Diffusion の丸括弧とは混ぜません。書き方の全体は [NovelAIのプロンプト・呪文の書き方](/guides/novelai-prompt-guide) です。

再現の日は、シード、モデル、ステップ、解像度、Guidance を検査画面の値に揃えます。アレンジの日は、シードを残したまま、光か服か背景のどれか一つです。三つ同時に変えると、抽出した文のどこが効いていたかが残りません。

Undesired Content は、読み込んだ列を一度読みます。年齢を下げる語と、体の崩れの語が落ちていたら戻します。正向に残したい服の名前は、除外へ入れません。除外の考え方は [ネガティブプロンプト](/guides/negative-prompt-guide) です。

**抽出した文。再現の出発点**

\`\`\`prompt
best quality,
1 adult woman, adult, black hair, long hair,
white blouse, cardigan,
upper body, looking at viewer,
simple background, soft daylight
\`\`\`

**強調を一つだけ足す。カーディガンを残す**

\`\`\`prompt
best quality,
1 adult woman, adult, black hair, long hair,
white blouse, {cardigan},
upper body, looking at viewer,
simple background, soft daylight
\`\`\`

**弱める。背景の主張を下げる**

\`\`\`prompt
best quality,
1 adult woman, adult, black hair, long hair,
white blouse, cardigan,
upper body, looking at viewer,
[simple background], soft daylight
\`\`\`

**光だけ替える。夕方の室内**

\`\`\`prompt
best quality,
1 adult woman, adult, black hair, long hair,
white blouse, cardigan,
upper body, looking at viewer,
indoor, warm lamp light
\`\`\`

**服だけ替える。成人男性のシャツ**

\`\`\`prompt
best quality,
1 adult man, adult, short hair,
white shirt, navy jacket,
upper body, looking at viewer,
simple background, soft daylight
\`\`\`

**背景だけ替える。窓辺**

\`\`\`prompt
best quality,
1 adult woman, adult, black hair, long hair,
white blouse, cardigan,
upper body, looking at viewer,
window, daytime
\`\`\`

**除外を整える。読み込み後に戻す列**

\`\`\`text
${NEGATIVE_AGE},
${NEGATIVE_BODY},
extra faces, deformed face
\`\`\`

ChatGPT や Gemini へ渡すときは、タグの列を短い日本語か英語の文に直します。人数は成人、服は閉じた服、と先に書きます。

**ChatGPT / Gemini。抽出した条件を文にする**

\`\`\`text
成人の女性が、黒い長い髪で、白いブラウスとカーディガンを着ている。
上半身、こちらを見ている。無地の背景、柔らかい昼の光。adult。
入れないもの: 年齢を下げる表現、崩れた手、文字。
\`\`\`

**ChatGPT / Gemini。光だけ替えた文**

\`\`\`text
An adult man with short hair, wearing a white shirt and a navy jacket.
Upper body, looking toward the camera, indoors under a warm lamp.
He is an adult. Keep the clothing closed.
\`\`\`

文にしたあとに NovelAI へ戻すときは、人数と服のタグを残します。長い文章だけにすると、抽出時にあったタグが落ちます。`,
      },
      {
        title: '画像メタデータの取り扱いとマナー・注意点',
        content: `メタデータは、再現のための控えです。公開用の見た目とは分けて扱います。自分が生成した PNG は、加工前のファイルと、公開用の書き出しを別名にします。再現したい日は加工前を開き、見せたい日は公開用を使います。

他人の画像を、許可なく保存して検査し、プロンプトを取り出して自分の作品のように使うことはしません。メタデータが読めることと、使ってよいことは別です。転載や盗用にあたる使い方はしません。

SNS へ出すときにメタデータを消したい場合は、公開用に書き出したファイルを使います。JPEG への変換や、サービス側の再圧縮で付帯情報が落ちることがあります。消えたかどうかは、公開したファイルを検査して確認します。手元の再現用 PNG まで消す必要はありません。公開用と再現用を同じファイルにすると、どちらかが欠けます。

検査画面に出たプロンプトを、第三者へ渡すときも、画像と同じ扱いにします。自分用のメモに残す範囲と、公開する範囲を分けてください。仕様は変わることがあります。画面の案内がこのページと違うときは、画面を優先します。`,
      },
    ],
    faq: [
      {
        q: 'NovelAIの呪文抽出は公式ツールだけでできますか？',
        a: '自分で保存した PNG なら、公式の Inspect Image と、生成画面へのドラッグで確認できます。他ツールの PNG Info で読めることもありますが、埋め込み方が違うと空になります。まず公式の検査を使ってください。2026年12月時点の説明です。',
      },
      {
        q: 'スマホで保存したNovelAI画像からプロンプトを抽出できますか？',
        a: '公式の保存操作で PNG として残っていれば、そのファイルをパソコンへ移して検査できます。チャットアプリを経由した画像や、スクリーンショットは、付帯情報が落ちていることがあります。',
      },
      {
        q: 'X（Twitter）に投稿した画像から呪文抽出できないのはなぜですか？',
        a: '投稿時に画像が再保存され、メタデータが消えることが多いからです。抽出したいときは、投稿する前の PNG を手元に残してください。投稿後に保存し直したファイルからは、戻せないことがあります。',
      },
      {
        q: 'Stable DiffusionのPNG InfoとNovelAIのメタデータに互換性はありますか？',
        a: 'どちらも PNG に付帯情報を載せますが、書き方が同じとは限りません。WebUI の PNG Info はテキスト塊を読むことが多く、NovelAI はステルス側に載せることがあります。片方で空でも、公式の検査では読めることがあります。',
      },
    ],
  },

  'closed-eyes-prompt-guide': {
    sections: [
      {
        title: '目を閉じるは英語で？— closed eyes と関連タグの基本',
        content: `「目を閉じる プロンプト」「ウィンク プロンプト」で先に欲しいのは、まぶたが閉じている状態を、一つの英語にすることです。黒目がどこを見るかは [目線・視線のプロンプト一覧](/guides/gaze-direction-prompt-guide) です。目の色や形は [目・瞳のプロンプト一覧](/guides/eye-prompt-guide) です。口や眉まで含めた顔は [表情プロンプト一覧](/guides/stable-diffusion-expression-prompt) です。顔全体の向きは [顔の向きプロンプト一覧](/guides/face-direction-prompt-guide) です。このページは、目を閉じる・ウィンクだけを担当します。

直接の答えです。両目を閉じる基本は \`closed eyes\` です。片目だけなら \`one eye closed\` か \`wink\` です。笑顔で目を細める記号は \`^_^\`、強く閉じる記号は \`><\` です。記号はモデルによって効き方が違います。効かない日は、自然な英語の \`smile, closed eyes\` や \`eyes tightly closed\` に戻します。

\`looking at viewer\` や \`blue eyes\` が残っていると、閉じる指定より開いた目が勝つことがあります。閉じる日は、視線の語と目の色を先に外します。外し方は、うしろの直し方の節です。

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、シャツ、ジャケットのように、閉じて丈のあるものです。2026年12月時点の話です。

| したい状態 | 書き方 | メモ |
|---|---|---|
| 両目を閉じる | \`closed eyes\` | 基本。視線の語は外す |
| 笑顔で目を閉じる | \`smile, closed eyes\` / \`^_^\` | 記号はモデル差あり |
| 強く目を閉じる | \`><\` / eyes tightly closed | \`><\` はタグ寄りの記号。英語は自然な英語 |
| ウィンク・片目 | \`one eye closed\` / \`wink\` | 左右は自然な英語で足す |
| 半目・伏し目 | \`half-closed eyes\` / \`looking down\` | 閉じ切らない。伏し目は視線 |
| 眠っている | \`sleeping, closed eyes\` | 寝姿は服と場所を一つ |
| まつげを見せる | \`long eyelashes\` | 閉じたあとに足す。色のタグは外す |

**両目を閉じた基本。上半身**

\`\`\`text
1 adult woman, adult, closed eyes,
white blouse, long skirt, upper body,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, open eyes, looking at viewer, blue eyes, ${NEGATIVE_AGE}
\`\`\`

\`closed eyes\` と \`looking at viewer\` を同じ強さにすると、目が半開きになります。今日は閉じるか、見るか、一方です。`,
      },
      {
        title: '表情・感情別の「目を閉じる」プロンプト一覧',
        content: `閉じ目は、口と眉が決まってから足すと安定します。笑顔の閉じ目と、強くつぶる閉じ目は、同じ \`closed eyes\` でも顔が違います。表の英語は、このページの作例と同じ言い方です。

| 表情 | 書き方 | 一緒に置く語 |
|---|---|---|
| 穏やかな微笑み | \`closed eyes, smile, closed mouth\` | 口角だけ上げる |
| 満面の笑顔 | \`^_^, smile\` | 記号が弱い日は \`smile, closed eyes\` |
| 強く閉じる | \`><\` / eyes tightly closed | 眉を寄せすぎない |
| 切ない・悲しい | \`closed eyes, sad, furrowed brow\` | 涙は今日は足さない |
| リラックス・深呼吸 | \`closed eyes, relaxed, parted lips\` | 肩の力を抜く文を自然な英語で |
| 眠る・うたた寝 | \`sleeping, closed eyes\` | 場所は椅子かベッドの一方 |
| 上を向いて閉じる | \`closed eyes, face up, smile\` | 風や光は背景を一つ |
| 下向き・伏し目 | \`looking down, half-closed eyes\` | 閉じ切りたい日は \`closed eyes\` |
| ウィンク | \`wink\` / \`one eye closed\` | 開いている側の目の色は一つ |
| まつげを見せる閉じ目 | \`closed eyes, long eyelashes\` | \`portrait\` で顔を大きく |

右目・左目の指定は、公式タグとしては断定しません。winking with the right eye closed のように、自然な英語で片方を書きます。左右を同じ文に残すと、毎回折れるか、両目が閉じます。今日の閉じる目は一つです。

**穏やかな微笑み**

\`\`\`prompt
1 adult woman, adult, closed eyes, smile, closed mouth,
white blouse, portrait, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, open eyes, looking at viewer, ${NEGATIVE_AGE}
\`\`\`

**満面の笑顔。記号が弱い日の英語**

\`\`\`prompt
1 adult woman, adult, smile, closed eyes, ^_^,
white blouse, cardigan, upper body, simple background, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, open eyes, frown, ${NEGATIVE_AGE}
\`\`\`

記号と英語を両方置くのは、記号が落ちたときの保険です。記号だけで足りるモデルでは、\`^_^\` を一つに戻して構いません。`,
      },
      {
        title: 'Gemini・ChatGPTで「自然に目を閉じる」日本語プロンプトのコツ',
        content: `「gemini プロンプト 目を閉じる 自然」で探しているのは、まぶたが二重になったり、半目で止まったりしない閉じ方です。文章のモデルは、タグより「何が見えるか」を書いた方が安定します。

先に書くのは、成人であること、両目が閉じていること、まぶたの線が一本であること、まつげが自然に下がること、顔に力が入っていないこと、です。「目を閉じて」だけだと、モデルが片目を残すことがあります。「両目のまぶたが閉じ、黒目は見えない」と書くと、半目が減ります。

避けたい指示も短く添えます。目を開けない、視線をカメラへ向けない、まつげを過剰に盛らない、です。写真を渡して直すときも、成人の写真だけを使い、顔以外は変えない、と書きます。

**穏やかに両目を閉じる。成人女性**

\`\`\`text
成人の女性の上半身。両目のまぶたが静かに閉じ、黒目は見えない。
まぶたの線は一本で、まつげは自然なカーブで下がっている。
口元はわずかに緩み、顔に力は入っていない。白いブラウス。
柔らかい昼の光。目を開けない。カメラ目線にしない。adult。
\`\`\`

**ウィンク。片目だけ閉じる。成人女性**

\`\`\`text
成人の女性の肖像。片方の目だけを閉じ、もう片方は自然に開いている。
閉じたまぶたは一本の線で、開いている目の視線はカメラの少し横。
軽い微笑み。白いシャツ。無地の背景。両目を閉じない。adult。
\`\`\`

**上を向いて目を閉じる。成人男性**

\`\`\`text
成人の男性。顔を少し上へ向け、両目を閉じている。
風を受けるように肩の力が抜け、まぶたに皺を寄せすぎない。
白いシャツとジャケット。夕方の柔らかい光。半目にしない。adult。
\`\`\`

文で通った閉じ目は、タグへ戻すときに \`closed eyes\` か \`wink\` のどちらだったかを残します。文のままイラスト向けのモデルへ貼ると、目が開くことがあります。そのときは \`closed eyes\` を人数の近くへ戻してください。`,
      },
      {
        title: 'シーン別の目を閉じる・ウィンク作例（成人）',
        content: `場面は一つです。場所と閉じ方を同時に二つ書くと、目だけが開いたまま背景が混ざります。下の六つは、閉じ方を一つに固定した作例です。

**木漏れ日の中で穏やかに目を閉じる成人女性**

\`\`\`prompt
1 adult woman, adult, closed eyes, smile, closed mouth,
white blouse, long skirt, upper body,
dappled sunlight, trees, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, open eyes, looking at viewer, ${NEGATIVE_AGE}
\`\`\`

**満面の笑顔で目を細めるポートレート**

\`\`\`prompt
1 adult woman, adult, smile, closed eyes, ^_^,
white blouse, portrait, simple background, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, open eyes, half-closed eyes, ${NEGATIVE_AGE}
\`\`\`

**カフェで軽くウィンクする成人女性**

\`\`\`prompt
1 adult woman, adult, wink, one eye closed, smile,
white blouse, cardigan, upper body,
cafe, window light
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, closed eyes, both eyes closed, ${NEGATIVE_AGE}
\`\`\`

ウィンクの日は、ネガティブに \`closed eyes\` を入れて、両目が閉じるのを止めます。開いている側の色を残したい日だけ、色のタグを一つ足します。

**夕風を浴びて上向きに目を閉じる成人男性**

\`\`\`prompt
1 adult man, adult, closed eyes, face up, relaxed,
white shirt, jacket, upper body,
evening wind, warm light
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, open eyes, looking at viewer, ${NEGATIVE_AGE}
\`\`\`

**伏し目で読書する落ち着いた雰囲気**

\`\`\`prompt
1 adult woman, adult, looking down, half-closed eyes,
white blouse, long skirt, sitting, holding a book,
indoor, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, looking at viewer, open mouth, ${NEGATIVE_AGE}
\`\`\`

伏し目は、閉じ切りではありません。閉じ切りたい日は \`half-closed eyes\` を外し、\`closed eyes\` に替えます。

**静かに眠るリラックスポートレート**

\`\`\`prompt
1 adult woman, adult, sleeping, closed eyes,
white blouse, upper body,
sofa, indoor, soft lamp light
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, open eyes, sitting upright looking at viewer, ${NEGATIVE_AGE}
\`\`\`

眠る枚でも、服は閉じた日常着のままです。場所はソファ一つにします。`,
      },
      {
        title: '目が開いてしまう・まぶたが不自然になるときの直し方',
        content: `\`closed eyes\` を入れても目が開くときは、閉じる語が弱いのではなく、開いた目の語が残っていることが多いです。外す順番は、まず \`looking at viewer\` と \`eye contact\`、次に \`blue eyes\` のような色、最後に \`half-closed eyes\` です。色のタグは、開いた虹彩を描く指示として読まれます。

ネガティブに \`open eyes\` を入れるのは、正向から視線と色を外したあとです。先にネガティブだけを足すと、まぶたが厚くなったり、線が二重になったりします。\`open eyes\` を強くしすぎると、目の位置が消えることもあります。短い一語から始めます。

まぶたが不自然なときは、顔を大きくします。\`portrait\` か \`close-up\` です。全身のまま閉じ目を書くと、目が点になって、開きと閉じの差が消えます。まつげは \`long eyelashes\` を一つまでです。色とハイライトは、閉じたあとに足しません。

年齢の安全語と、人体の崩れの語は、ネガティブに残します。

**開いた目の語を外して閉じ直す**

\`\`\`prompt
1 adult woman, adult, closed eyes, smile,
white blouse, portrait, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, open eyes, looking at viewer, eye contact, blue eyes, ${NEGATIVE_AGE}
\`\`\`

**ウィンクに戻す。両目閉じを止める**

\`\`\`prompt
1 adult woman, adult, wink, one eye closed, smile,
white blouse, upper body, cafe, window light
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, closed eyes, both eyes closed, looking at viewer, ${NEGATIVE_AGE}
\`\`\`

直す日は、服と背景を動かしません。目の語だけを変えたファイルを別名で保存します。元のファイルを上書きすると、開いた原因が残りません。`,
      },
    ],
    faq: [
      {
        q: '目を閉じるは英語のプロンプトで何と書きますか？',
        a: '両目なら closed eyes です。片目なら one eye closed か wink です。笑顔で閉じるなら smile, closed eyes、または記号の ^_^ です。モデルによって効き方が違います。',
      },
      {
        q: 'closed eyesを入れても目が開いてしまうときの対処法は？',
        a: 'looking at viewer、eye contact、目の色のタグが残っていないかを先に見ます。残っていれば外し、closed eyes を人数の近くへ戻します。そのあとネガティブに open eyes を短く足します。',
      },
      {
        q: '笑顔で目を閉じる（^_^）や強く閉じる（><）はどう指定しますか？',
        a: '記号の ^_^ と >< を使えます。効かない日は smile, closed eyes、または eyes tightly closed と自然な英語に戻します。記号と英語を両方置いても構いません。',
      },
      {
        q: 'GeminiやChatGPTで自然に目を閉じさせるコツは？',
        a: '成人であること、両目のまぶたが閉じ黒目が見えないこと、まぶたの線が一本であること、力の抜けた表情、を文で書きます。目を開けない、カメラ目線にしない、も短く添えます。',
      },
    ],
  },

  'silver-hair-prompt-guide': {
    sections: [
      {
        title: '銀髪・白髪は英語で？— silver / white / grey / platinum blonde の違い',
        content: `「銀髪 プロンプト」「白髪 プロンプト」「プラチナブロンド プロンプト」で先に欲しいのは、白に近い髪を、一つの英語にすることです。髪色の全体は [髪色のプロンプト一覧](/guides/hair-color-prompt-guide) です。金色の細目は [金髪のプロンプト](/guides/blonde-hair-prompt-guide) です。黒い髪は [黒髪のプロンプト](/guides/black-hair-prompt-guide) です。内側の色は [メッシュ・インナーカラーのプロンプト](/guides/mesh-inner-color-hair-prompt-guide) です。逆光で髪が透ける光は [逆光のプロンプト](/guides/backlight-prompt-guide) です。このページは、銀・白・プラチナだけを担当します。

直接の答えです。金属っぽい銀は \`silver hair\`、紙に近い白は \`white hair\`、灰色は \`grey hair\` です。白に近い金は platinum blonde hair と自然な英語で書きます。灰みの金は ash blonde hair です。pale silver hair と snow white hair も自然な英語で、明るさを足したいときに使います。

2026年12月時点の髪色ガイドでは、silver hair の扱いが wiki 上で揺れる、と書いてあります。このページでは、銀にしたい日の出発点として \`silver hair\` を置き、灰色へ寄る日は \`grey hair\`、白へ寄る日は \`white hair\` に替えます。モデルによって効き方が違います。仕様は変わることがあります。

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。\`white hair\` や \`grey hair\` だけだと、年齢が上に見えることがあります。若い大人の顔にしたい日は、人数の直後に \`adult\` を残し、高齢の語は正向へ置きません。服はブラウス、シャツ、ジャケットのように、閉じて丈のあるものです。

| 英語 | 明るさ | 彩度 | 寄る方向 |
|---|---|---|---|
| \`silver hair\` | 明るい | 低い。金属の反射 | 白、灰、青み |
| \`white hair\` | いちばん明るい | ほぼ無い | 銀、背景の白 |
| \`grey hair\` | 中くらい | 低い | 白、高齢の印象 |
| platinum blonde hair | 明るい | わずかに黄み | 普通の金髪、灰 |
| ash blonde hair | 中くらい | 灰みの金 | 茶、銀 |
| pale silver hair | 銀より薄い | 低い | 白 |
| snow white hair | 白に近い | ほぼ無い | 背景の白、銀 |

**金属っぽい銀。基本**

\`\`\`text
1 adult woman, adult, silver hair, long hair,
white blouse, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, blonde hair, yellow hair, ${NEGATIVE_AGE}
\`\`\`

\`silver hair\` と \`blonde hair\` を同じ強さにすると、黄みと銀が平均になります。今日の色は一つです。`,
      },
      {
        title: 'ニュアンス・質感別の銀髪・白髪プロンプト一覧',
        content: `色の名前を一つ決めてから、質感を足します。青みと黄みを同時に書くと、濁った灰になります。表の長い句は自然な英語です。

| したい髪 | 書き方 | メモ |
|---|---|---|
| 純白の白髪 | \`white hair\` | 背景を白くしすぎない |
| メタリックな銀髪 | \`silver hair, shiny hair\` | 反射は一つ |
| 青みがかった銀髪 | silver hair with blue tint | 自然な英語。青を強くしない |
| ラベンダー寄りの銀髪 | silver hair with lavender tint | 自然な英語。紫は髪だけ |
| アッシュグレー | ash grey hair | 自然な英語。金の語は外す |
| プラチナブロンド | platinum blonde hair | 自然な英語。\`blonde hair\` と同時に強くしない |
| グラデーション | silver hair, gradient hair | 毛先の色は一つ |
| インナーカラー | \`silver hair, colored inner hair\` | 内側の色は専用ページ |
| 透け感 | \`silver hair, translucent hair\` | 逆光と一緒に使う |
| 逆光のハイライト | \`silver hair, backlighting\` | 顔が暗くなる日はリムライト |

**青みの銀**

\`\`\`prompt
1 adult woman, adult, silver hair with blue tint, long hair,
white blouse, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, blonde hair, yellow hair, blue clothes, ${NEGATIVE_AGE}
\`\`\`

**プラチナブロンド。金の語は重ねない**

\`\`\`prompt
1 adult woman, adult, platinum blonde hair, long hair,
white blouse, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, yellow hair, orange hair, grey hair, ${NEGATIVE_AGE}
\`\`\`

platinum blonde hair は自然な英語です。\`blonde hair\` を地として残すと、普通の金へ戻ります。金の色味の全体は金髪のページです。`,
      },
      {
        title: '銀髪に映える髪型・瞳の色・衣装の組み合わせ（成人作例）',
        content: `組み合わせは、髪色、髪型、瞳、服、の順に一つずつ決めます。瞳の色は髪が決まってから足します。赤い瞳と青い瞳を同じ強さにすると、オッドアイでも銀でもない色になります。髪型の全体は髪型のページ、三つ編みは [三つ編み・おさげのプロンプト](/guides/braid-prompt-guide) です。

**ロングの銀髪と赤い瞳。成人女性**

\`\`\`prompt
1 adult woman, adult, silver hair, long hair, red eyes,
white blouse, long skirt, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, blonde hair, yellow hair, blue eyes, ${NEGATIVE_AGE}
\`\`\`

**ショートの銀髪とスーツ。成人男性**

\`\`\`prompt
1 adult man, adult, silver hair, short hair,
suit jacket, white dress shirt, necktie,
upper body, office, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, blonde hair, long hair, ${NEGATIVE_AGE}
\`\`\`

**プラチナブロンドのポニーテール**

\`\`\`prompt
1 adult woman, adult, platinum blonde hair, ponytail,
white blouse, cardigan, upper body, simple background, daytime
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, yellow hair, silver hair, ${NEGATIVE_AGE}
\`\`\`

**白髪と青い瞳。雪景色**

\`\`\`prompt
1 adult woman, adult, white hair, long hair, blue eyes,
dark coat, upper body, snow, rim lighting
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, blonde hair, white background, overexposed, ${NEGATIVE_AGE}
\`\`\`

雪と白い背景を同時に強くすると、白髪が溶けます。この作例は、暗いコートとリムライトで輪郭を残します。

**三つ編みの銀髪。ファンタジーの服**

\`\`\`prompt
1 adult woman, adult, silver hair, twin braids,
fantasy robe, long sleeves, upper body, forest, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, blonde hair, twintails, ${NEGATIVE_AGE}
\`\`\`

**ボブの銀髪。カフェの自然光**

\`\`\`prompt
1 adult woman, adult, silver hair, bob cut,
white blouse, sitting, cafe, window light
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, blonde hair, yellow hair, ${NEGATIVE_AGE}
\`\`\`

ChatGPT や Gemini では、色の名前を文の前半に置きます。

**ChatGPT / Gemini。銀髪の成人女性**

\`\`\`text
成人の女性。長い銀髪で、金属のような明るい灰色。金髪にはしない。
白いブラウスと長いスカート。上半身。無地の背景、柔らかい昼の光。adult。
\`\`\`

**ChatGPT / Gemini。白髪の成人男性**

\`\`\`text
An adult man with short white hair, not blonde and not gray-brown.
White shirt and a dark jacket. Upper body, snowy background, rim light on the hair.
He is an adult. Keep the clothing closed.
\`\`\`

文で通った色は、タグへ戻すときに \`silver hair\` か \`white hair\` か platinum blonde hair のどれだったかを残します。`,
      },
      {
        title: '銀髪が灰色にくすむ・金髪に寄ってしまうときの直し方',
        content: `銀が黄ばむときは、髪の語より先に光を見ます。\`warm lighting\` や \`sunset\` は、白い髪へ黄みを足します。銀を残したい日は、光を \`soft daylight\` か \`cool lighting\` の一方に戻します。夕方の場面が必要なら、髪のネガティブに \`yellow hair, blonde hair\` を足し、光は一つだけ残します。

灰色にくすむときは、\`grey hair\` が正向に残っていないかを見ます。銀の日は \`silver hair\` だけにし、灰の語はネガティブへ回します。逆に、灰が欲しい日は \`silver hair\` を外します。両方を同じ強さにすると、毎回中間で止まります。

白い背景で白髪が溶けるときは、背景を暗くするか、\`rim lighting\` で髪の縁を残します。\`white background\` と \`white hair\` を同時に強くしないでください。逆光の細目は [逆光のプロンプト](/guides/backlight-prompt-guide) です。

ネガティブの \`yellow hair\` は黄みを止める語、\`blonde hair\` は金髪そのものを止める語です。プラチナが黄ばむ日は \`yellow hair\` を先にします。銀が金になる日は \`blonde hair\` も足します。プラチナを残したい日に \`blonde hair\` を強く消すと、銀や灰へ飛びます。その日は \`yellow hair\` だけにします。

年齢の安全語と、人体の崩れの語は、ネガティブに残します。高齢の印象を避けたい日は、elderly をネガティブへ足せます。顔がのっぺりするときは外してください。

**黄ばみを止める。光を昼へ戻す**

\`\`\`prompt
1 adult woman, adult, silver hair, long hair,
white blouse, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, blonde hair, yellow hair, warm lighting, sunset, ${NEGATIVE_AGE}
\`\`\`

**白い背景から髪を離す**

\`\`\`prompt
1 adult woman, adult, white hair, long hair,
dark coat, upper body, dark background, rim lighting
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, white background, overexposed, blonde hair, ${NEGATIVE_AGE}
\`\`\`

直す日は、髪型と服を動かしません。色と光だけを変えたファイルを別名で保存します。`,
      },
    ],
    faq: [
      {
        q: '銀髪と白髪は英語プロンプトでどう使い分けますか？',
        a: '金属っぽい銀は silver hair、紙に近い白は white hair、灰色は grey hair です。同じ強さに並べると中間の色になります。今日の色は一つにしてください。',
      },
      {
        q: 'プラチナブロンドの英語プロンプトは何と書きますか？',
        a: 'platinum blonde hair と自然な英語で書きます。blonde hair を同じ強さで残すと、普通の金へ戻ります。黄ばむときはネガティブに yellow hair を足します。',
      },
      {
        q: '銀髪が金髪っぽく黄色くなってしまうときの対処法は？',
        a: 'warm lighting や sunset を外し、soft daylight に戻します。ネガティブに yellow hair と blonde hair を入れ、正向は silver hair 一つにします。',
      },
      {
        q: '白い背景で白髪が同化してしまうのを防ぐには？',
        a: '背景を暗くするか、暗いコートを着せ、rim lighting で髪の縁を残します。white background と white hair は同時に強くしないでください。',
      },
    ],
  },
}
