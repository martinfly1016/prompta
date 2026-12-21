/**
 * Twenty-ninth SEO batch (2026-12-02): one-person wall poses, and two side up.
 * Adult, clothed, safe-for-work only. Original characters only.
 * No example images are invented here.
 * monthlySearchVolume stays 0 in GUIDES. Semrush JP lists 9,900 for the
 * hairstyle name ツーサイドアップ, which is not the prompt-query volume.
 * Tool names follow the wording already checked for batch 28. Specs can change.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_29_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'wall-pose-prompt-guide': {
    sections: [
      {
        title: '壁のポーズは、触れる場所を一つ決める',
        content: `「壁に手をつく」は、英語では hand on wall、hand against wall、leaning on wall と書きます。どれが効くかは、モデルによって効き方が違います。hand on wall は手のひらを壁へ置く短い語、hand against wall は手を壁に当てる自然な英語、leaning on wall は体重を預ける自然な英語です。三つを同じ強さにすると、もたれる絵と、手だけが壁に付く絵が平均になります。今日の語は一つです。

「壁に手をつく プロンプト」「プロンプト 壁に手をつく」「壁に背中をつける プロンプト」「壁を背にする プロンプト」で欲しいのは、一人の体のどこかが壁に触れている絵です。壁ドンのページに着地している検索がありますが、あちらは二人の距離の話です。一人が壁に手をつく、もたれる、背中をつける、は別のポーズです。

最初に決めるのは、触れる場所を一つ、です。手、両手、背中、肩、体の側面、靴の裏、のどれかです。二つを同じ強さにすると、手が壁に溶けたまま背中も壁にめり込みます。今日の接点は一つ、とファイル名に書いてから書き始めてください。

検索で並ぶ短い検証は、もたれる一語を置いて、うしろに壁が出ることだけを見てから、体を反らす、前に少し倒す、肩、片手、両手、伸ばした腕、を足しています。このページはその順番を、服を着た一人の日常として並べます。特定のモデルでの成功率や、何枚中何枚、という数は書きません。同じ語でも、次のモデルでは壁が背景のままのことがあります。比較は、接点を一つだけ差し替えた二枚で行います。服、向き、壁の素材を同時に変えた枚は、どの語が壁を動かしたのかが残りません。

接点を決める前に、立つか座るかも一つにしてください。立った手つきのファイルに、座る語を足すと、膝が壁の高さで折れます。座る日は別名で保存し、立ったファイルの語は残しません。残った立つ語が、次の壁際の座りに混ざります。

\`against wall\` や leaning against wall だけだと、人が壁にもたれる代わりに、うしろへ壁が生えることがあります。検索の作例でも、もたれる一語だけでは体のどこが壁に付くかが定まらず、壁が背景に出るだけの枚が混ざります。効かせるには、体の部位を足すことです。足した部位が無視されるかどうかは、モデルによって効き方が違います。公式タグとしては、長い句を断定しません。

人は成人です。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服はブラウス、カーディガン、シャツ、長いスカート、長いズボン、コート、ニットのように、閉じて丈のある日常着か、運動のあとでも袖と裾が閉じた服です。このページは、休む、歩く、振り返る、準備運動、駅や通りで待つ、壁際に座る、という日常のポーズだけです。腰や背面を強調する角度、体を折って前に倒す形、壁に追い詰められた距離、は書きません。

立ち方の入口は [ポーズプロンプト](/guides/stable-diffusion-pose-prompt)、指が溶けるときの直しは [手・指のプロンプト一覧](/guides/hand-finger-prompt-guide)、座った足の形は [座り方のプロンプト](/guides/sitting-pose-prompt-guide) です。振り返りは、このページでは上半身を斜めか横から、肩越しにこちらを見る形に限ります。全身の後ろ姿は扱いません。二人で壁に手をついて向かい合う形は [壁ドンプロンプト](/guides/kabedon-prompt-guide) です。役割は一行で分けます。壁ドンのページは二人、このページは一人の接点です。

2026年12月時点の書き方です。仕様は変わることがあります。壁の語は、人数の直後、品質の語より前に置きます。後ろに回すと、服の色だけが残って、壁は背景の模様に戻ります。`,
      },
      {
        title: '英語タグは、部位が書いてあるかで分ける',
        content: `短いタグを全部並べると、接点が平均になって、手も背中も中途半端に壁へ付きます。今日使う行は一つです。表の「足す言葉」は、そのタグだけでは体が壁に付かないときに、自然な英語で一つ足す候補です。公式タグとしては断定しません。

| 書き方 | 読み方 | 足す言葉 |
|---|---|---|
| \`hand on wall\` | 片手を壁へ | 横か斜め。立っていること |
| \`hands on wall\` | 両手を壁へ | 片手の語は消す |
| one hand on wall | 片手、と自然な英語 | \`hand on wall\` が両手になるとき |
| leaning against wall | もたれる。単独では壁が背景だけになりやすい | 背中、肩、手のどれか |
| \`back against wall\` | 背中 | leaning back を弱く一つ |
| shoulder against wall | 肩。単独ではうしろの壁になりやすい | 体を横へ傾ける一文 |
| leaning on wall with one arm | 片腕でもたれる、自然な英語 | 横からの全身 |
| foot against wall | 靴の裏。片膝を曲げる | from side |
| sitting against wall | 壁際に座る | \`sitting\` を先に |
| \`arms crossed\` | 腕を組んでから、もたれる | もたれる語は一つ |
| \`against wall\` | 壁の側にいる、まで | 部位を必ず一つ |

\`hand on wall\` と \`hands on wall\` は、手を壁へ置く短い語として使われることがあります。片手か両手かが入れ替わるモデルでは、one hand on wall か both hands on the wall と自然な英語へ言い換え、もう片方の手はポケットか体の横、と書きます。\`against wall\` は場所の語に近く、ポーズとしては弱いです。部位の行とセットにしてください。

leaning against wall を最初の一枚の主語にしないでください。うしろに壁が出た枚は失敗ではなく、部位がまだ無い状態です。次の枚で背中か肩か手かを一つ足し、leaning against wall は残すか消すかを比べます。両方を強くしたまま部位を三つつけると、腕が増えます。

肩の行は、体をどちらへ傾けるかを一文だけ添えます。添えないと、肩の語が服の縫い目になって、壁は背景のままです。靴の裏の行は、片膝が曲がっていることと、横から見ていることをセットにします。正面からだと、曲がった膝がもう片方の脚に溶けます。

表の行を試す順番は、手、背中、肩、です。手は接点が見えやすく、背中は壁を背にする依頼に近く、肩は傾きが要ります。腕を組む行は、背中が壁に付いてから足します。先に腕を組むと、組んだ腕が壁の代わりになって、背中は浮きます。\`against wall\` をすべての行の末尾に残す必要はありません。部位が書いてあれば、場所の語は弱くて足ります。両方を強くすると、壁が二重に描かれて、人がそのあいだに挟まります。

**片手を壁へ。横から**

\`\`\`
1 adult woman, adult, standing, hand on wall, one hand on wall,
from side, upper body, white blouse, long skirt,
looking at viewer, plain concrete wall, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating, hands on wall
\`\`\``,
      },
      {
        title: '壁に手をつく',
        content: `手をつく形は、何をしているかを一つ足すと安定します。休む、歩きながら添える、振り返る、準備運動で押す、のどれかです。四つを同じ文に残すと、腕が四本になります。

走ったあとに休むなら、片手で体を支え、もう片方は下ろすか、電話を見ます。電話を持つ手と、壁につく手を同じ手にしないでください。壁の手は空、電話は逆の手、と分けます。電話の画面の文字は書かせません。歩きながら添えるなら、\`walking\` と \`hand on wall\` を一つずつです。歩幅を大きく書くと、足が交差して増えます。振り返るなら、体は斜めか横、カメラに上半身が見える向きにして、肩越しにこちらを見ます。全身を壁へ向けたまま顔だけを戻す指定は、このページでは使いません。

両手で壁を押すのは、準備運動か、伸び、です。腕の線が見えるように、横か斜めからにします。正面からだと、両腕が胴体の前で重なり、手が壁の模様に溶けます。\`outstretched arms\` を足すと腕が伸びやすい一方、成功は半々です。伸びない枚は、その語を外して \`hands on wall\` だけに戻してください。戻さずに重みだけを上げると、肘が逆に折れます。

手のひらの向きは、壁に対して平ら、と一度だけ書きます。指を広げると本数が増えやすいので、最初の確認は指を軽く揃えたままです。指の形そのものを見せたい回は、壁のポーズが三枚安定してから [手・指のプロンプト一覧](/guides/hand-finger-prompt-guide) へ移ります。このページでは、手と壁の接点までです。

**走ったあと。片手で支える**

\`\`\`
1 adult woman, adult, standing, hand on wall, one hand on wall,
other arm at side, tired, from side, full body,
track jacket, long pants, sneakers, plain street wall, daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating, hands on wall
\`\`\`

**歩きながら、壁に手を添える**

\`\`\`
1 adult man, adult, walking, hand on wall, one hand on wall,
from side, full body, coat, trousers, loafers,
city street, daytime, looking ahead
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating, extra legs
\`\`\`

**壁に手をついて、肩越しにこちらを見る。上半身**

\`\`\`
1 adult woman, adult, standing, hand on wall, one hand on wall,
three-quarter view, upper body, looking back over shoulder,
looking at viewer, white blouse, cardigan,
indoor room wall, window light
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating
\`\`\`

**両手で壁を押す。準備運動。斜め**

\`\`\`
1 adult man, adult, standing, hands on wall, leaning forward slightly,
outstretched arms, three-quarter view, full body,
shirt, long pants, plain white wall, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating, hand on wall
\`\`\`

**壁に手をつくイラスト（全身・横から）**

\`\`\`
1 adult woman, adult, standing, hand on wall,
from side, full body, white blouse, long skirt, loafers,
plain indoor wall, soft daylight, looking ahead
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating, hands on wall
\`\`\`

振り返りの枚で体が壁へ向きすぎたら、three-quarter view を文の前の方へ移し、上半身、と残します。全身の語が残っていると、脚の向きが勝って、顔が壁側へ戻ります。電話を見る枚は、壁の手が空であることを先に確認してから、\`holding phone\` を逆の手へ足してください。同じ日に振り返りと電話を足すと、顔の向きが平均になります。`,
      },
      {
        title: '壁にもたれる、背中をつける、壁を背にする',
        content: `もたれる、背中をつける、壁を背にする、は近い日本語です。絵では、背中が壁に付くのか、肩だけなのか、体の側面なのかを一つにします。\`back against wall\` は背中です。肩だけなら shoulder against wall と、体を横へ少し傾ける文です。側面でもたれるなら leaning on wall with one arm と自然な英語で、片腕が壁と体のあいだに入ります。公式タグとしては断定しません。

リラックスしたもたれは、肩の力を抜く、と短く書きます。腕を組むなら \`arms crossed\` を一つ足し、手のポーズは足しません。組んだ腕と、腰に手、を同時に書くと指が増えます。片膝を曲げて靴の裏を壁につけるときは、foot against wall と one knee bent を横からの全身で書きます。正面からだと、曲がった脚が浮きます。

電話を見ながら待つ、駅の壁や通りの壁で待つ、は場所を一つにしてください。駅と通りを両方強くすると、ホームの線と車道が重なります。壁際に座るなら sitting against wall と \`sitting\` です。膝を立てるなら knees up と自然な英語を一つ。足の形の全体は [座り方のプロンプト](/guides/sitting-pose-prompt-guide) です。このページでは、背中が壁に付いたまま座る、ところまでです。

**背中を壁へ。腕を組む**

\`\`\`
1 adult man, adult, standing, back against wall, leaning back,
arms crossed, from side, full body,
coat, trousers, plain brick wall, soft daylight, calm
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating, hands on wall
\`\`\`

**片膝を曲げ、靴の裏を壁へ。横**

\`\`\`
1 adult woman, adult, standing, foot against wall, one knee bent,
shoulder against wall, from side, full body,
cardigan, long skirt, loafers, white plaster wall, daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating, extra legs
\`\`\`

**壁際に座る。膝を立てる**

\`\`\`
1 adult man, adult, sitting, sitting against wall, knees up,
hands on lap, from side, full body,
shirt, trousers, indoor room wall, window light
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating, standing
\`\`\`

背中の語を入れても体が壁から離れるときは、leaning back を弱く一つ足し、\`against wall\` だけが残っていないかを見ます。残っているだけだと、壁は背景です。体が壁にめり込むときは、接点の語を一つに減らし、負向に sinking into wall を足します。めり込みと浮きは別です。浮く枚にめり込みの負向を足しても、床から離れます。浮きは floating を負向に残し、足が床か壁に付いている文を正向へ一つ戻します。`,
      },
      {
        title: '壁の種類と、光',
        content: `壁の素材と色だけを決めるときは [壁のプロンプト](/guides/wall-background-prompt-guide) です。

壁の素材は、ポーズが三枚そろってから一つ足します。先に素材を長く書くと、人が小さくなって、壁の模様が主題になります。コンクリート、レンガ、白い漆喰、タイル、ガラス、木、落書きの無い通りの壁、室内の部屋の壁、のどれかです。二つを同じ強さにすると、レンガの上にタイルが乗ります。

| 壁 | 書き方 | 注意 |
|---|---|---|
| コンクリート | concrete wall | 自然な英語。屋外の素地 |
| レンガ | brick wall | 目地が手に溶けることがある |
| 白い漆喰 | white plaster wall | 自然な英語。影が見えやすい |
| タイル | tiled wall | 室内。柄を増やしすぎない |
| ガラス | glass wall | 反射で顔が二重になりやすい |
| 木 | wooden wall | 板の線と腕の線が混ざる |
| 通りの素地 | plain street wall | 落書きは書かない |
| 室内 | indoor room wall | 家具は一つまで |

窓の光は window light と自然な英語です。光の向きの全体は [光・照明のプロンプト一覧](/guides/lighting-prompt-guide) です。壁に落ちる影は shadow on the wall と一度だけ書きます。影の形を人の形以外に細かく指定すると、壁に二つ目の人物が出ます。

場所を通りにする日は [街のプロンプト](/guides/city-town-prompt-guide) から通りを一つ借ります。人物のうしろに壁を短く置くだけなら [背景プロンプト](/guides/background-prompt-guide) です。役割は一行で分けます。背景のページは場所、街のページは通り、このページは体と壁の接点です。実在の駅名、店名、建物名は書きません。

ガラスの壁は、反射を弱くするか、反射の語を消します。顔が二重になった枚は、ガラスを白い漆喰へ戻して、ポーズが残るかを先に見ます。ポーズが消えるなら、ガラスが原因ではなく、接点の語が後ろへ落ちています。木の壁で腕が板の線に溶けるときは、板の形容を消し、plain wooden wall に短くします。

素材の比較は、同じ接点、同じ向き、同じ服で行います。コンクリートの日にコートを足し、漆喰の日にブラウスへ戻すと、壁の明るさの差が服の色の差に見えます。落書き、看板、ポスターの文字は書きません。通りの壁は plain street wall のままにして、店名は入れません。室内の壁に家具を足すなら、椅子か窓か、を一つまでです。窓と額縁と棚を同時に書くと、手のひらが棚の線に吸い込まれます。影は、人の輪郭が壁に薄く落ちる、までにして、影の中に顔は描かせません。

**白い漆喰。窓の光と、壁の影**

\`\`\`
1 adult woman, adult, standing, hand on wall, one hand on wall,
from side, upper body, knit sweater, long skirt,
white plaster wall, window light, shadow on the wall, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating, text
\`\`\``,
      },
      {
        title: 'アングルは、接点が見える方を選ぶ',
        content: `カメラは、接点が見える向きを一つです。横、斜め、下から、のどれかにして、全身か腰上かを別に決めます。正面だけだと、壁が背中のうしろに回り、手のひらが見えません。

| 向き | 書き方 | 向く確認 |
|---|---|---|
| 横 | \`from side\` | 腕の線と、壁の面 |
| 斜め | three-quarter view | 自然な英語。顔と手の両方 |
| 下から | \`from below\` | 閉じた服の全身。手と壁 |
| 全身 | \`full body\` | 足が床か壁に付くか |
| 腰上 | \`cowboy shot\` | 手の位置まで。足の裏は見えない |

下からは、服が閉じた全身で、手と壁の接点が見える範囲に限ります。顔のアップのまま下からにすると、あごだけが伸びます。腰上は、手をつく確認には向きます。靴の裏を壁につける確認には向きません。靴の裏の日は \`full body\` に戻してください。

斜めは、振り返りの上半身と相性がよいです。横は、片腕でもたれる形と、歩いている形に向きます。両方を同じ強さにすると、肩の向きが平均になって、壁が正面の背景に戻ります。

**腰上。斜め。片手**

\`\`\`
1 adult man, adult, standing, hand on wall, one hand on wall,
three-quarter view, cowboy shot, shirt, cardigan,
plain brick wall, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating
\`\`\`

下からの枚で足が画面の手前に巨大になるときは、\`from below\` を外し、\`from side\` に戻します。アングルの語を三つつなげても、接点は増えません。今日の向きは一つ、です。構図の距離そのものは [ポーズプロンプト](/guides/stable-diffusion-pose-prompt) の入口に残し、このページでは壁との接点が見えるかどうかだけを見ます。`,
      },
      {
        title: '二人で同じ壁にもたれる',
        content: `二人にするときは \`2 adults\` と書きます。友人か同僚が、同じ壁にもたれて話している、までです。向かい合って片手を壁につく距離は、壁ドンです。その形はこのページに書きません。[壁ドンプロンプト](/guides/kabedon-prompt-guide) を開いて、このページの一人の語は消してください。両方のページの語を残すと、二人の手が全部壁に付いたまま顔が近づきます。

同じ壁、という一文を入れないと、二人が別の壁を背にして画面の外で分かれます。話す、は会話の雰囲気までにして、セリフの文字は書かせません。服は二人で同じにしないでください。片方はコート、もう片方はカーディガン、のように形を一つ違えます。違いを三つにすると、手が平均になります。

**同僚が、同じ壁にもたれて話す**

\`\`\`
2 adults, 1 adult woman, 1 adult man, adult,
standing, back against wall, side by side, talking,
same plain wall, from side, full body,
coat, cardigan, long skirt, trousers, city street, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating, extra people
\`\`\`

人数が一人に戻った枚は、壁の語が正しくても採用しません。三人目が壁の模様から出るときは、壁の柄を plain に戻し、\`2 adults\` を文の先頭へ移します。手をつないでほしい日は、壁の接点を外してから、手をつなぐページへ移ります。接点と、つないだ手を同じ強さにすると、四人分の指になります。`,
      },
      {
        title: 'ChatGPT・Geminiの自然文',
        content: `ChatGPT や Gemini では、タグの列を貼らず、成人、触れる場所、向き、服、壁の種類、を一つの文にします。2026年12月時点の頼み方です。仕様は変わることがあります。自分の写真を渡すときは、顔、服の柄、背景の家具を変えない、と先頭に書き、変えるのはポーズと壁との接点だけにします。他人の写真は使いません。

**片手で壁にもたれて休む。文章**

\`\`\`
成人の女性が一人。白いブラウスと長いスカート。
横から見た上半身で、片手のひらだけを白い壁につけて休んでいる。
もう片方の腕は体の横。窓の光。壁に薄い影。
顔と服の柄は変えない。文字は入れない。
\`\`\`

**背中を壁につけて待つ。文章**

\`\`\`
成人の男性が一人。コートと長いズボン。
駅の無地の壁に背中をつけて立ち、腕を組んで待っている。
横からの全身。顔はこちら。看板の文字は描かない。
もう一人は足さない。
\`\`\`

タグへ戻すときは、触れる場所、向き、人数、壁の素材、の四つだけを残します。形容を残すと、接点の語が後ろへ沈みます。沈んだ語は、次の枚で人数の直後へ戻してください。Gemini で写真のポーズだけを変える回は、新規に人物を描く回とファイルを分けます。同じファイルに両方を書くと、顔が平均の顔へ戻ります。`,
      },
      {
        title: '手が壁に溶けるとき',
        content: `崩れは四種類です。手が壁に溶ける、壁が背景に出るだけ、体が浮くか壁にめり込む、腕が増える、です。直しは一つずつです。

手が溶けるときは、指の形を増やすのをやめ、手のひらは壁に平ら、と短く戻します。レンガの目地やタイルの線が原因なら、壁を無地の漆喰へ一度戻します。戻しても溶けるなら、\`hand on wall\` を人数の直後へ移し、重みは 1.2 までを目安に一つだけです。1.3 より上で肘が折れるなら、重みは戻します。

壁が背景だけになるときは、部位の語が無いです。leaning against wall を残したまま、背中、肩、手、のどれかを一つ足します。足しても背景のままなら、\`from side\` か three-quarter view を前へ移します。正面の語が残っていると、壁はうしろへ回ります。

体が浮くときは、足が床に付く、または靴の裏が壁に付く、を一文残し、負向に floating を入れます。めり込むときは、接点を一つに減らし、sinking into wall を負向にします。腕が増えるときは、片手と両手の語が両方残っています。今日の手は片方だけ、と決めて、もう片方は体の横か、組んだ腕の中、にします。

負向の共通は、hand merged with wall、extra arms、floating です。年齢の語も毎回残します。負向を長くするより、正向の接点を一つに戻した方が先に効くことが多いです。

**無地の壁で、接点だけを確認**

\`\`\`
1 adult woman, adult, standing, hand on wall, one hand on wall,
from side, upper body, white blouse, long skirt,
plain white wall, soft daylight, looking at viewer
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
hand merged with wall, extra arms, floating, sinking into wall
\`\`\`

良くなった枚は、変えた語の名前だけをメモします。壁の素材、向き、手の数、を同じ日に動かした枚は、成功例にしません。成功の原因が残らないからです。

直す順番は、人数、接点、向き、壁の無地、です。人数が二人のまま一人の手つきを直しても、もう一人の腕が残ります。接点が二つ残ったまま向きを変えても、溶けた手は移動するだけです。無地に戻すのは、接点と向きが一つずつになってからです。無地で溶ける手が直ったあとに、レンガを一つ戻します。戻して再び溶けたら、レンガを外し、手のひらは平ら、の文だけを残します。負向を先に十語足すより、この順番の方が、どの語を捨てればよいかが残ります。浮きとめり込みを同じ枚で両方直さないでください。床に足が付いた枚を保存してから、めり込みの語を見ます。`,
      },
    ],
    faq: [
      {
        q: '壁に手をつくと、壁ドンの絵になります',
        a: '一人で書く日は、人数を 1 adult woman か 1 adult man に戻し、向かい合う距離の語を消します。二人で片手を壁につけて顔を近づける形は壁ドンのページです。このページは、一人の接点です。',
      },
      {
        q: 'もたれると、うしろに壁が出るだけです',
        a: 'leaning against wall だけでは、壁が背景になることがあります。背中、肩、手のどれか一つを足し、横か斜めから見てください。効きはモデルによって違います。',
      },
      {
        q: '手が壁の模様に溶けます',
        a: '壁を無地に戻し、手のひらは平ら、と短くします。hand on wall を人数の近くへ移し、負向に hand merged with wall を残します。指の形は、接点が安定してから足します。',
      },
      {
        q: '片膝を曲げると脚が増えます',
        a: 'foot against wall と one knee bent を、横からの全身で一つずつにします。正面と、歩く語は消します。負向に extra legs と floating を残してください。',
      },
      {
        q: '振り返ると全身が壁の方を向きます',
        a: '上半身、斜め、肩越しにこちらを見る、までにします。全身を壁へ向けたまま顔だけを戻す指定は使いません。three-quarter view を文の前の方へ移してください。',
      },
    ],
  },

  'two-side-up-prompt-guide': {
    sections: [
      {
        title: 'ツーサイドアップ・ハーフツインは英語で？— two side up の意味と違い',
        content: `「ツーサイドアップ 英語」「ハーフツイン プロンプト」「ハーフツイン 英語」で先に欲しいのは、英語を一つに決めることです。2026年12月時点の Danbooru wiki では、\`two side up\` は、頭の左右で二房を結び、後ろの髪は下ろしたままの髪型です。結ぶ量は問いません。後ろの髪が落ちていれば、このタグです。同じ wiki の別名に、ツーサイドアップとハーフツインが並んでいます。呼び方が二つでも、英語のタグは \`two side up\` 一つです。

\`twintails\` は、前髪と sidelocks 以外の髪を、全部二本の束に入れる形です。落ちる髪が残っていれば、wiki は \`two side up\` の側だと書いています。\`half updo\` は、こめかみの髪を後ろで一つにまとめ、残りを下ろす形です。左右に二つではありません。

ハーフツインは、日本語の呼び名です。ツーサイドアップと同じ絵を指す人もいれば、耳の高さの短い束に限る人もいます。生成の欄では、日本語を残さず \`two side up\` にします。\`twintails\` を正向に残すと、下ろすはずの後ろ髪が二本へ吸い込まれます。ツーサイドアップの日は、\`twintails\` を正向から外します。

| 呼び方 | 英語 | 後ろの髪 |
|---|---|---|
| ツーサイドアップ / ハーフツイン | \`two side up\` | 下ろしたまま |
| ツインテール | \`twintails\` | 二本の中。下ろした髪は残らない |
| ハーフアップ | \`half updo\` | 後ろで一つ。左右の束ではない |

**耳の高さのハーフツイン**

\`\`\`
1 adult woman, adult, long hair, two side up,
knots at ear height, brown hair, white blouse,
upper body, from front, looking at viewer, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, ponytail, half updo
\`\`\`

knots at ear height は自然な英語です。公式タグとしては断定しません。

**ゆる巻きロングの大人ツーサイドアップ**

\`\`\`
1 adult woman, adult, long hair, wavy hair, two side up,
small tufts, black hair, cardigan, long skirt,
upper body, from front, looking at viewer, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, ponytail, half updo, short hair
\`\`\`

**後ろ姿から見せるツーサイドアップ**

\`\`\`
1 adult woman, adult, long hair, two side up,
from behind, black hair, coat, long skirt,
upper body, simple background, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, ponytail, half updo, facing viewer
\`\`\`

後ろ姿では結びが見えにくいことがあります。形が正面で三枚そろってから、後ろへ一度だけ回します。`,
      },
      {
        title: 'ツーサイドアップは、上の一部だけを左右で結ぶ',
        content: `「ツーサイドアップ プロンプト」「ツーサイドアップ 英語」「プロンプト ツーサイドアップ」で欲しいのは、左右の上だけを小さな束にし、残りの髪は下ろしたままの髪型です。全部の髪を左右二本に結ぶツインテールとは違います。検索の短い説明は、タグを一行で終えます。結び目の高さ、残す髪の長さ、ツインテールに寄ったときの直しは、そこにはありません。

英語は \`two side up\` です。片側だけを結ぶなら \`one side up\` と書きます。両方を同じ強さにすると、結び目が三箇所になるか、片方が消えます。今日は左右か、片側か、を一つに決めてください。\`half twin\` や half twin tail は自然な英語として試せますが、公式タグとしては断定しません。モデルによって効き方が違います。通らないときは \`two side up\` に戻します。

検索の上位は、この英語を一行で置き、作例を一枚見せて終わります。上の一部を左右で結び、残りは下ろす、という定義は共通です。そこから先、結び目を耳より上にするのか頭頂へ寄せるのか、残りの髪を肩で止めるのか腰まで残すのか、全部が二本になったときにどの語を消すのか、は書かれていません。このページはその差です。髪を全部左右に分けたい日は、ここの語を持っていかず、ツインテールのページを開きます。後ろの一つに上半分をまとめたい日は、ハーフアップのページです。片側だけを高く結んで残りを下ろす日は、\`one side up\` のファイルを別名で作り、左右のファイルへ混ぜません。

結ぶ毛の量は、見た目で「小さな束が左右にあり、その下に長い髪が続いている」ことです。束が太く、下に続く髪が無い枚は、名前がツーサイドアップでも中身はツインテールです。その枚は採用せず、負向の確認へ回します。逆に、束が細すぎて結んでいないように見える枚は、リボンかシュシュを一つ足してから、もう一度だけ出します。飾りを三つつける前に、束が見えるかを無地の背景で確認してください。

このページは、上の一部を結ぶ形だけを担当します。全部を二本にする書き方は [ツインテールプロンプト](/guides/twintail-prompt-guide)、後ろで一つに上半分をまとめる書き方は [ハーフアップのプロンプト](/guides/half-up-hair-prompt-guide)、髪型の入口は [髪型プロンプト](/guides/hairstyle-prompt-guide) です。役割は一行で分けます。入口のページは長さも結びも見渡す表、ツインテールのページは二本の束、このページは小さな左右の結びと、下ろした残りの髪です。

人は成人です。\`1 adult woman\` から書き、\`adult\` を残します。服はブラウス、カーディガン、ニット、ジャケット、長いスカート、シャツのように、閉じた大人の服です。実在の人物、作者名、作品名は書きません。

2026年12月時点の書き方です。仕様は変わることがあります。\`two side up\` は、長さの語の直後、人数に近い位置へ置きます。後ろに回すと、色と服だけが残って、結び目が消えます。`,
      },
      {
        title: 'ツインテール、ハーフツイン、ハーフアップとの違い',
        content: `呼び方は、絵の部位で分けます。名前が似ていても、結ぶ量と、結び目の数が違います。同じ強さで二つを残すと、結び目が二重になります。

| 呼び方 | 英語 | 結ぶ量 | 下ろす髪 |
|---|---|---|---|
| ツーサイドアップ | \`two side up\` | 左右の上の一部 | 残る |
| 片側だけ | \`one side up\` | 片方の上だけ | 残る |
| ツインテール | \`twintails\` | 左右の髪のほとんど | ほとんど残らない |
| 短いツインテール | \`short twintails\` | 全部を短い二本に | 下ろしたロングは無い |
| ハーフツイン | 呼び方が揺れる | 上の一部、という人もいる | 同じ絵を指すこともある |
| ハーフアップ | \`half updo\` | 後ろで一つ | 下半分を下ろす |

ハーフツインは、日本語の呼び名です。ツーサイドアップと同じ、左右の上だけを結んで残りを下ろす絵を指す人もいます。耳の高さの短い束、と限って使う人もいます。呼び方が揺れるので、このページでは絵の方を優先します。左右に二つ、上だけ、残りは下ろす、なら \`two side up\` です。全部が二本の束なら [ツインテールプロンプト](/guides/twintail-prompt-guide) の \`twintails\` です。後ろの一つに上半分をまとめるなら [ハーフアップのプロンプト](/guides/half-up-hair-prompt-guide) の \`half updo\` です。\`half updo\` を \`two side up\` と同時に強くすると、後ろの一つと、左右の二つが両方出ます。

\`short twintails\` は、結んだ先が短いだけで、髪の大部分は二本の中に入っています。ツーサイドアップの「短い束」とは違います。束が短くても、肩から下に下ろした髪が残るなら、\`two side up\` と長さの語です。\`short twintails\` は正向から外します。

一本に結ぶ高さの全体は [ポニーテールのプロンプト](/guides/ponytail-prompt-guide) です。このページの結びは左右なので、\`ponytail\` が残っていると後頭部に三つ目の結びができます。

見分けは、下ろした髪の量で行います。肩から下に、結んでいない髪が面として残っていればツーサイドアップです。左右の束しか無く、うしろが空ならツインテールです。うしろの高い位置に結びが一つで、左右に小さな束が無いならハーフアップです。三つを並べた比較がほしいときは、ファイルを三つに分け、顔と服と色を固定します。一つの文に三つの髪型を書くと、結び目が平均の位置で止まり、どれとも違う形になります。

短いツインテールとの差も、残りの髪です。\`short twintails\` は二本の先が短いだけで、髪のほとんどがその二本に入っています。ツーサイドアップで束だけが短いときは、束の下に別の髪が続いています。束が短いからといって \`short twintails\` を足すと、続いている髪が消えます。ハーフツインという日本語を、英語の欄へそのまま残さないでください。呼び方が揺れる語を正向に置くと、モデルは二本の束の方へ寄ることがあります。絵の指定は \`two side up\` に固定し、日本語の呼び名はメモに残します。`,
      },
      {
        title: '結び目の高さと、残す髪の長さ',
        content: `結び目の位置は一つです。高い、頭頂の近く、小さな束、のどれかにします。高いと耳より上、頭頂の近くはそれより内側、小さな束は結ぶ毛量を少なくする、です。三つを同じ強さにすると、頭の横に結びが何個もできます。

残す髪の長さも一つです。長い、中間、短い、ボブ、です。\`long hair\` は肩を越えて残る髪、medium hair は鎖骨から肩のあたり、\`short hair\` はそれより短い残り、\`bob cut\` は残りの毛先が内へ揃う形、とこのページでは読みます。公式タグとしては、長さの境界を断定しません。モデルによって、\`long hair\` だけで腰まで伸びることがあります。伸びすぎる日は、hair past the shoulders と自然な英語を一つ足し、\`long hair\` を消して比べます。

直毛か波かも一つです。\`straight hair\` と \`wavy hair\` を同じ強さにすると、毛先が中間で止まり、結び目の形もぼけます。今日の質感は一つ、と決めてから長さを足してください。

長さの確認は、三枚に分けます。一枚目は \`long hair\` だけ、二枚目は medium hair と hair past the shoulders、三枚目は \`bob cut\` です。三枚で結び目の高さが同じなら、長さの語は残りの髪だけを動かしています。高さが一緒に変わる枚は、長さの語が結びの位置まで引っ張っています。そのときは長さを人数の近く、\`two side up\` の前へ移し、高さの語は動かしません。腰まで伸びる日は、very long hair を負向に一つ入れ、正向の長さは \`long hair\` のままにします。正向に very long hair を足すと、束まで長くなって、上だけの結びではなくなります。

波を足す日は、直毛のファイルを複製してから \`wavy hair\` に置き換えます。元のファイルを上書きすると、次の直毛の実験に波が残ります。波が強すぎて結び目が隠れるときは、\`wavy hair\` を弱めるか外し、毛先だけがゆるい、と自然な英語を一度だけ書きます。頭全体を巻く語は、このページでは使いません。巻きたい日は、結びのページを閉じ、質感の実験を別名で行います。

**高い位置の小さな束。長い直毛**

\`\`\`
1 adult woman, adult, long hair, straight hair, two side up,
high side knots, small tufts, black hair, hair ribbon,
white blouse, upper body, from front, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, ponytail, half updo, short hair
\`\`\`

**頭頂の近く。残りの髪は肩の下**

\`\`\`
1 adult woman, adult, medium hair, hair past the shoulders,
two side up, knots near the crown, brown hair,
knit sweater, upper body, from front, looking at viewer,
simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, very long hair, ponytail, half updo
\`\`\`

**残りの毛先がボブ。波**

\`\`\`
1 adult woman, adult, bob cut, wavy hair, two side up,
small tufts, black hair, cardigan, upper body,
from front, looking at viewer, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, long hair, ponytail, half updo
\`\`\`

高い結びが耳の位置まで落ちるときは、high side knots を長さの直後へ移し、\`low twintails\` が正向に残っていないかを見ます。残っていれば消します。小さな束が、全部の髪を吸い込むときは、\`long hair\` を人数の近くへ戻し、負向に twintails を残します。ボブの日に \`long hair\` を残すと、毛先が二重になります。`,
      },
      {
        title: 'リボン、シュシュ、ヘアクリップ',
        content: `飾りは一つです。リボン、シュシュ、ヘアクリップ、のどれかにします。飾りの種類の全体は [髪飾りのプロンプト](/guides/hair-accessory-prompt-guide) です。このページでは、左右の結び目に一つ付くところまでです。

\`hair ribbon\` は帯、\`scrunchie\` は布を寄せた輪、\`hairclip\` は挟む金具です。三つを同じ強さにすると、結び目の上に飾りが層になります。色は髪の色と一つだけ違えてください。同じ色だと、飾りが髪に溶けて、結んでいることが見えなくなります。

左右で別の飾りにしないでください。片方だけリボン、もう片方はクリップ、を同じ強さにすると、結び目の高さも左右でずれます。揃える日は、飾りを一つ、色を一つ、です。

**リボン。左右同じ**

\`\`\`
1 adult woman, adult, long hair, straight hair, two side up,
black hair, hair ribbon, white blouse, cardigan,
upper body, from front, looking at viewer, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, ponytail, half updo, hair bow, scrunchie
\`\`\`

**シュシュ。中間の長さ**

\`\`\`
1 adult woman, adult, medium hair, two side up, brown hair,
scrunchie, knit sweater, upper body, from front,
looking at viewer, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, ponytail, half updo, hair ribbon
\`\`\`

リボンが大きな蝶になるときは、\`hair bow\` が残っていないかを見ます。帯だけでよい日は bow を消し、\`hair ribbon\` だけにします。クリップが顔の横に落ちるときは、on the side knots と自然な英語で結び目の上、と一度だけ書きます。顔の横、と書くと、前髪のピンになって、結び目は空になります。`,
      },
      {
        title: '髪色と、前髪',
        content: `色は、結びの形が三枚そろってから一つ差し替えます。黒は [黒髪のプロンプト](/guides/black-hair-prompt-guide)、金は [金髪のプロンプト](/guides/blonde-hair-prompt-guide)、ほかの色と筋は [髪色プロンプト](/guides/hair-color-prompt-guide) です。このページの基準は \`black hair\` です。色を変えた日に長さが動いたら、その枚は捨てます。

前髪は一つです。形の全体は [前髪プロンプト](/guides/bangs-prompt-guide) です。このページでは、ぱっつんか、横に流すか、を結びと同時に強くしない、ところまでです。\`blunt bangs\` と side-swept bangs を両方残すと、眉の上で前髪が二枚になります。

前髪を足す日は、\`two side up\` と長さを固定した複製を使います。元のファイルへ直接書き込むと、前髪の語が、結びをまだ決めていない枚へ逆流します。

**黒髪。ぱっつん。長い直毛**

\`\`\`
1 adult woman, adult, long hair, straight hair, two side up,
black hair, blunt bangs, hair ribbon, white blouse,
upper body, from front, looking at viewer, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, ponytail, half updo, side-swept bangs
\`\`\`

**茶色。前髪は横へ**

\`\`\`
1 adult woman, adult, long hair, two side up, brown hair,
side-swept bangs, scrunchie, cardigan, upper body,
from front, looking at viewer, simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, ponytail, half updo, blunt bangs
\`\`\`

前髪が結び目に吸い込まれるときは、前髪の行を \`two side up\` の直前へ移します。移しても眉までしか残らないときは、重みを 1.2 まで一つだけ上げ、結びの語は動かしません。色が服へにじむときは、髪の色を人数の近くへ戻し、服の色は無地の一つに減らします。`,
      },
      {
        title: '大人の服と、アニメと実写',
        content: `ツーサイドアップは、結びが小さいと幼く見えることがあります。成人の指定と、閉じた服で年齢感を固定します。オフィスではジャケットとブラウス、街のファッションではコートかカーディガン、です。今日の服は一組です。

アニメは \`anime style\`、実写は photorealistic を一つです。両方を同じ強さにすると、顔の半分だけが別の媒体になります。実写の日は、毛の一本を盛るより、結びの位置と残りの長さを先に固定します。アニメの日は、線の太さを足す前に、左右の結びが同高さかを見ます。

| 場面 | 足す語 | 服 |
|---|---|---|
| オフィス | office, soft daylight | ブラウスとジャケット |
| 街 | city street, daytime | コートかカーディガン |
| アニメ | \`anime style\` | 無地のブラウス |
| 実写 | photorealistic | 自然な英語。無地のニット |

**オフィス。ジャケット**

\`\`\`
1 adult woman, adult, long hair, straight hair, two side up,
black hair, small tufts, hairclip, white blouse, jacket,
office, upper body, from front, looking at viewer, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, ponytail, half updo, short hair
\`\`\`

**実写。街**

\`\`\`
1 adult woman, adult, photorealistic, long hair, wavy hair,
two side up, brown hair, scrunchie, coat, city street,
upper body, from front, looking at viewer, daytime
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, ponytail, half updo, anime, illustration
\`\`\`

**アニメ。高い小さな束**

\`\`\`
1 adult woman, adult, anime style, long hair, two side up,
high side knots, small tufts, black hair, hair ribbon,
white blouse, upper body, from front, looking at viewer,
simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, ponytail, half updo, photorealistic
\`\`\`

媒体を変えた日に結びの高さが動いたら、その枚は媒体の成功例にしません。\`anime style\` を消して、無地の基準へ戻してから、高さが元の位置にあるかを見てください。戻ってから、媒体の語を一つだけ足します。

大人の見え方は、服と、結びの小ささで作ります。ジャケットの肩線が見える上半身、街ならコートの襟、です。年齢を下げる服や、集団の場面は入れません。オフィスの日に街の背景を残すと、窓の外の看板と、室内の照明が平均になります。場面は一つ、とファイル名に書いてから生成します。実写で髪がプラスチックのように光るときは、質感を \`straight hair\` か \`wavy hair\` の一方に戻し、ツヤの語は足しません。アニメで左右の束の高さが毎回折れるときは、\`from front\` を人数の近くへ移し、斜めの語を消します。斜めは、正面で高さが揃った複製だけで試します。`,
      },
      {
        title: 'ツインテールに寄るとき',
        content: `崩れは三つです。全部がツインテールになる、後ろから見ると結び目が消える、左右の束の大きさが違う、です。

ツインテールに寄るときは、正向の \`twintails\` を消し、負向に twintails を入れます。\`long hair\` と、hair down below the knots という自然な英語を残して、結んだ毛は上だけ、下ろした髪が主体、と読み分けます。\`short twintails\` が残っていると、残りの髪が二本の中へ吸い込まれます。ハーフアップの \`half updo\` も、この日は消します。

後ろ姿で結び目が消えるのは、カメラが真後ろで、束が頭のシルエットに隠れるときです。確認は \`from front\` か、少し斜め、に戻します。真後ろで飾りだけを見せたい日は、形が正面で三枚そろってから、斜めへ一度だけ回します。真後ろを先にすると、下ろした髪だけが残ります。

左右の束が非対称になるときは、symmetric side knots と自然な英語を一つ足し、\`uneven twintails\` が正向に残っていないかを見ます。残っていれば消します。片方だけ高い枚は、high の語を両方にかかっていないことが多いです。high side knots を \`two side up\` の直後へ移し、片側だけの \`one side up\` は消します。

**残りの髪を下ろしたまま**

\`\`\`
1 adult woman, adult, long hair, hair down below the knots,
straight hair, two side up, small tufts, black hair,
white blouse, upper body, from front, looking at viewer,
simple background
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
twintails, short twintails, ponytail, half updo, one side up
\`\`\`

非対称を直す日は、前髪と色を動かしません。三つを同じ日に直すと、左右が揃った原因が残りません。揃った枚の、変えた語だけを次のファイル名に残してください。

直す順番は、正向から消す、負向に一つ足す、長さを前へ戻す、です。\`twintails\` が正向に残ったまま負向にも入れると、正向が勝って二本のままになることがあります。先に正向から消し、それでも二本なら負向へ足します。長さが肩で止まるときは、\`long hair\` が服の説明のうしろへ落ちていないかを見ます。落ちていれば、\`two side up\` の直前へ戻します。戻しても腰まで伸びるときは、very long hair を負向に一つだけ足し、結びの高さは動かしません。

後ろから結びが見えない枚を、重みで押さないでください。1.3 より上で頭の形が伸びることがあります。正面に戻し、斜めを一度だけ試して、まだ見えなければ飾りを一つ足します。飾りが顔の横に落ちた枚は、結びの失敗ではなく、飾りの位置の失敗です。on the side knots を足す前に、飾りの種類が一つだけかを数えます。リボンとシュシュが両方残っていると、位置の文は平均の場所へ付きます。`,
      },
      {
        title: 'ChatGPT・Geminiで、自分の写真の髪だけを変える',
        content: `ChatGPT や Gemini では、タグを貼らず、結ぶ場所、残す長さ、飾り、を文にします。自分の写真を渡すときは、顔、肌、表情、背景を変えず、髪だけを変える、と先頭に書きます。他人の写真は使いません。結果はイメージ確認です。実際の髪質や、結んだあとの量は、写真と違うことがあります。2026年12月時点の頼み方です。仕様は変わることがあります。

**髪だけをツーサイドアップに。文章**

\`\`\`
この写真の成人の本人の顔、肌、表情、背景はそのまま。
髪だけを変える。左右の上の一部を小さな束で結び、
残りの長い髪は下ろしたまま。結び目は耳より上。
細いリボン。直毛。ツインテールにはしない。
\`\`\`

**比べる文章**

\`\`\`
成人の女性。顔は同じまま。
左はツーサイドアップで残りを下ろし、右は普通のツインテール。
どちらも黒い直毛、白いブラウス、無地の背景。
服と年齢は変えない。文字は入れない。
\`\`\`

文章でツインテールに寄るときは、「上の一部だけ」「残りの髪は下ろす」を文の前半に残し、二本にまとめる、という語を消します。Stable Diffusion に戻すときは、\`two side up\` と \`long hair\` に翻訳し、自然文は消して、負向に twintails を残します。`,
      },
    ],
    faq: [
      {
        q: 'ツーサイドアップの英語は何ですか',
        a: 'two side up です。片側だけは one side up です。half twin は自然な英語として試せますが、公式タグとしては断定しません。通らないときは two side up に戻してください。',
      },
      {
        q: 'ツインテールと何が違いますか',
        a: 'ツインテールは左右の髪のほとんどを二本にします。ツーサイドアップは上の一部だけを結び、残りは下ろします。両方を同じ強さにすると、結び目が二重になります。',
      },
      {
        q: 'ハーフツインとは同じですか',
        a: '呼び方が揺れます。左右の上だけを結んで残りを下ろす絵を、ハーフツインと呼ぶ人もいます。耳の高さの短い束に限る人もいます。絵にしたい方を、two side up か twintails の一方で書いてください。',
      },
      {
        q: 'ハーフアップと同時に書けますか',
        a: '同時に強くしないでください。half updo は後ろで一つ、two side up は左右に二つです。両方残すと、結び目が三箇所になります。',
      },
      {
        q: '普通のツインテールになります',
        a: '正向から twintails を消し、負向に残します。long hair と、結んだ下は下ろす、という文を人数の近くへ置いてください。short twintails が残っていると、残りの髪が二本に吸い込まれます。',
      },
      {
        q: '自分の写真で試すと顔が変わります',
        a: '顔、肌、表情、背景は変えない、髪だけ、を文の先頭に書きます。結果はイメージ確認です。実際の髪質とは違うことがあります。他人の写真は使いません。',
      },
      {
        q: 'ハーフツインは英語のプロンプトで何と書きますか？',
        a: 'two side up です。2026年12月時点の wiki では、ハーフツインは two side up の別名です。half twin は自然な英語として試せますが、通らないときは two side up に戻してください。',
      },
      {
        q: 'two side up と twintails の違いは何ですか？',
        a: 'two side up は左右で結んでも、後ろの髪は下ろしたままです。twintails は髪のほとんどを二本に入れます。ツーサイドアップの日は twintails を正向から外してください。',
      },
    ],
  },
}
