import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { GUIDES, TOOLS, SITE_CONFIG, getRelatedGuides, GUIDE_RELATIONS } from '@/lib/constants'
import { generateHowToSchema } from '@/lib/schema'
import { GUIDE_HERO_IMAGES } from '@/lib/guide-hero-images'
import { SEO_BATCH_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-10'
import { SEO_BATCH_2_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-10-b'
import { SEO_BATCH_3_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-10-c'
import { SEO_BATCH_4_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-10-d'
import { SEO_BATCH_5_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-10-e'
import { SEO_BATCH_6_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-10-f'
import { SEO_BATCH_7_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-10-g'
import { SEO_BATCH_8_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-10-h'
import { SEO_BATCH_9_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-a'
import { SEO_BATCH_10_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-b'
import { SEO_BATCH_11_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-c'
import { SEO_BATCH_12_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-d'
import { SEO_BATCH_13_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-e'
import { SEO_BATCH_14_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-f'
import { SEO_BATCH_15_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-g'
import { SEO_BATCH_16_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-h'
import { SEO_BATCH_17_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-i'
import { SEO_BATCH_18_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-j'
import { SEO_BATCH_19_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-k'
import { SEO_BATCH_20_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-l'
import { SEO_BATCH_21_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-m'
import { SEO_BATCH_22_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-n'
import { SEO_BATCH_23_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-o'
import { SEO_BATCH_24_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-p'
import { SEO_BATCH_25_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-q'
import { SEO_BATCH_26_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-r'
import { SEO_BATCH_27_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-11-s'
import { SEO_BATCH_28_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-a'
import { SEO_BATCH_29_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-b'
import { SEO_BATCH_30_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-c'
import { SEO_BATCH_31_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-d'
import { SEO_BATCH_33_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-e'
import { SEO_BATCH_34_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-f'
import { SEO_BATCH_35_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-g'
import { SEO_BATCH_39_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-h'
import { SEO_BATCH_40_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-i'
import { SEO_BATCH_41_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-j'
import { SEO_BATCH_42_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-k'
import { SEO_BATCH_43_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-l'
import { SEO_BATCH_44_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-m'
import { SEO_BATCH_45_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-n'
import { SEO_BATCH_46_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-o'
import { SEO_BATCH_47_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-p'
import { SEO_BATCH_48_GUIDE_CONTENT } from '@/lib/guides/seo-batch-2026-12-q'
import { NEGATIVE_AGE } from '@/lib/guides/seo-batch-2026-10'
import { getPromptsByTool, type NormalizedPrompt } from '@/lib/data'
import { PromptGrid } from '@/components/prompt/PromptGrid'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { REVALIDATE_DETAIL_SECONDS } from '@/lib/cache-policy'

export const revalidate = REVALIDATE_DETAIL_SECONDS

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return GUIDES.map(g => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params
  const guide = GUIDES.find(g => g.slug === resolvedParams.slug)
  if (!guide) return {}

  const ogImage = `${SITE_CONFIG.url}/api/og?title=${encodeURIComponent(guide.title)}&type=guide`
  return {
    title: guide.title,
    description: guide.description,
    alternates: {
      canonical: `${SITE_CONFIG.url}/guides/${guide.slug}`,
    },
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: 'article',
      images: [{ url: ogImage, width: 1200, height: 630, alt: guide.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.description,
      images: [ogImage],
    },
  }
}

// Guide content store — static content for each guide
const GUIDE_CONTENT: Record<string, { sections: Array<{ title: string; content: string }>, faq: Array<{ q: string; a: string }> }> = {
  ...SEO_BATCH_GUIDE_CONTENT,
  ...SEO_BATCH_2_GUIDE_CONTENT,
  ...SEO_BATCH_3_GUIDE_CONTENT,
  ...SEO_BATCH_4_GUIDE_CONTENT,
  ...SEO_BATCH_5_GUIDE_CONTENT,
  ...SEO_BATCH_6_GUIDE_CONTENT,
  ...SEO_BATCH_7_GUIDE_CONTENT,
  ...SEO_BATCH_8_GUIDE_CONTENT,
  ...SEO_BATCH_9_GUIDE_CONTENT,
  ...SEO_BATCH_10_GUIDE_CONTENT,
  ...SEO_BATCH_11_GUIDE_CONTENT,
  ...SEO_BATCH_12_GUIDE_CONTENT,
  ...SEO_BATCH_13_GUIDE_CONTENT,
  ...SEO_BATCH_14_GUIDE_CONTENT,
  ...SEO_BATCH_15_GUIDE_CONTENT,
  ...SEO_BATCH_16_GUIDE_CONTENT,
  ...SEO_BATCH_17_GUIDE_CONTENT,
  ...SEO_BATCH_18_GUIDE_CONTENT,
  ...SEO_BATCH_19_GUIDE_CONTENT,
  ...SEO_BATCH_20_GUIDE_CONTENT,
  ...SEO_BATCH_21_GUIDE_CONTENT,
  ...SEO_BATCH_22_GUIDE_CONTENT,
  ...SEO_BATCH_23_GUIDE_CONTENT,
  ...SEO_BATCH_24_GUIDE_CONTENT,
  ...SEO_BATCH_25_GUIDE_CONTENT,
  ...SEO_BATCH_26_GUIDE_CONTENT,
  ...SEO_BATCH_27_GUIDE_CONTENT,
  ...SEO_BATCH_28_GUIDE_CONTENT,
  ...SEO_BATCH_29_GUIDE_CONTENT,
  ...SEO_BATCH_30_GUIDE_CONTENT,
  ...SEO_BATCH_31_GUIDE_CONTENT,
  ...SEO_BATCH_33_GUIDE_CONTENT,
  ...SEO_BATCH_34_GUIDE_CONTENT,
  ...SEO_BATCH_35_GUIDE_CONTENT,
  ...SEO_BATCH_39_GUIDE_CONTENT,
  ...SEO_BATCH_40_GUIDE_CONTENT,
  ...SEO_BATCH_41_GUIDE_CONTENT,
  ...SEO_BATCH_42_GUIDE_CONTENT,
  ...SEO_BATCH_43_GUIDE_CONTENT,
  ...SEO_BATCH_44_GUIDE_CONTENT,
  ...SEO_BATCH_45_GUIDE_CONTENT,
  ...SEO_BATCH_46_GUIDE_CONTENT,
  ...SEO_BATCH_47_GUIDE_CONTENT,
  ...SEO_BATCH_48_GUIDE_CONTENT,
  'what-is-prompt': {
    sections: [
      {
        title: 'プロンプトとは？意味と基本の定義',
        content: `プロンプト（Prompt）とは、ChatGPT・Stable Diffusion・Midjourney・Claude・Geminiなどの生成AIに対して入力する「指示文」のことです。日本語に直訳すると「促す・指示する」という意味で、AIに「何をしてほしいのか」「どんな結果を出してほしいのか」を伝える役割を持ちます。

プロンプトはプログラミング言語のような専門的な記法ではなく、日本語や英語などの自然言語で記述できるのが特徴です。つまり、プログラミングの知識がなくても、普通の文章でAIに指示を出すことができます。

**プロンプトの質がAIの出力品質を直接左右する**ため、効果的なプロンプトの書き方を学ぶことは、AIを業務や創作に活用する上で最も重要なスキルの1つです。

例えば、ChatGPTに「メールを書いて」とだけ指示した場合、AIはどんなメールか判断できず、汎用的な文章を返します。しかし「取引先の田中部長に、来週の会議日程変更をお詫びする丁寧なビジネスメールを200文字程度で書いてください」と具体的に伝えれば、すぐに業務で使える文章が得られます。

同じAIでも、プロンプトの違いだけで出力の有用性は10倍以上変わるとも言われています。イラスト向けのカテゴリ別の呪文は [AIイラストの呪文一覧](/guides/ai-illustration-prompt-list) です。イラストを一枚作る手順は [AIイラストの作り方](/guides/ai-illustration-how-to-guide) です。`,
      },
      {
        title: 'プロンプトエンジニアリングとは',
        content: `プロンプトエンジニアリング（Prompt Engineering）とは、AIから最適な出力を引き出すためにプロンプトを設計・最適化する技術や手法のことです。米国の主要IT企業や研究機関では、すでに「プロンプトエンジニア」という専門職が登場しており、AI時代の新しいスキルとして注目されています。

**文章生成AI（ChatGPT・Claude・Gemini）の場合のテクニック：**
- ロール設定 — 「あなたは○○の専門家です」とAIに役割を与える
- 具体的な条件指定 — 文字数・トーン・対象読者を明示する
- 出力形式の指定 — 「箇条書きで」「表形式で」「JSON形式で」と形式を指定する
- ステップバイステップ — 複雑なタスクを段階的に分解して指示する
- Few-Shot — 期待する入出力の例を1〜3個提示する

**画像生成AI（Stable Diffusion・Midjourney）の場合のテクニック：**
- 品質タグ — masterpiece, best quality, ultra-detailed などで品質を底上げ
- スタイル指定 — anime style, photorealistic, oil painting などで画風を制御
- 構図指定 — close-up, wide angle, low-angle shot などで視点を指定
- ネガティブプロンプト — 生成したくない要素を明示的に除外
- 重み付け — \`(masterpiece:1.2)\` のように数値で要素の強調度を調整

これらのテクニックを組み合わせることで、AIの出力品質を劇的に向上させることができます。`,
      },
      {
        title: 'プロンプトの基本構造 — 5つの構成要素',
        content: `効果的なプロンプトには、以下の5つの要素が含まれているのが理想です。すべてを毎回入れる必要はありませんが、結果が思い通りにならないときは、欠けている要素がないか確認してみましょう。

**1. タスクの明確化**
AIに何をしてほしいかを明確に伝えます。「要約してください」「翻訳してください」「アイデアを5つ提案してください」など、動詞を使って具体的な行動を指示します。

**2. コンテキスト（背景情報）**
タスクの背景や目的、対象読者などの情報を提供します。「IT初心者向けに」「30代女性をターゲットに」「社内研修資料として使う」などです。同じ要約でも、相手によって書き方は完全に変わります。

**3. 出力形式の指定**
箇条書き・表形式・JSON・Markdown・段落形式など、どんな形で回答してほしいかを指定します。「3つの見出しに分けて」「比較表で」など具体的に伝えると、後工程での再加工が不要になります。

**4. 例示（Few-Shotプロンプティング）**
期待する出力の例を1〜3個示すことで、AIの理解度が大幅に向上します。抽象的なルールを長々と書くより、「こんな感じ」と実例を見せる方が圧倒的に効果的です。

**5. 制約条件**
文字数・トーン・スタイル・避けたい表現などの制約を設定します。「200文字以内」「カジュアルな口調で」「専門用語を避けて」などです。

この5要素を意識すれば、AIの出力品質は確実に向上します。`,
      },
      {
        title: '効果的なプロンプトの書き方 5つのコツ',
        content: `プロンプトの基本構造を理解した上で、実践で効果を発揮する5つのコツを紹介します。

**コツ1: 曖昧な表現を避け、具体的に書く**
最大の失敗原因は「指示の曖昧さ」です。「日本の経済について教えて」ではなく「2025年の日本のインフレ率の推移を、要因とともに300文字で説明してください」のように、5W1Hを意識した具体的な指示が結果を変えます。

**コツ2: 段階的に分解する（Chain of Thought）**
複雑なタスクは「まず○○を考えて、次に△△を出力してください」と段階分けします。「ステップバイステップで考えてから回答してください」の一文を加えるだけで、推論精度が大幅に向上することが研究で示されています。

**コツ3: ロールを設定する**
「あなたはマーケティングの専門家です」「あなたは小学校教師です」と最初に役割を与えると、その専門性に基づいた回答が得られます。文章のトーンや内容の深さが格段に変わります。

**コツ4: 出力例を見せる（Few-Shot）**
「こんな形式で」「このようなスタイルで」と実例を1〜3個提示すると、AIは即座にパターンを学習します。10行の説明よりも1個の良質な例の方が効果的です。

**コツ5: 対話を重ねて改善する**
最初の出力が期待通りでなくても問題ありません。「もっと具体的に」「○○の観点を追加して」と追加指示を与えることで、AIは意図を学習し精度を高めていきます。完璧な1発プロンプトを目指すより、対話で磨いていく方が実用的です。

これら5つのコツ + Few-Shot・Chain of Thought などの上級テクニックとコピペで使えるテンプレート集は<a href="/guides/prompt-writing-guide" class="text-sky-600 hover:underline">プロンプトの書き方完全ガイド</a>で詳しく解説しています。`,
      },
      {
        title: '主要AIツール別のプロンプトの違い',
        content: `AIツールによってプロンプトの書き方や得意分野は大きく異なります。それぞれの特性を理解して使い分けましょう。

**ChatGPT / Claude / Gemini（文章生成AI）**
- 自然な日本語で指示を書く
- ロール設定やステップバイステップの指示が効果的
- 長い文脈を理解できるので、詳細な指示や資料の参照が可能
- 表・コード・Markdownなど構造的な出力に強い
- ChatGPTは創造的なライティングとコード生成に強く、Claudeは長文の分析・要約に優れ、Geminiはマルチモーダル（画像理解）に強み

**Stable Diffusion / Midjourney（画像生成AI）**
- 英語のキーワードをカンマ区切りで並べる「呪文形式」が主流
- 品質タグ（masterpiece, best quality）や重み付け \`(keyword:1.2)\` で結果を制御
- ネガティブプロンプトで不要な要素（bad hands, text, blurry）を排除
- Stable Diffusionは細かい制御に強く、Midjourneyはアーティスティックな仕上がりに強み

**DALL-E 3 / Nano Banana（次世代画像生成AI）**
- 自然な英語または日本語の文章で描写するスタイル
- スタイルや雰囲気を文章として表現する
- ChatGPTと統合して使えるDALL-Eは、対話的に画像を調整できる
- Nano Banana（Gemini 2.5 Flash Image）は既存画像の編集に強く、写真加工系プロンプトと相性が良い

Promptaでは、これら全ツールに対応した実用的なプロンプトを<a href="/prompts" class="text-sky-600 hover:underline">カテゴリ別に500+件公開</a>しています。画像の縦長化なら<a href="/guides/image-aspect-ratio-916-prompt-guide" class="text-sky-600 hover:underline">画像生成 9:16 プロンプト</a>、静止画を動かすなら<a href="/guides/image-to-video-ai-prompt-guide" class="text-sky-600 hover:underline">画像から動画 AI プロンプト</a>の実例も参照してください。`,
      },
      {
        title: 'プロンプト書き方のよくある失敗と改善方法',
        content: `プロンプトを書き始めたばかりの方が陥りがちな失敗パターンと、それを改善する方法を整理しました。

**失敗1: 指示が曖昧すぎる**
- ❌ NG例: 「文章を書いて」
- ✓ 改善: 「ITニュースサイト向けに、ChatGPT-5の発表内容を300文字で要約してください」

**失敗2: 1回で完璧を求めすぎる**
- ❌ NG例: 100行の超詳細プロンプトを書く
- ✓ 改善: 短いプロンプトから始めて、出力を見ながら追加指示で調整する

**失敗3: 出力形式を指定しない**
- ❌ NG例: 「メリットを教えて」
- ✓ 改善: 「メリットを箇条書きで5つ、それぞれに具体例を添えて教えて」

**失敗4: 背景情報を伝えない**
- ❌ NG例: 「タイトルを考えて」
- ✓ 改善: 「30代女性向けの美容ブログ記事のタイトルを、SEOキーワード『シミ ケア』を含めて10案考えてください」

**失敗5: AIの限界を理解していない**
AIは2025年までの学習データに基づいて回答するため、最新情報には弱い場合があります。リアルタイム情報が必要なときは、検索機能付きのAI（Perplexity、ChatGPT Search、Gemini）を使うか、自分で情報を提供する形にしましょう。

これらの失敗パターンは誰もが通る道です。気づいた時に修正していけば、確実にプロンプトスキルは向上します。`,
      },
      {
        title: 'プロンプトの業務活用例',
        content: `プロンプトは、すでに多くのビジネスシーンで実用されています。代表的な活用例を紹介します。

**ライティング・文書作成**
- ビジネスメール・お詫び文・お礼状の下書き
- ブログ記事・SNS投稿文の作成
- 議事録の要約・アクションアイテム抽出
- 提案書・企画書のドラフト生成

**マーケティング・営業**
- 顧客ペルソナの設計
- キャッチコピー・広告文の大量バリエーション生成
- 競合分析・市場調査レポートのドラフト
- セールスメール・テンプレートの個別化

**開発・データ分析**
- コード生成・コードレビュー・リファクタリング
- バグの原因調査・エラーメッセージの解説
- SQLクエリ作成・データ分析プログラム生成
- API仕様書・技術ドキュメントの作成

**画像制作・デザイン**
- SNS投稿用のオリジナル画像生成
- プロフィール写真の加工（似合う髪色シミュレーション、パーソナルカラー診断など）
- プレゼン資料用のアイキャッチ画像
- 商品ビジュアル・モックアップの生成

**教育・学習**
- 概念の説明・例え話の生成
- 練習問題・小テストの自動作成
- 言語学習の会話練習相手
- 専門書・論文の要約

業務でAIを使い始めるなら、まずは身近な作業から1つ選び、プロンプトテンプレートを作って繰り返し使うのがおすすめです。Promptaでは、<a href="/prompts" class="text-sky-600 hover:underline">業務カテゴリ別に実用プロンプトを公開</a>しているので、コピペで試してみてください。`,
      },
    ],
    faq: [
      { q: 'プロンプトは日本語で書けますか？', a: 'ChatGPT・Claude・Geminiなどの文章生成AIは日本語のプロンプトに完全対応しています。Stable Diffusion・Midjourneyなどの画像生成AIは英語が推奨されますが、Midjourney V6以降やDALL-E 3、Geminiの画像生成は日本語も理解できます。' },
      { q: 'プロンプトの書き方にルールはありますか？', a: '厳密なルールはありませんが、(1) 具体的かつ明確、(2) ロール設定、(3) 出力形式の指定、(4) 制約条件の明示、(5) 例示の5要素を意識すると確実に品質が上がります。' },
      { q: 'プロンプトエンジニアリングのスキルは必要ですか？', a: '基本的な使い方は誰でもすぐに始められます。しかし、プロンプトエンジニアリングのテクニックを学ぶことで、AIをより効果的に活用でき、業務効率の大幅な向上が期待できます。米国では「プロンプトエンジニア」という専門職も登場しています。' },
      { q: 'Few-Shotプロンプティングとは何ですか？', a: 'AIに対して期待する入出力の例を1〜3個示してから本番のタスクを依頼する手法です。「こんな感じで書いてください」と実例を見せることで、抽象的なルール定義よりもはるかに高い精度で期待通りの出力が得られます。' },
      { q: 'プロンプトに使える文字数に制限はありますか？', a: 'AIモデルごとに「コンテキストウィンドウ」と呼ばれる入力可能なトークン数の上限があります。GPT-4oは約128K、Claude 3.5 Sonnetは200K、Geminiは最大1Mトークンに対応しています。日本語1文字は約1〜2トークン換算です。画像生成AI（Stable Diffusion）は75トークン程度が実用的な上限です。' },
      { q: 'プロンプトの著作権はどうなりますか？', a: '一般に、プロンプト本文そのものはアイデアの表現として著作物性を持つ場合がありますが、判例は確立していません。Promptaで公開しているプロンプトは無料で個人・商用利用可能です。AIで生成された結果物の著作権・利用条件は各AIツールの利用規約に従ってください。' },
      { q: '画像生成AIと文章生成AIでプロンプトの書き方は同じですか？', a: '基本的な発想（具体的・明確に伝える）は共通ですが、記法が大きく異なります。文章生成AIは自然言語で文章として書きますが、画像生成AIはキーワードを並べる「呪文」形式が主流です。各ツール別のガイドは<a href="/guides" class="text-sky-600 hover:underline">使い方ガイド</a>を参照してください。' },
      { q: 'プロンプトで業務効率はどれくらい上がりますか？', a: 'タスクや使い方によりますが、ライティング業務で2〜5倍、コード生成で3〜10倍、定型文書作成で5倍以上の効率化が報告されています。重要なのは、AIに任せる部分と人間が判断する部分を切り分け、プロンプトのテンプレート化を進めることです。' },
    ],
  },
  'stable-diffusion-prompt-guide': {
    sections: [
      {
        title: '最短テンプレ（コピペ）',
        content: `「stable diffusion プロンプト」「プロンプト コピペ」で先に欲しいのは、完成した一文です。下の二つは、成人の肖像と、人のいない風景です。品質の語は二つまでです。多くすると主題が薄れます。モデルによって効き方が違います。2026年12月時点の書き方です。仕様は変わることがあります。

下の品質タグの節は、よく並ぶ語の一覧です。最初の一枚は \`masterpiece\` と \`best quality\` までにし、足りないときだけ足します。重みは \`(word:1.2)\` のように、強調したい語を一つだけ上げます。1.2 は起点であり、公式の正解ではありません。

**成人の肖像**

\`\`\`
1 adult woman, adult, black hair, white blouse, long skirt,
standing, upper body, looking at viewer, plain wall, soft daylight,
masterpiece, best quality
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_AGE}, bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, blurry, lowres, text, watermark
\`\`\`

**風景。人は入れない**

\`\`\`
quiet lakeside, pine trees, morning mist, no humans,
wide view, soft daylight, masterpiece, best quality
\`\`\`

ネガティブ:

\`\`\`
${NEGATIVE_AGE}, people, person, text, watermark, blurry, lowres
\`\`\`

自然文で頼むときは、同じ内容を文章にします。タグと文章を一つの欄に混ぜません。

\`\`\`
架空の成人の女性が一人。黒い髪、閉じた白いブラウスと長いスカート。
胸から上、無地の壁、柔らかい昼の光。文字は入れない。
\`\`\``,
      },
      {
        title: 'プロンプトの順番',
        content: `検索でよく見る順番は、被写体、外見と服、ポーズ、構図、背景、光、画風、品質、です。前にある語が残りやすいモデルが多いので、今日強調したい層だけを被写体の直後へ移します。全部を先頭にすると、どれが効いたのかが残りません。

このページのうしろの節には、品質やスタイルを前に置く書き方も残しています。最初の一枚は下の表で出し、通らなかった層だけを前へ動かします。モデルによって効き方が違います。

| 順 | 層 | 書くこと |
|---|---|---|
| 1 | 被写体 | 成人の人数、または no humans |
| 2 | 外見・服 | 髪、閉じた服。一つずつ |
| 3 | ポーズ | 立つ、座る、の一つ |
| 4 | 構図 | 全身、胸から上、向き |
| 5 | 背景 | 場所を一つ |
| 6 | 光 | 昼、窓、の一つ |
| 7 | 画風 | アニメか写真かの一つ |
| 8 | 品質 | 二つまで。後ろでよい |

被写体を飛ばして品質から書くと、顔のない高精細な模様になることがあります。風景の日は、被写体の行を \`no humans\` にします。人の人数を空欄にすると、端に人が出ます。`,
      },
      {
        title: '日本語で書けるか',
        content: `SD1.5 と SDXL の系は、英語のタグを前提に作られたモデルが多いです。日本語の文をそのまま貼ると、文字が絵の中に出るか、無視されることがあります。成功率の数字は書きません。このページのコピペは英語のタグです。

日本語に対応するモデルや、翻訳の拡張は、配布元の説明がモデルごとに違います。名前を挙げて「日本語が通る」とは書きません。使うモデルの説明を読み、英語タグと書いてあれば英語に戻してください。説明が無いときは、英語の短いタグで一枚出してから、日本語の一行だけを足して比べます。両方を長く混ぜた枚は、どちらが効いたのかが残りません。

ChatGPT や Gemini に訳させるときは、成人であることを残すよう頼んでから、返ってきたタグに年齢を下げる語が無いかを見ます。`,
      },
      {
        title: '目的別プロンプト例',
        content: `細部は、専用のページへ分けます。このページに全部のタグを貼ると、順番の型が消えます。

| 直したいもの | ページ |
|---|---|
| 表情 | [表情プロンプト](/guides/stable-diffusion-expression-prompt) |
| 背景 | [背景プロンプト](/guides/background-prompt-guide) |
| ポーズ | [ポーズプロンプト](/guides/stable-diffusion-pose-prompt) |
| 目 | [目・瞳のプロンプト](/guides/eye-prompt-guide) |
| 体型 | [体型プロンプト](/guides/body-type-prompt-guide) |
| 髪型 | [髪型プロンプト](/guides/hairstyle-prompt-guide) |
| 入れないもの | [ネガティブプロンプト](/guides/negative-prompt-guide) |
| 品質の語 | [品質タグ一覧](/guides/quality-tags-prompt-guide) |

表情を足す日は、被写体と服を固定して、\`smile\` か \`serious\` の一つだけを足します。背景を足す日は、場所を一つにします。目の色は、顔が三枚同じに見えてから一つです。体型と髪型を同じ日に両方強くすると、別人になります。`,
      },
      {
        title: 'プロンプトの保存・管理',
        content: `通った文は、テキストファイルに、変えた語を一行メモして保存します。画像だけを残すと、次の日に同じ文を再現できません。

AUTOMATIC1111 系の WebUI には PNG Info タブがあり、生成した PNG を置くと、埋め込まれたプロンプトを読み戻せることがあります。Forge も同じ系統の画面です。タブの名前は版で変わることがあるので、見当たらなければ、テキストファイルへ同じ文を保存してください。ComfyUI はノードのJSONが記録になることがあり、PNG Info と同じタブがある、とは書きません。

保存するときに、正向と負向を別の欄のまま残します。一つのファイルに混ぜると、次に貼る欄を間違えます。負向には年齢の語を残します。`,
      },
      {
        title: 'Stable Diffusionのプロンプト基礎 — 仕組みと書き方',
        content: `Stable Diffusion（SD）のプロンプトは、生成したい画像の特徴を英語のキーワードで記述する「呪文」形式です。文章ではなくカンマ（,）区切りのキーワード列で、AIに「何を、どんなスタイルで、どんな品質で描いてほしいか」を伝えます。

**プロンプトの基本構文（推奨順序）：**

\`主題, スタイル, 品質タグ, 構図, 照明, 背景, 細部, 雰囲気\`

**例：**

\`beautiful adult woman, long hair, white dress, in garden, (masterpiece:1.2), (best quality:1.4), soft lighting, bokeh background\`

順序が重要な理由は、SDが**プロンプト前方のキーワードに強い重みを置く**ため。最も伝えたい要素（主題・スタイル）を先頭に、修飾要素（背景・照明）を後方に配置します。

ChatGPT や Claude のような文章生成AIとは違い、SDは「自然な日本語」では機能しません。**英単語＋カンマ＋重み付け** が共通言語です。本ガイドでは、髪型・服装・体型・構図・照明など実際のユースケースごとに、コピペできるサンプルプロンプトを提示します。カテゴリ別の入口は [AIイラストの呪文一覧](/guides/ai-illustration-prompt-list) です。画像生成全般の順番と、風景や商品の例は [画像生成AIのプロンプトの書き方](/guides/image-generation-prompt-guide) です。LoRA の書き方は [LoRAの使い方](/guides/stable-diffusion-lora-guide)、参照画像で姿勢を固定する手順は [ControlNetの使い方](/guides/controlnet-guide)、モデルの系統は [Stable Diffusionモデル一覧](/guides/stable-diffusion-model-list)、NovelAI の強調は [NovelAIの呪文の書き方](/guides/novelai-prompt-guide) です。括弧と BREAK は [プロンプトの記号の意味](/guides/prompt-symbols-guide)、サンプラーと CFG は [Stable Diffusionのサンプラー](/guides/stable-diffusion-sampler-guide)、元画像から直す手順は [img2imgの使い方](/guides/img2img-guide)、ライセンスの確認順は [Stable Diffusionの商用利用](/guides/stable-diffusion-commercial-use-guide) です。NovelAI へ括弧を移すときの記号は [NovelAIの強調プロンプト](/guides/novelai-emphasis-prompt-guide) です。初めて一枚を作る手順は [AIイラストの作り方](/guides/ai-illustration-how-to-guide)、ノードで組むときは [ComfyUIの使い方](/guides/comfyui-guide)、欄のある画面は [Stable Diffusion Forgeの使い方](/guides/stable-diffusion-forge-guide)、拡大は [Hires. fix の使い方](/guides/hires-fix-upscale-guide)、顔の崩れは [ADetailerの使い方](/guides/adetailer-face-fix-guide) です。どの画面を入れるかから決めたいときは [Stable Diffusionの使い方](/guides/stable-diffusion-getting-started-guide) が、ブラウザとローカルの選び方をまとめています。`,
      },
      {
        title: '基本構文 — プロンプトを構成する 8 つの要素',
        content: `効果的な Stable Diffusion プロンプトは以下 8 つの要素から構成されます：

1. **主題 (Subject)** — 描きたい中心人物・物体（例：\`1 adult woman\`, \`samurai\`, \`cat\`）
2. **スタイル (Style)** — アートスタイル指定（例：\`photorealistic\`, \`anime style\`, \`oil painting\`, \`watercolor\`）
3. **品質タグ (Quality)** — 品質向上ワード（例：\`masterpiece\`, \`best quality\`, \`ultra-detailed\`, \`8k\`）
4. **構図 (Composition)** — カメラアングル・距離（例：\`portrait\`, \`full body\`, \`from above\`, \`close-up\`）
5. **照明 (Lighting)** — 光の状態（例：\`soft lighting\`, \`golden hour\`, \`studio lighting\`, \`rim light\`）
6. **背景 (Background)** — 環境・場所（例：\`in garden\`, \`urban street\`, \`forest\`, \`solid white background\`）
7. **細部 (Details)** — 髪型・服装・表情など具体描写（例：\`long blonde hair\`, \`red kimono\`, \`smiling\`）
8. **雰囲気 (Mood)** — 全体トーン（例：\`dramatic\`, \`peaceful\`, \`mysterious\`, \`cinematic\`）

**順序の原則**：上記 1→8 の順番が概ね有効な記述順。ただし「強調したい要素」は順序を前に持ってくることで重みが上がります。

実際のプロンプト例（人物・全身ポートレート）：

\`1 adult woman, adult, japanese, anime style, (masterpiece:1.3), (best quality:1.4), full body shot, soft natural lighting, shrine background, long black hair, red kimono, gentle smile, serene atmosphere\``,
      },
      {
        title: '品質タグの使い方 — 高品質な生成結果のためのキーワード',
        content: `品質タグは Stable Diffusion 出力の品質を底上げする「呪文」です。**ほぼ全てのプロンプトに 2-4 個入れる**のが定番。

**基本品質タグ（最頻出）：**

- \`masterpiece\` — 傑作レベルの品質
- \`best quality\` — 最高品質
- \`high quality\` — 高品質
- \`ultra-detailed\` — 超精細描写
- \`8k\` / \`4k\` — 高解像度相当
- \`detailed face\` / \`detailed eyes\` — 顔・目を精細に
- \`sharp focus\` — 鮮明なピント

**スタイル系タグ：**

- \`photorealistic\` / \`realistic\` — 写実的
- \`anime style\` / \`manga style\` — アニメ・漫画調
- \`oil painting\` — 油絵調
- \`watercolor\` — 水彩画調
- \`cinematic\` — シネマティック
- \`octane render\` / \`unreal engine\` — 3DCG レンダラー風

**作家・モデル系タグ（影響度大）：**

- \`by Greg Rutkowski\` — ファンタジー絵師風
- \`by Studio Ghibli\` — ジブリ風
- \`Artstation trending\` — Artstation 人気作風

これらを 3-5 個組み合わせるのが基本テクニック。例：\`(masterpiece:1.2), (best quality:1.4), ultra-detailed, sharp focus, cinematic lighting\`

<a href="/guides/quality-tags-prompt-guide" class="text-sky-600 hover:underline">品質タグをモデル別に詳しく → 品質タグ一覧</a>`,
      },
      {
        title: '強調と重み付け — 括弧と数値で意図を伝える',
        content: `Stable Diffusion では、特定キーワードの影響度を**数値で精密にコントロール**できます。

**重み付け記法：**

| 記法 | 効果 | 例 |
|---|---|---|
| \`(word)\` | 1.1 倍に強調 | \`(beautiful)\` |
| \`((word))\` | 1.21 倍に強調 | \`((beautiful))\` |
| \`(word:1.3)\` | 1.3 倍に強調（推奨） | \`(masterpiece:1.3)\` |
| \`(word:0.5)\` | 0.5 倍に弱める | \`(blurry:0.5)\` |
| \`[word]\` | 0.91 倍に弱める | \`[shadows]\` |

**推奨範囲**：\`0.5\` 〜 \`1.5\`。\`1.5\` 超えると画像が崩れやすく、\`0.3\` 未満はほぼ無視されます。

**実用テクニック：**

- 品質タグは \`(masterpiece:1.2), (best quality:1.4)\` のように **1.2-1.4** で強調
- 主題の細部（顔・目）は \`(detailed face:1.3), (detailed eyes:1.2)\` で明示強調
- 不要要素（影や血色）は \`[shadows]\` や \`(red face:0.5)\` で抑制

**BREAK キーワード（一部 UI で対応）：**

\`an adult woman, red hair BREAK an adult man, blue eyes\`

→ AI に「区切り」を伝え、2 つの要素を独立して処理。混色防止に有効。`,
      },
      {
        title: 'モデル別のプロンプト戦略 — Realistic / Anime / Fantasy',
        content: `Stable Diffusion はモデル（チェックポイント）ごとに**得意なスタイルが異なります**。同じプロンプトでも結果は全く違います。代表 3 系統の書き分け：

**1. リアル系モデル（Realistic Vision, Juggernaut, epiCRealism など）**

- プロンプト方針：写真的なキーワードを重視
- 必須タグ：\`photorealistic, RAW photo, professional photography, 8k, ultra-detailed\`
- 照明指定：\`studio lighting, soft natural light, golden hour\` など具体的に
- ネガティブ重視：\`(anime:1.2), illustration, painting, cartoon, drawing\` を抑制

**2. アニメ系モデル（Anything V5, Counterfeit, MeinaMix など）**

- プロンプト方針：アニメ用語・danbooru タグを活用
- 必須タグ：\`anime style, masterpiece, best quality, illustration\`
- danbooru タグ例：\`1woman, adult, mature female, solo, long hair, blouse\`（アンダーバー区切り）
- スタイル強調：\`(anime screencap:1.2), kawaii, manga style\`

**3. ファンタジー / アート系モデル（Dreamshaper, Deliberate, Realistic Vision Fantasy）**

- プロンプト方針：作家名・絵画用語を活用
- 必須タグ：\`fantasy art, concept art, detailed, dramatic\`
- 作家タグ：\`by Greg Rutkowski, by Akihiko Yoshida, Artstation\`
- 雰囲気タグ：\`epic, mystical, atmospheric, ethereal\`

prompta.jp で公開している Stable Diffusion プロンプトは <a href="/tools/stable-diffusion" class="text-sky-600 hover:underline">/tools/stable-diffusion</a> から閲覧できます。`,
      },
      {
        title: 'Stable Diffusion 髪型プロンプト — コピペできる実例',
        content: `「stable diffusion 髪型」「sd 髪型 プロンプト」で検索されるユースケース向け。髪型は SD で**最もコントロールしやすい要素**の一つ。

**髪の長さ：**

- \`short hair\` — ショートヘア
- \`medium hair\` / \`shoulder-length hair\` — セミロング
- \`long hair\` — ロングヘア
- \`very long hair\` — 超ロング（背中以下）
- \`buzz cut\` — 坊主に近い超短髪

**髪型スタイル：**

- \`ponytail\` — ポニーテール
- \`twintails\` / \`pigtails\` — ツインテール
- \`braided hair\` / \`braids\` — 編み込み・三つ編み
- \`bob cut\` / \`bob\` — ボブカット
- \`bun\` — お団子
- \`curly hair\` — 巻き髪
- \`straight hair\` — ストレート
- \`wavy hair\` — ウェーブ
- \`pixie cut\` — ピクシーカット

**髪色：**

- \`black hair\`, \`brown hair\`, \`blonde hair\`, \`silver hair\`, \`pink hair\`, \`red hair\`, \`blue hair\`, \`gradient hair\`

**前髪：**

- \`bangs\` — 前髪あり
- \`hime cut\` / \`hime bangs\` — 姫カット前髪
- \`side-swept bangs\` — 流し前髪
- \`forehead\` — 前髪なし（おでこ出し）

**実例プロンプト（ロング・編み込み）：**

\`1 adult woman, adult, (masterpiece:1.2), (best quality:1.4), portrait, long braided hair, blonde hair, hime bangs, gentle smile, soft lighting, sharp focus\`

より多くの髪型サンプルは <a href="/prompts/hairstyle" class="text-sky-600 hover:underline">/prompts/hairstyle</a> で公開中。日本人モデル向け詳細は <a href="/guides/hairstyle-prompt-guide" class="text-sky-600 hover:underline">髪型プロンプト完全ガイド</a> を参照してください。`,
      },
      {
        title: 'Stable Diffusion 服装プロンプト — 和洋・ファンタジーまで',
        content: `「stable diffusion 服装」向け。服装プロンプトは**素材・カット・色**の 3 軸で記述すると精度が上がります。

**和装：**

- \`kimono\` / \`furisode\`（振袖）/ \`yukata\`（浴衣）
- \`hakama\` / \`samurai armor\`
- \`shrine maiden outfit\` / \`miko\`（巫女）
- 色指定：\`red kimono with floral pattern\`, \`navy yukata\`

**現代カジュアル：**

- \`white t-shirt\`, \`blue jeans\`, \`hoodie\`, \`sneakers\`
- \`oversized sweater\`, \`knit sweater\`, \`long skirt\`
- \`denim jacket\`, \`leather jacket\`, \`bomber jacket\`

**フォーマル：**

- \`business suit\`, \`black blazer\`, \`pencil skirt\`
- \`elegant evening gown\`, \`tuxedo\`
- \`white dress shirt with tie\`

**ファンタジー・コスプレ：**

- \`fantasy armor\`, \`mage robe\`, \`elven dress\`, \`knight in shining armor\`
- \`cyberpunk outfit\`, \`sci-fi suit\`, \`mecha pilot suit\`
- \`adult mage costume\`, \`gothic dress\`

**制服コスプレ（着る人は大人）：**

- \`adult woman, cosplay, sailor uniform\`
- \`adult woman, cosplay, blazer uniform\`
- 学生や未成年にはしない。詳細はコスプレガイド

**実例プロンプト（フォーマル・スーツ）：**

\`businesswoman portrait, (masterpiece:1.3), (best quality:1.4), wearing black tailored business suit, white shirt, confident expression, modern office background, soft window lighting\`

より多くの服装サンプルは <a href="/prompts/clothing" class="text-sky-600 hover:underline">/prompts/clothing</a> で公開中。コスプレ向けは <a href="/prompts/cosplay" class="text-sky-600 hover:underline">/prompts/cosplay</a> も合わせてどうぞ。`,
      },
      {
        title: 'Stable Diffusion 体型・身長プロンプト — 多様な人物造形',
        content: `「stable diffusion 体型」「プロンプト 身長」「プロンプト 体格」向け。体型表現は **danbooru タグ + 自然語** の組み合わせが効果的。

**体型（基本）：**

- \`slim\` — 細身
- \`slender\` — スリム
- \`athletic build\` — アスリート体型
- \`muscular\` — 筋肉質
- \`curvy\` — グラマラス
- \`petite\` — 小柄
- \`tall\` — 長身
- \`average build\` — 平均体型

**プロポーション系：**

- \`long legs\` — 脚長
- \`short legs\` — 脚短め
- \`healthy build\` — 健康的な体格
- \`soft silhouette\` — やわらかいシルエット
- \`broad shoulders\` — 肩幅広い
- \`small frame\` — 小柄なフレーム（成人とセットで書く）

**身長・年代の表現：**

- \`adult woman\` / \`adult man\` — 成人（20歳以上）
- \`young adult\` / \`adult in her twenties\` — 20代
- \`adult in her thirties\` — 30代
- \`mature adult\` — 落ち着いた大人
- 注：年齢は20代から書く。child、teenager、10代に見える語はポジティブに置かない

**人種・国籍（モデル特性として）：**

- \`japanese\` / \`asian\` / \`european\` / \`african\` / \`hispanic\`
- \`japanese woman\`, \`korean man\` — 国籍明示

**実例プロンプト（長身・アスリート）：**

\`tall athletic japanese woman, (masterpiece:1.3), (best quality:1.4), full body, long legs, slender build, sportswear, dynamic pose, studio lighting, gradient background\`

より多くの体型サンプルは <a href="/prompts/body-type" class="text-sky-600 hover:underline">/prompts/body-type</a> で公開中。詳細解説は <a href="/guides/body-type-prompt-guide" class="text-sky-600 hover:underline">体型プロンプト完全ガイド</a> を参照してください。`,
      },
      {
        title: '背景・構図プロンプト — カメラアングルと環境設定',
        content: `背景と構図は同じ主題でも**雰囲気を一変させる**重要な要素です。

**カメラアングル（重要）：**

- \`portrait\` / \`headshot\` — 顔・胸から上
- \`upper body shot\` — 上半身
- \`full body shot\` — 全身
- \`from above\` / \`top-down view\` — 俯瞰
- \`from below\` / \`low angle\` — あおり
- \`side view\` / \`profile\` — 横顔
- \`back view\` / \`from behind\` — 後ろ姿
- \`close-up\` — 接写
- \`wide shot\` — 引き
- \`dutch angle\` — 斜め構図

**背景（環境）：**

- \`solid white background\` / \`plain background\` — 無地（証明写真風）
- \`simple background\` — シンプル背景
- \`outdoor\` / \`indoor\` — 屋外・屋内
- \`urban street\` / \`tokyo street at night\` — 都市
- \`forest\` / \`beach\` / \`mountain\` — 自然
- \`japanese garden\` / \`shrine\` / \`temple\` — 日本的
- \`cyberpunk city\` / \`futuristic interior\` — SF
- \`studio backdrop\` / \`gradient background\` — スタジオ

**ポーズ：**

- \`standing\`, \`sitting\`, \`walking\`, \`running\`
- \`looking at viewer\` — カメラ目線
- \`looking away\`, \`looking back\`, \`looking up\`
- \`hand on hip\`, \`arms crossed\`, \`peace sign\`

**構図テクニック：**

- \`rule of thirds\` — 三分割法
- \`centered composition\` — センター構図
- \`bokeh background\` / \`shallow depth of field\` — ボケ
- \`cinematic composition\` — 映画的構図

prompta.jp の <a href="/prompts/camera" class="text-sky-600 hover:underline">/prompts/camera</a> ではカメラ・構図特化のプロンプト集を公開中です。`,
      },
      {
        title: '照明・雰囲気プロンプト — 光が画像の印象を決める',
        content: `照明は画像の**印象を最も左右する要素**。同じ主題でも照明次第で「日中の爽やかさ」「夕暮れの哀愁」「夜の神秘性」と劇的に変わります。

**自然光：**

- \`natural lighting\` — 自然光（万能）
- \`golden hour\` / \`sunset light\` — 黄金時刻・夕陽
- \`blue hour\` — 青の時刻（日の出前・日没後）
- \`overcast lighting\` — 曇り空の柔らかい光
- \`morning light\` / \`afternoon sun\` — 朝・昼の光

**人工光・スタジオ：**

- \`studio lighting\` — スタジオ照明
- \`softbox lighting\` — ソフトボックス光
- \`rim light\` / \`back light\` — リムライト・逆光
- \`spotlight\` — スポットライト
- \`neon lights\` — ネオン（サイバーパンク必須）

**雰囲気タグ：**

- \`dramatic lighting\` — ドラマチックな光
- \`cinematic lighting\` — 映画的照明
- \`soft lighting\` — 柔らかい光
- \`harsh lighting\` — 強い光
- \`volumetric lighting\` — 体積光（霧の中の光線）
- \`god rays\` — 神々しい光線

**色温度・色調：**

- \`warm color tone\` — 暖色寄り
- \`cool color tone\` — 寒色寄り
- \`monochrome\` / \`black and white\` — モノクロ
- \`sepia tone\` — セピア
- \`pastel colors\` — パステル

**実例（黄金時刻・ポートレート）：**

\`1 adult woman, adult, portrait, (masterpiece:1.3), golden hour lighting, soft warm tones, rim light from behind, cinematic depth of field\``,
      },
      {
        title: 'ネガティブプロンプト（要点）',
        content: `<a href="/guides/negative-prompt-guide" class="text-sky-600 hover:underline">Stable Diffusion のネガティブプロンプト テンプレ</a> に、欄の位置、短い行、実写や指や人数の足し方をまとめています。この節は要点だけです。

Stable Diffusion では、出したくない要素を Negative prompt 欄へ短く書きます。最初の一行は、体と年齢です。語を足すときは一つずつです。モデルによって効き方が違います。

\`\`\`
bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature, ${NEGATIVE_AGE}
\`\`\``,
      },
      {
        title: 'ステップ数・サンプラー・CFG の推奨設定',
        content: `Stable Diffusion はプロンプト以外に、**生成パラメータ**も品質を左右します。

**ステップ数 (Steps)：**

- **20-30** — 高速・実用品質（推奨デフォルト）
- **40-50** — 高品質・細部まで描き込み
- **60+** — 微改善のみ、コスパ悪

**サンプラー (Sampler) — 用途別おすすめ：**

| サンプラー | 特徴 | 用途 |
|---|---|---|
| **DPM++ 2M Karras** | 万能・高速 | 推奨デフォルト |
| **DPM++ SDE Karras** | 高品質 | じっくり生成 |
| **Euler a** | 創造性高い | アート系 |
| **DDIM** | 一貫性高い | 動画用 |
| **UniPC** | 高速 | 高速確認 |

**CFG Scale (Classifier-Free Guidance)：**

- **5-7** — プロンプトに緩く従う、創造性余地あり
- **7-9** — 標準（推奨デフォルト）
- **10-13** — プロンプトに厳密、過剰彩度の傾向
- **15+** — 画像が崩れる可能性大

**Seed (シード値)：**

- 同じシード + 同じプロンプト = 同じ画像
- 気に入った構図のシードを保存しておくと、プロンプト微調整で別バリエーション作成可能

**Resolution (解像度)：**

- 推奨：\`512x512\` (SD1.5) / \`768x768\` (SD2.x) / \`1024x1024\` (SDXL)
- 大きすぎると体や顔が複数生成される（multiple heads 問題）
- 大きい画像は **Hi-Res Fix** や **img2img upscale** で対応

**推奨デフォルト構成（初心者向け）：**

\`Steps: 28, Sampler: DPM++ 2M Karras, CFG Scale: 7, Resolution: 512x768 (portrait) / 768x512 (landscape)\``,
      },
      {
        title: 'トラブルシューティング — 手・顔の崩れを修正する',
        content: `Stable Diffusion で**最も発生しやすい品質問題**と対処法：

**問題 1：手の指が崩れる（多指・癒着・歪み）**

- ネガティブに追加：\`bad hands, deformed hands, fused fingers, extra fingers, missing fingers, mutated hands, poorly drawn hands\`
- ポジティブに追加：\`detailed hands, beautiful hands, perfect anatomy\`
- 手のポーズを明示：\`hand on hip\`, \`hand on face\` など具体的に
- **後処理**：手だけ inpainting で再生成（ADetailer 等のツール推奨）

**問題 2：顔がぼやける・崩れる**

- ポジティブに追加：\`(detailed face:1.3), (detailed eyes:1.2), beautiful eyes, perfect face\`
- ネガティブに追加：\`ugly face, asymmetric eyes, cross-eyed, blurry face, deformed face\`
- 解像度を上げる（512x512 では顔が小さすぎて崩れやすい）
- **ADetailer** や **face restoration** ツールで自動補正

**問題 3：体が複数になる・頭が 2 つある**

- 解像度を SD1.5 で 768x768 以下に下げる（SDXL は 1024 OK）
- ネガティブに追加：\`multiple heads, multiple people, extra arms, extra legs, twins, clones\`

**問題 4：プロンプトが効かない**

- 重要要素を先頭に移動
- 重み付け強化：\`(important_thing:1.4)\`
- ネガティブ過剰を見直す（10 個以上は副作用）
- モデル選択を疑う（リアル系で「anime」を指定しても効果薄い）

**問題 5：似たような画像ばかり生成される**

- Seed を変更（-1 にすればランダム）
- CFG Scale を下げる（7→5 で創造性増）
- Sampler を変更（Euler a で別の出力傾向）
- LoRA / Embedding を活用してスタイル拡張`,
      },
      {
        title: '作品例 — 即使える prompta.jp のサンプル一覧',
        content: `理論を学んだ後は実例で試すのが早道。Stable Diffusion 対応のサンプルプロンプトを <a href="/tools/stable-diffusion" class="text-sky-600 hover:underline">/tools/stable-diffusion</a> から閲覧できます（無料・コピペ可）。

**カテゴリ別おすすめ：**

- 👤 **人物・ポートレート** — <a href="/prompts/hairstyle" class="text-sky-600 hover:underline">髪型</a> / <a href="/prompts/clothing" class="text-sky-600 hover:underline">服装</a> / <a href="/prompts/body-type" class="text-sky-600 hover:underline">体型</a>
- 🎨 **スタイル** — <a href="/prompts/anime" class="text-sky-600 hover:underline">アニメ</a> / <a href="/prompts/color" class="text-sky-600 hover:underline">カラー指定</a>
- 📷 **撮影・構図** — <a href="/prompts/camera" class="text-sky-600 hover:underline">カメラ・アングル</a>
- 🎭 **テーマ** — <a href="/prompts/cosplay" class="text-sky-600 hover:underline">コスプレ</a> / <a href="/prompts/costume" class="text-sky-600 hover:underline">衣装</a>

**関連ガイド：**

- <a href="/guides/hairstyle-prompt-guide" class="text-sky-600 hover:underline">髪型プロンプト完全ガイド</a> — 日本人モデル向け詳細解説
- <a href="/guides/body-type-prompt-guide" class="text-sky-600 hover:underline">体型プロンプト完全ガイド</a> — 多様な人物造形
- <a href="/guides/color-prompt-guide" class="text-sky-600 hover:underline">カラープロンプトガイド</a> — 色彩設計
- <a href="/guides/negative-prompt-guide" class="text-sky-600 hover:underline">ネガティブプロンプトガイド</a> — 品質改善の必須テクニック
- <a href="/guides/cosplay-prompt-guide" class="text-sky-600 hover:underline">コスプレプロンプトガイド</a> — キャラクター再現
- <a href="/guides/stable-diffusion-expression-prompt" class="text-sky-600 hover:underline">表情プロンプト</a> — 笑顔・怒り・涙の英語タグ
- <a href="/guides/stable-diffusion-pose-prompt" class="text-sky-600 hover:underline">ポーズプロンプト</a> — 立つ・座る・腕の位置
- <a href="/guides/low-angle-prompt-guide" class="text-sky-600 hover:underline">下からのアングルプロンプト</a> — カメラ位置
- <a href="/guides/background-prompt-guide" class="text-sky-600 hover:underline">背景プロンプト</a> — 場所・単色背景
- <a href="/guides/age-prompt-guide" class="text-sky-600 hover:underline">年齢プロンプト</a> — 大人の世代指定

**他ツールとの使い分け：**

- アニメ・イラスト系を素早く生成したい → <a href="/tools/midjourney" class="text-sky-600 hover:underline">Midjourney</a>
- 文章で説明的に指示したい → <a href="/tools/dall-e" class="text-sky-600 hover:underline">DALL-E 3</a> や <a href="/tools/gemini" class="text-sky-600 hover:underline">Gemini</a>
- 写真を編集したい → <a href="/prompts/photo-edit" class="text-sky-600 hover:underline">写真加工プロンプト</a>`,
      },
    ],
    faq: [
      { q: 'Stable Diffusionのプロンプトは何語で書きますか？', a: '基本的に英語で記述します。SD は英語コーパスで学習されているため、日本語より英語の方が圧倒的に高品質な結果が得られます。日本人モデルを描く場合も「japanese woman」のように英単語で指定します。' },
      { q: 'プロンプトの長さに制限はありますか？', a: 'CLIP モデルのトークン上限が 75 トークン（英単語約 50-60 個）です。これを超える部分は無視されるか、影響が極端に弱まります。重要なキーワードを必ず先頭に配置し、不要な装飾は削ぎ落とすのがコツ。WebUI によっては「BREAK」キーワードで複数チャンクに分割可能です。' },
      { q: '品質タグ（masterpiece など）は本当に効果がありますか？', a: 'はい、特にアニメ系モデル（Anything V5、Counterfeit など）では顕著に効果があります。これらモデルが Danbooru タグでファインチューニングされており、「masterpiece」「best quality」が高評価画像のメタタグとして学習されているためです。リアル系モデルでは効果は穏やかですが、入れて損はありません。' },
      { q: 'ネガティブプロンプトはどれくらい入れるべきですか？', a: '15-25 個程度がバランス良いです。少なすぎると品質ガードが効かず、多すぎる（30 個超）と副作用で本来描きたい要素まで除外される場合があります。テンプレートとして「品質系 5 個 + アナトミー系 5 個 + スタイル排除 3-5 個」をベースに、ケースごとに 2-3 個追加するのが実用的。' },
      { q: '生成された画像の手や顔が崩れます。どう改善できますか？', a: '3 つのアプローチがあります。(1) ネガティブプロンプトに「bad hands, deformed hands, fused fingers, asymmetric eyes」を追加。(2) ポジティブに「detailed face, detailed eyes」と重み付け（1.2-1.3）を入れる。(3) 解像度を 768x768 以上に上げ、ADetailer 等の自動補正ツールで顔・手を再生成。詳しくは本ページ「トラブルシューティング」セクションをご覧ください。' },
      { q: 'プロンプトの順序は本当に大事ですか？', a: 'はい。SD は前方のキーワードに強い重みを置きます。同じ単語でも「woman, red hair」と「red hair, woman」では結果が異なります。主題 → スタイル → 品質 → 構図 → 詳細の順が定石。重み付け「(word:1.3)」で順序を覆すこともできますが、本質的には順序設計が先決です。' },
      { q: 'おすすめの SD モデル（チェックポイント）は？', a: '用途別に分かれます。(1) リアル系：Realistic Vision V6.0 / Juggernaut XL / epiCRealism。(2) アニメ系：Anything V5 / Counterfeit V3 / MeinaMix。(3) ファンタジー：Dreamshaper / Deliberate。SDXL 系を使う場合は SDXL Base 1.0 + Refiner の組み合わせが標準。モデル選びでプロンプトの書き方も変わる点に注意。' },
      { q: 'Stable Diffusion を無料で試せますか？', a: 'はい。ローカル PC（NVIDIA GPU 推奨、VRAM 6GB 以上）で AUTOMATIC1111 や ComfyUI を無料インストール可能。クラウドなら Google Colab（無料枠あり）、Civitai（オンライン生成あり）、Hugging Face Spaces（一部無料）が選択肢。商用利用したい場合は各モデルライセンス確認が必要。prompta.jp のプロンプト集は全て無料でコピペ可能です。' },
    ],
  },
  'chatgpt-prompt-techniques': {
    sections: [
      {
        title: 'ChatGPTプロンプトは用途別に分けて使う',
        content: `ChatGPTプロンプトは、1つの万能テンプレートを覚えるよりも、**用途ごとに型を分けて使う**方が実用的です。文章作成、画像生成、写真編集、SNS投稿、SEO、プロンプト改善では、必要な情報がまったく違います。

まずは次の表から、目的に近い型を選んでください。

| 用途 | 入れるべき情報 | 出力形式 |
|---|---|---|
| 画像生成 | 被写体、構図、画風、光、禁止要素 | 英語プロンプト |
| 写真編集 | 残す要素、変える要素、変えない要素 | 編集指示文 |
| 文章作成 | 読者、目的、トーン、文字数 | 見出し付き文章 |
| SNS投稿 | 媒体、読者、感情、CTA | 投稿文案 |
| SEO | キーワード、検索意図、構成 | H2/H3構成 |
| プロンプト改善 | 元プロンプト、失敗内容、目標 | 改善版 + 理由 |

Prompta では、ChatGPTを「質問に答えるツール」ではなく、**画像生成・写真編集・プロンプト変換の作業台**として使う前提でテンプレートを整理します。`,
      },
      {
        title: '画像生成で使えるChatGPTプロンプト',
        content: `ChatGPT画像生成や DALL-E 系では、タグを並べるよりも「何を描くか」「どう見せるか」「何を避けるか」を自然文で指定すると安定します。自分の写真をフィギュア風にする文は [フィギュア化プロンプト](/guides/figure-ai-prompt-guide) です。枚数の上限や、画像が出ないときの見方は [ChatGPTの画像生成](/guides/chatgpt-image-generation-guide) にまとめ、このページは用途別の文の型を担当します。

**基本テンプレート**

\`\`\`
Create an image of [subject] in [style].
Composition: [camera angle], [framing], [background].
Lighting: [lighting style], [time of day], [mood].
Details: [clothing], [colors], [materials], [facial expression].
Avoid: text, logo, watermark, extra fingers, distorted face, unwanted objects.
\`\`\`

**アニメキャラクター例**

\`\`\`
Create a polished anime-style portrait of a young character standing in a quiet city street at dusk.
Use a medium shot, soft rim lighting, gentle wind, detailed hair, clean line art, and warm cinematic colors.
The character wears a navy school-style jacket and has a calm expression.
Avoid text, logo, watermark, extra fingers, distorted eyes, and messy background details.
\`\`\`

**Prompta向けの使い方**

ChatGPTで作った自然文プロンプトは、そのまま画像生成に使うだけでなく、Stable DiffusionやMidjourney向けに変換できます。人物・服装・髪型・構図を分解しておくと、後から別ツールへ移植しやすくなります。

縦長スマホ用に作り直したい時は、<a href="/guides/image-aspect-ratio-916-prompt-guide" class="text-sky-600 hover:underline">ChatGPT 画像 縦長 / 画像生成 9:16 の具体例</a>を併用してください。静止画から動画生成AIへ渡す下書きを作るなら、<a href="/guides/image-to-video-ai-prompt-guide" class="text-sky-600 hover:underline">画像から動画 AI プロンプト集</a>でそのまま使える motion 指示に変換できます。`,
      },
      {
        title: '写真編集・画像修正で使えるテンプレート',
        content: `写真編集では「変える内容」よりも、**変えない内容**を明示する方が重要です。顔、髪型、服装、ポーズ、背景のうち、保持する要素を先に書くと破綻が減ります。

**基本テンプレート**

\`\`\`
Edit this image by changing only [target area].
Keep the person, face, hairstyle, pose, clothing shape, lighting, and camera angle unchanged.
Make the change look natural and realistic.
Do not add new people, do not change the identity, do not alter the background, no text, no watermark.
\`\`\`

**髪色変更**

\`\`\`
Change only the hair color to soft ash brown.
Keep the face, hairstyle, hair length, outfit, pose, background, and lighting exactly the same.
The result should look like a realistic salon hair color simulation.
No makeup changes, no face retouching, no background changes.
\`\`\`

**証明写真向け**

\`\`\`
Convert this portrait into a clean ID photo style.
Keep the person's identity, facial features, hairstyle, and natural skin texture unchanged.
Use even lighting, a plain light background, centered composition, and a neutral expression.
Do not over-retouch the face, do not change age, no text, no logo.
\`\`\`

証明写真の手順と、公的書類に使えない場合の区別は [証明写真のAIプロンプト](/guides/id-photo-ai-prompt-guide) です。

関連ツール: <a href="/tools/personal-color-analysis" class="text-sky-600 hover:underline">パーソナルカラー診断AI</a>、<a href="/tools/hair-color-diagnosis" class="text-sky-600 hover:underline">似合う髪色診断AI</a>`,
      },
      {
        title: '文章作成・SEO・SNS投稿のテンプレート',
        content: `文章系のChatGPTプロンプトは、読者・目的・出力形式を固定すると再利用しやすくなります。

**SEO記事構成**

\`\`\`
あなたは日本語SEO編集者です。
キーワード「[keyword]」で検索する読者の検索意図を整理し、記事構成を作ってください。
条件:
- H1を1つ、H2を6つ、各H2にH3を2-3個
- 初心者が知りたい順に並べる
- 商品比較ではなく、実用手順を中心にする
- 最後にFAQを5つ作る
\`\`\`

**X投稿文**

\`\`\`
あなたはX向けのプロンプト紹介アカウントの編集者です。
次のプロンプトを、保存されやすい投稿文にしてください。

プロンプト: [prompt]
読者: AI画像生成を試している日本語ユーザー
条件:
- 1行目で用途を明確にする
- 手順は3つ以内
- 便利さが伝わるが煽りすぎない
- 最後に「コピペ用」を自然に入れる
\`\`\`

**文章校正**

\`\`\`
次の文章を、自然な日本語に校正してください。
意味は変えず、冗長な表現を削り、読みやすい段落に分けてください。
修正後に、直した理由を3点だけ説明してください。

文章:
[text]
\`\`\``,
      },
      {
        title: 'Stable Diffusion・Midjourney用に変換する',
        content: `ChatGPTは、自然文を画像生成AI向けのプロンプトに変換する用途でも使えます。ポイントは、**描写要素を分解してから変換する**ことです。

**変換テンプレート**

\`\`\`
次の日本語の画像イメージを、Stable DiffusionとMidjourneyで使える英語プロンプトに変換してください。

入力:
[日本語のイメージ]

出力:
1. Stable Diffusion prompt
2. Stable Diffusion negative prompt
3. Midjourney prompt
4. 重要な要素の分解表（被写体 / 構図 / 服装 / 色 / 背景 / 光）

条件:
- Stable Diffusionはカンマ区切りのタグ形式
- Midjourneyは自然な英語フレーズ
- 人物の顔崩れ、手崩れ、文字混入を避けるnegativeも入れる
\`\`\`

この変換を使うと、ChatGPTで考えたアイデアを <a href="/tools/stable-diffusion" class="text-sky-600 hover:underline">Stable Diffusion</a> や <a href="/tools/midjourney" class="text-sky-600 hover:underline">Midjourney</a> のプロンプト集へ展開しやすくなります。横長画像を縦長SNS向けに再構成したい時は、変換後の prompt に <a href="/guides/image-aspect-ratio-916-prompt-guide" class="text-sky-600 hover:underline">16:9を9:16にする画像生成プロンプト</a> の制約文を足すと安定します。`,
      },
      {
        title: '✨ 関連プロンプト集 — ChatGPT 実例',
        content: `用途別にそのまま使える ChatGPT プロンプト実例です。画像生成・写真編集・文章作成を混ぜず、目的ごとに選んでください。

- [実験レポート作成](/prompt/chatgpt-lab-report-writing)
- [医師の白衣に着せ替え](/prompt/uniform-medical-doctor-white-coat)
- [日本運転免許証用証明写真変換](/prompt/id-photo-chatgpt-japan-license)
- [語彙力強化](/prompt/chatgpt-vocabulary-building)
- [文章校正・推敲](/prompt/chatgpt-writer-proofreader)
- [SEO 記事最適化](/prompt/chatgpt-seo-article)
- [LinkedIn 投稿制作](/prompt/chatgpt-linkedin-post-creator)

→ [ChatGPT 全プロンプト集](/tools/chatgpt)`,
      },
    ],
    faq: [
      { q: 'ChatGPTプロンプトは日本語と英語どちらで書くべきですか？', a: '文章作成や要約は日本語で問題ありません。画像生成やStable Diffusion・Midjourneyへの変換では、最終出力を英語にすると再利用しやすくなります。' },
      { q: 'ChatGPT画像生成のプロンプトで一番重要なことは？', a: '「何を変えないか」を明示することです。顔、髪型、服装、構図、背景など保持したい要素を書かないと、画像全体が別物になりやすくなります。' },
      { q: 'ChatGPTとClaudeでプロンプトの書き方は違いますか？', a: '基本は共通です。Claudeは長文の整理や分析、ChatGPTは画像生成指示・コード生成・短い反復改善に使いやすい傾向があります。用途に応じて同じテンプレートを調整してください。' },
    ],
  },
  'prompt-language-game': {
    sections: [
      {
        title: 'なぜあなたのプロンプトは機能しないのか',
        content: `「条件を細かく書いたのに、AIが思った通りに動かない」「JSON形式で出力させようとしたら、少しでも入力が変わると壊れる」——プロンプトを書いていて、こんな経験はありませんか？

実は多くの人が、プロンプトを「コード」のように書いてしまっています。複雑な変数、厳密な出力フォーマット、分岐条件の羅列。AIを「感情のないコンパイラ」として扱い、ルールでガチガチに縛ろうとする発想です。

しかし、最新のChatGPTやClaudeの真価を引き出すには、まったく違うアプローチが必要です。その答えは、20世紀最大の哲学者ルートヴィヒ・ヴィトゲンシュタインの「大転換」のなかにあります。`,
      },
      {
        title: '前期ヴィトゲンシュタイン：言語は「世界の鏡」である',
        content: `若き日のヴィトゲンシュタインは、主著『論理哲学論考』の中で次のように主張しました。

> 言語は世界の論理的写像（鏡）である。

つまり、言葉と現実は「1対1」で厳密に対応すべきであり、曖昧さは許されない、という考え方です。すべての文は明確な真偽を持ち、論理的に分析できるはずだ——これが前期ヴィトゲンシュタインの世界観でした。

この発想は、私たちがプロンプトを書く時の発想とそっくりです。「Aの場合はBを出力、Cの場合はDを出力」「必ずJSONで返せ」「次のスキーマに従え」——AIを論理回路のように扱い、入力と出力を厳密に対応させようとするのです。

この方法には致命的な弱点があります。**少しでも条件が外れると、回答全体が崩壊してしまう**のです。現実の対話は無限のバリエーションを持つのに、有限のルールでそれを縛ることは原理的に不可能だからです。`,
      },
      {
        title: '後期ヴィトゲンシュタイン：言語は「道具箱」である',
        content: `その後、ヴィトゲンシュタイン自身が自らの理論を覆します。遺稿『哲学探究』の中で、彼は画期的な概念を提示しました。

> 言語の意味とは、その使用である。

言葉は死んだ「鏡」ではなく、ハンマーやノコギリ、ドライバーが入った「道具箱」のようなものだ、と。同じハンマーでも、釘を打つこともできれば、壁を壊すこともできる。意味は道具そのものではなく、それを「どう使うか」にあるのです。

この考え方を、ヴィトゲンシュタインは「**言語ゲーム**（Language Game）」と呼びました。言葉は孤立した記号ではなく、特定の状況・目的・参加者のなかで初めて意味を持つ。意味とは辞書の定義ではなく、その時の文脈と意図によって生まれるものなのです。`,
      },
      {
        title: '「水！」が教えてくれること',
        content: `具体的な例を考えてみましょう。誰かが一言「水！」と叫んだとします。

前期ヴィトゲンシュタインの「鏡」の考え方なら、これは単なるH2Oという物質の描写です。しかし、現実にはそんなはずがありません。

- **砂漠で叫べば** → 「水を飲ませてくれ」（生存の意図）
- **火事の現場で叫べば** → 「水で火を消してくれ」（消火の意図）
- **絵画教室で叫べば** → 「水彩用の水を取って」（道具の要求）
- **レストランで叫べば** → 「水をください」（注文）

同じ言葉なのに、意味は完全に変わります。言葉の意味は辞書的な定義ではなく、その時の「**状況**」と「**目的**」によって決まるのです。

これは、AIへのプロンプトにも全く同じことが言えます。「箇条書きで」という指示も、ビジネスメールの中なのか、技術ドキュメントの中なのか、入門教材の中なのかで、求められる粒度・トーン・構造は完全に変わります。文脈なしのルールは無力なのです。`,
      },
      {
        title: 'OpenAIとAnthropicの公式ガイドラインが証明する「後期哲学」',
        content: `驚くべきことに、トップAI企業であるOpenAIとAnthropic（Claude開発元）の公式プロンプトガイドラインは、すべて「後期ヴィトゲンシュタイン」の哲学を裏付けています。

**1. 十分な文脈を与える（Give Context）**
孤立した指示ではなく、背景・目的・対象読者・制約条件を共有します。AIは「言語ゲームの舞台」を理解して初めて、正しい意図を汲み取れます。

**2. 具体例を示す（Provide Examples / Few-Shot）**
抽象的なルールを延々と定義するより、「実際の使用例」を2〜3個見せる方が圧倒的に効果的です。ヴィトゲンシュタインが「意味は使用である」と言ったように、AIも「使い方の実例」から意図を学びます。

**3. 優秀なインターンとして扱う**
Anthropicの公式ドキュメントでは、Claudeへのプロンプトを「優秀だが新人のインターンに仕事を依頼する」イメージで書くことを推奨しています。疑似コードで命令するのではなく、**意図を共有する対話**を行う、ということです。

これらは偶然ではありません。最新のLLMは、もはや「指示待ちの機械」ではないのです。`,
      },
      {
        title: '結論：プロンプトは「対話」である',
        content: `「完璧でエラーの起きない長文プロンプト」を書こうと消耗するのはやめましょう。これからは「**どう制約を書くか**」ではなく、「**どう文脈と意図を伝えるか**」へシフトする時代です。

プロンプトを書くことは、プログラミングではありません。AIという知性との、高度な「**言語ゲーム**」なのです。

実践的に言えば、次の3つを意識するだけでプロンプトの質は劇的に変わります：

1. **背景を語る** — なぜそれが必要なのか、誰のためなのか、どう使われるのか
2. **例を見せる** — 抽象ルールより、理想の出力例を1〜3個
3. **対話する** — 完璧を1回で求めず、出力を見て調整する

AIの進化は「前期（論理）」から「後期（言語ゲーム）」へ。この視点を持つだけで、ChatGPTやClaudeがあなたの真のパートナーになります。`,
      },
      {
        title: '✨ 関連プロンプト集 — 言語学習・文章系',
        content: `本ガイドの言語学習・文章生成のテクニックを使った Claude / ChatGPT 実例集。

- [学術論文執筆アドバイザー - Claude](/prompt/claude-academic-writing-advisor)
- [論文執筆 - Claude プロンプト](/prompt/claude-research-paper)
- [語彙力強化 - ChatGPT](/prompt/chatgpt-vocabulary-building)
- [読解力向上 - ChatGPT](/prompt/chatgpt-reading-comprehension)
- [ディベート準備 - ChatGPT](/prompt/chatgpt-debate-preparation)
- [メール作成 - Claude](/prompt/claude-professional-email)

→ [ライティング系プロンプト一覧](/prompts/writing)`,
      },
    ],
    faq: [
      {
        q: 'プロンプトに厳密なルールやJSON出力指定は完全に不要ですか？',
        a: 'いいえ、不要というわけではありません。データ処理や API 連携など、機械的な厳密さが本当に必要な場面では有効です。ただし、その場合でも「なぜその形式が必要なのか」という文脈を併せて伝えることで、AI の崩壊しにくさが大きく変わります。ルールは「補助」、文脈と意図が「主役」と考えるのが本質的なアプローチです。',
      },
      {
        q: 'Few-Shot プロンプティングとはどう違うのですか？',
        a: 'Few-Shot は「言語ゲーム」哲学の最も実践的な応用です。「水！」の例で言えば、同じシーンの実例を2〜3個見せることで、AIに「この状況での意図」を理解させる手法です。ヴィトゲンシュタインが「意味は使用である」と言った通り、抽象的な定義よりも実例の方がはるかに効率的に意図を伝えられます。',
      },
      {
        q: 'この考え方はChatGPTとClaudeのどちらでも有効ですか？',
        a: 'はい、両方で有効です。むしろ最新世代のモデル（GPT-4o、Claude 3.5 Sonnet 以降）になるほど、文脈理解力が高くなっているため、この「言語ゲーム」アプローチの効果が大きくなります。Gemini や国産モデルでも同様のアプローチが有効です。',
      },
      {
        q: '画像生成 AI（Stable Diffusion / Midjourney）にも同じ考え方が当てはまりますか？',
        a: '部分的に当てはまります。Stable Diffusion はトークンベースの解釈なので「キーワード列挙」スタイルが今も主流ですが、Midjourney V6 以降や DALL-E 3 は自然言語の文脈理解力が高く、「シーン全体を描写する」スタイルの方が良い結果を生みます。テキスト AI ほど顕著ではないものの、文脈と意図を伝える発想は画像生成にも応用できます。',
      },
    ],
  },
  'hairstyle-prompt-guide': {
    sections: [
      {
        title: '髪型プロンプトの基本 — 長さ×スタイル×色の 3 軸',
        content: `AI画像生成で髪型を指定するプロンプトは、以下の 3 軸の組み合わせで構成します：

**1. 長さ**: \`very long hair\` / \`long hair\` / \`medium hair\` / \`short hair\` / \`very short hair\`
**2. スタイル**: \`straight\` / \`wavy\` / \`curly\` / \`ponytail\` / \`twin tails\` / \`braid\` / \`bun\` / \`bob\`
**3. 色**: \`blonde\` / \`black hair\` / \`silver hair\` / \`pink hair\` / \`blue hair\`

基本テンプレート：
\`1 adult woman, adult, long wavy blonde hair, blue eyes, blunt bangs\`

さらに前髪（\`blunt bangs\` / \`side-swept bangs\` / \`parted bangs\`）と質感（\`silky\` / \`fluffy\` / \`glossy\`）を加えると精度が上がります。

**重要ポイント**: 髪型は他の要素（服装・ポーズ）より**プロンプトの前方に書く**と優先されます。また \`(twin tails:1.2)\` のように重み付けを加えると AI が確実に認識しやすくなります。

**髪型別の詳しいガイド**: <a href="/guides/twintail-prompt-guide">ツインテール</a> / <a href="/guides/ponytail-prompt-guide">ポニーテール</a> / <a href="/guides/braid-prompt-guide">三つ編み</a> / <a href="/guides/bangs-prompt-guide">前髪</a> / <a href="/guides/male-hairstyle-prompt-guide">男性の髪型</a> / <a href="/guides/short-hair-prompt-guide">ショートヘア</a>

自分の写真で髪型を試すときは、タグの列ではなく文で書きます。手順は [ChatGPTの髪型プロンプト](/guides/chatgpt-hairstyle-prompt-guide) です。このページの英語タグは、Stable Diffusion と NovelAI の書き方です。

ツインテールの種類と書き方は<a href="/guides/twintail-prompt-guide">ツインテールのプロンプト</a>で詳しく解説

詳しいガイド: [前髪](/guides/bangs-prompt-guide) / [ロングヘア・ストレート](/guides/long-hair-prompt-guide) / [三つ編み・編み込みプロンプト｜英語 braid・おさげの一覧【コピペ】](/guides/braid-prompt-guide) / [ツインテール](/guides/twintail-prompt-guide) / [髪色](/guides/hair-color-prompt-guide) / [ハーフアップ](/guides/half-up-hair-prompt-guide) / [ストレートヘア](/guides/straight-hair-prompt-guide) / [黒髪](/guides/black-hair-prompt-guide) / [ショートヘア](/guides/short-hair-prompt-guide)

根元から毛先へ色が移る髪は [グラデーションヘアのプロンプト](/guides/gradient-hair-prompt-guide) です。`,
      },
      {
        title: '女性キャラ定番ヘアスタイル 20 選とコピペ呪文',
        content: `すぐに使える 20 種類の髪型プロンプトです：

**ロング系**:
1. \`long straight hair\` — ストレートロング
2. \`very long hair, waist-length\` — 超ロング
3. \`long wavy hair\` — ウェーブロング
4. \`long curly hair\` — カーリーロング

**ミディアム系**:
5. \`medium hair, shoulder-length\` — 肩丈
6. \`bob cut\` — ボブ
7. \`long bob, lob\` — ロングボブ

**ショート系**:
8. \`short hair\` — ショート
9. \`short bob\` — ショートボブ
10. \`pixie cut\` — ピクシーカット
11. \`very short hair, buzz cut\` — ベリーショート

短い髪の種類、成人の男女の書き分け、伸びたときの直しは [ショートヘアのプロンプト](/guides/short-hair-prompt-guide) です。この一覧は入口で、種類がぶつかるときは先のページで一つに絞ります。

**アップスタイル系**:
12. \`ponytail\` — ポニーテール
13. \`high ponytail\` — 高めポニテ
14. \`side ponytail\` — サイドポニテ

高さ、長さ、リボン、後ろから束を見せる書き方は [ポニーテールのプロンプト](/guides/ponytail-prompt-guide) です。この一覧は入口で、結びの位置を一つに絞るときは先のページです。
15. \`bun, hair bun\` — お団子
16. \`double bun\` — ダブルお団子

**ツインテール系**:
ツインテールのプロンプトは[専用ガイド](/guides/twintail-prompt-guide)です。上だけを結んで残りを下ろす形は [ツーサイドアップのプロンプト](/guides/two-side-up-prompt-guide) です。
17. \`twin tails, twintails\` — ツインテール
18. \`low twin tails\` — 低めツインテ

成人を描くときは \`adult woman\` とブラウスなど大人の服を一緒に書きます。例: \`1 adult woman, black hair, low twintails, hair ribbon, white blouse, cafe, upper body\`

<a href="/guides/twintail-prompt-guide" class="text-sky-600 hover:underline">ツインテールの種類・位置・崩れ対策 → ツインテールのプロンプト</a>

ロングの長さは <a href="/guides/long-hair-prompt-guide" class="text-sky-600 hover:underline">ロングヘアプロンプト</a>、三つ編み・編み込みは <a href="/guides/braid-prompt-guide" class="text-sky-600 hover:underline">三つ編み・編み込みプロンプト｜英語 braid・おさげの一覧【コピペ】</a>、前髪の形は <a href="/guides/bangs-prompt-guide" class="text-sky-600 hover:underline">前髪プロンプト</a> です。

**その他人気**:
19. \`braid, french braid\` — 三つ編み
20. \`hime cut\` — 姫カット（前髪ぱっつん＋サイド長め）`,
      },
      {
        title: '髪色指定 — 単色からグラデーション・インナーカラーまで',
        content: `**基本色**: blonde, brunette, black hair, red hair, silver hair, blue hair, pink hair, purple hair, green hair, white hair

黒髪の濃さ、光、マッシュは [黒髪のプロンプト](/guides/black-hair-prompt-guide) です。この節は、色の名前を並べる入口です。

**具体的な色名で精度を上げる**:
- 赤系: crimson, scarlet, auburn, ginger, copper
- 青系: navy blue, cerulean, azure, teal
- ピンク系: light pink, hot pink, salmon pink, rose gold
- 銀系: platinum blonde, silver white, ash gray

**グラデーション（2色の移行）**:
\`gradient hair, pink to blue\` — ピンク→青のグラデ
\`ombre hair, dark roots to blonde tips\` — 根元暗→毛先明
\`split color hair, half black half white\` — 左右半分ずつ

**インナーカラー（隠れた色）**:
\`inner color hair, black hair with hidden red underneath\`
\`peek-a-boo highlights, blonde with purple under layer\`

**メッシュ・ハイライト**:
\`streaked hair, black with pink highlights\`
\`highlighted hair, blonde with caramel streaks\`

**色滲み防止**: 髪色が服に移る場合は BREAK 構文で分離: \`(pink gradient hair:1.2) BREAK (white dress:1.2)\`。CutOff 拡張で「pink:hair」と固定するのも有効です。

髪色だけを詳しく見るなら <a href="/guides/hair-color-prompt-guide" class="text-sky-600 hover:underline">髪色プロンプト一覧</a>（メッシュ、インナーカラー、グラデーション、ツートン）です。`,
      },
      {
        title: '髪の動き・質感表現で画像のクオリティを上げる',
        content: `髪型の「名前」だけでなく「動き」と「質感」を加えると、画像のクオリティが劇的に向上します。

直毛のツヤ、分け目、風、波を止める負向は [ストレートヘアのプロンプト](/guides/straight-hair-prompt-guide) です。この節は、質感の名前を並べる入口です。

**質感キーワード**:
- \`silky, smooth\` — 絹のような滑らかさ（ストレート向き）
- \`glossy, shiny\` — 光沢のあるツヤ髪
- \`fluffy, voluminous\` — ふわふわのボリューム感
- \`wet hair\` — 濡れた質感（雨・シャワーシーン）
- \`messy hair, tousled\` — 無造作ヘア
- \`bedhead\` — 寝起きの乱れ髪

**動きキーワード**:
- \`flowing hair\` — 流れるような髪（最も汎用的）
- \`windswept hair, hair blowing in wind\` — 風になびく
- \`floating hair\` — 無重力で浮遊する髪（ファンタジー向き）
- \`hair over one eye\` — 片目に髪がかかる（ミステリアス）

**おすすめ組み合わせ**:
\`1woman, adult, mature female, long silver hair, silky, flowing hair, wind, soft lighting\` — 風にたなびく銀髪美人
\`1woman, adult, mature female, short messy hair, bedhead, morning light, pajamas\` — 寝起きの自然な可愛さ

**品質安定のネガティブ**: \`bad hair, ugly hair, bald spot, hair clipping through body\``,
      },
      {
        title: '髪飾り・ヘアアクセサリーでキャラの個性を際立たせる',
        content: `種類ごとの英語と、髪型への合わせ方は [髪飾りのプロンプト](/guides/hair-accessory-prompt-guide) です。

髪飾りはキャラクターの個性を一瞬で伝えるアクセント。ジャンル別に定番をまとめます：

**日常系**:
\`hair ribbon, red\` / \`hair clip, star-shaped\` / \`scrunchie\` / \`headband\`

**和風**:
\`kanzashi, japanese hair ornament\` / \`flower in hair, cherry blossom\` / \`tsumami kanzashi\`

**ゴシック・ダーク**:
\`black lace headband\` / \`dark rose hair ornament\` / \`skull hairpin\` / \`thorny crown\`

**ファンタジー**:
\`tiara\` / \`magical hairpin, glowing\` / \`crystal hair ornament\` / \`feathered headpiece\`

**アイドル・華やか**:
\`hair bow, large\` / \`glitter hair accessories\` / \`flower crown\` / \`butterfly hair clip\`

**重要テクニック**:
髪飾りは AI が省略しがちなため、**(hair ribbon:1.3)** のように重み付け 1.3 以上を推奨します。複数の髪飾りを同時に指定すると競合しやすいので、1-2 個に絞るのがコツ。

実践テンプレート：
\`1woman, adult, mature female, long black hair, hime cut, (red hair ribbon:1.3), blunt bangs, white blouse, long skirt, gentle smile, cafe background, anime style, masterpiece\``,
      },
      {
        title: '✨ 関連プロンプト集 — すぐ試せる髪型サンプル',
        content: `本ガイドで紹介した髪型表現テクニックを使ったプロンプトです。クリックで詳細ページに移動、ログイン後にサイト内で実行できます。

- [ストレートロングの黒髪ヘアスタイル](/prompt/straight-long-black-hair-glossy)
- [ツインテール金髪の大人の女性](/prompt/twintail-blonde-sailor-outfit)
- [赤髪ビジネスウーマン 正装スーツ](/prompt/red-hair-business-suit-portrait)
- [レトロ風ツートンカラーヘア](/prompt/two-tone-red-white-retro-hair)
- [魔法のエルフ戦士 編み込み髪型](/prompt/elf-warrior-braided-hair)
- [花髪・水彩画風 大人の女性ポートレート](/prompt/flower-hair-watercolor-girl-mj)

→ [全ての髪型プロンプト一覧（カテゴリページ）](/prompts/hairstyle)`,
      },
    ],
    faq: [
      {
        q: '髪型プロンプトは ChatGPT でも使えますか？',
        a: '2026年12月時点で、ChatGPT は画像の生成と編集ができます。仕様は変わることがあります。自分の写真で髪型を試す手順は [ChatGPTの髪型プロンプト](/guides/chatgpt-hairstyle-prompt-guide) です。このページの英語タグは Stable Diffusion と NovelAI の書き方です。ChatGPT や Gemini では、タグの列ではなく文で書いてください。',
      },
      {
        q: '髪型が指定と違うものが出てきます',
        a: '髪型キーワードの位置をプロンプトの前方に移動し、(keyword:1.2-1.3) で重み付けしてください。それでも安定しない場合は、ネガティブに意図しない髪型を明示します（例: ロングが欲しいのにショートが出る場合は「short hair」をネガティブに追加）。モデルによっても得意な髪型が異なるため、2-3 モデルで試すのも有効です。',
      },
      {
        q: '髪色が服や背景に滲みます（color bleeding）',
        a: 'BREAK 構文で髪と服を分離するのが最も手軽です: 「(red hair:1.2) BREAK (white dress:1.2)」。CutOff 拡張機能で「red:hair」とトークンを固定する方法もあります。ネガティブに「color bleeding, miscolored」を入れるのも効果的。特にピンク×白、赤×青の組み合わせで起きやすいので注意してください。',
      },
      {
        q: 'グラデーションヘアが上手く出ません',
        a: '「gradient hair, [color1] to [color2]」の形式で書き、重み付け (gradient hair:1.3) を加えてください。Stable Diffusion では CFG スケールを 9-11 に設定すると色の分離が安定します。うまくいかない場合は img2img の Inpaint で髪だけ塗り直す方法もあります。',
      },
    ],
  },
  'anime-prompt-guide': {
    sections: [
      {
        title: 'アニメプロンプトの基本 — キャラクター設計の 4 要素',
        content: `アニメ風 AI イラストを生成するプロンプトは、以下の 4 要素を順番に記述するのが基本です：

**1. 人物指定**: 成人の人数（例: \`1 adult woman\` / \`1 adult man\`）
**2. 外見特徴**: 髪色・髪型・目の色・体型（例: \`long silver hair, blue eyes\`）
**3. 服装・装備**: 大人の服・ファンタジー・カジュアルなど（例: \`white blouse, navy skirt\`）
**4. ポーズ・背景**: 構図と場面（例: \`standing on a city street, sunset\`）

この 4 要素を組み合わせた基本テンプレート：
\`1 adult woman, long silver hair, blue eyes, white blouse, navy skirt, standing on a city street, sunset, anime style, masterpiece, best quality\`

最後に品質タグ（\`masterpiece, best quality, ultra detailed\`）を追加し、ネガティブに \`(worst quality, low quality:1.4), bad anatomy, bad hands\` を入れるのが定石です。同じ顔を三面図にまとめるときは [キャラクターシートのプロンプト](/guides/character-sheet-prompt-guide) です。`,
      },
      {
        title: '画風・年代指定 — レトロからモダンまで',
        content: `プロンプトに画風キーワードを加えると、年代や作画スタイルを狙い撃ちできます：

**90s アニメ風**（90年代のセルアニメ調）:
\`90s anime, retro anime, cel animation, thick outlines, saturated colors\`

**モダンアニメ風**（深夜アニメ調）:
\`modern anime, clean lineart, vibrant colors, detailed shading\`

**水彩の田園**（やわらかい光と、丘のある背景）:
\`watercolor, soft lighting, pastoral background, gentle hills, painted sky\`

**劇的な空**（雲と、低い太陽の光）:
\`dramatic sky, lens flare, detailed clouds, golden hour, painted clouds\`

**セル画風**（フラットで古典的）:
\`cel shading, flat color, bold outlines, limited palette\`

**水墨画風**:
\`sumi-e, ink wash painting, traditional japanese art, minimalist\`

画風キーワードは品質タグの**前**に書くと優先度が上がります。「anime style」とリアル系キーワード（photorealistic）は相性が悪いため混ぜないでください。

画風を一覧で探す → [画風プロンプト一覧](/guides/art-style-prompt-guide)。アニメ以外の画風（厚塗り・水彩・油絵・ドット絵など）も同じページです。`,
      },
      {
        title: '表情・感情描写でキャラクターに命を吹き込む',
        content: `表情指定は画像の物語性を決める重要な要素です。単純な指定から複合表現まで：

**基本の表情**:
- 笑顔: \`smile, gentle smile, grin, smirk, laughing\`
- 悲しみ: \`crying, tears, sad expression, melancholic\`
- 怒り: \`angry, frown, fierce eyes, clenched teeth\`
- 驚き: \`surprised, wide eyes, open mouth, shocked\`

**複合表現（物語性を出す）**:
\`gentle smile, looking at viewer, slight blush, wind in hair\`（穏やかで親しみやすい）
\`tears in eyes, forced smile, rain background\`（切なさ）
\`confident smirk, arms crossed, dramatic lighting\`（強さ）

**視線指定**:
- \`looking at viewer\` — カメラ目線（最も人気）
- \`looking away\` — 視線を外す
- \`looking up\` — 上目遣い
- \`closed eyes\` — 瞑想的・安らか

NovelAI では表情タグが特に精密で、\`(gentle smile:1.2)\` のように重み付けすると微妙なニュアンスが出ます。タグの一覧とネガティブは <a href="/guides/stable-diffusion-expression-prompt" class="text-sky-600 hover:underline">Stable Diffusion 表情プロンプト</a> にまとめています。`,
      },
      {
        title: 'アニメ系モデル選び — 目的別おすすめ',
        content: `Stable Diffusion のアニメ系モデルは非常に多く、目的に合った選択が重要です：

**初心者向け（汎用）**:
- **Anything V5** — 安定感のある汎用アニメモデル。迷ったらこれ
- **Counterfeit V3** — 美麗な色彩表現。背景も綺麗

**高品質イラスト**:
- **MeinaMix** — リアル寄りのアニメ調。大人っぽいキャラに最適
- **AnimagineXL** — SDXL ベースの最新鋭。高解像度・高ディテール

**特定用途**:
- **Cetus-Mix** — ファンタジー系に強い
- **AbyssOrangeMix** — ダーク系・スタイリッシュ

**Midjourney**:
- **niji 5** — アニメ特化モード。\`--niji 5 --style expressive\` で鮮やかなアニメ風
- niji 以外でも \`anime style\` キーワードで対応可能

**モデル比較のコツ**: 同じプロンプトで 3-4 モデルを試して好みの絵柄を見つけるのが最速です。Civitai や Hugging Face でモデルの比較画像を事前確認するのも有効。`,
      },
      {
        title: 'アニメキャラ設計の実践テンプレート 5 選',
        content: `すぐに使える実践的なアニメキャラクタープロンプトです：

**1. 街角の主人公（成人の女性）**:
\`1 adult woman, brown hair, ponytail, brown eyes, white blouse, navy skirt, standing on a city street, sunset, anime style, masterpiece, best quality\`

**2. ファンタジー魔法使い**:
\`1woman, adult, mature female, long silver hair, purple eyes, mage robe, glowing staff, floating runes, magical aura, dark fantasy, castle background, detailed, anime style\`

**3. サイバーパンクキャラ**:
\`1man, adult, mature male, short white hair, cyberpunk, neon jacket, futuristic city, rain, reflections, dark atmosphere, detailed lighting, anime style\`

**4. 日常系キャラ（カフェ）**:
\`1woman, adult, mature female, short bob, blonde hair, casual outfit, hoodie, sitting at cafe, coffee cup, warm lighting, cozy atmosphere, slice of life, anime style\`

**5. バトルシーン**:
\`1woman, adult, mature female, red hair, twin tails, dynamic pose, sword slash, action lines, dramatic angle, battle scene, fire effects, (anime style:1.2), masterpiece\`

各テンプレートの構成は「人物 → 外見 → 服装 → ポーズ → 背景 → スタイル → 品質」の順です。要素を差し替えるだけで無限のバリエーションが作れます。`,
      },
      {
        title: 'ChatGPT 画像生成でアニメ風にするプロンプト例',
        content: `ChatGPT や Gemini の画像生成は、タグの並びより自然文の方が安定します。成人、髪型、服、場所、画風を一つの文にしてください。

**日本語**

\`\`\`
成人の女性。銀髪のロング、青い目、白いブラウスと紺のスカート。
夕暮れの街角に立ち、カメラを見て穏やかに微笑む。
アニメ風、セル画の塗り、清潔な線。
\`\`\`

**英語**

\`\`\`
An adult woman with long silver hair and blue eyes, wearing a white blouse and a navy skirt,
standing on a city street at sunset, looking at the camera with a gentle smile.
Anime style, cel shading, clean line art.
\`\`\`

Stable Diffusion や NovelAI では、上のテンプレートの英語タグに戻してください。Midjourney の niji では、英語の文のうしろに \`--niji\` を足せます。`,
      },
      {
        title: '✨ 関連プロンプト集 — アニメイラスト実例',
        content: `本ガイドのアニメスタイル表現テクニックを使ったプロンプトです。ポートレート・キャラデザ・水墨画風・80 年代アニメまで幅広く。

- [animeプロンプト基礎](/prompt/anime-prompt-f061b77b)
- [美しいアニメ女性キャラクター 宇宙](/prompt/anime-girl-space-03)
- [初音ミクの水墨画風イラスト](/prompt/hatsune-miku-ink-wash-japanese)
- [アニメキャラクターデザイン ネオン](/prompt/anime-char-neon-07)
- [オレンジヘアポニーテール キャラクター](/prompt/orange-hair-braid-multicolor-jacket)
- [80 年代アニメ宇宙戦士女性 DALL-E](/prompt/dalle-1980s-anime-space-opera-girl)

→ [全てのアニメプロンプト](/prompts/anime)`,
      },
    ],
    faq: [
      {
        q: 'アニメ風とリアル風を混ぜたい場合は？',
        a: 'MeinaMix のようなリアル寄りアニメモデルを使い、「semi-realistic, anime-inspired」をキーワードに追加します。Midjourney なら niji モードを OFF にして「anime-inspired, detailed」と記述するとリアルに寄せたアニメ風が得られます。ただし「anime style」と「photorealistic」は相性が悪いため、同時に入れると品質が不安定になります。',
      },
      {
        q: '特定のアニメキャラクターに似せるには？',
        a: 'キャラ名を直接入れるとある程度似ますが、著作権リスクがあります。安全な方法は、キャラの外見特徴を分解して記述すること。例えば初音ミクなら「twin teal tails, black detached sleeves, gray pleated skirt, tie」のように衣装構成で暗示します。LoRA を使えば特定キャラの特徴を学習したモデルで高精度に再現できます。',
      },
      {
        q: 'アニメモデルで品質が安定しません',
        a: 'まず品質タグ「masterpiece, best quality, ultra detailed」とネガティブ「(worst quality, low quality:1.4), bad anatomy, bad hands, extra fingers」をテンプレ化してください。CFG スケールは 7-9 が安定圏。Sampler は DPM++ 2M Karras が定番。Step 数は 20-30 で十分です。それでも崩れる場合は、モデルのバージョンを変えるか、VAE を追加すると改善することがあります。',
      },
    ],
  },
  'cosplay-prompt-guide': {
    sections: [
      {
        title: 'コスプレプロンプトの基本構造',
        content: `コスプレプロンプトは、AIイラストで特定のアニメ・ゲームキャラクター、あるいは職業・世界観に合わせた衣装を再現するためのプロンプト技術です。

書き方には大きく2つのアプローチがあります：

**1. キャラ名直接指定** — 例: \`hatsune miku cosplay\`、\`rem cosplay\`。学習データに有名キャラが含まれていれば再現性は高いものの、著作権リスクが伴います。

**2. 衣装要素分解** — 例: \`twin teal hair, school uniform, black tie, detached sleeves\`。キャラ名を出さずに構成要素で描写する方式です。公開・販売する作品には圧倒的にこちらを推奨します。

どちらの方式でも、**構成要素を分解して並べる**スキルは欠かせません。髪色・髪型・衣装のパーツ・小物・背景を「上から下へ」順に記述すると、AI が各要素を正確に組み立てやすくなります。日常の私服やオフィスの服装タグは [服装プロンプト一覧](/guides/clothing-prompt-guide) です。魔法使いのローブとマントの部品は [マント・ローブのプロンプト](/guides/robe-cape-prompt-guide) です。季節のサンタコス（長袖のサンタ服）は [クリスマス・サンタコスのプロンプト](/guides/christmas-prompt-guide) です。

**本ガイドで扱う 5 つの定番ジャンル + 8 種のサブジャンル**:

- 🎓 **セーラー服プロンプト** — 夏服 / 冬服 / 黒セーラー / 関東風 / 関西風 / ツインテール × セーラー
- 🍵 **メイド服プロンプト** — 種類とパーツは [メイド服プロンプト](/guides/maid-outfit-prompt-guide)
- 🏫 **学校制服プロンプト** — ブレザー / 夏制服 / ダークアカデミア / 海外風 / 体操服
- ⛩️ その他定番 8 種 — 巫女 / ナース / チア / 着物 / 魔女 / バニー / 甲冑 / ゴシックドレス
- 📸 衣装ディテール × 撮影 × ツール別 × 困った時の対処法

各セクションでコピペ可能な英語プロンプトと、関連する <a href="/prompts/cosplay" class="text-sky-600 hover:underline">prompta.jp 公開 prompt</a>（サンプル画像つき）をリンクしています。`,
      },
      {
        title: '目的別：コスプレプロンプトの探し方',
        content: `コスプレ系の検索は「コスプレ プロンプト」だけでなく、具体的な衣装名で探されることが多いです。まず目的に近いテンプレートを選び、色・髪型・小物だけ差し替えると失敗が少なくなります。

| 探している内容 | 使う英語キーワード | このページの該当テンプレ |
|---|---|---|
| コスプレ プロンプト | cosplay photo, detailed costume, studio lighting | 基本構造 + ツール別設定 |
| セーラー服 プロンプト | sailor uniform, sailor collar, pleated skirt | セーラー服テンプレ |
| メイド服 プロンプト | maid outfit, white apron, frilled headdress | メイド服テンプレ |
| 制服 プロンプト | school uniform, blazer, pleated skirt, school tie | 学校制服テンプレ |
| 和風コスプレ | miko costume, kimono, shrine maiden, hakama | その他定番 8 種 |
| ファンタジー衣装 | fantasy armor, witch costume, gothic dress | その他定番 8 種 |

衣装名だけだと AI が省略しやすいので、**衣装名 + 必須パーツ + 撮影/画風**の 3 層で書くのが基本です。例: \`sailor uniform, sailor collar, pleated skirt, red ribbon, anime style\`。中世ヨーロッパ風のRPG衣装や騎士・魔法使いのパーツは [ファンタジー衣装プロンプト](/guides/fantasy-outfit-prompt-guide) に分けています。`,
      },
      {
        title: 'セーラー服プロンプト — 夏服 / 冬服 / 黒セーラー まで全パターン',
        content: `**セーラー服プロンプト**は AI コスプレ生成で最も検索される定番ジャンルです。AI モデルは「sailor uniform」「serafuku」というワードを学習データで頻繁に見ているため再現性が高く、ディテール指定でバリエーションが豊富に出せます。

**1. 王道セーラー服 — 関東風白セーラー × 紺スカート**

\`\`\`
1 adult woman, adult, cosplay, sailor uniform, white sailor blouse, navy pleated skirt,
red ribbon, sailor collar, knee-high white socks, brown loafers,
photo studio, costume event, soft lighting, full body shot,
(masterpiece:1.2), (best quality:1.4)
\`\`\`

→ サンプル: <a href="/prompt/sailor-uniform-pleated-skirt" class="text-sky-600 hover:underline">セーラー服 × プリーツスカート</a> / <a href="/prompt/blue-serafuku-school-uniform" class="text-sky-600 hover:underline">ブルーセーラー服</a>

**2. 夏セーラー服 — 半袖白セーラー**

\`\`\`
1 adult woman, adult, cosplay, summer sailor uniform, short sleeves white sailor blouse,
navy pleated skirt, blue ribbon, sailor collar, knee-high socks,
bright photo studio, costume event, full body shot,
(summer uniform:1.2), (white sailor:1.2)
\`\`\`

**ネガティブ**: \`long sleeves, winter uniform, dark colors, child, kid, toddler, baby, loli, shota, teen, underage, baby face\`

**3. 冬セーラー服 — 長袖紺色**

\`\`\`
1 adult woman, adult, cosplay, winter sailor uniform, long sleeves navy sailor blouse,
navy pleated skirt, white scarf, sailor collar, dark tights, boots,
photo studio, cool lighting, costume event, full body shot,
(winter uniform:1.2), (long sleeves:1.2)
\`\`\`

**4. 黒セーラー服 — 関西風 / 個性派**

\`\`\`
1 adult woman, adult, cosplay, black sailor uniform, black sailor blouse with white collar,
black pleated skirt, white ribbon, knee-high black socks, loafers,
photo studio, evening lighting, costume event, full body shot,
(black sailor:1.3), studio costume photo
\`\`\`

**5. ツインテール × セーラー服 — 王道アイドル組合せ**

\`\`\`
1 adult woman, adult, cosplay, blonde twintails hair, sailor uniform, white sailor blouse,
navy pleated skirt, red ribbon, knee-high socks, loafers,
studio window light, photo studio, costume event, full body shot, soft anime illustration,
(twintails:1.2), (sailor uniform:1.2)
\`\`\`

→ サンプル: <a href="/prompt/twintail-blonde-sailor-outfit" class="text-sky-600 hover:underline">ツインテール × ブロンドセーラー</a> / <a href="/prompt/blonde-long-hair-sailor-outfit" class="text-sky-600 hover:underline">ロングブロンド × セーラー</a>

**6. 読書するセーラー服 — 落ち着いた構図**

\`\`\`
1 adult woman, adult, cosplay, sailor uniform, sitting by window reading book,
soft afternoon light streaming in, peaceful expression,
white blouse navy skirt red ribbon, medium shot,
(sailor uniform:1.2), romantic manga aesthetic
\`\`\`

→ サンプル: <a href="/prompt/sailor-uniform-window-reading" class="text-sky-600 hover:underline">窓辺で読書するセーラー服</a>

**セーラー服特有のコツ**:

- **\`serafuku\`** = 日本語ローマ字でセーラー服を指定する Danbooru タグ。アニメ系モデルで特に効く
- **色は 3 要素分けて指定**: 上着色 / スカート色 / リボン色 — 「navy sailor」だけだと AI が解釈ブレ
- **\`sailor collar\`** を明示すると襟のセーラーカラーが安定描写
- **\`pleated skirt\`** = プリーツスカート、必須キーワード（無いとフレアスカートになる）
- 夏服 / 冬服は **\`short sleeves\`** / **\`long sleeves\`** を必ず明示
- アニメ系モデル（NovelAI / Counterfeit）が最も得意。実写系（Realistic Vision）でも自然に出る

**ネガティブプロンプト（汎用）**: \`fake wig, cheap cosplay, wrinkled clothes, mismatched uniform, bad anatomy, child, kid, toddler, baby, loli, shota, teen, underage, baby face\`

全 8 件のセーラー服 prompt + サンプル画像は <a href="/tag/%E3%82%BB%E3%83%BC%E3%83%A9%E3%83%BC%E6%9C%8D" class="text-sky-600 hover:underline">/tag/セーラー服</a> で公開中。`,
      },
      {
        title: 'メイド服は専用のページへ',
        content: `メイド服の種類、パーツ、色、ポーズ、髪型、靴、帽子は、成人のスタッフ向けの専用ページにまとめています。このページはコスプレ全体の入口のままです。

<a href="/guides/maid-outfit-prompt-guide" class="text-sky-600 hover:underline">詳しくはメイド服プロンプト</a>

丈は長いスカートか、床までのドレスです。ここには部品の対応だけを残します。

| 部品 | 短い語 |
|---|---|
| ドレス | \`maid\`, \`long skirt\` |
| エプロン | \`apron\`, \`frilled apron\` |
| 頭 | \`maid headdress\` |

**長い丈の一例**

\`\`\`
1 adult woman, adult, cosplay, maid, maid headdress, frilled apron,
black dress, long skirt, long sleeves, white apron,
holding a tea tray, full body, standing
\`\`\`

ネガティブ:

\`\`\`
child, kid, toddler, baby, loli, shota, teen, underage, baby face,
bad anatomy, bad hands, extra fingers, short skirt
\`\`\`
`,
      },
      {
        title: '学校制服プロンプト — ブレザー / 夏服 / ダークアカデミア / 海外風',
        content: `**学校制服プロンプト**はセーラー服と並ぶ人気ジャンル。**ブレザー / セーラー服 / 体操服 / ダークアカデミア / 海外風 / 昭和レトロ**など多様なバリエーションが描けます。

**1. ブレザー制服 — 大人の衣装**

\`\`\`
1 adult woman, adult, cosplay, school blazer uniform, navy blazer with school emblem,
white blouse, red plaid tartan skirt pleated, school tie,
knee-high white socks, brown loafers, photo studio, costume event,
warm afternoon light, full body shot,
(school blazer:1.2), (plaid skirt:1.2)
\`\`\`

→ サンプル: <a href="/prompt/school-uniform-pleated-skirt" class="text-sky-600 hover:underline">学校制服 × プリーツスカート</a>

**2. 夏制服 — 半袖ブラウス × プリーツスカート**

\`\`\`
1 adult woman, adult, cosplay, summer school uniform, short sleeves white blouse,
gray pleated skirt, school tie, knee socks, loafers,
photo studio, costume event, soft daylight,
full body shot, (summer uniform:1.2),
slice of life anime style
\`\`\`

→ サンプル: <a href="/prompt/school-uniform-freckles-joy" class="text-sky-600 hover:underline">制服 × 笑顔のそばかすの大人の女性</a>

**3. ダークアカデミア制服 — 海外名門校風**

\`\`\`
1 adult woman, adult, cosplay, dark academia school uniform, dark green blazer,
white blouse, brown plaid skirt, brown knee-high socks,
oxford shoes, holding leather-bound books,
old library with tall shelves, golden hour through stained glass,
(dark academia:1.3), full body shot, oil painting aesthetic
\`\`\`

→ サンプル: <a href="/prompt/dark-academia-school-uniform" class="text-sky-600 hover:underline">ダークアカデミア制服</a>

**4. 海外風セーラー × ブレザー混合 — 英国系**

\`\`\`
1 adult woman, adult, cosplay, british school uniform, navy blazer with red trim,
white shirt with red tie, gray plaid skirt, knee-high socks,
oxford shoes, crest on blazer, photo studio, costume event,
full body shot, (british uniform:1.2),
studio costume photo
\`\`\`

**5. 体操服 — ジャージの全身**

\`\`\`
1 adult woman, adult, cosplay, track jacket, long pants,
white sneakers, fully clothed, standing pose,
photo studio, costume event, full body shot
\`\`\`

**6. 制服 × ネクタイを整えたスタジオ撮影**

\`\`\`
1 adult woman, adult, cosplay, school uniform, necktie neatly tied,
white blouse buttoned, long pleated skirt, loafers, fully clothed,
standing, neutral expression, photo studio, costume event,
(school uniform:1.2), full body shot
\`\`\`

→ サンプル: <a href="/prompt/untied-necktie-uniform-girl" class="text-sky-600 hover:underline">整えたネクタイの制服コスプレ</a>

**学校制服特有のコツ**:

- **ブレザー vs セーラー**: ブレザーの衣装なら \`school blazer\`、伝統的なセーラー服の衣装なら \`sailor uniform\`。着る人は大人の女性
- **\`plaid skirt\`** = タータンチェックスカート、ブレザー制服の定番
- **色配色**: \`navy blazer\` + \`red plaid\` / \`gray blazer\` + \`green plaid\` など 2 色組合せが最も自然
- **ネクタイ vs リボン**: \`school tie\` = ネクタイ、\`bow ribbon\` = リボン
- **季節別**: 夏は \`short sleeves\` \`summer uniform\`、冬は \`long sleeves\` \`winter blazer\` \`scarf\`
- 海外風は \`british uniform\` \`dark academia\` を衣装イベントのスタジオ写真として併用する

**ネガティブ（汎用）**: \`casual clothes, no tie, no skirt, mismatched colors, bad uniform, child, kid, toddler, baby, loli, shota, teen, underage, baby face\`

**さらに**: ポートレート系の制服プロンプトは <a href="/prompt/cinematic-portrait-student-uniform" class="text-sky-600 hover:underline">シネマティック制服ポートレート</a> / <a href="/prompt/pleated-miniskirt-cosplay-girl" class="text-sky-600 hover:underline">プリーツスカートの制服コスプレ</a> を参考に。

全 8 件の学校制服 prompt + サンプル画像は <a href="/tag/%E5%88%B6%E6%9C%8D" class="text-sky-600 hover:underline">/tag/制服</a> で公開中、すべて「ここで試す」でサイト内実行可能。`,
      },
      {
        title: 'その他定番コスチューム 8 選 — 巫女 / ナース / バニー / 着物まで',
        content: `セーラー服 / メイド服 / 制服 以外の AI コスプレ定番 8 種類です。**学習データに豊富**なため、いずれも初心者向きで再現性が高いカテゴリ。

**1. 巫女装束**
\`\`\`
1 adult woman, adult, cosplay, miko costume, white haori, red hakama, shrine maiden,
holding offering, traditional shrine, full body shot,
(miko:1.2), traditional japanese style
\`\`\`

巫女服の部品と境内は <a href="/guides/miko-prompt-guide" class="text-sky-600 hover:underline">巫女のプロンプト</a> に分けています。

**2. ナース服**
\`\`\`
1 adult woman, adult, cosplay, nurse uniform, white cap, white apron, pastel blue scrubs,
stethoscope around neck, hospital corridor,
(nurse uniform:1.2), full body shot
\`\`\`

仕事着としてのスクラブと丈のある白いワンピースは <a href="/guides/nurse-uniform-prompt-guide" class="text-sky-600 hover:underline">ナース服のプロンプト</a> に分けています。

**3. チアリーダー**
\`\`\`
1 adult woman, adult, cosplay, cheer costume, long-sleeve top, long skirt, pom-poms,
sneakers, ribbon ponytail, fully clothed, standing pose,
photo studio, costume event, full body shot
\`\`\`

**4. 着物**
\`\`\`
1woman, adult, mature female, elegant kimono, floral pattern, wide obi,
wooden geta sandals, traditional hairstyle with kanzashi,
cherry blossom park, soft warm lighting,
(kimono:1.2), traditional japanese woman style
\`\`\`

**5. 魔女コスチューム**
\`\`\`
1 adult woman, adult, cosplay, witch costume, pointy black hat, black cloak with stars,
broomstick in hand, gothic black dress, knee-high boots,
moonlit forest, mysterious atmosphere,
(witch:1.2), fantasy illustration
\`\`\`

**6. バニー耳の衣装**
\`\`\`
1woman, adult, mature female, cosplay, bunny-ear headband, long black dress,
long sleeves, long skirt, tights, black heels, fully clothed,
photo studio, costume event, standing pose, full body shot
\`\`\`

**7. ファンタジー甲冑**
\`\`\`
1woman, adult, mature female, fantasy knight armor, silver plate armor,
red cape, sword in hand, metal gauntlets,
medieval castle courtyard, dramatic lighting,
(fantasy armor:1.3), full body shot, concept art
\`\`\`

**8. ゴシックドレス**
\`\`\`
1 adult woman, adult, cosplay, gothic dress, black dress with white lace,
long sleeves, long skirt, ribbon, knee-high boots,
photo studio, fully clothed, standing pose, full body shot
\`\`\`

**さらに参考になるコスプレサンプル**:

- <a href="/prompt/alice-in-wonderland-cosplay" class="text-sky-600 hover:underline">不思議の国のアリス風コスプレ</a>
- <a href="/prompt/warhammer-40k-chaos-witch-cosplay" class="text-sky-600 hover:underline">ウォーハンマー40K ケイオスウィッチ</a>
- <a href="/prompt/dragon-princess-zelda-dress" class="text-sky-600 hover:underline">竜姫ゼルダ青目ドレス</a>
- <a href="/prompt/cat-girl-night-alley-cosplay" class="text-sky-600 hover:underline">猫耳コスプレの大人の女性</a>

→ <a href="/prompts/cosplay" class="text-sky-600 hover:underline">全てのコスプレプロンプト集</a>`,
      },
      {
        title: '衣装ディテールの書き分け方',
        content: `単に「sailor uniform」と指定しただけでは、AI は無難な標準形を出すだけです。**素材・色・装飾・小物**を積み重ねることで、あなただけのオリジナリティが出ます。

記述順のセオリーは **「上→下→足元→アクセサリー」**:
\`white blouse, navy pleated skirt, knee-high white socks, brown loafers, red ribbon on chest\`

**素材指定**で質感が劇的に変わります：
- \`silk\` — 光沢ある滑らかな質感
- \`cotton\` — マットで柔らかい
- \`leather\` — 硬質で重厚
- \`lace\` — 透け感のある装飾
- \`velvet\` — 起毛の高級感

**色の色滲み（color bleed）対策**には BREAK 構文：
\`white blouse BREAK navy pleated skirt BREAK red ribbon\`

要素ごとにプロンプトを区切ることで、色が隣の要素へ滲む現象を防げます。詳しくは <a href="/guides/color-prompt-guide" class="text-sky-600 hover:underline">色プロンプト完全ガイド</a> を参照。`,
      },
      {
        title: '撮影・ポーズの指定で品質を上げる',
        content: `衣装を指定しただけでは「ただの絵」です。プロのコスプレ写真の雰囲気に寄せるには、撮影系キーワードを併記します。

**基本の撮影セット**:
\`professional cosplay photo, studio lighting, high quality photography, sharp focus\`

**アングル指定**:
- \`close-up\` — 表情・胸元重視
- \`medium shot\` — 上半身まで
- \`full body shot\` — 全身（衣装の見せ場）
- \`dynamic pose\` — 動きのあるポーズ

**ライティング**:
- \`soft lighting\` — 柔らかく自然
- \`dramatic lighting\` — 陰影強め
- \`ring light\` — コスプレ撮影の定番

**定番ネガティブプロンプト**:
\`low quality, bad anatomy, bad hands, fake wig, cheap cosplay, wrinkled clothes, mismatched uniform, child, kid, toddler, baby, loli, shota, teen, underage, baby face\`

これらを組み合わせた完成形のサンプル：
\`1 adult woman, adult, sailor uniform, sailor collar, pleated skirt, knee-high socks, twin tails black hair, red ribbon, professional cosplay photo, studio lighting, medium shot, soft lighting, (masterpiece:1.2), best quality\``,
      },
      {
        title: '困った時の対処法 — よくある衣装崩壊と修正法',
        content: `コスプレプロンプトは初回生成で完璧に出ることは少なく、リトライ + プロンプト調整が必要です。よくある失敗パターンと対処法。

**問題 1: セーラー服が長袖で出てしまう / 制服が冬服化する**

- **対処**: \`short sleeves\` \`summer uniform\` \`white sailor uniform\` を明示
- **ネガティブ**: \`long sleeves, winter uniform, dark navy, scarf, child, kid, toddler, baby, loli, shota, teen, underage, baby face\`
- **逆に冬服が欲しい時**: \`long sleeves, winter uniform, navy sailor, white scarf\` を強調

**問題 2: メイド服のエプロンが消える / 質素になる**

- **対処**: \`(white apron:1.3), (frilled apron:1.2), lace trim\` を強調
- **対処**: \`classic maid\` \`victorian maid\` のジャンルキーワードを必ず併用（指定無しだと AI が「普通のドレス」を出しがち）
- **ネガティブ**: \`plain dress, no apron, casual clothes, child, kid, toddler, baby, loli, shota, teen, underage, baby face\`

**問題 3: 学校制服が私服化する（ブレザーがジャケットに）**

- **対処**: \`(school uniform:1.2), (school blazer:1.2), school tie\` を強調
- **対処**: \`school emblem\` \`school crest\` で胸の校章を追加すると一気に制服らしくなる
- **ネガティブ**: \`casual blazer, business suit, regular jacket, no tie, child, kid, toddler, baby, loli, shota, teen, underage, baby face\`

**問題 4: 色滲み — リボンの色がスカートに広がる**

- **対処**: BREAK 構文で要素分離 → \`white blouse BREAK navy pleated skirt BREAK red ribbon\`
- **対処**: CutOff 拡張機能で色固定（target tokens: \`white, navy, red\`）
- 詳しくは <a href="/guides/color-prompt-guide" class="text-sky-600 hover:underline">色プロンプト完全ガイド</a> を参照

**問題 5: 小物（刀・帽子・カチューシャ）が消える**

- **対処**: 重み付けで主張 → \`(holding katana:1.3), (frilled headband:1.3)\`
- **対処**: BREAK で小物を独立節に → \`maid uniform BREAK (white frilled headband:1.3)\`
- **対処**: ControlNet OpenPose + 参照画像で持ち物を強制描画

**問題 6: 表情が崩れる / 目がおかしい**

- **対処**: \`(detailed face:1.2), (detailed eyes:1.2), perfect anatomy\` を追加
- **対処**: ADetailer 拡張で顔だけ自動再生成
- **対処**: 解像度を 768×768 以上に上げる

**問題 7: アニメ系モデルなのにリアル風が混じる（顔だけ実写）**

- **対処**: モデル切替を確認。Counterfeit / MeinaMix などアニメ専用へ
- **対処**: \`anime style, illustration, flat shading, cel shading\` をポジティブに追加
- **ネガティブ**: \`photorealistic, realistic skin, real photo, child, kid, toddler, baby, loli, shota, teen, underage, baby face\`

**ControlNet 活用法（最も確実）**

衣装の崩壊を防ぐ最強手法。手順:

1. 参考にしたいコスプレ写真を用意（Pinterest / Cosplay Photo 検索）
2. ControlNet で \`openpose_full\` + \`canny\` を 2 ユニット同時に有効化
3. プロンプトに本ガイドのテンプレを使用、CFG Scale 7-9
4. 生成 → 参考画像のポーズと衣装ラインが忠実に再現される`,
      },
      {
        title: 'ツール別 — SD / NovelAI / Midjourney / DALL-E でのコスプレ表現',
        content: `同じコスプレプロンプトでも、モデル / ツールによって仕上がりが全く違います。目的別の使い分け推奨。

**Stable Diffusion（実写風コスプレ）**（推奨度: ⭐⭐⭐）

- 強み: 実写のコスプレ写真に最も近い仕上がり、ControlNet で参照画像活用可能、LoRA で特定衣装を完全再現
- おすすめモデル: **Realistic Vision / Juggernaut XL / BeautifulRealistic**
- 品質タグ: \`masterpiece, best quality, ultra detailed, professional photo\`
- ネガ: \`(worst quality:1.4), (low quality:1.4), bad anatomy, fake wig, cheap cosplay, child, kid, toddler, baby, loli, shota, teen, underage, baby face\`

**Stable Diffusion（アニメ調コスプレ）**（推奨度: ⭐⭐⭐）

- 強み: アニメ調イラストのコスプレ表現、Danbooru タグ（\`serafuku\`, \`maid\`, \`pleated skirt\`）が機能
- おすすめモデル: **Counterfeit V3 / MeinaMix / Anything V5 / NovelAI Animagine XL**
- 品質タグ: \`masterpiece, best quality, highres, anime illustration\`
- ネガ: \`(worst quality, low quality:1.4), bad anatomy, extra fingers, fused fingers, child, kid, toddler, baby, loli, shota, teen, underage, baby face\`

**NovelAI**（推奨度: ⭐⭐⭐ アニメ用途）

- 強み: アニメ専用に最適化、Danbooru タグが特に強力、artist タグで作家風絵柄誘導（\`artist:wlop, artist:kawacy\`）
- 弱み: 実写コスプレは出ない
- 重み付け書式: \`{sailor uniform}\` で 1.05 倍強調、\`{{sailor uniform}}\` で 1.10 倍

**Midjourney**（推奨度: ⭐⭐）

- 強み: 雰囲気重視のアート寄りコスプレ写真、構図のセンスが良い
- 弱み: 細部精度は SD に劣る、重み付け制御が荒い
- 工夫: \`--style raw --ar 2:3\` でコスプレ写真風に。\`--v 6\` で 2026 年最新版モデル

**DALL-E 3 (ChatGPT 内)**（推奨度: ⭐⭐）

- 強み: 自然な日本語指示が効く（「衣装イベントでセーラー服を着た大人の女性」）
- 弱み: NSFW フィルター厳しめ、フリルの多い衣装がブロックされやすい
- 工夫: 「コスプレ写真の作品撮り風」のように**目的を文脈化**するとフィルター回避

**Gemini 2.5 Flash Image (Nano Banana)**（推奨度: ⭐ 編集用途）

- 強み: 既存写真の衣装変換（私服 → コスプレ衣装）に強い
- 弱み: ゼロからの生成では衣装ディテール精度が低い

**おすすめワークフロー**:

1. **実写コスプレ風で本格的に** → Stable Diffusion + Realistic Vision + ControlNet
2. **アニメイラスト調コスプレ** → NovelAI または SD + Counterfeit
3. **クオリティ重視で気軽に** → Midjourney \`--style raw --ar 2:3\`
4. **既存写真の衣装変換** → Gemini Nano Banana

prompta.jp のコスプレプロンプト集は SDXL ベースで動作確認済み。<a href="/prompts/cosplay" class="text-sky-600 hover:underline">/prompts/cosplay</a> の各 prompt ページから「🚀 ここで試す」を押せばサイト内で実行可能（1 ポイント / 回、ログインで 3 回無料）。`,
      },
      {
        title: '✨ 関連プロンプト集 + 関連ガイド',
        content: `本ガイドのコスプレテクニックを使った公開 prompt 一覧。すべてサンプル画像つきで、各ページ「ここで試す」からサイト内実行可能（1 ポイント / 回）。

**セーラー服 / 制服系**:

- <a href="/prompt/sailor-uniform-pleated-skirt" class="text-sky-600 hover:underline">セーラー服 × プリーツスカート</a>
- <a href="/prompt/blue-serafuku-school-uniform" class="text-sky-600 hover:underline">ブルーセーラー服</a>
- <a href="/prompt/twintail-blonde-sailor-outfit" class="text-sky-600 hover:underline">ツインテール × ブロンドセーラー</a>
- <a href="/prompt/sailor-uniform-window-reading" class="text-sky-600 hover:underline">窓辺で読書するセーラー服</a>
- <a href="/prompt/school-uniform-pleated-skirt" class="text-sky-600 hover:underline">学校制服 × プリーツスカート</a>
- <a href="/prompt/dark-academia-school-uniform" class="text-sky-600 hover:underline">ダークアカデミア制服</a>
- <a href="/prompt/untied-necktie-uniform-girl" class="text-sky-600 hover:underline">整えたネクタイの制服コスプレ</a>
- <a href="/prompt/cinematic-portrait-student-uniform" class="text-sky-600 hover:underline">シネマティック制服ポートレート</a>

**メイド系**:

- <a href="/prompt/maid-costume-3d-render" class="text-sky-600 hover:underline">黒白メイドコスプレ</a>
- <a href="/prompt/maid-cleaning-cel-shade-style" class="text-sky-600 hover:underline">掃除中のメイド・セルシェード</a>
- <a href="/prompt/gothic-maiden-warrior-cosplay" class="text-sky-600 hover:underline">ゴシックメイデン × 戦士衣装</a>

**ファンタジー / キャラ風**:

- <a href="/prompt/alice-in-wonderland-cosplay" class="text-sky-600 hover:underline">不思議の国のアリス</a>
- <a href="/prompt/warhammer-40k-chaos-witch-cosplay" class="text-sky-600 hover:underline">ウォーハンマー40K ケイオスウィッチ</a>
- <a href="/prompt/dragon-princess-zelda-dress" class="text-sky-600 hover:underline">竜姫ゼルダ青目ドレス</a>
- <a href="/prompt/cat-girl-night-alley-cosplay" class="text-sky-600 hover:underline">猫耳コスプレの大人の女性</a>

**カテゴリ別一覧**:

- <a href="/prompts/cosplay" class="text-sky-600 hover:underline">/prompts/cosplay</a> — 全コスプレプロンプト
- <a href="/tag/%E3%82%BB%E3%83%BC%E3%83%A9%E3%83%BC%E6%9C%8D" class="text-sky-600 hover:underline">/tag/セーラー服</a> — セーラー服専用
- <a href="/tag/%E5%88%B6%E6%9C%8D" class="text-sky-600 hover:underline">/tag/制服</a> — 学校制服専用
- <a href="/tag/%E3%83%A1%E3%82%A4%E3%83%89" class="text-sky-600 hover:underline">/tag/メイド</a> — メイド服専用

**関連ガイド**:

- <a href="/guides/clothing-prompt-guide" class="text-sky-600 hover:underline">服装プロンプト完全ガイド</a> — 服装全般（コスプレ以外）
- <a href="/guides/hairstyle-prompt-guide" class="text-sky-600 hover:underline">髪型プロンプト完全ガイド</a> — コスプレと組合せる髪型表現
- <a href="/guides/body-type-prompt-guide" class="text-sky-600 hover:underline">体型プロンプト完全ガイド</a> — キャラ体型のコントロール
- <a href="/guides/color-prompt-guide" class="text-sky-600 hover:underline">色プロンプト完全ガイド</a> — 衣装の色滲み対策
- <a href="/guides/stable-diffusion-prompt-guide" class="text-sky-600 hover:underline">Stable Diffusion プロンプト書き方ガイド</a> — SDXL 基礎・ControlNet`,
      },
    ],
    faq: [
      {
        q: 'キャラ名を直接プロンプトに書いても問題ないですか？',
        a: '個人利用（学習・研究・私的鑑賞）では問題ありませんが、公開・販売・商用利用する場合は著作権・パブリシティ権のリスクがあります。衣装要素を分解して描写する方法（例: セーラー服＋ツインテール＋水色髪）で、キャラの特徴を暗示する程度に留めるのが安全です。**コミッション販売**でも同様 — Etsy / Booth / Kickstarter は近年「AI 生成 + 既存 IP の表現」を理由に削除対応を強化しているため、要素分解アプローチが商用安全策です。',
      },
      {
        q: 'セーラー服が長袖で出てしまいます。夏服にするには？',
        a: '`short sleeves` `summer uniform` `white sailor uniform` を明示し、**ネガティブに `long sleeves, winter uniform, navy sailor, scarf, child, kid, toddler, baby, loli, shota, teen, underage, baby face`** を必ず入れる。AI のデフォルトは「冬服紺色 + 長袖」の傾向があるため、夏服を出すには両方向（ポジティブで夏要素強調 + ネガティブで冬要素排除）の指定が必要。色も明示するとさらに安定：`white blouse, navy pleated skirt, blue ribbon` で関東風夏服、`black sailor blouse, white collar` で関西黒セーラー。',
      },
      {
        q: 'メイド服を AI が出してくれない / 普通のドレスになる',
        a: '種類、エプロン、カチューシャ、長い丈の書き方は [メイド服プロンプト](/guides/maid-outfit-prompt-guide) にまとめています。このページでは入口だけを残しています。エプロンと頭の飾りを人数の直後に戻し、丈は長いスカートにしてください。',
      },
      {
        q: '制服とセーラー服の違いは？プロンプトでどう使い分ける？',
        a: '**「制服」は包括ワード**で、ブレザー制服 / セーラー服 / 体操服など全てを含みます。プロンプトでは具体性を出したいので使い分けを推奨。**ブレザー制服**: `adult woman, cosplay, school blazer uniform, plaid skirt, school tie` — 大人の衣装。**セーラー服**: `adult woman, cosplay, sailor uniform, sailor collar, pleated skirt, ribbon` — 伝統的なセーラー服の衣装。**両方**: `adult woman, cosplay, school uniform, Japanese style`。学生や未成年にはしない。',
      },
      {
        q: '学校制服の年代別（昭和 / 平成 / 令和）バリエーションは？',
        a: '日本の制服文化は時代で大きく変わります。着る人は大人の女性です。**昭和（〜1989）**: `1970s sailor costume, adult woman, long pleated skirt below knee, white socks` — 長めスカート + 白ソックス。**1990年代**: `1990s blazer costume, adult woman, knee-length skirt, blouse, necktie` — 丈は膝丈、全身を布で覆う。**令和**: `modern blazer costume, adult woman, long skirt or long trousers, ribbon tie` — パンツスタイルも選べます。学生にはしない。',
      },
      {
        q: 'コスプレ写真をリアル写真風にするには？',
        a: 'モデル選択が最重要です。**Realistic Vision / BeautifulRealistic / Juggernaut XL** などの実写系 Stable Diffusion モデルを使い、プロンプトに `professional cosplay photography, 8K, photorealistic, skin detail, studio lighting, ring light` を追加。**Anime 系モデルでは原理的にリアル写真調は出ません**。さらにリアル感を出すには：（1）`ring light` をライティングに含める（コスプレ撮影定番）、（2）`studio backdrop` で背景をシンプルに、（3）`canon 5d mark iv, 50mm f/1.4` のようなカメラ機材タグを追加、（4）解像度 1024×1536 以上で生成。**ADetailer** で顔だけ自動再生成するとプロ撮影品質に近づきます。',
      },
      {
        q: '小物（刀・帽子・翼・カチューシャなど）が消えてしまいます',
        a: '**3 段階の対処**があります。（1）**重み付けで主張**: `(holding katana:1.3)` `(frilled headband:1.3)` `(angel wings:1.4)` — 1.3 程度が安全圏、1.5 以上は崩壊リスク。（2）**BREAK で独立節化**: `maid uniform BREAK (white frilled headband with lace:1.3)` のように小物を独立トークン群に分離。（3）**ControlNet OpenPose + reference image**: 持ち物がある参考画像を ControlNet に読み込ませて強制描画。さらに **ネガティブ**に `empty hands, missing accessory, no hat` を入れると消失を防げる。それでもダメな場合は **inpaint で後付け** が確実 — 小物部分だけ手動マスクして「(katana:1.4)」で塗り直す。',
      },
      {
        q: 'ツインテール × セーラー服のような組合せがうまく描けません',
        a: '**順序ルールが重要**: 髪型 → 衣装 → 小物の順で前半に置く。例: `1 adult woman, adult, twintails blonde hair, sailor uniform, white blouse, navy pleated skirt, red ribbon, knee-high socks` のように髪型を先頭近くに。**重み付け併用**: `(twintails:1.2)` で髪型を強調しつつ `(sailor uniform:1.2)` でセーラー服を確保 — 両方 1.2 程度の同等重みが綺麗。**髪色**との組合せ: ブロンド `blonde twintails`、黒 `black twintails`、ピンク `pink twintails`。アニメ系モデル（Counterfeit / NovelAI）が圧倒的に得意。サンプル: <a href="/prompt/twintail-blonde-sailor-outfit" class="text-sky-600 hover:underline">ツインテール × ブロンドセーラー</a> がそのままコピペ可能なテンプレです。',
      },
    ],
  },
  'body-type-prompt-guide': {
    sections: [
      {
        title: '体型プロンプトとは — AIキャラの体つきを自由に描き分ける必須スキル',
        content: `**体型プロンプト**とは、Stable Diffusion・Midjourney・DALL-E・NovelAI などの AI 画像生成ツールで「**キャラクターの体格・骨格・筋肉量・身長などの体つき**」を意図的にコントロールするための呪文（指示文）です。

何も指定せずに「an adult woman」「an adult man」とだけ書くと、AI は学習データの平均値 — つまり「**やや痩せ型でモデル体型の若い大人**」 — に収束します。スレンダー / カーヴィ / 筋肉質 / ぽっちゃり / 小柄 / 高身長 など多様な体型を描き分けるには、明示的なキーワード指定が必須です。

低身長・小柄だけを詳しく → <a href="/guides/short-height-petite-prompt" class="text-sky-600 hover:underline">低身長・小柄のプロンプト</a>。

このガイドの作例はすべて **20歳以上の大人** です。人数は \`1 adult woman\` または \`1 adult man\` と書き、10代・child・teenager は使いません。男性の細身から大柄までの段は <a href="/guides/male-body-type-prompt-guide" class="text-sky-600 hover:underline">男性の体型プロンプト</a> です。

**こんな人におすすめ**:

- オリキャラ（OC）の体型を設定資料通りに描きたい
- カーヴィ・ぽっちゃり・筋肉質などプラスサイズ体型を AI で表現したい
- ファンタジー戦士・アスリートなど役割別に体型を描き分けたい
- 同人誌・ファンアート用に多様な体型の大人キャラ素材を量産したい
- ファッション誌・日常スナップの体型コントロールをしたい

**本ガイドで扱う 5 つの体型カテゴリ**: スレンダー・細身 / 筋肉質・アスレチック / カーヴィ / ぽっちゃり・プラスサイズ / 小柄 × 高身長軸。

各カテゴリで 4-5 個のコピペ可能テンプレートを公開、合計 **20+ シチュエーション**。実例は <a href="/prompts/body-type" class="text-sky-600 hover:underline">/prompts/body-type</a> に公開中で、すべてサンプル画像つきです。

2 人以上の **身長差・体格差カップル** を描きたい場合は、姉妹ガイドの <a href="/guides/height-difference-pair-prompt" class="text-sky-600 hover:underline">身長差プロンプト作り方ガイド</a> を参照してください。すぐ作る場合は <a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> で身長・関係性・ポーズを選ぶだけでコピペ用プロンプトを作れます。男性キャラの体型・髪型・服装は <a href="/guides/male-character-prompt-guide" class="text-sky-600 hover:underline">男性キャラのプロンプト一覧</a> です。`,
      },
      {
        title: 'なぜ AI は体型を指定しないと「同じような体つき」しか描かないのか',
        content: `Stable Diffusion / Midjourney / DALL-E 3 のような AI 画像生成モデルは、学習データに含まれる人物画像の**平均的な体型に収束する性質**があります。学習データ自体が SNS・ストックフォト・アニメイラストに偏っているため、デフォルトの出力はおおむね以下の傾向を持ちます：

- **女性キャラ**: 痩せ型〜細身、165-170cm 想定、ファッションモデル比例
- **男性キャラ**: 細身〜やや筋肉質、175-180cm 想定、若い顔
- **アニメ系モデル**: 細身の若い成人に寄りやすく、ぽっちゃりや筋肉質が出にくい

この**学習バイアス**を覆すには、最低でも以下 3 要素を明示する必要があります：

1. **体格キーワード**: \`slender\` / \`muscular\` / \`curvy\` / \`chubby\` / \`plus-size\` を **重み付け 1.2-1.3 で強調**
2. **体の特徴を分解**: \`broad shoulders\` / \`healthy build\` / \`soft silhouette\` / \`long legs\` のように**全体の体格**で形容詞を割当
3. **対立する痩せ系ワードをネガティブで除外**: \`skinny, anorexic, slim\` などを明示的にネガティブへ

**基本テンプレート**（汎用）:

\`\`\`
1 adult {woman|man}, {体型キーワード}, {身長キーワード},
{体の部位特徴 1}, {体の部位特徴 2}, {ポーズ}, {日常の服装},
({体型キーワード}:1.3), full body shot, (masterpiece:1.2), (best quality:1.4)
\`\`\`

**汎用ネガティブプロンプト**:

\`\`\`
deformed body, bad anatomy, distorted proportions,
extra limbs, fused fingers, worst quality, low quality,
child, teenager, underage
\`\`\`

この骨組みに各体型のキーワードを差し替えていくのが本ガイドのアプローチです。`,
      },
      {
        title: '体型プロンプトを構成する 6 つの要素',
        content: `効果的な体型プロンプトは以下 6 要素の組み合わせです：

1. **体格軸（必須）** — \`slender\` / \`athletic\` / \`muscular\` / \`curvy\` / \`chubby\` / \`plus-size\`
2. **身長軸** — \`tall\` / \`short\` / \`petite\` / \`towering\` / \`average height\`
3. **部位形容詞** — \`broad shoulders\` / \`long legs\` / \`healthy build\` / \`soft silhouette\` / \`narrow shoulders\` / \`plus-size build\`
4. **筋肉・骨格量** — \`toned body\` / \`bulky build\` / \`delicate frame\` / \`well-built\`
5. **年齢感** — \`young adult\` / \`adult in her twenties\` / \`adult in her thirties\` / \`mature adult\` / \`elderly\`（20歳以上。数値より形容詞が安定）
6. **ポーズ・カメラ** — \`full body shot\` / \`contrapposto\` / \`side profile\` / \`from above\` — 体型を見せる構図

**順序ルール**: SD では前方のトークンに強い重みが乗るので、**体格軸キーワードは必ず最前列**に置く。例:

\`\`\`
1 adult woman, (curvy:1.3), healthy build, soft silhouette, broad shoulders,
knit sweater, wide-leg jeans, standing, hand in pocket,
full body shot, (best quality:1.4)
\`\`\`

**単語選びの感度表**:

| 日本語 | 推奨英語 | 強さ | 注意点 |
|---|---|---|---|
| 細身 | \`slim\` / \`slender\` | 弱〜中 | \`skinny\` は骨ばった印象、自然さは \`slender\` |
| 筋肉質 | \`athletic\` → \`muscular\` → \`bodybuilder\` | 弱→強 | 女性は \`athletic\` 推奨、\`bodybuilder\` は極端 |
| ぽっちゃり | \`chubby\` → \`plump\` → \`plus-size\` | 弱→中→ファッション | \`fat\` は品質が下がる |
| グラマー | \`curvy\` / \`healthy build\` / \`plus-size\` | 中 | 曲線は日常の服の形で出す。胸や腰の部位語は使わない |
| 小柄 | \`petite\` / \`small frame\` | 中 | 必ず \`adult, mature\` とセット。\`tiny\` は子供っぽくなる |

低身長・小柄だけを詳しく → <a href="/guides/short-height-petite-prompt" class="text-sky-600 hover:underline">低身長・小柄のプロンプト</a>。年齢を下げて背を作りません。
| 高身長 | \`tall\` / \`towering\` / \`leggy\` | 中〜強 | 数値 (190cm) より形容詞が確実 |

**肩幅**は、体格の輪郭として一つだけ足します。部分的な形の強調はしません。顔のアップでは肩が画面に入らないので、全身か腰上で確認します。

| 日本語 | 書き方 | 使い方 |
|---|---|---|
| 肩が広い | broad shoulders（自然な英語） | 細身や筋肉質と一緒に一つ |
| 肩が狭い | narrow shoulders（自然な英語） | 華奢な輪郭。強くしすぎない |

この感度表を基準に、後半セクションのテンプレートをカスタマイズしてください。`,
      },
      {
        title: 'スレンダー・細身体型のコピペテンプレ集',
        content: `細身・スレンダーだけを詳しく → <a href="/guides/slim-body-prompt-guide" class="text-sky-600 hover:underline">細身・スレンダー体型のプロンプト</a>

スレンダー（痩せ型〜細身）は最も使用頻度が高く、AI 画像生成のデフォルトに近いカテゴリ。それゆえ「もっとスレンダーに」「モデル体型に」と**強調しないとぼやける**ことが多いです。

**1. スレンダー × エレガント — ロングドレスでラインを出す**

\`\`\`
1 adult woman, slender body, slim waist, long legs, delicate frame,
elegant evening dress, hand on hip, side profile,
soft warm lighting, (slender:1.2), full body shot,
photorealistic illustration, (masterpiece:1.2)
\`\`\`

→ サンプル: <a href="/prompt/slender-crop-top-elegant-confident" class="text-sky-600 hover:underline">スレンダー × クロップトップ</a> / <a href="/prompt/slender-brown-hair-full-length" class="text-sky-600 hover:underline">スレンダー × ロングブラウンヘア</a>

**2. スレンダー × カジュアル — 小柄な大人**

\`\`\`
1 adult woman, slim petite body, small frame, slender figure,
oversized hoodie, jeans, sneakers, sitting on a bench,
afternoon light, (slim:1.2), casual photo style, full body shot
\`\`\`

**3. スレンダー × モデル — 高身長のセットアップ**

\`\`\`
1 adult woman, tall slender model, long legs, narrow shoulders,
high-waisted trousers, blouse, standing pose,
studio lighting, (model proportions:1.3), full body shot,
fashion editorial style
\`\`\`

→ サンプル: <a href="/prompt/slender-shirt-confident-pose" class="text-sky-600 hover:underline">スレンダー × 自信ポーズ</a>

**4. スレンダー × ナチュラル — カジュアル日常**

\`\`\`
1 adult woman, slender body, slim waist, casual white t-shirt, jeans,
walking through park, autumn leaves, golden hour,
(slender:1.2), candid photography style, full body shot
\`\`\`

→ サンプル: <a href="/prompt/brown-hair-slender-beauty-closeup" class="text-sky-600 hover:underline">ブラウンヘア × スレンダー美人</a>

**スレンダー特有のコツ**:

- 重み付けは \`(slender:1.2)\` 〜 \`(slim:1.3)\` 程度が安全圏。1.4 超は骨と皮になる
- アニメ系モデル（Anything V5 / Counterfeit など）はデフォルトが極端に細いため、\`(slender:0.9)\` でちょうど良い場合あり
- リアル系（Realistic Vision / Juggernaut XL）は **\`(slender:1.2-1.3)\`** で素直に効く
- 服装は **\`knit sweater\`** \`blouse\` \`straight jeans\` \`wool coat\` など日常着で、体格が服の形に出るようにする

### くびれ（ウエストの細さ）

くびれは、ウエストの位置が、着た服の上で細く見えることです。\`narrow waist\`、\`slim waist\`、\`defined waist\`、\`hourglass figure\` が使われることがあります。どれも公式タグとしては断定しません。モデルによって効き方が違います。胸や腰の部位を強調する語は足しません。ベルトを締めたコート、膝までのニットワンピース、ハイウエストのワイドパンツとベルト、のように、布の輪郭で出します。

**ベルトを締めたコート。全身**

\`\`\`
1 adult woman, adult, narrow waist,
belted coat, long skirt, boots,
standing, full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature,
child, kid, toddler, baby, loli, shota, teen, underage, baby face
\`\`\`

**膝までのニットワンピース。全身**

\`\`\`
1 adult woman, adult, defined waist,
fitted knit dress, knee-length dress, belt,
standing, full body, simple background, soft daylight
\`\`\`

ネガティブ:

\`\`\`
bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature,
child, kid, toddler, baby, loli, shota, teen, underage, baby face
\`\`\`

くびれヘア、くびれボブは髪型です。首のあたりで段がすぼまる、レイヤードのボブで、体のウエストではありません。

\`\`\`
1 adult woman, adult, layered bob, short hair, white blouse,
upper body, simple background
\`\`\`

ネガティブ:

\`\`\`
bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature,
child, kid, toddler, baby, loli, shota, teen, underage, baby face
\`\`\`

長さと段の詳細は [ショートヘアのプロンプト](/guides/short-hair-prompt-guide) です。

**ネガティブプロンプト**: \`chubby, overweight, thick body, muscular, plus-size, fat, broad shoulders\``,
      },
      {
        title: '筋肉質・アスレチック体型のコピペテンプレ集',
        content: `筋肉質キャラはファンタジーの戦士・スポーツヒーローで使う体型です。**強度が「athletic（引き締まった）」→「muscular（明確に筋肉質）」→「bodybuilder（極端）」**と段階的に上がります。服を着た状態での段階、細マッチョ、部位タグは <a href="/guides/muscular-prompt-guide" class="text-sky-600 hover:underline">筋肉質・マッチョプロンプト</a> にまとめています。

**1. 男性 × ファンタジー戦士 — ヘビーマッチョ**

\`\`\`
1 adult man, muscular warrior, broad shoulders, six-pack abs, bulging biceps,
heavy plate armor, power stance, sword in hand,
torch-lit medieval hall, dramatic lighting,
(muscular:1.3), (bulky build:1.2), full body shot,
fantasy concept art, (masterpiece:1.3)
\`\`\`

→ サンプル: <a href="/prompt/dark-fantasy-tavern-warrior" class="text-sky-600 hover:underline">ダークファンタジー戦士肖像</a>

**2. 女性 × 引き締まった体型 — ジムアスリート**

\`\`\`
1 adult woman, athletic build, toned body, muscular arms,
fit physique, athletic t-shirt, track pants, weightlifting pose,
modern gym interior, professional sports photography,
(athletic:1.2), (toned:1.2), full body shot
\`\`\`

→ サンプル: <a href="/prompt/athletic-jiu-jitsu-girl-muscles" class="text-sky-600 hover:underline">格闘技女性 × 強い腹筋</a>

**3. 男性 × スポーツ選手 — ランナー体型**

\`\`\`
1 adult man, lean muscular runner, defined calves, broad shoulders,
running shorts, tank top, mid-stride pose, outdoor track,
sunset lighting, (athletic:1.3), action photography style,
full body shot, (best quality:1.4)
\`\`\`

**4. 女性 × 戦士 — レザーアーマーの剣士**

\`\`\`
1 adult woman, muscular warrior, lean toned body, defined arms,
leather armor, sword in hand, power stance, arms crossed,
dramatic side lighting, (muscular:1.2), (athletic:1.2),
fantasy illustration, full body shot
\`\`\`

**筋肉質特有のコツ**:

- 女性キャラの筋肉は **\`(muscular:1.2)\`** 程度に抑えないと男性的になりすぎる
- 「**athletic**」= 引き締まった日常体型、「**muscular**」= 明確に筋肉質、「**bodybuilder**」= 極端な筋肉表現 — 段階を意識
- \`six-pack abs\` \`bulging biceps\` \`defined calves\` のように**部位ごと**に分解すると AI が描きやすい
- ControlNet OpenPose で**実在のアスリート写真**を参考にすると、筋肉の付き方が現実的になる

**ネガティブプロンプト**: \`skinny, slender, weak frame, soft body, chubby\``,
      },
      {
        title: 'カーヴィ体型のコピペテンプレ集',
        content: `カーヴィ（曲線のある体型）は、ファッションと日常スナップで使うカテゴリです。人物は成人です。AI のデフォルトは**ストレート気味のスレンダー**なので、\`curvy\` \`healthy build\` \`plus-size\` で全体のシルエットを指定します。胸・腰・太ももの部位語は使わず、ニット、デニム、コート、ワンピースなど日常着で形を出します。

**1. カーヴィ × スポーツ — スウェット**

\`\`\`
1 adult woman, curvy body, healthy build, soft silhouette, broad shoulders,
grey sweatshirt, jogger pants, sneakers, standing in a gym,
mirror background, studio lighting,
(curvy:1.3), (healthy build:1.2), full body shot,
photorealistic style
\`\`\`

→ サンプル: <a href="/prompt/curvy-pink-gym-simple-background" class="text-sky-600 hover:underline">ピンクジムウェア × カーヴィボディ</a>

**2. カーヴィ × ワンピース — 街のスナップ**

\`\`\`
1 adult woman, curvy body, healthy build, soft rounded silhouette,
navy midi dress, cardigan, loafers, city sidewalk,
standing, three-quarter view, daylight,
(curvy:1.3), (healthy build:1.2), full body shot,
fashion editorial style
\`\`\`

**3. カーヴィ × カジュアル — ニットとデニム**

\`\`\`
1 adult woman, curvy figure, healthy build, broad shoulders,
oversized knit, straight jeans, sneakers, urban street,
walking pose, (curvy:1.3), photorealistic illustration,
full body shot
\`\`\`

**4. カーヴィ × コート — 秋の日常**

\`\`\`
1 adult woman, curvy body, plus-size build, healthy build,
wool coat, scarf, wide-leg trousers, boots,
autumn street, walking, soft daylight,
(curvy:1.3), (plus-size:1.2), full body shot,
lifestyle photography
\`\`\`

**カーヴィ特有のコツ**:

- **\`curvy\`** = 曲線のある全体シルエット。最重要キーワード
- **\`healthy build\`** \`broad shoulders\` \`soft silhouette\` で、服の上から体格を示す
- **\`plus-size\`** = ファッション的な大きめ。\`curvy\` と併用できる
- アニメ系モデルではほぼ効かない。**リアル系モデル（Realistic Vision / Juggernaut XL）**を使う
- 服装は \`knit sweater\` \`midi dress\` \`wool coat\` \`straight jeans\` など日常着

**ネガティブプロンプト**: \`flat body, straight figure, skinny, very slim build\``,
      },
      {
        title: 'ぽっちゃり・プラスサイズ体型のコピペテンプレ集',
        content: `ぽっちゃり〜プラスサイズは AI のデフォルトと最も乖離している体型カテゴリ。**重み付けを 1.3-1.4 まで上げないと出ない**ことが多く、リアル系モデルの選択が成功率を大きく左右します。

ぽっちゃり体型を詳しく → <a href="/guides/plump-body-prompt-guide" class="text-sky-600 hover:underline">ぽっちゃりプロンプト</a>

**1. ぽっちゃり × 日常 — 丸顔のニット**

\`\`\`
1 adult woman, chubby body, round face, kind smile,
oversized sweater, long skirt, sitting on a sofa,
warm room lighting, (chubby:1.3),
slice of life illustration, full body shot
\`\`\`

**2. プラスサイズ × ファッションモデル — パリの街角**

\`\`\`
1 adult woman, plus-size body, curvy figure,
stylish black coat, confident walking pose, Paris street,
golden hour lighting, professional fashion photography,
(plus-size:1.3), (curvy:1.2), full body shot
\`\`\`

→ サンプル: <a href="/prompt/plus-size-paris-street-professional" class="text-sky-600 hover:underline">プラスサイズ × パリストリート</a>

**3. ぽっちゃり × ビジネス — オフィスシーン**

\`\`\`
1 adult woman, plump body, soft figure, plus-size build,
stylish blazer, pencil skirt, confident pose,
modern office background, professional lighting,
(plump:1.3), (plus-size:1.2), business photography style,
full body shot
\`\`\`

**ぽっちゃり特有のコツ**:

- **言葉の使い分け**: \`chubby\` = 小太りの可愛さ、\`plump\` = ふっくら、\`plus-size\` = ファッション的な大きめ
- **\`fat\` は品質が下がるため非推奨**。代わりに \`curvy\` \`plump\` \`plus-size\` を組み合わせる
- リアル系モデル（**Realistic Vision / Juggernaut XL**）の方が圧倒的に対応しやすい
- アニメ系モデルは痩せバイアスが極端に強いため \`(chubby:1.5)\` でも痩せて描かれる
- 服装は **\`oversized\`** \`flowing dress\` \`baggy hoodie\` で自然なドレープが映える

**ネガティブプロンプト**: \`skinny, slim, underweight, anorexic, slender, bony, flat body\`

**Lora の活用**: CivitAI に \`Plus Size Body LoRA\` \`Chubby Body LoRA\` などの専用 LoRA があり、\`<lora:plus-size:0.7>\` で確実にぽっちゃり体型を出せます。`,
      },
      {
        title: '小柄・高身長軸 + 体格差・身長差テンプレ',
        content: `身長の指定だけを詳しく → <a href="/guides/height-prompt-guide" class="text-sky-600 hover:underline">身長のプロンプト</a>。

「**体型**」は体格だけでなく**身長軸**でも変わります。同じスレンダーでも 150cm の小柄と 180cm の高身長ではキャラ印象が全く違います。

**1. 小柄 × 大人 — short adult**

\`\`\`
1 adult woman, young adult, petite body, small frame, short height around 150cm,
delicate adult frame, slim figure, oversized sweater, jeans,
standing on a city sidewalk, (petite:1.3), (adult:1.2),
casual photo style, full body shot
\`\`\`

**2. 高身長 × モデル — towering elegance**

\`\`\`
1 adult woman, tall slender model, towering height around 180cm,
long legs, narrow shoulders, high-waisted trousers,
blouse, fashion runway pose,
(tall:1.2), (long legs:1.3), editorial photography style,
full body shot
\`\`\`

**3. 体格差 — 巨漢 × 小柄ペア**

\`\`\`
1 adult man and 1 adult woman, bulky muscular man 195cm,
small slim woman 155cm, dramatic size contrast,
standing close together, full body shot,
(body size difference:1.4), (height difference:1.3),
photorealistic illustration
\`\`\`

→ サンプル: <a href="/prompt/old-man-giant-monster-bodytype-dark" class="text-sky-600 hover:underline">巨漢 × 小柄 ダーク構図</a> / <a href="/prompt/child-robot-bodytype-contrast-wideshot" class="text-sky-600 hover:underline">体格差ワイドショット</a>

**4. 細身 × ガッシリ — 兄弟体格差**

\`\`\`
2 adult men, taller well-built older brother 185cm broad shoulders,
shorter slim younger adult brother 168cm slender frame,
standing side by side, casual outfits,
(body size contrast:1.3), (height difference:1.2),
full body shot, slice of life illustration
\`\`\`

**身長軸のコツ**:

- 数値 (\`170cm\`) は AI が**相対比較として処理**する（大きい数字 = 高い、小さい数字 = 低い）。**形容詞 + 数値**の組み合わせ（\`tall around 185cm\`）が最も効く
- **\`towering\` \`leggy\` \`long-legged\`** で高身長を強調
- **\`petite\` \`small frame\` \`short adult\`** で小柄を強調。年齢は下げない
- 一人の大人を低身長・小柄に描くタグ（子ども向けタグは使わない）は <a href="/guides/short-height-petite-prompt" class="text-sky-600 hover:underline">低身長・小柄プロンプト</a>
- <a href="/guides/tall-height-prompt-guide" class="text-sky-600 hover:underline">高身長を詳しく → 高身長プロンプト</a>
- 頭身の指定・デフォルメは <a href="/guides/chibi-deformed-prompt-guide" class="text-sky-600 hover:underline">デフォルメ・ちびキャラのプロンプト</a>
- 2 人以上の身長差・体格差は専用ガイドが必要 → <a href="/guides/height-difference-pair-prompt" class="text-sky-600 hover:underline">身長差・体格差カップル完全ガイド</a> で 8 シチュエーション + 6 ポーズ + 15 サンプル公開中

**ネガティブ（小柄→高身長変換防止）**: \`tall, towering, long legs, leggy\`
**ネガティブ（高身長→小柄変換防止）**: \`petite, short, tiny, small frame\``,
      },
      {
        title: '困った時の対処法 — よくある体型崩壊と修正法',
        content: `体型プロンプトは**初回生成で完璧に出ることは少なく**、何度かのリトライ + プロンプト調整が必要です。以下、よくある失敗パターンと対処法。

**問題 1: 体型キーワードが効かない（カーヴィ指定なのに細身が出る）**

最頻発の問題。アニメ系モデルの痩せバイアスが主因。

- **対処**: 重み付けを \`(curvy:1.3)\` → \`(curvy:1.4)\` まで段階的に上げる
- **対処**: ネガティブに \`skinny, slim, thin, slender, flat body\` を追加
- **対処**: **リアル系モデル**（Realistic Vision / Juggernaut XL）に切替
- **対処**: 部位形容詞を併用 — \`curvy\` 単独ではなく \`curvy, healthy build, broad shoulders, plus-size\` のように **3-4 ワードで囲む**

**問題 2: 体型が極端になりすぎる（ぽっちゃり指定で巨体化）**

- **対処**: 重み付けを下げる \`(chubby:1.4)\` → \`(chubby:1.2)\`
- **対処**: \`slightly chubby\` \`a bit plump\` のように**程度を弱める修飾語**を追加
- **対処**: \`average proportions\` を併記して中庸に戻す

**問題 3: 女性キャラの筋肉指定が男性化する**

- **対処**: \`(muscular:1.3)\` を \`(athletic:1.2)\` に置換
- **対処**: \`feminine features, soft face, long hair\` を追加して女性らしさを保持
- **対処**: \`toned body\` \`fit physique\` のように**控えめな筋肉表現**を選ぶ

**問題 4: 体の部位が崩れる（脚が 3 本、腕が消える）**

- **対処**: ネガティブに \`extra limbs, deformed body, bad anatomy, fused limbs\` を必ず追加
- **対処**: 解像度を **768×768 以上**にする（512 では全身ショットが崩れやすい）
- **対処**: \`(perfect anatomy:1.2), (correct proportions:1.2)\` をポジティブに追加
- **対処**: **ADetailer** 拡張で顔・手を独立して再生成

**問題 5: 数値（170cm）が無視される**

- **対処**: SD は数値そのものを正確に理解しない。形容詞 + 数値の組み合わせ \`tall around 188cm\` で相対比較として効かせる
- **対処**: 2 人以上なら \`tall and short\` \`height difference\` を併記

**問題 6: 服装と体型がミスマッチ（細身指定なのにダボダボ服）**

- **対処**: 服装も体型に合わせて指定。\`knit sweater\` \`midi dress\` \`wool coat\` \`straight jeans\` で日常着のシルエットを出す
- **対処**: 体型と服装を BREAK で分離: \`(curvy:1.3), healthy build BREAK wool coat, midi dress\`

**ControlNet 活用法（最も確実）**

体型の崩壊を**ほぼ完全に防ぐ**には、**ControlNet OpenPose + Depth** の併用が最強。手順:

1. 目標の体型に近い**実写写真**を用意（カーヴィなら日常着のファッション写真、筋肉質ならスポーツウェアを着た写真）
2. ControlNet で \`openpose_full\` + \`depth\` を 2 ユニット同時に有効化
3. プロンプトに本ガイドのテンプレを使用、CFG Scale 7-9
4. 生成 → 参考画像の骨格・体型が忠実に再現される

詳しい ControlNet 操作は <a href="/guides/stable-diffusion-prompt-guide" class="text-sky-600 hover:underline">Stable Diffusion プロンプト書き方ガイド</a> 参照。`,
      },
      {
        title: 'ツール別 — SD / Midjourney / DALL-E / Gemini での体型表現',
        content: `**Stable Diffusion**（推奨度: ⭐⭐⭐）

- 強み: \`(curvy:1.3)\` のような**重み付けが精密に効く**、ControlNet で実写参照可能、LoRA で特定体型を完全再現
- 弱み: 全身ショットで手・脚が崩れやすい、アニメ系モデルは痩せバイアス極端
- 推奨モデル: リアル系体型なら **Realistic Vision / Juggernaut XL**、アニメなら **Counterfeit / MeinaMix**

**Midjourney**（推奨度: ⭐⭐）

- 強み: 自然言語の理解が高い、「an adult woman with a curvy healthy build, wearing a knit sweater and jeans」のような口語的指示が効く
- 弱み: 重み付け制御が SD ほど精密でない、ControlNet 相当機能なし
- 工夫: **\`--style raw\`** を付けると Midjourney の自動補正が抑制され、体型指定が素直に反映される。\`--ar 9:16\` で全身ショットがきれいに出る

**DALL-E 3 (ChatGPT 内)**（推奨度: ⭐⭐）

- 強み: 自然な日本語指示が効く。「ぽっちゃりした女性、プラスサイズモデル風」のような指示でも理解
- 弱み: 性的な表現や、体の部位を強調する依頼はブロックされやすい
- 工夫: 「成人がニットとデニムで街を歩く、ファッション誌のスナップ」のように、年齢・日常着・場所を同じ文に書く

**NovelAI**（推奨度: ⭐⭐⭐ アニメ用途）

- 強み: アニメ専用に最適化。\`curvy\` \`plump\` \`plus-size\` \`athletic\` のような全体の体格タグが安定する
- 弱み: リアル系体型表現は不可
- 工夫: 強度はタグの**繰り返し**で調整 \`curvy, curvy, healthy build\`

**Gemini 2.5 Flash Image (Nano Banana)**（推奨度: ⭐ 編集用途）

- 強み: 既存写真の体型編集（**痩せ → カーヴィ**、**普通 → 筋肉質**などの加工）に強い
- 弱み: ゼロからの生成では体型指定の精度が低い

**おすすめワークフロー**:

1. **リアル系で本格的に体型コントロール** → Stable Diffusion + Realistic Vision + ControlNet
2. **アニメ系の多様な体型** → NovelAI または Stable Diffusion + アニメ LoRA
3. **クオリティ重視で気軽に** → Midjourney \`--style raw\`
4. **既存写真の体型加工** → Gemini Nano Banana

prompta.jp の体型プロンプト集は SDXL ベースで動作確認済み。<a href="/prompts/body-type" class="text-sky-600 hover:underline">/prompts/body-type</a> の各 prompt ページから「🚀 ここで試す」を押せばサイト内で実行可能（1 ポイント / 回、ログインで 3 回無料）。`,
      },
      {
        title: '全英語プロンプト一覧 — コピペ用クイック索引',
        content: `本ガイドで紹介した全テンプレートの**英語プロンプトをここに集約**。Stable Diffusion / Midjourney / DALL-E どのツールでもそのまま貼り付けて使えます。Midjourney の場合は末尾に \`--ar 9:16 --style raw --v 6\` を追加すると全身ショットが安定します。

**■ ベーステンプレート（汎用）**

\`\`\`
1 adult {woman|man}, {体型キーワード}, {身長キーワード},
{部位特徴 1}, {部位特徴 2}, {ポーズ}, {日常の服装},
({体型キーワード}:1.3), full body shot,
(masterpiece:1.2), (best quality:1.4)
\`\`\`

**■ スレンダー系**

**エレガント**: \`1 adult woman, slender body, slim waist, long legs, delicate frame, elegant evening dress, hand on hip, side profile, soft warm lighting, (slender:1.2), full body shot\`

**カジュアル**: \`1 adult woman, slim petite body, small frame, slender figure, oversized hoodie, jeans, sneakers, sitting on a bench, afternoon light, (slim:1.2), casual photo style\`

**モデル**: \`1 adult woman, tall slender model, long legs, narrow shoulders, high-waisted trousers, blouse, standing pose, studio lighting, (model proportions:1.3), fashion editorial\`

**■ 筋肉質系**

**男性戦士**: \`1 adult man, muscular warrior, broad shoulders, six-pack abs, bulging biceps, heavy plate armor, power stance, sword in hand, torch-lit medieval hall, (muscular:1.3), (bulky build:1.2), fantasy concept art\`

**女性アスリート**: \`1 adult woman, athletic build, toned body, muscular arms, fit physique, athletic t-shirt, track pants, weightlifting pose, modern gym interior, (athletic:1.2), (toned:1.2)\`

**ランナー**: \`1 adult man, lean muscular runner, defined calves, broad shoulders, running shorts, tank top, mid-stride pose, outdoor track, sunset lighting, (athletic:1.3), action photography\`

**■ カーヴィ系**

**スウェット**: \`1 adult woman, curvy body, healthy build, soft silhouette, broad shoulders, grey sweatshirt, jogger pants, sneakers, standing in a gym, studio lighting, (curvy:1.3), (healthy build:1.2)\`

**ワンピース**: \`1 adult woman, curvy body, healthy build, soft rounded silhouette, navy midi dress, cardigan, loafers, city sidewalk, standing, daylight, (curvy:1.3), (healthy build:1.2)\`

**ニット**: \`1 adult woman, curvy figure, healthy build, broad shoulders, oversized knit, straight jeans, sneakers, urban street, walking pose, (curvy:1.3)\`

**コート**: \`1 adult woman, curvy body, plus-size build, healthy build, wool coat, scarf, wide-leg trousers, boots, autumn street, walking, (curvy:1.3), (plus-size:1.2)\`

**■ ぽっちゃり系**

**日常**: \`1 adult woman, chubby body, round face, kind smile, oversized sweater, long skirt, sitting on a sofa, warm room lighting, (chubby:1.3), slice of life\`

**ファッション**: \`1 adult woman, plus-size body, curvy figure, stylish black coat, confident walking pose, Paris street, golden hour, (plus-size:1.3), (curvy:1.2), fashion photography\`

**ビジネス**: \`1 adult woman, plump body, soft figure, plus-size build, stylish blazer, pencil skirt, confident pose, modern office, (plump:1.3), (plus-size:1.2), business photography\`

**■ 身長軸**

**小柄**: \`1 adult woman, young adult, petite body, small frame, short height around 150cm, delicate adult frame, oversized sweater, jeans, standing on a city sidewalk, (petite:1.3), (adult:1.2)\`

**高身長**: \`1 adult woman, tall slender model, towering height around 180cm, long legs, narrow shoulders, high-waisted trousers, blouse, runway pose, (tall:1.2), (long legs:1.3), editorial photography\`

**■ 推奨ネガティブプロンプト（汎用）**

\`\`\`
deformed body, bad anatomy, distorted proportions,
extra limbs, fused fingers, missing limbs,
worst quality, low quality, blurry, jpeg artifacts,
child, teenager, underage
\`\`\`

**■ カテゴリ別追加ネガティブ**

| 目的 | ネガティブ |
|---|---|
| スレンダー固定 | \`chubby, overweight, muscular, plus-size\` |
| 筋肉質固定 | \`skinny, slender, soft body, weak frame\` |
| カーヴィ固定 | \`flat body, straight figure, very slim build, skinny\` |
| ぽっちゃり固定 | \`skinny, slim, underweight, slender, bony\` |
| 小柄固定 | \`tall, towering, long legs, leggy\` |
| 高身長固定 | \`petite, short, tiny, small frame\` |

これだけ揃えれば、ほぼすべての体型シーンを SD / MJ / DALL-E で再現できます。各テンプレートのリアルタイム生成は <a href="/prompts/body-type" class="text-sky-600 hover:underline">/prompts/body-type</a> の各 prompt ページから「🚀 ここで試す」で実行可能。

**関連ガイド**:

- <a href="/guides/height-difference-pair-prompt" class="text-sky-600 hover:underline">身長差・体格差カップル完全ガイド</a> — 2 人以上の体格差・身長差専門
- <a href="/guides/two-person-composition-prompt-guide" class="text-sky-600 hover:underline">二人構図プロンプト完全ガイド</a> — カップル / 友達 / BL風 / 百合風など二人構図全パターン
- <a href="/guides/stable-diffusion-prompt-guide" class="text-sky-600 hover:underline">Stable Diffusion プロンプト書き方ガイド</a> — SDXL 基礎・重み付け・ControlNet
- <a href="/guides/clothing-prompt-guide" class="text-sky-600 hover:underline">服装プロンプト完全ガイド</a> — 体型に合う服装の組み合わせ
- <a href="/guides/stable-diffusion-pose-prompt" class="text-sky-600 hover:underline">ポーズプロンプト</a> — 立つ・座る・腕の位置
- <a href="/guides/age-prompt-guide" class="text-sky-600 hover:underline">年齢プロンプト</a> — 20歳以上の世代指定`,
      },
    ],
    faq: [
      {
        q: '体型を数値（170cm、60kg など）で指定できますか？',
        a: 'Stable Diffusion / Midjourney は **数値そのものを厳密には理解しません**。ただし「188cm」「150cm」のような表記は AI が「**大きい数字 = 高い、小さい数字 = 低い**」という相対比較として処理します。完全な精度は出ませんが、書かないより書いたほうが効果あり。**より確実な方法**は `tall around 185cm` のように形容詞 + 数値で挟むこと、または `tall and short` `dramatic height difference` のような明示的キーワードを併用すること。**体重の数値**はほぼ機能しないため、`curvy` `plus-size` `healthy build` `broad shoulders` のような**全体の体格**で表現してください。人物は `adult` と書き、20歳以上にします。DALL-E 3 は自然言語の理解力が高いため、cm 表記の効きが比較的良いです。',
      },
      {
        q: '体型指定したのに反映されません。やり方が知りたい',
        a: '**3 つの原因**が考えられます：（1）**モデルの選択ミス** — アニメ系モデルは痩せバイアスが極端に強く、`curvy` `muscular` `plus-size` の効果が薄い。リアル系モデル（Realistic Vision / Juggernaut XL）に切替えてください。（2）**重み付け不足** — `(curvy:1.3)` や `(muscular:1.3)` まで強度を上げる。（3）**対立ネガティブの欠如** — カーヴィを描きたいのに `skinny, slim, slender, flat body` をネガティブに入れていない。本ガイド §3「6 つの要素」と §9「困った時の対処法」を順に試してください。それでもダメな場合は **ControlNet OpenPose で実写参照** が確実です。',
      },
      {
        q: 'ぽっちゃり / カーヴィ をどうしても描いてくれません',
        a: 'AI モデルの**痩せバイアスが最も強い領域**で、上級テクが必要です。（1）**リアル系モデル限定**: アニメ系モデルでは原理的に難しい。Realistic Vision / Juggernaut XL を使う。（2）**重み付けを 1.4 まで**: `(plus-size:1.4)` `(chubby:1.4)` まで攻める。（3）**体格の 3 点セット**: `curvy, healthy build, broad shoulders, plus-size` のように複数ワードで囲む。（4）**LoRA の活用**: CivitAI に `Plus Size Body LoRA` `Chubby Body LoRA` などの専用 LoRA があり、`<lora:plus-size:0.7>` でぽっちゃり体型を出せます。胸や太ももを強調する LoRA は使いません。（5）**ネガティブで対立語を厳禁**: `skinny, slim, slender, thin, anorexic, flat body, bony` を必ず入れる。人物は `1 adult woman` または `1 adult man` です。',
      },
      {
        q: 'スレンダーと slim / slender / thin / skinny の使い分けは？',
        a: '**ニュアンスの差を覚えると AI 出力が劇的に変わります**：`slender` = 上品な細さ、モデル体型のニュアンス（推奨）。`slim` = 健康的な細さ、日常的な細身（推奨）。`thin` = 中立的な「薄い」、文脈次第。`skinny` = 痩せすぎ・骨ばった印象、不健康そうに描かれることが多い。`petite` = 小柄 + 細身（背の低さも含む）。`lean` = 引き締まった細さ（筋肉的）。**推奨**: 自然な細身は `slender` または `slim`、モデル体型は `slender, model proportions`、小柄な大人は `adult, slim petite`。`skinny` は意図的に痩せすぎを描きたい時以外は避けてください。`petite` は必ず `adult` とセットで書き、年齢は下げません。',
      },
      {
        q: '女性キャラに筋肉質を出したいけど男っぽくなってしまう',
        a: '**強度を 1 段落とす + 成人の顔立ちを併記**が解決策です。（1）`(muscular:1.3)` を `(athletic:1.2)` または `(toned:1.2)` に置き換える。`muscular` は強すぎる印象が出やすい。（2）`1 adult woman, long hair, soft face` を併記する。（3）`toned body` `fit physique` のように**控えめな筋肉表現**を選ぶ。（4）服装は `athletic t-shirt, track pants` のように運動着で覆う。（5）リアル系モデルなら `Realistic Vision` がバランスを取りやすい。サンプル: <a href="/prompt/athletic-jiu-jitsu-girl-muscles" class="text-sky-600 hover:underline">格闘技女性 × 強い腹筋</a> が参考例です。',
      },
      {
        q: 'くびれは英語で何ですか',
        a: 'narrow waist、slim waist、defined waist、hourglass figure が使われることがあります。公式タグとしては断定しません。モデルによって効き方が違います。ベルトを締めたコートや、膝までのニットワンピースなど、着た服の輪郭で書きます。くびれヘア、くびれボブは髪型で、ショートヘアのページです。',
      },
      {
        q: '体型キーワードの重み付けは何が安全圏ですか？',
        a: '**経験則として `(キーワード:1.2)` 〜 `(キーワード:1.3)` が安全圏**です。1.4 以上は崩壊リスクが上がり、1.5 以上は明確に画像が壊れます。**体型別の推奨範囲**：スレンダー系 `(slender:1.1-1.2)`（デフォルトに近いため軽め）／ 筋肉質 `(muscular:1.2-1.3)`（女性 1.2、男性 1.3）／ カーヴィ `(curvy:1.2-1.3)` + `(healthy build:1.2)` の併用が効果大 ／ ぽっちゃり `(chubby:1.3-1.4)`（AI のデフォルトから最も離れるため強めに）／ 身長系 `(tall:1.2)` `(petite:1.2)` が標準。**強度を上げるより、健康的な体格と日常着の語を増やす**方が崩壊しにくく自然な結果になります。',
      },
      {
        q: 'LoRA との併用で「顔は推しキャラ、体型だけ変えたい」場合は？',
        a: '**LoRA の影響度を下げて体型ワードを優先**する設計が定石。（1）キャラ LoRA は `<lora:character-name:0.6>` まで影響度を下げる（通常 0.7-0.8 → 0.5-0.6）。（2）体型ワードは強めに：`(curvy:1.3), (healthy build:1.2), broad shoulders, plus-size`。日常着（ニット、コート、デニム）を同じプロンプトに書く。（3）顔は LoRA に任せて、体は体格ワードで構成。（4）`<lora:character:0.5>, adult face` で顔を弱く固定しつつ、体型は別軸で制御。（5）**ADetailer の inpaint_only モード**で顔だけ後から LoRA で再生成する手法も有効。**もう一つの方法**: img2img で既存キャラの顔写真をベースに、prompt で体型だけ変更（Denoising Strength 0.5-0.6 で顔保持）。',
      },
      {
        q: 'Midjourney と Stable Diffusion で体型表現の違いは？',
        a: '**Midjourney** は自然言語の理解が高く、「an adult woman with a curvy healthy build, in a knit sweater and jeans」のような口語的指示が効く。`--style raw` を付けると自動補正が抑制され体型指定が素直に反映される。`--ar 9:16` で全身ショットがきれいに出る。ただし重み付け制御が SD ほど精密でなく、ControlNet 相当機能なし。**Stable Diffusion** は `(curvy:1.3)` で精密制御可能、ControlNet で実写参照、LoRA で特定体型を再現できる。全体の体格タグ `curvy` `plump` `plus-size` `athletic` が安定する。**結論**: クオリティ重視・気軽に試したい → Midjourney `--style raw`、本格的に体型をコントロール（特にカーヴィ / ぽっちゃり）→ Stable Diffusion + Realistic Vision + LoRA。**Gemini Nano Banana** は既存写真の体型編集（細身→カーヴィなど）に強いので、ツール選択は目的次第です。',
      },
    ],
  },
  'prompt-writing-guide': {
    sections: [
      {
        title: 'プロンプトの書き方とは？— 基本構造と全体像',
        content: `プロンプトの書き方とは、ChatGPT・Claude・Gemini・Stable Diffusion・Midjourneyなどの生成AIから、自分が望む結果を効率的に引き出すための「指示文の設計方法」のことです。日本では「呪文（じゅもん）」「指示文」「テンプレート」とも呼ばれます。

プロンプトの質はAIの出力品質を直接決定するため、同じAIモデルでも書き方ひとつで結果が10倍以上変わると言われています。米国ではプロンプト設計を専門に行う「プロンプトエンジニア」という職種が登場し、年収数千万円規模の求人が出始めています。

**プロンプトには「型」がある**ことを意識しましょう。効果的なプロンプトは、以下の5つの構成要素を組み合わせています：

1. **タスク（何をするか）** — 「要約する」「翻訳する」「画像を生成する」など、動詞で明確に指示
2. **コンテキスト（なぜそれが必要か）** — 背景情報、対象読者、利用シーン
3. **入力（何に対して）** — 処理対象のデータ・テキスト・画像
4. **出力形式（どんな形で）** — 箇条書き・表形式・Markdown・JSON・コード
5. **制約条件（どんな条件で）** — 文字数・トーン・避けるべき表現

この5要素を意識すれば、漠然と「いい感じで書いて」と頼んで失敗する典型パターンを避けられます。本記事では、これら基礎を踏まえた上で、実践で効果を発揮する7つのコツとコピペで使えるテンプレート集を解説します。

プロンプトの基礎を先に押さえたい方は、<a href="/guides/what-is-prompt" class="text-sky-600 hover:underline">プロンプトとは？AI初心者向け完全ガイド</a>を併せてお読みください。イラストのカテゴリ別の呪文は <a href="/guides/ai-illustration-prompt-list" class="text-sky-600 hover:underline">AIイラストの呪文一覧</a> です。画像を作る順番と例文は <a href="/guides/image-generation-prompt-guide" class="text-sky-600 hover:underline">画像生成AIのプロンプトの書き方</a> です。`,
      },
      {
        title: '効果的なプロンプトを書く7つのコツ',
        content: `**コツ1: ゴールと完了条件を明確にする**

「メールを書いて」ではなく「取引先（A社・田中部長）に来週月曜の打合せ延期をお詫びする丁寧なビジネスメール。本文200文字、件名込み」のように、5W1Hで指示します。曖昧さこそが失敗の最大原因です。

**コツ2: ロール（役割）を設定する**

プロンプトの冒頭で「あなたは○○の専門家です」とAIに役割を与えると、その専門性に基づいた回答が引き出せます。「あなたはマーケティング歴15年のシニアコンサルタントです」「あなたは中学校の理科教師です」など、職種＋経験年数＋対象を組み合わせるとさらに精度が上がります。

**コツ3: 具体的な背景情報（コンテキスト）を提供する**

AIには文脈が見えていません。「30代女性向けの美容ブログ記事タイトル」より「30代の働く女性向けに、シミ・くすみ対策スキンケアの記事タイトルを、検索キーワード『シミ ケア 40代』を含めて10案」のように、対象・目的・制約を渡します。

**コツ4: 出力形式を指定する**

「箇条書きで5つ」「比較表で3つの観点」「Markdown形式」「JSON形式」のように、後工程で使いやすい形を指定します。形式が決まると、AIは内容も整理して回答するため副次的に品質も向上します。

**コツ5: 例示する（Few-Shotプロンプティング）**

抽象的なルールを長々と書くより、「こんな感じで」と実例を1〜3個見せる方が圧倒的に効果的です。例えば翻訳タスクなら「Input: 'Hello' → Output: 'こんにちは'」のような対の例を示します。**良い例1個 > ルール10行**が原則です。

**コツ6: 段階的に考えさせる（Chain of Thought）**

複雑なタスクには「ステップバイステップで考えてから回答してください」「まず○○を分析して、次に△△を出力してください」と段階指示を加えます。研究で実証されているテクニックで、論理推論精度が大幅に向上します。

**コツ7: 反復改善する（Iterative Refinement）**

完璧な1発プロンプトを目指す必要はありません。「もっと具体的に」「○○の観点を追加して」「もう少しカジュアルに」と追加指示で磨いていく方が実用的です。AIとの対話は会話であり、コードのコンパイルではありません。`,
      },
      {
        title: 'コピペで使えるプロンプトテンプレート集',
        content: `すぐに使える基本テンプレートを目的別に紹介します。\`{}\` の部分を自分の状況に合わせて書き換えてください。

**1. 文章作成テンプレート（汎用）**
\`\`\`
あなたは{役職・専門分野}の専門家です。
以下の条件で{文章タイプ}を作成してください。

# 対象読者: {ターゲット}
# 目的: {ゴール}
# 文字数: {N文字}
# トーン: {丁寧/カジュアル/フォーマル}
# 含めるキーワード: {キーワード1, キーワード2}
# 避ける表現: {NG表現}

入力情報: {元情報}
\`\`\`

**2. 要約テンプレート**
\`\`\`
以下のテキストを要約してください。

要件:
- {N文字}以内
- {対象読者}向けに専門用語を平易に
- 重要なキーワードを{N個}残す
- 結論を冒頭に置く（PREP法）

テキスト:
{要約対象}
\`\`\`

**3. コード生成テンプレート**
\`\`\`
あなたはシニア{言語}エンジニアです。
以下の要件を満たす関数を実装してください。

言語: {言語・バージョン}
関数名: {名前}
入力: {引数の型と意味}
出力: {返り値の型}
要件:
- {要件1}
- {要件2}
エラー処理: {方針}
コメント: {必要/不要}
テストケース: {3例以上を併せて提示}
\`\`\`

**4. アイデア出しテンプレート**
\`\`\`
{業種・分野}向けに{アイデア種類}を{N個}提案してください。

制約:
- 予算: {金額}以内
- 期間: {期間}以内
- ターゲット: {対象}
- 競合との差別化: {差別化ポイント}

各案について以下を含めて回答:
1. 概要（30文字以内）
2. 想定効果
3. 実装難易度（高/中/低）
4. 想定リスク
\`\`\`

**5. 画像生成テンプレート（Stable Diffusion）**
\`\`\`
{主題}, {スタイル}, {照明}, {構図}, {品質タグ}
Negative: {除外要素}
\`\`\`

例: \`1woman, adult, mature female, long wavy blonde hair, white dress, in garden, soft lighting, bokeh background, (masterpiece:1.2), (best quality:1.4)\`

SD向けの詳細は<a href="/guides/stable-diffusion-prompt-guide" class="text-sky-600 hover:underline">Stable Diffusion プロンプト書き方ガイド</a>、ChatGPT特化は<a href="/guides/chatgpt-prompt-techniques" class="text-sky-600 hover:underline">ChatGPT プロンプト術</a>を参照してください。`,
      },
      {
        title: 'AIツール別のプロンプトの書き方の違い',
        content: `主要AIツールごとにプロンプトの設計思想が異なります。同じ指示でも書き方を変えるだけで結果が劇的に変わります。

**ChatGPT（OpenAI）**
- 自然な日本語で長文指示できる
- ロール設定 + ステップバイステップが効果的
- システムプロンプト（カスタム指示）でグローバル設定可能
- コード生成・創造的ライティング・対話型UIに強み

**Claude（Anthropic）**
- 長文の文脈理解と要約に特に強い（200Kトークン）
- XMLタグ（\`<context>\` \`<task>\`）で構造化すると精度向上
- 「優秀なインターンに依頼する」イメージで意図を共有
- 分析・要約・コードレビューが得意

**Gemini（Google）**
- マルチモーダル（画像・動画・音声理解）に強い
- Google検索と統合して最新情報を扱える
- 最大1Mトークンの長文対応
- 画像生成 (Nano Banana / Gemini 2.5 Flash Image) は写真加工が得意

**Stable Diffusion / Midjourney（画像生成）**
- 英語キーワードをカンマ区切りで列挙（呪文形式）
- 品質タグ（masterpiece, best quality）と重み付け \`(keyword:1.2)\`
- ネガティブプロンプトで不要要素を明示的に除外
- 重要な要素はプロンプトの前方に置く

**DALL-E 3（OpenAI）**
- 自然な英語または日本語の文章で描写
- ChatGPTと統合して対話的に画像を調整可能
- スタイルや雰囲気を文章として表現

各ツール向けの特化プロンプトは<a href="/prompts" class="text-sky-600 hover:underline">カテゴリ別プロンプト一覧</a>に500+件公開しています。`,
      },
      {
        title: 'よくあるNG例とBefore/After改善方法',
        content: `初心者が陥りがちなNG例と、具体的な改善方法を5パターン紹介します。

**NG1: 指示が曖昧すぎる**
- ❌ Before: 「文章を書いて」
- ✅ After: 「IT初心者向けの社内ブログ記事として、ChatGPT-5新機能を400文字で紹介する文章を書いてください。トーンはカジュアル、専門用語は1つ以下に。」

**NG2: 背景情報がない**
- ❌ Before: 「メールを書いて」
- ✅ After: 「お得意先の山田部長（食品メーカー、50代男性、フォーマル）に、納期遅延を1日謝罪するビジネスメールを書いてください。件名込み・本文300文字以内。」

**NG3: 出力形式を指定していない**
- ❌ Before: 「メリットを教えて」
- ✅ After: 「メリットを箇条書きで5つ、それぞれ ①項目名（10文字）②説明（50文字）③具体例（30文字）の構造で。」

**NG4: 例示がない**
- ❌ Before: 「キャッチコピーを作って」
- ✅ After: 「下記スタイルで20個のキャッチコピーを作成: 例『眠りに、革命を。— マットレス○○』のように『商品の効果を、抽象名詞で。— 商品名』の型で。」

**NG5: 1回で完璧を求めすぎる**
- ❌ Before: 100行の超詳細プロンプトを最初から書く
- ✅ After: 短く始めて「もっと○○して」「△△の観点を追加して」と対話で磨く

NG → After のパターンを意識するだけで、最初の出力品質が確実に向上します。`,
      },
      {
        title: 'プロンプト設計の上級テクニック',
        content: `基本を抑えたら、研究で実証された上級テクニックも活用しましょう。

**Zero-Shot プロンプティング**
例示なしで指示だけを与える方法。「次の文章を要約して: {文章}」のようなシンプル形式。AIモデルが十分に強い場合（GPT-4o, Claude 3.5以降）は Zero-Shot でも高品質な結果が得られます。

**Few-Shot プロンプティング**
1〜5個の入出力例を提示してから本番指示する手法。新しいタスクやドメイン固有の出力スタイルが必要なときに効果的。例示は質の高いものを少数提示する方が、低質な例を多数提示するより精度が高くなります。

**Chain of Thought（思考の連鎖）**
「ステップバイステップで考えてください」「推論過程を書いてから答えを出してください」と段階指示することで、論理推論や数学問題の精度が大幅に向上します。OpenAI o1モデルのように推論プロセスを内蔵したモデルも登場しています。

**ReAct（推論 + 行動）**
「観察 → 思考 → 行動」のループで、ツール呼び出しや検索を含むタスクをこなす設計手法。エージェント型AI（Claude Codeなど）の基本フレームワークです。

**Self-Consistency（自己整合性）**
同じ問題に複数回回答させ、多数派の答えを採用する手法。重要な分析タスクや数値計算の信頼性を高めます。Temperature を 0.7 程度に設定し、3〜5回サンプリングします。

**Constitutional AI / RLHF対応**
「安全性・倫理性を最優先で」「不確実な場合は明示してください」のように、AI の方針に沿った指示を加えると、ハルシネーション（誤情報生成）が減ります。

これらのテクニックは組み合わせて使うことができます。例えば「Chain of Thought + Few-Shot」で、複雑な分析タスクの精度が大きく向上します。`,
      },
      {
        title: 'シーン別の業務活用例',
        content: `プロンプトの書き方を理解したら、実際の業務シーンで使ってみましょう。代表的な活用パターンを紹介します。

**ライティング・文書作成**
- ビジネスメール、議事録要約、提案書ドラフト、ブログ記事、SNS投稿
- 効率化倍率: 2〜5倍
- 推奨ツール: ChatGPT, Claude（長文）

**マーケティング・営業**
- キャッチコピー大量生成、ターゲットペルソナ設計、競合分析、セールスメール個別化
- 効率化倍率: 3〜10倍
- 推奨ツール: ChatGPT, Gemini（マルチモーダル）

**プログラミング・開発**
- コード生成、リファクタリング、バグ調査、テストケース生成、SQL作成、技術ドキュメント
- 効率化倍率: 3〜10倍
- 推奨ツール: Claude（コードレビュー）, ChatGPT（実装）

**画像制作・デザイン**
- SNSアイキャッチ生成、商品写真加工、プロフィール写真調整、プレゼン素材
- 効率化倍率: 5〜20倍
- 推奨ツール: Stable Diffusion（細部制御）, Midjourney（アート）, Nano Banana / Gemini Image（写真加工）

**教育・学習**
- 概念説明、例え話生成、練習問題自動作成、英会話練習
- 効率化倍率: 2〜5倍
- 推奨ツール: ChatGPT（対話）, Claude（精緻な要約）

業務でAI導入を始めるなら、(1) 身近な反復作業を1つ選ぶ、(2) プロンプトをテンプレ化、(3) 月次で再評価・改善、というサイクルが最速です。<a href="/prompts" class="text-sky-600 hover:underline">業務カテゴリ別の実用プロンプト集</a>もご活用ください。`,
      },
      {
        title: 'プロンプトの管理とバージョン管理のヒント',
        content: `業務でプロンプトを継続的に使うなら、管理方法も重要です。試行錯誤の結果を共有・再利用できる仕組みを整えましょう。

**1. プロンプトをファイル化する**
プロンプトをコードと同じく \`.md\` や \`.txt\` で保存し、Git で管理します。バージョン履歴が残り、チームで共有できます。

**2. 変数化する**
\`{topic}\` \`{audience}\` \`{tone}\` のように変数化し、ベース文を再利用可能にします。LangChain・PromptLayer などのライブラリがこれを支援します。

**3. メタデータを残す**
各プロンプトに「目的」「対応AIモデル」「成功例」「失敗パターン」を併記すると、後から見返したときに価値が大きく上がります。

**4. A/Bテストする**
重要なプロンプトは複数バージョンを並行運用し、出力品質を比較します。Temperature・モデル・指示の細かい違いで結果は大きく変わります。

**5. 定期的に見直す**
AIモデルは数ヶ月ごとに新バージョンが出ます（GPT-4 → GPT-4o → GPT-5、Claude 3 → 3.5 → 4...）。新モデル登場時に既存プロンプトを再チェックすると、より短いプロンプトで同等以上の結果が得られることが多いです。

**6. 共有プラットフォームを活用する**
社内 Notion / Confluence でプロンプトカタログを作る、または Promptaのような共有サイトを活用すると、組織のプロンプト資産が蓄積していきます。

プロンプトは「使い捨て」ではなく「資産」です。継続的な投資が業務効率の長期的な差につながります。`,
      },
      {
        title: '✨ 関連プロンプト集 — 書き方ガイドの即試せる実例',
        content: `本ガイドの 7 つのコツ（ゴール設定・ロール・Few-Shot 等）を組み込んだ業務・学習・SEO 用テンプレート集。

- [学術論文執筆アドバイザー - Claude](/prompt/claude-academic-writing-advisor)
- [論文執筆 - Claude プロンプト](/prompt/claude-research-paper)
- [SEO 記事最適化 - ChatGPT](/prompt/chatgpt-seo-article)
- [ビジネスプラン - ChatGPT](/prompt/chatgpt-business-plan)
- [メール作成 - Claude](/prompt/claude-professional-email)
- [交渉戦略コーチ - Claude](/prompt/claude-negotiation-strategy)
- [実験レポート作成 - ChatGPT](/prompt/chatgpt-lab-report-writing)

→ [ライティング系プロンプト一覧](/prompts/writing)`,
      },
    ],
    faq: [
      { q: 'プロンプトは日本語と英語、どちらで書くべきですか？', a: '対象AIによります。ChatGPT・Claude・Geminiなどの文章生成AIは日本語に完全対応しているため、日本語の方が意図を正確に伝えやすいです。Stable Diffusion・Midjourneyなどの画像生成AIは英語キーワードが主流ですが、DALL-E 3やGemini画像生成は日本語も理解できます。迷ったら「テキスト系→日本語、画像系→英語」を基本としましょう。' },
      { q: 'プロンプトに最適な長さはどれくらいですか？', a: '目的により大きく異なります。シンプルなタスクは50〜200文字、複雑な分析タスクは500〜2000文字、Few-Shot例を含む高度タスクは2000〜5000文字が目安です。AIモデルにはコンテキストウィンドウ上限があり、GPT-4oは128K、Claude 3.5 Sonnetは200K、Geminiは最大1Mトークンに対応しています。日本語1文字は約1〜2トークン換算です。' },
      { q: 'プロンプトを保存・再利用する方法は？', a: '簡易には .md ファイルで Git 管理、規模が大きくなれば Notion・Confluence・PromptLayer・LangChain などの専用ツールに移行します。Promptaのような共有プラットフォームを社内・個人で使うのも有効です。重要なのは「変数化」「メタデータ追加」「バージョン履歴」の3点です。' },
      { q: 'ChatGPTとClaudeでプロンプトの書き方は違いますか？', a: '基本テクニック（コツ1〜7）は共通ですが、ChatGPTはシステムプロンプトで全体方針を設定するスタイル、ClaudeはXMLタグ（\`<context>\` \`<task>\`）で構造化するスタイルが特に効果的です。Claudeは長文理解と精緻な分析、ChatGPTは創造的ライティングとコード生成に強みがあります。' },
      { q: '画像生成AIと文章生成AIのプロンプトの違いは？', a: '記法と思想が完全に異なります。文章生成AIは自然言語で文を組み立てる「文章型」、画像生成AIは英語キーワードをカンマ区切りで列挙する「呪文型」が主流です。ただし最新のDALL-E 3・Gemini画像生成は文章型に近づいており、境界が曖昧になりつつあります。' },
      { q: 'プロンプトエンジニアリングのスキルは必要ですか？', a: '基本的な使い方は誰でも数時間で習得できます。ただし業務で本格活用するには、本記事の7つのコツやFew-Shot・Chain of Thoughtなどの上級テクニックを意識的に練習する必要があります。米国では「プロンプトエンジニア」が年収数千万円規模の専門職として確立しており、AI時代の重要スキルになっています。' },
      { q: '初心者がまず学ぶべきテクニックは何ですか？', a: '優先順位は (1) ゴールを明確にする、(2) ロール設定する、(3) 具体的な背景情報を渡す、(4) 出力形式を指定する、の4つです。これだけでも出力品質は2〜3倍向上します。慣れてきたらFew-Shot（例示）とChain of Thought（段階指示）に進みます。<a href="/guides/what-is-prompt" class="text-sky-600 hover:underline">プロンプトとは？AI初心者向け完全ガイド</a>で基礎を固めてから本記事に戻ると理解が深まります。' },
      { q: 'プロンプトで業務効率はどれくらい上がりますか？', a: 'タスクと使い方に大きく依存しますが、ライティングで2〜5倍、コード生成で3〜10倍、定型文書作成で5倍以上の効率化が報告されています。重要なのはAIに任せる部分と人間が判断する部分を明確に切り分け、プロンプトをテンプレート化・社内共有することです。' },
    ],
  },

  'personal-color-hair-color': {
    sections: [
      {
        title: 'パーソナルカラー × 髪色の関係 — なぜ「似合う」が決まる？',
        content: `「自分に似合う髪色」は、なんとなく好きな色ではなく、肌・瞳・顔の輪郭との調和で科学的に決まります。その判定軸が**パーソナルカラー**です。

パーソナルカラーは、肌のアンダートーン（暖み／青み）・瞳の色・髪の質感・全体のコントラストから、人を 4 シーズン（春・夏・秋・冬）に分類する手法。1980 年代に米国の Carole Jackson が体系化し、日本では資生堂・カネボウなどのコスメブランドや、美容師・ヘアカラーリストが診断ツールとして実用しています。

**髪色とパーソナルカラーの関係は単純です**:
- **イエベ（暖み肌）** × **明るい瞳** → スプリング（春）— コーラル系のあたたかい髪色が映える
- **ブルベ（青み肌）** × **ソフトな瞳** → サマー（夏）— アッシュ系のくすみ髪色が映える
- **イエベ（暖み肌）** × **深い瞳** → オータム（秋）— こっくりブラウン系が映える
- **ブルベ（青み肌）** × **強いコントラスト瞳** → ウィンター（冬）— 真っ黒・赤系が映える

逆に「似合わない色」を選ぶと、髪色が浮いて見えたり顔色が悪く見えたり、せっかく染めても垢抜けない原因になります。本ガイドでは 4 シーズン別の推奨髪色とその理由、美容師さんへのオーダー方法、AI 診断ツールの活用法までを完全解説します。英語タグへの落とし方は <a href="/guides/hair-color-prompt-guide" class="text-sky-600 hover:underline">髪色プロンプト一覧</a> です。`,
      },
      {
        title: 'スプリング（春）タイプに似合う髪色 5 選',
        content: `**特徴**: 黄み寄りで明るい肌、明るいブラウン〜ライトブラウンの瞳、生まれつき柔らかい質感の髪。クリア・明るい・黄みの 3 要素が揃うタイプ。代表的な芸能人は新垣結衣さん、佐々木希さん、有村架純さん。

**推奨髪色 5 選**:

1. **ライトブラウン** — スプリング王道。透明感がありながら柔らかい印象に。ダメージも目立ちにくく初心者向け。
2. **ハニーゴールド** — ツヤと明るさが両立、明るいキャラの方に。光に当たると黄金色に輝く。
3. **キャラメルブラウン** — オフィスでも浮かない万能系。深みのあるブラウンに黄みのニュアンス。
4. **ストロベリーブロンド** — 個性派チャレンジ枠。ピンクみのあるブロンドで欧米風の印象。
5. **シナモンブラウン** — 落ち着きと明るさのバランスが取れた赤みブラウン。

**美容師オーダーのコツ**:
- 「黄み寄り・明るめ」を強調する
- 「アッシュ系（青み）にしないでください」と明示する
- ブリーチは不要なケースが多い（5 のストロベリー以外）

**避けたい髪色**: アッシュグレー、ブルーブラック、寒色系ピンク。顔色が悪く沈んで見える原因に。`,
      },
      {
        title: 'サマー（夏）タイプに似合う髪色 5 選',
        content: `**特徴**: 青み寄りで明るくソフトな肌、グレー寄りの瞳、ダークブラウンや黒の落ち着いた髪。透明感・くすみ・青みの 3 要素が揃うタイプ。日本人で最も多いタイプとされ、代表的な芸能人は石原さとみさん、長澤まさみさん、綾瀬はるかさん。

**推奨髪色 5 選**:

1. **アッシュブラウン** — サマー王道。涼しげな透明感が特徴。日本人女性の最大公約数。
2. **ココアブラウン** — 柔らかく上品な印象。茶色系のなかでも青みを含む。
3. **ラベンダーアッシュ** — トレンド感を取り入れたい方に。光が当たると紫がかる。
4. **グレージュ** — グレー × ベージュの絶妙バランス。外国人風カラーの代表。
5. **ブルーブラック** — 強さと知性を出したい方に。黒だが青みが効いて重く見えない。

**美容師オーダーのコツ**:
- 「青み寄り・くすみカラー」を伝える
- 「黄ばまない色味」を強調する
- ブリーチ 1 回で発色が良くなる（特に 3 ラベンダー、4 グレージュ）

**避けたい髪色**: オレンジブラウン、ゴールド、明るいキャメル。黄ばんで見え、青み肌から浮く。`,
      },
      {
        title: 'オータム（秋）タイプに似合う髪色 5 選',
        content: `**特徴**: 黄みを強く含んだイエローオークル肌、ダークブラウン〜こげ茶の瞳、生まれつき赤褐色の髪。ディープ・黄み・マットの 3 要素が揃うタイプ。代表的な芸能人は杏さん、ヨンアさん、栗山千明さん、北川景子さん。

**推奨髪色 5 選**:

1. **チョコレートブラウン** — オータム王道。深みと落ち着き。フォーマルな印象にも合う。
2. **ハニーカラメル** — 暖かみと華やかさ。ハイライトで動きをつけると上品。
3. **テラコッタブラウン** — 個性派、肌の色気を引き立てる赤みブラウン。
4. **ダークオーバーン** — 深い赤褐色。シックで知的な印象、欧州貴族風。
5. **マロンブラウン** — 栗色の温かみ、秋冬コーディネートに最高にマッチ。

**美容師オーダーのコツ**:
- 「暖色寄り・深め・マット」を伝える
- 「黄み・赤み OK」と明示（オータムは黄み肌なので浮かない）
- ハイライトを入れる場合は「ゴールド系の細めハイライト」と指定

**避けたい髪色**: アッシュグレー、プラチナブロンド、寒色系ピンク。マットな肌から色が浮いて顔色を悪く見せる。`,
      },
      {
        title: 'ウィンター（冬）タイプに似合う髪色 5 選',
        content: `**特徴**: 青み寄りで透明感がありコントラストの強い肌、真っ黒〜ダークブラウンの瞳、生まれつき太くハリのある黒髪。コントラスト・青み・クリアの 3 要素が揃うタイプ。代表的な芸能人は小松菜奈さん、菜々緒さん、桐谷美玲さん、深田恭子さん。

**推奨髪色 5 選**:

1. **ジェットブラック** — ウィンター最強。生まれ持った黒髪を活かす。シャープで知的な印象。
2. **ダークアッシュ** — 黒に近いがアッシュ感ありで重くならない。クールな大人系。
3. **ブルーブラック** — 黒髪に青い艶めき。光に当たると神秘的。
4. **プラチナホワイト** — 強烈な個性派。ブリーチ複数回必要。海外風の代表。
5. **ワインレッド** — 深みのある赤、コントラスト肌に映える。

**美容師オーダーのコツ**:
- 「強くハッキリした色」を伝える
- 「黄み・くすみは NG」と明示
- 4 のプラチナはブリーチ 3-4 回が必要、ダメージを覚悟する

**避けたい髪色**: ベージュ、テラコッタ、オリーブ、マスタード系。ぼんやり見え、ウィンター本来のシャープさを台無しに。`,
      },
      {
        title: '自分のパーソナルカラーが分からない時の対処法',
        content: `「自分が春・夏・秋・冬のどれか分からない」のは最も多い悩みです。判断が難しい主な原因は:

- **複数シーズンの特徴が混在**するパターン（例: 肌は黄みだが髪は柔らかいなど）
- **照明・季節・日焼け**で見え方が変わる
- **自己診断の主観バイアス**（好みの色を「似合う」と思い込みやすい）

**最速の解決法は AI 写真診断ツールの活用です**。当サイトの **[似合う髪色診断 AI](/tools/hair-color-diagnosis)** は写真 1 枚で:

1. AI があなたのパーソナルカラーを判定（4 シーズン分類）
2. 似合う髪色を 5 候補提案（安心の定番・トレンド・個性派のバランス）
3. Gemini 2.5 Flash Image で **Before/After シミュレーション**を生成

**ログインで 3 回無料（全ツール共通・1 回 1 ポイント）**、写真は保存されません。実際の美容院に行く前のイメージトレーニングや、美容師さんへのオーダー時の参考画像として最適です。

より総合的に診断したい方は **[パーソナルカラー診断 AI](/tools/personal-color-analysis)** をご利用ください。髪色だけでなく服・口紅・アクセサリーまで含む 16 色のパレットを提案します。各シーズン詳細ガイドも参考に: [スプリング](/tools/personal-color-analysis/spring) / [サマー](/tools/personal-color-analysis/summer) / [オータム](/tools/personal-color-analysis/autumn) / [ウィンター](/tools/personal-color-analysis/winter)。

**美容師さんに依頼する場合**は「私はおそらく [シーズン名] です。[推奨髪色] のような色を希望します」と伝えると、プロが微調整して最適なカラーを作ってくれます。`,
      },
    ],
    faq: [
      { q: 'パーソナルカラーと似合う髪色の関係は何ですか？', a: 'パーソナルカラーは肌のアンダートーン（暖み／青み）・瞳・髪の質感・全体のコントラストから 4 シーズン（春・夏・秋・冬）に分類する手法です。各シーズンに「似合う色の世界」があり、髪色もその世界に属する色が肌の透明感を最大限に引き出します。例えば春タイプは「黄み × 明るい」髪色（ライトブラウン・ハニーゴールド）、冬タイプは「青み × 強い」髪色（ジェットブラック・ワインレッド）が映えます。' },
      { q: 'イエベ・ブルベの違いは？', a: 'イエベ（イエローベース）は黄み寄りの肌で春・秋タイプが該当、ブルベ（ブルーベース）は青み寄りの肌で夏・冬タイプが該当します。簡易判定は (1) ゴールドのアクセサリーが似合えばイエベ、シルバーが似合えばブルベ。(2) 手首の血管が緑がかればイエベ、青や紫ならブルベ。(3) 焼けるとすぐ赤くなるならブルベ、小麦色になるならイエベ。ただし精度は中程度なので、AI 写真診断や専門家によるドレーピング診断と組み合わせるのがおすすめ。' },
      { q: 'ブリーチが必要な髪色はどれですか？', a: '春タイプの「ストロベリーブロンド」、夏タイプの「ラベンダーアッシュ」「グレージュ」、冬タイプの「プラチナホワイト」はブリーチが必要（特にプラチナは 3-4 回）。一方、各シーズンの王道カラー（ライトブラウン・アッシュブラウン・チョコレートブラウン・ジェットブラック）はブリーチ不要です。ブリーチ回数が増えるほど髪のダメージは大きくなるため、ダメージケアと費用も考慮してください。' },
      { q: 'AI で似合う髪色を試せますか？', a: 'はい。当サイトの「似合う髪色診断 AI」では写真 1 枚で 4 シーズン判定 + 似合う髪色 5 候補 + Before/After シミュレーション画像を Gemini 2.5 Flash Image で自動生成します。ログインで 3 回無料（全ツール共通・1 回 1 ポイント）、写真は保存されません。実際の美容院予約前のイメージトレーニングに最適です。本格的なパーソナルカラー全体判定をしたい方は「パーソナルカラー診断 AI」も併用できます（ポイント共通）。' },
      { q: '美容師さんへのオーダー方法は？', a: '効果的なオーダー文の構造は (1) 自分のパーソナルカラー判定結果（例: ブルベ夏）、(2) 希望の髪色名（例: アッシュブラウン）、(3) ハイライトの有無、(4) ブリーチを希望するか、(5) ダメージ予算、の 5 点。AI 診断ツールの Before/After 画像を見せると意図がさらに正確に伝わります。「夏タイプなので青み寄りで黄ばまない色味、ブリーチなしでアッシュブラウン希望、ハイライトはお任せ」のようにシンプルに伝えるのが理想です。' },
      { q: '同じパーソナルカラーでもイメージが違うのは？', a: '4 シーズンの中でも「ライト・ブライト・ディープ・ソフト」などのサブタイプがあり（例: ライトスプリング、ブライトスプリング、ライトサマー、ディープオータム）、同じ春タイプでもライト寄りなら淡いライトブラウン、ブライト寄りならハッキリしたコーラルブラウンが映えます。AI 診断では最も近い 4 シーズンに分類しますが、より細かいタイプ判定は専門家の対面診断が確実です。' },
    ],
  },

  'gemini-prompt-collection': {
    sections: [
      {
        title: '画像モデルの名前 — Nano Banana 2.1 と Pro',
        content: `画像の書き方は [Nano Bananaのプロンプト](/guides/nano-banana-prompt-guide) が先です。このページは、文章作成と、用途別の例文の置き場です。2026年12月時点の公式の画像生成ガイドでは、呼び方が次のように分かれています。料金と回数は書きません。仕様は変わることがあります。

| 呼び方 | 公式の対応 |
|---|---|
| Nano Banana | レガシーの Gemini 2.5 Flash Image |
| Nano Banana Pro | Gemini 3 Pro Image。複雑な指示と文字に Thinking を使う、とガイドが書く |
| Nano Banana 2 | Gemini 3.1 Flash Image。2.1 への移行が案内されている |
| Nano Banana 2 Lite | Gemini 3.1 Flash Lite Image。複数参照や連続編集には最適化していない、とガイドが書く |
| Nano Banana 2.1 | gemini-nano-banana-2.1。2026年10月6日に安定版。出力は 1K、2K、4K |

日付、参照枚数、Thinking の段階、限界は、Nano Banana のページに公式の範囲でまとめています。このページのうしろの節に古い呼び方が残っていても、画像を出す日はそちらの表で読み替えてください。文章の型は、このページのまま使えます。`,
      },
      {
        title: '画像生成プロンプト集（Nano Banana 用）— 10 例文',
        content: `画像モデルの現在の名前と、残す点の書き方は [Nano Bananaのプロンプト](/guides/nano-banana-prompt-guide) です。ここから下は、用途別の例文です。説明文で書くのが基本です。Stable Diffusion 系のタグ羅列より、シーンを文章で描写する方が認識率が高くなります。どの公式ツールでイラストを出すかは [AIイラスト生成ツールの選び方](/guides/ai-illustration-generator-guide) です。Geminiで年賀状を作るときの作風別の文は [AI年賀状プロンプト](/guides/new-year-card-ai-prompt-guide) です。クリスマスの絵は [クリスマス・サンタコスのプロンプト](/guides/christmas-prompt-guide)、証明写真風の整え方は [証明写真のAIプロンプト](/guides/id-photo-ai-prompt-guide) です。自分の写真や自作キャラをフィギュア風にする文は [フィギュア化プロンプト](/guides/figure-ai-prompt-guide) です。同じオリジナルキャラの設定画を文章で頼むときは [キャラクターシートのプロンプト](/guides/character-sheet-prompt-guide) です。

**人物・キャラ系**:

1. \`A young Japanese woman with long black wavy hair, wearing a cream knit sweater, sitting by a window in autumn afternoon light, soft cinematic depth of field, photorealistic\`
2. \`A fantasy elf warrior with silver hair and emerald eyes, wearing leather armor with gold accents, standing in an ancient forest with sunbeams, digital art\`

**風景・スタイル系**:

3. \`A serene Japanese rural landscape in late autumn, rice fields with golden stalks, distant mountains with red maples, soft morning fog, Studio Ghibli style\`
4. \`A futuristic Tokyo cityscape at night, neon signs reflecting on wet streets, cyberpunk aesthetic, cinematic wide shot, blade runner inspired\`

**写真加工系**（既存写真の編集）— ユーザー画像をアップロードしてから:

5. \`Replace the background of the uploaded photo with a soft cream studio backdrop. Keep the person's identity, hair, clothing, and pose exactly. Photorealistic, natural lighting.\`
6. \`Change the hair color of the person in the uploaded photo to ash brown. Keep the person's face, eye shape, jawline, and skin tone exactly unchanged. Maintain natural hair texture and lighting consistency.\`
7. \`Convert the uploaded black and white photo to natural color, with realistic skin tones and period-accurate clothing colors for the 1950s. Preserve all facial features and composition exactly.\`

**ビジネス用途**:

8. \`A clean modern infographic showing 4 key benefits of cloud computing, with icons in pastel colors, minimalist style, suitable for a tech presentation slide\`

**マルチモーダル指示**（画像 + テキスト）:

9. \`Analyze the uploaded chart image and create a similar visualization but for the data: Q1 sales 120K, Q2 145K, Q3 168K, Q4 195K. Use the same color scheme.\`
10. \`Based on the uploaded floor plan, suggest 3 different interior design styles for the living room. Create a visualization for each style.\`

各プロンプトは **R1-R9 規則**（アップロード写真の参照表現・保持声明・出力規格指定）を守ることで成功率が大幅に上がります。詳細は当サイトの [/prompts/photo-edit](/prompts/photo-edit) で多数例を公開中。`,
      },
      {
        title: '文章作成プロンプト集 — ブログ・SEO・メール 10 例文',
        content: `Gemini は最大 1M トークンの長文対応が強み。ブログ記事・レポート・メール文面など長文生成に特に向いています。

**ブログ・SEO 系**:

1. **SEO ブログ記事生成**:
\`あなたはSEOに精通したライターです。以下のキーワードに対して、検索意図を考察したうえで、見出し構造（H2/H3）を提案してください。読者は[ターゲット]、トーンは[ですます調/常体]、文字数は[目安]字程度。\nキーワード: [入力]\n参考にすべき情報: [競合記事 URL 3 つ]\`

2. **記事リライト・改善提案**:
\`以下の記事を読み、SEO 観点（タイトル・H2/H3・内部リンク・冗長表現）と読みやすさ観点（文章のリズム・専門用語の解説）の両面から、具体的な改善点を 10 個リストアップしてください。\n記事: [本文貼り付け]\`

3. **メタディスクリプション生成**:
\`以下の記事タイトルと冒頭 500 字を読み、検索結果で CTR が高くなる魅力的なメタディスクリプションを 3 案、それぞれ 120-155 字で作成してください。\nタイトル: [入力]\n冒頭: [貼り付け]\`

**ビジネスメール系**:

4. **クライアント向け提案メール**:
\`以下の状況で、丁寧かつ簡潔なクライアント向けメール文面を日本語で作成してください。\n状況: [背景]\n依頼内容: [何を伝えるか]\nトーン: 信頼関係構築重視\n結びの一文: 次回ミーティングの提案を含める\`

5. **謝罪メール**:
\`[トラブル内容]について顧客への謝罪メールを作成してください。事実関係、原因、再発防止策、補償案の 4 構成で。誠実かつ過度に卑屈にならないトーン。\`

**長文系（Gemini Pro 推奨）**:

6. **議事録要約**: \`以下の 2 時間分のミーティング書き起こしを読み、(1) 決定事項、(2) アクションアイテム（担当者と期日）、(3) 未解決の論点、(4) 次回までの宿題、の 4 セクションで要約してください。\`

7. **競合分析レポート**: \`以下の 5 つの競合サイトの「ホームページ・料金ページ・特徴ページ」を読み、各社の (1) ターゲット顧客、(2) 価値訴求、(3) 価格帯、(4) 差別化ポイントを比較表にまとめてください。\`

**創作系**:

8. **小説プロット**: \`以下の設定で、5 章構成の短編小説プロットを作成してください。各章のタイトル、主要シーン 3 つ、登場人物の心理変化を簡潔に。\n設定: [入力]\nジャンル: [入力]\`

9. **キャッチコピー 10 案**: \`[商品名]の魅力を 1 行で伝えるキャッチコピーを 10 案、機能訴求 3 / 感情訴求 3 / ベネフィット訴求 3 / 比較訴求 1 のバランスで作成してください。\`

10. **企画書骨子**: \`以下のアイデアを起案者として企画書の骨子に展開してください。背景・課題・提案内容・期待効果・実行計画・予算感の 6 セクションで。\nアイデア: [入力]\`

**Gemini 特有のコツ**: 長文では \`---\` のセクション区切りや見出しを Markdown 形式で明示すると整形精度が上がります。`,
      },
      {
        title: 'AI 写真加工プロンプト集（Gemini 2.5 Flash Image）— 5 例文',
        content: `Gemini 2.5 Flash Image（Nano Banana）はアップロード写真への編集が ChatGPT 画像生成と並ぶ精度を持ちます。**R1-R9 規則**（対象明示・保持声明・出力規格・質感タグ・反向防呆）を守ると成功率が大幅に向上。

**1. 背景置換**:
\`Replace the background of the uploaded photo with a clean cream studio backdrop. Keep the person's identity, eye shape, nose, jawline, hair length, hair color, clothing color, clothing fit, and pose exactly as the source. No white halo around the subject and no color cast on the skin from the new background. Output at the original resolution, photorealistic and natural-looking.\`

**2. 髪色変更**:
\`Change the hair color of the person in the uploaded photo to ash brown (#8B7355). Preserve the person's identity, eye shape, nose, jawline, face proportions, clothing, makeup state, background, and pose exactly. Maintain natural hair texture, lighting consistency, and individual strand definition. Do not modify the facial structure. Output at the original resolution.\`

**3. 服装着せ替え**:
\`Replace the outfit of the person in the uploaded photo with a navy business suit, white blouse, and small pearl earrings. Lock identity, eye shape, nose, jawline, hair length, hair color, bangs, eyebrow shape, lip color, and pose exactly. Do not alter facial features or invent accessories. Do not regenerate the photo from scratch — only operate on the existing pixels. Output at the original resolution, photorealistic.\`

**4. 美肌レタッチ（年齢相応の自然さ）**:
\`Apply gentle, natural skin retouching to the uploaded photo. Reduce only obvious blemishes and even out skin tone slightly. Preserve identity, facial structure, freckles, moles, fine lines around the eyes, eyebrow shape, lip color (do not add lipstick), makeup state, hair, clothing, and background exactly. Do not over-smooth the skin and avoid any plastic-looking face.\`

**5. 白黒写真カラー化**:
\`Convert the uploaded black and white photo to natural color, with realistic, period-accurate skin tones, clothing colors appropriate for the 1950s era, and natural film grain preserved. Lock identity, pose, face proportions, clothing shape, hair shape, and grain texture exactly as the source. Do not regenerate the photo from scratch — only add color to existing pixels.\`

これらは**当サイトの [/prompts/photo-edit](/prompts/photo-edit) で多数の実例とサンプル画像を公開**しています。「自分の写真でやってみたい」方は当サイトの [パーソナルカラー診断 AI](/tools/personal-color-analysis) や [似合う髪色診断 AI](/tools/hair-color-diagnosis) で**ログインで 3 回無料（全ツール共通・1 回 1 ポイント）**ですぐに試せます。`,
      },
      {
        title: '学習・教育プロンプト集 — 10 例文',
        content: `Gemini の長文対応と多言語能力は学習用途で特に強みを発揮します。

1. **概念解説（初めて聞く人にも分かるように）**: \`「[難解な概念]」を初めて聞く人でも理解できる言葉で、200 字以内で説明してください。比喩を 1 つ含めてください。\`

2. **学習計画作成**: \`[目標、例: TOEIC 800 点]を 6 ヶ月で達成するための週単位学習計画を作成してください。現在のレベル: [入力]、平日の学習時間: [入力]時間。週ごとに目標、教材、テスト方法を明記。\`

3. **問題演習生成**: \`[科目・単元]について、難易度を「易・中・難」に分けて練習問題を各 5 問、合計 15 問作成してください。各問題に解説と関連知識を 100 字程度で添えてください。\`

4. **記憶術・ニーモニック**: \`「[暗記したい内容]」を覚えるためのニーモニック（語呂合わせ）を 3 案作成してください。日本語、できれば短くインパクトのあるもの。\`

5. **英語学習 — シャドーイング教材生成**: \`[トピック]について、ネイティブの自然な英語で 2 分間のモノローグを作成してください。難易度は [初級/中級/上級]、文法のポイントを 3 つ明示。\`

6. **語彙学習**: \`[英単語]の「コア意味 → 拡張意味 → 使用例文 3 つ → 類義語との違い → よくある誤用」を 1 セットで解説してください。\`

7. **論文・本の要約**: \`以下の論文（または本）の要約を、3 階層（30 字 / 200 字 / 1000 字）で作成してください。最も重要な発見や主張を強調してください。\n[本文または PDF アップロード]\`

8. **議論の練習**: \`「[論争のあるトピック]」について、賛成と反対のそれぞれの立場から最強の論拠を 5 つずつ提示してください。エビデンスや具体例を必ず含めてください。\`

9. **コード学習・デバッグ**: \`以下のコードを行ごとに解説してください。初心者が理解できるよう、各行で何が起きているかを説明し、潜在的なバグや改善点も指摘してください。\n[コード貼り付け]\`

10. **試験準備 — 想定質問生成**: \`[試験名]の過去問の傾向を踏まえて、出題されそうな問題を 20 問作成してください。各問題に難易度、出題頻度、解答のコツを添えてください。\``,
      },
      {
        title: '仕事効率化プロンプト集 — 議事録・要約・スケジュール 10 例文',
        content: `**1. 議事録自動整形**:
\`以下のミーティング書き起こしから議事録を作成してください。フォーマット: (1) 日時・参加者、(2) アジェンダ、(3) 決定事項、(4) アクションアイテム（担当者・期日）、(5) 次回までの宿題。\n[書き起こし貼り付け]\`

**2. 長文書類要約**:
\`以下の 50 ページの PDF を、エグゼクティブサマリー（500 字）、主要発見 5 つ、推奨アクション 3 つの構造で要約してください。\n[PDF アップロード]\`

**3. データ分析結果の解釈**:
\`以下の表データを分析し、(1) 主要トレンド、(2) 異常値、(3) ビジネスへの示唆、(4) さらに調査すべき点を整理してください。\n[CSV データ貼り付け]\`

**4. プレゼン構成**:
\`[テーマ]について 15 分のプレゼンの構成を作ってください。スライド 10 枚、各スライドのタイトル・要点 3 つ・話す時間配分を明記。\`

**5. 企画書作成**:
\`以下の企画アイデアを A4 1 枚にまとめてください。背景・課題・解決策・期待効果・KPI・予算感・スケジュールの 7 セクション。\n[アイデア入力]\`

**6. 顧客対応テンプレート**:
\`[よくある問い合わせ内容]に対する顧客対応テンプレートを 3 パターン（標準・丁寧・くだけた）作成してください。各 200 字程度。\`

**7. メール文面生成**:
\`[相手・目的・伝えたい要点 3 つ]を踏まえて、ビジネスメールを作成してください。タイトル含む。トーンは [指定]。\`

**8. スケジュール調整**:
\`以下の参加者リストとそれぞれの空き時間から、全員が参加できる時間帯を 3 つ提案してください。最初の選択肢を本命としてください。\n参加者: [入力]\`

**9. KPI レポート骨子**:
\`[期間]の [事業] KPI レポートの骨子を作ってください。データを入れる枠だけ用意、(1) 売上、(2) 新規顧客、(3) リピート率、(4) 解約率、(5) ROI の 5 指標に対して目標・実績・前期比・分析の 4 列表を作成。\`

**10. プロジェクト振り返り（KPT 形式）**:
\`以下のプロジェクト概要から KPT（Keep / Problem / Try）形式で振り返りをまとめてください。各カテゴリ 3-5 点ずつ、具体的なアクションに繋がる形で。\n[プロジェクト概要]\`

**Gemini を使いこなすコツ**: 仕事系プロンプトは **Markdown 形式の出力指定**（「以下の Markdown 形式で出力してください: ## [見出し]\\n- [リスト項目]」）と、**例示（Few-Shot）**（「以下の例にならって作成してください: [例 1] [例 2]」）を組み合わせると精度が劇的に上がります。`,
      },
      {
        title: '✨ 関連プロンプト集 — Gemini 実例',
        content: `本ガイドの Gemini 2.5 Flash Image（Nano Banana）プロンプト技法を使った写真加工・編集サンプル集。アップロード写真でそのまま使える。

- [参照画像から服装移植 - 着せ替え](/prompt/outfit-swap-reference-image)
- [髪色シミュレーション AI](/prompt/hair-color-natural-simulation)
- [結婚式白無垢に着せ替え](/prompt/wedding-shiromuku-japanese)
- [自然な美肌レタッチ](/prompt/natural-skin-retouching-gentle)
- [背景置換 スタジオ風](/prompt/background-replace-studio-neutral)
- [AI 写真自動補正](/prompt/photo-auto-enhance-vivid)
- [髪型バリエーション 9 マスグリッド](/prompt/hairstyle-grid-9-variations)

→ [Gemini 全プロンプト集](/tools/gemini)`,
      },
    ],
    faq: [
      { q: 'Gemini プロンプトの書き方は ChatGPT と違いますか？', a: '基本テクニック（具体性・ロール設定・例示・出力フォーマット指定）は ChatGPT・Claude と共通です。ただし Gemini 特有のコツとして (1) 長文の Markdown 整形が得意なので「Markdown 形式で出力」を明示、(2) マルチモーダル（画像+テキスト同時入力）に強いので画像と質問を組み合わせるプロンプトを使う、(3) 最大 1M トークン対応なので長大な PDF や複数文書を一度に渡せる、の 3 点を意識すると Gemini の強みを引き出せます。' },
      { q: 'Gemini の Flash と Pro の違いは？', a: '文章のモデル名は版で変わります。2026年12月時点の画像では、Nano Banana Pro が Gemini 3 Pro Image、Nano Banana 2.1 が gemini-nano-banana-2.1 です。速度の倍率と料金は書きません。画像の書き方は Nano Bananaのプロンプトガイドを先に読んでください。' },
      { q: 'Nano Banana とは？', a: '2026年12月時点の公式では、レガシーの Nano Banana が Gemini 2.5 Flash Image、現行の更新が Nano Banana 2.1 です。名前の表、参照枚数、文字が崩れるときの直し方は Nano Bananaのプロンプトガイドにまとめています。' },
      { q: 'ChatGPT のプロンプトを Gemini にそのまま使えますか？', a: '基本的に使えますが、最大限の精度を引き出したい場合は微調整がおすすめ。ChatGPT 用プロンプトの「You are...」ロール設定はそのまま機能しますが、Gemini ではより自然な日本語の指示（「あなたは…の専門家です」）と Markdown 出力指定の組み合わせがベスト。Claude 用の XML タグ（\`<context>\` \`<task>\`）は Gemini では効果が薄く、代わりに Markdown 見出しで構造化するのが効率的です。' },
      { q: 'Gemini プロンプトの料金は？', a: '料金と回数は公式の料金ページと各アプリの表示が変わるので、このページには金額を書きません。書き方だけを扱います。' },
      { q: 'Gemini と Stable Diffusion / Midjourney の使い分けは？', a: '画像のモデル名は Nano Bananaのプロンプトガイドが2026年12月時点の公式名でまとめています。Gemini 側は説明文で残す点を先に書きます。Stable Diffusion はタグと負向と ControlNet で細かく制御します。Midjourney は文の末尾のパラメータで版と比率を指定します。用途で分けてください。' },
    ],
  },

  'ai-coloring-page-prompt': {
    sections: [
      {
        title: 'AI で塗り絵を作るとは — Stable Diffusion / DALL-E / Midjourney で線画ぬりえを無料生成',
        content: `**AI 塗り絵プロンプト**とは、Stable Diffusion・DALL-E 3・Midjourney などの AI 画像生成ツールに「黒い線だけで描かれた白黒の塗り絵（線画）」を出力させる呪文（指示文）のことです。市販の塗り絵本やフリー素材サイトと違い、**好きなテーマ・好きな難易度で無料でオリジナル塗り絵を作成**でき、印刷してそのまま塗り絵として使えます。

**こんな人におすすめ**:

- 自宅で簡単な線画の塗り絵を作りたい人
- 大人の塗り絵（コロリアージュ）で癒し・脳トレを楽しみたい方
- 高齢者介護・リハビリの現場でレクリエーション素材を必要としているスタッフ
- 線画を出発点にデジタル彩色（クリスタ・Procreate）を学びたいイラスト学習者

**AI 塗り絵の最大のメリット**は (1) **無料**（API 無料枠 + Stable Diffusion ローカル実行）、(2) **オリジナル**（市販品にない自由なテーマ）、(3) **難易度調整**（thick outline で簡単 / fine detail で本格）。一方デメリットは (a) 著作権リスクのあるキャラ（ポケモン・ディズニーなど）の生成は推奨されず、(b) 印刷向け解像度設定（300 DPI / A4 サイズ）に少しコツが必要な点です。本ガイドではこの 2 点を含め、すぐ使えるテンプレートと注意点を実例つきで解説します。線の太さや、色を塗る前の線画全般は [線画のプロンプト](/guides/line-art-prompt-guide) です。このページは、塗り絵として印刷する線を担当します。`,
      },
      {
        title: '塗り絵プロンプトの基本テンプレート — どのツールでもこの型',
        content: `Stable Diffusion / DALL-E / Midjourney すべてで共通の「塗り絵専用プロンプト」の基本構造です。コピペして \`[subject]\` の部分だけ書き換えれば、即使えます。

**ベーステンプレート（英語推奨 — 日本語より精度が高い）**:

\`\`\`
black and white coloring page of [subject], clean line art, printable, thick outline, simple composition, white background, no shading, no grayscale, suitable for [audience]
\`\`\`

**Negative prompt（除外指定）**:

\`\`\`
color, grayscale, shadow, gradient, realistic photo, complex background, text, watermark, logo, copyrighted character, anime character, mascot
\`\`\`

**重要キーワード解説**:

- \`black and white coloring page\` — 塗り絵であることを明示。これがないと普通のイラストになる
- \`clean line art\` — はっきりした線、塗り絵に必須
- \`thick outline\` — 太い線（線を太く読みやすくするとき）。本格派は \`fine detail line art\` に置換
- \`no shading, no grayscale\` — 灰色の陰影を排除（塗り絵では塗る人が陰影を付けるので不要）
- \`white background\` — 余計な背景を排除し、印刷向けに最適化
- \`suitable for [audience]\` — \`adults\` / \`seniors\` / \`beginners\` で対象を明示

**具体例**:

\`\`\`
black and white coloring page of beautiful cherry blossoms in a Japanese garden, clean line art, printable, thick outline, simple composition, white background, no shading, no grayscale, suitable for adults
\`\`\`

この型に当てはめれば、花・動物・風景・マンダラ・幾何学模様など何でも塗り絵化できます。`,
      },
      {
        title: 'テーマ別プロンプト例 30 — 大人向け・簡単な線画・高齢者向け',
        content: `**大人向け塗り絵（コロリアージュ・治癒系）— 細かい線で集中力 UP**:

1. \`black and white coloring page of intricate mandala pattern with floral motifs, fine line art, printable, complex symmetry, white background, no shading, suitable for adults\`
2. \`black and white coloring page of detailed botanical illustration of roses and leaves, fine line art, printable, vintage style, white background, no shading, suitable for adults\`
3. \`black and white coloring page of a serene Japanese zen garden with stones and bamboo, clean line art, printable, simple composition, white background, no shading, suitable for adults\`
4. \`black and white coloring page of art nouveau style peacock with elaborate feathers, fine line art, printable, decorative pattern, white background, no shading, suitable for adults\`
5. \`black and white coloring page of forest animals — deer, owl, fox — in a magical woodland, clean line art, printable, whimsical, white background, no shading, suitable for adults\`

**簡単な線画 — 太い線・シンプル**:

6. \`black and white coloring page of a friendly cartoon dinosaur in a jungle, clean line art, printable, thick outline, simple composition, white background, no shading, simple line art for a general audience\`
7. \`black and white coloring page of cute sea animals — fish, octopus, turtle, starfish — in the ocean, clean line art, printable, thick outline, white background, no shading, simple line art for a general audience\`
8. \`black and white coloring page of a shinkansen bullet train on a track with mountains, clean line art, printable, thick outline, white background, no shading, simple line art for a general audience\`
9. \`black and white coloring page of various fruits — apple, banana, strawberry, grape — on a table, clean line art, printable, thick outline, white background, no shading, simple line art for a general audience\`
10. \`black and white coloring page of seasonal events — Christmas tree with presents — clean line art, printable, thick outline, white background, no shading, simple line art for a general audience\`

**高齢者向け塗り絵 — 大きな線・見やすい構図**:

11. \`black and white coloring page of large simple flowers — sunflower, tulip, daisy — with thick outlines, clean line art, printable, very simple composition, white background, no shading, suitable for seniors\`
12. \`black and white coloring page of Showa era Japanese countryside landscape with thatched roof house, clean line art, printable, thick outline, white background, no shading, suitable for seniors\`
13. \`black and white coloring page of seasonal Japanese flowers — sakura in spring, hydrangea in summer — with very thick outline, clean line art, printable, white background, no shading, suitable for seniors\`
14. \`black and white coloring page of large simple animal — cat, dog, rabbit — with thick outline, clean line art, printable, very simple composition, white background, no shading, suitable for seniors\`
15. \`black and white coloring page of traditional Japanese pattern with bold thick lines for nursing care recreation, clean line art, printable, very simple, white background, no shading, suitable for seniors\`

**マンダラ・幾何学模様**:

16. \`black and white coloring page of geometric mandala with concentric circles and lotus petals, fine line art, printable, perfect symmetry, white background, no shading\`
17. \`black and white coloring page of Scandinavian folk pattern, clean line art, printable, decorative tiles, white background, no shading\`

**花・植物専門**:

18. \`black and white coloring page of cherry blossom branch with petals falling, clean line art, printable, Japanese style, white background, no shading\`
19. \`black and white coloring page of rose bouquet with leaves and ribbon, fine line art, printable, vintage style, white background, no shading\`
20. \`black and white coloring page of botanical line art of various herbs and plants, fine line art, printable, scientific illustration style, white background, no shading\`

**動物専門**:

21. \`black and white coloring page of woodland animals in a meadow, clean line art, printable, white background, no shading\`
22. \`black and white coloring page of cat sitting by a window, clean line art, printable, cozy scene, white background, no shading\`

**風景・建物**:

23. \`black and white coloring page of European old town street with cafe and lamp post, clean line art, printable, white background, no shading\`
24. \`black and white coloring page of Mt. Fuji with cherry trees in foreground, clean line art, printable, Japanese landscape, white background, no shading\`

**乗り物・機械（簡単な線画）**:

25. \`black and white coloring page of various vehicles — car, bus, truck, ambulance — on a road, clean line art, printable, thick outline, white background, no shading, simple line art for a general audience\`

**昆虫・自然**:

26. \`black and white coloring page of butterflies and dragonflies in a garden, clean line art, printable, white background, no shading\`

**ケーキ・スイーツ**:

27. \`black and white coloring page of decorated cakes, donuts, macarons on a stand, clean line art, printable, white background, no shading\`

**カフェ風イラスト**:

28. \`black and white coloring page of cozy cafe interior with coffee cup and pastries, clean line art, printable, white background, no shading, suitable for adults\`

**初心者向け超シンプル**:

29. \`black and white coloring page of single large flower with very thick outline, simple geometric petals, printable, white background, no shading, suitable for beginners\`

**印刷専用最終形**:

30. \`black and white coloring page of [your subject], clean line art, A4 portrait orientation, 300 DPI quality, thick outline, simple composition, white background, no shading, no grayscale, suitable for printing\``,
      },
      {
        title: 'Stable Diffusion・DALL-E・Midjourney — ツール別の使い分け',
        content: `塗り絵プロンプトはどの AI 画像生成ツールでも基本構造は同じですが、**それぞれ得意な領域が異なる**ため、用途に応じた使い分けが効率的です。

**Stable Diffusion**（[/tools/stable-diffusion](/tools/stable-diffusion)）—**推奨度: ★★★**:

- **メリット**: ローカル実行で完全無料、無制限生成、Negative prompt の効きが強い（\`color\` \`grayscale\` を確実に除外）
- **デメリット**: セットアップが必要、GPU が必要
- **おすすめモデル**: \`Anything V5\` \`Counterfeit\` などのアニメ系、\`Realistic Vision\` などのリアル系。**塗り絵 LoRA**（Coloring Book LoRA, Line Art LoRA）を追加すると精度が劇的に向上
- **設定**: Sampler は \`DPM++ 2M Karras\`、Steps 25-30、CFG Scale 7-9 が標準

**DALL-E 3**（[/tools/dall-e](/tools/dall-e)）— **推奨度: ★★★**:

- **メリット**: ChatGPT Plus / Bing Image Creator で簡単アクセス、自然文プロンプトの理解が最高クラス、線がきれい
- **デメリット**: 1 日の生成枚数制限、Negative prompt がない（プロンプトに「no shading」と明示）
- **使い方**: ChatGPT Plus に上記テンプレートをそのまま投げるだけ。「もう少し線を太く」のような追加指示も自然文で OK

**Midjourney**（[/tools/midjourney](/tools/midjourney)）— **推奨度: ★★**:

- **メリット**: アート性・スタイル統一が突出、コロリアージュ風の繊細な線画が美しい
- **デメリット**: 有料（月 $10〜）、Discord 経由、「黒線のみ」を守らない傾向あり
- **使い方**: プロンプト末尾に \`--no color, shading, grayscale --ar 4:3\` を追加。バージョンは \`--v 6\` 推奨

**Gemini 2.5 Flash Image（Nano Banana）**（[/tools/gemini](/tools/gemini)）— **推奨度: ★**:

- 2026 年 5 月時点で塗り絵専用には**最適化されていない**。線画よりも自然なイラスト寄り出力になる傾向あり。既存写真からの線画変換（写真→塗り絵）には使えるが、ゼロから生成する用途では SD / DALL-E が優位

**おすすめの使い分け**:

| 用途 | 第一選択 | 第二選択 |
|---|---|---|
| 大量生成・無制限 | Stable Diffusion | — |
| 簡単に試したい | DALL-E 3 | Stable Diffusion |
| 芸術性重視 | Midjourney | Stable Diffusion |
| 写真→線画変換 | Gemini | Stable Diffusion (img2img) |`,
      },
      {
        title: '印刷向け解像度・サイズ設定 — A4 で綺麗に印刷するコツ',
        content: `AI で生成した塗り絵を**家庭用プリンタで A4 印刷**するには、解像度とアスペクト比の指定が重要です。

**推奨設定**:

- **解像度**: 300 DPI（家庭用プリンタの標準）→ A4 サイズなら 2480×3508 px
- **アスペクト比**: A4 縦は 1:1.414（≈ 7:10）→ Stable Diffusion で \`768×1024\` または \`1024×1448\` で生成し、印刷時に A4 にフィット
- **ファイル形式**: PNG（無圧縮、線がジャギらない）。JPG は圧縮ノイズで線が乱れるので非推奨

**Stable Diffusion での A4 設定**:

1. Width: 768、Height: 1024 で生成（縦長 A4 比率に近い）
2. Hires.fix で 1.5x にアップスケール → 1152×1536
3. 出力 PNG を Photoshop / GIMP / [Squoosh](https://squoosh.app/) で 2480×3508 にリサイズ（Bicubic Sharper）
4. プリンタ印刷時に「フチなし印刷」「用紙: 普通紙 A4 縦」を選択

**DALL-E 3 での A4 設定**:

DALL-E 3 は \`1024×1792\` 縦長で生成可。これをそのままダウンロード → A4 にリサイズ印刷で十分綺麗。プロンプトに \`A4 portrait orientation, 300 DPI quality\` を明記すれば、自然と縦長レイアウトを選んでくれます。

**Midjourney での A4 設定**:

プロンプト末尾に \`--ar 7:10 --quality 2\` を追加。これで A4 比率の高品質画像が生成されます。

**家庭用プリンタの設定（重要）**:

- 用紙設定: 「**マット紙**」または「**スーパーファイン紙**」が塗り絵向け。普通のコピー用紙でも可だが、塗料が滲みやすい
- 印刷品質: 「**高品質**」モード（インクは増えるが線がはっきり）
- カラー設定: 「**モノクロ印刷**」（カラーインク節約）

**コンビニ印刷の場合**:

セブンイレブン / ローソンのマルチコピー機で 1 枚 20 円。PNG をネットプリント / プリントスマッシュで送信 → コンビニで番号入力で印刷。家庭用プリンタより線が綺麗に出るので、清書版はコンビニ印刷がおすすめ。`,
      },
      {
        title: '著作権の注意 — 既存キャラクター・IP を生成してはいけない理由',
        content: `**重要**: AI 塗り絵プロンプトを作るとき、**実在する商業キャラクター（ポケモン、ディズニー、サンリオ、鬼滅の刃、ドラえもん、アンパンマン、プリキュアなど）の名前を含めるのは推奨されません**。

**理由**:

1. **著作権法違反のリスク**: AI が生成した画像でも、識別可能な既存キャラを描いていれば翻案権侵害になり得ます。個人の私的利用（自宅で塗るだけ）はグレーゾーンですが、**ネット公開・販売は明確に NG**
2. **AI ツール側の利用規約違反**: OpenAI（DALL-E）・Midjourney・主要 Stable Diffusion サービスの多くが「既存キャラの模倣」を禁止または非推奨
3. **品質も低い**: そもそも AI モデルはキャラ名を渡しても精度が低く（似ているけど違う）、塗り絵として完成度が低い結果になりがち

**安全な代替手段**:

| やりたいこと | NG プロンプト | OK プロンプト |
|---|---|---|
| かわいいモンスター | \`cute pokemon style monster\` | \`cute fantasy creature with big eyes and small wings\` |
| 魔法使いの衣装 | \`adult woman in an original magical costume, long dress\` | \`original adult woman with a star wand, long dress, and ribbons\` |
| ロボットヒーロー | \`gundam style robot\` | \`futuristic mecha warrior with armor plates\` |
| 動物キャラ | \`mickey mouse style mouse\` | \`friendly cartoon mouse with round ears\` |

**著作権リスクのない安全テーマ**:

- 自然（花・植物・風景・天気）
- 動物（実在する動物の一般的描写）
- 食べ物（果物・スイーツ・料理）
- 幾何学模様（マンダラ・タイル・パターン）
- 季節イベント（クリスマスツリー・桜・紅葉）
- オリジナルキャラ（「赤毛の大人」「翼のある妖精」など特徴を自分で組む）

**法的グレーの避け方**: 「〇〇風」「〇〇 inspired」も避けるのが無難。完全オリジナルの特徴（色・髪型・服装）を自分で組み立てて Negative Prompt に \`copyrighted character, anime character\` を入れれば安心です。

**当サイトの方針**: Prompta では IP 関連キーワード（ポケモン / ディズニー / 鬼滅 等）を含むプロンプトの収録はしていません。代わりに上記の「安全な代替テーマ」のプロンプトを継続的に拡充しています。`,
      },
      {
        title: '✨ 関連プロンプト集 — 即印刷できる塗り絵サンプル',
        content: `本ガイドのテンプレートで実際に生成した塗り絵プロンプトです。簡単な線画・大人向け・高齢者向け・季節物まで。コピペで A4 印刷可。

- [マンダラ花柄 大人の塗り絵](/prompt/mandala-floral-coloring-page-adults)
- [薔薇の花束 大人の塗り絵](/prompt/rose-bouquet-coloring-page-adults)
- [かわいい恐竜の塗り絵](/prompt/cute-dinosaur-coloring-page-kids)
- [海の生き物の塗り絵](/prompt/sea-animals-coloring-page-kids)
- [大きな花 高齢者向け塗り絵](/prompt/large-flowers-coloring-page-seniors)
- [桜と禅の塗り絵プロンプト](/prompt/cherry-blossom-zen-coloring-page)

→ [全てのクリエイティブ系プロンプト](/prompts/creative)`,
      },
    ],
    faq: [
      { q: 'AI 塗り絵は本当に無料で作れますか？', a: 'はい。Stable Diffusion はローカル PC で実行すれば完全無料（電気代のみ）、生成枚数も無制限。DALL-E 3 は ChatGPT Plus（月 $20）または Bing Image Creator（無料、1 日数十枚）で使えます。Midjourney のみ月 $10〜の有料サブスクが必要。**初心者には Bing Image Creator（DALL-E 3 ベース、無料）が最もハードル低い**です。当ガイドのテンプレートはどのツールでも共通で使えます。' },
      { q: 'AI 塗り絵プロンプトを日本語で書いても大丈夫ですか？', a: '基本的に**英語推奨**です。Stable Diffusion / DALL-E / Midjourney のいずれも英語データで学習されているため、英語プロンプトの方が精度が高くなります。本ガイドのテンプレートは英語ですが、コピペするだけで使えるので英語が苦手でも問題ありません。どうしても日本語で書きたい場合は ChatGPT に「以下の塗り絵を作りたいので英語プロンプトに翻訳して: [日本語の内容]」と頼むのが最速です。' },
      { q: '生成した塗り絵は商用利用できますか？', a: 'ツールによります。**Stable Diffusion**（オープンソース）は生成物の権利が制限なく利用者に帰属し商用利用 OK。**DALL-E 3**（OpenAI）は ChatGPT Plus / API ユーザーには商用利用権が付与されています（規約要確認）。**Midjourney** は有料プラン（$10〜）で商用利用権付き、無料トライアルでは商用 NG。ただし**既存キャラ（ポケモン等）を含む生成物は商用 NG**。安全テーマ（花・動物・幾何学）+ オリジナルキャラのみが商用安全です。' },
      { q: '家族で塗り絵を作るとき、どのツールが安全ですか？', a: '**Bing Image Creator**（DALL-E 3 ベース、無料）が最も安全です。OpenAI の Safety Filter が強く、不適切な内容を弾いてくれます。Stable Diffusion ローカル版はフィルタなしで何でも生成できるため、共有の場では避けたほうが無難。Midjourney は Discord 経由でパブリック投稿される（プライベートプラン以外）ため、画面を共有するときは注意が必要です。本ガイドのテンプレートをそのまま Bing Image Creator に貼り付ければ、安全に塗り絵が量産できます。' },
      { q: '高齢者介護のレクリエーション素材として使えますか？', a: 'はい、まさに最適な用途です。本ガイドのテンプレートで \`suitable for seniors\` \`very thick outline\` \`very simple composition\` を含めれば、高齢者向けに見やすく塗りやすい塗り絵が生成できます。**昭和風の風景**（懐かしさが認知症介護で有効）、**季節の花**（春は桜、夏はあじさい、秋は紅葉、冬は梅）、**簡単な動物**（猫・犬・うさぎ）など、回想法と組み合わせると効果的。介護施設での集団レクリエーションなら、テーマを月替わりで AI 生成しておくと素材費 0 円で済みます。' },
      { q: '線画の太さや細かさをどう調整すればいいですか？', a: '**太さ**は \`thick outline\`（太い、線を太くしたいとき）/ \`medium outline\`（中、一般向け）/ \`fine line art\`（細い、本格コロリアージュ向け）の 3 段階で指定。**細かさ**（線の密度）は \`simple composition\` / \`moderate detail\` / \`intricate detail\` で調整。例: 高齢者向けなら \`thick outline + very simple composition\`、コロリアージュ大人向けなら \`fine line art + intricate detail\`。失敗例として \`thick outline + intricate detail\` の組み合わせは線が潰れてしまうので避けてください。Stable Diffusion で更に細かく調整するなら CFG Scale を 9-11 に上げて指示を強く反映させる手も有効です。' },
    ],
  },

  'height-difference-pair-prompt': {
    sections: [
      {
        title: '身長差プロンプト作り方 — 2 人以上のキャラを描く時の必須スキル',
        content: `**身長差プロンプト**（別名: **体格差プロンプト** / **体型差プロンプト**）とは、Stable Diffusion・Midjourney・DALL-E などの AI 画像生成ツールで「**身長や体格の異なる 2 人以上のキャラクターを同じ画面に描く**」ための呪文（指示文）です。一人の身長をどう指定するかは <a href="/guides/height-prompt-guide" class="text-sky-600 hover:underline">身長のプロンプト</a> です。

日本語では「**身長差**」「**体格差**」「**体型差**」の 3 語がほぼ同じ意味で使われており（厳密な使い分けは [FAQ](#faq) 参照）、本ガイドはこの 3 語すべてに対応します。

BL カップル、百合カップル、男女恋人、兄妹、親子、先輩×後輩、ファンタジー RPG パーティ、VTuber コラボイラスト — 推しキャラ同士の **ペア立ち絵** や **二人並びイラスト** を生成したい時、ほぼ必ず必要になるテクニックです。

**こんな人におすすめ**:

- 推しカップルのファンアートを AI で描きたい
- オリキャラ (OC) ペアの設定資料を作りたい
- 同人イラスト・コミッション参考画像を量産したい
- TRPG キャラの関係性ビジュアルを作りたい
- VTuber コラボの並び絵を生成したい

**本ガイドで扱う 14 シチュエーション**: BL カップル / 百合カップル / 男女カップル / 兄妹 / 親子 / 先輩後輩 / ファンタジー（騎士×魔法使い）/ RPG パーティ（戦士×ヒーラー）/ ビジネス同僚 / VTuber アイドル / 壁ドン構図 / ハグシーン / メカ×パイロット / 3 人組グループ。

実例は <a href="/tag/身長差" class="text-sky-600 hover:underline">/tag/身長差</a> に 15 件公開、すべてサンプル画像つきです。

**📏 すぐ作りたい場合**: <a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> で、身長・関係性・ポーズを選ぶだけで Stable Diffusion / Midjourney / ChatGPT 画像生成向けの英語プロンプトを無料作成できます。並びのシルエットは <a href="/tools/height-difference-maker/simulate" class="text-sky-600 hover:underline">身長差シミュレーター</a> で確認できます。体格差ツールとしても使え、ネガティブプロンプトも自動生成します。一人のキャラを低く/高く見せたいとき → <a href="/guides/short-height-petite-prompt" class="text-sky-600 hover:underline">低身長・小柄プロンプト</a> / <a href="/guides/tall-height-prompt-guide" class="text-sky-600 hover:underline">高身長プロンプト</a>。一人だけを大人の低身長・小柄にする書き方は <a href="/guides/short-height-petite-prompt" class="text-sky-600 hover:underline">低身長・小柄プロンプト</a> です。指を絡める歩き方は <a href="/guides/hand-holding-prompt-guide" class="text-sky-600 hover:underline">恋人つなぎ・手をつなぐプロンプト</a> です。このページは頭の高さです。`,
      },
      {
        title: '身長差プロンプト作り方 — 身長差メーカーで推しとの身長差を作る',
        content: `検索で増えている **「身長差プロンプト作り方」「身長差プロンプトやり方」「身長差メーカー」「体格差ツール」「推しとの身長差 AI」** の意図は、長い解説を読むより「自分のキャラ設定ですぐプロンプトを作りたい」というものです。

Prompta の <a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> では、以下を選ぶだけでコピペ用の英語プロンプトを生成できます。

| 入力 | 例 | プロンプトに入る要素 |
|---|---|---|
| モード | 身長差 / 体格差 / 逆身長差 / 3人構図 | height difference, body size difference, reverse height difference |
| 身長 | 188cm × 158cm | around 188cm, around 158cm |
| 関係性 | 推しカップル / BL / 百合 / 先輩後輩 | relationship context |
| ポーズ | 見上げる / ハグ / 壁ドン / 並び立ち | looking up, embracing, kabe-don, side by side |
| 画風 | anime / photorealistic / fantasy | style and rendering direction |

**Stable Diffusion 向け**には、\`(height difference:1.35)\` のような重み付けと、\`same height, equal height, identical body proportions\` を含むネガティブプロンプトを同時に出力します。

**Midjourney 向け**には、重み付け記法を外して \`--ar 9:16 --v 6 --style raw\` を付けた文章寄りプロンプトに変換します。

**ChatGPT 画像生成向け**には、日本語で考えたキャラ設定を自然な英語指示に変換し、「片方が明らかに高い」「全身構図で差が見える」ことを明示します。

まず生成器でベースを作り、うまく出ない場合だけ本ガイドの各セクションで \`ControlNet\`、\`ネガティブプロンプト\`、\`ポーズ別構図\` を調整するのが最短ルートです。`,
      },
      {
        title: '検索意図別：身長差プロンプトとは / 作り方 / メーカー / ChatGPT',
        content: `身長差まわりの検索は、同じように見えて目的が少しずつ違います。目的に合わせて読む場所を分けると、すぐ使えるプロンプトにたどり着きやすくなります。

| 検索キーワード | 知りたいこと | まず見る場所 |
|---|---|---|
| 身長差プロンプトとは | 何を書くと身長差が出るのか | このページの基本構造 |
| 身長差プロンプト作り方 / やり方 | 失敗しない書き方とコピペ例 | シチュエーション別テンプレ |
| 身長差メーカー | 自分のキャラ設定ですぐ作りたい | <a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> |
| 推しとの身長差 AI | 推しカップル・OC ペアを作りたい | <a href="/guides/oshi-height-difference-ai-guide" class="text-sky-600 hover:underline">推しとの身長差 AI ガイド</a> |
| ChatGPT 身長差プロンプト | ChatGPT画像生成 / DALL-E で自然文にしたい | 本ページの ChatGPT 例文 |
| 体格差ツール / 体格差プロンプト | 肩幅・筋肉量・横幅の差を出したい | <a href="/guides/body-size-difference-prompt-guide" class="text-sky-600 hover:underline">体格差プロンプト集</a> |

結論だけ言うと、**すぐ作るなら身長差メーカー、安定させるならこのガイド、推し設定を入れるなら推しとの身長差 AI ガイド**という使い分けです。`,
      },
      {
        title: 'なぜ身長差を AI に明示しないと描けないのか — モデルのデフォルト挙動',
        content: `Stable Diffusion / Midjourney / DALL-E に「**男女のカップルを描いて**」とだけ指示すると、ほとんどの場合**身長は同じ程度に揃えられて**しまいます。これは AI モデルが学習データの平均的な人物比例を覚えており、特に指定しないとそこに収束する性質があるためです。

**身長差を描かせるには、最低でも以下の 3 要素を明示する必要があります**:

1. **人数指定**: \`2women, adult, mature female\` / \`2men, adult, mature male\` / \`1man and 1woman, adult\` など danbooru タグスタイルで明示
2. **身長差そのもの**: \`height difference\` / \`tall and short\` / \`size difference\` を **重み付け 1.3-1.4 で強調**
3. **具体的な高さ表現**: \`tall man around 188cm\` / \`petite woman about 158cm\` のように **数値や形容詞**で各キャラを定量化

**基本テンプレート**（コピペ用）:

\`\`\`
{tall character description}, around 185cm,
{short character description}, around 155cm,
(height difference:1.3), 2 people standing together,
full body shot, sharp focus, (masterpiece:1.2), (best quality:1.4)
\`\`\`

**ネガティブプロンプト推奨**:

\`\`\`
same height, same size, equal height, identical body proportions
\`\`\`

このネガティブを入れるだけで、身長差崩壊率が大幅に下がります。`,
      },
      {
        title: '身長差プロンプトを構成する 6 つの要素',
        content: `効果的な身長差プロンプトは以下 6 要素の組み合わせです：

1. **人数指定（必須）** — \`2women, adult, mature female\`, \`2men, adult, mature male\`, \`1man and 1woman, adult\`, \`3 characters\`
2. **身長差キーワード（必須）** — \`height difference\`, \`tall and short\`, \`size difference\`, \`stark size contrast\`
3. **各キャラの定量化** — \`tall man around 185cm\`, \`petite woman about 158cm\`
4. **関係性の文脈** — \`couple\`, \`siblings\`, \`adult family\`, \`adventure party\`, \`band members\`
5. **ポーズ・アクション** — \`standing side by side\`, \`holding hands\`, \`looking up at\`, \`embracing\`
6. **構図指定** — \`full body shot\`, \`side angle\`, \`low angle to emphasize height\`

**順序ルール**: SD では前方のトークンに強い重みが乗るので、**「身長差」と「人数」を必ず前半に置く**ことが重要。

**実例（BL カップル）**:

\`\`\`
2men, adult, mature male, height difference, tall handsome man around 190cm with dark hair,
shorter cute man around 165cm with light brown hair,
standing close together, looking at each other,
(height difference:1.3), full body shot, anime illustration style,
(masterpiece:1.2), (best quality:1.4)
\`\`\`

**実例（ファンタジー）**:

\`\`\`
1 adult knight and 1 adult mage, dramatic size difference,
massive armored knight around 210cm with cape,
adult petite hooded mage around 150cm with staff,
torch-lit dungeon, side lighting, (size difference:1.4),
full body shot, fantasy concept art, (masterpiece:1.3)
\`\`\``,
      },
      {
        title: 'シチュエーション別 — コピペできる身長差プロンプト 8 例',
        content: `すぐ使える人気シチュエーション 8 種を厳選。各サンプル画像は <a href="/tag/身長差" class="text-sky-600 hover:underline">/tag/身長差</a> で確認できます。

**1. BL カップル — 高身長攻め × 低身長受け**

\`\`\`
2men, adult, mature male, tall handsome man 195cm, shorter cute man 165cm,
height difference, standing side by side, soft expressions,
modern casual outfits, cafe background, full body shot,
(height difference:1.3), BL romance illustration
\`\`\`

→ サンプル: <a href="/prompt/height-diff-bl-couple-tall-short" class="text-sky-600 hover:underline">height-diff-bl-couple-tall-short</a>

**2. 百合カップル — 長身お姉さん × 小柄妹系**

\`\`\`
2women, adult, mature female, tall adult woman 178cm long dark hair, petite adult woman 155cm short pastel hair,
height difference, taller one patting smaller one's head,
long coats and dresses, fully clothed, afternoon window light, full body shot,
(height difference:1.3), yuri illustration style
\`\`\`

→ サンプル: <a href="/prompt/height-diff-yuri-couple-tall-petite" class="text-sky-600 hover:underline">height-diff-yuri-couple-tall-petite</a>

**3. 男女恋人 — 王道タッパ差**

\`\`\`
1man and 1woman, adult, tall man 188cm, petite woman 160cm, height difference,
holding hands, autumn city street, golden hour, full body shot,
(height difference:1.3), photorealistic illustration
\`\`\`

→ サンプル: <a href="/prompt/height-diff-hetero-couple-classic" class="text-sky-600 hover:underline">height-diff-hetero-couple-classic</a>

**4. 大人の兄妹**

\`\`\`
1man and 1woman, adult, tall older brother 185cm in a coat and trousers,
adult younger sister 160cm in a blouse and long skirt,
walking together, holding hands, cherry blossoms,
(height difference:1.3), adult siblings, family illustration
\`\`\`

→ サンプル: <a href="/prompt/height-diff-siblings-brother-sister" class="text-sky-600 hover:underline">height-diff-siblings-brother-sister</a>

**5. 大人の親子**

\`\`\`
1adult man and 1adult woman, loving father 185cm, adult daughter 160cm,
both adults, walking through autumn park, holding hands, warm sunlight,
(height difference:1.4), family bonding photography style
\`\`\`

→ サンプル: <a href="/prompt/height-diff-parent-child-hand-holding" class="text-sky-600 hover:underline">大人の親子 — 手をつなぐ</a>

**6. ファンタジー — 巨大騎士 × 小柄魔法使い**

\`\`\`
1 adult knight and 1 adult mage, massive armored knight 210cm with cape,
adult petite hooded mage 150cm with staff, torch-lit dungeon,
(height difference:1.4), (size difference:1.3),
full body shot, fantasy concept art
\`\`\`

→ サンプル: <a href="/prompt/height-diff-fantasy-knight-mage" class="text-sky-600 hover:underline">height-diff-fantasy-knight-mage</a>

**7. 大人の先輩と後輩**

\`\`\`
2women, adult, mature female, tall adult woman 180cm, long coat, red ribbon,
shorter adult woman 158cm, long coat, blue ribbon,
walking in a city park, golden hour, cherry trees,
(height difference:1.3), slice-of-life illustration
\`\`\`

→ サンプル: <a href="/prompt/height-diff-senpai-kohai-school" class="text-sky-600 hover:underline">大人の先輩と後輩</a>

**8. メカ × パイロット — 極端なスケール対比**

\`\`\`
1 adult pilot and 1 mecha robot, adult pilot 160cm in pilot suit,
massive mecha 18 meters tall glossy white blue armor,
giant hangar interior, low angle camera, dramatic backlight,
(size difference:1.5), sci-fi anime illustration
\`\`\`

→ サンプル: <a href="/prompt/height-diff-mecha-pilot-android" class="text-sky-600 hover:underline">height-diff-mecha-pilot-android</a>

その他に **VTuber アイドルデュオ / 壁ドン構図 / ハグシーン / RPG パーティ / 3 人組グループ / OC ペアテンプレート** など 7 シチュエーションも公開中、合計 15 件 → <a href="/tag/身長差" class="text-sky-600 hover:underline">/tag/身長差</a>。`,
      },
      {
        title: '逆身長差カップル — 女性のほうが背が高いペアを描くプロンプト',
        content: `「**逆身長差カップル**」（女性が男性より背が高いカップル）は SNS や pixiv で根強い人気ジャンルで、月間 1,900 件以上検索されています。ただし AI 画像生成では「**男性が高い**」がデフォルトの学習バイアスになっており、何も指示しないとほぼ確実に通常の身長差になってしまいます。意図的に明示する必要があります。

**1. 王道 — 男女逆身長差カップル**

\`\`\`
1man and 1woman, adult, tall woman around 180cm, shorter man around 165cm,
reverse height difference, taller woman than man,
woman looking down slightly at her partner, casual modern outfits,
full body shot, (height difference:1.3), (woman taller:1.3),
romantic illustration
\`\`\`

**2. 女性アスリート × 小柄男性**

\`\`\`
1woman and 1man, tall athletic woman 178cm in sportswear long legs,
shorter slim man 168cm casual outfit, woman embracing man's shoulder,
walking together, full body shot, photorealistic style,
(reverse height gap:1.3), (taller woman shorter man:1.3)
\`\`\`

**3. 姉さん女房 — 包容力ヒロイン**

\`\`\`
1man and 1woman, adult, mature taller woman 175cm elegant dress,
adult shorter man 170cm slightly cute, soft expressions,
woman patting man's head, indoor warm lighting,
(reverse height difference:1.4), romantic manga aesthetic
\`\`\`

**逆身長差を確実に出す 3 つのコツ**:

1. **「reverse」「逆」を明示**: \`reverse height difference\`, \`taller woman shorter man\`, \`woman taller than man\` を **重み付け 1.3-1.4 で強調**
2. **女性側に「tall / athletic / long-legged」**を集中: \`tall woman with long legs around 180cm\` のように身長と特徴を密に結びつける
3. **男性側に「shorter / compact / slim」**を割当: \`shorter slim man around 165cm\`

**ネガティブ推奨**: \`tall man taller than woman, traditional height pairing, man towering over woman\`

このネガティブを入れないと、SD は学習バイアスから「男が高い」結果に戻りやすいので必須。`,
      },
      {
        title: '体格差プロンプト — 身長差だけでなく筋肉量・骨格・横幅で差を出す',
        content: `**身長差**（height difference）と **体格差**（body size / build difference）は混同されがちですが別の概念です：

- **身長差** = 縦方向の差（cm 単位の高さの違い）
- **体格差** = 縦 + 横の差（筋肉量・骨太さ・横幅・全体ボリューム）

例えば「**190cm の細身モデル × 165cm の細身女性**」は身長差はあるが体格差は小さい。逆に「**180cm の筋肉質ボディビルダー × 175cm の小柄細身女性**」は身長差わずか 5cm でも**体格差は劇的**になります。月間 **2,400 件** の体格差検索需要は、この後者のニーズです。

**1. 筋肉質マッチョ × 小柄細身 — 体格差の王道**

\`\`\`
1man and 1woman, muscular bodybuilder man around 180cm broad shoulders thick arms,
petite slim woman around 158cm narrow shoulders delicate frame,
standing close together, dramatic body size contrast,
full body shot, (body size difference:1.4), (muscle mass difference:1.3),
photorealistic illustration
\`\`\`

**2. ぽっちゃり巨漢 × 細身美女 — ボリューム差**

\`\`\`
1man and 1woman, large heavy-set man 185cm with broad torso wide build,
slender elegant woman 165cm slim figure long legs,
walking side by side, romantic atmosphere, full body shot,
(body volume contrast:1.4), (build difference:1.3), manga illustration
\`\`\`

**3. 騎士 × 魔法使い — ファンタジー的極端体格差**

\`\`\`
1massive armored knight and 1 adult petite robed mage,
knight 200cm bulky plate armor thick build,
mage 150cm thin slender body inside oversized robe,
standing in stone hall, torch lighting, (body size difference:1.5),
(size contrast:1.4), fantasy concept art, full body shot
\`\`\`

**4. 大人の兄妹 — 体格の差**

\`\`\`
1adult man and 1adult woman, well-built adult brother 185cm,
adult sister 160cm in a blouse and long skirt,
walking together holding hands, autumn park,
(body size difference:1.4), full body shot,
slice of life illustration
\`\`\`

**体格差を確実に出す 4 つのコツ**:

1. **「**身長**」と「**体格**」を別キーワードで指定**: \`height difference\` と \`body size difference\` / \`build difference\` / \`muscle mass difference\` を**両方**入れる
2. **筋肉量を形容詞で明示**: \`muscular\` / \`bulky\` / \`broad-shouldered\` vs \`slim\` / \`slender\` / \`petite frame\`
3. **横幅を明示**: \`broad torso\` / \`wide build\` vs \`narrow shoulders\` / \`delicate frame\`
4. **重み付けを身長差と分離**: \`(height difference:1.3), (body size difference:1.4)\` のように 2 つのトークンで重みを別個に乗せる

**ネガティブ推奨**: \`same body type, identical builds, equal body sizes\`

体格差まで描き分けると、ファンタジー / BL / 漫画的演出として一気にプロっぽい絵になります。サンプル: <a href="/prompt/old-man-giant-monster-bodytype-dark" class="text-sky-600 hover:underline">巨漢 × 小柄 ダーク構図</a> / <a href="/prompt/child-robot-bodytype-contrast-wideshot" class="text-sky-600 hover:underline">体格差ワイドショット</a>。`,
      },
      {
        title: 'ポーズ別 — 身長差を強調する 6 つの定番構図',
        content: `同じカップルでも、ポーズによって身長差の見え方が劇的に変わります。

**1. 並び立ち（最も定番）**

両者がカメラに向かって並んで立つ。身長差が一目瞭然。

\`standing side by side, full body shot, even spacing, looking forward\`

**2. 手をつなぐ**

片方が見上げ、片方が見下ろす自然な構図。

\`holding hands, looking at each other, slight side angle, full body shot\`

**3. ハグ — 包み込む抱擁**

高い方が小柄な相手を包む。恋愛漫画・BL 定番。

\`tall character embracing shorter one, shorter one resting head on taller's chest, intimate close shot\`

腕の位置まで指定するときは <a href="/guides/hug-prompt-guide" class="text-sky-600 hover:underline">ハグ・バックハグプロンプト</a> を見てください。

→ サンプル: <a href="/prompt/height-diff-hug-tall-embracing-short" class="text-sky-600 hover:underline">height-diff-hug-tall-embracing-short</a>

**4. 壁ドン（見上げる視点）**

高身長キャラが壁に手をつき、小柄キャラを見下ろす。

\`kabe-don pose, tall character's hand on wall, shorter character looking up flushed, low angle shot, romantic manga style\`

→ サンプル: <a href="/prompt/height-diff-couple-kabedon-looking-up" class="text-sky-600 hover:underline">height-diff-couple-kabedon-looking-up</a>。手と壁の書き分けは <a href="/guides/kabedon-prompt-guide" class="text-sky-600 hover:underline">壁ドンプロンプト</a> です。

**5. 見上げる × 見下ろす（対面）**

シンプルだが視線の上下で身長差を強烈に演出。

\`shorter character looking up at taller one with soft expression, taller one looking down gently, close shot\`

**6. キス — 身長差ならではの上下視線が交差する瞬間**

身長差カップル定番のキスシーン。高い方が屈み、低い方が爪先立ちで見上げる視線の交差が物語性を生む。恋愛漫画・BL・百合いずれも頻出構図。

\`\`\`
2people kissing, tall character leaning down to kiss,
shorter character on tiptoe looking up with eyes closed,
close-up romantic shot, soft warm rim lighting,
(height difference:1.3), romantic manga kiss scene, intimate atmosphere
\`\`\`

**バリエーション** — 額キス（高い方が額にキス）も人気: \`tall character kissing shorter's forehead, shorter character blushing looking up\`。頬・額・手・キス待ちのタグは <a href="/guides/kiss-prompt-guide" class="text-sky-600 hover:underline">キスプロンプト</a> にまとめています。

**ポーズ × カメラアングルの組み合わせコツ**:

- **\`low angle\`（ローアングル）**: 高い方をより高く見せる
- **\`from above\` / \`high angle\`**: 小柄な方を強調
- **\`side view\` / \`profile shot\`**: 両者の身長を客観的に比較できる
- **\`from behind\`**: 後ろ姿で二人の体格差を魅せる`,
      },
      {
        title: '困った時の対処法 — よくある身長差崩壊と修正法',
        content: `身長差プロンプトは**初回生成で完璧に出ることは少なく**、何度かのリトライ + プロンプト調整が必要です。以下、よくある失敗パターンと対処法。

**問題 1: 同身長になってしまう**

最頻発の問題。SD は人物比例の平均値に収束したがる。

- **対処**: \`(height difference:1.4)\` まで重み付けを上げる
- **対処**: ネガティブに \`same height, equal height, identical proportions\` を追加
- **対処**: 各キャラの cm 数値を明記（例: \`tall man around 188cm\`, \`petite woman about 158cm\`）

**問題 2: 一人だけ正しく描かれない（顔が崩れる / 体が変形）**

二人構図は手・顔が崩れやすい。

- **対処**: \`(detailed face:1.2), (detailed eyes:1.2)\` を両キャラ用に追加
- **対処**: ADetailer（A1111 拡張）で各キャラの顔を独立して再生成
- **対処**: 解像度を 768x768 以上に上げる（512 では二人構図が壊れやすい）

**問題 3: 二人の体型が似てしまう（例: 高身長キャラが小柄キャラと同じ細さ）**

- **対処**: 各キャラに **明確な体型形容詞**を割り当てる。例: \`muscular tall man\` + \`slim petite woman\`
- **対処**: ControlNet OpenPose で 2 人分の異なる骨格を参照画像から取り込む（最強の方法）

**問題 4: キャラがくっつきすぎ / 離れすぎ**

- **対処**: 距離を明示。\`standing side by side with small gap\` / \`standing close together arms touching\`

**問題 5: 3 人以上で全員同身長になる**

- **対処**: 3 人各々の身長を明記。\`tall character (left, 188cm), medium character (middle, 168cm), short character (right, 152cm)\`
- **対処**: \`character lineup illustration, varied heights\` を加える

**ControlNet 活用法（最も確実）**

身長差の崩壊を**ほぼ完全に防ぐ**には、**ControlNet OpenPose** を使うのが最強。手順:

1. 身長差のある 2 人が並んだ参考画像を用意（実写でも OK）
2. ControlNet タブに参考画像を読み込み、Preprocessor を \`openpose_full\` に設定
3. プロンプトは本ガイドのテンプレートをそのまま使用
4. 生成 → 骨格が参考画像の通りになるので、身長差が正確に出る

詳しい ControlNet 操作は <a href="/guides/stable-diffusion-prompt-guide" class="text-sky-600 hover:underline">Stable Diffusion プロンプト書き方ガイド</a> 参照。`,
      },
      {
        title: 'ツール別の身長差表現の違い — SD / Midjourney / DALL-E',
        content: `**Stable Diffusion**（推奨度: ⭐⭐⭐）

- 強み: \`(height difference:1.3)\` のような重み付けが効く、ControlNet で完璧に制御可能、danbooru タグ（\`2women, adult, mature female\` 等）が機能する
- 弱み: 二人構図で顔・手の崩壊率が高い、初期 seed で大きく結果が変わる
- 推奨モデル: anime 用なら Counterfeit / MeinaMix、リアル用なら Realistic Vision

**Midjourney**（推奨度: ⭐⭐）

- 強み: 構図のセンスが良い、芸術性が高い、narrative style プロンプトでも身長差を理解する
- 弱み: 重み付けが SD ほど精密でない、ControlNet 相当の機能なし
- 工夫: \`--ar 9:16\`（縦長）を使うと身長差が強調されやすい

**DALL-E 3**（推奨度: ⭐⭐）

- 強み: 自然言語の指示理解力が高く、「背の高い男性と小柄な女性」のような日本語的指示が効く
- 弱み: NSFW フィルターが厳しめ、ファンアート系（特定 IP）が出にくい
- 工夫: 「片方は他方より明らかに背が高い (clearly taller)」のように relative 指示を入れる

**Gemini 2.5 Flash Image (Nano Banana)**（推奨度: ⭐）

- 強み: 既存写真の編集（カップル写真に身長差を強調する加工）には強い
- 弱み: ゼロからの生成では身長差プロンプトを正確に解釈しないことが多い

**おすすめワークフロー**:

1. **本格的に身長差ペアを描きたい** → Stable Diffusion + ControlNet OpenPose
2. **クオリティ重視 / ファンアート** → Midjourney
3. **自然言語で気軽に試したい** → DALL-E 3（Bing Image Creator で無料）

prompta.jp の身長差プロンプト集は SDXL ベースで動作確認済み。<a href="/tag/身長差" class="text-sky-600 hover:underline">/tag/身長差</a> から該当 prompt の「ここで試す」を押せばサイト内で実行可能（1 ポイント / 回）。`,
      },
      {
        title: '作品例 — prompta.jp で即試せる 15 件',
        content: `本ガイドで紹介した全プロンプトはサンプル画像つきで公開中。各ページ右上の「🚀 ここで試す」から、ログイン後にサイト内で実行（生成）可能です。

**ペアロマンス系**:

- <a href="/prompt/height-diff-bl-couple-tall-short" class="text-sky-600 hover:underline">BL カップル — 高身長×低身長</a>
- <a href="/prompt/height-diff-yuri-couple-tall-petite" class="text-sky-600 hover:underline">百合カップル — 長身×小柄</a>
- <a href="/prompt/height-diff-hetero-couple-classic" class="text-sky-600 hover:underline">男女カップル — 王道タッパ差</a>
- <a href="/prompt/height-diff-couple-kabedon-looking-up" class="text-sky-600 hover:underline">壁ドン構図</a>
- <a href="/prompt/height-diff-hug-tall-embracing-short" class="text-sky-600 hover:underline">ハグ（包み込む抱擁）</a>

**家族・学園系**:

- <a href="/prompt/height-diff-siblings-brother-sister" class="text-sky-600 hover:underline">兄妹 — お兄ちゃんと妹</a>
- <a href="/prompt/height-diff-parent-child-hand-holding" class="text-sky-600 hover:underline">親子 — 手をつなぐ日常</a>
- <a href="/prompt/height-diff-senpai-kohai-school" class="text-sky-600 hover:underline">大人の先輩と後輩</a>

**ファンタジー・SF**:

- <a href="/prompt/height-diff-fantasy-knight-mage" class="text-sky-600 hover:underline">巨大騎士 × 小柄魔法使い</a>
- <a href="/prompt/height-diff-rpg-party-warrior-healer" class="text-sky-600 hover:underline">RPG パーティ — 戦士×ヒーラー</a>
- <a href="/prompt/height-diff-mecha-pilot-android" class="text-sky-600 hover:underline">メカ × パイロット</a>

**ビジネス・アイドル系**:

- <a href="/prompt/height-diff-coworkers-formal-suit" class="text-sky-600 hover:underline">ビジネス同僚 — スーツ姿</a>
- <a href="/prompt/height-diff-vtuber-idol-duo" class="text-sky-600 hover:underline">VTuber アイドルデュオ</a>

**応用**:

- <a href="/prompt/height-diff-oc-pair-template" class="text-sky-600 hover:underline">OC ペア — オリキャラ並び立ちテンプレート</a>
- <a href="/prompt/height-diff-trio-mixed-heights" class="text-sky-600 hover:underline">3 人組 — バラバラ身長グループ</a>

**関連ガイド**:

- <a href="/guides/two-person-composition-prompt-guide" class="text-sky-600 hover:underline">カップルポーズ・二人構図のAIプロンプト完全ガイド</a> — 身長差以外の二人構図（カップル / 友達 / BL風 / 百合風 / OC × 推し）の全パターン Hub
- <a href="/guides/body-type-prompt-guide" class="text-sky-600 hover:underline">体型プロンプト完全ガイド</a> — 単体キャラの体型（curvy / muscular / slim 等）
- <a href="/guides/stable-diffusion-prompt-guide" class="text-sky-600 hover:underline">Stable Diffusion プロンプト書き方ガイド</a> — SDXL 基礎・重み付け・ControlNet
- <a href="/guides/cosplay-prompt-guide" class="text-sky-600 hover:underline">コスプレプロンプトガイド</a> — キャラクター再現

**カテゴリ別 prompt 集**:

- <a href="/prompts/body-type" class="text-sky-600 hover:underline">/prompts/body-type</a> — 体型・身長系
- <a href="/prompts/cosplay" class="text-sky-600 hover:underline">/prompts/cosplay</a> — コスプレ・キャラ再現
- <a href="/prompts/clothing" class="text-sky-600 hover:underline">/prompts/clothing</a> — 服装組み合わせ`,
      },
      {
        title: '全英語プロンプト一覧 — コピペ用クイック索引',
        content: `本ガイドで紹介した全シチュエーションの**英語プロンプトをここに集約**しました。Stable Diffusion / Midjourney / DALL-E どのツールでもそのまま貼り付けて使えます。Midjourney の場合は末尾に \`--ar 9:16 --v 6\` を追加すると身長差が強調されます。

**■ ベーステンプレート（汎用）**

\`\`\`
{tall character description}, around 185cm,
{short character description}, around 155cm,
(height difference:1.3), 2 people standing together,
full body shot, sharp focus, (masterpiece:1.2), (best quality:1.4)
\`\`\`

**■ シチュエーション別**

**1. BL カップル**: \`2men, adult, mature male, tall handsome man 195cm, shorter cute man 165cm, height difference, standing side by side, soft expressions, modern casual outfits, cafe background, full body shot, (height difference:1.3), BL romance illustration\`

**2. 百合カップル**: \`2women, adult, mature female, tall adult woman 178cm long dark hair, petite adult woman 155cm short pastel hair, height difference, taller one patting smaller one's head, long coats and dresses, fully clothed, afternoon window light, full body shot, (height difference:1.3), yuri illustration\`

**3. 男女恋人**: \`1man and 1woman, adult, tall man 188cm, petite woman 160cm, height difference, holding hands, autumn city street, golden hour, full body shot, (height difference:1.3), photorealistic illustration\`

**4. 逆身長差（女が高い）**: \`1man and 1woman, adult, tall woman 180cm, shorter man 165cm, reverse height difference, woman looking down at her partner, casual outfits, (woman taller:1.3), romantic illustration\`

**5. 兄妹**: \`1man and 1woman, adult, tall older brother 185cm in a coat and trousers, adult younger sister 160cm in a blouse and long skirt, walking holding hands, cherry blossoms, (height difference:1.3), adult siblings\`

**6. 親子**: \`1adult man and 1adult woman, loving father 185cm, adult daughter 160cm, both adults, walking through autumn park, holding hands, warm sunlight, (height difference:1.4), family bonding\`

**7. ファンタジー**: \`1 adult knight and 1 adult mage, massive armored knight 210cm cape, adult petite hooded mage 150cm staff, torch-lit dungeon, (height difference:1.4), (size difference:1.3), fantasy concept art\`

**8. 先輩×後輩**: \`2women, adult, mature female, tall adult woman 180cm, long coat, red ribbon, shorter adult woman 158cm, long coat, blue ribbon, walking in a city park, golden hour, cherry trees, (height difference:1.3), illustration\`

**9. メカ×パイロット**: \`1 adult pilot and 1 mecha robot, adult pilot 160cm pilot suit, massive mecha 18 meters tall glossy white blue armor, giant hangar interior, low angle, dramatic backlight, (size difference:1.5), sci-fi anime\`

**■ ポーズ別**

**並び立ち**: \`standing side by side, full body shot, even spacing, looking forward\`
**手をつなぐ**: \`holding hands, looking at each other, slight side angle, full body shot\`
**ハグ**: \`tall character embracing shorter one, shorter one resting head on taller's chest, intimate close shot\`
**壁ドン**: \`kabe-don pose, tall character's hand on wall, shorter character looking up flushed, low angle shot, romantic manga style\`
**キス**: \`2people kissing, tall character leaning down, shorter character on tiptoe eyes closed, close-up romantic, soft warm lighting, (height difference:1.3), romantic manga kiss\`
**見上げる × 見下ろす**: \`shorter character looking up at taller one with soft expression, taller one looking down gently, close shot\`

**■ 推奨ネガティブプロンプト（汎用）**

\`\`\`
same height, equal height, identical body proportions, same size,
bad anatomy, bad hands, extra arms, fused bodies, conjoined twins,
worst quality, low quality, blurry
\`\`\`

**■ 逆身長差専用ネガティブ**

\`\`\`
tall man taller than woman, traditional height pairing,
man towering over woman
\`\`\`

これだけ揃えれば、ほぼすべての身長差シーンを SD / MJ / DALL-E で再現できます。リアルタイムでサイト内実行を試したい場合は <a href="/tag/身長差" class="text-sky-600 hover:underline">/tag/身長差</a> の各プロンプトページから「🚀 ここで試す」を押してください（1 ポイント / 回、ログインで 3 回無料）。`,
      },
    ],
    faq: [
      { q: '身長差プロンプトとは何ですか？', a: '身長差プロンプトとは、AI画像生成で 2 人以上のキャラクターに明確な背の高さの差を出すための指示文です。基本は `2 people`, `height difference`, `tall and short`, `full body shot` を前半に置き、必要に応じて `same height` や `equal height` をネガティブプロンプトに入れます。' },
      { q: '身長差メーカーはありますか？', a: 'はい。Prompta の <a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> で、身長・関係性・ポーズ・画風を選ぶだけで Stable Diffusion / Midjourney / ChatGPT 画像生成向けの英語プロンプトを作成できます。体格差ツールとしても使え、`same height` や `equal height` を除外するネガティブプロンプトも自動生成します。' },
      { q: '推しとの身長差 AI はどう作ればいいですか？', a: '最短は <a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> で「推しカップル」を選び、高い人物・低い人物の特徴と身長を入力する方法です。生成されたプロンプトに、推しの髪型・服装・表情・関係性を追加すると、SNS で流行している「推しとの身長差」風の構図を作りやすくなります。' },
      { q: 'ChatGPTで身長差プロンプトを作れますか？', a: '作れます。ChatGPT に「高い人物は188cm、低い人物は158cm、全身構図で明確な身長差が見える画像生成プロンプトを英語で作って」と依頼してください。ただし、Stable Diffusion 用なら `2 characters`, `(height difference:1.35)`, `same height` をネガティブに入れるなど、画像生成モデル向けの調整が必要です。Prompta の身長差メーカーはこの変換を自動で行います。' },
      { q: '「身長差」「体格差」「体型差」の違いは？プロンプトでの使い分けは？', a: '日本語の SNS / pixiv / X では **3 語ともほぼ同義**で使われており、AI 画像生成プロンプトとしてはどれを書いても同じ結果になります。ただし**ニュアンス**には微妙な違いがあります。**身長差 (height difference)**: 純粋に「背の高さ」の差を指す最も明確な語。英語プロンプトでは `height difference` が定訳。**体格差 (build / size difference)**: 身長 + 骨格 + 筋肉量を含む「体つき全体」の差。「巨大な騎士 × 小柄な魔法使い」「筋肉質 × ガリ細」のような構図に最適。英語では `size difference` `build difference`。**体型差 (body type difference)**: 体格差とほぼ同義だが、より「プロポーション・シルエット」寄り。「ぽっちゃり × スレンダー」「グラマラス × ボーイッシュ」のような対比に向く。英語では `body type contrast`。**実用結論**: 検索する時は好きな語で OK、本ガイドは 3 語すべてに対応しています。プロンプトを書く時は `height difference, size difference, body type contrast` の 3 つを並列で入れると最も確実に「2 人の差」が描かれます。' },
      { q: 'プロンプトに身長 cm を書いても効きますか？', a: '**Stable Diffusion / Midjourney は数値そのものを正確には理解しません**が、「188cm」「150cm」のような表記は AI が「大きい数字 = 高い、小さい数字 = 低い」という相対比較として処理してくれます。完全な精度は出ませんが、書かないより書いたほうが効果あり。**より確実な方法**は `tall around 185cm` のように形容詞 + 数値で挟むこと、または `tall and short` `dramatic height difference` のような明示的キーワードを併用することです。DALL-E 3 は自然言語の理解力が高いため、cm 表記の効きが比較的良いです。' },
      { q: '「2women / 2men」の指定は必須ですか？', a: 'Stable Diffusion（特にアニメ系モデル）では**ほぼ必須**です。danbooru タグで学習されているため、`2women, adult, mature female` `2men, adult, mature male` `1man and 1woman, adult` `3 characters` のような人数指定がないと、AI は「カップル」と書いても 1 人だけ描いたり、4 人描いたりと不安定。Midjourney と DALL-E 3 では自然言語で「two characters」「a couple」と書けば理解しますが、それでも明示したほうが安定します。' },
      { q: 'ControlNet で身長差を確実に出すには？', a: '**ControlNet OpenPose Preprocessor** を使うのが最強の方法です。手順: (1) 身長差のある 2 人が並んで立つ参考画像（実写でも 3D モデルでも OK）を用意。(2) Stable Diffusion WebUI の ControlNet タブで参考画像を読み込み、Preprocessor を `openpose_full` または `openpose`、Model を `control_v11p_sd15_openpose` に設定。(3) プロンプトは本ガイドのテンプレを使用、CFG Scale 7-9。(4) 生成すると参考画像の骨格通りに 2 人が描かれ、身長差が完全に再現されます。**実写の身長差カップル写真**を Pinterest 等で探して参考にすると、自然な比例が出やすいです。' },
      { q: 'ネガティブプロンプトで「同身長」を防ぐには？', a: '推奨ネガティブ: `same height, equal height, identical body proportions, same size, similar height`。これに加えて品質ネガティブ（`worst quality, low quality, bad anatomy, bad hands`）と二人構図特化ネガティブ（`extra arms, extra legs, fused body, conjoined twins, merged figures`）を組み合わせると安定。**全文例**: `(worst quality:1.4), (low quality:1.4), same height, equal height, identical proportions, bad anatomy, bad hands, extra arms, fused bodies, blurry`。これだけで身長差が出る確率が体感 30% → 70% に上がります。' },
      { q: 'Midjourney と Stable Diffusion で身長差表現の違いは？', a: '**Midjourney** は narrative-style（文章プロンプト）が得意で、「a tall man and a petite woman standing together with a clear height difference」のような自然な指示がよく効く。`--ar 9:16` で縦長アスペクト比にすると身長差が強調されやすい。ただし重み付け制御が SD ほど精密でなく、ControlNet 相当の機能もなし。**Stable Diffusion** は重み付け `(height difference:1.4)` で精密に制御でき、ControlNet OpenPose で完璧な骨格指定が可能。danbooru タグ `2women, adult, mature female` `2men, adult, mature male` で確実に人数が固定できる。**結論**: クオリティ重視で気軽に → Midjourney、本格制御 → Stable Diffusion + ControlNet。' },
      { q: '3 人以上の身長バラバラ構図のコツは？', a: '3 人組以上は **(1) 各々の身長を明記、(2) 立ち位置を明記、(3) `character lineup` キーワード追加** が鉄則。例: `three characters in horizontal lineup, tall character (left, 188cm), medium character (middle, 168cm), short character (right, 152cm), even spacing, character design sheet style`。**着物・制服など全身が見える衣装**を揃えると身長差が視覚的に伝わりやすい。ControlNet OpenPose があれば 3 人骨格を一気に固定できるので失敗率激減。サンプル: <a href="/prompt/height-diff-trio-mixed-heights" class="text-sky-600 hover:underline">3 人組 — バラバラ身長グループ</a>。' },
      { q: 'キャラの顔だけ似て体格は変えたい場合は？', a: '**LoRA + 身長差プロンプト**の組み合わせがベスト。手順: (1) キャラ LoRA（顔特徴）を `<lora:character-name:0.7>` で適用、(2) プロンプトに `height difference, tall version (a) and short version (b)` のように同キャラの 2 体型を明示、(3) 体型形容詞（`muscular`, `petite`, `slim`）を別々に割り当てる。**もう一つの方法**: img2img で既存キャラのフェイス画像をベースに、prompt で体格だけ変更（Denoising Strength 0.4-0.6 で顔保持）。ファンアート常套手段の「**身長差パロディ**」（同キャラの大人の体格違い）も同じ原理です。' },
      { q: 'BL / 百合カップル特有の身長差表現は？', a: 'BL / 百合カップルでは「**役割の視覚的記号化**」が重要です。BL なら「**高身長攻め × 低身長受け**」(`tall seme around 195cm, shorter uke around 165cm`) が定番。「攻め × 受け」を直接書くより `dominant tall partner` / `gentle shorter partner` のような英語表現のほうが安全（NSFW フィルター回避）。**百合** なら「**長身お姉さん × 小柄妹系**」(`tall onee-san type, petite imouto type`) の構図がファンアートで頻出。ポーズも BL は「壁ドン」「ハグ」「頭を撫でる」、百合は「お姫様抱っこ」「頭ぽんぽん」が定番。本ガイドでは <a href="/prompt/height-diff-bl-couple-tall-short" class="text-sky-600 hover:underline">BL カップル</a> と <a href="/prompt/height-diff-yuri-couple-tall-petite" class="text-sky-600 hover:underline">百合カップル</a> のテンプレを公開中、コピペで使えます。' },
    ],
  },
  'oshi-height-difference-ai-guide': {
    sections: [
      {
        title: '推しとの身長差 AI は「身長差メーカー」から作るのが最短',
        content: `**推しとの身長差 AI** は、推しキャラや OC ペアの身長差を AI 画像生成で再現する作り方です。検索意図は「解説を読む」よりも「自分の推し設定ですぐプロンプトを作る」に近いため、まず <a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> でベースを作るのが最短です。

おすすめ設定:

| 入力 | 推奨 |
|---|---|
| モード | 身長差 |
| 関係性 | 推しカップル / VTuber デュオ / 先輩後輩 |
| ポーズ | 見上げる・見下ろす / 手をつなぐ / ハグ |
| 画風 | anime illustration / romantic manga style |
| 背景 | school gate / cafe / idol stage |

生成された英語プロンプトに、推しの髪型、服装、表情、関係性を追加すると「推しとの身長差」らしい絵になります。`,
      },
      {
        title: 'コピペ用：推しカップル身長差プロンプト',
        content: `Stable Diffusion 向けの基本形です。キャラ名や外見だけ差し替えて使えます。

\`\`\`
2 characters, favorite original character couple,
tall partner around 188cm, long dark hair, calm expression, elegant outfit,
petite partner around 158cm, short pastel hair, gentle smile, cute outfit,
(height difference:1.35), (tall and short:1.25),
shorter character looking up, taller character looking down gently,
school gate at golden hour, anime illustration, full body shot,
clear full-body proportions, (masterpiece:1.2), (best quality:1.4)
\`\`\`

ネガティブ:

\`\`\`
same height, equal height, identical body proportions, same size,
bad anatomy, bad hands, extra arms, fused bodies, cropped legs,
worst quality, low quality, blurry
\`\`\`

Midjourney では重み付け括弧を外し、末尾に \`--ar 9:16 --v 6 --style raw\` を追加します。`,
      },
      {
        title: 'ChatGPT で推しとの身長差プロンプトを作る指示文',
        content: `ChatGPT 画像生成や DALL-E 系に渡す場合は、呪文タグよりも自然文で「差が見えること」を明示します。

\`\`\`
Create an image prompt for two favorite original characters.
Character A is clearly taller, around 188cm, calm and protective.
Character B is shorter, around 158cm, cute and gentle.
Show a clear height difference in a full body composition.
The shorter character is looking up and the taller character is looking down gently.
Use anime illustration style with a warm school gate background.
\`\`\`

ポイントは **clearly taller**、**clear height difference**、**full body composition** を入れることです。顔アップだけでは身長差が伝わらないため、全身または膝上以上の構図を指定します。`,
      },
      {
        title: '関連テンプレート',
        content: `さらに細かく調整したい場合は、以下を使い分けてください。

- <a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> — 自分の推し設定で即生成
- <a href="/guides/height-difference-pair-prompt" class="text-sky-600 hover:underline">身長差プロンプト完全ガイド</a> — ControlNet、逆身長差、失敗対策
- <a href="/guides/height-difference-illustration-composition-guide" class="text-sky-600 hover:underline">身長差イラスト構図テンプレート</a> — ポーズ別の構図
- <a href="/tag/身長差" class="text-sky-600 hover:underline">身長差プロンプト集</a> — 画像付き実例`,
      },
    ],
    faq: [
      { q: '推しとの身長差 AI は無料で作れますか？', a: 'はい。Prompta の <a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> は無料でプロンプトを作成できます。生成自体は Stable Diffusion、Midjourney、ChatGPT 画像生成など利用するツールの料金体系に従います。' },
      { q: '推しキャラの名前を入れてもいいですか？', a: '個人利用の範囲では名前をメモとして入れても構いませんが、画像生成では外見特徴を具体的に書く方が安定します。髪型、服装、表情、色、身長差を明示してください。' },
      { q: '夢絵風にするには？', a: '`romantic tension`, `gentle eye contact`, `holding hands`, `soft romantic manga style` のような関係性と画風を追加します。身長差は `clear height difference` と `full body shot` を必ず入れてください。' },
    ],
  },
  'body-size-difference-prompt-guide': {
    sections: [
      {
        title: '体格差は英語で何と書く？',
        content: `「体格差 英語」で先に欲しいのは、縦の差と、肩や筋肉の差を、別の英語にすることです。一つに混ぜると、背の高さと肩幅が平均になります。下の語は自然な英語で、公式タグとしては断定しません。モデルによって効き方が違います。人は成人の二人です。年齢の差では書きません。

| 日本語 | 英語 | 使いどころ |
|---|---|---|
| 体格差 | \`size difference\` | 大きさの差の短い入口。縦か横かは次の語 |
| 体の大きさの差 | body size difference | 自然な英語。肩や胴の量を分ける |
| 体格の差 | \`build difference\` | 筋肉や骨格 |
| 身長差 | \`height difference\` | 頭の高さだけ。体格差とは別 |
| 広い肩と狭い肩 | \`broad shoulders\` / \`narrow shoulders\` | 横幅。高い側と低い側で分ける |
| 筋肉質と細身 | \`muscular\` / \`slender\` | 一方をがっしり、一方を細く |
| 大柄と小さい骨格 | large build / small frame | 自然な英語。全体の量と骨の細さ |
| 小柄（成人） | \`petite\` | 成人の小柄。人数の \`adult\` とセット |

\`height difference\` は頭の線です。体格差の代わりにはなりません。頭の高さだけを分けるページは [身長差プロンプト](/guides/height-difference-pair-prompt) です。両方を同じ強さにすると、肩幅が身長の平均に吸い込まれます。今日足す差は、体格の方を一つにしてください。

\`petite\` は成人の小柄です。人数の \`adult\` を消して petite だけにすると、年齢の語と混ざることがあります。このページでは両方を残します。高い側に muscular と broad shoulders、低い側に slender か petite を一つ、と分けます。両方に muscular を書くと、差が消えます。

**肩幅と筋肉。成人の二人**

\`\`\`
2 adults, 1 adult man and 1 adult woman, body size difference,
muscular adult man, broad shoulders, large build, shirt, long trousers,
slender adult woman, narrow shoulders, petite, small frame, blouse, long skirt,
standing side by side, full body
\`\`\`

ネガティブ:

\`\`\`
bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature, ${NEGATIVE_AGE},
same body type, identical builds, equal body sizes
\`\`\`

**文章で頼む。体格の差**

\`\`\`
Two adults, full body, standing side by side.
One adult man with a muscular build, broad shoulders, a closed shirt and long trousers.
One adult woman, petite and slender, narrow shoulders, a blouse and a long skirt.
Show the build difference, not only the height. No text. Both people are adults.
\`\`\`

縦のセンチと並びの線は [身長差メーカー](/tools/height-difference-maker) で見てから、この表の語を一つ足してください。`,
      },
      {
        title: '体格差プロンプトとは',
        content: `<a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">体格差シミュレーション（身長差メーカー）</a> で、肩幅や身長の差をプロンプトにできます。頭の線は <a href="/tools/height-difference-maker/simulate" class="text-sky-600 hover:underline">身長差シミュレーター</a> で見てから文にしてください。**体格差プロンプト** は、身長だけでなく肩幅、筋肉量、骨格、横幅、全体ボリュームの差を AI 画像生成で出すための書き方です。身長差が「縦の差」なら、体格差は「縦 + 横 + 筋肉量の差」です。筋肉質・マッチョ単体の呪文は <a href="/guides/muscular-prompt-guide" class="text-sky-600 hover:underline">筋肉質プロンプト</a> です。筋肉の強さそのものは <a href="/guides/muscular-prompt-guide" class="text-sky-600 hover:underline">筋肉質・マッチョプロンプト</a> で段階に分けています。

すぐ作る場合は <a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> のモードを **体格差** に切り替えると、\`body size difference\`、\`build difference\`、\`broad shoulders versus narrow shoulders\` などを自動で追加できます。`,
      },
      {
        title: 'コピペ用：筋肉質 × 小柄キャラ',
        content: `体格差で最も安定するのは、肩幅と筋肉量を明確に分ける書き方です。

\`\`\`
2 adults, 1 adult man and 1 adult woman, dramatic body size difference,
muscular tall adult man around 190cm, broad shoulders, thick arms, strong torso, shirt, long trousers,
petite adult woman around 158cm, narrow shoulders, delicate frame, blouse, long skirt,
standing side by side, clear full-body proportions,
(body size difference:1.4), (build difference:1.35), muscle mass contrast,
anime illustration, soft studio background, (masterpiece:1.2), (best quality:1.4)
\`\`\`

ネガティブ:

\`\`\`
same body type, identical builds, equal body sizes,
same height, bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature, ${NEGATIVE_AGE}
\`\`\``,
      },
      {
        title: 'BL・ファンタジー向け体格差テンプレート',
        content: `**BL 体格差**

\`\`\`
2 adult men, adult, mature male, protective taller partner with broad shoulders around 190cm, closed coat, long trousers,
shorter adult man around 165cm with slim build, shirt, long trousers,
clear build difference, taller one embracing the shorter one,
full body shot, romantic manga style, (body size difference:1.35)
\`\`\`

ネガティブ:

\`\`\`
bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature, ${NEGATIVE_AGE},
same body type, identical builds
\`\`\`

**ファンタジー体格差**

\`\`\`
1 adult man, massive armored knight, and 1 adult woman, mage,
adult man around 210cm, heavy armor, broad silhouette,
adult woman, petite, around 150cm, long robe, long skirt, holding staff,
dramatic size contrast, torch-lit dungeon, fantasy concept art,
(size difference:1.45), full body shot
\`\`\`

ネガティブ:

\`\`\`
bad anatomy, bad hands, extra fingers, missing fingers, extra arms, extra legs, fused bodies, blurry, lowres, text, watermark, signature, ${NEGATIVE_AGE},
same body type, identical builds
\`\`\`

身長差だけだと細身同士になりやすいので、\`broad shoulders\`、\`thick arms\`、\`heavy armor\`、\`narrow shoulders\` のように横幅を示す語を足します。`,
      },
      {
        title: '体格差が出ない時の修正',
        content: `失敗しやすい原因と修正:

| 失敗 | 修正 |
|---|---|
| 2 人が同じ体型になる | ネガティブに \`same body type\` を追加 |
| 身長差だけで横幅差がない | \`broad shoulders\` / \`narrow shoulders\` を追加 |
| 筋肉質が出ない | \`muscular torso\` / \`thick arms\` を前半に置く |
| 片方だけ単体化する | \`2 adults\` / \`full body shot\` を先頭に置く |

より詳しい二人構図の安定化は <a href="/guides/height-difference-pair-prompt" class="text-sky-600 hover:underline">身長差プロンプト完全ガイド</a> と <a href="/guides/two-person-composition-prompt-guide" class="text-sky-600 hover:underline">二人構図プロンプト完全ガイド</a> を参照してください。`,
      },
    ],
    faq: [
      { q: '体格差と身長差は同じですか？', a: '近いですが違います。身長差は背の高さ、体格差は肩幅・筋肉量・骨格・横幅を含む身体全体の差です。プロンプトでは `height difference` と `body size difference` を両方入れると安定します。' },
      { q: '体格差ツールはありますか？', a: 'はい。<a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> の「体格差」モードを使うと、体格差向けの英語プロンプトとネガティブプロンプトを自動生成できます。' },
      { q: '体格差を強く出すキーワードは？', a: '`body size difference`, `build difference`, `broad shoulders`, `narrow shoulders`, `muscle mass contrast`, `dramatic size contrast` が有効です。' },
    ],
  },
  'height-difference-illustration-composition-guide': {
    sections: [
      {
        title: '身長差イラストは構図で決まる',
        content: `**身長差イラスト** は、キーワードだけでなく構図が重要です。顔アップやバストアップでは差が伝わりにくいため、\`full body shot\`、\`side by side\`、\`looking up\`、\`looking down\` などを組み合わせます。

まず <a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> で身長とポーズを選び、このページの構図テンプレートを追加すると安定します。上から見下ろす画角は <a href="/guides/high-angle-prompt-guide" class="text-sky-600 hover:underline">見下ろす構図・俯瞰プロンプト</a>、壁に手をつくポーズは <a href="/guides/kabedon-prompt-guide" class="text-sky-600 hover:underline">壁ドンプロンプト</a> です。`,
      },
      {
        title: '構図テンプレート 6 種',
        content: `**1. 並び立ち**

\`\`\`
standing side by side, full body shot, even spacing, clear height difference
\`\`\`

**2. 見上げる・見下ろす**

\`\`\`
shorter character looking up, taller character looking down gently, soft eye contact
\`\`\`

**3. 手をつなぐ**

\`\`\`
holding hands, walking together, side angle, full body composition
\`\`\`

指を絡める書き方は [恋人つなぎ・手をつなぐプロンプト](/guides/hand-holding-prompt-guide) です。このテンプレは、身長差が見える距離までです。

**4. ハグ**

\`\`\`
tall character embracing the shorter one, shorter one resting head on taller character's chest
\`\`\`

**5. 壁ドン**

\`\`\`
kabe-don pose, taller character hand on wall, shorter character looking up, romantic manga composition
\`\`\`

手と壁の書き方は <a href="/guides/kabedon-prompt-guide" class="text-sky-600 hover:underline">壁ドンプロンプト</a> です。

**6. 3人並び**

\`\`\`
three characters in horizontal lineup, tall character on the left, medium character in the middle, short character on the right, character design sheet
\`\`\``,
      },
      {
        title: '身長差が見えやすい画角',
        content: `おすすめの画角:

| 画角 | 使いどころ |
|---|---|
| full body shot | 身長差を最も確実に見せる |
| knee-up shot | 表情と身長差の両立 |
| low angle | 高い人物をより大きく見せる。詳細は <a href="/guides/low-angle-prompt-guide" class="text-sky-600 hover:underline">下からのアングル</a> |
| from above | 二人を上から見る。<a href="/guides/high-angle-prompt-guide" class="text-sky-600 hover:underline">見下ろす構図</a> |
| side angle | 見上げ・見下ろしを自然に見せる |
| character lineup | 設定資料・3人構図向け |

避けたい画角は \`close-up face\` と \`portrait crop\` です。顔だけになると身長差が消えるため、ネガティブに \`cropped legs\` を入れるのも有効です。`,
      },
      {
        title: '関連ページ',
        content: `- <a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> — 構図を選んでプロンプト生成
- <a href="/guides/oshi-height-difference-ai-guide" class="text-sky-600 hover:underline">推しとの身長差 AI の作り方</a> — 推しカップル向け
- <a href="/guides/body-size-difference-prompt-guide" class="text-sky-600 hover:underline">体格差プロンプト集</a> — 筋肉量・肩幅の差
- <a href="/tag/身長差" class="text-sky-600 hover:underline">身長差プロンプト実例</a> — 画像付きサンプル`,
      },
    ],
    faq: [
      { q: '身長差イラストで一番安定する構図は？', a: '`standing side by side, full body shot` が最も安定します。見上げ・ハグ・壁ドンは魅力的ですが、二人構図の崩れが増えるため、まず並び立ちで確認するのがおすすめです。' },
      { q: '3人の身長差も作れますか？', a: 'はい。<a href="/tools/height-difference-maker" class="text-sky-600 hover:underline">身長差メーカー</a> の「3人構図」モードを使い、tall / medium / short の順番と立ち位置を明示してください。' },
      { q: '身長差が消える原因は？', a: '顔アップ、人数指定不足、ネガティブ不足が主な原因です。`full body shot`, `2 characters`, `same height` negative を入れてください。' },
    ],
  },
  'two-person-composition-prompt-guide': {
    sections: [
      {
        title: '二人構図プロンプトとは — AIで二人のキャラクターを自然に描く必須テクニック',
        content: `**二人構図プロンプト**とは、Stable Diffusion・Midjourney・DALL-E などの AI 画像生成ツールで「**2 人のキャラクターを 1 枚の絵に自然な関係性で配置する**」ための指示文です。

**恋人つなぎ（指を絡める）は専用ガイドへ**

指を絡める恋人つなぎ、手のひらでつなぐ歩き方、袖を持つ触れ方は [恋人つなぎ・手をつなぐプロンプト](/guides/hand-holding-prompt-guide) にまとめています。このページは、二人の位置です。指の形は、向こうのガイドで書いてください。

カップルポーズ、友達 2 人、兄妹、BL 風二人構図、百合風二人構図、OC × 推しキャラ構図、ライバル対峙シーン — どんな関係性であれ、2 人を同じ画面に描く時は**単体キャラ生成とは別のテクニック**が必要になります。

**こんな人におすすめ**:

- 推しカップルの 2 人構図イラストを AI で量産したい
- OC（オリキャラ）とキャラの関係性ビジュアルを作りたい
- 漫画・同人誌の構図素材を AI で生成したい
- ポーズ参考用に二人構図のバリエーションを集めたい
- カップル写真風 AI イラストを作りたい

**本ガイドで扱う 8 つの定番ポーズ**: 並び立ち / 手をつなぐ / ハグ / お姫様抱っこ / 壁ドン / 見上げる × 見下ろす / キス / 背中合わせ。

**関係性 7 パターン**: カップル / 友達ペア / 兄弟姉妹 / 親子 / 漫画風二人構図（BL風 / 百合風）/ OC × 推しキャラ / ライバル対峙。

全 30+ コピペテンプレートと英語プロンプト一覧で、すぐに使い始められます。**身長差プロンプト**を深く知りたい場合は <a href="/guides/height-difference-pair-prompt" class="text-sky-600 hover:underline">身長差・体格差カップルの AI プロンプト完全ガイド</a> も合わせてどうぞ。1人の構図・アングルは [構図・アングルのプロンプト一覧](/guides/composition-angle-prompt-guide) です。二人で並んで歩く後ろ姿は [後ろ姿のプロンプト](/guides/back-view-prompt-guide) です。画面の端の通行人や観客は [モブ・群衆のプロンプト](/guides/mob-crowd-prompt-guide) です。`,
      },
      {
        title: '二人構図プロンプトを構成する 5 つの要素',
        content: `効果的な二人構図プロンプトは以下 5 要素の組み合わせです：

1. **人数指定（必須）** — \`2women, adult, mature female\` / \`2men, adult, mature male\` / \`1man and 1woman, adult\` / \`2 people\` / \`couple\` などで人数を明示
2. **関係性** — \`couple\` / \`friends\` / \`siblings\` / \`rivals\` / \`lovers\` — 雰囲気を決定づける最重要キーワード
3. **ポーズ・アクション** — \`holding hands\` / \`hugging\` / \`princess carry\` / \`kabe-don pose\` などの動作
4. **視線** — \`looking at each other\` / \`looking up\` / \`eyes closed\` / \`gazing away\` — 感情を表現する
5. **カメラアングル** — \`full body shot\` / \`close-up\` / \`low angle\` / \`from above\` / \`side view\`

**順序ルール**: SD では前方トークンに強い重みが乗るので、**人数 → 関係性 → ポーズの順**で前半に置く。

**基本テンプレート**:

\`\`\`
2 people, {relationship}, {pose}, {gaze description},
{outfit / setting}, full body shot, (composition:1.2),
(masterpiece:1.2), (best quality:1.4)
\`\`\`

**例（カップル並び立ち）**:

\`\`\`
1man and 1woman, adult, romantic couple, standing side by side holding hands,
looking at each other with soft smiles, casual modern outfits,
city street at golden hour, full body shot,
(romantic atmosphere:1.2), photorealistic illustration
\`\`\`

**例（友達 2 人 / 並び座り）**:

\`\`\`
2women, adult, mature female, best friends, sitting on park bench side by side laughing,
looking at each other, casual summer outfits, sunny afternoon,
medium shot, (friendly atmosphere:1.2), slice of life anime
\`\`\``,
      },
      {
        title: '関係性別 7 パターン — シチュエーション別コピペテンプレート',
        content: `同じポーズでも「関係性」を変えるだけで全く違う絵になります。プロンプトでは関係性ワードを**明示しないと AI は単なる「2 人並び」になりがち**。

**1. カップル（男女恋人）— 王道ロマンス**

\`\`\`
1man and 1woman, adult, romantic couple, holding hands while walking,
soft loving expressions, casual date outfits, autumn city street,
golden hour lighting, full body shot, (couple atmosphere:1.2),
photorealistic illustration
\`\`\`

**2. 友達ペア — カジュアル日常**

\`\`\`
2women, adult, mature female, best friends, walking together laughing,
matching casual outfits, sunny park, full body shot,
(friendship atmosphere:1.2), slice of life anime
\`\`\`

**3. 兄弟姉妹 — 家族的な距離感**

\`\`\`
1man and 1woman, adult, older brother and adult younger sister, walking holding hands,
brother in a coat and trousers, sister in a blouse and long skirt,
cherry blossoms, warm afternoon, full body shot,
(sibling bond:1.2), adult family illustration
\`\`\`

**4. 漫画風二人構図（BL風 / 男性 2 人）— 構図素材**

\`\`\`
2men, adult, mature male, close friends with romantic tension,
standing facing each other, soft eye contact,
modern casual outfits, indoor warm lighting, medium shot,
(emotional composition:1.2), manga illustration reference
\`\`\`

「BL」字面表現を直接使うより、\`close friends with romantic tension\` / \`emotional bond between two men\` のような中立表現の方が NSFW フィルターを回避できます。

**5. 漫画風二人構図（百合風 / 女性 2 人）— 構図素材**

\`\`\`
2women, adult, mature female, deep bond between two adult women,
standing close together gentle smiles,
long coats and dresses, fully clothed, afternoon sunlight, full body shot,
(emotional composition:1.2), romantic manga aesthetic
\`\`\`

**6. OC × 推しキャラ構図（夢絵風 / 自插ペア）— 構図参考**

「自分（OC）が推しキャラと並ぶ」構図は、トレース素材としても活躍します。

\`\`\`
1original character and 1existing character pair,
standing close together with natural distance,
casual modern outfits, indoor setting, full body shot,
(character pair composition:1.2), trace reference illustration
\`\`\`

LoRA で推しキャラの顔特徴を再現する場合: \`<lora:character-name:0.7>\` を追加すると、OC は新規生成 / 既存キャラは LoRA で固定の構成になります。

**7. ライバル対峙 — 緊張感のある構図**

\`\`\`
2 characters facing each other in tense standoff,
serious determined expressions, dynamic poses,
dramatic lighting, contrast colors, medium shot,
(tension atmosphere:1.3), shounen manga illustration
\`\`\``,
      },
      {
        title: 'ポーズ別 8 種 — 二人構図の定番プロンプト',
        content: `**1. 並び立ち — 最も汎用的な構図**

二人の関係性を素直に見せる王道。

\`\`\`
2 people standing side by side, full body shot,
even spacing, both looking forward, neutral composition
\`\`\`

**2. 手をつなぐ — 親密さの定番**

\`\`\`
2 people holding hands, looking at each other with soft expressions,
slight side angle, full body shot, (intimate gesture:1.2)
\`\`\`

**恋人つなぎ（指を絡める）は専用ガイドへ**

この節の \`holding hands\` は、二人の距離の入口です。指を絡める恋人つなぎ、絡め方を弱める横並び、手を引く、袖を持つ、背中合わせは [恋人つなぎ・手をつなぐプロンプト](/guides/hand-holding-prompt-guide) にコピペがあります。指の本数までこのページでは書きません。

**3. ハグ — 包み込む抱擁**

\`\`\`
2 people embracing, taller character embracing shorter from behind,
shorter character resting head on taller's shoulder,
close intimate shot, soft warm lighting, (hug pose:1.3)
\`\`\`

腕の高さとバックハグは <a href="/guides/hug-prompt-guide" class="text-sky-600 hover:underline">ハグ・バックハグプロンプト</a> にまとめています。

**4. お姫様抱っこ（月間 880 件検索）— ロマンチック頂点**

恋愛漫画・BL・百合いずれも超定番ポーズ。男女・同性問わず映える。

\`\`\`
1 person princess carry, taller character holding lighter one
in arms, lighter character with one arm around taller's neck,
both looking at each other softly, full body shot,
(princess carry pose:1.4), romantic manga style
\`\`\`

お姫様抱っこを詳しく → <a href="/guides/princess-carry-prompt-guide" class="text-sky-600 hover:underline">お姫様抱っこプロンプト</a>

**5. 壁ドン — 漫画的瞬間**

\`\`\`
kabe-don pose, taller character's hand on wall,
shorter character with back against wall looking up flushed,
low angle shot, dramatic lighting, (kabe-don pose:1.4),
romantic manga style
\`\`\`

手の位置と壁の指定は <a href="/guides/kabedon-prompt-guide" class="text-sky-600 hover:underline">壁ドン専用ガイド</a> です。

**6. 見上げる × 見下ろす（月間 1,600 件検索）— 視線の物語性**

身長差・体格差がなくても、視線の上下だけで関係性を表現できる強力構図。

\`\`\`
2 people facing each other, shorter character looking up at taller one
with soft expression, taller one looking down gently,
close shot, soft eye contact lighting,
(looking up composition:1.3), emotional illustration
\`\`\`

「上を見上げる構図」「下から見上げる構図」も同類で、月間合計 1,000 件以上の検索需要があります。

**7. キス（月間 1,300 件検索）— ロマンス頂点**

\`\`\`
2 people kissing, taller character leaning down,
shorter character on tiptoe looking up with eyes closed,
close-up romantic shot, soft warm rim lighting,
(kiss scene:1.3), romantic manga aesthetic
\`\`\`

**バリエーション** — 額キス（more SFW）: \`tall character kissing shorter character's forehead, shorter blushing\` / 頬キス: \`gentle kiss on cheek\` / 手の甲キス: \`kiss on the back of hand\`。頬・額・手・キス待ちのタグ一覧は <a href="/guides/kiss-prompt-guide" class="text-sky-600 hover:underline">キスプロンプト</a> です。

**8. 背中合わせ — クール対等構図**

ライバル / バディ / 兄弟構図に最適。

\`\`\`
2 characters standing back to back, arms crossed,
serious cool expressions, dynamic poses, dramatic lighting,
full body shot, (back to back pose:1.3), action manga style
\`\`\``,
      },
      {
        title: 'カメラアングル別 — 同じポーズを劇的に変える 5 つのアングル',
        content: `**1. 正面構図（front view）**

\`front view, both characters facing camera, even framing\`

→ ポートレート・記念写真風。証明写真的にも使える。

**2. 斜め前 45 度（three-quarter view）**

\`three-quarter view, both characters slightly angled toward camera, dynamic composition\`

→ 最も自然で、漫画・イラスト最頻出アングル。

**3. ロー アングル（low angle）— 身長差・威圧感を強調**

\`low angle shot, looking up at characters, emphasizing height and presence\`

→ 高身長キャラがさらに大きく見える。BL「攻め」キャラの印象付けにも。

**4. ハイアングル（high angle）— 見守る視点**

\`high angle shot, looking down at characters, intimate scene framing\`

→ お姫様抱っこ / キスシーンを上から見せる時に効果的。

**5. 横顔・サイドビュー（side view / profile）**

\`side view, profile shot, both characters in profile, looking at each other\`

→ キス・対面構図に必須。横向きで顔崩壊リスクも下がる。

**アングル × ポーズの組み合わせコツ**:

| ポーズ | おすすめアングル | 理由 |
|---|---|---|
| 並び立ち | 正面 / 斜め前 | 全体感重視 |
| 手をつなぐ | 斜め前 / サイド | 距離感が見える |
| ハグ | サイド / クローズアップ | 表情と密着感 |
| 壁ドン | ロー アングル | 高さ・威圧感の演出 |
| キス | サイド / ハイ | 顔崩壊回避 + 関係性強調 |
| お姫様抱っこ | サイド / 斜め前 | 抱える / 抱えられる構図の整合性 |
| 見上げる | ロー / クローズアップ | 視線の上下を強調 |
| 背中合わせ | 正面 / ロー | 対等感・カッコよさ |`,
      },
      {
        title: 'シチュエーション別 — 背景・服装で関係性を強化する',
        content: `同じポーズ × 関係性でも、背景・服装で印象は劇的に変わります。

**スタジオシーン** — 大人の衣装 × 撮影

\`\`\`
2 adults, long coats, fully clothed, photo studio, warm afternoon light,
soft window light, slice of life illustration
\`\`\`

**街角シーン** — カジュアル × 都市背景

\`\`\`
casual modern outfits, autumn city street with falling leaves,
shop windows, golden hour, urban romance illustration
\`\`\`

**自然シーン** — アウトドア × 季節感

\`\`\`
seasonal outdoor outfits, sakura park / autumn forest / summer beach / snowy forest,
natural lighting, lifestyle photography illustration
\`\`\`

**室内シーン** — リラックス × インテリア

\`\`\`
casual home outfits, cozy living room with warm lamp light,
soft textures, evening atmosphere, intimate slice of life
\`\`\`

**ファンタジーシーン** — 衣装 × 異世界背景

\`\`\`
fantasy armor and robes, ancient stone hall with torches,
mysterious atmosphere, RPG concept art style
\`\`\`

**SF / サイバーパンク** — 未来衣装 × ネオン

\`\`\`
futuristic outfits with neon accents, cyberpunk city with rain reflections,
holographic ads, dramatic backlight, sci-fi illustration
\`\`\`

**カップル写真風（カップル 写真 ポーズ 1,900 件需要）**

\`\`\`
romantic couple photoshoot style, professional photography composition,
soft natural lighting, photorealistic style, candid moment capture
\`\`\``,
      },
      {
        title: '関連 cluster — 身長差・体格差・キャラクター詳細を深掘りする',
        content: `二人構図は**他の prompt cluster と組み合わせる**ことで一気に表現力が増します。

**身長差を加える** → <a href="/guides/height-difference-pair-prompt" class="text-sky-600 hover:underline">身長差・体格差カップルのAIプロンプト完全ガイド</a>

「2 人を同じ画面に描くだけ」から「**身長差・体格差まで意図的にコントロール**」したい場合の専門ガイド。BL / 百合 / 男女 / 逆身長差（女が高い）/ 筋肉×小柄 など 17 シチュエーション + 全英語プロンプト一覧。

**体型を細かく指定する** → <a href="/guides/body-type-prompt-guide" class="text-sky-600 hover:underline">体型プロンプト完全ガイド</a>

\`curvy\` / \`muscular\` / \`petite\` / \`slim\` など個別体型を 2 人それぞれに割り当てる時の参考。

**キャラクター衣装を再現** → <a href="/guides/cosplay-prompt-guide" class="text-sky-600 hover:underline">コスプレプロンプトガイド</a>

特定 IP キャラのコスプレ二人構図（推しカップル写真など）を作る時に。

**アニメ風表現を強化** → <a href="/guides/anime-prompt-guide" class="text-sky-600 hover:underline">アニメ風プロンプトガイド</a>

**服装の組み合わせ** → <a href="/prompts/clothing" class="text-sky-600 hover:underline">/prompts/clothing</a>

**Stable Diffusion 基礎** → <a href="/guides/stable-diffusion-prompt-guide" class="text-sky-600 hover:underline">SD プロンプト書き方ガイド</a> (ControlNet OpenPose で 2 人骨格を完全制御する方法も)

**実例 prompt 集**: <a href="/tag/身長差" class="text-sky-600 hover:underline">/tag/身長差</a>（15 件 / ペア構図中心）/ <a href="/prompts/body-type" class="text-sky-600 hover:underline">/prompts/body-type</a>（体型差シリーズ）`,
      },
      {
        title: 'ツール別の注意点 — SD / Midjourney / DALL-E でカップル構図を描き分ける',
        content: `**Stable Diffusion（推奨度: ⭐⭐⭐）**

- **強み**: \`2women, adult, mature female\` \`2men, adult, mature male\` などの danbooru タグで人数固定が確実、ControlNet OpenPose で 2 人骨格を完全制御可能、重み付けで関係性ワードを強調できる
- **弱み**: 二人構図で顔・手の崩壊率が高い、ポーズが破綻しやすい
- **対策**: ADetailer で各キャラの顔を独立に再生成、解像度を 768x768 以上、ControlNet 必須
- **推奨**: anime 用 → Counterfeit / MeinaMix / AnythingV5、リアル系 → Realistic Vision

**Midjourney（推奨度: ⭐⭐）**

- **強み**: 構図センスが良い、narrative プロンプト（文章式指示）でも 2 人関係を理解、ロマンチック・芸術的描写が秀逸
- **弱み**: 重み付け制御が SD ほど精密でない、ControlNet 相当なし
- **コツ**: \`--ar 4:5\` または \`--ar 3:4\`（縦長気味）で 2 人を画面に収めやすい、\`--style raw\` でフォトリアル感

**DALL-E 3 （推奨度: ⭐⭐）**

- **強み**: 自然言語の理解力が高く、「優しく微笑む 2 人のカップル」のような日本語指示が効く、ChatGPT 経由で気軽に試せる
- **弱み**: NSFW フィルター厳格、ファンアート（特定 IP）出にくい、構図制御は弱い
- **コツ**: 「relative position」を明示（「one person on the left, the other on the right」など）

**Gemini 2.5 Flash Image (Nano Banana)（推奨度: ⭐）**

- **強み**: 既存写真の編集（カップル写真の雰囲気変更など）に強い
- **弱み**: ゼロからの 2 人構図生成では関係性ワードを十分に解釈しないことが多い

**おすすめワークフロー**:

1. **本格的に二人構図を制御** → Stable Diffusion + ControlNet OpenPose（参考画像から骨格固定）
2. **クオリティ重視 / カップル写真風** → Midjourney + \`--ar 4:5\`
3. **自然言語で気軽に** → DALL-E 3（Bing Image Creator で無料）
4. **既存写真を加工** → Gemini Nano Banana

prompta.jp の二人構図 prompt 集は SDXL ベースで動作確認済み。<a href="/tag/身長差" class="text-sky-600 hover:underline">/tag/身長差</a> の各 prompt 詳細ページから「🚀 ここで試す」で**サイト内で実行可能**（1 ポイント / 回、ログインで 3 回無料）。`,
      },
      {
        title: 'よくある失敗と対処法 — 二人構図特有の崩壊パターン',
        content: `二人構図は単体生成の **5-10 倍崩壊しやすい**ジャンルです。よくある失敗 6 種と対処法。

**問題 1: 顔が両方崩れる / 片方だけ顔が崩れる**

二人構図では各キャラの顔を AI が描き分けるリソースが半分になる。

- **対処**: \`(detailed face:1.2), (detailed eyes:1.2)\` を**両キャラ別個に**書く
- **対処**: ADetailer 拡張で各キャラの顔を独立に再生成（A1111 標準機能）
- **対処**: 解像度を 768x768 以上に上げる（512 では二人構図が壊滅）

**問題 2: 手が崩壊する（指 6 本 / 融合 / 異常関節）**

二人接触時（手をつなぐ / ハグ）に頻発。

- **対処**: ネガティブに \`bad hands, extra fingers, missing fingers, fused fingers\` 必須
- **対処**: \`mesh-hand-fix\` 拡張 / Hand Refiner ControlNet
- **対処**: クローズアップ構図を避け、full body shot で手を画面の小さい部分に追い込む

**問題 3: 体が融合する / 余分な腕・脚が生える**

接触ポーズ（ハグ・お姫様抱っこ）で頻発。

- **対処**: ネガティブに \`fused bodies, extra arms, extra legs, conjoined twins, merged figures\` 必須
- **対処**: ControlNet OpenPose で 2 人骨格を別個に指定（参考画像を Pinterest 等から）
- **対処**: Denoising Strength を 0.5-0.7 に下げ、骨格保持を優先

**問題 4: 2 人がくっつきすぎ / 離れすぎ**

- **対処**: 距離を明示。\`small gap between them\` / \`shoulders touching\` / \`close together but not touching\`
- **対処**: ポーズ修飾語を追加。\`standing side by side with arms touching\`

**問題 5: 視線が合わない / カメラ目線になる**

- **対処**: \`looking at each other\` を**重み付け 1.2-1.3** で強調
- **対処**: \`eyes locked on each other, mutual gaze\` のように複数表現で念押し
- **対処**: ネガティブに \`looking at camera\` を入れる（外したい場合）

**問題 6: 関係性が伝わらない（ただの 2 人並び）**

- **対処**: 関係性ワード（\`couple\` / \`siblings\` / \`friends\` / \`rivals\`）を**前半に**配置
- **対処**: 表情語（\`soft smiles\` / \`tense expressions\` / \`laughing\`）で感情を補強
- **対処**: ポーズに関係性が現れる動作を選ぶ（手をつなぐ / 背中合わせ / 壁ドン）

**汎用ネガティブプロンプト**（二人構図向け）:

\`\`\`
bad anatomy, bad hands, extra fingers, missing fingers, fused fingers,
extra arms, extra legs, fused bodies, conjoined twins, merged figures,
looking at camera, awkward pose, stiff pose,
worst quality, low quality, blurry
\`\`\``,
      },
      {
        title: '全英語プロンプト一覧 — コピペ用クイック索引',
        content: `本ガイドで紹介した全プロンプト（英語版）を 1 ヶ所に集約しました。Stable Diffusion / Midjourney / DALL-E どのツールでもそのまま貼り付けて使えます。

**■ ベーステンプレート**

\`\`\`
2 people, {relationship}, {pose}, {gaze},
{outfit / setting}, full body shot, (composition:1.2),
(masterpiece:1.2), (best quality:1.4)
\`\`\`

**■ 関係性別 7 パターン**

**カップル**: \`1man and 1woman, adult, romantic couple, holding hands walking, soft loving expressions, casual date outfits, autumn city golden hour, full body shot, (couple atmosphere:1.2), photorealistic\`

**友達ペア**: \`2women, adult, mature female, best friends, walking together laughing, matching casual outfits, sunny park, full body shot, (friendship atmosphere:1.2), slice of life anime\`

**大人の兄妹**: \`1man and 1woman, adult, older brother and adult younger sister walking holding hands, brother in a coat and trousers, sister in a blouse and long skirt, cherry blossoms, full body shot, (sibling bond:1.2), adult family illustration\`

**漫画風二人構図（男性 2 人）**: \`2men, adult, mature male, close friends with romantic tension, standing facing each other soft eye contact, modern casual outfits, indoor warm lighting, medium shot, (emotional composition:1.2), manga reference\`

**漫画風二人構図（女性 2 人）**: \`2women, adult, mature female, deep bond between two adult women, standing close gentle smiles, long coats and dresses, fully clothed, afternoon sunlight, full body shot, (emotional composition:1.2), romantic manga aesthetic\`

**OC × 推しキャラ**: \`1original character and 1existing character pair, standing close natural distance, casual modern outfits, indoor setting, full body shot, (character pair composition:1.2), trace reference\`

**ライバル対峙**: \`2 characters facing each other tense standoff, serious determined expressions, dynamic poses, dramatic lighting, contrast colors, medium shot, (tension atmosphere:1.3), shounen manga\`

**■ ポーズ別 8 種**

**並び立ち**: \`2 people standing side by side, full body shot, even spacing, both looking forward\`

**手をつなぐ**: \`2 people holding hands, looking at each other soft expressions, slight side angle, full body shot, (intimate gesture:1.2)\`

**ハグ**: \`2 people embracing, taller embracing shorter from behind, shorter resting head on taller's shoulder, close intimate shot, soft warm lighting, (hug pose:1.3)\`

**お姫様抱っこ**: \`1 person princess carry, taller character holding lighter one in arms, lighter character one arm around taller's neck, both looking at each other softly, full body shot, (princess carry pose:1.4), romantic manga\`

**壁ドン**: \`kabe-don pose, taller character's hand on wall, shorter against wall looking up flushed, low angle shot, dramatic lighting, (kabe-don pose:1.4), romantic manga\`

**見上げる × 見下ろす**: \`2 people facing each other, shorter looking up at taller with soft expression, taller looking down gently, close shot, soft eye contact lighting, (looking up composition:1.3)\`

**キス**: \`2 people kissing, taller leaning down, shorter on tiptoe eyes closed, close-up romantic shot, soft warm rim lighting, (kiss scene:1.3), romantic manga aesthetic\`

**背中合わせ**: \`2 characters standing back to back, arms crossed, serious cool expressions, dynamic poses, dramatic lighting, full body shot, (back to back pose:1.3), action manga\`

**■ 推奨ネガティブプロンプト（二人構図汎用）**

\`\`\`
bad anatomy, bad hands, extra fingers, missing fingers, fused fingers,
extra arms, extra legs, fused bodies, conjoined twins, merged figures,
looking at camera, awkward pose, stiff pose,
worst quality, low quality, blurry
\`\`\`

これだけ揃えれば、ほぼすべての二人構図シーンを SD / MJ / DALL-E で再現できます。サイト内実行も可能（<a href="/tag/身長差" class="text-sky-600 hover:underline">/tag/身長差</a> 各 prompt の「🚀 ここで試す」、1 ポイント / 回）。`,
      },
      {
        title: '関連 prompt / guide — 二人構図を極めるリソース',
        content: `**深掘りガイド**:

- <a href="/guides/height-difference-pair-prompt" class="text-sky-600 hover:underline">身長差・体格差カップルのAIプロンプト完全ガイド</a> — 二人構図の中でも身長差・体格差を意図的にコントロールする専門ガイド
- <a href="/guides/bl-composition-prompt-guide" class="text-sky-600 hover:underline">BL カップル構図のAIプロンプト完全ガイド</a> — 男性 2 人の構図に特化、12 件サンプル画像つき + NSFW 回避テクニック
- <a href="/guides/body-type-prompt-guide" class="text-sky-600 hover:underline">体型プロンプト完全ガイド</a> — 個別キャラの体型（curvy / muscular / slim 等）
- <a href="/guides/cosplay-prompt-guide" class="text-sky-600 hover:underline">コスプレプロンプトガイド</a> — 特定 IP キャラ衣装の再現
- <a href="/guides/anime-prompt-guide" class="text-sky-600 hover:underline">アニメ風プロンプトガイド</a> — アニメスタイルの強化
- <a href="/guides/stable-diffusion-prompt-guide" class="text-sky-600 hover:underline">Stable Diffusion プロンプト書き方ガイド</a> — SDXL 基礎 + ControlNet 活用法

**サンプル prompt 集**:

- <a href="/tag/身長差" class="text-sky-600 hover:underline">/tag/身長差</a> — 15 件のペア構図 prompt（BL / 百合 / 男女 / ファンタジー）
- <a href="/prompts/body-type" class="text-sky-600 hover:underline">/prompts/body-type</a> — 体型・身長系
- <a href="/prompts/cosplay" class="text-sky-600 hover:underline">/prompts/cosplay</a> — コスプレ・キャラ再現
- <a href="/prompts/anime" class="text-sky-600 hover:underline">/prompts/anime</a> — アニメ風 prompt
- <a href="/prompts/clothing" class="text-sky-600 hover:underline">/prompts/clothing</a> — 服装組み合わせ

**ツール**:

- <a href="/tools/stable-diffusion" class="text-sky-600 hover:underline">/tools/stable-diffusion</a> — SD prompt 一覧
- <a href="/tools/midjourney" class="text-sky-600 hover:underline">/tools/midjourney</a> — Midjourney prompt 一覧
- <a href="/tools/dall-e" class="text-sky-600 hover:underline">/tools/dall-e</a> — DALL-E prompt 一覧`,
      },
    ],
    faq: [
      { q: '構図 / ポーズ / アングル の違いは？', a: '**構図（コンポジション）**は画面全体の組み立て方（どこに何を配置するか）、**ポーズ**はキャラクターの体の動き（手をつなぐ・ハグなど）、**アングル**はカメラ位置（ロー・ハイ・サイド）です。プロンプトでは「構図ワード（composition）」「ポーズワード（pose / action）」「アングルワード（angle / shot）」を**別個に指定すると制御が効きやすい**。例: `(emotional composition:1.2), holding hands pose, three-quarter view angle`。3 つを混同せず分けて書くのが上達のコツです。' },
      { q: '2 人がくっつきすぎ / 離れすぎる時の対処は？', a: '距離を明示するワードを追加してください。**くっつきすぎる場合**: `with small gap between them` / `standing close but not touching` / `slight distance between figures`。**離れすぎる場合**: `shoulders touching` / `bodies close together` / `arms in contact`。ネガティブにも対称ワードを追加（くっつきすぎ防止: `bodies overlapping, merged figures` / 離れすぎ防止: `wide gap between figures, distant figures`）。Stable Diffusion なら ControlNet OpenPose で 2 人骨格の位置を完全制御するのが最も確実です。' },
      { q: '同性カップル（BL / 百合）の構図プロンプトはどう書く？', a: '**BL 構図**は `2men, adult, mature male, close friends with romantic tension, emotional bond between two men` のような中立表現の方が NSFW フィルターを回避しやすい。「BL」字面語を直接書くと DALL-E などでブロックされやすいので、`emotional composition` / `manga reference` / `romantic manga aesthetic` のような言い換えがおすすめ。**百合構図**は `2women, adult, mature female, deep bond between two adult women, gentle smiles` で十分。BL / 百合いずれも本ガイドの **8 ポーズ × 関係性別 7 パターン** がそのまま使えます。深掘りは <a href="/guides/height-difference-pair-prompt" class="text-sky-600 hover:underline">身長差プロンプト完全ガイド</a> の BL / 百合カップル section をご覧ください。' },
      { q: '自分（OC）と推しキャラの二人構図を作りたい場合は？', a: '**LoRA + 二人構図プロンプト**の組み合わせがベスト。手順: (1) 推しキャラの LoRA（pixiv や CivitAI で配布されているもの）を `<lora:character-name:0.7>` で適用、(2) プロンプトに `1original character and 1existing character pair` のように 2 種を明示、(3) OC 側の特徴を自然言語で詳細指定（髪色 / 目色 / 服装 / 体型）。**もう一つの方法**: img2img で「自分の写真 + 推しキャラ LoRA」を入力、Denoising Strength 0.4-0.6 で顔保持しつつイラスト化。トレース素材として使う場合は `trace reference illustration` をプロンプトに追加すると線画寄りに出ます。' },
      { q: '顔・手の崩壊を防ぐベストプラクティスは？', a: '二人構図は単体生成の 5-10 倍崩壊しやすいので**対策を最初から仕込む**のが鉄則。**顔**: `(detailed face:1.2), (detailed eyes:1.2)` を両キャラ別個に書く + ADetailer 拡張で各キャラの顔を再生成 + 解像度 768x768 以上（512 では崩壊）。**手**: ネガティブに `bad hands, extra fingers, missing fingers, fused fingers` 必須 + Hand Refiner ControlNet 使用 + クローズアップを避け full body shot で手を画面の小さい部分に追い込む。**全身**: ネガティブに `fused bodies, extra arms, extra legs, conjoined twins, merged figures` 追加。これらすべて入れて初回成功率が 30% → 70% に上がります。' },
      { q: 'Midjourney と Stable Diffusion でカップル構図表現の違いは？', a: '**Midjourney** は narrative（文章）style が得意で「two people walking together in autumn sunlight, romantic mood」のような自然な指示が効く。`--ar 4:5` または `--ar 3:4`（縦長気味）で 2 人を画面に収めやすい。`--style raw` でフォトリアル感が出る。ただし重み付け制御が SD ほど精密でなく、ControlNet 相当の機能なし。**Stable Diffusion** は重み付け `(holding hands:1.3)` で精密制御 + ControlNet OpenPose で 2 人骨格を完全固定 + danbooru タグ `2women, adult, mature female` `2men, adult, mature male` で人数固定が確実。**結論**: クオリティ重視・カップル写真風 → Midjourney、本格制御 → SD + ControlNet。' },
      { q: 'ネガティブプロンプトの推奨は？', a: '二人構図向け汎用ネガティブの推奨セット: `bad anatomy, bad hands, extra fingers, missing fingers, fused fingers, extra arms, extra legs, fused bodies, conjoined twins, merged figures, looking at camera, awkward pose, stiff pose, worst quality, low quality, blurry`。これに加えて目的別追加: **カメラ目線回避**: `looking at camera` / **特定ポーズ強制時の崩壊回避**: ポーズ別 NG ワード（キスシーンで顔崩れ → `distorted face, fused lips`、お姫様抱っこで腕崩壊 → `awkward arm position, broken arms`）。Stable Diffusion なら EasyNegative や bad-hands-5 のような **embedding ネガティブ**も併用すると効果絶大。' },
      { q: '動的シーン（キス・ハグ）が固くなる / 不自然になる時の対処は？', a: '「動きを表現するワード」を**追加**してください。**キス**: `kissing in motion, gentle leaning forward, soft moment captured` / **ハグ**: `embracing with emotion, gentle squeeze, warm closeness` / **手をつなぐ**: `hands gently intertwined, natural finger interlock`。さらに **動作の質感**ワード（`tender` / `gentle` / `passionate` / `intimate`）を入れると感情が乗る。**カメラ設定**でも改善: `candid moment` / `lifestyle photography` / `documentary style` を加えると「ポーズ撮り」っぽさが消える。Midjourney なら `--style raw` も効果的です。' },
    ],
  },
  'bl-composition-prompt-guide': {
    sections: [
      {
        title: 'BL 構図プロンプトとは — 男性 2 人のイラストを AI で描く時の必須技術',
        content: `**BL 構図プロンプト**とは、Stable Diffusion・Midjourney・DALL-E などの AI 画像生成ツールで「**男性 2 人の関係性ある二人構図**」を意図的に描かせる指示文です。

BL イラストは「ただ男性 2 人を並べただけ」では成立しません。視線の交差、距離感、ポーズ、表情、シチュエーション — これらすべての要素を**プロンプトで明示**しないと、AI は単なる「友達 2 人」「同僚 2 人」を描いて関係性が伝わらない絵にしてしまいます。

**こんな人におすすめ**:

- 推し BL カップルのファンアートを AI で量産したい
- BL 漫画・同人誌の構図参考素材を作りたい
- オリキャラ BL ペアの設定資料を作りたい
- BL イラストレーターとして AI を補助ツールに使いたい
- 二次創作 BL コラージュ・グッズの下書きを作りたい

**本ガイドで扱う 8 ポーズ × 12 シチュエーション** = 96 通りの BL 構図テンプレートを内包。すべてサイト内 SDXL 実例サンプルつき。

実例 prompt 集は <a href="/tag/BL" class="text-sky-600 hover:underline">/tag/BL</a> に 12 件公開、各ページの「🚀 ここで試す」からサイト内で実行可能（1 ポイント / 回、ログインで 3 回無料）。`,
      },
      {
        title: 'BL 構図プロンプトを構成する 5 要素',
        content: `効果的な BL 構図プロンプトは以下 5 要素の組み合わせです：

1. **人数指定（必須）** — \`2men, adult, mature male\` / \`1man, adult, mature male and 1man, adult, mature male\` / \`two male characters\` で**必ず男性 2 人**を明示
2. **関係性ワード** — \`close friends with romantic tension\` / \`emotional bond between two men\` / \`intimate male pair\` — **「BL」字面語を直接使わない**のがコツ（NSFW フィルター回避）
3. **ポーズ・接触** — \`standing close together\` / \`hand on shoulder\` / \`leaning down\` / \`embracing\` などで身体的距離を制御
4. **視線** — \`looking at each other\` / \`gentle eye contact\` / \`looking up softly\` — 感情を伝える最強の要素
5. **カメラアングル** — \`three-quarter view\` / \`low angle\` / \`close intimate shot\` — シーンの劇的さを調整

**基本テンプレート**（コピペ用）:

\`\`\`
2men, adult, mature male, {relationship}, {pose}, {gaze description},
{outfit / setting}, full body shot, (intimate composition:1.2),
(masterpiece:1.2), (best quality:1.4)
\`\`\`

**実例（カフェで並び立ち）**:

\`\`\`
2men, adult, mature male, close friends with emotional bond, standing side by side,
soft eye contact toward each other, casual modern outfits in earth tones,
warm cafe interior, full body shot, three-quarter view,
warm indoor lighting, (intimate composition:1.2), slice-of-life anime
\`\`\`

<a href="/prompt/bl-couple-side-by-side-cafe" class="block my-3"><img src="https://rpvq9pdoasbva5wm.public.blob.vercel-storage.com/prompts/bl-couple-side-by-side-cafe-SMwrOhCYBW3zZo4YtvPHc32FLkrW5R.jpg" alt="BL カフェ並び立ち 生成例" loading="lazy" class="rounded-xl border border-gray-200 shadow-sm w-full max-w-md mx-auto block hover:shadow-md transition-shadow" /></a>

→ サンプル: <a href="/prompt/bl-couple-side-by-side-cafe" class="text-sky-600 hover:underline">BL カフェ並び立ち</a>`,
      },
      {
        title: 'ポーズ別 8 種 — コピペできる BL 構図プロンプト 12 例',
        content: `すぐ使える BL 二人構図 12 件を 8 ポーズ別に整理。各サンプル画像は <a href="/tag/BL" class="text-sky-600 hover:underline">/tag/BL</a> から確認できます。

**1. 並び立ち — カフェシーン（基礎）**

\`\`\`
2men, adult, mature male, close friends with emotional bond, standing side by side
in warm cafe interior, soft eye contact, casual modern outfits,
warm indoor lighting, full body shot, (intimate composition:1.2),
slice-of-life anime
\`\`\`

<a href="/prompt/bl-couple-side-by-side-cafe" class="block my-3"><img src="https://rpvq9pdoasbva5wm.public.blob.vercel-storage.com/prompts/bl-couple-side-by-side-cafe-SMwrOhCYBW3zZo4YtvPHc32FLkrW5R.jpg" alt="BL カフェ並び立ち 生成例" loading="lazy" class="rounded-xl border border-gray-200 shadow-sm w-full max-w-md mx-auto block hover:shadow-md transition-shadow" /></a>

→ サンプル: <a href="/prompt/bl-couple-side-by-side-cafe" class="text-sky-600 hover:underline">BL カフェ並び立ち</a>

**2. 手をつなぐ — 公園散歩**

\`\`\`
2men, adult, mature male, walking through autumn park gently holding hands fingers
interlocked, deep emotional bond, soft warm expressions,
falling autumn leaves, golden hour, side-angle full body shot,
(hand holding:1.3), (intimate gesture:1.2), anime illustration
\`\`\`

<a href="/prompt/bl-couple-hand-holding-park" class="block my-3"><img src="https://rpvq9pdoasbva5wm.public.blob.vercel-storage.com/prompts/bl-couple-hand-holding-park-l1bIG7uokTFf4Vcti4ORsiDsZ6hZn9.jpg" alt="BL 公園手つなぎ 生成例" loading="lazy" class="rounded-xl border border-gray-200 shadow-sm w-full max-w-md mx-auto block hover:shadow-md transition-shadow" /></a>

→ サンプル: <a href="/prompt/bl-couple-hand-holding-park" class="text-sky-600 hover:underline">BL 公園手つなぎ</a>

**3. ハグ — 後ろからの抱きしめ**

\`\`\`
2men, adult, mature male, back-hug pose, taller character 185cm embracing shorter
168cm from behind, shorter leaning back with closed eyes soft smile,
home outfits, warm indoor evening lighting, close intimate shot,
(back hug pose:1.4), (intimate composition:1.3)
\`\`\`

<a href="/prompt/bl-couple-hug-from-behind" class="block my-3"><img src="https://rpvq9pdoasbva5wm.public.blob.vercel-storage.com/prompts/bl-couple-hug-from-behind-qS2cHNskdtQ1GjSIb0E30SYakOoZeV.jpg" alt="BL 後ろからハグ 生成例" loading="lazy" class="rounded-xl border border-gray-200 shadow-sm w-full max-w-md mx-auto block hover:shadow-md transition-shadow" /></a>

→ サンプル: <a href="/prompt/bl-couple-hug-from-behind" class="text-sky-600 hover:underline">BL 後ろからハグ</a>。腕の位置とバックハグのタグは <a href="/guides/hug-prompt-guide" class="text-sky-600 hover:underline">ハグプロンプト</a> です。

**4. お姫様抱っこ — ファンタジー**

\`\`\`
2men, adult, mature male, princess carry pose, taller stronger character 190cm holding
lighter character 165cm in arms, lighter with arm around taller's
neck, both looking softly, fantasy castle hall warm torch light,
(princess carry pose:1.4), (height difference:1.3), romantic manga
\`\`\`

<a href="/prompt/bl-couple-princess-carry-rescue" class="block my-3"><img src="https://rpvq9pdoasbva5wm.public.blob.vercel-storage.com/prompts/bl-couple-princess-carry-rescue-AzHs139eySpKmAWUl63XL7pYHk11Hz.jpg" alt="BL お姫様抱っこ 生成例" loading="lazy" class="rounded-xl border border-gray-200 shadow-sm w-full max-w-md mx-auto block hover:shadow-md transition-shadow" /></a>

→ サンプル: <a href="/prompt/bl-couple-princess-carry-rescue" class="text-sky-600 hover:underline">BL お姫様抱っこ</a>

**5. 壁ドン — オフィスの廊下**

\`\`\`
2men, adult, mature male, kabe-don pose in a sunlit office hallway, taller 185cm hand on
wall above shorter 168cm's shoulder, shorter looking up,
dark tailored suits, fully clothed, low camera angle, (kabe-don pose:1.4),
(tension atmosphere:1.3), romantic manga
\`\`\`

<a href="/prompt/bl-couple-kabedon-school" class="block my-3"><img src="https://rpvq9pdoasbva5wm.public.blob.vercel-storage.com/prompts/bl-couple-kabedon-school-OwIsUiLzzUi8D303vom3wNAprN6Ioa.jpg" alt="BL オフィスの壁ドン 生成例" loading="lazy" class="rounded-xl border border-gray-200 shadow-sm w-full max-w-md mx-auto block hover:shadow-md transition-shadow" /></a>

→ サンプル: <a href="/prompt/bl-couple-kabedon-school" class="text-sky-600 hover:underline">BL オフィスの壁ドン</a>。オフィスや室内での書き方は <a href="/guides/kabedon-prompt-guide" class="text-sky-600 hover:underline">壁ドン専用ガイド</a> です。

**6. キス — 屈むキス**

\`\`\`
2men, adult, mature male, romantic kiss scene, taller 188cm leaning down to kiss
shorter 168cm on tiptoe with eyes closed, side-view profile shot,
warm rim lighting from sunset window, (kiss scene:1.4),
(height difference:1.3), romantic manga aesthetic
\`\`\`

<a href="/prompt/bl-couple-kiss-leaning-down" class="block my-3"><img src="https://rpvq9pdoasbva5wm.public.blob.vercel-storage.com/prompts/bl-couple-kiss-leaning-down-YGxnDQcVUSu7jZmQcadiG5mMJrRGmA.jpg" alt="BL 屈んでキス 生成例" loading="lazy" class="rounded-xl border border-gray-200 shadow-sm w-full max-w-md mx-auto block hover:shadow-md transition-shadow" /></a>

→ サンプル: <a href="/prompt/bl-couple-kiss-leaning-down" class="text-sky-600 hover:underline">BL 屈んでキス</a>

**7. 見上げる × 見下ろす — 視線対面**

\`\`\`
2men, adult, mature male, standing close facing each other, shorter 168cm looking up
at taller 188cm with soft questioning expression, taller looking
down gently protective, close mid-shot slight low angle, library
background, (looking up composition:1.4), emotional romantic manga
\`\`\`

<a href="/prompt/bl-couple-looking-up-tension" class="block my-3"><img src="https://rpvq9pdoasbva5wm.public.blob.vercel-storage.com/prompts/bl-couple-looking-up-tension-HaZCDqTFpLHXU9T2np94Tk4we6SQrT.jpg" alt="BL 見上げる対面 生成例" loading="lazy" class="rounded-xl border border-gray-200 shadow-sm w-full max-w-md mx-auto block hover:shadow-md transition-shadow" /></a>

→ サンプル: <a href="/prompt/bl-couple-looking-up-tension" class="text-sky-600 hover:underline">BL 見上げる対面</a>

**8. 額をつける — 親密シーン**

\`\`\`
2men, adult, mature male, foreheads gently touching, both eyes softly closed tender
expressions, hands on each other's shoulders, close intimate
three-quarter shot, soft warm rim lighting from window,
(forehead touch:1.4), (emotional intimacy:1.3), romantic manga
\`\`\`

<a href="/prompt/bl-couple-forehead-touch-private" class="block my-3"><img src="https://rpvq9pdoasbva5wm.public.blob.vercel-storage.com/prompts/bl-couple-forehead-touch-private-HvQQhibG5tyAiryVjRNP3kxcPFRSL9.jpg" alt="BL 額をつける親密 生成例" loading="lazy" class="rounded-xl border border-gray-200 shadow-sm w-full max-w-md mx-auto block hover:shadow-md transition-shadow" /></a>

→ サンプル: <a href="/prompt/bl-couple-forehead-touch-private" class="text-sky-600 hover:underline">BL 額をつける親密</a>

**応用シーン**:

- **背中合わせ（ライバル感）** → <a href="/prompt/bl-couple-back-to-back-rivals" class="text-sky-600 hover:underline">BL バディ背中合わせ</a>
- **肩寄り（カフェ日常）** → <a href="/prompt/bl-couple-shoulder-lean-cafe" class="text-sky-600 hover:underline">BL カフェ肩寄り</a>
- **大人 BL（オフィス スーツ）** → <a href="/prompt/bl-couple-business-suit-office" class="text-sky-600 hover:underline">BL オフィススーツ</a>
- **ファンタジー（騎士×魔法使い）** → <a href="/prompt/bl-couple-fantasy-knight-mage" class="text-sky-600 hover:underline">BL 騎士×魔法使い</a>`,
      },
      {
        title: 'シチュエーション別 — 背景・服装で関係性を強化する',
        content: `同じポーズでも、シチュエーション（背景・服装）を変えるだけで全く違う物語になります。

**室内の大人** — スーツ × オフィス

\`\`\`
2men, adult, mature male, dark tailored suits, fully clothed, office interior,
afternoon sunlight through windows, slice-of-life aesthetic,
anime style
\`\`\`

**大人 BL（オフィス / スーツ）** — ビジネス系の落ち着いた緊張感

\`\`\`
2men, adult, mature male in business suits, modern office interior, blinds with
striped lighting, mature composed expressions, quiet emotional
tension between them, sophisticated adult BL aesthetic
\`\`\`

<a href="/prompt/bl-couple-business-suit-office" class="block my-3"><img src="https://rpvq9pdoasbva5wm.public.blob.vercel-storage.com/prompts/bl-couple-business-suit-office-plfESjN3LcKClPA4pngbCZ6NVRueVR.jpg" alt="オフィス BL スーツ 生成例" loading="lazy" class="rounded-xl border border-gray-200 shadow-sm w-full max-w-md mx-auto block hover:shadow-md transition-shadow" /></a>

→ サンプル: <a href="/prompt/bl-couple-business-suit-office" class="text-sky-600 hover:underline">オフィス BL スーツ</a>

**ファンタジー BL** — 中世 / 異世界

\`\`\`
2men, adult, mature male in medieval fantasy setting, knight in plate armor + mage
in robes / two warriors / royal and guard pair, ancient hall or
forest, magical lighting, fantasy concept art illustration
\`\`\`

<a href="/prompt/bl-couple-fantasy-knight-mage" class="block my-3"><img src="https://rpvq9pdoasbva5wm.public.blob.vercel-storage.com/prompts/bl-couple-fantasy-knight-mage-NyEmvteVhQvsvvngD40Y6AejjgVNxK.jpg" alt="BL 騎士×魔法使い 生成例" loading="lazy" class="rounded-xl border border-gray-200 shadow-sm w-full max-w-md mx-auto block hover:shadow-md transition-shadow" /></a>

→ サンプル: <a href="/prompt/bl-couple-fantasy-knight-mage" class="text-sky-600 hover:underline">BL 騎士×魔法使い</a>

**現代日常 BL** — カフェ / 自宅 / 街中

\`\`\`
2men, adult, mature male in casual modern outfits, warm cafe / cozy apartment /
city street, natural lighting, slice-of-life moment, soft
intimate atmosphere, anime daily life aesthetic
\`\`\`

<a href="/prompt/bl-couple-shoulder-lean-cafe" class="block my-3"><img src="https://rpvq9pdoasbva5wm.public.blob.vercel-storage.com/prompts/bl-couple-shoulder-lean-cafe-KzbzWWAStDh4OxfMBAww3vIm5yLBeX.jpg" alt="カフェ肩寄り 生成例" loading="lazy" class="rounded-xl border border-gray-200 shadow-sm w-full max-w-md mx-auto block hover:shadow-md transition-shadow" /></a>

→ サンプル: <a href="/prompt/bl-couple-shoulder-lean-cafe" class="text-sky-600 hover:underline">カフェ肩寄り</a>

**サイバーパンク BL** — 未来都市 / ネオン

\`\`\`
2men, adult, mature male in futuristic outfits with neon accents, cyberpunk city
with rain reflections, holographic ads, dramatic backlight,
sci-fi BL illustration
\`\`\`

**ダーク BL** — 不穏 / ノワール

\`\`\`
2men, adult, mature male, mature serious atmosphere, dark interior with strong
shadows, contrast lighting, noir aesthetic, mysterious tension
between characters
\`\`\``,
      },
      {
        title: 'NSFW フィルター回避 — 中立表現で SFW のまま BL 構図を出す',
        content: `Stable Diffusion / Midjourney / DALL-E はいずれも**安全フィルター**を持っており、「BL」「yaoi」「gay couple」などの**直接的なジャンル名や明示的な恋愛表現は警告されたり結果が劣化**する場合があります。

**回避策**: 関係性は**中立的な英語表現**で書く。

| 避けたい表現 | 代替表現（推奨） |
|---|---|
| \`BL couple\` / \`yaoi\` | \`close friends with romantic tension\` / \`emotional bond between two men\` |
| \`gay couple\` | \`intimate male pair\` / \`deeply bonded duo\` |
| \`boyfriends\` | \`close companions\` / \`partners\` |
| \`attracted to each other\` | \`with quiet emotional connection\` |
| \`攻め × 受け\` | \`taller protective character + shorter gentle character\` |
| \`top × bottom\` | \`dominant figure + softer figure\` |

**ポイント**: ポーズや視線で関係性を表現すれば、明示語なしでも BL らしい絵が出ます。

**実例**: 「kiss scene」だけだと NSFW 判定されやすいが、「**soft kiss with eyes closed, tender expression, romantic manga aesthetic**」と書けば抒情シーンとして許容されることが多い。

**SD（ローカル / NSFW モデル使用時）**: フィルター気にせず BL 用語を直接使える。ただし danbooru タグ \`yaoi\` は学習データ依存で結果が荒くなりがちなので、本ガイドの中立表現でも OK。

**DALL-E 3 で注意**: 「二人でキスしている」のような直接表現は厳しい。「two close friends sharing a quiet moment with their foreheads touching」のような言い換えで通る場合が多い。

**ネガティブプロンプト推奨**:

\`\`\`
explicit content, nudity, suggestive pose, worst quality, low quality
\`\`\`

これを入れておくと安全側に振れ、SFW で BL 構図を量産できます。`,
      },
      {
        title: 'ツール別の BL 構図の出しやすさ — SD / Midjourney / DALL-E 比較',
        content: `**Stable Diffusion（推奨度: ⭐⭐⭐）**

- **強み**: \`2men, adult, mature male\` の danbooru タグで男性 2 人を確実に固定、ControlNet OpenPose で 2 人骨格を完全制御、重み付けで関係性ワードを強調可能、anime BL モデル（\`AnythingV5\` / \`Counterfeit\` / \`Anim4gine\`）が豊富
- **弱み**: 二人構図で顔・手の崩壊率が高い、男性同士なのに女性化することがある（特に SDXL 系）
- **対策**: \`2men, adult, mature male, male only, no women\` をプロンプトに明示 + ネガティブに \`1girl, woman, female\` 追加 + ADetailer で顔再生成 + 解像度 768x768 以上
- **推奨モデル**: \`Anim4gine\` / \`MeinaMix\` / \`Counterfeit V3\` / \`Anything V5\` / SDXL なら \`Animagine XL\`

**Midjourney（推奨度: ⭐⭐）**

- **強み**: narrative プロンプト（文章）で関係性を理解、構図センス秀逸、フォトリアル BL も得意
- **弱み**: 重み付け制御が SD ほど精密でない、ControlNet 相当なし、人数固定が緩い（2 人指定しても 1 人や 3 人になることがある）
- **コツ**: \`--ar 4:5\` または \`--ar 3:4\` で 2 人を画面に収めやすい、\`--style raw\` でフォトリアル寄り、Niji 6 で anime BL に強い

**DALL-E 3（推奨度: ⭐）**

- **強み**: 自然言語の理解力が高く、「優しく見つめ合う 2 人の男性キャラクター」のような日本語指示が効く
- **弱み**: BL コンテンツに対する安全フィルターが**最も厳格**、結果がアニメっぽくなりにくい、構図制御は弱い
- **コツ**: 「close-up portrait of two male anime characters sharing a quiet moment」のように**穏やかな表現**から入る、ChatGPT 経由で「リテイク」しやすい

**おすすめワークフロー**:

1. **本格的に BL イラストを量産** → Stable Diffusion + anime BL モデル + ControlNet
2. **クオリティ重視 / アート性** → Midjourney + Niji 6
3. **気軽に試したい** → DALL-E 3（Bing Image Creator 無料）

prompta.jp の BL 構図 12 prompt は **SDXL（fal.ai fast-sdxl）ベースで動作確認済み**、すべて 1024×1024 サンプル付き。<a href="/tag/BL" class="text-sky-600 hover:underline">/tag/BL</a> 各ページの「🚀 ここで試す」でサイト内実行可能（1 ポイント / 回）。`,
      },
      {
        title: 'よくある失敗と対処法 — BL 構図特有の崩壊パターン',
        content: `BL 構図は **「男性 2 人」+「親密ポーズ」**という条件のため、二人構図の中でも特に崩壊しやすいジャンルです。

**問題 1: 片方または両方が女性化してしまう（SDXL あるある）**

- **対処**: \`2men, adult, mature male, male only, both characters are male, masculine features\` を**前半に**配置
- **対処**: ネガティブに \`1girl, woman, female, feminine, breasts\` 必須
- **対処**: 体型ワード（\`broad shoulders\`, \`flat chest\`, \`adam's apple\`）で性別を補強

**問題 2: 顔が両方崩れる**

- **対処**: \`(detailed face:1.2), (detailed eyes:1.2)\` を両キャラ別個に書く
- **対処**: ADetailer で各キャラの顔を独立に再生成（A1111 拡張）
- **対処**: 解像度 768x768 以上必須（512 では二人構図が壊滅）

**問題 3: 手が崩壊（接触ポーズで頻発）**

- **対処**: ネガティブに \`bad hands, extra fingers, missing fingers, fused fingers\` 必須
- **対処**: Hand Refiner ControlNet 使用
- **対処**: 手を画面の小さい部分に追い込む（full body shot 推奨）

**問題 4: 体が融合する / 余分な腕・脚**

- **対処**: ネガティブに \`fused bodies, extra arms, extra legs, conjoined twins, merged figures\` 必須
- **対処**: ControlNet OpenPose で 2 人骨格を別個に指定（参考画像を Pinterest BL pose 等から）

**問題 5: NSFW フィルターでブロックされる**

- **対処**: 本ガイド「NSFW 回避」section の**中立表現**に置き換える
- **対処**: ネガティブに \`explicit content, nudity, suggestive pose\` 追加
- **対処**: シチュエーションを「日常」「カフェ」「学園」など穏やかなものから始める

**問題 6: 関係性が伝わらない（ただの男性 2 人）**

- **対処**: \`emotional bond\` / \`romantic tension\` / \`intimate composition\` を重み付け 1.2-1.3
- **対処**: 視線・表情ワードを必ず入れる（\`looking at each other softly\`）
- **対処**: 物理的距離を近く（\`standing close together\` / \`shoulders touching\`）

**汎用ネガティブプロンプト（BL 構図向け）**:

\`\`\`
1girl, woman, female, feminine, breasts,
bad anatomy, bad hands, extra fingers, missing fingers, fused fingers,
extra arms, extra legs, fused bodies, conjoined twins, merged figures,
explicit content, nudity, suggestive pose,
looking at camera, awkward pose, stiff pose,
worst quality, low quality, blurry
\`\`\``,
      },
      {
        title: '全英語プロンプト一覧 — 12 件コピペ用クイック索引',
        content: `本ガイドで紹介した **12 件の BL 構図プロンプト（英語版）** を 1 ヶ所に集約。Stable Diffusion / Midjourney / DALL-E どのツールでもそのまま貼り付けて使えます。

**■ 8 ポーズ別**

**1. カフェ並び立ち**: \`2men, adult, mature male, close friends with emotional bond, standing side by side in warm cafe, soft eye contact, casual modern outfits, full body shot, three-quarter view, (intimate composition:1.2), slice-of-life anime\`

**2. 公園手つなぎ**: \`2men, adult, mature male, walking through autumn park gently holding hands fingers interlocked, deep emotional bond, soft warm expressions, falling autumn leaves, golden hour, side-angle full body shot, (hand holding:1.3), (intimate gesture:1.2)\`

**3. 後ろからハグ**: \`2men, adult, mature male, back-hug pose, taller 185cm embracing shorter 168cm from behind, shorter leaning back closed eyes soft smile, home outfits, warm indoor evening lighting, close intimate shot, (back hug pose:1.4), (intimate composition:1.3)\`

**4. お姫様抱っこ**: \`2men, adult, mature male, princess carry, taller 190cm holding lighter 165cm in arms, lighter with arm around taller's neck, fantasy castle hall warm torch light, (princess carry pose:1.4), (height difference:1.3), romantic manga\`

**5. オフィスの壁ドン**: \`2men, adult, mature male, kabe-don pose in sunlit office hallway, taller 185cm hand on wall above shorter's shoulder, shorter looking up flushed, dark tailored suits, fully clothed, low camera angle, (kabe-don pose:1.4), (tension atmosphere:1.3)\`

**6. 屈んでキス**: \`2men, adult, mature male, romantic kiss scene, taller 188cm leaning down to kiss shorter 168cm on tiptoe eyes closed, side-view profile, warm rim lighting from sunset window, (kiss scene:1.4), (height difference:1.3), romantic manga\`

**7. 見上げる対面**: \`2men, adult, mature male, standing close facing each other, shorter 168cm looking up at taller 188cm with soft questioning expression, taller looking down gently protective, close mid-shot, library background, (looking up composition:1.4)\`

**8. 額をつける**: \`2men, adult, mature male, foreheads gently touching, both eyes softly closed tender expressions, hands on each other's shoulders, close intimate shot, soft warm rim lighting, (forehead touch:1.4), (emotional intimacy:1.3)\`

**■ 応用 4 シーン**

**9. 背中合わせ（ライバル）**: \`2men, adult, mature male, back to back arms crossed, serious cool determined expressions, similar heights, contrasting outfits (dark black/red + white/silver), dramatic backlight, (back to back pose:1.4), action manga\`

**10. カフェ肩寄り**: \`2men, adult, mature male, sitting close at window cafe table, shorter 170cm leaning head softly on taller 185cm's shoulder, taller looking down soft smile, coffee cups, warm sunlight, medium close-up side angle, (shoulder lean pose:1.3)\`

**11. オフィス スーツ**: \`2men, adult, mature male in business suits standing in modern office, one leaning against desk, other close in front, calm composed expressions quiet emotional tension, dark charcoal and navy suits, blinds striped lighting, (mature composition:1.3), (subtle tension:1.2)\`

**12. 騎士×魔法使い**: \`2men, adult, mature male, medieval fantasy, tall armored knight 190cm protectively behind robed mage 168cm, knight in silver/blue plate armor with sword, mage in deep purple robes with grimoire, ancient stone hall blue magical light, (fantasy duo composition:1.3), (height difference:1.2)\`

**■ 推奨ネガティブ（BL 構図汎用）**

\`\`\`
1girl, woman, female, feminine, breasts,
bad anatomy, bad hands, extra fingers, missing fingers, fused fingers,
extra arms, extra legs, fused bodies, conjoined twins, merged figures,
explicit content, nudity, suggestive pose,
looking at camera, awkward pose, stiff pose,
worst quality, low quality, blurry
\`\`\`

これだけ揃えれば、ほぼすべての SFW BL シーンを SD / MJ / DALL-E で再現できます。サイト内実行は <a href="/tag/BL" class="text-sky-600 hover:underline">/tag/BL</a> の各 prompt から「🚀 ここで試す」（1 ポイント / 回）。`,
      },
      {
        title: '関連ガイド・リソース — BL 構図を極める道筋',
        content: `**深掘りガイド**:

- <a href="/guides/bl-pose-collection-guide" class="text-sky-600 hover:underline">BL ポーズ集｜AIで再現する男性 2 人の定番 30 ポーズ完全ガイド</a> — ポーズワード単体を 30 種以上収録した辞書的リソース、本構図ガイドと組み合わせ可
- <a href="/guides/two-person-composition-prompt-guide" class="text-sky-600 hover:underline">カップルポーズ・二人構図のAIプロンプト完全ガイド</a> — 二人構図 cluster の hub。BL 以外の関係性（カップル / 友達 / 兄弟 / OC × 推し）の全パターン
- <a href="/guides/height-difference-pair-prompt" class="text-sky-600 hover:underline">身長差・体格差カップルのAIプロンプト完全ガイド</a> — 身長差 / 体格差を意図的に出す方法（BL 攻め × 受けの体格差にも応用可）
- <a href="/guides/cosplay-prompt-guide" class="text-sky-600 hover:underline">コスプレプロンプトガイド</a> — 特定 BL 作品のキャラ衣装再現
- <a href="/guides/anime-prompt-guide" class="text-sky-600 hover:underline">アニメ風プロンプトガイド</a> — anime BL モデルの活用
- <a href="/guides/stable-diffusion-prompt-guide" class="text-sky-600 hover:underline">Stable Diffusion プロンプト書き方ガイド</a> — SDXL 基礎 + ControlNet + ADetailer

**サンプル prompt 集**:

- <a href="/tag/BL" class="text-sky-600 hover:underline">/tag/BL</a> — 本ガイドの 12 件、すべて SDXL サンプル付き
- <a href="/tag/二人構図" class="text-sky-600 hover:underline">/tag/二人構図</a> — 二人構図系全体
- <a href="/tag/カップル" class="text-sky-600 hover:underline">/tag/カップル</a> — カップル系全体
- <a href="/tag/壁ドン" class="text-sky-600 hover:underline">/tag/壁ドン</a> — 壁ドン構図
- <a href="/tag/キス" class="text-sky-600 hover:underline">/tag/キス</a> — キスシーン
- <a href="/tag/お姫様抱っこ" class="text-sky-600 hover:underline">/tag/お姫様抱っこ</a> — お姫様抱っこ
- <a href="/tag/身長差" class="text-sky-600 hover:underline">/tag/身長差</a> — 身長差カップル（BL を含む）

**ツール**:

- <a href="/tools/stable-diffusion" class="text-sky-600 hover:underline">/tools/stable-diffusion</a> — SD prompt 一覧
- <a href="/tools/midjourney" class="text-sky-600 hover:underline">/tools/midjourney</a> — Midjourney prompt 一覧
- <a href="/tools/dall-e" class="text-sky-600 hover:underline">/tools/dall-e</a> — DALL-E prompt 一覧`,
      },
    ],
    faq: [
      { q: 'BL 構図と一般的なカップル構図の違いは何ですか？', a: '**技術的にはほぼ同じ**ですが、**SDXL / DALL-E の安全フィルター**が「男性二人の親密な組み合わせ」「BL」「yaoi」など特定の組み合わせに反応しやすく、男性 2 人の親密構図は女性 2 人や男女より結果が崩れやすい傾向があります。具体的な違い: (1) 男性のままで描かれる確率を上げるため `2men, adult, mature male, male only, masculine features` を強調 + ネガティブに `1girl, woman` 追加が必要、(2) 「BL」「yaoi」字面を避けて中立的な関係性表現（`emotional bond between two men`）を使う、(3) anime BL モデル（`Anim4gine` / `Counterfeit` 等）を使うと出やすい。基本構図は <a href="/guides/two-person-composition-prompt-guide" class="text-sky-600 hover:underline">二人構図 hub guide</a> と共通。' },
      { q: '「2men」と「BL」をプロンプトに直接書く必要は？', a: '**`2men, adult, mature male` は強く推奨**（人数固定のため）、**`BL` は不要**（むしろ書かないほうが安全）。`2men, adult, mature male` は Stable Diffusion の anime モデルで danbooru タグとして学習されており、これがないと男性 1 人や男女になる確率が上がる。一方 `BL` `yaoi` `gay` のような直接ジャンル名は (1) DALL-E / SDXL safety filter で警告される、(2) 学習データのバイアスで NSFW 寄りに引っ張られる、というデメリットがあるので**中立表現**（`emotional bond between two men` 等）の方が SFW BL 構図が安定して出ます。' },
      { q: 'NSFW フィルターでブロックされた時はどう対処しますか？', a: '**3 段階の対処法**: (1) **直接表現を中立表現に置換** — `kiss` → `gentle moment with foreheads touching`、`couple` → `close companions`、`BL` → `emotional male pair`。(2) **ネガティブを強化** — `explicit content, nudity, suggestive pose, intimate physical contact` を追加。(3) **ツールを変える** — DALL-E 3 で詰まったら Stable Diffusion（ローカル / fal.ai）に切り替える。SD はモデルや設定によりフィルター強度を選べる。prompta.jp の <a href="/tag/BL" class="text-sky-600 hover:underline">/tag/BL</a> 12 件は全て fal SDXL で safety filter ON のまま通った中立表現の実例なので、迷ったら本ガイドの英語テンプレをそのままコピーがおすすめ。' },
      { q: '攻め × 受けを視覚的に表現するベストプラクティスは？', a: '「攻め」「受け」を直接書かず、**身長差・体格差・ポーズ・視線**で表現するのが SD でも DALL-E でも安全で効果的。**攻め役**の典型: `taller protective character around 185-195cm, broader shoulders, confident expression, leaning down or looking down gently`。**受け役**の典型: `shorter gentler character around 165-170cm, slimmer build, soft expression, looking up or being held`。**身長差を 15-25cm**に設定するとはっきり攻め受けが伝わる。深掘りは <a href="/guides/height-difference-pair-prompt" class="text-sky-600 hover:underline">身長差カップルガイド</a> の「BL カップル」section をご覧ください。' },
      { q: '大人 BL（オフィス・スーツ系）のプロンプトのコツは？', a: '大人 BL は **(1) 衣装の質感、(2) 表情の落ち着き、(3) 照明** が肝心。テンプレ: `2men, adult, mature male in tailored business suits, mature adult features around late 20s to 30s, modern office or upscale bar, charcoal/navy/black suits, blinds casting striped lighting, calm composed expressions with quiet emotional tension, sophisticated adult BL aesthetic, photorealistic or detailed anime illustration`。学園 BL とは別物 — 「mature」「adult」「composed」「sophisticated」をプロンプトに必ず入れる。実例: <a href="/prompt/bl-couple-business-suit-office" class="text-sky-600 hover:underline">BL オフィス スーツ姿</a>。' },
      { q: 'ファンタジー BL（騎士×魔法使い等）構図の応用例は？', a: '中世ファンタジー世界観は **(1) 衣装で役割を明示、(2) 体格差で力関係を示す、(3) 背景で世界観を構築** がポイント。テンプレ: `2men, adult, mature male in medieval fantasy setting, tall armored knight 190cm in plate armor with sword + robed mage 168cm with grimoire / royal prince + loyal guard / paladin + dark sorcerer, ancient hall or magical forest, mysterious lighting, fantasy concept art illustration`。組み合わせ例: 騎士×魔法使い / 王子×護衛 / 聖騎士×闇魔法使い / 勇者×旅商人。実例: <a href="/prompt/bl-couple-fantasy-knight-mage" class="text-sky-600 hover:underline">BL 騎士×魔法使い</a>。' },
      { q: 'Midjourney と Stable Diffusion でどちらが BL 構図に強いですか？', a: '**結論**: クオリティ重視・アート性 → **Midjourney（特に Niji 6）**、本格制御・量産 → **Stable Diffusion + anime BL モデル**。**Midjourney Niji 6** はアニメ BL 構図に学習データが豊富で、narrative プロンプトで関係性を理解、`--ar 4:5` で 2 人を画面に収めやすい。ただし重み付け制御弱 + ControlNet 相当なし。**Stable Diffusion** は `2men, adult, mature male` で人数確実固定、ControlNet OpenPose で 2 人骨格完全制御、anime BL モデル（Anim4gine / Counterfeit V3 / Animagine XL）が SDXL ベースで動作。**初心者推奨**: まず Midjourney Niji 6 で 1 枚試して、気に入った構図を SD + ControlNet で量産する流れがおすすめ。prompta.jp の 12 件 BL prompt は fal SDXL で動作確認済み、各 prompt の「🚀 ここで試す」でサイト内実行可能（1 ポイント / 回）。' },
    ],
  },
  'bl-pose-collection-guide': {
    sections: [
      {
        title: 'BL ポーズ集とは — 構図ガイドとの違いと使い分け',
        content: `**BL ポーズ集**は、男性 2 人キャラクターの**身体の動き・姿勢パターン**そのものを集めた英語プロンプト集です。

「**構図**（composition）」と「**ポーズ**（pose）」は AI イラスト制作で混同されがちですが別物：

| 概念 | 範囲 | 例 |
|---|---|---|
| **構図** | 画面全体の組み立て（背景・距離・カメラ） | カフェで並び立ち / 学校廊下で壁ドン |
| **ポーズ** | キャラクター個別の身体の動き | 手をつなぐ / 髪を撫でる / 振り向く |

本 BL ポーズ集は「**ポーズ単体のプロンプトワードを 30 種類以上**」収録した辞書的リソースです。背景や服装は別途指定するか、本サイトの <a href="/guides/bl-composition-prompt-guide" class="text-sky-600 hover:underline">BL 構図完全ガイド</a> と組み合わせて使ってください。

**こんな人におすすめ**:

- BL イラストレーター・同人作家として AI を補助ツールに
- ポーズ素材・トレース資料を探している
- BL 漫画のコマ割り用に複数ポーズを比較したい
- 既存の構図にバリエーションを足したい
- ControlNet OpenPose 用の骨格参考を探している

**ポーズ別に整理した本ガイドの 30 種**:

- **距離別**（接触なし / あり / 密着）9 種
- **アクション別**（立つ / 座る / 歩く / 寝る / 走る）8 種
- **関係性別**（攻め × 受け / 対等バディ / 兄弟分）6 種
- **手の動き**（手繋ぎ / 頬撫で / 髪撫で）4 種
- **視線パターン**（見上げる / 見つめ合う / 目を逸らす）3 種

実例 BL prompt 22 件は <a href="/tag/BL" class="text-sky-600 hover:underline">/tag/BL</a> で「ここで試す」可能（1 ポイント / 回）。`,
      },
      {
        title: 'BL ポーズプロンプトを構成する 4 要素',
        content: `BL ポーズプロンプトは構図プロンプトと違い、**ポーズ部分のみを抽出**して柔軟に組み合わせるのが特徴。4 要素を意識すれば応用が効きます。

1. **人数指定（必須）** — \`2men, adult, mature male\` / \`two male characters\` を**最初**に明記
2. **身体の動き（メイン）** — \`hands gently intertwined\` / \`leaning down to whisper\` / \`brushing hair behind ear\`
3. **視線・表情（補助）** — \`looking at each other softly\` / \`gentle eye contact\` / \`gaze averted shyly\`
4. **接触の質感（オプション）** — \`fingers barely touching\` / \`firm grip\` / \`light brush of fingertips\`

**応用テンプレート**（背景は別途追加）:

\`\`\`
2men, adult, mature male, {pose action}, {gaze description}, {touch quality},
(intimate pose:1.2), (best quality:1.4), (masterpiece:1.2)
\`\`\`

**実例**（手繋ぎ・基本）:

\`\`\`
2men, adult, mature male, gently holding hands with fingers interlocked,
looking at each other with soft expressions, light touch quality,
(intimate pose:1.2), anime illustration
\`\`\`

→ 背景を足せば構図プロンプトに進化。例えば末尾に \`autumn park golden hour, full body shot\` を足せば<a href="/prompt/bl-couple-hand-holding-park" class="text-sky-600 hover:underline">公園手つなぎ構図</a>になる。

**ポーズと構図の組み合わせ方**:

1. 本ガイドからポーズワードを選ぶ
2. <a href="/guides/bl-composition-prompt-guide" class="text-sky-600 hover:underline">BL 構図ガイド</a>から背景・服装・カメラを選ぶ
3. 結合して 1 プロンプトに

これで「定番 30 ポーズ × 構図 96 通り = 2,880 通りの BL シーン」が量産できます。`,
      },
      {
        title: '距離別ポーズ集 — 接触なし / 接触あり / 密着',
        content: `2 人の物理的な近さで雰囲気が劇的に変わります。**距離は関係性の視覚表現の最重要要素**。

**■ 接触なし（友達距離 〜 微妙な緊張感）**

**1. 並ぶだけ**: \`2men, adult, mature male standing apart with small gap between them, neutral facing forward\` — 友達・知人〜緊張感ある関係性まで広く適用

**2. 視線越し**: \`2men, adult, mature male looking at each other across a small distance, no physical contact, charged silence between them\` — 出会い直後・緊張感シーン

**3. 同方向を見る**: \`2men, adult, mature male side by side looking off in the same direction, parallel pose, contemplative atmosphere\` — 共有感・思考の同調

**■ 接触あり（軽い触れ合い）**

**4. 肩が触れる**: \`2men, adult, mature male standing close enough that shoulders are barely touching, soft awareness in expressions\` — 親密さの一歩前

**5. 指先で触れる**: \`2men, adult, mature male with fingertips lightly touching the other's hand, hesitant gentle contact\` — ロマンス萌芽期

**6. 軽くポンと**: \`2men, adult, mature male, one gently patting the other's shoulder, casual friendly intimate gesture\` — 兄弟分・コンビ・上司部下感

**7. 髪に触れる**: \`2men, adult, mature male, one tucking a stray hair behind the other's ear, gentle intimate gesture, soft expression\` — 萌え定番アクション

**■ 密着（強い親密性）**

**8. 体を密着して立つ**: \`2men, adult, mature male standing pressed close together, shoulders and arms touching, comfortable mutual closeness\` — 安心感ある親密関係

**9. 後ろから寄りかかる**: \`2men, adult, mature male, shorter character leaning back against taller's chest with closed eyes, taller wrapping arms gently around\` — 強い親密性

**密着系の NSFW フィルター回避コツ**: 「intimate」「embracing」は OK だが「erotic」「sensual」は警告される。本ガイドは全部 SFW 表現に統一してあります。`,
      },
      {
        title: 'アクション別ポーズ集 — 立つ / 座る / 歩く / 寝る / 走る',
        content: `静的・動的を問わず使える BL ポーズ。アクションごとの定型を覚えるとプロンプトが安定。

**■ 立つ系**

**10. ハグして立つ**: \`2men, adult, mature male, taller standing behind shorter wrapping arms around chest, shorter resting head back on taller's shoulder, both with eyes softly closed\` — back-hug pose

**11. 振り返るポーズ**: \`2men, adult, mature male, taller character turning back over shoulder to look at shorter following behind, walking pose mid-step, expectant expression\` — 振り向き美男

**12. ポケットに手**: \`2men, adult, mature male casually standing with hands in pants pockets, slightly slouched relaxed pose, looking at each other with soft smirks\` — クール大人 BL

**■ 座る系**

**13. ソファで並んで座る**: \`2men, adult, mature male sitting close together on a sofa, shoulders touching, both relaxed leaning back, casual home atmosphere\` — 日常 BL

**14. 膝に頭を乗せる**: \`2men, adult, mature male, shorter character lying on a couch with head resting in taller's lap, taller gently stroking shorter's hair, peaceful expression\` — 萌え頂点

**15. テーブル越しに見つめ合う**: \`2men, adult, mature male sitting across a small table looking intently at each other, hands resting near each other on the table top, intense quiet moment\` — 食事シーン定番

**■ 歩く・走る**

**16. 横を並んで歩く**: \`2men, adult, mature male walking side by side at the same pace, casual conversation pose, gentle smiles\` — 自然な日常感

**17. 手を引いて走る**: \`2men, adult, mature male running, taller character pulling shorter by the hand with an excited grin, shorter struggling to keep up laughing\` — 動的ロマンス

**■ 寝る系**

**18. ベッドで隣り合う**: \`2men, adult, mature male lying side by side on a bed facing each other, fully clothed pajamas, gentle conversation pose, soft warm lighting\` — 同棲 BL 必須（SFW で安全）

**19. 抱き枕**: \`2men, adult, mature male, shorter character clinging to taller as if hugging a pillow in sleep, both peacefully asleep, soft morning light\` — 萌えシーン頂点`,
      },
      {
        title: '関係性別ポーズ集 — 攻め × 受け / 対等 / 兄弟分',
        content: `「攻め」「受け」を字面で書かず、**身長差・体勢・視線**で表現するのが SD でも DALL-E でも安全で効果的。

**■ 攻め × 受け（権力傾斜あり）**

**20. 攻めが見下ろす**: \`2men, adult, mature male, taller dominant character (around 185-195cm) looking down at shorter softer character (around 165-170cm), shorter looking up\` — 王道タッパ差

**21. 攻めが守る**: \`2men, adult, mature male, taller protective character standing slightly in front of shorter character, shorter peeking out from behind taller's shoulder\` — シェルター構図

**22. 攻めが押し倒し風（座位）**: \`2men, adult, mature male on couch, taller character leaning forward over shorter, hands on either side of shorter's shoulders, gentle teasing expression\`（NSFW 回避: full clothing maintained）

**■ 対等（バディ・ライバル）**

**23. 背中合わせ**: \`2 adult men standing back to back arms crossed, similar heights, both with confident equal expressions, dynamic pose\` — バディ最強構図

**24. 拳をぶつけ合う**: \`2men, adult, mature male, fist bump pose, both grinning with mutual respect, slight low angle\` — 兄弟分・チームメイト

**25. 肩を組む**: \`2men, adult, mature male, both with arm around each other's shoulder in a friendly bro pose, walking together, casual cheerful atmosphere\` — 友情 BL

**■ 兄弟分・先輩後輩**

**26. 頭ぽんぽん**: \`2men, adult, mature male, taller character gently patting the top of shorter character's head, shorter looking up with mildly annoyed but secretly pleased expression\` — 兄貴系ポーズ

**27. 教える姿勢**: \`2men, adult, mature male, taller character leaning over shorter's shoulder pointing at something they're both looking at, shorter listening attentively\` — 先輩 × 後輩定番`,
      },
      {
        title: '手の使い方 — BL ポーズ特有の繊細な表現',
        content: `BL イラストの感情表現で最も重要なのが「**手**」。同じ二人でも手の使い方で関係性が劇的に変わる。

**28. 指を絡める手繋ぎ**: \`2men, adult, mature male with fingers interlocked tightly holding hands, intimate grip\` — 強い繋がり

**29. 軽く触れる手繋ぎ**: \`2men, adult, mature male, lightly resting hand on top of the other's hand without gripping, hesitant gentle contact\` — 関係性発展期

**30. 頬を撫でる**: \`2men, adult, mature male, one cupping the other's cheek with gentle hand, looking softly into eyes, intimate close-up\` — ロマンス頂点

**31. 髪を撫でる / 整える**: \`2men, adult, mature male, one running fingers through the other's hair gently, the other relaxing into the touch\` — 親密ジェスチャー

**手の崩壊を防ぐコツ**:
- ネガティブに必須: \`bad hands, extra fingers, missing fingers, fused fingers, deformed hands\`
- 接触ポーズ時の追加: \`clear finger separation, anatomically correct hands\`
- Hand Refiner ControlNet で完璧に補正可能
- クローズアップ構図を避け、full body shot で手を画面の小さい部分に追い込む

**手の表現に重み付け**:

\`\`\`
(detailed hands:1.3), (hands carefully drawn:1.2), gentle touch
\`\`\``,
      },
      {
        title: '視線・表情パターン — 関係性を伝える最強要素',
        content: `視線と表情だけで物語が変わる。BL ポーズの「**感情解像度**」を上げる要素。

**■ 視線パターン**

**32. 見つめ合い（強）**: \`2men, adult, mature male with intense locked eye contact, neither breaking gaze, charged silent moment between them\`

**33. 見上げる**: \`2men, adult, mature male, shorter looking up at taller with soft questioning expression, taller looking down protectively\` — 月間 1,600 件需要

**34. 目を逸らす（照れ）**: \`2men, adult, mature male, one shyly looking away with reddened cheeks, the other watching with a soft amused smile\`

**35. 横目でちらり**: \`2men, adult, mature male, one stealing a sideways glance at the other from the corner of his eye, subtle longing expression\`

**■ 表情パターン**

| 表情ワード | 効果 |
|---|---|
| \`soft loving expression\` | ロマンス頂点 |
| \`gentle teasing smirk\` | 軽い友情〜ロマンス |
| \`serious determined gaze\` | バディ・ライバル |
| \`shy flushed cheeks\` | 関係性発展期 |
| \`peaceful contented smile\` | 日常 BL |
| \`tense charged silence\` | 葛藤シーン |
| \`amused fond gaze\` | 兄弟分・先輩感 |

**応用**: \`(soft loving expression:1.3)\` で重み付けすると感情が強調される。`,
      },
      {
        title: '服装と関係性のヒント — 衣装で関係性を物語る',
        content: `衣装は背景と同じくらい関係性を物語る要素。BL ポーズと組み合わせると一気に深みが出る。

**■ 揃えた普段着（大人の二人）**

- \`matching long coats and trousers, fully clothed\` — 同僚
- \`different coat colors\` — 別々の普段着
- \`one in a long coat, the other in a knit sweater and trousers\` — 大人の先輩と後輩

**■ スーツ（大人 BL）**

- \`matching dark business suits\` — 同期 / コンビ
- \`different suit colors (one charcoal one navy)\` — 上司 × 部下
- \`one in tailored suit one in casual\` — 仕事終わりカップル

**■ カジュアル（同棲・日常）**

- \`matching pajamas different colors\` — 同棲 BL 萌え
- \`one in oversized sweater one in tee\` — 体格差表現
- \`coordinated street fashion outfits\` — お出かけシーン

**■ 和服（夏祭り・結婚式）**

- \`matching dark yukata in summer festival\` — 夏祭り
- \`one in haori the other in plain kimono\` — 時代劇 BL
- \`white wedding tuxedos\` — 結婚式（→ <a href="/prompt/bl-couple-wedding-ceremony-formal" class="text-sky-600 hover:underline">サンプル</a>）

**■ ファンタジー**

- \`knight armor and mage robes\` — 騎士 × 魔法使い
- \`prince and royal guard\` — 王子 × 護衛
- \`paladin and dark sorcerer\` — 光と闇

**衣装プロンプトの基本構造**: \`{character A outfit} and {character B outfit}\` のように 2 人別に書くと AI が混同しにくい。`,
      },
      {
        title: 'ツール別の出しやすさ — ControlNet OpenPose 活用法',
        content: `**Stable Diffusion（推奨度: ⭐⭐⭐）**

- 強み: \`2men, adult, mature male\` + ポーズワードで安定、ControlNet OpenPose で参考画像から骨格コピー、anime BL モデル豊富（Anim4gine / Counterfeit V3 / Animagine XL）
- 弱み: 接触ポーズで手・腕の融合多発、男性 → 女性化のバイアス
- **対策**: ネガティブに \`1girl, woman, feminine, breasts\` 必須、ADetailer で顔再生成、解像度 768x768 以上、Hand Refiner ControlNet

**ControlNet OpenPose ワークフロー**（最強）:

1. **参考画像を用意**: Pinterest「BL pose reference」「two men pose」検索、または実写の友人 2 人並び写真
2. **WebUI ControlNet タブ**: Preprocessor を \`openpose_full\`、Model を \`control_v11p_sd15_openpose\`
3. **本ガイドのポーズワード**をプロンプトに記載
4. **生成**: 参考画像の骨格を完全コピーしつつ、プロンプトの BL 表現で味付け

**Midjourney（推奨度: ⭐⭐）**

- 強み: narrative ポーズ（「two men leaning toward each other across a small table」）の理解力高、Niji 6 で BL アニメに強い
- 弱み: ポーズの精密制御弱、ControlNet なし
- コツ: \`--ar 4:5\` で 2 人並びを画面に収める、\`--style raw\` でフォトリアル

**DALL-E 3（推奨度: ⭐⭐）**

- 強み: 自然言語の説明力高（「優しく見つめ合う 2 人の男性キャラ」）
- 弱み: BL ポーズで NSFW 警告頻発、ポーズ制御ほぼ不可
- コツ: 本ガイドの中立表現テンプレを使う、シンプルなポーズから攻めて成功例を積み上げる

**おすすめワークフロー**:

1. Midjourney Niji 6 でラフを 4 枚出す
2. 気に入ったポーズを Pinterest 風参考画像として ControlNet に投入
3. SD + ControlNet OpenPose + 本ガイドポーズワードで本番生成

これで「ポーズ完全制御」+「BL アニメスタイル」を両立できます。`,
      },
      {
        title: '全英語ポーズワード一覧 — 30 種クイック索引',
        content: `本ガイドで紹介した 30+ ポーズワードを 1 ヶ所に集約。Stable Diffusion / Midjourney / DALL-E どのツールでもそのまま貼り付けて使えます。

**■ 距離別**

\`\`\`
standing apart with small gap between them
looking at each other across a small distance, no physical contact
side by side looking off in the same direction
standing close enough that shoulders are barely touching
fingertips lightly touching the other's hand
one gently patting the other's shoulder
tucking a stray hair behind the other's ear
standing pressed close together
shorter character leaning back against taller's chest
\`\`\`

**■ アクション別**

\`\`\`
taller standing behind shorter wrapping arms around chest
taller character turning back over shoulder to look at shorter
casually standing with hands in pants pockets
sitting close together on a sofa shoulders touching
shorter character lying on a couch with head resting in taller's lap
sitting across a small table looking intently at each other
walking side by side at the same pace
taller character pulling shorter by the hand
lying side by side on a bed facing each other, fully clothed pajamas
shorter character clinging to taller as if hugging a pillow in sleep
\`\`\`

**■ 関係性別**

\`\`\`
taller dominant character looking down at shorter softer character
taller protective character standing slightly in front of shorter
2 adult men standing back to back arms crossed, similar heights
fist bump pose, both grinning with mutual respect
both with arm around each other's shoulder in a friendly bro pose
taller gently patting the top of shorter's head
taller character leaning over shorter's shoulder pointing at something
\`\`\`

**■ 手の動き**

\`\`\`
fingers interlocked tightly holding hands
lightly resting hand on top of the other's hand
one cupping the other's cheek with gentle hand
one running fingers through the other's hair gently
\`\`\`

**■ 視線・表情**

\`\`\`
intense locked eye contact, neither breaking gaze
shorter looking up at taller with soft questioning expression
one shyly looking away with reddened cheeks
one stealing a sideways glance at the other from the corner of his eye
\`\`\`

**■ 推奨ネガティブ（BL ポーズ汎用）**

\`\`\`
1girl, woman, female, feminine, breasts,
bad hands, extra fingers, missing fingers, fused fingers,
extra arms, extra legs, fused bodies, conjoined twins,
awkward pose, stiff pose, looking at camera,
worst quality, low quality, blurry
\`\`\`

これだけ揃えれば、BL ポーズ表現の **95% のシーン**を SD / MJ / DALL-E でカバーできます。`,
      },
      {
        title: '関連リソース — BL ポーズを極めるための入り口',
        content: `**深掘りガイド**:

- <a href="/guides/bl-composition-prompt-guide" class="text-sky-600 hover:underline">BL カップル構図のAIプロンプト完全ガイド</a> — 構図 × シチュエーション 96 通り（背景・服装込みの完全シーン）
- <a href="/guides/two-person-composition-prompt-guide" class="text-sky-600 hover:underline">カップルポーズ・二人構図のAIプロンプト完全ガイド</a> — BL 以外の二人構図 hub（カップル / 友達 / 兄弟 / OC × 推し）
- <a href="/guides/height-difference-pair-prompt" class="text-sky-600 hover:underline">身長差・体格差カップルのAIプロンプト完全ガイド</a> — 身長差 / 体格差（攻め × 受けの身体差にも応用）
- <a href="/guides/stable-diffusion-prompt-guide" class="text-sky-600 hover:underline">Stable Diffusion プロンプト書き方ガイド</a> — ControlNet OpenPose 活用詳細
- <a href="/guides/cosplay-prompt-guide" class="text-sky-600 hover:underline">コスプレプロンプトガイド</a> — 特定 BL 作品のキャラ衣装再現

**サンプル prompt 集**:

- <a href="/tag/BL" class="text-sky-600 hover:underline">/tag/BL</a> — 22 件の BL 構図 prompt、すべて SDXL サンプル付き
- <a href="/tag/二人構図" class="text-sky-600 hover:underline">/tag/二人構図</a> — 二人構図系全体
- <a href="/tag/カップル" class="text-sky-600 hover:underline">/tag/カップル</a> — カップル系全体
- <a href="/tag/壁ドン" class="text-sky-600 hover:underline">/tag/壁ドン</a> — 壁ドン構図
- <a href="/tag/キス" class="text-sky-600 hover:underline">/tag/キス</a> — キスシーン
- <a href="/tag/ハグ" class="text-sky-600 hover:underline">/tag/ハグ</a> — ハグポーズ
- <a href="/tag/お姫様抱っこ" class="text-sky-600 hover:underline">/tag/お姫様抱っこ</a> — お姫様抱っこ
- <a href="/tag/見上げる" class="text-sky-600 hover:underline">/tag/見上げる</a> — 見上げる構図

**ツール**:

- <a href="/tools/stable-diffusion" class="text-sky-600 hover:underline">/tools/stable-diffusion</a>
- <a href="/tools/midjourney" class="text-sky-600 hover:underline">/tools/midjourney</a>
- <a href="/tools/dall-e" class="text-sky-600 hover:underline">/tools/dall-e</a>`,
      },
    ],
    faq: [
      { q: 'ポーズと構図の違いは何ですか？', a: '**ポーズ**はキャラクター個別の身体の動き・姿勢（手をつなぐ / 髪を撫でる / 振り向く）、**構図**は画面全体の組み立て（背景・距離・カメラ角度）です。本ガイドは「ポーズワードのみ」を抽出して 30 種類以上収録した辞書的リソース。背景や服装は <a href="/guides/bl-composition-prompt-guide" class="text-sky-600 hover:underline">BL 構図完全ガイド</a> と組み合わせて使ってください。これにより「30 ポーズ × 96 構図 = 2,880 通り」の BL シーンが量産可能です。' },
      { q: '密着系ポーズで NSFW フィルターを回避するには？', a: '**3 段階の対処法**: (1) **キーワードを中立化** — `embracing` → `holding gently`、`intimate` → `quietly close`、`erotic`/`sensual` は使わない、(2) **服装を明示** — `fully clothed pajamas` `casual outfits` のように衣装を明記して脱衣を防ぐ、(3) **シーンを穏やかに** — 密着系は「sleep」「rest」「comfort」と組み合わせると安全。本ガイドの 30 ポーズはすべて SFW 中立表現で書かれているのでそのままコピペが推奨。' },
      { q: 'ControlNet OpenPose で 2 人骨格を制御する具体的手順は？', a: '手順: (1) 参考画像を用意（Pinterest「BL pose reference」「two men pose」検索 / 実写の友人 2 人並び写真でも可）、(2) Stable Diffusion WebUI の ControlNet タブで参考画像を読み込み、Preprocessor を `openpose_full` または `openpose`、Model を `control_v11p_sd15_openpose` に設定、(3) プロンプトは本ガイドのポーズワード + 構図ガイドの背景・服装を結合、(4) CFG Scale 7-9、Sampling Steps 25-30 で生成。**注意**: SDXL ベースなら ControlNet も SDXL 版（OpenPose SDXL）を使う。これで骨格コピー + プロンプトでの BL 表現味付けの最強コンボが成立します。' },
      { q: 'ポーズ参考画像はどこから探すべきですか？', a: '**おすすめ順**: (1) **Pinterest** — 「BL pose reference」「two men reference」「romantic manga pose」で日本語英語両方検索可。トレースして OK。(2) **Posemaniacs / Magic Poser** — 3D モデル人形を 2 体配置して任意のポーズを作れる無料ツール、ControlNet 入力に最適、(3) **PoseMy.art** — オンライン 3D ポーズエディタ、(4) **実写写真** — 友人 2 人並びの写真でも骨格情報として有効、(5) **既存の BL 漫画ページ** — 個人利用範囲ならトレース可能だが商用 NG。本ガイドの 30 ポーズは Pinterest 検索キーワードとしても使えるので、まずキーワード化して画像検索するのが近道。' },
      { q: 'アクション ポーズ（走る / 飛ぶ）で顔崩れを防ぐには？', a: '動的ポーズは AI が顔のディテールに使うリソースを動きに割くため崩壊率が上がる。**対策**: (1) ネガティブに `bad face, distorted face, blurred face` を必須追加、(2) `(detailed face:1.3)` の重み付けを通常より高く（1.2 → 1.3）、(3) ADetailer 拡張で各キャラの顔を独立に再生成（A1111 標準機能）、(4) 動きの「瞬間」を指定 — `mid-step` `pose frozen in motion` のように静止画的に書くと顔がブレない、(5) 解像度を 768x768 以上にする。これらすべて入れて動的ポーズの顔崩壊が体感 60% → 15% に下がります。' },
      { q: '静的 vs 動的ポーズの使い分けの目安は？', a: '**初心者なら静的ポーズから**入るのがおすすめ。AI 画像生成は「静止画 + 静的ポーズ」が最も成功率高い。順序: (1) 並ぶ・座る・見つめ合うなど**静的 BL ポーズで成功体験**を積む、(2) 慣れてきたら手をつなぐ・ハグなど**軽い接触ポーズ**にチャレンジ、(3) 最後にお姫様抱っこ・壁ドン・キスなど**接触強度の高いポーズ**へ、(4) 最終段階で「振り向く」「走る」など**動的ポーズ**。動的ポーズは ControlNet OpenPose 併用が必須です。各段階で崩壊率は約 2 倍ずつ上がるので、無理せず段階的に。' },
      { q: '男性キャラを「女性化」させないコツは？（SDXL 系で頻発）', a: 'SDXL 系モデルは学習データのバイアスで男性 2 人指定でも女性化しやすい。**回避策**: (1) `2men, adult, mature male, male only, both characters are male, masculine features` を**プロンプト前半**に強調、(2) ネガティブに `1girl, woman, female, feminine, breasts, long eyelashes (excessive)` を必須、(3) 体型ワードを明示 — `broad shoulders, flat chest, adam\'s apple, defined jawline`、(4) **男性向けモデル**を選ぶ — anime BL なら `Anim4gine` / `Counterfeit V3` / `Animagine XL`、リアル系なら `Realistic Vision` / `Juggernaut XL`、(5) **重み付け** — `(2men, adult, mature male:1.4)` のように人数指定にも重みを乗せる。これらすべて入れて女性化率が体感 40% → 5% 以下に下がります。' },
    ],
  },
  'image-to-video-ai-prompt-guide': {
    sections: [
      {
        title: '画像から動画AI・動画生成AIプロンプトの基本型',
        content: `画像から動画AIでは、「動画にして」だけでは意図通りに動きません。1枚の静止画を Kling / Runway / Pika / Luma / Gemini などに読み込ませる時は、**保持する要素**、**動かす要素**、**カメラ**、**禁止事項**を分けて書くと安定します。カメラの動きの名前は [カメラのプロンプト](/guides/camera-lens-prompt-guide)、踊る動きは [ダンスのプロンプト](/guides/dance-prompt-guide) にまとめました。

**基本テンプレート**

\`\`\`
Animate this image into a short [style] video.
Keep the original subject, composition, identity, colors, lighting, and background unchanged.
Animate only [motion target] with [motion intensity].
Use [camera movement] for a [duration] second clip.
Do not add new objects, do not change the face, do not distort hands, no text, no watermark.
\`\`\`

| 要素 | 書く内容 | 例 |
|---|---|---|
| 保持 | 変えたくないもの | face, outfit, plate, background |
| 動き | 動かす部分 | steam rising, hair moving, product rotating |
| カメラ | 見せ方 | slow push-in, subtle pan, fixed camera |
| 長さ | 破綻しにくい秒数 | 4-5 second loop |
| 禁止 | 崩れ対策 | no new objects, no face change |

SEMrush では **画像から動画 AI** が JP 月間検索量 480 / KD 21、**画像から動画 ai 無料** が 590 / KD 27。大きなビッグワードではありませんが、Prompta の「コピペできるプロンプト」と相性が良い低競争テーマです。検索ユーザーは「動画生成 AI プロンプト」「画像から動画 ai 無料」のように、ツール名よりも用途で探すケースが多いため、最初から無料枠・失敗回避・料理動画など具体シーンを入れておく方が刺さりやすくなります。`,
      },
      {
        title: 'まず使える3つのコピペ例',
        content: `最初は長い動画を作ろうとせず、5秒以内の短いループから試してください。動きは1-2個に絞る方が、顔・手・背景が崩れにくくなります。

**料理動画**

\`\`\`
Animate this image into a short cinematic food video.
Keep the original composition, ingredients, plate, and background unchanged.
Add subtle steam rising from the hot food, gentle sauce movement, and small highlights on the surface.
Use a slow push-in camera movement, realistic lighting, shallow depth of field.
No extra hands, no new ingredients, no text, no camera shake, no deformation.
\`\`\`

**人物ポートレート**

\`\`\`
Turn this portrait into a subtle 5-second video.
Keep the person's face, identity, hairstyle, outfit, pose, lighting, and background exactly the same.
Add only gentle hair movement, soft blinking, and a very slow cinematic push-in.
The motion should be natural and minimal.
No face change, no extra people, no warped hands, no text, no logo.
\`\`\`

**商品紹介**

\`\`\`
Animate this product image into a clean short promotional video.
Keep the product shape, label, colors, lighting, and background unchanged.
Add a slow product turntable motion, soft shadow movement, and subtle highlight reflection.
Use a fixed camera with polished studio lighting.
No text, no logo changes, no extra props, no deformation.
\`\`\``,
      },
      {
        title: 'AI料理動画プロンプト・アニメ動画プロンプトの作り方',
        content: `X で反応が出やすいのは、湯気、きらめき、麺の揺れ、ソースの照りが見える短いループです。実写風は「リアルな物理」、アニメ風は「演出の気持ちよさ」を優先します。

**アニメラーメン湯気ループ**

\`\`\`
Turn this anime ramen illustration into a 5-second looping video.
Keep the character, bowl, table, and background exactly the same.
Animate soft steam rising from the ramen, a slight shimmer on the soup surface, and tiny movement in the noodles.
Add a very slow cinematic push-in, cozy warm lighting, gentle anime atmosphere.
Do not change the face, do not add new objects, do not distort the bowl, no text.
\`\`\`

**調理工程の一瞬を動かす**

\`\`\`
Animate this cooking illustration into a short anime food video.
Keep the original framing and character design unchanged.
Add gentle sizzling motion in the frying pan, small oil highlights, subtle steam, and a slow side camera drift.
The food should look hot and appetizing, with soft kitchen lighting.
No extra fingers, no extra utensils, no melted objects, no subtitles.
\`\`\`

**Storyboard to Video**

\`\`\`
Animate this storyboard-style image as a short social media clip.
Keep the original drawing style, character design, food, table, and camera angle unchanged.
Add a gentle sequence feeling: steam rises, sauce glows slightly, and the camera slowly moves closer.
The result should feel like a polished anime cooking moment.
No new panels, no subtitles, no extra hands, no sudden scene cuts.
\`\`\`

「AI料理動画 プロンプト」で探すユーザーは、完成映像よりも**湯気・照り・シズル感**の再現を求めていることが多いので、\`steam rising\` \`small oil highlights\` \`slow push-in\` の3点を最初の定番として覚えておくと使い回しやすいです。`,
      },
      {
        title: '画像から動画 ai 無料で試す手順',
        content: `「画像から動画 ai 無料」で探している人は、いきなり高品質な長尺を求めるより、**無料枠で崩れない短尺を先に当てる**方が現実的です。

**無料検証のおすすめ順**

1. まず 4-5 秒の短い動画に限定する
2. 動きは 1-2 個までに絞る
3. \`keep the face unchanged\` \`do not add new objects\` を必ず入れる
4. 同じ画像でカメラ違いを 2-3 本だけ比較する
5. 当たりプロンプトだけ有料枠で高解像度化する

**無料枠向けの汎用テンプレ**

\`\`\`
Animate this image into a short 4-second video.
Keep the original subject, face, outfit, composition, and background unchanged.
Add only subtle motion: gentle hair movement, soft blinking, and a slight camera push-in.
Do not add new objects, do not change the face, no text, no watermark, no distortion.
\`\`\`

無料枠は試行回数が限られるので、最初から凝った演出を盛るより「短い / 動き少ない / 禁止多め」の方が成功率が高く、結果的にコスト効率が良くなります。`,
      },
      {
        title: '画像から動画AIで崩れやすい失敗と対策',
        content: `画像から動画 AI は、プロンプトが抽象的すぎると「新しい物を足す」「顔が変わる」「皿や手が溶ける」失敗が起きます。

| 失敗 | 原因 | 対策 |
|---|---|---|
| 顔が変わる | 動きの対象が人物全体になっている | \`keep the face unchanged\` を入れる |
| 皿が歪む | 食べ物と皿を同時に大きく動かしている | 動きは湯気・表面だけに限定 |
| 手が増える | 調理動作を強く指定しすぎ | \`no extra hands, no extra fingers\` を入れる |
| 背景が変わる | カメラ移動が大きすぎる | \`subtle push-in\` に抑える |
| 文字が出る | SNS動画風を強く指定 | \`no text, no subtitles, no logo\` を入れる |

最初は **5秒以内 / 1カメラ / 2つの動きまで**に制限してください。AI動画は長くするほど破綻率が上がるため、短いループを複数作って選ぶ方が実用的です。`,
      },
      {
        title: 'ツール別の書き分け',
        content: `画像から動画AIはツールごとに得意な動きが違います。同じプロンプトでも、強調する部分を変えると成功率が上がります。

| ツール | 向いている用途 | 書き方のコツ |
|---|---|---|
| Kling | 人物・カメラ移動 | 顔保持と動きの範囲を強く指定 |
| Runway | 実写風・商品動画 | product / lighting / camera を具体化 |
| Pika | SNS向け短尺 | loop, subtle motion, no scene cut を入れる |
| Luma | カメラワーク | slow push-in / orbit / pan を明確にする |
| Gemini | 画像理解を使った編集指示 | 日本語で意図を整理してから英語化 |

**無料枠で試す時の順番**

1. 5秒以内の短い動画にする
2. 動きは「湯気」「髪」「カメラ」など1-2個に絞る
3. 良い結果が出たプロンプトだけ有料枠で高解像度化する
4. 失敗したら、動きを増やすのではなく禁止項目を追加する

横長画像をSNS用に縦長化したい場合は、<a href="/guides/image-aspect-ratio-916-prompt-guide" class="text-sky-600 hover:underline">16:9を9:16にする画像生成プロンプト</a>も併用してください。ChatGPTで下書きする場合は、<a href="/guides/chatgpt-prompt-techniques" class="text-sky-600 hover:underline">ChatGPTプロンプト集</a>で画像生成向けテンプレートを確認できます。`,
      },
    ],
    faq: [
      { q: '画像から動画AIプロンプトはどのツールで使えますか？', a: 'Kling、Seedance、Runway、Pika、Luma、Gemini などの image-to-video 系ツールで使えます。ツールによって長さやカメラ移動の指定方法は違いますが、`keep the original composition unchanged` と `subtle motion` は共通して有効です。' },
      { q: 'AI料理動画を作る時の一番重要なコツは？', a: '動かす範囲を絞ることです。湯気、泡、ソース表面、カメラ移動のうち 1-2 個だけ指定すると安定します。人物の手や顔まで大きく動かすと破綻しやすくなります。' },
      { q: '画像から動画 AI は無料で使えますか？', a: '多くの動画生成AIには無料枠がありますが、商用利用・ウォーターマーク・生成回数は各サービスで異なります。まずは短い 5 秒動画でプロンプトを検証し、良い結果が出たら有料枠で高解像度化するのがおすすめです。' },
    ],
  },
  'image-aspect-ratio-916-prompt-guide': {
    sections: [
      {
        title: '16:9を9:16にするプロンプトが必要な理由',
        content: `X で伸びていた「16:9 を 9:16 にするプロンプト」は、横長画像を縦長にしたい時に **余計な背景が増える**、**主体が小さくなる**、**構図が別物になる** という痛みを解決するテーマです。

SEMrush では \`16:9 9:16 プロンプト\` や \`縦長 画像生成 プロンプト\` の検索量はまだ確認できませんでした。つまりこれは、検索データより先に X で見えている新興ニーズです。

Prompta ではこのページを「X 先行テーマ」のテストとして公開します。検索量がまだ 0 に見えても、GSC に query が出るかどうかを 7-14 日で確認します。実際の検索では \`縦長 画像生成\` \`画像生成 9:16\` \`ChatGPT 画像 縦長\` のように、用途寄りの表現で探されることも多いため、その言い換えも本文中で拾っていきます。`,
      },
      {
        title: '縦長画像生成の基本プロンプト｜16:9から9:16へ変える',
        content: `横長画像を 9:16 にする時は、「縦長にして」だけでは不十分です。AI は足りない上下領域を勝手に作り、背景や人物の比率を変えがちです。

**基本テンプレート**

\`\`\`
Convert this 16:9 image into a vertical 9:16 composition.
Keep the main subject, pose, face, outfit, lighting, and visual style unchanged.
Extend only the top and bottom areas naturally to fit a vertical smartphone format.
Do not crop the subject, do not make the subject smaller, do not add new people or objects.
Preserve the original background atmosphere and camera perspective.
\`\`\`

ポイントは **extend only the top and bottom areas** と **do not make the subject smaller** です。この2つを入れると、単なる背景追加ではなく「主体を保った縦長化」になりやすくなります。\`縦長 画像生成\` で失敗しやすいのは、AI に「新しい縦長ポスターを作る」と誤解されるケースなので、**reframe / extend / keep unchanged** を同時に入れるのが重要です。`,
      },
      {
        title: 'ChatGPT画像生成・Gemini向けのコピペ例｜ChatGPT 画像 縦長',
        content: `ChatGPT画像生成や Gemini では、タグよりも自然な文章で「何を維持するか」「どこだけ変えるか」を明示します。

**人物ポートレートを9:16にする**

\`\`\`
Please reframe this image from 16:9 to 9:16 for a vertical smartphone wallpaper.
Keep the person exactly the same: face, hairstyle, outfit, expression, pose, and lighting.
Extend the upper and lower background naturally without adding new people, text, logos, or props.
The subject should remain large and centered, not zoomed out.
\`\`\`

**アニメイラストを縦長化する**

\`\`\`
Transform this horizontal anime illustration into a vertical 9:16 composition.
Keep the character design, facial expression, colors, line art, and original atmosphere unchanged.
Add natural background continuation above and below the character only.
Do not change the pose, do not add extra limbs, do not add text, do not crop the head or feet.
\`\`\`

**商品画像を縦長SNS用にする**

\`\`\`
Create a 9:16 vertical social media version of this product image.
Keep the product shape, color, label, and lighting unchanged.
Extend the background cleanly above and below, leaving space for captions.
Do not redesign the product, do not add new objects, no text, no logo changes.
\`\`\`

\`ChatGPT 画像 縦長\` の用途では、「スマホ壁紙」「Reels 用」「TikTok cover 用」など**出力先を1語足す**だけで、中央寄せや余白設計が安定しやすくなります。スマホの待ち受けそのものの比率、時計を避ける構図、コピペ例は [AI壁紙のプロンプト](/guides/ai-wallpaper-prompt-guide) です。このページは、横長を縦長へ変える手順です。`,
      },
      {
        title: 'Midjourney・Stable Diffusion向けの考え方｜画像生成 9:16',
        content: `Midjourney や Stable Diffusion では、画像編集というより **縦長構図を再生成する** 発想になります。元画像を参照しながら、構図とアスペクト比を明示します。

| ツール | 書き方 |
|---|---|
| Midjourney | 参照画像 + \`--ar 9:16\` + \`same character, same pose, vertical composition\` |
| Stable Diffusion | img2img + ControlNet Reference / IP-Adapter + 縦長解像度 |
| ChatGPT / Gemini | 自然文で「上下だけ拡張」「主体を小さくしない」と指示 |

**Midjourney 例**

\`\`\`
same character, same pose, same outfit, vertical smartphone composition,
natural extension of the background above and below,
keep the subject large and centered, no new characters, no text --ar 9:16
\`\`\`

**Stable Diffusion img2img 例**

\`\`\`
same character, same pose, same outfit, vertical 9:16 composition,
full body kept in frame, background extended naturally,
high quality anime illustration, consistent lighting
\`\`\`

Negative prompt:

\`\`\`
new character, extra person, text, logo, cropped head, cropped feet,
tiny subject, changed face, changed outfit, distorted body, extra limbs
\`\`\``,
      },
      {
        title: 'このXテーマをどう検証するか',
        content: `このページは SEMrush ではまだ量が見えない **X 先行テーマ** です。そのため、成功判定は検索量ではなく GSC の初期反応で行います。

| 期間 | 成功シグナル | 次の動き |
|---|---|---|
| 7日 | \`16:9 9:16\` / \`縦長 画像生成\` 系 query が出る | title / FAQ を微調整 |
| 14日 | impressions が 20 以上 | 関連 prompt を追加 |
| 28日 | clicks が出る | 縦長化 prompt maker を検討 |

もし 14 日で 0 impressions の場合、このテーマは検索化していない可能性が高いので、追加投資せず X/社内メモ側の観察リストに戻します。`,
      },
    ],
    faq: [
      { q: '16:9画像を9:16にすると、なぜ背景が勝手に増えますか？', a: 'AI は足りない上下領域を補完する時に、学習データから自然に見える背景や物体を追加しようとします。`extend only the top and bottom areas`、`do not add new objects`、`keep the subject large` を入れると、勝手な追加を抑えやすくなります。' },
      { q: 'ChatGPT画像生成で9:16指定はできますか？', a: 'できます。ただし単に「9:16にして」だけだと主体が小さくなることがあります。スマホ壁紙や縦長SNS用など用途を明示し、顔・服装・ポーズを維持する条件を同時に書くのが安全です。' },
      { q: 'Stable Diffusionではどう設定しますか？', a: 'img2img で縦長解像度を指定し、ControlNet Reference や IP-Adapter で元画像の特徴を保つ方法が安定します。プロンプト側では `same character, same pose, vertical 9:16 composition` を入れ、ネガティブに `changed face, tiny subject, cropped head` を追加してください。' },
    ],
  },
}

const GUIDE_INLINE_CODE_CLASS = 'px-1.5 py-0.5 bg-gray-100 text-red-600 rounded text-sm font-mono'
const GUIDE_TABLE_CODE_CLASS = 'px-1 py-0.5 bg-gray-100 text-red-600 rounded text-xs font-mono'

function escapeGuideHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function jsonForHtmlScript(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e')
}

/** Show `${name}` template slots as 〇〇. Does not change stored prompts. */
function maskTemplatePlaceholders(value: string): string {
  return value.replace(/\$\{[^{}]+\}/g, '〇〇')
}

function maskPromptPlaceholders(prompt: NormalizedPrompt): NormalizedPrompt {
  return {
    ...prompt,
    title: maskTemplatePlaceholders(prompt.title),
    description: maskTemplatePlaceholders(prompt.description),
    content: maskTemplatePlaceholders(prompt.content),
    images: prompt.images.map(image => ({
      ...image,
      alt: image.alt ? maskTemplatePlaceholders(image.alt) : image.alt,
    })),
  }
}

const TEXT_GUIDE_CATEGORIES = new Set(['writing', 'programming', 'business', 'education'])
const IMAGE_TOOL_SLUGS = ['stable-diffusion', 'midjourney', 'dall-e']

/** Bold, inline code, and internal markdown links.
 *  Escapes & < > in prose and inline code so tokens like `<lora:...>` stay visible.
 *  Author-written <a>…</a> tags are left unchanged so existing pages keep their links. */
function renderGuideInline(source: string, codeClass: string): string {
  const preserved: string[] = []
  const masked = source.replace(/<a\b[^>]*>[\s\S]*?<\/a>/g, (anchor) => {
    const token = `%%GUIDEHTML${preserved.length}%%`
    preserved.push(anchor)
    return token
  })
  const html = escapeGuideHtmlText(masked)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, `<code class="${codeClass}">$1</code>`)
    .replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, '<a href="$2" class="text-sky-600 hover:underline">$1</a>')
  return html.replace(/%%GUIDEHTML(\d+)%%/g, (_, index: string) => preserved[Number(index)] ?? '')
}

export default async function GuidePage({ params }: Props) {
  const resolvedParams = await params
  const guide = GUIDES.find(g => g.slug === resolvedParams.slug)
  if (!guide) notFound()

  const guideContent = GUIDE_CONTENT[guide.slug]
  if (!guideContent) notFound()

  const relatedGuides = getRelatedGuides(guide.slug)
  const relations = GUIDE_RELATIONS[guide.slug]
  const relatedToolSlugs = relations?.tools ?? []
  const guideCategories = relations?.categories ?? []
  const textGuide = guideCategories.some(category => TEXT_GUIDE_CATEGORIES.has(category))
  const imageTool = relatedToolSlugs.find(slug => IMAGE_TOOL_SLUGS.includes(slug))
  const primaryTool = !textGuide && imageTool ? imageTool : relatedToolSlugs[0]
  const relatedPrompts = primaryTool
    ? (await getPromptsByTool(primaryTool)).slice(0, 4).map(maskPromptPlaceholders)
    : []

  const howToSchema = generateHowToSchema(
    guide.title,
    guide.description,
    guideContent.sections.map(s => ({ name: s.title, text: s.content.slice(0, 200) })),
    { baseUrl: SITE_CONFIG.url, siteName: SITE_CONFIG.nameEn },
    `${SITE_CONFIG.url}/guides/${guide.slug}`
  )

  const faqSchema = guideContent.faq.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guideContent.faq.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  } : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonForHtmlScript(howToSchema) }} />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonForHtmlScript(faqSchema) }}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'ガイド', href: '/guides' },
            { name: (guide.headline ?? guide.title).split('—')[0].trim(), href: `/guides/${guide.slug}` },
          ]}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-12">
          {/* Table of Contents — Desktop sidebar */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-20">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">目次</p>
              <nav className="space-y-1.5">
                {guideContent.sections.map((section, i) => (
                  <a
                    key={i}
                    href={`#section-${i}`}
                    className="block text-sm text-gray-600 hover:text-sky-600 transition-colors py-1 border-l-2 border-transparent hover:border-sky-600 pl-3"
                  >
                    {section.title}
                  </a>
                ))}
                {guideContent.faq.length > 0 && (
                  <a
                    href="#faq"
                    className="block text-sm text-gray-600 hover:text-sky-600 transition-colors py-1 border-l-2 border-transparent hover:border-sky-600 pl-3"
                  >
                    よくある質問
                  </a>
                )}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <article className="flex-1 min-w-0 max-w-3xl">
            <header className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {guide.headline ?? guide.title}
              </h1>
              <p className="text-gray-600 leading-relaxed">
                {guide.description}
              </p>
            </header>

            {/* Mobile TOC */}
            <nav className="lg:hidden mb-8 p-4 bg-gray-50 rounded-xl">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">目次</p>
              <ol className="space-y-1 text-sm">
                {guideContent.sections.map((section, i) => (
                  <li key={i}>
                    <a href={`#section-${i}`} className="text-sky-600 hover:text-sky-700">
                      {i + 1}. {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Article Sections */}
            <div className="space-y-10">
              {guideContent.sections.map((section, i) => {
                const heroImg = GUIDE_HERO_IMAGES[resolvedParams.slug]?.[i]
                return (
                <section key={i} id={`section-${i}`} className="scroll-mt-20">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-sky-500 inline-block">
                    {section.title}
                  </h2>
                  {heroImg && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={heroImg.url}
                      alt={heroImg.alt}
                      width={1024}
                      height={576}
                      loading="lazy"
                      className="w-full rounded-xl border border-gray-200 mb-4"
                    />
                  )}
                  <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {section.content.split('\n\n').map((paragraph, j) => {
                      if (paragraph.startsWith('```')) {
                        const code = paragraph.replace(/```\w*\n?/g, '').trim()
                        return <CodeBlock key={j} code={code} surface={`guide:${guide.slug}`} />
                      }
                      // Markdown table: starts with "|" and has a separator row "|---|..."
                      // immediately after the header. Render as a real <table>.
                      const trimmed = paragraph.trim()
                      if (trimmed.startsWith('|') && /\n\|\s*-{3,}/.test(trimmed)) {
                        const inlineMd = (s: string) => renderGuideInline(s, GUIDE_TABLE_CODE_CLASS)
                        const splitRow = (row: string) =>
                          row.replace(/^\||\|$/g, '').split('|').map(c => c.trim())
                        const rows = trimmed.split('\n').filter(r => r.trim().startsWith('|'))
                        if (rows.length >= 2) {
                          const headers = splitRow(rows[0])
                          const body = rows.slice(2).map(splitRow)
                          return (
                            <div key={j} className="my-4 overflow-x-auto">
                              <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                                <thead className="bg-gray-50 text-gray-700">
                                  <tr>
                                    {headers.map((h, k) => (
                                      <th key={k} className="px-3 py-2 text-left font-semibold border-b border-gray-200" dangerouslySetInnerHTML={{ __html: inlineMd(h) }} />
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {body.map((cells, r) => (
                                    <tr key={r} className={r % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                                      {cells.map((c, k) => (
                                        <td key={k} className="px-3 py-2 border-b border-gray-100 align-top" dangerouslySetInnerHTML={{ __html: inlineMd(c) }} />
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )
                        }
                      }
                      if (trimmed.startsWith('### ')) {
                        const heading = trimmed.replace(/^###\s+/, '').split('\n')[0]
                        return (
                          <h3
                            key={j}
                            className="text-lg font-semibold text-gray-900 mt-6 mb-2"
                            dangerouslySetInnerHTML={{
                              __html: renderGuideInline(heading, GUIDE_INLINE_CODE_CLASS),
                            }}
                          />
                        )
                      }
                      return (
                        <p key={j} className="mb-4" dangerouslySetInnerHTML={{
                          __html: renderGuideInline(paragraph, GUIDE_INLINE_CODE_CLASS),
                        }} />
                      )
                    })}
                  </div>
                </section>
                )
              })}
            </div>

            {/* FAQ */}
            {guideContent.faq.length > 0 && (
              <section id="faq" className="mt-12 scroll-mt-20">
                <h2 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-sky-500 inline-block">
                  よくある質問
                </h2>
                <div className="space-y-4">
                  {guideContent.faq.map((item, i) => (
                    <div key={i} className="p-5 bg-gray-50 rounded-xl">
                      <h3 className="font-semibold text-gray-900 mb-2">Q. {item.q}</h3>
                      <p
                        className="text-gray-700 text-sm leading-relaxed"
                        dangerouslySetInnerHTML={{
                          __html: 'A. ' + renderGuideInline(item.a, GUIDE_INLINE_CODE_CLASS),
                        }}
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Related Prompts */}
            {relatedPrompts.length > 0 && (
              <section className="mt-12">
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-sky-500 inline-block">
                  関連プロンプト
                </h2>
                <PromptGrid prompts={relatedPrompts} />
                {primaryTool && (
                  <div className="mt-4 text-center">
                    <Link
                      href={`/tools/${primaryTool}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-sky-600 hover:text-sky-700"
                    >
                      {TOOLS.find(t => t.slug === primaryTool)?.name} のプロンプトをもっと見る →
                    </Link>
                  </div>
                )}
              </section>
            )}

            {/* Related Guides */}
            {relatedGuides.length > 0 && (
              <section className="mt-12">
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-sky-500 inline-block">
                  関連ガイド
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedGuides.map(g => (
                    <Link
                      key={g.slug}
                      href={`/guides/${g.slug}`}
                      className="group p-5 bg-white rounded-xl border border-gray-200 hover:border-sky-300 hover:shadow-md transition-all"
                    >
                      <h3 className="font-semibold text-sm text-gray-900 group-hover:text-sky-600 mb-1">{g.title}</h3>
                      <p className="text-xs text-gray-500 line-clamp-2">{g.description}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* CTA — Tool-specific */}
            <section className="mt-12 p-6 bg-sky-50 rounded-xl text-center">
              <h2 className="text-lg font-bold text-gray-900 mb-2">プロンプトを試してみましょう</h2>
              <p className="text-sm text-gray-600 mb-4">
                このガイドで学んだテクニックを、実際のプロンプトで試してみてください。
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {(relatedToolSlugs.length > 0
                  ? TOOLS.filter(t => relatedToolSlugs.includes(t.slug))
                  : TOOLS.slice(0, 3)
                ).map(tool => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-sm font-medium text-gray-700 rounded-lg border border-gray-200 hover:border-sky-300 hover:text-sky-700 transition-all"
                  >
                    {tool.icon} {tool.name}
                  </Link>
                ))}
              </div>
            </section>
          </article>
        </div>
      </div>
    </>
  )
}
