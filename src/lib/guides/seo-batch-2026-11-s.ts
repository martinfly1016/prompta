/**
 * Twenty-seventh SEO batch (2026-11-30): character sheets, robes and capes,
 * hair accessories.
 * Adult, clothed, safe-for-work only. Original characters only.
 * No example images are invented here.
 * monthlySearchVolume stays 0 in GUIDES — these seeds have no published volume.
 * Tool names follow official pages checked 2026-11-30. Specs can change.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_27_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'character-sheet-prompt-guide': {
    sections: [
      {
        title: 'キャラクターシートに載せるもの',
        content: `「キャラクターシート プロンプト」で欲しいのは、同じオリジナルキャラクターを、あとから何度でも描き分けるための資料です。一枚の完成絵ではありません。正面で顔と服の前を決め、横で厚みを決め、後ろで背中と後ろ髪を決めます。これを三面図と呼びます。表情の差分、立ち方の差分、小さな持ち物、髪と布の色見本が、同じ資料に並ぶこともあります。

このページは、自分で作ったオリジナルキャラクターの設定画です。既存の作品のキャラクター名、俳優や配信者の名前、生きている作者の名前は書きません。写真を添付するときは、自分の写真か、使う許可のある写真だけにしてください。説明文で三面を頼むときは [Nano Bananaのプロンプト](/guides/nano-banana-prompt-guide) です。

載せる欄は五つです。三面図、表情差分、ポーズ、小物、色見本。五つを同じ強さで一枚に詰めると、顔が小さくなって別人になります。最初の一枚は三面図だけにしてください。表情とポーズは、顔と服が三枚そろってから別のシートにします。

人は成人です。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、長いスカート、コート、ローブのように、閉じた服です。アニメ寄りの塗りは [アニメプロンプト](/guides/anime-prompt-guide)、一枚の中の向きは [構図・アングル・顔の向きプロンプト](/guides/composition-angle-prompt-guide)、表情の単語は [表情プロンプト](/guides/stable-diffusion-expression-prompt) です。役割は一行で分けます。表情のページは顔の中、構図のページは一枚の向き、このページは資料の並べ方です。顔の固定にほくろやそばかすを一行で残す書き方は [ほくろ・そばかすのプロンプト](/guides/mole-freckles-prompt-guide) です。

2026年11月時点の書き方です。モデルによって、同じ語の効き方は違います。仕様は変わることがあります。

検索で一緒に並ぶのは、参照画像へ一文で頼む書き方、三面図、表情の一覧、ポーズの一覧、白い背景の横長、服を保つ追記です。このページはその順です。一枚目で全部を完成させる必要はありません。正面の全身が安定したら、その絵を参照にして横を頼み、横が安定したら後ろを頼みます。分けた三枚を、自分で横に並べても資料になります。

資料に名前や矢印を先に入れると、顔より文字が優先されます。文字は、三方向の服が同じに見えてから、画像の外で足します。色見本も同じです。四角の中に色名を書かせず、髪・目・服の色は固定文の側に残します。`,
      },
      {
        title: 'パネルの順と、変えないもの',
        content: `並べる順は、左から正面、真横、後ろです。その右か下に、顔のアップを一つ置きます。全身は三体とも同じ頭身、同じ立ち方、同じ服です。頭の天辺と足の裏の高さを揃えます。腕は体から少し離すと、脇の布の形が残ります。決めポーズは、この三面図には入れません。

背景は白い無地です。影を強くすると、服の境界が影に溶けます。光は均一、と書きます。横長の一枚、という頼み方は、パネルを横に置くための指示です。ピクセル数の保証ではありません。画面の比率を選ぶ欄があるツールでは、横長をその欄でも選びます。

パースは付けません。近い方の肩が大きくなる絵は、設定画ではなく普通の肖像です。斜めが要る日は、正面・横・後ろがそろってから、斜めを一つ足した別の枚にします。

変えないものは、毎回同じ文で残します。

| 残すもの | 書き方の目安 |
|---|---|
| 年齢 | 成人。\`adult\` を消さない |
| 顔 | 輪郭、目の形、目の色 |
| 髪 | 長さ、結び、色、前髪 |
| 服 | 形、丈、色、袖 |
| 小物 | 左右のどちらにあるか |
| 塗り | アニメか、写真か。混ぜない |

左右が違うデザインは、文章でも残します。向かって左の髪飾りは、後ろ姿では向かって右に来ます。文章に「左」とだけ書くと、正面と後ろで同じ側に描かれることがあります。「正面から見て左」と書いてください。

文字、名前、矢印、色の名前のラベルは、最初の生成では入れません。文字は崩れやすいので、気に入った絵の上へ、あとから自分で載せます。

高さを見る場所は、頭の天辺、目、肩、腰、膝、足の裏です。横の人だけ頭が大きいときは、頭身が変わっています。「同じ頭身」を文の前の方へ移して、もう一度出します。腕を大きく上げるポーズは、三面図では使いません。腕が上がると、袖の普段の長さが分かりません。腕は体から少し離れたまま、下ろした位置が資料の基本です。

斜めを足す日も、全身の高さは揃えたままにします。斜めだけをバストアップにすると、その一人だけ服の丈が途中で切れます。切れた絵は、三面図のファイルとは別に保存してください。`,
      },
      {
        title: 'ChatGPTとGeminiの自然文',
        content: `ChatGPT と Gemini では、タグの列より短い自然文が通りやすいです。2026年11月時点で、OpenAI のヘルプは画像を作る機能を ChatGPT Images と呼んでいます。Google は Gemini の画像生成・編集を Nano Banana とも呼んでいます。どちらも、添付した画像を見ながら次の絵を作れます。プラン、枚数、モデルの名前は画面と公式の説明で確認してください。このページは上限を書きません。仕様は変わることがあります。

参照画像があるときは、一文で資料を頼み、そのあとに並べ方と、変えないものを足します。日本語でも英語でも頼めます。同じ文でも、回ごとに差が出ます。

**参照あり。日本語の一文から始める**

\`\`\`
添付したオリジナルキャラクターの設定画を、成人のまま作ってください。
左から正面、真横、後ろ姿の全身を、同じ頭身、同じ服、白い背景で横一列に並べてください。
顔の輪郭、髪型、服の色と形、小物の左右は変えないでください。文字は入れないでください。
\`\`\`

**参照なし。英語で固定文を渡す**

\`\`\`
Character sheet of 1 adult woman, adult.
Front view, side view, and back view, full body, same height, white background.
Black hair in a low bun, brown eyes, white blouse, long navy skirt, brown boots.
No text. Keep the outfit and face the same in every view.
\`\`\`

参照が無い回は、固定文が顔の代わりです。髪、目、服、靴を、色と形の両方で書きます。「きれいな服」だけだと、回ごとに袖が変わります。

瞳だけ違うときは、作り直さず、その一箇所だけを次の文で直します。

**追記。瞳の形だけ**

\`\`\`
元の画像の瞳は、もう少し縦に長く、ハイライトは小さくしてください。
顔の輪郭、髪型、服、背景、三つの向きは変えないでください。成人のままです。
\`\`\`

直す項目は一つです。瞳と服と背景を同じ追記に書くと、どれが動いたのかが残りません。公式の編集機能のボタン名は版で違います。2026年11月時点のヘルプが「範囲を選んで直す」と書いていても、範囲の外まで変わることがあります。文の側でも「そこ以外は変えない」と残してください。

気に入ったシートは、同じ会話の次の絵の参照にします。新しい会話では、シートの画像を添付し直します。過去の画像を名前で呼び出す機能は、版によって有無が違います。2026年11月時点の公式ヘルプに手順があるものだけを使い、このページではボタンの名前を固定しません。

参照が複数枚あるときは、役割を一文ずつ書きます。一枚目は顔、二枚目は全身の服、三枚目は後ろ髪、です。役割を書かないと、三枚の平均の顔になります。枚数の上限は、使っている画面の説明で確認してください。このページは枚数を決めません。

文章の型の入口は [ChatGPTの画像生成](/guides/chatgpt-image-generation-guide) と [Geminiプロンプト集](/guides/gemini-prompt-collection) です。`,
      },
      {
        title: 'Stable DiffusionとNovelAIのタグ',
        content: `Stable Diffusion と NovelAI では、資料であることをタグで伝えます。\`character sheet\`、\`reference sheet\`、\`multiple views\`、\`turnaround\`、\`front view, side view, back view\` は、よく使われる書き方です。公式タグとしては断定しません。モデルによって効き方が違います。効かないときは、タグを人数の近くへ移し、背景の名詞を白一色に減らしてください。

\`turnaround\` は、向きを横に並べる資料の呼び方です。\`multiple views\` は、複数の見え方、です。両方を強くすると、体の数が増えすぎることがあります。最初は \`character sheet, turnaround, front view, side view, back view\` の一組にしてください。

**三面図。アニメ寄りの成人**

\`\`\`
1 adult woman, adult, character sheet, turnaround,
front view, side view, back view, full body,
black hair, hair bun, brown eyes, white blouse, long navy skirt, brown boots,
white background, even lighting, same outfit
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
text, label, different outfit, extra person
\`\`\`

NovelAI の強調の括弧は、Stable Diffusion の丸括弧とは別です。書き方は [NovelAIの呪文の書き方](/guides/novelai-prompt-guide) に残します。このページでは、括弧を足す前に、タグの組が一つに決まっているかを見ます。品質の語を何個も先頭へ置くと、資料のタグが後ろへ落ちます。品質は二つまでにしてください。

一枚で顔が小さいときは、同じ固定文のまま、顔のアップだけを別の生成にします。\`portrait, front view, white background\` を人数の直後へ置き、\`turnaround\` は外します。三面図と顔のアップを一つの文に戻すのは、両方の絵が安定してからです。

タグを足して効かせようとすると、体の数だけが先に増えます。増えた回は \`multiple views\` を外し、\`turnaround\` だけに戻します。戻り先の文は別名で保存します。崩れた文の上に次のタグを積むと、どの語で増えたのかが残りません。

背景に部屋や街を書くと、パネルの隙間が景色で埋まります。資料のあいだは白い、と固定文に残し、場所の名詞は外してください。場所を見せる絵は、三面図が終わったあとの別ファイルです。`,
      },
      {
        title: '表情差分シートとポーズシート',
        content: `表情差分は、同じ顔のまま、表情だけを並べたシートです。三面図と混ぜると、体も顔も中間の大きさになります。表情のシートは顔のアップを四つまで、にしてください。四つを超えると、目が点になります。

\`expression chart\` は、表情を並べる資料としてよく使われる書き方です。公式タグとしては断定しません。モデルによって効き方が違います。表情の単語そのものは [表情プロンプト](/guides/stable-diffusion-expression-prompt) です。このページでは、並べ方だけを担当します。一枚につき、笑顔、真剣、驚き、の三つまでにします。

**表情を三つ。同じ成人**

\`\`\`
1 adult woman, adult, expression chart, multiple views,
same face, black hair, hair bun, brown eyes,
white blouse, portrait, white background,
gentle smile, serious, surprised
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
text, different person, extra person
\`\`\`

ポーズシートは、立ち方の資料です。\`standing\`、\`sitting\`、\`walking\`、腕を体の横に下ろす、の三つまでにします。立ち方の一覧は [ポーズプロンプト](/guides/stable-diffusion-pose-prompt) です。手の形を増やすと指が溶けます。持つ物は無し、から始めてください。

**立ち、座り、歩き**

\`\`\`
1 adult woman, adult, character sheet, multiple views,
full body, white background,
standing, sitting, walking,
white blouse, long navy skirt, brown boots, same outfit
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
text, different outfit
\`\`\`

色見本は、髪、目、服の色を小さい四角で置く頼み方です。ラベルの文字は入れません。四角が顔より大きくなるときは、色見本を外して、三面図に戻します。色の名前は [色プロンプト](/guides/color-prompt-guide) です。

表情シートで服まで変わり始めたら、表情の語を一つ減らします。笑顔と驚きだけにして、真剣を外す、という戻し方です。ポーズシートで指が増えたら、歩くを外して、立つと座るの二つに戻します。小物を持たせるのは、指が三枚そろってからです。持つ物は一つ、片手、です。`,
      },
      {
        title: '実写のキャラクターシート',
        content: `実写のシートは、衣装の資料写真です。成人のモデルとして書きます。美化、小顔、目を大きく、しわを消す、は書きません。欲しいのは、同じ服を正面・横・後ろで見せることです。

光は均一、背景は白、影は弱い、と書きます。\`photorealistic\` は写真に寄せる自然な英語です。公式タグとしては断定しません。アニメの \`anime style\` が残っていると、顔の半分だけがイラストになります。実写の日は、アニメの語を消してから生成してください。

**成人の女性。衣装の資料**

\`\`\`
1 adult woman, adult, photorealistic, character sheet, turnaround,
front view, side view, back view, full body,
black hair, low ponytail, white blouse, long navy skirt, brown boots,
white background, even studio lighting, same outfit, natural skin texture
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
text, anime, illustration, different outfit
\`\`\`

**成人の男性。同じ扱い**

\`\`\`
1 adult man, adult, photorealistic, character sheet, turnaround,
front view, side view, back view, full body,
short black hair, navy suit, white shirt, necktie, black shoes,
white background, even studio lighting, same outfit
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
text, different outfit
\`\`\`

自分の写真を参照にするときは、その写真が成人の自分か、許可のある成人かを先に確認します。他人の顔を、資料として登録する手順は書きません。肌の質感の語は [肌の質感プロンプト](/guides/skin-texture-prompt-guide) です。このページでは、服が三方向で同じか、だけを見ます。

実写は、影が強いと服の色が面ごとに違って見えます。光を均一に戻し、窓や夕日の語は外します。光の向きを試す日は、三面図ではなく肖像のファイルで行います。三面図のファイルに光の語を足すと、左右の明るさまで別人の手がかりになります。

靴まで写すときは \`full body\` を残します。胸から上の実写にブーツの語だけを足しても、靴は描かれません。丈を確認する枚と、顔を確認する枚は分けてください。`,
      },
      {
        title: '同じキャラを出し続ける',
        content: `同じキャラクターを次の絵でも出すことを、キャラ固定と呼びます。手段は四つです。固定文、seed、参照画像、LoRA。四つを同じ日に初めて触ると、どれが効いたのかが残りません。固定文を先に保存し、次に参照、そのあとで seed か LoRA です。

固定文は、年齢、髪、目、服、小物を、毎回同じ順で貼ります。一語でも入れ替えると、その語が次の基準になります。気に入った文は別名で保存し、次の枚はそのファイルから一語だけ動かします。

seed は、画面にある数値です。プロンプトの単語ではありません。同じモデル、同じ文、同じ seed で、近い絵になることがあります。顔が一致する保証ではありません。モデルを変えた日は、seed が同じでも別人になります。

参照画像は、できた三面図を次の生成へ渡すやり方です。Stable Diffusion では [img2imgの使い方](/guides/img2img-guide) です。強さを上げすぎると、前の絵の構図まで残ります。顔と服を残して、場所だけを変える、という一箇所から試してください。ChatGPT と Gemini では、シートの画像を次の会話に添付し、「この資料の人物で」と書きます。変えないもののリストを、毎回もう一度貼ります。

LoRA は、見た目を小さなファイルに寄せる追加です。書き方と強さは [LoRAの使い方](/guides/stable-diffusion-lora-guide)、自分の絵だけで作る手順は [LoRA学習のやり方](/guides/lora-training-guide) です。このページでは、ファイルの中身は作りません。他人のキャラクターのファイルは使いません。学習に渡す絵も、自分のオリジナルだけです。

**固定文を肖像に戻す**

\`\`\`
1 adult woman, adult, black hair, hair bun, brown eyes,
white blouse, long navy skirt,
upper body, facing viewer, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
different hair, different outfit
\`\`\`

この肖像が三枚そろってから、背景や持ち物を一つ足します。三面図のタグを肖像の文に残すと、また資料のレイアウトに戻ります。用途が変わったら、\`character sheet\` は外してください。

固定文は、短いブロックとしてメモの先頭に置きます。年齢、髪の長さと結びと色、目の色、服の色と丈、靴、小物の左右、です。次の絵で変える語は、ブロックの下に一行だけ足します。ブロックの中をその場で書き換えると、昨日の顔に戻れなくなります。

LoRA を足す日も、固定文は残します。ファイルが服まで変えてしまうときは、強さを下げる前に、固定文の服とファイルの説明が矛盾していないかを見ます。矛盾したまま強さだけを上げると、袖の形が平均になります。説明の読み方は、使い方のページです。`,
      },
      {
        title: 'パネルが溶けるときの直し方',
        content: `失敗は、四つに分かれます。パネルが一つに溶ける、向きごとに顔が違う、服が変わる、文字が崩れる。直すときは一つだけです。

パネルが溶けるときは、人数が「一人の三方向」ではなく「三人」と読まれています。文に「三人の別人」と書かず、「同一人物の正面、横、後ろ」と書きます。タグでは \`same outfit, same face\` を自然な英語で一つ足します。公式タグとしては断定しません。隙間が要るときは、white background を残し、背景の風景を消します。

顔が向きごとに違うときは、変えないもののリストが後ろへ落ちています。リストを文の先頭側へ移し、表情の語を外します。それでも違うときは、正面だけを切り出して参照にし、横を一枚、後ろを一枚、と分けて生成します。あとで自分で並べてください。

服が変わるときは、服の文を追記のたびに貼り直します。「同じ服」だけだと、袖の形が初期値に戻ります。色、丈、袖を、名詞で残します。

文字が崩れるときは、文字を頼むのをやめます。名前、矢印、「正面」というラベルは、絵が決まってから自分で載せます。色見本の丸も、文字と同じで、頼まない方が資料はきれいに残ります。

**溶けるパネルを分け直す**

\`\`\`
1 adult woman, adult, character sheet, turnaround,
three separate full bodies in a row, clear gaps,
front view, side view, back view,
same face, same outfit, white background, no text
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
text, label, merged bodies, extra person
\`\`\`

三回直しても同じ箇所が崩れるときは、その向きだけを単独の絵にして、成功した正面と高さを自分で揃えます。モデルに一枚で完成させる必要はありません。

直しのメモは、変えた語を一つだけ残します。「瞳を縦に」「袖を長く」「文字を消す」です。メモが三項目になった回は、どれが効いたのかが分からなくなります。効いた追記は、固定文の末尾ではなく、変えないもののリスト側へ移します。末尾に積み続けると、古い指示と新しい指示がぶつかります。`,
      },
    ],
    faq: [
      { q: 'キャラクターシートは何枚必要ですか', a: '最初は三面図の一枚です。表情、ポーズ、色見本は、顔と服がそろってから別のシートにします。一枚に全部を詰めると、顔が小さくなります。' },
      { q: '日本語と英語のどちらで頼みますか', a: 'ChatGPT と Gemini は、どちらでも頼めます。出方は回ごとに変わります。Stable Diffusion と NovelAI は、英語のタグを人数の近くに置いた方が残りやすいことが多いです。公式の必須言語、という断定はしません。' },
      { q: '既存のアニメのキャラでシートを作れますか', a: 'このページはオリジナルキャラクター用です。作品名やキャラクター名は書きません。参照にする絵も、自分で描いたか、使う許可があるものだけです。' },
      { q: 'seed を固定すれば同じ顔になりますか', a: 'seed は画面の数値で、近い絵に寄ることがあります。顔の一致までは保証しません。同じ文を毎回貼ることと、シートを参照に渡すことの方が、顔には残りやすいです。' },
      { q: '文字入りの設定表が欲しいです', a: '生成では文字を入れないでください。名前や矢印は、絵が決まってから自分で載せます。文字を一緒に頼むと、顔や服より先に文字が崩れます。' },
    ],
  },

  'robe-cape-prompt-guide': {
    sections: [
      {
        title: 'マントは英語で？— cape・cloak・mantle',
        content: `マントは、英語のプロンプトでは一つに決まりません。短い肩掛けは \`cape\`、体を包む長い外套は \`cloak\` です。\`mantle\` は古風な英語で、格式や比喩にも使われます。2026年12月時点の Danbooru では、mantle は廃止された曖昧タグです。画像のタグには使いません。文章で古風に言うときだけ、自然な英語として残します。日本語のマントは、フランス語の manteau に由来します。

「マント プロンプト」「ローブ プロンプト」では、使う名前を先に一つ置きます。名前を混ぜると、袖のある服と、袖の無い布が平均になります。このページは、その名前の差です。職業の入口は [ファンタジー衣装プロンプト](/guides/fantasy-outfit-prompt-guide)、板金は [鎧・騎士のプロンプト](/guides/armor-knight-prompt-guide)、現代の長い外着は [コートのプロンプト](/guides/coat-prompt-guide)、スウェットのフードは [パーカーのプロンプト](/guides/hoodie-prompt-guide)、服の入口は [服装プロンプト一覧](/guides/clothing-prompt-guide) です。

人は成人です。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。ローブもマントも、裾は長く、胴と腕と脚を布か鎧で覆います。作品名、作者名、実在の人物名は書きません。

2026年11月時点の書き方です。表の英語は、よく使われる書き方です。公式タグとしては断定しません。モデルによって効き方が違います。

| 日本語 | 英語 | 形の目安 |
|---|---|---|
| ケープ | \`cape\` | タグ。肩から背中へ短い布。袖は無い |
| クローク | \`cloak\` | タグ。体を包む長い外套。前も覆える |
| マントル | mantle | 自然な英語・古風。画像タグとしては使わない |
| マント | \`cape\` か \`cloak\` | 短いなら cape、長いなら cloak |
| ローブ | \`robe\` | タグ。袖があり、胴から裾まで続く一枚 |
| ポンチョ | \`poncho\` | タグ。頭から被る一枚布。袖は無い |

\`robe\` だけだと、部屋着から魔法使いの服まで幅があります。魔法使いの形が欲しいときは \`wizard robe\` を人数の直後に置きます。\`wizard robe\` も、公式タグとしては断定しません。現代のコートに戻るときは、\`coat\` が残っていないかを先に検索します。

ポンチョは、頭から被る一枚布です。袖を書くと、ローブ側へ寄ります。ポンチョの日は \`robe\` を外し、下に閉じたブラウスと長いスカートか、長いズボンを書きます。布の下は肌を出しません。ケープをローブの上に足す日は、ケープを一つ、ローブを一つ、までにします。三つ目の布を足すと、肩の線がどこで分かれるのかが残りません。

比べるときは、色と立ち方を固定して、布の名前だけを差し替えます。\`cape\` の枚と \`cloak\` の枚を別ファイルにすると、短い布と長い布の差が残ります。同じファイルの中で両方を残すと、丈が膝のあたりで止まりやすくなります。モデルによって効き方は違います。

組む順は、下の服、ローブ、その上のマント、です。下はチュニックと長いズボン、またはブラウスと長いスカート、それにブーツです。ローブは袖のある一枚、マントは肩の布を一つ、です。杖は最後に、持つ手を一つにして足します。この順を崩すと、ブーツが袖に見えたり、杖が床の線になったりします。下の服を書かずにローブだけにすると、部屋着と魔法使いのあいだで形が揺れます。揺れた回は、チュニックとブーツを人数の近くへ戻してください。

色を変えても、組む順は同じです。黒い日も白い日も、下の服の名詞は残します。下の服が無いと、ローブの合わせ目から別の布が生えます。先に下の服を具体的に戻し、その次にネガティブを見ます。ネガティブの dress は、ドレスに寄った回の除けです。チュニックを着せる枚では、dress をネガティブに残して構いません。

**長いクローク。成人**

\`\`\`
1 adult woman, adult, long cloak, hood down,
white blouse, long skirt, brown boots,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
dress, coat
\`\`\`

**短いケープ。成人の男性**

背中だけを覆う短い布です。タグは \`cape\` です。short cape は自然な英語です。作品の英雄の名前は書きません。下は閉じたチュニックと長いズボンです。

\`\`\`
1 adult man, adult, cape, short cape,
closed tunic, long trousers, boots,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cloak, robe, dress, text
\`\`\`

**長いフード付きクローク。旅人**

\`hooded cloak\` は、2026年12月時点で、フードの付いたクロークのタグです。顔を見せる日はフードを下ろします。

\`\`\`
1 adult woman, adult, hooded cloak, hood down,
white blouse, long skirt, brown boots, satchel,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
cape, dress, coat, text
\`\`\`

**自然文。短いケープと長いクロークを混ぜない**

\`\`\`
成人の男性が一人。背中だけを覆う短いケープ。袖は無い。
下は閉じたチュニックと長いズボン、ブーツ。全身、白い背景。
文字は入れない。長い外套にはしない。
\`\`\`

`,
      },
      {
        title: 'フードを上げる、下ろす',
        content: `フードは、被るか、背中へ下ろすかです。\`hooded robe\` と \`hooded cloak\` は、フードが付いている服の名前です。状態は別に書きます。被るなら \`hood up\`、下ろすなら \`hood down\` です。どちらもよく使われる書き方で、公式タグとしては断定しません。両方を同じ強さにすると、フードが頭と背中の中間で止まります。

顔を見せる日は \`hood down\` です。\`hood up\` は、目のあたりまで影が入ることがあります。影が要る場面と、顔の資料が要る場面は、プロンプトを分けてください。帽子とフードを同時に強くすると、頭の上に二つ載ります。帽子の種類は [帽子のプロンプト](/guides/hat-prompt-guide) です。

**フードを下ろしたローブ**

\`\`\`
1 adult man, adult, wizard robe, hooded robe, hood down,
long sleeves, brown boots, holding staff,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hood up, hat, dress
\`\`\`

**フードを被る。顔は残す**

\`\`\`
1 adult woman, adult, hooded cloak, hood up,
face visible, long skirt, boots,
upper body, facing viewer, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
face hidden, hat
\`\`\`

\`face visible\` は自然な英語です。効きが弱いときは、\`portrait\` に変えて顔の面積を増やし、\`hood up\` は残します。顔がまだ影に溶けるときは、\`hood down\` に戻してください。杖を持つ手は [手・指のプロンプト](/guides/hand-finger-prompt-guide) です。指が増えた回は、杖を外してからフードを見ます。

フードの布の色は、ローブと同じにするか、裏地だけ別色にするか、先に決めます。同じ色にすると、頭と肩の境界が消えやすいです。境界が要る日は、フードを黒、ローブを茶、のように一つだけ変えます。紐で喉元を絞る書き方は、顔が小さくなるので、資料の枚では使いません。絞る紐が要る場面は、肖像が安定してから別のファイルにします。

魔法使いの帽子を足す日は、\`hood up\` を外します。帽子と被ったフードは、頭の輪郭を二つ作ります。下ろしたフードなら、帽子と共存できることがあります。そのときも、帽子は simple hat を一つまでです。`,
      },
      {
        title: '色、縁、裏地、刺繍',
        content: `色は、布の名前の直前に一つです。\`black wizard robe\`、\`white robe\`、\`purple robe\`、\`red cape\`、\`blue cloak\` のように、色と服を一語にします。色だけを行の先頭に置くと、髪と床まで同じ色になります。色の名前の一覧は [色プロンプト](/guides/color-prompt-guide) です。

縁取りは trim、刺繍は embroidery、裏地は lining と自然な英語です。公式タグとしては断定しません。色は縁にも一つだけ。「赤い縁の黒いローブ」は black wizard robe, red trim です。刺繍を足す日は、縁の色を固定したまま embroidery を一つ足します。金と銀を両方強くすると、金属の色が平均になります。

裏地は、裾の内側か、前の合わせの内側に見えます。下には閉じたチュニックと長いスカートか、長いズボンを書きます。肌は出しません。裏地の色は blue lining のように、色を一つです。

| 色 | 最初の英語 | 添えられる縁 |
|---|---|---|
| 黒 | \`black wizard robe\` | gold trim か silver trim |
| 白 | white robe | gold trim。自然な英語 |
| 紫 | purple robe | silver trim。自然な英語 |
| 赤 | \`red cape\` | gold trim。マント側 |
| 青 | \`blue cloak\` | white trim。長い外套 |

**金の縁の黒いローブ**

\`\`\`
1 adult woman, adult, black wizard robe, gold trim, gold embroidery,
long sleeves, long skirt, brown boots,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
dress, color bleeding
\`\`\`

**青い裏地。下は閉じた服**

\`\`\`
1 adult man, adult, brown wizard robe, gold trim, blue lining,
tunic, long trousers, boots,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
dress, color bleeding
\`\`\`

白いローブと黒いローブは、色の差です。職業の名前を二つ重ねません。白い日は white robe、黒い日は black wizard robe、とファイルを分けます。

紫は purple robe、赤のマントは \`red cape\`、青の外套は \`blue cloak\` です。赤と青を同じ布に置かないでください。縁だけを赤にするなら、布は黒か白かに固定し、red trim を一つ足します。刺繍の模様まで指定する日は、模様の名詞を一つにします。星と花と線を同時に書くと、胸元が平均の模様になります。

布の素材を足すなら、velvet か linen かを自然な英語で一つです。公式タグとしては断定しません。光沢と麻の質感を両方強くすると、光の当たり方が平均になります。素材は、色と縁が三枚そろってからです。`,
      },
      {
        title: '留め具',
        content: `留め具は、布が開かないようにする金具です。一つだけにしてください。\`clasp\` は留め金、\`brooch\` は飾りのあるピン、肩を渡す鎖は chain clasp と自然な英語です。公式タグとしては断定しません。三つを同じ強さにすると、胸元に金具が積み重なります。

位置は、喉の下か、片方の肩か、です。両方を書くと、金具が二箇所になります。石の色を足すなら、gold brooch のように金具の直前に一つです。石の細目は [アクセサリープロンプト](/guides/accessory-prompt-guide) に渡します。このページでは、ローブを留めているかだけを見ます。

**肩に一つのブローチ**

\`\`\`
1 adult woman, adult, blue cloak, silver brooch,
white dress with long sleeves, long skirt, boots,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra brooch, color bleeding
\`\`\`

腰の紐は sash と自然な英語です。公式タグとしては断定しません。sash と brooch を同じ日に強くしないでください。腰の紐を見せる日は sash、胸元の金具を見せる日は brooch、です。紐が何本も増えるときは、sash を外して clasp 一つに戻します。

金具が大きくなりすぎるときは、\`portrait\` をやめて \`full body\` に戻します。寄りでは、小さなピンが胸いっぱいの飾りになることがあります。資料として形を見る日は全身、石の色を見る日だけ胸から上、とファイルを分けてください。鎖が首に巻きつくときは、chain clasp を外して \`brooch\` だけにします。鎖は肩を渡す一本、と文でもう一度書きます。`,
      },
      {
        title: '魔法使い、魔女、聖職者、旅人、騎士、王族',
        content: `職業は一つです。魔法使いのローブに、騎士の板金と、王族の長いマントを同じ強さで足すと、肩が三種類の平均になります。今日の職業を先に決め、部品は二つまでです。詠唱と属性は [魔法のプロンプト](/guides/magic-prompt-guide)、鎧の板は [鎧・騎士のプロンプト](/guides/armor-knight-prompt-guide) です。衣装を部品に分ける考え方は [コスプレプロンプト](/guides/cosplay-prompt-guide) です。作品名では書きません。

| 見た目 | 書くもの | 足しすぎないもの |
|---|---|---|
| 魔法使い | \`wizard robe\`, long sleeves, boots | 鎧の板 |
| 魔女 | \`wizard robe\`, \`cloak\`, simple hat | 帽子を二つ |
| 聖職者風 | long robe, closed front, plain cloth | 派手な刺繍を同時に |
| 旅人 | \`hooded cloak\`, boots, satchel | 杖と剣を同じ手に |
| 騎士 | \`armor\`, \`cape\` | ローブを上に重ねない |
| 王族のマント | long cape, gold clasp | 鎧とローブを同時に |

聖職者風は、長いローブを閉じて、布を無地に近くする書き方です。特定の宗派の記号や、文字の入った布は書きません。旅人は、フード付きのクローク、ブーツ、小さな鞄です。騎士は、鎧が先で、マントは \`cape\` を一つです。王族のマントは、長い \`cape\` と gold clasp です。年齢は成人のままです。

**魔女風。帽子は一つ**

\`\`\`
1 adult woman, adult, wizard robe, black cloak, hood down,
simple hat, long sleeves, long skirt, boots,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
armor, extra hat, dress
\`\`\`

**騎士の短いマント**

\`\`\`
1 adult man, adult, armor, cape, boots,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
robe, dress
\`\`\`

**王族の長いマント**

\`\`\`
1 adult woman, adult, long cape, gold clasp,
long gown, long sleeves, boots,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
armor, text
\`\`\`

旅人の鞄は satchel を一つ、片手に持つか、肩に掛けるか、先に決めます。両手に荷物を書くと指が融合します。聖職者風の無地は、刺繍と金具を外したファイルです。無地が物足りないときは、布の色を一つだけ濃くして、飾りは足しません。王族のマントは丈を長くし、板金の語は入れません。板金が要る日は騎士のファイルへ移ります。

杖を足す日は、魔法のページで光の形を一つ選び、このページでは木の杖か金属の杖かを一つだけ書きます。光と布の色を同じ日に変えないでください。光が青い日にローブも青にすると、手が光に溶けます。`,
      },
      {
        title: 'なびくマントと、背中から見せる',
        content: `布を動かして見せるときは、\`wind, flowing cape\` を一つ足します。どちらもよく使われる書き方です。公式タグとしては断定しません。風を強くしすぎると、布が体に巻きついて、腕の本数が分かりにくくなります。最初は弱い風、です。

背中から見せる日は \`from behind\` です。顔も要るなら \`looking back\` を一つ足し、\`facing viewer\` は外します。向きの細目は [構図・アングル・顔の向きプロンプト](/guides/composition-angle-prompt-guide) です。背中から布を見せる向きの全体は [後ろ姿のプロンプト](/guides/back-view-prompt-guide) です。全身でないと、マントの丈は切れます。\`full body\` を人数の近くに置いてください。

髪とマントが同じ色だと、境界が消えます。髪が黒なら、マントは青か赤か、色を変えます。同じ色が要る日は、縁の金を一つ足して、境界を作ります。

**背中から、弱い風**

\`\`\`
1 adult woman, adult, from behind, looking back,
blue cloak, flowing cape, wind, gold trim,
long skirt, boots, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
facing viewer, dress
\`\`\`

風で布が顔を隠すときは、\`wind\` を外し、\`flowing cape\` だけを残します。それでも隠れるなら、\`upper body\` に変えて、顔を先に確保してください。

背中の絵で靴が切れるときは、\`full body\` が \`portrait\` に負けています。\`portrait\` を消し、\`full body\` を人数の直後へ移します。マントの内側の色を見せたいときは、弱い風で布の端が開く、と自然な英語で一つ足します。開いた先に肌を書かないでください。下は長いスカートか、鎧か、長いズボンです。

髪を結んだ状態の方が、マントとの境界は残りやすいです。ロングのまま風を足すと、毛先と布の先が同じ方向へ伸びて、一本の帯に見えます。境界を見る日は、結びを一つにしてから風を足します。`,
      },
      {
        title: 'ChatGPTとGeminiの自然文',
        content: `ChatGPT と Gemini では、タグを貼らず、形、色、フード、留め具を文にします。2026年11月時点の呼び方は、ChatGPT Images と、Gemini の画像生成です。Google は画像の機能を Nano Banana とも呼んでいます。仕様は変わることがあります。枚数の上限は書きません。

**成人の魔法使い。日本語**

\`\`\`
成人の女性が一人。床までの黒いローブ、長い袖、金の縁取り、フードは背中に下ろす。
下には閉じた長いスカートとブーツ。右手に木の杖。全身、白い背景。
布は体を覆ったまま。文字は入れない。
\`\`\`

参照画像があるときは、「この服の形と色は変えない」と先に書きます。変えてよいのは、背景か、杖の有無か、一つです。タグ列をそのまま自然文のモデルへ貼ると、単語の隙間が服の模様になることがあります。文に戻してから頼んでください。

文章側の手順は [ChatGPTの画像生成](/guides/chatgpt-image-generation-guide) と [Geminiプロンプト集](/guides/gemini-prompt-collection) です。

英語で頼むときも、形の順は同じです。成人、布の名前、色、フードの上げ下げ、下に着る閉じた服、全身か胸から上か、白い背景、です。色を二つ書かないでください。追記で直すときも、直すのはフードか縁取りか、一つです。「もっとファンタジーに」だけだと、帽子と光と模様が同時に足されます。足してよい名詞を、追記の中で一つにします。`,
      },
      {
        title: 'ドレスになる、髪と溶ける、顔が隠れる',
        content: `ローブがドレスになるときは、\`dress\` や gown がどこかに残っています。残っていなければ、\`robe\` が広い服としてドレス側へ寄っています。\`wizard robe, long sleeves\` を人数の直後へ移し、ネガティブに dress を入れます。袖を書くと、袖の無いドレスから離れやすくなります。モデルによって効き方は違います。

マントが髪に溶けるときは、髪と布の色が同じか、\`wind\` が強すぎます。色を一つだけ変え、風を外し、背景を無地に戻します。\`from behind\` で両方の輪郭が見えるかを、先に確認してください。

フードが顔を隠すときは、\`hood up\` が顔より優先されています。顔が要るなら \`hood down\` です。被ったまま目を見せたいなら、\`upper body, face visible\` を自然な英語で足し、全身のタグは外します。公式タグとしては断定しません。

**袖を戻す**

\`\`\`
1 adult woman, adult, wizard robe, long sleeves, hood down,
long skirt, boots, standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
dress, gown, coat
\`\`\`

三回ともドレスに戻るなら、職業の語を \`wizard robe\` だけにして、刺繍と風と杖を消します。輪郭がローブに戻ってから、飾りを一つずつ足してください。

髪と溶ける回のメモは、髪の色と布の色を並べて書きます。同じ色だったら、次の枚は布の色だけを変えます。フードで顔が隠れる回は、\`hood up\` を消した枚を正とし、被った枚は別ファイルに残します。正のファイルへ \`hood up\` を戻さないでください。戻すと、隠れた顔がまた基準になります。

現代のパーカーのフードと混ざるときは、\`hoodie\` が古い文に残っています。スウェットの語を消してから、\`hooded robe\` を置き直します。パーカーの形そのものは、パーカーのページです。

コートのページのトレンチと、このページのクロークも、前の閉じ方が違います。トレンチは現代の襟とボタン、クロークは布を金具で一つ留める、です。両方の語が残っていると、ボタンと金具が同じ胸に出ます。今日のファイルが現代ならコートのページ、物語の衣装ならこのページ、と開くページを一つにします。

鎧の上のマントは、板が見える短さか、背中だけを覆う長さか、先に決めます。\`full armor\` と \`long cloak\` を同じ強さにすると、板が布の下で消えます。騎士のファイルでは \`cape\` を短く一つ、魔法使いのファイルでは \`wizard robe\` を主にして、板の語は入れません。`,
      },
    ],
    faq: [
      { q: 'マントは英語で何と書けばいいですか？', a: '短い肩掛けは cape、体を包む長い外套は cloak です。どちらも2026年12月時点のタグです。mantle は古風な英語で、同じ時点では画像タグとして使いません。ローブは袖のある robe です。一つだけ選んでください。' },
      { q: 'マントとローブは同じタグですか', a: '同じにはしません。ローブは袖のある一枚の服、マントは肩から掛かる布です。短い布は cape、長い外套は cloak、と分けて書いてください。同時に強くすると、袖の有無が平均になります。' },
      { q: 'フードを被ると顔が消えました', a: '顔を見せる枚は hood down にします。被ったまま目が要るときは、胸から上にして face visible を自然な英語で一つ足します。効かなければ hood down に戻してください。' },
      { q: '白いローブと黒いローブを一枚に混ぜてよいですか', a: '混ぜません。色は一枚につき一つです。比べるときは、プロンプトを二つに分けます。' },
      { q: '現代のコートとファンタジーのローブはどちらで書きますか', a: 'トレンチやダッフルはコートのページ、袖のある魔法使いの服とマントはこのページです。coat と robe を同じ強さにすると、前のボタンが平均になります。' },
      { q: '縁取りの色が服全体に広がりました', a: '色は black wizard robe, red trim のように、布と縁で一語ずつにします。色の単語を行の先頭に置かないでください。広がった回は、縁の色を外して布の色だけに戻します。' },
    ],
  },

  'hair-accessory-prompt-guide': {
    sections: [
      {
        title: '髪飾りの種類',
        content: `「髪飾り プロンプト」は、髪に付くものだけを一つ書くページです。ネックレスや指輪の全体は [アクセサリープロンプト](/guides/accessory-prompt-guide)、長さと結びの入口は [髪型プロンプト](/guides/hairstyle-prompt-guide)、左右の上だけを結ぶ形は [ツーサイドアップのプロンプト](/guides/two-side-up-prompt-guide) です。役割は一行で分けます。髪型のページは結び、アクセサリーのページは首と耳と指、このページは髪の上です。頭に乗る帽子は [帽子のプロンプト](/guides/hat-prompt-guide) です。ティアラは髪飾りのまま、このページです。

人は成人です。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、長いスカート、着物のように閉じた服です。作品名と作者名は書きません。

飾りの名前は、一枚につき一つです。二つを最初から強くすると、どちらかが消えるか、同じ飾りが何個も増えます。一つが三枚そろってから、次を足してください。

2026年11月時点の書き方です。表の英語は、よく使われる書き方です。公式タグとしては断定しません。モデルによって効き方が違います。

| 日本語 | 英語 | ニュアンス |
|---|---|---|
| 髪飾り全般 | \`hair ornament\` | 形をまだ決めないとき |
| リボン | \`hair ribbon\` | 結び目の帯 |
| 蝶結び | \`hair bow\` | 大きな蝶。ribbon と両方強くしない |
| カチューシャ | \`hairband\` | 頭の上を通る帯 |
| ヘアクリップ | \`hairclip\` | 髪を挟む小さな金具 |
| 交差したピン | \`x hair ornament\` | バツの形のピン。自然な英語に近いタグ |
| シュシュ | \`scrunchie\` | 布を寄せた輪 |
| 玉のゴム | \`hair bobbles\` | 束の根元の玉 |
| 花 | \`hair flower\` | 髪に付く花。flower だけだと背景に出ることがある |
| 花冠 | \`flower crown\` | 頭を一周する花 |
| かんざし | \`kanzashi\` | 和装の差し込み |
| 棒状の差し込み | \`hair stick\` | お団子に差す棒 |
| ティアラ | \`tiara\` | 額の上の金属の輪 |

\`ribbon\` だけだと、首や服のリボンになることがあります。髪に付けるなら \`hair ribbon\` です。

最初に決めるのは、留めるものか、結ぶものか、差すものか、被るものか、です。クリップとピンは留める、リボンとシュシュは結ぶ、かんざしは差す、カチューシャとティアラと花冠は被る、です。種類の違う二つを同じ日に始めると、頭の上の位置が平均になります。表から一行を選び、その英語だけを髪の直後へ置いてください。

男性の成人でも、同じ表を使います。\`1 adult man, adult\` から書き、飾りは \`hairclip\` か短い \`hair ribbon\` を一つにすると、短髪でも位置が残りやすいです。大きなティアラと短髪を同じ強さにすると、金属が頭より大きくなることがあります。短髪の日は、小さいピンから始めてください。

失敗は三つに分かれます。出ない、増える、色が移る、です。出ないときは、飾りを一つにして胸から上にします。増えるときは、似た名前を片方消します。色が移るときは、色を飾りの直前に戻し、髪の色の単語とは離します。三つを同じ追記で直すと、また混ざります。直したあとの文は、髪の長さ、結び、飾り一つ、服一つ、が見える短さに戻して保存します。

位置を「左の耳の上」と書く前に、正面の顔が画面に足りているかを見ます。横顔の枚で左右を指定しても、見えない側は描かれません。正面で位置が決まってから、横顔のファイルへその飾りを持っていきます。横顔のファイルでは、見える側の飾りだけを残します。

カチューシャの英語を先に知りたいときは、次の早見表です。着物の日の簪は [着物プロンプト](/guides/kimono-prompt-guide)、仕事着のカチューシャは [メイド服プロンプト](/guides/maid-outfit-prompt-guide) です。`,
      },
      {
        title: '髪飾りの種類と英語の早見表',
        content: `「カチューシャ プロンプト」「髪飾り プロンプト」「カチューシャ 英語」で先に欲しいのは、カチューシャの英語と、ほかの髪飾りとの違いです。日常の英語では、アメリカ英語で \`headband\`、イギリス英語で \`hairband\` がよく使われます。画像生成のタグでは \`hairband\` が広く使われます。このページは \`hairband\` を残し、同義として \`headband\` も説明します。スポーツの汗止めは \`sweatband\`、耳あて・イヤーマフは earmuffs で、カチューシャとは別です。

| 日本語 | まず書く英語 | メモ |
|---|---|---|
| カチューシャ | \`hairband\` | よく使われる短い語。このページの基準 |
| カチューシャ（英語の別言い方） | \`headband\` | 日常英語。タグでは hairband に寄ることがある |
| 細いカチューシャ | thin hairband | 自然な英語 |
| 幅広カチューシャ | wide hairband | 自然な英語 |
| パールのカチューシャ | pearl hairband | 自然な英語 |
| ベルベットのカチューシャ | velvet hairband | 自然な英語 |
| リボン | \`hair ribbon\` | 結び目の帯 |
| 蝶結び | \`hair bow\` | ribbon と両方強くしない |
| ヘアピン・クリップ | \`hairclip\` | 髪を挟む小さな金具 |
| バレッタ | barrette | 自然な英語。平たい留め |
| バンスクリップ | claw clip | 自然な英語。髪をつかむ留め |
| シュシュ | \`scrunchie\` | 布を寄せた輪 |
| 花の髪飾り | \`hair flower\` | flower だけだと背景に出ることがある |
| かんざし | \`kanzashi\` | 和装の差し込み |
| 汗止めのバンド | \`sweatband\` | スポーツ用。カチューシャとは別 |
| イヤーマフ | earmuffs | 耳あて。髪飾りではない |

**早見から借りる。細いカチューシャ**

\`\`\`text
1 adult woman, adult, brown hair, long hair, blunt bangs, thin hairband,
white blouse, upper body, simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
sweatband, earmuffs, extra hairband
\`\`\`

\`headband\` だけを書くと、モデルによってスポーツの汗止めに寄ることがあります。そのときは \`hairband\` に戻し、ネガティブに sweatband を残します。イヤーマフが欲しい日は、このページではなく、冬の装いのページへ移ります。`,
      },
      {
        title: 'リボン、カチューシャ、ヘアピン、シュシュ',
        content: `リボンは結び目に付きます。色は red hair ribbon のように、色とリボンを一語にします。\`red hair, hair ribbon\` と分けると、赤が髪へ移って、リボンは無色になることがあります。蝶結びを大きく見せる日は \`hair bow\` を一つにし、\`hair ribbon\` は外します。

カチューシャは \`hairband\` です。前髪がある方が、帯の位置が分かります。前髪の形は [前髪プロンプト](/guides/bangs-prompt-guide) です。フリルを足すなら frilled hairband と自然な英語です。公式タグとしては断定しません。帯が二本になるときは、近いタグが二つ残っています。一つに戻してください。

ヘアピンは \`hairclip\`、交差したピンは \`x hair ornament\` です。大きい飾りが欲しいのに \`hair ornament\` だけだと、形が平均の花か星になります。形が決まっているなら、クリップかピンの名前まで書いてください。

シュシュは \`scrunchie\`、玉の付いたゴムは \`hair bobbles\` です。どちらも、結んだ髪と一緒に書くと位置が残ります。結んでいないロングにシュシュだけを置くと、輪が耳の横に浮くことがあります。

色が服へ移る失敗は、色の単語が飾りの外にいるときです。white blouse と white hairband のように、白いものが二つある日は、比べるのをやめて、飾りの色だけを次の枚で変えます。服の白は固定、飾りの白を赤に替える、です。両方を同時に書き換えると、どちらが移ったのかが残りません。

出ないときは、全身をやめて胸から上にします。それでも帯が見えないなら、\`hairband\` を人数の近くへ移し、背景の模様を消します。模様の強い背景は、細いピンを飲み込ます。

**赤いリボンを一つ**

\`\`\`
1 adult woman, adult, black hair, twintails, red hair ribbon,
white blouse, long skirt, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra ribbon, hair bow
\`\`\`

**白いカチューシャ**

\`\`\`
1 adult woman, adult, brown hair, long hair, blunt bangs, white hairband,
white blouse, upper body, simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
tiara, extra hairband
\`\`\``,
      },
      {
        title: '花の髪飾りと花冠',
        content: `花を髪に付けるときは \`hair flower\` です。\`flower\` だけだと、背景や手元の花になることがあります。種類は一つです。桜は sakura hair flower、ハイビスカスは hibiscus hair flower、薔薇は rose hair flower と自然な英語です。公式タグとしては断定しません。三つを同じ強さにすると、頭の上で花が混ざります。

花そのものの一覧は [花のプロンプト](/guides/flower-prompt-guide) です。このページでは、髪に一点だけ乗せるところまでです。背景の花畑と、髪の花を同じ日に強くしないでください。

花冠は \`flower crown\` です。\`hair flower\` を残したまま冠を足すと、花が二段になります。冠の日は \`hair flower\` を外します。色は white flower crown のように、冠の直前に一つです。

**桜を一つ。着物**

\`\`\`
1 adult woman, adult, black hair, hair bun, sakura hair flower,
kimono, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
flower crown, extra flower
\`\`\`

**ハイビスカスを一つ**

\`\`\`
1 adult woman, adult, black hair, low ponytail, hibiscus hair flower,
white blouse, long skirt, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
rose, flower crown
\`\`\`

**花冠。一点**

\`\`\`
1 adult woman, adult, long brown hair, white flower crown,
white blouse, long skirt, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hair flower, tiara
\`\`\`

花が顔に張り付くときは、花の語を髪の直後へ移し、\`portrait\` で帯の位置を確認します。背景の花びらは外してください。

薔薇を足す日は、桜とハイビスカスを消します。花の名前が二つあると、花びらの形が平均になります。造花か生花かを書き分けるなら、cloth flower か fresh flower かを自然な英語で一つです。公式タグとしては断定しません。効かなければ、花の種類の名詞だけに戻してください。色は pink rose hair flower のように、花の名前の前へ一つです。

花冠がティアラになるときは、金属の語が残っています。\`tiara\` を消して \`flower crown\` だけにします。葉を足す日は、花の種類を固定したまま leaf を自然な英語で一つです。葉を先に強くすると、頭が緑の塊になります。`,
      },
      {
        title: '和風のかんざし',
        content: `和風は、かんざし、つまみ細工、組紐です。服は着物か浴衣を一つ。袖と帯の細目は [着物プロンプト](/guides/kimono-prompt-guide) です。洋装のブラウスが残っていると、袖が平均になります。コピー元の服は消してから、髪飾りを足してください。

\`kanzashi\` は差し込む飾りの名前です。棒だけを書くなら \`hair stick\` です。両方を強くすると、頭に棒が二本立ちます。一つにしてください。つまみ細工は tsumami kanzashi と自然な英語です。公式タグとしては断定しません。効かないときは \`kanzashi, hair flower\` に戻し、布の花であることを文でもう一度書きます。組紐は braided cord と自然な英語です。髪の結びに一本だけ通します。帯の組紐と同時に強くすると、どちらが髪なのかが残らなくなります。

**お団子にかんざし**

\`\`\`
1 adult woman, adult, black hair, hair bun, kanzashi,
kimono, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hair ribbon, tiara, text
\`\`\`

左右で本数が違うときは、\`kanzashi\` を一つに減らし、正面の \`upper body\` に戻します。斜めや後ろ姿は、本数がそろってからです。金属の質感を足す日は、gold kanzashi のように色を一つだけ前へ付けます。

つまみ細工は、布の花として書きます。金属のかんざしと布の花を同じ本数で重ねると、頭の上で材質が平均になります。布の日は tsumami kanzashi、金属の日は \`kanzashi\`、とファイルを分けてください。組紐は、結びの根元に一本通った紐です。帯の紐と髪の紐を同じ色にすると、肩で一本につながって見えます。髪の組紐だけ色を変えるか、帯の記述をその枚から外します。

浴衣の枚でも、年齢は成人のままです。年齢を下げる装いは書きません。袖が長い振袖の細目は着物のページへ渡し、このページでは差し込みが一本あるかだけを見ます。`,
      },
      {
        title: 'ティアラとヘッドドレス',
        content: `ティアラは \`tiara\` です。額の上に一つ。カチューシャと同時に強くすると、金属の帯が二段になります。ティアラの日は \`hairband\` を外します。ヘッドドレスは headdress と自然な英語です。公式タグとしては断定しません。頭全体を覆う飾りなので、ティアラと両方は置かないでください。

式の装いと並べるときは [ウェディングのプロンプト](/guides/wedding-prompt-guide)、長いドレスの丈は [ドレスプロンプト](/guides/dress-prompt-guide)、仕事着のカチューシャは [メイド服プロンプト](/guides/maid-outfit-prompt-guide) です。このページでは、頭の上の一つの形だけを見ます。メイドのヘッドドレスは \`maid headdress\` を一つ。フリルの帯と両方を強くしません。

**ティアラを一つ。長いドレス**

\`\`\`
1 adult woman, adult, long brown hair, tiara,
long dress, long sleeves, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hairband, flower crown
\`\`\`

**メイドのヘッドドレスを一つ**

\`\`\`
1 adult woman, adult, black hair, maid headdress,
long dress, apron, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
tiara, hair ribbon
\`\`\`

金属が髪に溶けるときは、\`portrait\` にして頭の上の面積を増やし、背景を無地にします。石の種類は、輪郭が残ってから一つです。

式のベールとティアラを同じ日に始めると、布が金属を隠します。ベールの細目はウェディングのページです。このページでティアラを確認する枚は、ベールを外します。確認が終わったファイルへ、ベールを一つ戻してください。メイドのヘッドドレスは、フリルの位置が額の上か、頭の後ろかで印象が変わります。最初は \`maid headdress\` だけにして、フリルの増量は次の枚です。

成人の男性が式の装いをする日は、ティアラを使わず、胸の布の飾りのページへ渡します。このページのティアラは、成人の女性の額の上の一つ、です。`,
      },
      {
        title: '髪型ごとの合わせ方',
        content: `位置は、髪型が決めます。リボンの単語だけでは、耳の横か、後頭部か、が毎回変わります。結びを先に書いて、飾りをその直後に一つ置いてください。

| 髪型 | ページ | 飾りを一つ |
|---|---|---|
| ツインテール | [ツインテール](/guides/twintail-prompt-guide) | \`hair bobbles\` か \`hair ribbon\` |
| ポニーテール | [ポニーテール](/guides/ponytail-prompt-guide) | \`scrunchie\` か \`hair ribbon\` |
| お団子 | [髪型プロンプト](/guides/hairstyle-prompt-guide) | \`hair stick\` か \`kanzashi\` |
| 三つ編み | [編み込み](/guides/braid-prompt-guide) | hair beads を自然な英語で一つ |

ツインテールにリボンを一つ書くと、左右両方に付くことがあります。一本だけにしたいときは single hair ribbon と自然な英語で試します。公式タグとしては断定しません。効かなければ、リボンをやめて \`hairclip\` を片方の語として置きます。モデルによって効き方は違います。

**ポニーテールとシュシュ**

\`\`\`
1 adult woman, adult, black hair, ponytail, scrunchie,
white blouse, long skirt, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, hair ribbon
\`\`\`

**三つ編みにビーズ**

\`\`\`
1 adult woman, adult, brown hair, braid, hair beads,
white blouse, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hair flower, tiara
\`\`\`

編み目の手順そのものは編み込みのページです。このページでは、ビーズが結びに付いているかだけを見ます。

お団子は \`hair bun\` を先に書き、棒は \`hair stick\` を一つです。団子が二つある髪型に棒を一本だけ書くと、左右の片方に落ちることがあります。両方に同じ棒が要る日は、髪型のページで二つの団子が安定してから、このページの棒を足します。先に棒を強くすると、団子の位置が棒に引っ張られます。

ツインテールの高さを変える実験と、リボンの色を変える実験は、別の日です。高さは髪型のページ、色はこのページ、です。同じ文で \`low twintails\` と red hair ribbon を同時に初めて足すと、低くなったのか赤くなったのかが残りません。`,
      },
      {
        title: '位置、色、素材と、消したいとき',
        content: `色は飾りの直前に一つ、素材も一つです。silk hair ribbon、metal hair stick、wood hair stick は自然な英語です。公式タグとしては断定しません。素材を三つ書くと、どれも金属の平均になります。

位置を言葉で足すなら、結びの名前が先です。「左だけ」は、正面を向いた \`upper body\` で確認します。横顔のまま左右を指定すると、見えない側に飾りが落ちます。顔の向きは [構図・アングル・顔の向きプロンプト](/guides/composition-angle-prompt-guide) です。

消したいときは、正向から飾りの名詞を消し、ネガティブに名前を入れます。\`hair ornament, hair ribbon, hair bow, hairclip, hair flower, kanzashi, tiara\` です。正向とネガティブに同じ語を置くと、飾りは平均の大きさで残ります。

**飾りを消す**

\`\`\`
1 adult woman, adult, black hair, long hair, blunt bangs,
white blouse, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hair ornament, hair ribbon, hair bow, hairclip, hair flower, kanzashi, tiara
\`\`\`

色が服へ移るときは、服の色を具体的に一つ書き、飾りの色は飾り名詞の直前だけに残します。赤い服と赤いリボンを同じ日に変えないでください。比べる色は、一枚につき一つです。

増えすぎたときは、飾りのタグを全部外して、髪と服だけの文に戻します。戻った絵を保存してから、飾りを一つだけ足してください。重みは \`(hair ribbon:1.2)\` までを目安に、一つだけです。1.4 を超えると、リボンが顔より大きくなることがあります。数字はモデルによって違います。

素材の語は、飾りの名詞の前に一つだけ置きます。silk を髪の前に置くと、髪まで布の光沢になります。metal を行の先頭に置くと、背景の金具が増えます。木の棒は wood hair stick、布の輪は silk scrunchie、と飾りの名前まで含めた一語にしてください。

消したあとにまだ残るときは、髪型の語の中に ribbon や bow が混ざっていないかを見ます。髪型のページからコピーした文に、古いリボンが残っていることがあります。髪の長さと結びだけを残し、飾りの名詞はネガティブ側へまとめて移します。`,
      },
      {
        title: 'ChatGPTとGeminiの自然文',
        content: `ChatGPT と Gemini では、飾りの名前、色、付く場所、服を文にします。2026年11月時点で、OpenAI のヘルプは画像機能を ChatGPT Images と呼び、Google は Gemini の画像生成を Nano Banana とも呼んでいます。仕様は変わることがあります。

**成人。ポニーテールにリボン一つ**

\`\`\`
成人の女性が一人。黒髪のポニーテール。結び目に赤い布のリボンを一つだけ。
白いブラウスと長いスカート。胸から上。背景は無地。
髪飾りはリボン以外を付けない。文字は入れない。
\`\`\`

参照画像があるときは、「髪の長さと服は変えない。足すのは赤いリボン一つ」と書きます。花とリボンとティアラを同じ文に頼まないでください。一つが安定した次の会話で、次の一つを足します。

文章の手順は [ChatGPTの画像生成](/guides/chatgpt-image-generation-guide) と [Geminiプロンプト集](/guides/gemini-prompt-collection) です。タグに戻すときは、\`hair ribbon\` か \`hair flower\` か、名前を一つだけ残します。

英語で頼むときも、成人、髪型、飾りの色と名前、付く場所、服、胸から上、無地の背景、の順です。飾りの名前を二つ書かないでください。消したいときは、「髪飾りは付けない」と書き、足したい名前をその文から消します。参照画像にすでにリボンがあるときは、「リボンを外し、髪と服は変えない」と、消すものと残すものを両方書きます。

和風を文で頼むときは、成人、黒髪のお団子、かんざしを一本、着物、胸から上、無地、です。花を足すなら桜か薔薇かを一つにします。ティアラを文で頼むときは、長い袖のドレスと一緒に、金属は額の上に一つ、と書きます。花冠とティアラは文を分けてください。分けた文を一つの会話に貼り戻すと、頭の上で金属と花が同時に出ます。`,
      },
      {
        title: 'カチューシャの種類と英語',
        content: `カチューシャは \`hairband\` です。種類は一つです。細い、幅広、パール、ベルベット、リボン付きを同じ強さにすると、帯の幅が平均になります。髪の長さは、種類が三枚そろってから一つ替えます。前髪の形は [前髪プロンプト](/guides/bangs-prompt-guide) です。

**細いカチューシャ。ロング**

\`\`\`prompt
1 adult woman, adult, black hair, long hair, blunt bangs, thin hairband,
white blouse, upper body, simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
wide hairband, tiara, extra hairband
\`\`\`

**幅広カチューシャ。ショート**

\`\`\`text
1 adult woman, adult, brown hair, short hair, wide hairband,
white blouse, upper body, simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
thin hairband, sweatband, extra hairband
\`\`\`

**パールのカチューシャ**

\`\`\`prompt
1 adult woman, adult, black hair, medium hair, pearl hairband,
white blouse, upper body, simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
tiara, extra pearls covering face, extra hairband
\`\`\`

**ベルベットのカチューシャ**

\`\`\`text
1 adult woman, adult, brown hair, long hair, velvet hairband,
white blouse, upper body, simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hair ribbon, extra hairband
\`\`\`

**リボン付きのカチューシャ。結びは一つ**

\`\`\`prompt
1 adult woman, adult, black hair, long hair, bow hairband,
white blouse, upper body, simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hair ribbon, extra bows, extra hairband
\`\`\`

bow hairband は自然な英語です。公式タグとしては断定しません。リボン付きの日は \`hair ribbon\` を外します。両方を残すと、頭の上と結び目にリボンが二つ出ます。ショートヘアで帯が見えないときは、胸から上に戻し、前髪を短くします。`,
      },
      {
        title: 'リボン・ヘアピン・クリップ',
        content: `留めるものと結ぶものは、ファイルを分けます。リボン、ヘアピン、バレッタ、バンスクリップ、シュシュを同じ強さにすると、頭の横で金具と布が平均になります。バンスクリップは claw clip、バレッタは barrette と自然な英語です。公式タグとしては断定しません。

**ヘアピンを一つ**

\`\`\`text
1 adult woman, adult, black hair, long hair, hairclip,
white blouse, upper body, simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hair ribbon, extra hairclips
\`\`\`

**バンスクリップ。ハーフアップ**

\`\`\`prompt
1 adult woman, adult, brown hair, half updo, claw clip,
white blouse, upper body, simple background, looking at viewer
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hairband, extra clips
\`\`\`

**シュシュ。ポニーテール**

\`\`\`text
1 adult woman, adult, black hair, ponytail, scrunchie,
white blouse, long skirt, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hair ribbon, hairband
\`\`\`

バレッタを試す日は、hairclip を消して barrette を一つ置きます。近い留め具を二つ残すと、金具が二つ出ます。バンスクリップが見えないときは、from side か from behind に移してから、留めの語を髪型の直後へ置きます。`,
      },
      {
        title: '和装・正月の髪飾り',
        content: `和装の髪飾りは、かんざしか、つまみ細工か、一つです。服は着物か振袖を一つ。袖と帯の細目は [着物プロンプト](/guides/kimono-prompt-guide) です。正月の振袖に洋装のカチューシャを残すと、頭の上が平均になります。コピー元の洋装の飾りは消してから、簪を足してください。つまみ細工は tsumami zaiku か tsumami kanzashi と自然な英語です。公式タグとしては断定しません。

**振袖にかんざし。正月**

\`\`\`prompt
1 adult woman, adult, black hair, hair bun, kanzashi,
furisode, long sleeves, wide sleeves, obi,
upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hairband, hair ribbon, tiara
\`\`\`

**つまみ細工の髪飾り**

\`\`\`text
1 adult woman, adult, black hair, hair bun, tsumami kanzashi,
kimono, obi, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hairband, metal tiara, extra kanzashi
\`\`\`

つまみ細工が金属のかんざしに戻るときは、布の花であることを文でもう一度書きます。効かなければ \`kanzashi, hair flower\` に戻します。正月の枚に hairband が残っていると、振袖の上に洋装の帯が出ます。消してから再生成します。`,
      },
      {
        title: '後ろ姿・横顔で髪飾りを見せる構図',
        content: `後ろ姿と横顔は、飾りが見える側を一つにします。正面で位置が決まってから、構図だけを替えます。後ろ姿の向きそのものは、構図のページへ渡します。この節では、髪飾りが見えるかどうかだけを見ます。

**後ろ姿。かんざしを見せる**

\`\`\`prompt
1 adult woman, adult, black hair, hair bun, kanzashi,
kimono, from behind, upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, extra kanzashi
\`\`\`

**横顔。カチューシャの帯を見せる**

\`\`\`text
1 adult woman, adult, brown hair, long hair, wide hairband,
white blouse, from side, upper body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
looking at viewer, extra hairband, tiara
\`\`\`

後ろ姿で顔が見えないのに looking at viewer が残っていると、首がねじれます。その語を消します。横顔で見えない側の飾りを指定しても描かれません。見える側の飾りだけを残してください。`,
      },
    ],
    faq: [
      { q: '髪飾りが出ません', a: '髪型を先に書き、飾りを一つだけその直後に置いてください。全身のままだと顔の横が小さいので、胸から上にします。それでも無いときは、重みを 1.2 前後で一つだけ上げます。' },
      { q: 'リボンが何個も増えます', a: 'hair ribbon と hair bow が両方残っていないかを見ます。残すのは一つです。ツインテールでは左右に分かれることがあります。一本にするなら single hair ribbon を自然な英語で試してください。' },
      { q: '花が背景に出ます', a: 'flower だけを書かず、hair flower にします。背景の花の語は外し、背景は無地に戻してください。花冠の日は hair flower を外します。' },
      { q: '髪飾りを消したいです', a: '正向から飾りの名詞を消し、ネガティブに hair ornament, hair ribbon, hairclip, hair flower, kanzashi, tiara を入れます。正向に残した語は消えません。' },
      { q: 'かんざしとリボンを同時に付けてよいですか', a: '最初の一枚では付けません。かんざしが三枚そろってから、次のファイルでリボンを一つ足します。同じ強さにすると、頭の上で形が混ざります。' },
      { q: 'カチューシャは英語で何と言いますか？', a: '日常の英語では headband（米）や hairband（英）がよく使われます。画像生成のタグでは hairband が広く使われます。スポーツの汗止めは sweatband、耳あては earmuffs で、別の物です。' },
      { q: 'バンスクリップはどう書きますか？', a: 'claw clip と自然な英語で書きます。公式タグとしては断定しません。効かなければ hairclip に戻し、髪型を half updo にして留めの位置を見せます。' },
    ],
  },
}
