import Link from 'next/link'
import type { Metadata } from 'next'
import { SITE_CONFIG } from '@/lib/constants'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { HeightDifferenceMaker } from '@/components/tools/HeightDifferenceMaker'
import { NEGATIVE_AGE } from '@/lib/guides/seo-batch-2026-10'

const TOOL_TITLE = '身長差メーカー｜二人の身長差をシルエットで比較・AIプロンプト'
const NEGATIVE_LINE = `bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature, ${NEGATIVE_AGE}`

export const metadata: Metadata = {
  title: TOOL_TITLE,
  description:
    '二人の身長を入れると、同じ床のシルエットで頭の高さとセンチ差がすぐ見えます。登録不要、無料です。目線の向きは角度の目安として説明し、推しカップルや身長差イラスト用の英語プロンプトをコピーできます。PNGの保存ボタンはありません。',
  alternates: {
    canonical: `${SITE_CONFIG.url}/tools/height-difference-maker`,
  },
  openGraph: {
    title: TOOL_TITLE,
    description:
      '二人の身長を入れると、同じ床のシルエットで頭の高さとセンチ差がすぐ見えます。登録不要、無料です。英語プロンプトもコピーできます。',
    type: 'website',
    locale: 'ja_JP',
  },
}

const TOOL_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: '身長差メーカー',
  applicationCategory: 'DesignApplication',
  operatingSystem: 'Web',
  inLanguage: 'ja',
  url: `${SITE_CONFIG.url}/tools/height-difference-maker`,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'JPY',
  },
}

const FAQ = [
  {
    q: '身長差メーカーとは何ですか？',
    a: '推しキャラやオリキャラの身長・体格・関係性・ポーズを選ぶだけで、Stable Diffusion・Midjourney・ChatGPT画像生成向けの英語プロンプトを無料作成してコピペできるツールです。',
  },
  {
    q: '身長差プロンプトの作り方が分からなくても使えますか？',
    a: '使えます。身長、関係性、ポーズ、画風を選ぶだけで「height difference」「tall and short」「full body shot」など必要な要素を自動で組み立てます。詳しく調整したい場合は身長差プロンプト完全ガイドも参照してください。',
  },
  {
    q: '体格差ツールとしても使えますか？',
    a: 'はい。モードを「体格差」に切り替えると、身長だけでなく肩幅・筋肉量・体格差を強調するキーワードを自動で追加します。',
  },
  {
    q: '生成したプロンプトはどのAIで使えますか？',
    a: 'Stable Diffusion、NovelAI、Midjourney、DALL-E、ChatGPT画像生成で使えます。Stable Diffusionではネガティブプロンプトも併用すると身長差が崩れにくくなります。',
  },
  {
    q: 'ChatGPT画像生成用の身長差プロンプトも作れますか？',
    a: 'はい。出力形式を「ChatGPT」に切り替えると、身長差、体格差、ポーズ、全身構図を自然な英語指示に変換できます。DALL-E 系の画像生成にも流用できます。',
  },
  {
    q: '無料ですか？登録は必要ですか？',
    a: 'シルエットの比較と、英語プロンプトの作成は無料です。登録もログインも要りません。写真をアップロードして画像を生成する機能は身長差シミュレーター側にあり、ログインとポイントが必要です。このページのフォームはポイントを使いません。',
  },
  {
    q: '画像を保存できますか？',
    a: 'このページに、シルエットやプロンプトをPNGとして保存するボタンはありません。表示中の画面は、お使いの端末のスクリーンショットで残せます。写真から絵を作り、その結果を受け取る手順は身長差シミュレーターです。',
  },
  {
    q: '座った時の身長差は？',
    a: 'このページのシルエットは、立った二人を同じ床に置いた比較です。座ると、頭の高さの差は立ったときより小さく見えやすいです。フォームに座るポーズはありません。ページ内の「椅子に座る差」は、立ったセンチを残したままベンチに座らせる足し方です。座高は計算していません。',
  },
]

const FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

export default function HeightDifferenceMakerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(TOOL_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'AIツール', href: '/tools' },
            { name: '身長差メーカー', href: '/tools/height-difference-maker' },
          ]}
        />
      </div>

      <main className="bg-gray-50 border-t border-gray-100">
        <section className="py-8 lg:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-6">
              <p className="text-sm font-semibold text-sky-700 mb-2">無料・登録不要</p>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-3">
                身長差メーカー（体格差シミュレーション）
              </h1>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                二人の身長を入れると、同じ床のシルエットで頭の高さとセンチ差がすぐ見えます。
                その下で、推しカップルや身長差イラスト用の英語プロンプトを無料でコピーできます。登録は要りません。
              </p>
            </div>

            <HeightDifferenceMaker />
          </div>
        </section>

        <section className="py-8 bg-white border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3">身長差で、目線はどこに来る？</h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              上のシルエットは、二人の足元を同じ床に置き、身長のセンチだけを頭の高さに反映します。目の位置は顔の中に描かれています。差が大きくなるほど、低い側は見上げる角度が急になり、高い側は見下ろす角度が急になります。あご、胸、肩のどこに視線が当たるかは、このツールでは計算していません。センチ差と部位を対応させた表は置きません。
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              頭の線を見てから、プロンプトには the shorter adult looks up、the taller adult looks down gently のように、向きだけを書きます。肩幅を変えた並びや、写真からの生成は{' '}
              <Link href="/tools/height-difference-maker/simulate" className="text-sky-700 font-medium hover:underline">身長差シミュレーター</Link>
              です。シルエットで見るところまでは、あちらもログイン不要です。
            </p>
          </div>
        </section>

        <section className="py-8 bg-white border-t border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">身長差メーカーでできること</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              身長差メーカーは、身長差プロンプトをゼロから書く代わりに、身長・関係性・ポーズを選んでコピペ用の英語プロンプトを作る無料ツールです。
              「身長差メーカー」「身長差 AI」「身長差 メーカー AI」で探している場合は、まずここでベースを作り、必要に応じて下のガイドで細かく調整してください。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  title: '推しとの身長差 AI',
                  body: '推しカップル、OC ペア、夢絵風の身長差プロンプトを、身長 cm と外見特徴から作成します。',
                },
                {
                  title: '体格差ツール',
                  body: '肩幅、筋肉量、横幅の差を出したい場合は「体格差」モードで body size difference を追加します。',
                },
                {
                  title: 'ChatGPT画像生成',
                  body: 'ChatGPT / DALL-E 系向けには、タグではなく自然な英語指示に変換して全身構図を明示します。',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8 bg-gray-50 border-t border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">検索意図別の使い分け</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: '身長差メーカーを探している',
                  body: 'まず上のフォームで身長差・体格差・逆身長差を選び、英語プロンプトとネガティブプロンプトを作成してください。',
                },
                {
                  title: '身長差プロンプト作り方を知りたい',
                  body: '人数指定、cm 指定、見上げる構図、ControlNet まで調整したい場合は、下の完全ガイドで失敗パターン別に確認できます。',
                },
                {
                  title: 'ChatGPTで身長差画像を作りたい',
                  body: '出力形式を ChatGPT 向けにし、タグではなく「全身が見える」「片方が明らかに高い」という自然文指示に変換します。',
                },
                {
                  title: '推しとの身長差を作りたい',
                  body: '関係性を推しカップルや OC ペアにし、髪型・服装・表情を追加すると、SNS で見かける推しとの身長差 AI に近づきます。',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-lg border border-gray-200 bg-white p-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8 bg-gray-50 border-t border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">身長差プロンプトを安定させるコツ</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  title: '人数を必ず固定する',
                  body: '2 adults と、1 adult man や 1 adult woman のように、成人の人数を先頭に置くと、単体化や人数崩れを防ぎやすくなります。',
                },
                {
                  title: '差分キーワードを重ねる',
                  body: 'height difference、tall and short、size difference を組み合わせ、必要に応じて (height difference:1.35) のように重み付けします。',
                },
                {
                  title: '同身長を除外する',
                  body: 'same height、equal height、identical body proportions をネガティブに入れると、2 人の身長が揃う失敗を減らせます。',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-lg border border-gray-200 bg-white p-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8 bg-white border-t border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">詳しい解説</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/guides/height-difference-pair-prompt"
                className="block rounded-lg border border-sky-200 bg-white p-4 hover:border-sky-400 transition-colors"
              >
                <h3 className="text-base font-bold text-gray-900 mb-1">身長差プロンプトのやり方・作り方完全ガイド</h3>
                <p className="text-sm text-gray-600">推しとの身長差、体格差、逆身長差、ControlNet、失敗対策をまとめています。</p>
              </Link>
              <Link
                href="/guides/oshi-height-difference-ai-guide"
                className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-sky-400 transition-colors"
              >
                <h3 className="text-base font-bold text-gray-900 mb-1">推しとの身長差 AI の作り方</h3>
                <p className="text-sm text-gray-600">推しカップル、OC ペア、夢絵風の身長差プロンプトを短く作る方法。</p>
              </Link>
              <Link
                href="/guides/body-size-difference-prompt-guide"
                className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-sky-400 transition-colors"
              >
                <h3 className="text-base font-bold text-gray-900 mb-1">体格差プロンプト集</h3>
                <p className="text-sm text-gray-600">筋肉量、肩幅、骨格、横幅の差を出すコピペ例とネガティブ。</p>
              </Link>
              <Link
                href="/guides/height-difference-illustration-composition-guide"
                className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-sky-400 transition-colors"
              >
                <h3 className="text-base font-bold text-gray-900 mb-1">身長差イラスト構図テンプレート</h3>
                <p className="text-sm text-gray-600">見上げる、ハグ、壁ドン、3 人並びなど構図別テンプレート。</p>
              </Link>
              <Link
                href="/tag/%E8%BA%AB%E9%95%B7%E5%B7%AE"
                className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-sky-400 transition-colors"
              >
                <h3 className="text-base font-bold text-gray-900 mb-1">身長差プロンプト集</h3>
                <p className="text-sm text-gray-600">BL・百合・男女・ファンタジーなど、画像付きの実例プロンプトを確認できます。</p>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-8 bg-white border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h2 className="text-xl font-bold text-gray-900">身長差メーカーの使い方（目線・カップル・座る・キス）</h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              フォームのポーズは、並んで立つ、手をつなぐ、見上げる・見下ろす、ハグ、壁ドン、キス直前、背中合わせ、設定資料、です。座る姿勢はフォームにありません。座った差の文は、立った文をコピーしたあとに、椅子の語を自分で足します。頭の線を先に見たいときは{' '}
              <Link href="/tools/height-difference-maker/simulate" className="text-sky-700 font-medium hover:underline">身長差シミュレーター</Link>
              で、同じセンチのシルエットを確認してから戻ってください。登場人物は成人だけ、服は閉じた日常着です。
            </p>
            <h3 className="text-base font-bold text-gray-900">見上げる目線</h3>
            <pre className="overflow-x-auto rounded-lg bg-gray-50 border border-gray-200 p-3 text-xs text-gray-800 whitespace-pre-wrap">{`2 adults, 1 adult man, 1 adult woman, adult,
height difference, the man around 180cm, the woman around 160cm,
the shorter adult looks up, the taller adult looks down gently,
long coat, buttoned shirt, trousers, long skirt,
standing, full body, simple background`}</pre>
            <pre className="overflow-x-auto rounded-lg bg-gray-50 border border-gray-200 p-3 text-xs text-gray-800 whitespace-pre-wrap">{NEGATIVE_LINE}</pre>
            <h3 className="text-base font-bold text-gray-900">カップルが手をつなぐ</h3>
            <pre className="overflow-x-auto rounded-lg bg-gray-50 border border-gray-200 p-3 text-xs text-gray-800 whitespace-pre-wrap">{`2 adults, 1 adult man, 1 adult woman, adult,
romantic couple, height difference, holding hands,
the man around 175cm, the woman around 158cm,
coat, blouse, long skirt, trousers,
standing, full body, city street at night`}</pre>
            <pre className="overflow-x-auto rounded-lg bg-gray-50 border border-gray-200 p-3 text-xs text-gray-800 whitespace-pre-wrap">{NEGATIVE_LINE}</pre>
            <h3 className="text-base font-bold text-gray-900">椅子に座る差（フォーム外の足し方）</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              シミュレーターは立った姿勢だけです。下は、立った差を見たあとに、同じ成人二人をベンチへ座らせる文です。座ると、見える差は立ったときより小さくなりやすいので、センチは目安のまま残します。
            </p>
            <pre className="overflow-x-auto rounded-lg bg-gray-50 border border-gray-200 p-3 text-xs text-gray-800 whitespace-pre-wrap">{`2 adults, 1 adult man, 1 adult woman, adult,
height difference, sitting side by side on a bench,
the man around 178cm, the woman around 160cm,
coat, buttoned shirt, trousers, long skirt,
full bodies visible, simple park background`}</pre>
            <pre className="overflow-x-auto rounded-lg bg-gray-50 border border-gray-200 p-3 text-xs text-gray-800 whitespace-pre-wrap">{NEGATIVE_LINE}</pre>
            <h3 className="text-base font-bold text-gray-900">キスの直前</h3>
            <pre className="overflow-x-auto rounded-lg bg-gray-50 border border-gray-200 p-3 text-xs text-gray-800 whitespace-pre-wrap">{`2 adults, 1 adult man, 1 adult woman, adult,
height difference, almost kissing, the taller adult leans down,
the shorter adult stands on tiptoe, faces close but not touching,
coat, blouse, long skirt, trousers, full body, simple background`}</pre>
            <pre className="overflow-x-auto rounded-lg bg-gray-50 border border-gray-200 p-3 text-xs text-gray-800 whitespace-pre-wrap">{NEGATIVE_LINE}</pre>
            <h3 className="text-base font-bold text-gray-900">文章で頼む</h3>
            <pre className="overflow-x-auto rounded-lg bg-gray-50 border border-gray-200 p-3 text-xs text-gray-800 whitespace-pre-wrap">{`Draw 2 adults, one adult man around 182cm and one adult woman around 155cm, both fully clothed in long coats.
They stand on the same floor. The shorter adult looks up, the taller adult looks down.
Full body, plain background. Do not add a third person.
Negative: ${NEGATIVE_LINE}`}</pre>
          </div>
        </section>

        <section className="py-8 bg-white border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">よくある質問</h2>
            <div className="space-y-3">
              {FAQ.map((item) => (
                <div key={item.q} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">Q. {item.q}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">A. {item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
