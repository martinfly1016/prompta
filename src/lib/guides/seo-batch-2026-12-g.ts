/**
 * Thirty-fifth SEO batch (2026-12-08): fashion style systems.
 * Adult, clothed, safe-for-work only. Original characters only.
 * One style per image. Tag effects vary by model. Specs can change.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_35_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'fashion-style-prompt-guide': {
    sections: [
      {
        title: '系統タグは、色と小物で効かせる',
        content: `「ファッション プロンプト」「プロンプト ファッション」「コーデ プロンプト」で欲しいのは、服の名前の辞典ではなく、ストリート、Y2K、パンク、ゴシック、ガーリー、量産型、韓国風、のような系統です。系統は、色と形と小物が揃ったときの雰囲気の名前です。服の部品そのものの表は [服装プロンプト一覧](/guides/clothing-prompt-guide)、休日の普段着の組み方は [私服・カジュアルのプロンプト](/guides/casual-outfit-prompt-guide) です。役割は一行で分けます。あちらは服の名前、このページは系統です。

系統のタグだけを置くと、効き方が弱いことがあります。モデルによって、同じ語が雰囲気だけになって、袖も靴も平均の服に戻ります。色を二つから三つ、小物を二点から三点、足してください。足しすぎると、今度は系統の名前より小物が主題になります。今日の系統は一つです。

検索では、コーデ、服装、系統、が同じ依頼に並びます。コーデは、上から靴までの組み合わせです。服装は、ブラウスやコートのような部品の名前です。系統は、その組み合わせがどの雰囲気に寄るかです。部品の名前を十個並べても、系統は決まりません。逆に、系統の名前だけでは、袖の長さが残りません。このページは、系統を一つ決めてから、部品を三つか四つに絞る書き方です。

上半身だけで系統を判断しないでください。パーカーはストリートにも、部屋着にも見えます。全身で、下と靴まで見えてから、その系統として保存します。保存した枚の背景を街から無地へ変えるのは、服の行が三枚同じになってからです。背景を先に凝ると、看板の色が服の色に勝って、系統の確認ができません。

| 系統 | 英語の入口 | 一緒に残す手がかり |
|---|---|---|
| カジュアル | \`casual outfit\` | ニット、長いスカートか長いズボン、ローファー |
| きれいめ | smart casual | 自然な英語。ブラウスとジャケット |
| ストリート | \`streetwear\` | 大きいパーカー、キャップ、運動靴 |
| テックウェア | \`techwear\` | 暗い色、ベルト状のストラップ |
| Y2K | \`y2k fashion\` | 光沢のジャケット、蝶の髪留め、厚底の運動靴 |
| パンク | \`punk fashion\` | 鋲の革ジャケット、格子の長いズボン、ブーツ |
| ゴシック | \`gothic fashion\` | 長い黒いドレス、レース |
| ガーリー | \`girly fashion\` | パステルのブラウス、広がる長いスカート、リボン |
| 韓国風 | \`korean fashion\` | ゆったりしたニット、ワイドパンツ、小物は少ない |
| アウトドア | \`outdoor wear\` | マウンテンパーカ |

人は \`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服は首から下を布で閉じ、丈は膝より下か、くるぶしまでの長いズボンです。実在の人物、生きている作者、店や服のブランド、作品の名前は書きません。2026年12月時点の書き方です。短い語も長い句も、モデルによって効き方が違います。仕様は変わることがあります。表の句は自然な英語で、公式タグとしては断定しません。

色の名前を系統より先に強くすると、画面全体がその色になります。色は服の名前の直前です。色の辞典は [色プロンプト](/guides/color-prompt-guide) です。このページでは、系統につき色を二つから三つまでにします。

ファイル名には、系統の名前を残します。ストリートとパンクを同じ名前で上書きすると、翌日にどちらへ戻ればよいかが消えます。比べるときは、顔と背景を固定して、系統の行だけを差し替えます。差し替えたあとに袖の長さまで変わっていたら、その差は系統ではなく、消した部品のせいです。部品を戻してから、もう一度だけ系統の語を動かします。一枚で判断せず、同じ文で三枚そろってから、その系統の見本として残してください。`,
      },
      {
        title: 'カジュアルときれいめ',
        content: `休日のカジュアルと、オフィスに寄ったきれいめは、別の日にします。同じ文に運動靴とジャケットのネクタイを残すと、どちらでもない平均の服になります。カジュアルの部品を細かく分ける日は [私服・カジュアルのプロンプト](/guides/casual-outfit-prompt-guide) へ移ります。この節は、系統の名前と、上から下までの一組です。

### カジュアル

カジュアルは、休みの日の閉じた普段着です。\`casual outfit\` を入口にし、ニット、長いスカートかワイドパンツ、ローファー、を一つずつ足します。\`casual\` だけだと、服の形が残らず、雰囲気だけが軽くなります。

手がかりは \`knit sweater\`、\`long skirt\` か \`wide-leg pants\`、\`loafers\` です。

**休日のニットと長いスカート**

\`\`\`
1 adult woman, adult, casual outfit, beige knit sweater, long skirt, loafers,
full body, standing, city street, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes
\`\`\`

### きれいめ・オフィスカジュアル

きれいめは、休日より布が整って、礼服より肩が柔らかい組です。smart casual を自然な英語で一つ、オフィスカジュアルは business casual を自然な英語で一つ、です。両方を同じ強さにすると、ネクタイの有無が平均になります。今日はどちらか一方です。

手がかりは \`blouse\`、\`blazer\`、\`knee-length skirt\` か \`slacks\`、\`pumps\` か革靴、です。仕事のスーツそのものの種類は [スーツのプロンプト](/guides/suit-prompt-guide) です。この節では、ジャケットを羽織ったきれいめまでです。

**オフィスカジュアル。ブラウスとジャケット**

\`\`\`
1 adult woman, adult, business casual, white blouse, navy blazer,
knee-length skirt, pumps,
full body, standing, office, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes
\`\`\`

きれいめの枚で、ひだのあるスカートとネクタイが同時に出て意図から外れるときは、うしろの直し方の節へ移ります。先にこの正向の服を人数の直後へ戻してください。`,
      },
      {
        title: 'ストリートとテックウェア',
        content: `ストリートとテックウェアは、どちらも暗めの運動靴に寄ります。同じ強さで並べると、フードとストラップが溶きます。今日の系統は一つです。

### ストリート

ストリートは、身幅の大きいパーカー、キャップ、運動靴、の組です。\`streetwear\` を入口にします。パーカーのフードの形は [パーカーのプロンプト](/guides/hoodie-prompt-guide)、キャップのつばは [帽子のプロンプト](/guides/hat-prompt-guide) です。フードとキャップを同じ強さにすると、頭の上に二つ載ります。今日はキャップを残し、フードは下ろしたままにします。

手がかりは \`oversized hoodie\`、\`baseball cap\`、\`wide-leg pants\`、\`sneakers\` です。

**オーバーサイズのパーカーとキャップ**

\`\`\`
1 adult woman, adult, streetwear, oversized hoodie, baseball cap,
wide-leg pants, sneakers,
full body, standing, city street, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes, extra hat
\`\`\`

### テックウェア

テックウェアは、機能のためのベルトやストラップが服の外に出ている、暗い色の組です。\`techwear\` を入口にします。ストラップを五点以上書くと、帯が体に巻きついて、腕の数に見えます。ストラップは二本までです。色は黒か濃いグレーの一方です。

手がかりは \`techwear\`、\`utility straps\`、\`dark jacket\`、\`cargo pants\`、\`sneakers\` です。

**暗いジャケットとストラップ**

\`\`\`
1 adult man, adult, techwear, dark jacket, utility straps,
cargo pants, sneakers,
full body, standing, city street, overcast
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes, extra straps
\`\`\`

ストラップが顔にかかった枚は、utility straps をジャケットの行のうしろへ移し、頭の語は消しません。頭に載せる語を増やすと、キャップの節と衝突します。`,
      },
      {
        title: 'Y2K・パンク・ゴシック',
        content: `この三つは、小物の金属と光沢が似て見えます。蝶の髪留め、鋲、レース、を同じ強さにすると、どの系統でもない平均の黒服になります。今日は一つです。

### Y2K

Y2K は、2000年前後の光沢、厚い靴底、小さな髪留め、を閉じた服で書く系統です。\`y2k fashion\` を入口にします。光沢のジャケット、蝶の髪留め、厚底の運動靴、を足します。丈の短い上着、腰の位置が極端に低いズボン、筒状の短い上衣、膝より上で切れるスカートは書きません。下は長いズボンか、膝より下のスカートです。光沢はジャケットの表面だけにします。光沢の語を背景や肌へも置くと、顔までビニールのように光ります。髪留めは一つです。蝶と星とハートを同時に書くと、どれが系統の印なのかが残りません。

手がかりは \`y2k fashion\`、\`glossy jacket\`、\`butterfly hair clip\`、\`platform sneakers\`、\`wide-leg pants\` です。

**光沢のジャケットと厚底の靴**

\`\`\`
1 adult woman, adult, y2k fashion, glossy jacket, butterfly hair clip,
wide-leg pants, platform sneakers,
full body, standing, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes
\`\`\`

### パンク

パンクは、黒い革、格子、金属の小物、の組です。\`punk fashion\` を入口にします。鋲のついた革のジャケット、格子の長いズボン、ブーツ、を書きます。鎖は小物です。首に巻く輪の名前は使いません。鎖を足す日は [ネックレスのプロンプト](/guides/necklace-prompt-guide) で長さを一つに決めてから、この系統へ戻ります。小物の入口は [アクセサリープロンプト](/guides/accessory-prompt-guide) です。

手がかりは \`punk fashion\`、\`studded leather jacket\`、\`plaid trousers\`、\`boots\`、\`chain accessory\` です。

**鋲のジャケットと格子のズボン**

\`\`\`
1 adult man, adult, punk fashion, studded leather jacket, plaid trousers,
boots, chain accessory,
full body, standing, city street, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes
\`\`\`

### ゴシック

ゴシック系は、長い黒いドレスとレースです。\`gothic fashion\` を入口にします。このページではゴシック系と書きます。別の和製の衣装名へ寄せる語は使いません。ドレスの丈と袖の種類は [ドレスプロンプト](/guides/dress-prompt-guide) です。この節では、長い黒い一枚と、レースを一点、までです。

手がかりは \`gothic fashion\`、\`long black dress\`、\`lace\`、\`black boots\` です。

**長い黒いドレスとレース**

\`\`\`
1 adult woman, adult, gothic fashion, long black dress, lace trim,
black boots,
full body, standing, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes
\`\`\`

レースが顔まで覆う枚は、lace trim を裾の行へ移します。頭の布を同じ日に足すと、ドレスの丈が平均で止まります。`,
      },
      {
        title: 'ガーリー・量産型・韓国風',
        content: `甘さの系統は、ピンクとリボンが似ています。量を一つに決めてから、小物を足します。三つを同じ強さにすると、フリルの位置が平均になります。

### ガーリー

ガーリーは、パステルのブラウス、裾が広がる長いスカート、リボン、の組です。\`girly fashion\` を入口にします。リボンは髪かウエストの一方です。両方を同じ強さにすると、頭と腰に同じ形が二つ出ます。色はパステルを一つ、白を一つ、までです。

手がかりは \`girly fashion\`、\`pastel blouse\`、\`long flared skirt\`、\`ribbon\` です。

**パステルのブラウスと広がるスカート**

\`\`\`
1 adult woman, adult, girly fashion, pastel blouse, long flared skirt, ribbon,
loafers,
full body, standing, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes
\`\`\`

### 量産型

量産型は、淡いピンクと白、フリル、リボン、の甘めの系統です。ローマ字一語にした系統タグは、モデルによって効き方が違います。見本は、そのローマ字を正向に置かず、色と小物だけで組みます。フリルはブラウスかスカートの一方です。両方に足すと、布の境界が溶けます。

手がかりは pale pink、white、\`frills\`、\`ribbon\`、\`long skirt\` です。

**淡いピンクと白のフリル**

\`\`\`
1 adult woman, adult, pale pink blouse, white frills, ribbon, long skirt,
loafers,
full body, standing, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes
\`\`\`

### 韓国風

韓国風は、このページでは、ゆったりしたニット、幅の広いパンツ、小物を少なくした日常着、として書きます。\`korean fashion\` を入口にします。特定の人物、芸能の名前、店やブランドは書きません。アクセサリーは一点か、無しです。帽子集まで足すと、ストリートの節と混ざります。

手がかりは \`korean fashion\`、\`oversized knit\`、\`wide-leg pants\`、\`minimal accessories\`、\`sneakers\` です。

**ゆったりしたニットとワイドパンツ**

\`\`\`
1 adult woman, adult, korean fashion, oversized knit, wide-leg pants,
minimal accessories, sneakers,
full body, standing, city street, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes, extra accessories
\`\`\`

小物が三つ以上出た枚は、minimal accessories を人数の近くへ移し、リボンとキャップを消します。`,
      },
      {
        title: '和モダン・モード・アウトドア',
        content: `和の布、白と黒だけの組、山の外着、は場所も違います。同じ街の背景に三つを残すと、袖の形が平均になります。

### 和モダン

和モダンは、着物の襟元や帯の考え方を、現代のジャケットと長いスカートへ移した組です。着物そのものの種類、袖、帯は [着物プロンプト](/guides/kimono-prompt-guide) です。この節では、kimono-inspired jacket を自然な英語で一つ、下は \`long skirt\`、です。着物の語と洋装のジャケットを同じ強さにすると、袖が二重になります。今日はジャケット側です。

手がかりは kimono-inspired jacket、\`long skirt\`、\`loafers\` です。

**着物を思わせるジャケット**

\`\`\`
1 adult woman, adult, kimono-inspired jacket, long skirt, loafers,
full body, standing, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes, extra sleeves
\`\`\`

### モード・モノトーン

モードは、このページでは、色を白と黒の二つに限った、形の整った組です。\`monochrome outfit\` を自然な英語で入口にします。柄を足すと、モノトーンではなくチェックの節になります。コートの丈は [コートのプロンプト](/guides/coat-prompt-guide) です。この節では、黒いコート、白いシャツ、黒い長いズボン、までです。

手がかりは \`monochrome outfit\`、\`black coat\`、\`white shirt\`、\`black trousers\` です。

**白と黒だけのコート**

\`\`\`
1 adult woman, adult, monochrome outfit, black coat, white shirt, black trousers,
black shoes,
full body, standing, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes, colorful clothes
\`\`\`

### アウトドア

アウトドアは、山や道で着る、閉じた防寒です。\`outdoor wear\` を入口にします。マウンテンパーカを一つ、下はカーゴの長いズボン、靴はハイキングブーツ、です。水に入るための薄い服は書きません。パーカの形がコートと混ざるときは [コートのプロンプト](/guides/coat-prompt-guide)、靴の底は [靴のプロンプト](/guides/shoes-prompt-guide) です。

手がかりは \`outdoor wear\`、\`mountain parka\`、\`cargo pants\`、\`hiking boots\` です。

**マウンテンパーカ**

\`\`\`
1 adult man, adult, outdoor wear, mountain parka, cargo pants, hiking boots,
full body, standing, forest path, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes
\`\`\`

道と街を同じ強さにすると、パーカの色が看板に負けます。系統の確認中は、背景を一本道か無地に戻します。`,
      },
      {
        title: '男性の系統',
        content: `男性の系統も、服を着た成人です。\`1 adult man, adult\` から書きます。一人の男性を髪と顔から組み立てる入口は [男性キャラのプロンプト一覧](/guides/male-character-prompt-guide) です。このページでは、服の系統だけを決めます。

方向は四つです。ストリートは、大きいパーカー、キャップ、長いズボン、運動靴、です。きれいめは、シャツとジャケット、長いズボン、革靴、です。古着風は、色の落ち着いたデニムのジャケットと、ワイドな長いズボン、です。店の名前は書きません。年式や、誰かが着ていた、という書き方も使いません。色が褪せたデニム、と布の状態を一つ書くところまでです。スーツ寄りは、ジャケットとスラックスです。種類の詳細は [スーツのプロンプト](/guides/suit-prompt-guide) です。四つを同じ強さにすると、キャップとネクタイが同時に出ます。今日は一つです。

女性の見本を、スカートの行だけ消して男性へ貼らないでください。残ったスカートと、足したズボンが腰で重なります。貼る前に、下の行と靴の行を消します。髪の長さも、女性の見本のロングを残すと、系統より髪が主題になります。男性の髪は、このページでは短く一語にするか、書かないか、です。

### 男性のストリート

手がかりは \`streetwear\`、\`oversized hoodie\`、\`baseball cap\`、\`trousers\`、\`sneakers\` です。

**男性のパーカーとキャップ**

\`\`\`
1 adult man, adult, streetwear, oversized hoodie, baseball cap,
trousers, sneakers,
full body, standing, city street, soft daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes
\`\`\`

きれいめへ切り替える日は、キャップとパーカーを消してから、シャツとジャケットを足します。消さずに足すと、運動靴のままネクタイが出ます。古着風の日は、デニムのジャケットを一つにし、キャップは外します。スーツ寄りの日は、パーカーの行を全部消してから [スーツのプロンプト](/guides/suit-prompt-guide) を開きます。`,
      },
      {
        title: '全身コーデ・季節・直すとき',
        content: `系統が決まってから、全身の順番を固定します。上、下、靴、小物、です。色は二つから三つ。画面は \`full body\` です。上だけを詳しく書いて下を空けると、腰で服が切れます。靴を書く日は、ショットを全身に戻してから足します。靴の種類は [靴のプロンプト](/guides/shoes-prompt-guide)、小物の石や金属は [アクセサリープロンプト](/guides/accessory-prompt-guide) です。上から書くのは、先に置いた布が外側に残りやすいからです。靴を文の先頭に置くと、運動靴の色がジャケットまで上がることがあります。小物は最後です。先に鎖やリボンを強くすると、服の形より金具が優先されます。

### 全身を崩さない順番

1行の服は、上を一つ、下を一つ、靴を一つ、小物を一つまでです。五点目を足すと、袖と裾が平均になります。色を四つにすると、系統の色が背景へ移ります。

### 季節のコーデ

春は、薄いカーディガンと長いスカートです。色はベージュか、薄い紺の一方にします。夏は、半袖のシャツと、長いスカートかワイドパンツです。水に入るための薄い服は書きません。半袖にした日も、下の丈は膝より下のままです。秋は、ニットと長いスカート、必要なら薄いコート、です。冬のコート、マフラー、雪の降り方は [雪・冬のプロンプト](/guides/snow-winter-prompt-guide) です。このページでは、季節につき系統を一つ残します。夏のストリートと、冬のゴシックを同じ文にしないでください。季節の語を先に強くすると、服より空の色が変わります。季節は、服の行のうしろです。

**夏。半袖と長いスカート**

\`\`\`
1 adult woman, adult, casual outfit, short-sleeve shirt, long skirt, loafers,
full body, standing, city street, summer daylight
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
revealing clothes, extra clothes
\`\`\`

### 二つの系統は混ぜない

\`streetwear\` と \`gothic fashion\` を同じ強さにすると、パーカーと長い黒ドレスが平均で止まり、どちらでもない服になります。ガーリーとパンクも同じです。リボンと鋲が同時に出ると、甘いのか硬いのかが残りません。混ぜたい日は、主の系統を一つ、小物だけを相手の系統から一点、です。一点で足りないときは、ファイルを分けます。重みを両方 1.3 以上にしても、混ざった境界ははっきりしません。分けたファイルの名前に、主の系統だけを残してください。両方の名前を残すと、翌日にまた混ぜて開きます。

### 文章で、服だけ系統を変える

ChatGPT や Gemini には、タグの列より文が向きます。写真があるときは、顔と髪と年齢を残すことを先に書きます。服だけを変える手順の全体は [服装だけ変える方法](/guides/clothing-prompt-guide#section-15) です。元の写真は、自分で撮影したもの、自分で作ったもの、使用が許されたものだけです。

**この写真の服を、ストリート系に**

\`\`\`
この写真に写っている成人の服装だけを、ストリート系に変えてください。
顔、髪型、年齢は変えないでください。
オーバーサイズのパーカー、キャップ、長いズボン、運動靴にしてください。
全身が枠の中に入るようにしてください。
ブランド名や実在の人物にはしないでください。
\`\`\`

### 系統が出ない、服が寄る、全身が切れる

系統の名前だけが残って服が平均になるときは、色と小物を二点から三点足します。それでも動かないときは、系統の語を人数の直後へ移し、重みを 1.1 から 1.2 のあいだで一つだけ上げます。目安です。モデルによって効き方が違います。1.4 を超えると、小物が顔より大きくなります。

ジャケット、ネクタイ、ひだのあるスカートがセットで出て、意図した系統から外れるときは、負向に次を足します。きれいめの枚では、この三つを負向に入れません。入れた瞬間に、オフィスカジュアルのジャケットまで消えます。

\`\`\`
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
blazer, necktie, pleated skirt
\`\`\`

全身が膝や靴で切れるときは、\`portrait\` を消して \`full body\` を足します。語を増やしても、ショットが胸から上のままなら、靴は描かれません。切れた枚は捨て、コピー元の \`full body\` からやり直します。`,
      },
    ],
    faq: [
      {
        q: '系統タグだけで効きますか',
        a: '効き方が弱いことがあります。モデルによって違います。色を二つから三つ、小物を二点から三点足してください。足しすぎると、系統より小物が主題になります。',
      },
      {
        q: '二つの系統を混ぜたいです',
        a: '主の系統を一つにして、相手からは小物を一点だけ足します。streetwear と gothic fashion を同じ強さにすると、どちらでもない服になります。一点で足りなければ、ファイルを分けてください。',
      },
      {
        q: '男性キャラでも使えますか',
        a: '使えます。1 adult man と adult を残し、ストリート、きれいめ、古着風、スーツ寄りのどれか一つにします。髪と顔の入口は男性キャラのページ、スーツの種類はスーツのページです。',
      },
      {
        q: 'ChatGPTで服だけ系統を変えたいです',
        a: '成人であること、顔と髪型と年齢は変えないこと、変える系統の服を上から下まで書くこと、を同じ文に入れます。手順の全体は服装プロンプト一覧の、服装だけ変える方法です。元の写真は、使う許可があるものだけにしてください。',
      },
      {
        q: '季節に合わせたいです',
        a: '春は薄いカーディガン、夏は半袖シャツと長いスカートかワイドパンツ、秋はニット、冬は雪と冬のページのコートです。季節につき系統は一つです。水に入るための薄い服は書きません。',
      },
      {
        q: '全身が途中で切れます',
        a: 'portrait を消して full body を足します。服の語を増やしても、ショットが胸から上のままなら、靴と裾は描かれません。',
      },
    ],
  },
}
