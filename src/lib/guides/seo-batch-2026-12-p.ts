/**
 * Forty-seventh SEO batch (2026-12-30): magic wands and staffs.
 * Adult, clothed, safe-for-work only. Original designs only.
 * Tag effects vary by model. Descriptive phrases are natural English.
 */

import { NEGATIVE_AGE, type GuideArticle } from './seo-batch-2026-10'

const NEGATIVE_BODY = 'bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature'

export const SEO_BATCH_47_GUIDE_CONTENT: Record<string, GuideArticle> = {
  'magic-wand-prompt-guide': {
    sections: [
      {
        title: '魔法の杖は英語で？— wand と staff と cane',
        content: `「魔法の杖 プロンプト」「杖 プロンプト」「魔法の杖 英語」で先に欲しいのは、短い杖と長い杖と、歩くための杖を、別の英語にすることです。詠唱の姿勢、属性の光、魔法陣の全体は [魔法のプロンプト一覧](/guides/magic-prompt-guide) です。光の筋や粒子の名前は [エフェクトのプロンプト](/guides/effect-prompt-guide) です。ローブや帽子の部品は [ファンタジー衣装プロンプト](/guides/fantasy-outfit-prompt-guide) です。手に物を持たせる一般の書き方は [物を持つ・手に持つプロンプト](/guides/holding-object-prompt-guide) です。マントとローブの形は [マント・ローブのプロンプト](/guides/robe-cape-prompt-guide) です。このページは、杖そのものの名前、デザイン、持ち方だけを担当します。

直接の答えです。短い魔法の杖は英語で \`wand\`、または \`magic wand\` です。長い魔法の杖は \`staff\`、または \`magic staff\` です。歩くための杖は \`cane\`、または \`walking stick\` です。三つを同じ強さにすると、手元の棒が短くなったり、先が地面に着いたりして、どれの杖か残りません。今日の一枚では、どれか一つだけを残します。

| 日本語 | まず書く英語 | 2026年12月時点 |
|---|---|---|
| 短い魔法の杖 | \`wand\` | よく使われる短い語。片手 |
| 魔法の杖（短い） | \`magic wand\` | よく使われる短い語。wand と同じ枚では片方だけ |
| 長い魔法の杖 | \`staff\` | よく使われる短い語。両手か、地面に立てる |
| 長い魔法の杖（説明） | magic staff | 自然な英語。公式タグとしては断定しない |
| 歩く杖 | \`cane\` | よく使われる短い語。魔法の光は足さない |
| 登山や旅の杖 | walking stick | 自然な英語。cane と同時に強くしない |

基本の型です。人数、\`adult\`、閉じたローブ、杖の名前を一つ、持ち方を一つ、構図、光、の順です。作品名、キャラクター名、特定の学校の杖は書きません。デザインは、このページのオリジナルだけです。

\`\`\`text
1 adult woman, adult, long robe, long sleeves,
holding a wooden wand in one hand,
standing, full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
staff, cane, extra wands, extra fingers
\`\`\`

人がいる枚は大人だけです。\`1 adult woman\` か \`1 adult man\` から書き、\`adult\` を残します。服は長いローブ、マント、長袖の服のように、閉じて丈のあるものです。杖だけの枚には人数を書きません。2026年12月時点の確認です。Danbooru 系でよく使われる短い語と、自然な英語は、表で分けます。同名の公式タグとしては断定しません。モデルによって効き方が違います。仕様は変わることがあります。

杖の長さを先に決めます。短い杖の日は \`staff\` を消し、長い杖の日は \`wand\` を消します。歩く杖の日は、魔法の光の語を全部外します。光を先に足すと、棒の長さより先が光って、wand と staff の差が見えなくなります。`,
      },
      {
        title: '杖のデザイン一覧',
        content: `デザインは一つです。木と水晶と宝石を同じ強さにすると、先の飾りが平均の塊になります。素材が三枚そろってから、色を一つ足します。表の長い句は自然な英語です。公式タグとしては断定しません。

| 日本語 | まず書く英語 | メモ |
|---|---|---|
| 木の短い杖 | wooden wand | 自然な英語。短い杖の基本 |
| 節のある枝の長い杖 | gnarled branch staff | 自然な英語。曲がった木 |
| 水晶の長い杖 | crystal staff | 自然な英語。先が透明 |
| 宝石を載せた長い杖 | gemstone-topped staff | 自然な英語。石は一つ |
| 星の先の短い杖 | star-tipped wand | 自然な英語。星は一つ |
| 金の装飾の長い杖 | ornate gold staff | 自然な英語。彫りは浅く |
| 月の形の長い杖 | moon-shaped staff | 自然な英語。三日月か満月を一つ |
| 花を飾った短い杖 | flower-decorated wand | 自然な英語。花は一輪か二輪 |
| 白い木の短い杖 | pale wooden wand | 自然な英語。色は木の直前 |
| 黒い木の長い杖 | dark wooden staff | 自然な英語。金属は足さない |
| 羽根を結んだ短い杖 | feather-tied wand | 自然な英語。羽根は一枚 |
| 蔦を巻いた長い杖 | vine-wrapped staff | 自然な英語。葉は少なめ |

**節のある枝の長い杖。成人の女性**

\`\`\`prompt
1 adult woman, adult, long robe, long sleeves,
holding a gnarled branch staff,
standing, full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
wand, crystal, extra staffs
\`\`\`

**星の先の短い杖。胸から上**

\`\`\`text
1 adult woman, adult, long robe, long sleeves,
holding a star-tipped wand in one hand,
upper body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
staff, extra stars, extra wands
\`\`\`

木の杖が金属に見えるときは、金属の色の語が残っています。gold や silver を消し、wooden を杖の直前へ戻します。水晶と宝石を同じ枚に残すと、先が二つの石になります。今日の石は一つです。花の杖で花が増えすぎるときは、花の数を書かず、flower-decorated wand だけに戻します。`,
      },
      {
        title: '属性別の魔法の杖',
        content: `属性は一つです。炎と氷と雷を同じ杖に書くと、先の光が三色の平均になります。杖のデザインが三枚そろってから、属性を一つ足します。光は杖の先か、杖のまわりの狭い範囲です。顔にはかけません。属性の詠唱そのものの一覧は [魔法のプロンプト一覧](/guides/magic-prompt-guide) です。この節は、杖に乗る属性だけです。

**炎の杖。成人の女性**

\`\`\`prompt
1 adult woman, adult, long robe, long sleeves,
holding a wooden staff, small flame at the staff tip,
standing, full body, simple background, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
ice, lightning, fire covering face, extra staffs
\`\`\`

**氷の杖。成人の男性**

\`\`\`text
1 adult man, adult, long robe, cloak,
holding a crystal staff, frost along the staff,
standing, full body, simple background, cool light
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
fire, extra crystals covering face, extra staffs
\`\`\`

**光の短い杖**

\`\`\`prompt
1 adult woman, adult, long robe, long sleeves,
holding a pale wooden wand, soft white glow at the wand tip,
upper body, simple background, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
dark aura, extra wands, glowing face
\`\`\`

**雷の長い杖**

\`\`\`text
1 adult man, adult, long robe, long sleeves,
holding a dark wooden staff, short bright spark near the staff tip,
standing, full body, simple background, no lightning in the sky
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
storm sky, extra staffs, fire
\`\`\`

**自然の杖。葉は少なめ**

\`\`\`prompt
1 adult woman, adult, long robe, long sleeves,
holding a vine-wrapped staff, a few green leaves on the staff,
standing, full body, forest edge, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
extra vines covering face, wand, extra staffs
\`\`\`

炎が服に燃え移って見えるときは、炎を杖の先だけに戻し、ローブの色を先に固定します。氷の結晶が画面の枠まで増えるときは、結晶の数を書かず、frost along the staff だけにします。雷の日に空の稲妻を足すと、光源が天候側へ移り、杖の先が見えなくなります。自然の杖で葉が顔まで伸びるときは、葉の語を杖のまわりに限定します。`,
      },
      {
        title: '杖を持つポーズ（成人）',
        content: `ポーズは一つです。持つ、掲げる、前へ向ける、振る、地面に立てる、を同じ強さにすると、腕が増えます。杖の長さとポーズを同時に変えないでください。持つ物の一般の書き方は [物を持つ・手に持つプロンプト](/guides/holding-object-prompt-guide) です。

| ポーズ | まず書く英語 | 手 |
|---|---|---|
| 持っている | holding a wand / holding a staff | 短い杖は片手、長い杖は両手か片手 |
| 高く掲げる | raising a staff | 自然な英語。長い杖向き |
| 前へ向ける | pointing a wand forward | 自然な英語。短い杖向き |
| 軽く振る | waving a wand | 自然な英語。動きは小さく |
| 地面に立てて立つ | standing with staff resting on the ground | 自然な英語。先は地面 |
| 成人の男性の魔法使い | adult male sorcerer holding a staff | 自然な英語。作品名は書かない |
| 胸の前で構える | holding a staff in front of the chest | 自然な英語。顔は隠さない |

**短い杖を持っている**

\`\`\`prompt
1 adult woman, adult, long robe, long sleeves,
holding a wooden wand in one hand,
standing, full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
staff, extra arms, extra wands
\`\`\`

**長い杖を高く掲げる**

\`\`\`text
1 adult woman, adult, long robe, cloak,
raising a crystal staff,
standing, full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
wand, extra staffs, extra arms
\`\`\`

**短い杖を前へ向ける**

\`\`\`prompt
1 adult woman, adult, long robe, long sleeves,
pointing a star-tipped wand forward,
upper body, simple background, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
staff, extra wands, extra fingers
\`\`\`

**短い杖を軽く振る**

\`\`\`text
1 adult woman, adult, long robe, long sleeves,
waving a wooden wand, small arc of light,
standing, full body, simple background
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
staff, extra wands, motion blur covering face
\`\`\`

**地面に杖を立てて立つ。成人の男性**

\`\`\`prompt
1 adult man, adult, long robe, cloak,
standing with staff resting on the ground,
full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
wand, cane, extra staffs
\`\`\`

**成人の男性の魔法使い。長い杖**

\`\`\`text
1 adult man, adult, long robe, long sleeves,
adult male sorcerer holding a gnarled branch staff,
standing, full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
wand, extra staffs, extra arms
\`\`\`

掲げる枚で杖が短くなるときは、\`wand\` が残っています。消して \`staff\` だけにします。前へ向ける枚で杖が顔を横切るときは、構図を胸から上に戻し、杖の先は画面の外へ出しすぎません。振る枚で腕が増えるときは、もう一方の手は空、とネガティブの extra arms を残します。地面に立てる枚が歩く杖に見えるときは、魔法のローブを残し、\`cane\` をネガティブに入れます。`,
      },
      {
        title: '杖だけのデザイン画',
        content: `杖だけの枚には、人を置きません。人数の語、手の語、ローブの語は消します。背景は無地か、ごく薄い単色です。デザインを見比べる日は、角度を一つに固定します。斜めと真横を同じ強さにすると、杖が二本に見えます。

**木の短い杖。人はいない**

\`\`\`prompt
wooden wand, simple design, centered,
plain light background, no humans, no hands, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, hand, hands, extra wands
\`\`\`

**水晶の長い杖。人はいない**

\`\`\`text
crystal staff, vertical, centered,
plain light background, no humans, no hands, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, hand, hands, extra staffs
\`\`\`

**月の形の長い杖。横から**

\`\`\`prompt
moon-shaped staff, side view, simple ornament,
plain light background, no humans, no hands, no text
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
person, people, wand, extra staffs
\`\`\`

手が残るときは、holding の語がどこかに残っていないかを見ます。残っていたら消します。杖が二本になるときは、wand と staff が両方残っています。今日の一本だけを残してください。背景に模様を足すと、杖の輪郭が模様に溶けます。デザイン画の日は、背景を無地に戻します。`,
      },
      {
        title: '杖が消える・手と溶けるときの直し方',
        content: `杖が消えるときは、杖の名前が文の後ろに埋もれています。人数と服の直後へ、\`wand\` か \`staff\` を一つ戻します。手と杖が溶けるときは、指の本数を正向に書かず、ネガティブの extra fingers と fused fingers を残します。指の一般の直し方は、手のページへ渡します。この節は、杖と手の境目だけです。

| 症状 | 先にやること | まだ残るとき |
|---|---|---|
| 杖が消える | 杖の名前を服の直後へ戻す | 構図を全身か胸から上に固定 |
| 杖が二本 | wand と staff の片方を消す | extra wands か extra staffs |
| 手が杖に溶ける | 持ち方を一つにする | ネガティブに fused fingers |
| 短い杖が長くなる | staff を消し wand を残す | ネガティブに staff |
| 歩く杖になる | cane と walking stick を消す | ローブを残し魔法の杖の名前を戻す |
| 光が顔を隠す | 光を杖の先だけに戻す | glowing face をネガティブへ |

**杖を戻す。短い杖**

\`\`\`text
1 adult woman, adult, long robe, long sleeves,
holding a wooden wand in one hand,
standing, full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`text
${NEGATIVE_BODY}, ${NEGATIVE_AGE},
staff, extra wands, fused fingers, extra fingers
\`\`\`

**ChatGPT・Gemini。杖だけを替える**

\`\`\`prompt
成人の女性が、長いローブを着て、木の短い杖を片手に持っています。顔と服はそのまま残し、杖だけを、先に小さな星が付いた短い杖に替えてください。adult。手と杖の境目は離してください。文字は入れないでください。
\`\`\`

**英語の自然文。杖だけのデザイン**

\`\`\`text
A single crystal staff standing vertically on a plain light background. No humans, no hands, no text, no logo.
\`\`\`

**ChatGPT・Gemini。手と杖を離す**

\`\`\`prompt
成人の男性が、長い杖を地面に立てて持っています。杖と手は別の形として描き、指は杖の柄を握るだけにしてください。adult。杖は一本だけ。文字は入れないでください。
\`\`\`

直す日は、杖の長さと、ポーズと、属性を同時に動かしません。今日直すのは一つです。通った文は、短い杖、長い杖、デザイン画、と名前を分けて保存します。`,
      },
    ],
    faq: [
      {
        q: '魔法の杖は英語で何と書きますか？',
        a: '短い杖は wand か magic wand、長い杖は staff か magic staff です。歩く杖は cane か walking stick です。三つを同じ強さにすると、長さが平均になります。今日の一枚では一つだけ残します。',
      },
      {
        q: 'wand と staff はどう使い分けますか？',
        a: '片手で持つ短い棒は wand、両手や地面に立てる長い棒は staff です。両方を残すと、杖が二本出たり、長さが中途半端になったりします。ネガティブに、使わない方の語を一つ残すと安定しやすいです。',
      },
      {
        q: '杖だけのデザイン画はどう書きますか？',
        a: '人数と手の語を書かず、杖のデザインと plain light background と no humans を置きます。ネガティブに person と hands を残します。背景の模様は、輪郭が決まってからにします。',
      },
      {
        q: '杖と手が溶けます',
        a: '持ち方を一つにし、指の本数は正向に書きません。ネガティブに extra fingers と fused fingers を残します。全身か胸から上に構図を固定し、もう一方の手は空にします。',
      },
      {
        q: '作品に出てくる杖の名前は書けますか？',
        a: '書きません。このページのデザインは、木、水晶、宝石、星、月、花、のように一般的な言葉だけです。特定の作品名や学校名では指定しません。',
      },
    ],
  },
}
