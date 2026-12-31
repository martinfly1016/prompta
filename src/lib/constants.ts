// Site configuration
export const SITE_CONFIG = {
  name: 'プロンプタ',
  nameEn: 'Prompta',
  url: 'https://www.prompta.jp',
  description: 'AIプロンプト集 — Stable Diffusion、Midjourney、ChatGPT、Claude、DALL-E、Geminiなど主要AIツール対応の高品質プロンプトを無料提供。',
  email: 'prompta.jp@gmail.com',
  twitter: '@prompta_jp',
} as const

// AI Tools
export interface Tool {
  slug: string
  name: string
  nameJa: string
  description: string
  icon: string
  color: string
  promptCount?: number
}

export const TOOLS: Tool[] = [
  {
    slug: 'stable-diffusion',
    name: 'Stable Diffusion',
    nameJa: 'ステーブルディフュージョン',
    description: 'オープンソースの画像生成AI。高品質な画像をローカル環境で自由に生成できます。細かいパラメータ調整が可能で、プロフェッショナルな作品制作に最適。',
    icon: '🎨',
    color: '#7c3aed',
  },
  {
    slug: 'midjourney',
    name: 'Midjourney',
    nameJa: 'ミッドジャーニー',
    description: 'Discord上で動作するAI画像生成ツール。アーティスティックで高品質な画像を簡単なプロンプトで生成。独特の美しいスタイルが特徴。',
    icon: '🖼️',
    color: '#2563eb',
  },
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    nameJa: 'チャットジーピーティー',
    description: 'OpenAIが開発した対話型AI。文章生成、翻訳、プログラミング、分析など幅広いタスクに対応。ビジネスから日常まで活用できます。',
    icon: '💬',
    color: '#10a37f',
  },
  {
    slug: 'claude',
    name: 'Claude',
    nameJa: 'クロード',
    description: 'Anthropicが開発した高性能対話AI。長文理解、論理的な分析、クリエイティブな文章作成に優れ、安全性を重視した設計。',
    icon: '🤖',
    color: '#d97706',
  },
  {
    slug: 'dall-e',
    name: 'DALL-E',
    nameJa: 'ダリ',
    description: 'OpenAIの画像生成AI。テキストから高品質な画像を生成。ChatGPTとの統合で直感的に画像を作成できます。',
    icon: '🎯',
    color: '#ef4444',
  },
  {
    slug: 'gemini',
    name: 'Gemini',
    nameJa: 'ジェミニ',
    description: 'Googleが開発したマルチモーダルAI。テキスト、画像、コード生成に対応し、Google検索やWorkspaceとの連携が強み。',
    icon: '✨',
    color: '#4285f4',
  },
]

// Prompt categories (text + image)
export interface Category {
  slug: string
  name: string
  nameEn: string
  description: string
  icon: string
  promptCount?: number
}

export const CATEGORIES: Category[] = [
  // Text prompt categories (ChatGPT, Claude, Gemini)
  {
    slug: 'writing',
    name: 'ライティング',
    nameEn: 'Writing',
    description: 'AIライティングプロンプト集。ブログ記事、コピーライティング、小説、メール文面など、高品質な文章を生成するためのプロンプトテクニック。ChatGPTやClaudeで活用できます。',
    icon: '✍️',
  },
  {
    slug: 'programming',
    name: 'プログラミング',
    nameEn: 'Programming',
    description: 'AIプログラミングプロンプト集。コード生成、デバッグ、リファクタリング、コードレビューなど、開発効率を高めるプロンプトテクニック。ChatGPTやClaudeでの活用法を紹介。',
    icon: '💻',
  },
  {
    slug: 'business',
    name: 'ビジネス',
    nameEn: 'Business',
    description: 'AIビジネスプロンプト集。企画書、プレゼン資料、マーケティング戦略、データ分析など、ビジネスシーンで役立つプロンプトテクニック。業務効率化に最適。',
    icon: '💼',
  },
  {
    slug: 'education',
    name: '教育',
    nameEn: 'Education',
    description: 'AI教育プロンプト集。学習計画、教材作成、問題生成、概念説明など、教育・学習を効率化するプロンプトテクニック。教師と学習者の両方に役立ちます。',
    icon: '📚',
  },
  {
    slug: 'creative',
    name: 'クリエイティブ',
    nameEn: 'Creative',
    description: 'AIクリエイティブプロンプト集。アイデア発想、ストーリーテリング、ブレインストーミング、クリエイティブライティングなど、創造力を引き出すプロンプトテクニック。',
    icon: '🎨',
  },
  // Image prompt categories (SD, MJ, DALL-E)
  {
    slug: 'hairstyle',
    name: '髪型',
    nameEn: 'Hairstyle',
    description: 'AI画像生成で使える髪型プロンプト集。ロングヘア、ショートボブ、ポニーテール、ツインテール、髪色指定、ChatGPT画像生成向けの自然文指示まで紹介。',
    icon: '💇',
  },
  {
    slug: 'clothing',
    name: '服装',
    nameEn: 'Clothing',
    description: 'AI画像生成で使える服装・ファッションプロンプト集。ドレス、スーツ、カジュアル、メイド服、白無垢、ファンタジー衣装などの指定方法を紹介。',
    icon: '👗',
  },
  {
    slug: 'cosplay',
    name: 'コスプレ',
    nameEn: 'Cosplay',
    description: 'AI画像生成で使えるコスプレプロンプト集。セーラー服、メイド服、学校制服、和風衣装、ファンタジー衣装など、衣装要素を分解して再現するテクニック。',
    icon: '🎭',
  },
  {
    slug: 'anime',
    name: 'アニメ',
    nameEn: 'Anime',
    description: '画像生成AIで使えるアニメプロンプト集。キャラクター例、画風指定、表情、背景、niji・Stable Diffusion アニメモデルの使い分けを紹介。',
    icon: '🎌',
  },
  {
    slug: 'color',
    name: '色・カラー',
    nameEn: 'Color',
    description: 'AI画像生成で使える色・カラーパレットプロンプト集。配色の指定方法、グラデーション表現、特定の色調で統一する方法など、カラーコントロールのテクニック。',
    icon: '🎨',
  },
  {
    slug: 'costume',
    name: '衣装・装飾',
    nameEn: 'Costume',
    description: 'AI画像生成で使える衣装・装飾品プロンプト集。アクセサリー、ジュエリー、帽子、靴など、キャラクターの見た目を彩る装飾アイテムの表現方法。',
    icon: '👑',
  },
  {
    slug: 'body-type',
    name: '体型',
    nameEn: 'Body Type',
    description: 'AI画像生成で使える体型・ポーズプロンプト集。スリム、筋肉質、小柄など体型の指定方法と、自然なポーズ表現のテクニック。',
    icon: '🧍',
  },
  {
    slug: 'camera',
    name: 'カメラ・アングル',
    nameEn: 'Camera',
    description: 'AI画像生成で使えるカメラアングル・撮影技法プロンプト集。クローズアップ、俯瞰、ローアングルなど、構図や撮影テクニックの表現方法。',
    icon: '📷',
  },
  {
    slug: 'photo-edit',
    name: '写真加工',
    nameEn: 'Photo Editing',
    description: 'AI写真加工プロンプト集。背景透過、証明写真生成、プロフィール写真レタッチ、服装の着せ替え、髪型シミュレーション、美肌加工など、ユーザーがアップロードした写真をAIで編集するためのプロンプト。Gemini 2.5 Flash Image・Nano Banana・ChatGPTの画像編集機能で使えます。',
    icon: '📸',
  },
]

// Per-category SEO overrides. Leave a field unset to fall back to the default
// template in src/app/(marketing)/prompts/[category]/page.tsx.
// - seoTitle is the <title> *base* (the template appends " — ページN" when paginated).
// - seoDescription overrides the meta description (≤158 chars recommended).
// - seoH1 overrides the on-page H1.
export interface CategorySeoOverride {
  seoTitle?: string
  seoH1?: string
  seoDescription?: string
  /** Visible hero lead and CollectionPage description. Falls back to the DB category description. */
  seoLead?: string
}

export const CATEGORY_SEO_OVERRIDES: Record<string, CategorySeoOverride> = {
  'cosplay': {
    seoTitle: 'コスプレプロンプト集【呪文・コピペOK】｜セーラー服・メイド服・制服衣装',
    seoH1: 'コスプレプロンプト集｜セーラー服・メイド服・制服・キャラ衣装',
    seoDescription: 'コスプレプロンプトのコピペ集。セーラー服・メイド服・学校制服・和風・ファンタジー衣装まで、Stable Diffusion・NovelAI・Midjourney で使える呪文を画像付きで紹介。',
  },
  'clothing': {
    seoTitle: '服装プロンプト集｜ドレス・スーツ・私服の英語呪文【コピペOK】',
    seoH1: '服装プロンプト集｜ドレス・スーツ・カジュアル・ファンタジー衣装',
    seoDescription: '服装プロンプトのコピペ集。カジュアル・ドレス・スーツ・ファンタジー衣装・和服を Stable Diffusion・NovelAI・Midjourney 向けの英語タグで紹介。成人キャラクター向けの服装指定と色滲みなどの崩れ対策も解説。',
    seoLead: 'AI画像生成で使える服装・ファッションプロンプト集。ドレス、スーツ、カジュアル、ファンタジー衣装など、成人キャラクター向けの服装指定をまとめています。',
  },
  'body-type': {
    seoTitle: '体型プロンプト集｜スレンダー・大柄・男性体型【コピペOK】',
    seoH1: '体型プロンプト集｜スレンダー・大柄・男性体型・小柄',
    seoDescription: '体型プロンプトの作例集。スレンダー・細身・大柄・男性の体型・小柄を Stable Diffusion・NovelAI 向けの英語呪文と画像でコピペ。筋肉質・マッチョは専用ガイドで詳しく解説。',
  },
  'color': {
    seoTitle: '色プロンプト集【無料・コピペOK】髪色・服色・背景色の指定例｜Stable Diffusion 118色',
    seoH1: '色プロンプト集｜髪色・服色・背景色の指定例 + 色滲み対策 118 色',
    seoDescription: 'AI画像生成で色を思い通りに指定する無料プロンプト集。髪色・服色・背景色・パステル・ネオン 118 色以上の英語呪文を画像付き解説。Stable Diffusion・Midjourney・NovelAI 対応、BREAK・CutOff による色滲み（color bleeding）防止テクニックも紹介。コピペですぐ試せます。',
  },
  'anime': {
    seoTitle: 'アニメプロンプト集【画像生成AI・コピペOK】｜画風・キャラクター例',
    seoH1: 'アニメプロンプト集｜画像生成AIのキャラクター例・画風指定・表情',
    seoDescription: '画像生成AIで使えるアニメプロンプト例。アニメキャラクター設計、プロンプト画風指定、表情描写、niji mode・Anything V5 など人気モデルの使い分けを画像付きで紹介。',
  },
  'hairstyle': {
    seoTitle: '髪型プロンプト集【無料・コピペOK】女性・ボブ・ツインテール・ChatGPT',
    seoH1: '髪型プロンプト集｜女性キャラの髪型・髪色・ChatGPT画像生成指示',
    seoDescription: '女性向け髪型プロンプトを無料でコピペできる例文集。ロング・ショート・ボブ・ポニーテール・ツインテール・髪色グラデーションを Stable Diffusion・Midjourney・NovelAI・ChatGPT画像生成向けに画像付き解説。',
  },
  'costume': {
    seoTitle: 'コスチュームプロンプト集【呪文・コピペOK】｜和服・甲冑・アクセサリー・装飾品',
    seoH1: 'コスチューム・衣装プロンプト集｜和服・甲冑・ジュエリー・装飾品の呪文',
    seoDescription: 'コスチューム・衣装・装飾品プロンプトのコピペ集。和服・甲冑・ティアラ・チョーカーなど、Stable Diffusion で使えるキャラクター装飾の呪文を画像付きで多数紹介。',
  },
  'writing': {
    seoTitle: 'ライティングプロンプト集【ChatGPT・Claude対応】｜ブログ・コピー・メール文面',
    seoH1: 'ライティングプロンプト集｜ブログ記事・コピーライティング・メール文面',
    seoDescription: 'ChatGPT・Claude で使えるライティングプロンプト集。ブログ記事、コピーライティング、メール文面、小説執筆など高品質な文章を生成するテンプレートをコピペOKで多数紹介。',
  },
  'programming': {
    seoTitle: 'プログラミングプロンプト集【ChatGPT・Claude対応】｜コード生成・レビュー・デバッグ',
    seoH1: 'プログラミングプロンプト集｜コード生成・レビュー・デバッグ・リファクタリング',
    seoDescription: 'ChatGPT・Claude で使えるプログラミングプロンプト集。コード生成、バグ修正、コードレビュー、リファクタリングの実践テンプレートをコピペOKで紹介。',
  },
  'business': {
    seoTitle: 'ビジネスプロンプト集【ChatGPT・Claude対応】｜企画書・プレゼン・マーケティング',
    seoH1: 'ビジネスプロンプト集｜企画書・プレゼン・営業・マーケティング戦略',
    seoDescription: 'ChatGPT・Claude で使えるビジネスプロンプト集。企画書作成、プレゼン資料、営業メール、マーケティング戦略、データ分析のテンプレートをコピペOKで紹介。',
  },
  'education': {
    seoTitle: '教育プロンプト集【ChatGPT・Claude対応】｜学習計画・教材作成・問題生成',
    seoH1: '教育プロンプト集｜学習計画・教材作成・問題生成・概念解説',
    seoDescription: 'ChatGPT・Claude で使える教育プロンプト集。学習計画作成、練習問題生成、概念説明、英語学習など教育・学習を効率化するテンプレートをコピペOKで紹介。',
  },
  'creative': {
    seoTitle: 'クリエイティブプロンプト集【ChatGPT・Claude対応】｜アイデア発想・ストーリー・ネーミング',
    seoH1: 'クリエイティブプロンプト集｜アイデア発想・ストーリー・ブレスト',
    seoDescription: 'ChatGPT・Claude で使えるクリエイティブプロンプト集。アイデア発想、ストーリー執筆、ネーミング、ブレインストーミングのテンプレートをコピペOKで紹介。',
  },
  'camera': {
    seoTitle: 'カメラプロンプト集【無料・コピペOK】レンズ・構図・ライティング指定｜AI画像生成',
    seoH1: 'カメラアングル・構図・ライティングプロンプト集｜Stable Diffusion・Midjourney 撮影呪文 35 選',
    seoDescription: 'Stable Diffusion・Midjourney・NovelAI で使えるカメラ・構図・ライティングプロンプト 35 選。クローズアップ・俯瞰・ローアングル・ハイアングル・シネマティック撮影、スタジオライティング・自然光・逆光・ゴールデンアワーの呪文を画像付きで紹介。無料コピペで動作確認済み。',
  },
  'photo-edit': {
    seoTitle: 'AI写真加工プロンプト集【コピペOK】｜壁紙・髪色シミュレーション・配色・背景削除',
    seoH1: 'AI写真加工プロンプト集｜壁紙シミュレーション・髪色変更・配色・背景削除・証明写真',
    seoDescription: 'AI写真加工プロンプトのコピペ集。壁紙・インテリア配色シミュレーション、髪色変更、家外壁色、背景透過/削除、証明写真、プロフィール写真レタッチ、服装着せ替え、美肌加工を Gemini 2.5 Flash Image・Nano Banana・ChatGPT 対応プロンプトで実例付き紹介。',
  },
}

// Long-form category intros (~600-800 chars each) for SEO content depth.
// Rendered on /prompts/[category] pages above the existing "コツ" section.
export interface CategoryIntro {
  intro: string
  useCases: string[]
  tips: string[]
  /** Optional FAQ — when present, renders a collapsible FAQ section + FAQPage JSON-LD */
  faqs?: { question: string; answer: string }[]
}

export const CATEGORY_INTROS: Record<string, CategoryIntro> = {
  // ========== 画像系カテゴリ (8) ==========
  'hairstyle': {
    intro:
      '髪型プロンプトは、AI画像生成においてキャラクターの印象を決定づける最も重要な要素のひとつです。Stable DiffusionやMidjourneyでは「long hair」「short bob」「ponytail」「twin tails」といった英語キーワードで指定するのが基本ですが、単に長さを指定するだけでなく、髪の色（blonde, silver, black hair）、質感（silky, wavy, curly）、前髪のスタイル（blunt bangs, side-swept bangs）まで細かく組み合わせることで、より理想に近いビジュアルが得られます。\n日本のアニメ風イラストで人気の高いツインテールやポニーテールは、(twin tails:1.2)のように重み付け（emphasis）を加えることで、AIが髪型を確実に認識しやすくなります。逆に、髪が顔にかかってしまう問題を防ぐため、ネガティブプロンプトに「hair over eyes」「messy hair」を入れるのも定番テクニックです。\n\n【女性キャラ定番髪型 20 選】ロング系: long hair, very long hair, waist-length hair、ミディアム: medium hair, shoulder-length hair、ショート: short hair, short bob, pixie cut、アップスタイル: ponytail, high ponytail, side ponytail, bun, double bun、ツインテール系: twin tails, twintails, low twin tails、その他人気: braid, french braid, drill hair, hime cut, ahoge。これらに「前髪＋色＋質感」を足すのが基本パターンです。\n\n【ChatGPT画像生成で髪型を指定する書き方】ChatGPT / DALL-E で使う場合は、タグを並べるより「肩までの短いボブ、内巻き、前髪あり、暗めのブラウン、やわらかい自然光で見える髪質」のように自然文で指定すると安定します。英語にするなら「A female anime character with a short inward bob haircut, blunt bangs, dark brown silky hair, soft natural lighting」のように、髪型・前髪・色・質感の 4 要素を一文にまとめます。\n\n【髪色のプロ指定 — 単色からグラデーションまで】基本色は blonde, brunette, black hair, red hair, silver hair, blue hair, pink hair。グラデーション指定は「gradient hair, pink to blue」「ombre hair, dark roots to light tips」のように始点→終点で書きます。メッシュは「streaked hair, blonde with pink highlights」、インナーカラーは「inner color hair, black with hidden red」。髪色は他パーツへの色滲みが起きやすいため、BREAK や CutOff で分離するのが安全です。\n\n【髪質・動きの表現で差をつける】「silky, straight」で光沢のあるストレート、「wavy, flowing」で風になびく動き、「curly, voluminous」でボリュームのあるカール。「wet hair」で濡れた質感、「messy hair, bedhead」で寝起き感、「windswept hair」で風に吹かれた躍動感。動きの表現は品質を大きく左右するので、重み付け (flowing hair:1.2) を加えることを推奨します。\n\n【髪飾り・アクセサリーで個性を出す】「hair ribbon, red」「flower in hair」「hairpin, star-shaped」「tiara」「hair ornament, butterfly」など、髪飾りはキャラの個性を決定づける重要アクセント。和風なら「kanzashi, japanese hair ornament」、ゴシックなら「black lace headband, dark rose」。髪飾りは (hair ribbon:1.3) のように強めの重み付けをしないと AI が省略しがちです。',
    useCases: [
      'オリジナルキャラクターのビジュアル設計',
      'VTuberやアバターのデザイン案出し',
      'ポートレート・人物写真風の画像生成',
      'コミック・ライトノベルの挿絵作成',
      '髪色グラデーション・インナーカラーの表現',
    ],
    tips: [
      '長さ＋スタイル＋色＋質感の4要素を組み合わせる',
      '重要な髪型は (keyword:1.2〜1.4) で強調する',
      'ネガティブプロンプトに「bad hair, messy hair」を入れて品質を安定させる',
      'アニメ調なら「anime style」、リアル調なら「photorealistic」を併用',
      '髪色の色滲みにはBREAK構文やCutOffで対策',
    ],
    faqs: [
      { question: '女性向け髪型プロンプトのおすすめは？', answer: 'ロング系（long hair, very long hair, waist-length hair）、ツインテール系（twin tails, low twin tails）、ボブ・ショート系（short bob, pixie cut）、アップスタイル（ponytail, bun, double bun）の 4 グループを覚えておくと、ほぼすべての女性キャラ髪型がカバーできます。「1 adult woman, [長さ], [スタイル], [色], [質感]」の順で書くと AI の解釈が安定します。' },
      { question: '髪型プロンプトは ChatGPT でも使えますか？', answer: '2026年12月時点で、ChatGPT は画像の生成と編集ができます。仕様は変わることがあります。自分の写真で髪型を試す手順は<a href="/guides/chatgpt-hairstyle-prompt-guide" class="text-sky-600 hover:underline">ChatGPTの髪型プロンプト</a>です。このページの英語タグは Stable Diffusion と NovelAI の書き方です。ChatGPT や Gemini では、タグを並べず、文で書いてください。' },
      { question: '自分に似合う髪型・髪色を AI で試せますか？', answer: '髪型そのものを自分の写真で試す手順は<a href="/guides/chatgpt-hairstyle-prompt-guide" class="text-sky-600 hover:underline">ChatGPTの髪型プロンプト</a>です。仕上がりは参考画像で、専門的な判定ではありません。似合う髪色の候補は<a href="/tools/hair-color-diagnosis" class="text-sky-600 hover:underline">似合う髪色診断</a>で試せます。' },
      { question: '前髪・もみあげ・後れ毛の細かい指定方法は？', answer: '前髪は「blunt bangs（ぱっつん）」「side-swept bangs（流し前髪）」「curtain bangs（センター分け）」「hime cut（姫カット）」など。もみあげは「sideburns, short sideburns」、後れ毛は「stray hair, hair strands」と書きます。これらは省略されがちなので (blunt bangs:1.2) のように重み付けすると確実です。' },
      { question: '髪色プロンプトと色滲み対策は？', answer: '基本色は blonde / brunette / black hair / red hair / silver hair / blue hair / pink hair。グラデーションは「gradient hair, pink to blue」、メッシュは「streaked hair, blonde with pink highlights」。複数キャラや服色と髪色が混ざる「color bleeding」を防ぐには BREAK 構文（「red hair BREAK blue dress」）または CutOff 拡張機能で領域固定が有効です。' },
      { question: 'ロング・ボブ・ショートの違いを画像で比較したい', answer: '本ページの 50+ 例文を順番にコピペして、同じプロンプトの「[hair length]」部分だけ差し替えると、AI の挙動が比較できます。Stable Diffusion・NovelAI ともにシードを固定（seed: 12345）すると、長さ以外を完全一致させて比較画像が作れます。' },
    ],
  },

  'clothing': {
    intro:
      '服装プロンプトは、キャラクターの世界観や時代設定、性格までを一目で伝える強力な表現手段です。AI画像生成では「dress」「suit」「blouse」「kimono」「hoodie」といった基本ワードに加え、素材（silk, denim, leather）、色、ディテール（lace trim, gold buttons, ripped jeans）を細かく指定することで、ファッション雑誌レベルの仕上がりを目指せます。\nStable Diffusionで特に効果的なのは、複数の衣装要素をカンマで区切って積み重ねる方法です。例えば「white blouse, navy knee-length skirt, cardigan, brown loafers」のように構成すると、AIが各パーツを正確に組み立てられます。Midjourneyの場合は「--style raw」と組み合わせることで、過度に装飾的な解釈を避けてリアルな服装表現が可能になります。\n\n【よく探される服装プロンプト】実用需要が高いのは「ドレス」「ビジネススーツ」「メイド服」「白無垢・着物」「ファンタジー衣装」です。ドレスなら evening gown, long dress, satin、メイド服なら maid outfit, white apron, frilled headdress、白無垢なら shiromuku, white wedding kimono, wataboshi hood のように、衣装名だけでなく必須パーツを 2〜4 個足すと再現性が上がります。\n\n【カジュアル・フォーマル・ファンタジー・コスチュームの4軸で整理する】服装プロンプトを体系的に覚えるには、日常系（casual：T-shirt, jeans, hoodie, sneakers）、フォーマル系（formal：suit, evening dress, tuxedo, pumps）、ファンタジー系（fantasy：medieval armor, mage robe, elf tunic, knight plate）、コスチューム系（costume：maid outfit, kimono, nurse uniform（自然な英語）, chef uniform（自然な英語））の4軸で引き出しを作るのが効率的です。各軸ごとに10〜20個の英単語を覚えておけば、組み合わせで数百種類の衣装表現が可能になります。\n\n【BREAKコマンドで色滲み（color bleeding）を防ぐ】複数の服装要素に別々の色を指定すると、Stable Diffusionでは色が混ざってしまう「color bleeding」が起きやすく、例えば「red dress, blue jacket」が紫系に変色することがあります。これを防ぐには「red dress BREAK blue jacket」とプロンプトを分割するか、CutOff 拡張機能で「red:dress || blue:jacket」のように領域ごとに色を固定する方法が有効です。Attention ウェイトと組み合わせて「(red dress:1.2) BREAK (blue jacket:1.2)」と書くとさらに安定します。\n\n【女性キャラ向けの定番パターン】女性キャラクター向けの服装では、トップス（blouse, cardigan, sweater, knit vest）とボトムス（long skirt, knee-length skirt, wide pants, jeans）のバランス、足元（pumps, sneakers, loafers）の選択、アクセサリー（scarf, earrings, hair ornament, handbag）の有無が印象を大きく左右します。「1 adult woman, white blouse, navy knee-length skirt, cardigan, loafers」のように「人数→上→下→足元→シーン」の順で書くと AI が解釈しやすくなります。',
    useCases: [
      'ファッションデザインのインスピレーション',
      'キャラクター設定資料の作成',
      'EC・アパレルサイト用のモックアップ画像',
      '時代劇・SF・ファンタジーの衣装イメージ作り',
    ],
    tips: [
      'トップス→ボトムス→足元→アクセサリーの順で記述すると安定する',
      '素材名（silk, wool, cotton）を入れると質感が劇的に向上',
      '「detailed clothing, intricate fabric texture」で品質タグを補強',
      'ネガティブに「nude, deformed clothes, extra sleeves」を追加',
    ],
    faqs: [
      { question: '女性向け服装プロンプトのおすすめは？', answer: '日常系（T-shirt, jeans, hoodie, casual dress）、フォーマル系（evening gown, long dress, business suit）、お仕事系（business suit, lab coat, chef uniform）、コスチューム系（maid outfit, kimono, fantasy outfit）の 4 ジャンルを覚えると、ほぼすべてカバーできます。「1 adult woman, [トップス], [ボトムス], [足元], [アクセサリー]」の順で書くと AI が解釈しやすくなります。年齢が若く見える場合はネガティブに child, teen を入れてください。' },
      { question: 'メイド服プロンプトの書き方は？', answer: '基本構文は「maid outfit, white apron, black dress, frilled headdress, long black dress, white apron, black shoes」。クラシック寄りは「victorian maid outfit, long black dress」、現代寄りは「modern maid uniform, knee-length dress」と書き分けます。リアル調なら「professional maid uniform, photorealistic」と質感タグを補強してください。種類の表は<a href="/guides/maid-outfit-prompt-guide" class="text-sky-600 hover:underline">メイド服プロンプト</a>です。' },
      { question: '白無垢プロンプトの書き方は？', answer: '基本構文は「shiromuku, white wedding kimono, wataboshi hood, traditional japanese bridal outfit, elegant white silk fabric」。和装婚礼の雰囲気を強めるなら「japanese shrine, soft daylight, ceremonial pose」を追加します。普通の着物に寄ってしまう場合は「pure white kimono, bridal kimono, no colorful pattern」を強め、ネガティブに「colorful kimono, casual yukata」を入れてください。振袖・浴衣・袴を含む種類の書き方は<a href="/guides/kimono-prompt-guide" class="text-sky-600 hover:underline">着物プロンプト</a>にまとめています。' },
      { question: 'ビジネススーツ・OL ファッションのプロンプトは？', answer: '「business suit, blazer, pencil skirt, blouse, pumps, high heels, office worker」が定番。色指定は「navy business suit」「grey pencil skirt」のように形容詞として書きます。OL リアル系では「Japanese office lady, formal suit, hair tied back, no excessive makeup, daylight office setting」が高品質。男性スーツは「business suit, tie, dress shirt, leather shoes, briefcase」。' },
      { question: '色違いの服装で色滲み（color bleeding）を防ぐには？', answer: '複数の色を指定すると Stable Diffusion では色が混ざってしまうことがあります。「red dress BREAK blue jacket」のように BREAK で分割するか、CutOff 拡張機能で「red:dress || blue:jacket」と領域ごとに色を固定すると安定します。Attention ウェイトと組み合わせて「(red dress:1.2) BREAK (blue jacket:1.2)」がさらに確実です。' },
      { question: '服装プロンプトはコスプレや衣装と何が違う？', answer: '本ページの「服装」は作例の並びです。一般的な服装のタグ一覧と書き方は<a href="/guides/clothing-prompt-guide" class="text-sky-600 hover:underline">服装プロンプト一覧</a>です。「コスプレ」は特定の衣装の部品、「衣装」は和服や甲冑など特殊な衣装です。' },
      { question: 'ファンタジー衣装プロンプトの書き方は？', answer: '騎士は medieval armor, knight plate、魔法使いは mage robe, wizard hat, magical staff、エルフは elf tunic のように、職業とパーツを分けて書きます。種類と、現代服に寄るときの直し方は<a href="/guides/fantasy-outfit-prompt-guide" class="text-sky-600 hover:underline">ファンタジー衣装プロンプト</a>にまとめています。' },
      { question: 'ドレスの種類を英語で指定するには？', answer: 'evening gown（イブニング）、cocktail dress（カクテル、自然な英語）、ball gown（ボールガウン、自然な英語）、wedding dress（ウェディング）のように種類を一つ決め、丈は long dress で固定します。袖・素材・色の表は<a href="/guides/dress-prompt-guide" class="text-sky-600 hover:underline">ドレスプロンプト</a>です。' },
    ],
  },

  'cosplay': {
    intro:
      'コスプレプロンプトは、特定のアニメ・ゲーム・歴史上のキャラクターの衣装やルックを再現するための専門的なプロンプト技術です。Stable Diffusionでは作品名や役名を直接入れる方法（例: 「miku hatsune cosplay」）と、衣装の構成要素を分解して記述する方法（例: 「twin teal hair, school uniform, tie」）の2通りがあり、後者の方が著作権リスクを避けつつ「それっぽい」画像を生成できます。\n「コスプレ プロンプト」「セーラー服 プロンプト」「メイド服 プロンプト」「制服 プロンプト」で探している場合は、衣装名だけでなく sailor collar、white apron、pleated skirt、school tie のような必須パーツまで入れるのが重要です。\nコスプレ特有の課題として、衣装のディテール再現と人物の自然さの両立があります。「cosplay photo, professional photography, studio lighting」といった撮影系キーワードを併用することで、実際のコスプレ写真に近いリアリティが得られます。Midjourneyでは「--ar 2:3 --style raw」が人物コスプレ写真に最適です。\n\n【定番コスプレ10選の呪文例】AIモデルが学習データで頻繁に見ているため再現性が高い定番コスチュームは、「sailor uniform（セーラー服）」「maid uniform（メイド服）」「school uniform（制服）」「miko costume（巫女装束）」「nurse outfit（ナース服）」「kimono（着物）」「cheerleader uniform（チアリーダー）」「witch costume（魔女コスチューム）」「bunny girl（バニーガール）」「fantasy armor（ファンタジー甲冑）」の10種類。これらをベースに色・素材・小物を追加するだけで、少ない指示でも安定した結果が得られます。\n\n【Stable Diffusion と NovelAI の使い分け】Stable Diffusionはリアル寄りの実写コスプレ写真が得意で、Realistic Vision や Juggernaut XL 系モデルは実写風コスプレ、Anything V5 や Counterfeit 系はアニメ調に最適です。一方 NovelAI は Artist タグを積極活用することで、特定作家の絵柄でコスプレキャラを描けるのが特徴。どちらもベースプロンプトは共通ですが、品質タグ（SD: masterpiece, best quality / NovelAI: best quality, amazing quality）とネガティブプロンプトの書式がモデルごとに微妙に異なる点に注意してください。\n\n【呪文の重み付けテクニック】コスプレの衣装要素は複数併記すると AI が省略する傾向があるため、重要パーツに「(sailor collar:1.2), (pleated skirt:1.3), (knee-high socks:1.1)」のように重みを散らすのがコツです。1.4 を超えると画像全体が崩壊しやすいので、1.1〜1.3 の範囲に収めるのが安全圏。さらに BREAK 構文を使うと「[上着]BREAK[下]BREAK[足元]」と要素を分離でき、色の干渉（color bleeding）も防げます。',
    useCases: [
      'コスプレ衣装のデザイン案出し',
      'イベントポスター・告知画像の作成',
      'キャラクター紹介資料の作成',
      'コミケ・ハロウィン用の参考画像',
    ],
    tips: [
      'キャラ名より「衣装の構成要素」で記述する方が安定する',
      '「professional cosplay photo, studio lighting」で写真品質を上げる',
      '武器や小物は「holding [item]」と明示すると認識率が上がる',
      'ネガティブに「low quality cosplay, fake wig」を入れる',
    ],
    faqs: [
      { question: 'AI コスプレプロンプトとは何ですか？', answer: 'AI 画像生成で特定のキャラクターやコスチュームのルックを再現するための呪文（プロンプト）です。Stable Diffusion・Midjourney・NovelAI で「sailor uniform（セーラー服）」「maid outfit（メイド服）」「miko costume（巫女装束）」のような英語キーワードをカンマ区切りで組み合わせて記述します。' },
      { question: 'キャラクター名を直接書いても大丈夫ですか？', answer: '著作権リスクがあるためお勧めしません。「miku hatsune cosplay」のように作品名・キャラ名を直接入れる方法もありますが、衣装の構成要素を分解して記述する方が安全かつ汎用的です。例: 「twin teal hair, school uniform, tie, headphones」のように特徴を分解すれば「それっぽい」コスプレ画像が得られます。' },
      { question: 'Stable Diffusion と NovelAI、どちらがコスプレに向いていますか？', answer: 'リアル系の実写コスプレ写真は Stable Diffusion（Realistic Vision・Juggernaut XL 系モデル）が、アニメ調のコスプレイラストは NovelAI または Anything V5 / Counterfeit / niji 5 が得意です。Midjourney は「--ar 2:3 --style raw」で人物コスプレ写真に最適化できます。' },
      { question: 'コスプレ衣装のディテールが消えないようにするには？', answer: '重要パーツに「(sailor collar:1.2), (pleated skirt:1.3), (knee-high socks:1.1)」のように重み付け（1.1〜1.3 範囲）を散らすのがコツです。それでも消える場合は BREAK 構文で「[上着] BREAK [下] BREAK [足元]」と要素を分離します。1.4 を超えると画像全体が崩壊するので注意してください。' },
      { question: 'コスプレ写真の品質を上げる呪文は？', answer: '「professional cosplay photo, studio lighting, DSLR camera, sharp focus, detailed costume」を品質タグとして併用すると、プロカメラマンが撮影したような仕上がりになります。ネガティブに「low quality cosplay, fake wig, bad anatomy, blurry」を必ず入れてください。' },
      { question: '武器や小物（剣・刀・銃など）はどう指定しますか？', answer: '「holding [item]」と明示すると認識率が大幅に上がります。例: 「holding katana, samurai armor」「holding magical staff, wizard robe」。さらに（holding:1.2, katana:1.3）のような重み付けや、ControlNet（OpenPose）でポーズを固定するのも有効です。' },
      { question: 'コスプレプロンプトは商用利用できますか？', answer: 'Prompta に掲載しているプロンプトはすべて無料・商用利用可能です。ただし、生成画像が既存キャラクターに似すぎる場合は著作権・肖像権の問題が発生する可能性があるため、商用利用前に必ず確認してください。汎用的な構成要素プロンプト（衣装の特徴を分解したもの）の方が安全です。' },
      { question: 'コスプレ衣装のデザイン案を出すのに最適なプロンプトは？', answer: '「あなたはコスプレ衣装デザイナーです。○○（テーマ）をモチーフに、オリジナル衣装のデザイン案を 5 つ、各案に主要素材・色・小物を含めて提案してください」のような構成が効果的です。詳しいプロンプト書き方は<a href="/guides/cosplay-prompt-guide" class="text-sky-600 hover:underline">コスプレプロンプトの書き方ガイド</a>を参照してください。' },
    ],
  },

  'anime': {
    intro:
      'アニメスタイルプロンプトは、日本のアニメ・マンガ調イラストをAIで生成するための核となるテクニックです。Stable Diffusionでは「anime style」「anime coloring」「manga style」「cel shading」といったベースキーワードに加え、特定の作画スタイル（90s anime, modern anime）を指定することで方向性を細かくコントロールできます。\nアニメ系モデル（Anything V5, Counterfeit, MeinaMix など）を使う場合、品質タグ「masterpiece, best quality, ultra detailed」とネガティブタグ「(worst quality, low quality:1.4), bad anatomy, bad hands」をテンプレ化しておくのが定番です。Midjourneyでは「niji 5」モードがアニメ表現に特化しており、「--niji 5 --style expressive」で鮮やかなアニメ風画像が得られます。\n\n【画像生成AIプロンプト例：アニメの基本形】最初に使うなら「1 adult woman, original anime character, long silver hair, blue eyes, casual jacket, standing on a city street, anime style, cel shading, masterpiece, best quality」が安全です。ここから髪型・服装・背景・表情を差し替えるだけで、SNSアイコン、立ち絵、ライトノベル挿絵、ゲームキャラクター案に展開できます。\n\n【アニメキャラクター設計の呪文パターン】オリジナルキャラクターを描くには「1 adult woman / 1 adult man」＋ 外見特徴（髪色・髪型・目の色・服装）＋ ポーズ ＋ 背景 の 4 要素を順番に記述します。例: 「1 adult woman, long silver hair, blue eyes, casual jacket, standing on a city street, sunset background, anime style」。再現しやすい組み合わせとして、ツインテール×ジャケット、銀髪×ファンタジー装備、ネコミミ×メイド服 があります。\n\n【画風・年代指定のテクニック】「プロンプト 画風 アニメ」で探している場合は、まず画風タグをプロンプト前半に置きます。「90s anime」でレトロなセル画風、「modern anime」で最近の深夜アニメ風、「cel shading, flat color, bold outlines」でくっきりしたアニメ塗り、「watercolor anime background」で淡い背景になります。画風は品質タグより前に置くと優先度が上がります。\n\n【表情・感情描写で物語性を加える】キャラの表情は「smile, happy」のような単純な指定から、「gentle smile, looking at viewer, tears in eyes, blushing」のような複合表現まで幅広く対応しています。感情と状況を組み合わせると物語性が出ます: 「crying, rain, holding umbrella, melancholic expression」。NovelAI では emotion タグがかなり精密で、「(gentle smile:1.2), soft eyes, slight blush」のように重み付けすると表情の繊細さが増します。\n\n【モデル選びの決定版ガイド】Stable Diffusion のアニメ系モデルは進化が速く、用途に合った選択が重要です。Anything V5 は汎用的で初心者向け、Counterfeit は美麗な色彩表現、MeinaMix はリアル寄りのアニメ調、AnimagineXL は SDXL ベースの最新鋭。Midjourney なら niji 5（アニメ特化）、DALL-E 3 はアニメ風指定が可能ですがスタイルの制御は弱め。モデル比較は同じプロンプトで 3-4 モデル試して好みの絵柄を見つけるのが最速です。',
    useCases: [
      'オリジナルキャラクターの設定画作成',
      '同人誌・Web漫画の参考素材',
      'SNSアイコン・ヘッダー画像の作成',
      'ライトノベルやゲームのコンセプトアート',
      'アニメキャラクターの表情・感情バリエーション',
    ],
    tips: [
      '品質タグ「masterpiece, best quality, ultra detailed」をテンプレ化',
      'アニメ系モデルやMidjourneyのniji 5モードを使う',
      '「(anime style:1.2)」で重み付けしてリアル化を防ぐ',
      'ネガティブに「3d, realistic, photo, bad anatomy」を入れる',
      '画風は品質タグの前に書くと優先度が上がる',
    ],
    faqs: [
      { question: '画像生成AIでアニメ風にする基本プロンプトは？', answer: 'まずは「anime style, cel shading, original anime character, masterpiece, best quality」を入れます。人物なら「1 adult woman / 1 adult man」＋髪型＋目の色＋服装＋背景を足すと安定します。例: 「1 adult woman, short bob hair, blue eyes, casual jacket, city street, anime style, cel shading, masterpiece, best quality」。' },
      { question: 'プロンプトでアニメの画風を変えるには？', answer: '画風タグを前半に置きます。レトロなら「90s anime, cel animation」、現代風なら「modern anime, clean line art」、水彩寄りなら「watercolor anime background」、マンガ調なら「manga style, screentone, black and white」。品質タグより前に置くと反映されやすくなります。' },
      { question: 'リアル寄りになってしまう時の対策は？', answer: 'ポジティブ側に「(anime style:1.2), cel shading, flat color, bold outlines」を入れ、ネガティブに「photorealistic, realistic, 3d render, live action」を追加します。Stable Diffusion ではアニメ系モデルを使うことも重要です。' },
    ],
  },

  'color': {
    intro:
      '色・カラープロンプトは、画像全体の雰囲気と感情表現をコントロールする最も基本的かつ強力な要素です。AI画像生成では「pastel colors」「vivid colors」「monochrome」「sepia tone」のような全体トーンの指定から、「pink and blue gradient」「warm color palette」「cinematic color grading」といった具体的な配色まで、多様な指示が可能です。\nStable Diffusionでは色指定が他の要素に「染み出す」（color bleeding）現象が起きやすいため、BREAK構文や領域指定（regional prompter）で対処するのがプロの手法です。Midjourneyでは「--style raw」を使うと色の解釈が忠実になり、「dominant color: teal」のような自然言語表記も認識します。配色は画像の感情的インパクトを決めるため、参考にしたい配色を持つアーティスト名を併記するのも効果的です。\n\n【色名プロンプト — 基本 20 色と応用】基本色（red, blue, green, yellow, pink, purple, white, black, orange, brown）はどのモデルでも安定して認識されますが、微妙なニュアンスを出すには「crimson, scarlet, coral」（赤系）、「navy, cerulean, azure, teal」（青系）、「emerald, mint, sage」（緑系）のような具体名が有効です。和風の色名（「桜色 sakura pink」「藍色 indigo blue」「朱色 vermillion」）も Stable Diffusion では意外と認識精度が高く、日本的な雰囲気を出すのに効果的です。\n\n【CutOff 拡張機能で部分色指定をマスターする】CutOff は Stable Diffusion WebUI の拡張機能で、プロンプト中の色指定を特定の対象に「固定」する機能です。例えば「red dress, blue ribbon」と指定したとき、ドレスが青っぽくなる色滲みを CutOff の「Target tokens: red-dress, blue-ribbon」で防止できます。Regional Prompter と併用すれば、画面の左右で完全に別の色使いを指定することも可能です。\n\n【BREAK コマンドによるセグメント分離】BREAK はプロンプトをセグメントに区切る構文で、「red dress BREAK blue sky BREAK green trees」のように書くと、AI が各セグメントを独立して解釈するため色干渉を大幅に抑えられます。特にマルチカラーの衣装（例：赤い上着＋青いスカート＋白い靴）を描くときに威力を発揮します。重み付けと組み合わせて「(red jacket:1.2) BREAK (blue skirt:1.2)」とすると最も安定します。\n\n【モノクロ・セピア・カラーグレーディング】「monochrome」「sepia」「desaturated」などのトーン指定は、写真的・映画的な仕上がりを目指すときに効果的です。「cinematic color grading, orange and teal, film grain」はハリウッド映画風の配色で、キャラクターを暖色（orange skin tone）、背景を寒色（teal shadows）に分離するテクニックです。CFG スケールを 8-12 に設定すると色指定が安定しやすくなります。',
    useCases: [
      '雰囲気重視のイメージビジュアル制作',
      'ブランドカラーに合わせた素材作成',
      '季節感のある背景・壁紙作成',
      '映画・ゲームのコンセプトアート',
      'マルチカラー衣装のカラーリング指定',
    ],
    tips: [
      '全体トーン → 具体的な色 → グラデーションの順で記述する',
      '「cinematic color grading」「film grain」で映画的な色合いに',
      '色の染み出しを防ぐにはBREAK構文やCutOff拡張を活用',
      'ネガティブに「oversaturated, washed out colors」を入れる',
      'CFGスケール 8-12 で色指定が安定しやすい',
    ],
    faqs: [
      { question: '髪色プロンプトの基本的な指定方法は？', answer: '基本色は blonde / brunette / black / red / silver / blue / pink hair。グラデーションは「gradient hair, pink to blue」「ombre hair, dark roots to light tips」、メッシュは「streaked hair, blonde with pink highlights」、インナーカラーは「inner color hair, black with hidden red」。「自分に似合う髪色を AI で試したい」方は当サイトの「似合う髪色診断 AI」（ログインで 3 回無料（全ツール共通・1 回 1 ポイント））もご利用ください。' },
      { question: '服色（衣装の色）を正確に指定するには？', answer: '「red dress」「navy blazer」「emerald green skirt」のように形容詞として書きます。複数の服に別々の色を指定すると色が混ざる「color bleeding」が起きやすいので、BREAK 構文（「red dress BREAK blue jacket」）か CutOff 拡張機能（「red:dress || blue:jacket」）で領域固定するのが安全です。Attention ウェイト併用（(red dress:1.2) BREAK (blue jacket:1.2)）でさらに安定します。' },
      { question: '背景色だけを指定するには？', answer: '「plain white background」「pure black background」「gradient sunset background, orange to pink」のように指定。被写体と背景の色を分離したい場合は「subject: girl in red, BREAK background: blue gradient」のように BREAK で完全分離します。スタジオ風には「seamless backdrop, studio background」、グラデーション系は「gradient background, [start color] to [end color]」が定番。' },
      { question: 'パーソナルカラーに合った色を AI でみつけたい', answer: '当サイトの「パーソナルカラー診断 AI」では、写真 1 枚で AI が 4 シーズン（春・夏・秋・冬）を判定し、似合う 16 色（服・口紅・髪色・アクセサリー）を提案します。ログインで 3 回無料（全ツール共通・1 回 1 ポイント）で利用可能。各シーズンの完全ガイド（春 / 夏 / 秋 / 冬）も別ページにあります。' },
      { question: '色滲み（color bleeding）が起きる仕組みと対策は？', answer: 'Stable Diffusion は近接した単語を関連付けて処理するため、「red dress, blue jacket」のように複数色を併記すると色が混ざる「color bleeding」が発生します。対策は ① BREAK 構文で分割、② CutOff 拡張機能で領域分離、③ Attention ウェイト併用、④ ControlNet の Color Map で色配置を物理固定、の 4 段階。CFG スケールを 8-12 に上げると色の解釈が強化されます。' },
      { question: 'パステル・ネオン・モノクロなど特殊な色調を出すには？', answer: '全体トーンを最初に書きます。「pastel colors, soft palette」「neon colors, vivid」「monochrome black and white」「sepia tones, vintage」のような形容詞句を冒頭に置くと、AI が全体カラースキームを統一しやすくなります。「cinematic color grading, film grain」を追加すると映画的な色合いに、「watercolor palette, soft washes」で水彩風になります。' },
    ],
  },

  'costume': {
    intro:
      '衣装・装飾品プロンプトは、キャラクターの個性を完成させるアクセサリーや小物類を表現するためのテクニックです。「necklace」「earrings」「crown」「glasses」「choker」「ribbon」など、英語の基本ワードを覚えておくとAIが認識しやすく、複数併用することで装飾性の高いキャラクターが作れます。\n装飾系プロンプトの難しさは、AIが小物を「忘れる」または「過剰に増やす」点です。「(intricate gold necklace:1.3)」のように重み付けを強めにかけ、ネガティブに「too many accessories, deformed jewelry」を入れて制御するのが基本戦略です。和風キャラには「kanzashi（簪）」「obi（帯）」、ファンタジー系には「tiara, gem, magical pendant」など、ジャンル特有の語彙を覚えておくと表現の幅が広がります。\n\n【コスチューム 5 大カテゴリと定番呪文】衣装・装飾品は 5 つのカテゴリに大別できます。\n1. **和風**: kimono, hakama, yukata, obi, kanzashi, geta, furisode — 季節を添えると雰囲気が出ます（cherry blossoms, autumn leaves）\n2. **甲冑・アーマー**: plate armor, chainmail, leather armor, gauntlets, helmet, shield — ファンタジー系は「ornate, glowing runes, magical」を追加\n3. **ジュエリー**: necklace, pendant, earrings, bracelet, ring, tiara, crown — 素材名（gold, silver, diamond, ruby）を必ず併記\n4. **ゴシック・ダーク**: choker, lace gloves, corset, black veil, cross pendant — 「dark, gothic, elegant」で雰囲気統一\n5. **SF・メカ**: visor, cybernetic eye, mech suit, LED strip, holographic display — ネオンカラーとの組み合わせが定番\n\n【装飾品が消える問題の対処法】AIが装飾品を「忘れる」のは最も多いトラブルです。対策は 3 段階:\n1. **(keyword:1.3)** で重み付け — 最初の防壁\n2. **BREAK 構文**で分離 — 「character description BREAK (golden crown:1.3), (diamond earrings:1.2)」と装飾品を独立セグメントに\n3. **ControlNet の参照画像** — 装飾品の位置を物理的に固定。Canny や Depth モードが有効\n\n逆に装飾品が**増殖する**場合は、ネガティブに「too many accessories, duplicate jewelry, extra rings」を入れてください。',
    useCases: [
      'キャラクターデザインの細部仕上げ',
      'ジュエリー・アクセサリーのデザイン案出し',
      'ファンタジー・歴史物のコスチューム設計',
      'ゲームアバターのカスタマイズ案',
      '和風キャラクターの装飾品指定',
    ],
    tips: [
      'アクセサリーは (keyword:1.3) でしっかり重み付けする',
      '「intricate, detailed, ornate」を装飾語として併用する',
      '素材名（gold, silver, gemstone）を必ず入れる',
      'ネガティブに「deformed jewelry, broken accessories」を入れる',
    ],
  },

  'body-type': {
    intro:
      '体型プロンプトは、キャラクターの体格・プロポーション・ポーズを指定するための重要な要素で、リアル系・アニメ系どちらでも頻繁に使われます。Stable Diffusionでは「slim」「petite」「athletic」「muscular」「curvy」といった体型ワードに加え、身長感（tall, short）、姿勢（standing, sitting, dynamic pose）を組み合わせて指示します。\n体型表現の難所は手や指の崩れやすさで、これは現在のAI画像生成の最大の課題のひとつです。「detailed hands, perfect anatomy, correct proportions」を品質タグとして入れ、ネガティブには必ず「bad hands, extra fingers, missing fingers, bad anatomy, deformed」を入れるのが定石です。ポーズ指定では「contrapposto」「dynamic action pose」のような美術用語が高精度に認識されます。ControlNetを併用すると、参照画像から体型・ポーズを正確にコピーできます。\n\n【身長系の呪文テクニック】身長は「tall」「short」だけでは AI に伝わりにくいため、「tall adult, long legs」や「short adult, small frame」のように身体的特徴を成人とセットで記述するのがコツです。2 人構図で身長差を出したいときは「height difference, tall man and short woman, looking down at her」のように関係性をセットで書くと安定します。数値指定（170cm など）は Stable Diffusion では機能しないため、相対的な形容詞で表現してください。\n\n【体格系（スレンダー/アスリート/ぽっちゃり）の使い分け】痩せ型は「slim, slender, thin」のうち「slender」が最もバランスの取れた細身表現で、「skinny」は骨ばった印象が強くなります。アスリート体型は「athletic build, toned body, muscular arms」、ぽっちゃり系は「chubby, plump, plus-size, healthy build」が定番。重み付けは (slender:1.2) 程度で十分で、1.4 を超えると体が崩壊しやすいので注意してください。\n\n【年齢感は20代から】このカテゴリの人物はすべて20歳以上の大人です。10代や、child、teenager、youthful は使いません。20代→「young adult, adult, healthy build, athletic」、30代→「adult in their thirties, curvy, healthy build」、40代以上→「mature adult, broader frame, soft silhouette」。小柄にしたいときも年齢は下げず、「short adult, small frame」と成人をセットで書きます。\n\n【ポーズ連携テクニック】体型とポーズはセットで指定すると説得力が増します。スレンダー体型×「elegant pose, hand on hip, walking」、筋肉質×「power stance, arms crossed」、小柄な大人×「short adult, standing, hands at sides」のように、体型の特性を活かすポーズを選ぶのがプロのテクニックです。\n\n【モデル別の体型挙動】リアル系モデル（Realistic Vision, Juggernaut XL）はデフォルトが標準〜やや細身で、体型指定への反応が素直です。アニメ系モデル（Anything V5, Counterfeit）はデフォルトが極端に細身のため、「curvy」「muscular」の効きが弱く、重み付けを 1.3 以上に上げる必要があります。NovelAI では Artist タグとの相性もあるため、体型が安定しないときはモデルやArtistを変えてみるのも有効な手段です。男性キャラの体型・髪型・服装は、男性キャラのプロンプト一覧（/guides/male-character-prompt-guide）にまとめています。',
    useCases: [
      'キャラクターの基本デザイン設計',
      'ファッション撮影・ポートレート風の生成',
      'アクションシーン・戦闘ポーズの作成',
      'スポーツ・フィットネス系の素材',
      '身長差カップル・体格差構図の作成',
    ],
    tips: [
      '体型 → 身長 → 姿勢の3要素で記述する',
      '「perfect anatomy, correct proportions」を必ず入れる',
      '手の崩れ対策に「detailed hands, five fingers」を併用',
      '正確なポーズが必要ならControlNetで参照画像を使う',
      '重み付けは1.2程度が安全圏、1.4超は体の崩壊に注意',
    ],
  },

  'camera': {
    intro:
      'カメラ・アングルプロンプトは、画像の構図と視点を決定づける、いわば「映像監督」的な役割を果たす要素です。「close-up」「medium shot」「full body shot」「wide shot」のような基本構図から、「low angle」「high angle」「dutch angle」「bird\'s eye view」といった視点指定、さらに「shallow depth of field」「bokeh」「cinematic composition」のような撮影技法まで、幅広く指示できます。\nMidjourneyは特にカメラ系プロンプトに強く、「shot on Sony A7IV, 85mm lens, f/1.4」のような実機材スペック指定にも反応します。Stable Diffusionでは「professional photography, dramatic lighting, rule of thirds」を併用すると、構図の安定性が大きく向上します。映画的な雰囲気を出したい場合は「cinematic still, anamorphic lens, film grain」が定番の組み合わせです。\n\n【コピペで使える構図テンプレート 10 選】すぐに使える実践的な呪文テンプレートです:\n1. ポートレート基本: 「close-up portrait, soft lighting, shallow depth of field, 85mm lens」\n2. 全身ショット: 「full body shot, standing pose, studio lighting, white background」\n3. シネマティック: 「cinematic still, anamorphic lens, dramatic lighting, film grain, 2.39:1 aspect ratio」\n4. 俯瞰: 「bird\'s eye view, top-down shot, aerial perspective, city below」\n5. ローアングル迫力: 「low angle shot, looking up, dramatic perspective, heroic pose」\n6. 横顔: 「side profile, rim lighting, dark background, dramatic shadows」\n7. 背面ショット: 「from behind, over the shoulder, looking at scenery, depth」\n8. 超接写: 「extreme close-up, macro shot, eyes detail, skin texture, 100mm macro lens」\n9. 群像構図: 「group shot, multiple characters, symmetrical composition, wide angle」\n10. ダッチアングル: 「dutch angle, tilted frame, dynamic composition, action scene」\n\n【ライティング 8 パターン — 雰囲気を劇的に変える】ライティングだけで画像の印象は 180 度変わります:\n- 「soft lighting」— 柔らかく自然、ポートレート向き\n- 「dramatic lighting」— 強い陰影、ドラマチック\n- 「rim lighting / backlight」— 被写体の輪郭が光る逆光\n- 「golden hour」— 夕暮れの暖かい自然光\n- 「studio lighting, three-point lighting」— プロの撮影スタジオ\n- 「neon lighting」— サイバーパンク・夜の繁華街\n- 「candle light, warm」— 暖かい室内の雰囲気\n- 「moonlight, cool blue」— 月明かりの冷たい光\n\n【レンズ・機材指定で差をつける（Midjourney 特に有効）】Midjourney はカメラ機材名に強く反応します。「shot on Canon 5D Mark IV, 50mm f/1.4」でリアルなボケ味、「shot on Fujifilm X-T4, 23mm f/1.4」でフィルム調の色味、「Leica M10, 35mm Summilux」で上品なドキュメンタリー風。Stable Diffusion ではレンズ効果は「depth of field, bokeh, f/1.4」のような一般的記述の方が安定します。\n正面・斜め・全身など他の構図は、構図・アングルのプロンプト一覧にまとめています。',
    useCases: [
      '映画的・ドラマチックな構図のシーン作成',
      'ポートレート撮影風の人物画像',
      '広告・ポスター用のビジュアル',
      'ゲームのキービジュアル・コンセプトアート',
      'サイバーパンク・ネオンライティング系の作品',
    ],
    tips: [
      '構図 → 視点 → 撮影機材 → ライティングの順で記述',
      '「cinematic, dramatic lighting, depth of field」を組み合わせる',
      '実機材名（Sony A7, 35mm lens）はMidjourneyで特に有効',
      'ネガティブに「flat composition, boring angle, bad lighting」を入れる',
      'コピペ可能なテンプレートから始めて、要素を差し替えるのが最速',
    ],
    faqs: [
      { question: 'カメラアングル・構図プロンプトの基本指定方法は？', answer: '基本は「[アングル], [距離], [構図]」の 3 要素。アングルは「low angle（ローアングル）」「high angle（ハイアングル）」「bird-eye view（俯瞰）」「dutch angle（傾き）」。距離は「close-up（クローズアップ）」「medium shot（ミディアム）」「full body（全身）」「wide shot（広角）」。構図は「rule of thirds（三分割法）」「centered composition（中央構図）」「leading lines（リーディングライン）」を組み合わせます。' },
      { question: 'ライティングプロンプトの種類と使い分けは？', answer: '主要なライティングは ① natural light（自然光）、② studio lighting（スタジオライティング）、③ rim lighting（リムライト・逆光）、④ cinematic lighting（映画的照明）、⑤ golden hour（ゴールデンアワー）、⑥ blue hour（青の時間）、⑦ neon lighting（ネオン）、⑧ candlelight（キャンドルライト）。シネマティックさを出すには「dramatic lighting, depth of field, volumetric light」を組み合わせるのが定番です。' },
      { question: 'シネマティックな写真風プロンプトを作るには？', answer: '「cinematic photography, film grain, anamorphic lens, dramatic lighting, depth of field, 35mm film, kodak portra」を組み合わせると映画ワンシーン風の質感になります。Midjourney は「--ar 2:3 --style raw --stylize 250」、Stable Diffusion は Realistic Vision・Juggernaut XL 系モデルが向いています。「cinematic color grading, teal and orange」で映画的なカラーグレーディングも可能。' },
      { question: '俯瞰・ローアングルなど特殊アングルが反映されない', answer: '重み付けを上げてください。「(low angle:1.3)」「(bird-eye view:1.4)」のように 1.3 以上の強調が必要です。それでも反映されない場合は ControlNet（OpenPose・Depth）で参照画像のカメラ位置を物理固定するのが確実。Midjourney は「--ar 9:16」（縦長）でローアングル感が出やすく、「--ar 16:9」（横長）で俯瞰感が強調されます。' },
      { question: '実機材名（Sony・Canon・35mm レンズ）を書く効果は？', answer: 'Midjourney では実機材名が非常に強力で、「Sony A7 IV, 50mm f/1.4 lens, ISO 200」と書くだけで一気にプロカメラマン風になります。Stable Diffusion でも一定の効果があり、「shot on Canon EOS R5, 85mm portrait lens, shallow depth of field」のように具体化すると質感が向上。逆に DALL-E 3 では機材名はあまり効かないため、ライティング・構図の言葉で代替してください。' },
      { question: 'ポートレート写真のおすすめプロンプトは？', answer: '基本テンプレート: 「professional portrait photography, soft natural light from the side, shallow depth of field, blurred background, [被写体]、85mm lens, eye-level angle, sharp focus on eyes」。ビジネス用途なら「LinkedIn profile photo, neutral background, formal lighting」、芸術系なら「fine art portrait, dramatic chiaroscuro lighting」、ファッション系なら「Vogue editorial photography, dramatic pose」を組み合わせます。' },
    ],
  },

  'photo-edit': {
    intro:
      'AI写真加工プロンプトは、あなたがアップロードした実際の写真を AI に編集させるための「指示文」です。AI 画像生成（テキストから新規生成）とは区別される領域で、**Google Gemini 2.5 Flash Image（通称 Nano Banana）/ ChatGPT の画像編集機能 / DALL-E 3 inpainting** などが代表的なツール。「服を別のスタイルに着せ替える」「背景を削除する」「壁の色を変える」「白黒写真をカラー化する」といった作業を、Photoshop を開かずに自然文の指示だけで実行できます。\n\n【3 大ツールの使い分け】\n- **Gemini 2.5 Flash Image (Nano Banana)** — 最も柔軟で精度が高い。識別保持（ID preservation）に強く、人物の顔・骨格を残したまま服装/髪型/背景を変えるのが得意。本サイトのプロンプトは Gemini で動作確認済み。\n- **ChatGPT 画像編集** — Gemini と並ぶ実用ツール。証明写真・プロフィール写真生成は ChatGPT の方が安定する傾向。長文プロンプトに強い。\n- **DALL-E 3 inpainting** — 部分マスク指定での編集が可能。ホクロ除去・小さな修復に向く。\n\n【7 大ユースケース】(1) **壁紙・インテリア配色シミュレーション** — リフォーム前の DIY 検討。(2) **髪色変更シミュレーション** — 美容院予約前の試着。(3) **証明写真・パスポート写真 AI 生成** — 自撮りからフォーマル写真へ。(4) **プロフィール写真・LinkedIn ヘッドショット** — ビジネス用途。(5) **服装着せ替え（参照画像から移植）** — EC・ファッション提案。(6) **背景透過・置換・削除** — 商品撮影・人物切り抜き。(7) **白黒写真カラー化・古写真修復** — 家族写真のレストア。\n\n【効くプロンプト 5 大原則】① **「アップロードした写真の **だけ** を編集」を明示** — 「Edit only the X of the uploaded photo」と書き、AI が全体を再生成しないよう制御。② **保持要素を列挙** — 「Keep the person\'s identity, eye shape, jawline, hair length, pose, background exactly」と保持事項を全部書く。③ **目標を具体的に** — 色は HEX 指定（#A8B89A）、服装は素材まで（cotton, knit）、髪色は CIELab 系（cool ash brown, warm honey blonde）。④ **「Do not regenerate from scratch」** — 既存ピクセル上で操作することを明示。⑤ **出力解像度を指定** — 「Output at the original resolution, photorealistic and natural-looking」で品質を担保。\n\n【Nano Banana の能力境界】Gemini 2.5 Flash Image でも難しい領域があります: **(a) 透明 PNG 生成不可** — 背景透過用途は remove.bg / Photoroom を推奨。**(b) 大幅な構造変更は識別崩壊** — 「年代変身（50 年後）」「ジブリ風変換」など整図再描画が必要なものは顔が変わりがち。**(c) 集合写真の特定人物だけ削除** — 周囲のピクセル復元が完璧でないため、痕跡が残ることが多い。サイト内の各プロンプト詳細ページで Before/After サンプルを公開しているため、実際の挙動を確認したうえで利用ください。',
    useCases: [
      '部屋の壁紙・配色シミュレーション（リフォーム前 DIY 検討）',
      '髪色変更シミュレーション（美容院予約前の試着）',
      '証明写真・パスポート写真の AI 生成（マイナンバー・運転免許用）',
      'プロフィール写真・LinkedIn ヘッドショットの整え',
      '服装の着せ替え・参照画像からの移植（EC・ファッション提案）',
      '背景透過・背景置換・不要物除去',
      '白黒写真のカラー化・古写真の修復',
      '美肌レタッチ・ホクロ除去（識別保持型の小修正）',
    ],
    tips: [
      '「Edit only the X of the uploaded photo」で AI に全体再生成を防止',
      '保持する要素（顔・骨格・髪型・背景・ポーズ）は冗長でも全部書く',
      '色は HEX、素材は具体名、髪色は CIELab 系で曖昧さを排除',
      '「Do not regenerate from scratch — operate on existing pixels」で識別を保護',
      '透明 PNG / 大幅な構造変更は Gemini 苦手。詳細ページの Before/After サンプルで挙動確認してから使う',
    ],
  },

  // ========== テキスト系カテゴリ (5) ==========
  'writing': {
    intro:
      'ライティング向けAIプロンプトは、ChatGPT・Claude・Geminiで高品質な文章を生成するための指示文設計テクニックです。単に「ブログを書いて」と頼むだけでは汎用的な文章しか得られませんが、役割設定（あなたはプロの編集者です）、対象読者、文体（です・ます調 / である調）、文字数、構成（見出し付き / 結論先出し）を明示することで、AIの出力品質は劇的に変わります。米国の調査では、適切なプロンプト設計でライティング業務の効率が 2〜5 倍に向上したという報告も多く、すでに業務必須スキルになりつつあります。\n\n【ライティング系プロンプトの 5 つの構成要素】効率的な文章生成プロンプトは、(1) ロール設定（「あなたは 30 代女性向け美容ブログの編集者です」）、(2) 対象読者（「シミに悩む 40 代女性」）、(3) 目的（「商品の魅力を伝える」「専門知識を平易に説明する」）、(4) 文体・トーン（「カジュアル」「フォーマル」「親近感ある語り口」）、(5) 構成・字数（「H2 を 3 つ・全体 1500 字・結論先出し」）の 5 要素で構成します。これらをテンプレ化すれば、毎回ゼロから書く負担がなくなります。\n\n【Few-Shot プロンプティングで文体を再現する】Few-Shot は理想の文章サンプルを 2〜3 例先に示してから本題を依頼する手法で、抽象的なルール定義よりも遥かに高い精度で文体を再現できます。例えば「以下の 3 つの記事タイトルの語感を真似て、新作の美容クリームの記事タイトル案を 10 個」のように、参考例で語感や雰囲気を伝えると、AIは思考のテンプレートを学習します。サンプルは質の高いものを少数提示する方が、低質な例を大量に渡すより効果的です。\n\n【コピーライティングフレームワーク（AIDA / PAS / 4U）の活用】商品紹介・LP・広告コピーには確立されたフレームワークがあり、AI への指示でこれらを直接呼び出せます。AIDA（Attention 注目→ Interest 興味→ Desire 欲求→ Action 行動）、PAS（Problem 問題提起→ Agitation 煽り→ Solution 解決）、4U（Urgent 急ぎ・Useful 有益・Unique 独自・Ultra-Specific 超具体）。プロンプトに「PAS の流れで」「AIDA フレームワークで」と書くだけで構造化された原稿が得られます。\n\n【ChatGPT・Claude・Gemini の使い分け】ライティングタスクでは各 AI に得意領域があります。ChatGPT は創造的なライティング（ストーリー・キャッチコピー・アイデア発想）に強く、Claude は長文の精緻な要約・論理的な解説・編集校正に優れ、Gemini はマルチモーダル（参考画像と一緒に指示する）と長文（最大 1M トークン）対応が強み。複数 AI を併用して下書き → 校正 → 仕上げ のパイプラインを作ると最強です。\n\n【SEO ライティングへの応用】検索流入を狙うブログ記事には、見出し階層・キーワード密度・読了時間を意識したプロンプトが必要です。「H1・H2 を SEO キーワード『○○ 書き方』中心に組み立て、専門用語は初出で簡単な定義を添え、自然な文章で 2500 字書いてください」のように指示すると、AI は SEO 要件を踏まえた構造で書いてくれます。タイトル候補・メタディスクリプション・FAQ も同時に出力させるとワンストップで完成します。',
    useCases: [
      'ブログ記事・SEO 記事の執筆支援',
      'コピーライティング・LP の本文作成',
      'メール文面・営業文の高速ドラフト',
      '小説・シナリオのプロット組み立て',
      '広告コピー・キャッチフレーズの大量バリエーション生成',
      'SNS 投稿文（X・Instagram・LinkedIn）の最適化',
    ],
    tips: [
      'ロール設定 → 対象読者 → 文体 → 文字数 → 構成の 5 点を明示する',
      'Few-Shot（参考例 2〜3 つ）で文体・トーンを教え込む',
      'AIDA / PAS / 4U などコピーライティングフレームワークを直接呼び出す',
      '「Step by Step で考えてください」で論理を引き出す',
      '出力後に「もっと自然に」「もっと簡潔に」と段階的に修正させる',
      'SEO 記事は H2 構造とキーワード密度を含めて指示する',
    ],
    faqs: [
      { question: 'AI ライティングプロンプトとは何ですか？', answer: 'ChatGPT・Claude・Gemini などの AI に文章作成を依頼するときに使う「指示文」のことです。役割設定・対象読者・文体・字数・構成の 5 要素を明示することで、AI の出力品質は単に「書いて」と頼んだ場合と比べて 2〜5 倍向上することが報告されています。' },
      { question: 'ライティングプロンプトでブログ記事を書く方法は？', answer: '「あなたは○○分野の専門ブロガーです。30 代の働く女性をターゲットに、SEO キーワード『シミ ケア』を含めて 1500 字のブログ記事を H2 を 3 つ立てて書いてください。結論先出しで、専門用語には簡単な定義を添えてください」のように、ロール・読者・目的・構成・字数・トーンを揃えて指示するのが基本です。詳しい書き方は<a href="/guides/prompt-writing-guide" class="text-sky-600 hover:underline">プロンプトの書き方完全ガイド</a>を参照してください。' },
      { question: 'AI で書いた記事は SEO に有効ですか？', answer: 'はい、適切に書かれた AI 記事は SEO に有効です。Google は 2024 年以降「コンテンツの作成者（人 / AI）」より「有用性・専門性」を評価する方針を明示しており、AI 生成記事でも実用情報を含めば検索順位は上がります。ただし、ファクトチェック・独自視点の追加・最新情報の補完は必要です。' },
      { question: 'ChatGPT・Claude・Gemini どれがライティングに最適ですか？', answer: 'タスクによって異なります。創造的ライティング（キャッチコピー・小説・アイデア発想）は ChatGPT、長文の論理的な解説・編集校正は Claude、マルチモーダル（画像参照）と超長文の取り回しは Gemini が得意です。複数 AI を併用して「下書き → 校正 → 仕上げ」パイプラインを組むのが最強です。' },
      { question: 'コピーライティングで使える AI プロンプトテンプレートは？', answer: 'AIDA（Attention → Interest → Desire → Action）・PAS（Problem → Agitation → Solution）・4U（Urgent / Useful / Unique / Ultra-Specific）が定番です。「PAS の流れで、シミに悩む 40 代女性向けに新作美容クリームの広告コピーを 200 字で」のように、フレームワーク名を直接プロンプトに含めると構造化された原稿が得られます。' },
      { question: 'AI 文章を自然に仕上げるコツは？', answer: '初回出力をベースに「もっと自然に」「もっと簡潔に」「○○のトーンに寄せて」と追加指示する反復改善が最強です。Few-Shot で理想のサンプルを 2〜3 個渡しておくと、初回から目的の文体に近づきます。最終確認は必ず人間が行い、敬語の自然さや業界慣習との整合性をチェックしてください。' },
      { question: 'AI ライティングプロンプトを業務で共有・管理するには？', answer: '少人数なら .md ファイルで Git 管理、規模が大きくなれば Notion・Confluence・PromptLayer などの専用ツールに移行します。重要なのは「変数化（{topic} {audience} {tone}）」「メタデータ（成功例・失敗パターン）」「バージョン履歴」の 3 点です。プロンプトは資産なので継続投資が業務効率の長期差につながります。' },
      { question: 'Prompta のライティングプロンプトは無料で使えますか？', answer: 'はい、Prompta に掲載しているすべてのライティングプロンプトは無料でコピー・商用利用可能です。生成された記事の著作権は通常利用者に帰属しますが、AI ツール本体の利用規約（OpenAI / Anthropic / Google）にも従ってください。' },
    ],
  },

  'programming': {
    intro:
      'プログラミング向けプロンプトは、AIをコーディングパートナーとして活用するための指示文設計です。コード生成・デバッグ・リファクタリング・コードレビューなど目的によって最適なプロンプト構造が異なります。基本は「言語・フレームワーク・バージョン」「目的」「制約条件（型安全 / 副作用なし / O(n)以下など）」を最初に明示することです。\nClaudeやChatGPTにバグを質問する際は、エラーメッセージ全文と再現コードを丸ごと貼り付け、「期待する動作」と「実際の動作」を分けて書くと、的確な原因特定ができます。コードレビューを頼む場合は「セキュリティ観点で」「パフォーマンス観点で」「可読性観点で」と観点を分けて複数回問うのが効果的です。複雑な実装では「まず設計を提案して、私の確認後に実装してください」と段階分けすると暴走を防げます。',
    useCases: [
      '新機能のコード生成・スキャフォールド作成',
      'バグの原因特定とデバッグ',
      'リファクタリング・コード品質向上',
      'コードレビュー・セキュリティ監査',
    ],
    tips: [
      '言語・FW・バージョン・制約条件を最初に明示する',
      'バグ質問は「エラー全文＋期待動作＋実際の動作」を分けて書く',
      'レビューは観点別（セキュリティ/速度/可読性）に分けて依頼',
      '複雑な実装は「設計→確認→実装」の段階分けで暴走を防ぐ',
    ],
  },

  'business': {
    intro:
      'ビジネス向けプロンプトは、企画書・プレゼン資料・マーケティング戦略・データ分析など、業務効率化のためのAI活用テクニックです。ビジネス文書では正確性・論理性・敬語の自然さが求められるため、ChatGPTやClaudeに対しては「あなたは経営コンサルタントです」「あなたは新規事業の責任者です」など、役割と業界知識を明確に与えることが第一歩です。\n企画書作成では「3C分析」「SWOT分析」「ロジックツリー」など既存のフレームワーク名を直接指示することで、構造化された出力が得られます。データ分析の依頼では数値の根拠を必ず確認し、AIの「ハルシネーション（幻覚）」を防ぐために「不明な点は推測せず、不明と明示してください」と一文加えるのが鉄則です。プレゼン資料はマークダウン形式で出力させると、後でスライドツールに移植しやすくなります。',
    useCases: [
      '企画書・提案書のドラフト作成',
      '営業メール・商談スクリプトの作成',
      'マーケティング戦略の壁打ち',
      'データ分析・市場調査の整理',
    ],
    tips: [
      '役割（経営者・コンサル・営業）を最初に設定する',
      'フレームワーク名（3C, SWOT, 4P）を直接指示して構造化',
      '「不明な点は推測せず明示してください」でハルシネーション対策',
      'プレゼン用はマークダウン形式で出力させる',
    ],
  },

  'education': {
    intro:
      '教育向けプロンプトは、学習計画の設計・教材作成・問題生成・概念説明など、学ぶ側と教える側の双方を支援するAI活用法です。「中学2年生にもわかるように」「専門用語を避けて」「比喩を使って」のように対象レベルを明示することで、AIは説明の難易度を細かく調整します。Claudeは特にこの手の階層的な説明に強く、Feynman Technique（自分の言葉で教える）を再現できます。\n問題生成では「○○の概念を確認できる5問の選択式問題を、解説付きで作成してください」と具体的に依頼します。学習計画作成では「3ヶ月で英検準1級レベルに到達する週間学習計画を、月次マイルストーン付きで」のように期間・目標・粒度を明示することで実用性が高まります。間違えた問題を貼り付けて「なぜ間違えたか3ステップで解説して」と頼むのも効果的な使い方です。',
    useCases: [
      '学習計画・カリキュラムの作成',
      '練習問題・小テストの自動生成',
      '難しい概念のわかりやすい解説',
      '英会話・語学学習の対話相手',
    ],
    tips: [
      '対象レベル（小学生・高校生・社会人）を必ず明示する',
      '「比喩を使って」「日常例で」と表現方法を指定する',
      '問題生成は「○問・形式・解説の有無」を具体的に指示',
      '間違えた問題は「3ステップで解説」と段階分けを依頼',
    ],
  },

  'creative': {
    intro:
      'クリエイティブ向けプロンプトは、アイデア発想・ストーリーテリング・ブレインストーミング・コンセプト作りなど、創造性を引き出すためのAI活用法です。AIは「数を出す」のが得意なので、「斬新なアイデアを20個出してください」のように大量生成を頼み、その中から人間が選別する流れが効率的です。質を上げたい場合は「ターゲット層」「制約条件」「既存案との差別化ポイント」を明示します。\nストーリーテリングではキャラクター設定・世界観・テーマ・トーンを与え、「3幕構成で」「主人公の葛藤を中心に」のような構造指定が効きます。Claudeは長文の物語生成に強く、ChatGPTはアイデアの発散と組み合わせに強い、という使い分けも覚えておくと便利です。詰まったら「全く逆の発想で」「業界外の視点で」「もし○○だったら」のような視点切り替えプロンプトで突破口が開けます。',
    useCases: [
      '新商品・キャンペーンのアイデア出し',
      '小説・脚本・ゲームシナリオの執筆',
      'ネーミング・キャッチコピー作成',
      'ブレスト・コンセプトワークの壁打ち',
    ],
    tips: [
      'まず数（10〜20案）を出させ、人間が選別する',
      'ターゲット・制約・差別化ポイントを最初に明示',
      'ストーリーは「3幕構成・キャラ・テーマ・トーン」で枠を作る',
      '「逆の発想で」「業界外の視点で」で発想の壁を破る',
    ],
  },
}

// Guide articles
export interface Guide {
  slug: string
  title: string
  description: string
  targetKeyword: string
  monthlySearchVolume: number
  /** Document title stays in `title`. Set when the visible H1 should differ. */
  headline?: string
}

export const GUIDES: Guide[] = [
  {
    slug: 'what-is-prompt',
    title: 'プロンプトとは？意味・書き方・コツを徹底解説【AI初心者向け完全ガイド】',
    description: 'プロンプトの意味から書き方の5つのコツ、よくある失敗例、業務活用事例まで網羅した完全ガイド。ChatGPT・Claude・Gemini・Stable Diffusion・Midjourney・DALL-E対応の具体例つきでAIプロンプトを基礎から実践まで学べます。',
    targetKeyword: 'プロンプトとは',
    monthlySearchVolume: 49500,
  },
  {
    slug: 'stable-diffusion-prompt-guide',
    title: 'Stable Diffusionプロンプトの書き方｜順番・呪文例【コピペ】',
    description: 'Stable Diffusionのプロンプトを、被写体から品質までの順番、短いコピペ用テンプレ、重み付け、英語タグで書く理由、表情や背景など目的別のガイドへのリンクまで解説します。成人の肖像と、人物のいない風景の例つき。',
    targetKeyword: 'stable diffusion プロンプト 書き方',
    monthlySearchVolume: 3600,
  },
  {
    slug: 'midjourney-prompt-guide',
    title: 'Midjourneyプロンプトの書き方｜V8.2対応のコツと例文',
    description: '2026年12月時点のMidjourney V8.2を基準に、プロンプトの順番、V8.1やV7やNiji 7との違い、主要パラメータ、Edit Model、用途別の例文を公式ドキュメントの範囲で解説します。仕様は変わることがあります。',
    targetKeyword: 'midjourney プロンプト 書き方',
    monthlySearchVolume: 2900,
  },
  {
    slug: 'chatgpt-prompt-techniques',
    title: 'ChatGPTプロンプト集｜画像生成・文章作成・SEOで使える無料テンプレート',
    description: 'ChatGPTで使える実用プロンプトテンプレート集。画像生成、写真編集、SNS投稿、SEO記事、文章作成、プロンプト改善まで、用途別にコピペ例と変数の書き換え方を解説。',
    targetKeyword: 'chatgpt プロンプト',
    monthlySearchVolume: 1900,
  },
  {
    slug: 'negative-prompt-guide',
    title: 'ネガティブプロンプトのテンプレ｜Stable Diffusion・NovelAI汎用',
    description: 'ネガティブプロンプトとは、画像に出したくない要素を書く欄です。Stable DiffusionとNovelAIで使える汎用テンプレ、実写・イラスト・指の数・複数人・文字を防ぐ英語と意味の一覧、効かないときの直し方をコピペで解説します。',
    targetKeyword: 'ネガティブプロンプト',
    monthlySearchVolume: 2900,
  },
  {
    slug: 'prompt-language-game',
    title: 'プロンプトは「コード」ではない — ヴィトゲンシュタインに学ぶAI対話の本質',
    description: 'なぜあなたのプロンプトは機能しないのか？哲学者ヴィトゲンシュタインの「言語ゲーム」理論から、ChatGPT・Claudeを真に使いこなすための本質的な思考法を解説します。',
    targetKeyword: 'プロンプトエンジニアリング 本質',
    monthlySearchVolume: 480,
  },
  {
    slug: 'cosplay-prompt-guide',
    title: 'コスプレ・コスチュームのプロンプト集｜メイド・巫女【コピペOK】',
    description: 'コスプレとコスチュームのプロンプト集。メイド、巫女に加え、ハロウィン、ファンタジー、ヒーローなど大人の衣装を部品に分けて英語タグでコピペできます。Stable Diffusion、NovelAI、Midjourney 向け。',
    targetKeyword: 'コスプレ プロンプト',
    monthlySearchVolume: 480,
  },
  {
    slug: 'hairstyle-prompt-guide',
    title: '髪型プロンプト一覧｜ボブ・ポニテ・お団子【コピペOK】',
    description: '髪型のAIプロンプトを英語タグでコピペ。ショート・ボブ・ロング・ポニーテール・お団子・ウルフカットなどの指定例と、髪が溶ける・崩れるときの対処を Stable Diffusion・Midjourney 向けに解説。ツインテール・三つ編み・前髪は専用ガイドで詳しく紹介。',
    targetKeyword: '髪型 プロンプト 書き方',
    monthlySearchVolume: 2400,
  },
  {
    slug: 'anime-prompt-guide',
    title: 'アニメ風プロンプト例｜画風・キャラ指定【ChatGPT対応】',
    description: 'アニメ風イラストのAIプロンプト例をコピペで紹介。ChatGPT画像生成・Stable Diffusion・Midjourney(niji)向けに、アニメキャラの設計、画風・年代の指定、表情の書き方、アニメ調モデルの選び方を解説。',
    targetKeyword: 'アニメ プロンプト 書き方',
    monthlySearchVolume: 260,
  },
  {
    slug: 'body-type-prompt-guide',
    title: '体型・体格のプロンプト一覧｜細身・ぽっちゃり・筋肉質【英語】',
    description: '体型・体格のプロンプトを英語でコピペ。細身、痩せ型、ぽっちゃり、筋肉質、肩幅（広い・狭い）まで、大人の全身の輪郭として Stable Diffusion と Midjourney 向けに解説します。',
    targetKeyword: '体型 プロンプト 書き方',
    monthlySearchVolume: 390,
  },
  {
    slug: 'color-prompt-guide',
    title: '色のプロンプト一覧｜紫・クリーム色・ベージュの英語',
    description: '色のプロンプトを英語で一覧に。紫（purple）、クリーム色（cream）、ベージュ（beige）、薄紫、ピンク、青などの色名と濃淡、補色などの配色、背景色と光の色を分ける書き方、色がにじむときの直し方をコピペで解説。',
    targetKeyword: '色 プロンプト 色指定',
    monthlySearchVolume: 320,
  },
  {
    slug: 'prompt-writing-guide',
    title: 'プロンプトの書き方完全ガイド｜効果的なAIプロンプト作成の7つのコツとテンプレート集',
    description: 'ChatGPT・Claude・Gemini・Stable Diffusion対応のプロンプト書き方完全ガイド。7つのコツ、コピペで使えるテンプレート、ツール別の違い、NG例と改善方法、業務活用例まで実践的に解説。',
    targetKeyword: 'プロンプト 書き方',
    monthlySearchVolume: 5400,
  },
  {
    slug: 'personal-color-hair-color',
    title: 'パーソナルカラー別 似合う髪色完全ガイド｜春・夏・秋・冬タイプの推奨ヘアカラー',
    description: 'パーソナルカラー（春・夏・秋・冬）別に似合う髪色を完全解説。イエベ・ブルベの違い、ブリーチの要不要、美容院オーダーのコツまで網羅。写真 1 枚で AI 診断できる「似合う髪色診断 AI」（無料 3 回）への案内付き。',
    targetKeyword: 'パーソナルカラー 髪色',
    monthlySearchVolume: 5400,
  },
  {
    slug: 'gemini-prompt-collection',
    title: 'Geminiプロンプト集｜画像生成・文章作成の例文50+',
    description: 'Geminiの文章作成と画像生成の例文を用途別にまとめました。画像は2026年12月時点のNano Banana 2.1、Pro、2、2 Liteの名前に合わせ、書き方の詳細はNano Bananaのプロンプトガイドへつなげます。',
    targetKeyword: 'gemini プロンプト 一覧',
    monthlySearchVolume: 1300,
  },
  {
    slug: 'image-to-video-ai-prompt-guide',
    title: '画像から動画AIプロンプト作り方｜無料で試せる動画生成AIコピペ例・料理動画テンプレ',
    description:
      '画像から動画AIプロンプトの作り方を解説。画像から動画 ai 無料で試す手順、AI料理動画プロンプト、動画生成AIプロンプトのコピペ例を、Kling・Runway・Pika・Gemini向けに紹介。',
    targetKeyword: '画像から動画 AI',
    monthlySearchVolume: 480,
  },
  {
    slug: 'image-aspect-ratio-916-prompt-guide',
    title: '16:9を9:16にする画像生成プロンプト｜縦長画像生成・ChatGPT画像縦長のコピペ例',
    description:
      '16:9画像を9:16へ変換する画像生成プロンプトの書き方。縦長画像生成、画像生成 9:16、ChatGPT 画像 縦長の用途に向けて、主体を保ちながら余白追加を防ぐコピペ例を紹介。',
    targetKeyword: '16:9 9:16 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'ai-wallpaper-prompt-guide',
    title: 'AI壁紙のプロンプト｜スマホ・iPhone・PC【ChatGPT対応コピペ】',
    headline: 'AI壁紙のプロンプト｜スマホ・iPhone・PCの作り方',
    description: 'AI壁紙のプロンプトをコピペで。スマホ・iPhoneは縦長9:16、PCは16:9の指定、ロック画面の時計にかからない構図、ミニマル・夜空・風景・和風・季節の作例、ChatGPTで自分の写真を壁紙にする指示文と、文字が入る・ぼやけるときの直し方を解説。',
    targetKeyword: '壁紙 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'ai-coloring-page-prompt',
    title: 'AI塗り絵プロンプト完全ガイド｜Stable Diffusion・DALL-E で線画ぬりえを無料生成',
    description: 'AI で大人向け・子供向けの塗り絵（ぬりえ）線画を無料生成するプロンプト完全ガイド。花・マンダラ・動物・風景のテンプレート、negative prompt、Stable Diffusion / DALL-E / Midjourney の使い分け、印刷向け解像度設定まで実例つきで解説。',
    targetKeyword: 'ai 塗り絵',
    monthlySearchVolume: 480,
  },
  {
    slug: 'height-difference-pair-prompt',
    title: '身長差プロンプト作り方・身長差メーカー完全ガイド｜推しとの身長差AI',
    description:
      '身長差プロンプトとは何か、作り方・やり方を解説。身長差メーカーで推しとの身長差、BL・百合・男女カップル、逆身長差、体格差を Stable Diffusion・Midjourney・ChatGPT画像生成向けに作る手順、英語プロンプト例、ControlNet、失敗対策まで紹介。',
    targetKeyword: '身長差 プロンプト',
    monthlySearchVolume: 12100,
  },
  {
    slug: 'oshi-height-difference-ai-guide',
    title: '推しとの身長差のやり方｜AIで作るプロンプト・テンプレ',
    description:
      '推しとの身長差をAIで作るやり方。身長差メーカーと ChatGPT・Stable Diffusion・Midjourney 用のコピペテンプレで、推しカップルや OC ペアの身長差画像を作る手順と失敗しないコツを解説。',
    targetKeyword: '推しとの身長差',
    monthlySearchVolume: 640,
  },
  {
    slug: 'body-size-difference-prompt-guide',
    title: '体格差プロンプト集｜英語タグと筋肉量・肩幅【コピペOK】',
    description:
      '体格差は英語で size difference、自然な英語では body size difference と書きます。体格差プロンプト集として、筋肉量と肩幅の差を成人二人のコピペ例で解説します。',
    targetKeyword: '体格差 プロンプト',
    monthlySearchVolume: 2400,
  },
  {
    slug: 'height-difference-illustration-composition-guide',
    title: '身長差イラストの構図｜カップル・キス・ハグのAIプロンプト',
    description:
      '身長差イラストの構図テンプレート。見上げる・見下ろす・キス・ハグ・壁ドン・3人並びを、カップル・BL・百合のAI画像プロンプトでコピペ再現。身長差メーカーへのリンク付き。',
    targetKeyword: '身長差 イラスト',
    monthlySearchVolume: 1900,
  },
  {
    slug: 'two-person-composition-prompt-guide',
    title: 'カップルポーズ・二人構図のAIプロンプト完全ガイド — 関係性別 30 構図テンプレート',
    description:
      'カップル・友達・兄弟・BL風・百合風・OC×推し など二人構図を AI で描く完全ガイド。並ぶ・手をつなぐ・ハグ・お姫様抱っこ・壁ドン・見上げる・キス・背中合わせ 8 ポーズ × 関係性別 30+ テンプレート。Stable Diffusion / Midjourney / DALL-E 対応、英語プロンプト一覧、ツール別注意点、よくある失敗対処法を実例つきで解説。',
    targetKeyword: 'カップル ポーズ',
    monthlySearchVolume: 1900,
  },
  {
    slug: 'bl-composition-prompt-guide',
    title: 'BL カップル構図のAIプロンプト完全ガイド — 二人の関係性を 8 ポーズ × 12 シーンで描き分ける',
    description:
      'BL（男性 2 人）カップル構図を AI で描く完全ガイド。並び立ち・手をつなぐ・ハグ・お姫様抱っこ・壁ドン・見上げる・キス・額をつける 8 ポーズ × 学園 / カフェ / オフィス / ファンタジー 12 シチュエーション、Stable Diffusion / Midjourney / DALL-E 対応、NSFW フィルター回避の中立表現、全英語プロンプト一覧、実例サンプル画像つき。',
    targetKeyword: 'bl 構図',
    monthlySearchVolume: 8100,
  },
  {
    slug: 'bl-pose-collection-guide',
    title: 'BL ポーズ集｜AIで再現する男性 2 人の定番 30 ポーズ完全ガイド',
    description:
      'BL ポーズを AI イラストで再現する完全ガイド。距離別 / アクション別 / 関係性別に 30 種以上のポーズ英語プロンプトを収録。手の使い方・視線・表情・服装パターン、ControlNet OpenPose 活用法、NSFW 回避のコツ、ツール別の出しやすさを実例つきで解説。BL ポーズ素材・資料を探している同人作家・AI イラストレーター向け。',
    targetKeyword: 'bl ポーズ',
    monthlySearchVolume: 1900,
  },
  {
    slug: 'stable-diffusion-expression-prompt',
    title: '表情プロンプト一覧｜目・口・眉と照れ・驚きの英語【コピペOK】',
    description: '表情プロンプトを、目・口・眉の英語と、照れ・驚き・強弱、実写の肖像、同じ顔の表情差分までコピペ。ChatGPTとGeminiで表情だけ変えるときの残す項目も解説します。',
    targetKeyword: 'stable diffusion 表情 プロンプト',
    monthlySearchVolume: 2400,
  },
  {
    slug: 'low-angle-prompt-guide',
    title: '下からのアングル プロンプト｜英語 from below【コピペ】',
    description: '下からのアングルは英語で from below。正面・斜め下・小さな見上げ、視線の違い、全身や上半身の成人、建物や木を見上げる構図、効かないときの直し方をコピペで解説。',
    targetKeyword: '下からのアングル プロンプト',
    monthlySearchVolume: 1900,
  },
  {
    slug: 'stable-diffusion-pose-prompt',
    title: 'Stable Diffusionポーズプロンプト【コピペ】',
    description: 'Stable Diffusion のポーズプロンプト。立つ、座る、歩く、腕の位置を英語タグでコピペ。崩れにくい書き方とネガティブプロンプトを解説します。',
    targetKeyword: 'stable diffusion ポーズ プロンプト',
    monthlySearchVolume: 1600,
  },
  {
    slug: 'background-prompt-guide',
    title: '背景プロンプト一覧【場所別・コピペOK】',
    description: '背景プロンプトの場所別一覧。室内、屋外、単色、時間帯の英語タグをコピペでき、人物なしの背景だけを描くときの書き方も紹介します。',
    targetKeyword: '背景 プロンプト',
    monthlySearchVolume: 1300,
  },
  {
    slug: 'wall-background-prompt-guide',
    title: '壁のプロンプト｜背景の英語・コンクリート・レンガ【コピペ】',
    headline: '壁のプロンプト｜背景の英語・コンクリート・レンガの書き方',
    description: '壁の背景プロンプトを英語でコピペ。コンクリート・レンガ・白い壁・タイル・木・石・ガラスの書き分け、色と汚れ、部屋の壁と外壁、人物を壁の前に立たせる距離と光、壁が主役になるときの直し方を解説。',
    targetKeyword: '壁 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'age-prompt-guide',
    title: '年齢プロンプトの書き方【大人・コピペOK】',
    description: '大人の年齢プロンプトの書き方。20代から高齢まで、years old と mature、elderly の使い分けをコピペ例で解説。未成年の表現は扱っていません。',
    targetKeyword: '年齢 プロンプト',
    monthlySearchVolume: 1300,
  },
  {
    slug: 'short-height-petite-prompt',
    title: '低身長・小柄プロンプト｜大人の小柄キャラの英語呪文【コピペOK】',
    description: '大人の低身長・小柄キャラを描く英語プロンプト。petite と構図、成人であることの書き方、子ども向けタグを入れないネガティブを解説します。',
    targetKeyword: '低身長 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'kiss-prompt-guide',
    title: 'キスプロンプト集｜キス顔・頬キス・キス待ちの英語呪文【コピペOK】',
    description: '大人のロマンチックなキスプロンプト。キス顔・キス待ち・投げキッス・頬や額へのキスの英語タグと、顔が溶けない書き方をコピペで解説します。',
    targetKeyword: 'キス プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'hug-prompt-guide',
    title: '抱きつく・抱き合うプロンプト｜ハグ・密着の英語【コピペ】',
    description: '抱きつく、抱き合う、抱きしめる、密着の英語と、成人2人の服を着たハグのコピペ例、腕が増えるときの崩れ対策を解説します。',
    targetKeyword: '抱きつく プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'dark-room-prompt-guide',
    title: '暗い部屋プロンプト｜薄暗い室内・夜の照明の英語呪文【コピペOK】',
    description: '暗い部屋・薄暗い部屋・暗い雰囲気の英語プロンプト。光源を一つに決めて、黒つぶれと濁った色を避ける書き方を解説します。',
    targetKeyword: '暗い部屋 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'illustrious-prompt-guide',
    title: 'Illustriousプロンプトの書き方｜順番・品質タグ・テンプレ',
    description: 'Illustrious XL のプロンプトの書き方。公開モデルカードに基づく品質タグ、Danbooru タグと自然言語、ネガティブ、絵師タグの注意、テンプレを解説します。',
    targetKeyword: 'illustrious プロンプト',
    monthlySearchVolume: 4400,
  },
  {
    slug: 'hair-color-prompt-guide',
    title: '髪色のプロンプト一覧｜英語・グラデーション・2色【コピペ】',
    description: '髪色のプロンプト一覧を英語でコピペ。ベージュ・ミルクティー・アッシュ・グレージュ・銀髪の英語、トーンの修飾、グラデーションと2色・ツートン、毛先カラー、色が目や服に移るときの分け方を解説。メッシュとインナーカラーは専用ページへ。',
    targetKeyword: '髪色 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'muscular-prompt-guide',
    title: '筋肉質・マッチョプロンプト｜細マッチョの英語呪文【コピペOK】',
    description: '筋肉質・マッチョの英語プロンプトを強さ別に整理。toned・athletic・muscular・bodybuilder の違い、細マッチョ、女性の筋肉質、肩や腕など部位タグを服を着たコピペ例で解説。',
    targetKeyword: '筋肉質 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'high-angle-prompt-guide',
    title: '見下ろす構図・俯瞰プロンプト｜上からのアングル【コピペOK】',
    description: '上から見下ろす構図・俯瞰の英語プロンプト。from above・high angle・bird\'s-eye view・top-down の違い、やや俯瞰から真俯瞰までの調整、頭が大きくなる崩れの直し方をコピペ例で解説。',
    targetKeyword: '見下ろす構図 プロンプト',
    monthlySearchVolume: 1000,
  },
  {
    slug: 'kabedon-prompt-guide',
    title: '壁ドンプロンプト｜身長差・視点別の英語呪文【コピペOK】',
    description: '壁ドンの英語プロンプト。kabedon と hand on wall の書き方、する側・される側の指定、身長差や一人称視点（POV）の構図、手と壁が崩れないコツを大人キャラのコピペ例で解説。',
    targetKeyword: '壁ドン プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'princess-carry-prompt-guide',
    title: 'お姫様抱っこのプロンプト｜英語と抱っこの種類【コピペOK】',
    description: 'お姫様抱っこは英語で princess carry、bridal carry とも言います。お姫様抱っこのプロンプトと、縦抱き・片腕抱っこ・おんぶなど抱っこの種類の英語、腕や脚が崩れるときの直し方を成人二人の例で解説。',
    targetKeyword: 'お姫様抱っこ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'hand-holding-prompt-guide',
    title: '恋人つなぎ・手をつなぐプロンプト｜指を絡める英語【コピペOK】',
    description: '恋人繋ぎの英語は interlocked fingers と holding hands with fingers interlaced です。手をつなぐプロンプトを、服を着た大人の二人向けに解説します。',
    targetKeyword: '恋人繋ぎ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'twintail-prompt-guide',
    title: 'ツインテールプロンプト一覧｜位置・種類・長さ【コピペOK】',
    description: 'ツインテールのプロンプトを位置、種類、長さでコピペ。ロー、ハイ、サイド、三つ編みの早見と、髪色の組み合わせ、一本にまとまるときの直し方を成人の服で解説します。上だけ結ぶ形は別ガイドです。',
    targetKeyword: 'ツインテール プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'slim-body-prompt-guide',
    title: '細身・スレンダー体型のプロンプト｜痩せ型・華奢の英語【コピペ】',
    description: '細身・スレンダー体型のプロンプトを英語でコピペ。slim・slender・thin の強さの違い、痩せ型・華奢・モデル体型・細マッチョ寄りの書き分け、男性の細身、服で細さを出す書き方と、子どもっぽくなる・不健康に見えるときの直し方を解説。',
    targetKeyword: '細身 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'plump-body-prompt-guide',
    title: 'ぽっちゃりプロンプト｜ふくよか体型の英語呪文【コピペOK】',
    description: 'ぽっちゃり・ふくよか体型のAIプロンプトを英語タグでコピペ。plump・chubby・plus-size の強さの違い、丸顔や服のシルエットで表す書き方、男性・女性・ファッション・日常シーンの作例と、細く戻るときの直し方を解説。',
    targetKeyword: 'ぽっちゃり プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'maid-outfit-prompt-guide',
    title: 'メイド服のプロンプト｜英語・パーツ名称・カチューシャ【コピペ】',
    description: 'メイド服のプロンプトを英語でコピペ。maid の書き方、エプロン・カチューシャ・袖・襟のパーツ名称と英語、クラシカルとヴィクトリアン、カフェ風の違い、髪型と靴、長い丈の成人スタッフの作例と崩れたときの直し方を解説。',
    targetKeyword: 'メイド服 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'tall-height-prompt-guide',
    title: '高身長プロンプト｜背が高い大人キャラの英語呪文【コピペOK】',
    description: '高身長・背が高い・長身キャラのAIプロンプトを英語でコピペ。tall と tall stature の違い、全身構図と比較対象で背の高さを見せるコツ、男女別・服装別の作例、脚だけ伸びるときの直し方を Stable Diffusion・NovelAI・Midjourney 向けに解説。',
    targetKeyword: '高身長 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'height-prompt-guide',
    title: '身長のプロンプト｜cm指定・高身長・低身長の英語【コピペ】',
    description: '身長プロンプトの書き方。tall stature・short stature・petite の英語、身長を cm で指定するときの効き方、全身構図と比較物で背の高さを見せるコツ、同じ身長・身長差の並べ方をコピペで解説。',
    targetKeyword: '身長 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'quality-tags-prompt-guide',
    title: '品質タグ一覧｜モデル別の書き方と順番【コピペOK】',
    description: '品質タグ（masterpiece, best quality など）の一覧とモデル別の書き方。Stable Diffusion・SDXL・Illustrious・Pony・NovelAI の推奨タグ、前に置くか後ろに置くか、ネガティブ側の品質タグ、入れすぎで崩れるときの直し方をコピペ例で解説。',
    targetKeyword: '品質タグ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'accessory-prompt-guide',
    title: 'アクセサリーのプロンプト一覧｜イヤリング・指輪・髪飾り',
    description: 'アクセサリーのプロンプトを、イヤリング、指輪、ブレスレット、髪飾り、ティアラまで解説。ネックレスの種類と素材は別ページに分け、小さな飾りを胸から上で見せる構図と、飾りを消すネガティブもまとめます。',
    targetKeyword: 'ネックレス プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'suit-lab-coat-prompt-guide',
    title: '白衣プロンプト一覧｜英語 lab coat・医師・研究員【コピペ】',
    description: '白衣のプロンプトを英語でコピペ。lab coat・doctor・scientistの基本から、前開きで羽織る、聴診器・クリップボード・メガネの組み合わせ、医師・研究員・薬剤師の描き分け、襟やスーツが崩れる直し方まで成人の作例で解説。',
    targetKeyword: '白衣 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'art-style-prompt-guide',
    title: '画風プロンプト一覧｜アニメ・リアル・漫画の画風指定【コピペ】',
    description: '画風プロンプト一覧。アニメの画風（年代・塗り）、リアル、漫画、画風指定の書き方をコピペで解説します。作家名やスタジオ名は使わず、年代・画材・線・色の言葉で指定します。',
    targetKeyword: 'プロンプト 画風',
    monthlySearchVolume: 0,
  },
  {
    slug: 'long-hair-prompt-guide',
    title: 'ロングヘアのプロンプト｜英語 long hair・超ロング・種類【コピペ】',
    description: 'ロングヘアのプロンプトを英語でコピペ。long hair・very long hair・超ロングの長さの違い、ストレート・ウェーブ・黒髪ロング・姫カットなど種類別の書き方、まとめ髪へのアレンジと、髪が途切れるときの直し方を解説。',
    targetKeyword: 'ロングヘア プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'braid-prompt-guide',
    title: '三つ編み・おさげプロンプト｜編み込みの英語 braid【コピペ】',
    description: '三つ編み・編み込み・おさげのプロンプトを英語でコピペ。braid・twin braids・side braid・french braidの違い、フィッシュボーンやハーフアップ編み込み、おさげの長さ別指定、髪が崩れる・消える直し方まで成人の作例で解説。',
    targetKeyword: '編み込み プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'bangs-prompt-guide',
    title: '前髪プロンプト一覧｜ぱっつん・分け目の英語呪文【コピペOK】',
    description: '前髪のAIプロンプトを英語でコピペ。ぱっつん（blunt bangs）、流し前髪、センター分け、M字バング、シースルー、片目隠れ、おでこ出しまでの一覧と、男性・女性・リアル写真風の作例、前髪が目にかかるときの直し方を NovelAI・Stable Diffusion 向けに解説。',
    targetKeyword: '前髪 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'kimono-prompt-guide',
    title: '着物プロンプト｜正月の振袖・初詣・浴衣の英語【コピペ】',
    description: '着物は kimono、振袖は furisode。正月の初詣や成人式の振袖、男性の羽織袴、色や柄、冬のショールと草履、扇子や羽子板を持つ作例を、きちんと着た成人の例でコピペ解説。',
    targetKeyword: '着物 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'fantasy-outfit-prompt-guide',
    title: 'ファンタジー衣装プロンプト｜騎士・魔法使いの呪文【コピペOK】',
    description: 'ファンタジー衣装のAIプロンプトを英語でコピペ。騎士の鎧・魔法使いのローブ・エルフや王族の衣装を職業別・種族別に一覧化し、パーツの組み合わせ方と、現代服に寄る・鎧が崩れるときの直し方を Stable Diffusion・NovelAI・ChatGPT 向けに解説。',
    targetKeyword: 'ファンタジー衣装 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'composition-angle-prompt-guide',
    title: '構図・アングルプロンプト一覧｜全身・上半身・視点【コピペOK】',
    description: '構図とアングルのプロンプトを英語でコピペ。全身・上半身・アップのショット、俯瞰・煽りのカメラ視点、見切れるときの直し方を解説。正面・横顔・斜め前など顔の向きは専用ガイドへ。',
    targetKeyword: '構図 プロンプト 一覧',
    monthlySearchVolume: 0,
  },
  {
    slug: 'face-direction-prompt-guide',
    title: '顔の向きプロンプト一覧｜正面・横顔・斜めの英語【コピペ】',
    headline: '顔の向きプロンプト一覧｜正面・横顔・斜め前・見上げる英語の書き方',
    description: '顔の向きプロンプトを英語でコピペ。正面・斜め前（three-quarter view）・横顔（profile）・見上げる・見下ろす・振り向きの書き分け、体の向きとの組み合わせ、目線とケンカするときの直し方を成人の作例で解説。',
    targetKeyword: '顔の向き プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'new-year-card-ai-prompt-guide',
    title: '年賀状プロンプト2027｜Gemini・ChatGPT・未年【コピペ】',
    description: '年賀状 プロンプトを、GeminiとChatGPTに日本語でコピペできる形にまとめます。2027年 未年の羊、文面、文字入れ、余白と、成人一人またはペットの写真だけを対象にします。',
    targetKeyword: '年賀状 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'dress-prompt-guide',
    title: 'ドレスプロンプト一覧｜種類・ファンタジー・色【コピペOK】',
    description: 'ドレスのプロンプトを種類、ファンタジー、夜会、サマードレス、色でコピペ。長い袖と丈、ヘッドドレス、ウェディングとの分け方まで、服を着た成人向けに解説します。',
    targetKeyword: 'ドレス プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'eye-prompt-guide',
    title: '目・瞳のプロンプト一覧｜色・形・ハイライト【コピペOK】',
    description: '目・瞳のAIプロンプトを英語でコピペ。目の色・オッドアイ・グラデーション、つり目・たれ目・ジト目などの形、瞳孔やハイライト・まつげの指定を一覧化し、瞳が崩れる・色が変わるときの直し方を Stable Diffusion・NovelAI・ChatGPT 向けに解説。',
    targetKeyword: '目 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'male-character-prompt-guide',
    title: '男性キャラのプロンプト一覧｜体型・髪型・服装【コピペOK】',
    description: '男性キャラのAIプロンプトを英語でコピペ。細身・筋肉質・長身などの体型、顔立ちと年齢感、短髪・ウルフカットなどの髪型、スーツ・私服の服装、男性らしいポーズを一覧化し、女性っぽくなるときの直し方を Stable Diffusion・NovelAI・ChatGPT 向けに解説。',
    targetKeyword: '男性 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'id-photo-ai-prompt-guide',
    title: '証明写真のAIプロンプト｜ChatGPT・Gemini【コピペOK】',
    description: '自分の写真を証明写真風に整えるAIプロンプトをコピペ。ChatGPT・Geminiで背景を白・青・グレーにする、スーツに着せ替える、髪や服の乱れを整える指示文と、サイズの目安・公的書類に使えないケース・プライバシーの注意点を解説。',
    targetKeyword: '証明写真 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'hand-finger-prompt-guide',
    title: '手のプロンプト一覧｜手の位置・手を振る・崩れ対策【コピペ】',
    description: '手のプロンプトを、手の位置、手を振る、手を伸ばす、指の崩れ対策まで英語でコピペ。腰、頬杖、ポケット、ピースと、指が増えるときや腕が短く見えるときの直し方を解説します。',
    targetKeyword: '手 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'waving-hand-prompt-guide',
    title: '手を振るプロンプト｜英語 waving・両手・バイバイ【コピペ】',
    headline: '手を振るプロンプト｜英語 waving・両手・バイバイの書き方',
    description: '手を振るプロンプトを英語でコピペ。waving、片手と両手、こちらに手を振る、バイバイ・別れの手、挙手との違い、手を振りながら笑う・振り返る作例と、指が増える・腕が消えるときの直し方を解説。',
    targetKeyword: '手を振る プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'reaching-hand-prompt-guide',
    title: '手を伸ばすプロンプト｜英語 reaching・差し伸べる【コピペ】',
    headline: '手を伸ばす・手を差し伸べるプロンプト｜英語 reaching の書き方と作例',
    description: '手を伸ばす・手を差し伸べるプロンプトを英語でコピペ。reaching、reaching towards viewerの意味、片手・両手、POV視点、空や光へ手を伸ばす作例と、遠近感で指が崩れるときの直し方を成人の例で解説。',
    targetKeyword: '手を伸ばす プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'novelai-prompt-extraction-guide',
    title: 'NovelAI呪文抽出の方法｜画像からプロンプト確認・公式手順',
    headline: 'NovelAIの呪文抽出・プロンプト確認方法｜公式Inspect Imageの使い方と抽出できない原因',
    description: 'NovelAIで生成した画像からプロンプト（呪文）を抽出・確認する公式手順を解説。Inspect Imageやドラッグ＆ドロップでの読み込み方、ステルスPNG（PNG Info）の仕組み、JPEG変換やSNS圧縮で抽出できない原因と対処法をまとめます。',
    targetKeyword: 'novelai 呪文抽出',
    monthlySearchVolume: 0,
  },
  {
    slug: 'closed-eyes-prompt-guide',
    title: '目を閉じるプロンプト一覧｜英語 closed eyes・ウィンク【コピペ】',
    headline: '目を閉じる・ウィンクのプロンプト一覧｜笑顔・下向き・自然な閉じ目の英語【コピペ】',
    description: '目を閉じるプロンプトを英語でコピペ。closed eyesの基本、笑顔で目を閉じる（^_^）、強く閉じる（><）、ウィンク（one eye closed）、伏し目・下向き、GeminiやChatGPTで自然に目を閉じさせる書き方まで成人の作例で解説。',
    targetKeyword: '目を閉じる プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'silver-hair-prompt-guide',
    title: '銀髪・白髪プロンプト一覧｜英語 silver hair・プラチナ【コピペ】',
    headline: '銀髪・白髪・プラチナブロンドのプロンプト一覧｜英語の使い分けと質感【コピペ】',
    description: '銀髪・白髪のプロンプトを英語でコピペ。silver hair・white hair・grey hair・platinum blondeの違い、透け感やハイライトの出し方、髪型・瞳の色との組み合わせ、灰色にくすむ・金髪に寄るときの直し方を成人の作例で解説。',
    targetKeyword: '銀髪 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'hand-pose-prompt-guide',
    title: '手を合わせる・手のポーズの英語｜合掌・拍手・手を組む【コピペ】',
    description: '手を合わせるは英語で own hands together / palms together。合掌、拍手（clapping）、手を組む、手を上げるなど手のポーズの英語とプロンプトをコピペ。手を振る・手を伸ばすは専用ガイドへ。成人の例で解説します。',
    targetKeyword: '手のポーズ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'lighting-prompt-guide',
    title: '光・照明のプロンプト一覧｜英語・影・リムライト【コピペOK】',
    description: '光・照明のAIプロンプトを英語でコピペ。光の向き・光の質・光源・影の付け方と消し方を一覧化。逆光とシルエットは専用ページへ。リムライト・サイド光、柔らかい光と硬い光、夕焼け・木漏れ日・ネオンを Stable Diffusion・NovelAI・Midjourney・ChatGPT 向けに解説。',
    targetKeyword: '光 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'christmas-prompt-guide',
    title: 'クリスマス・サンタコスのプロンプト｜サンタ服の英語【コピペ】',
    description: 'クリスマスとサンタコスのAIプロンプトを英語でコピペ。サンタ服・サンタ帽・ファー付きケープ・トナカイ、男性のサンタ、ツリーやイルミネーションの背景、カードやアイコン向けの構図と、写真をクリスマス風にする指示文を解説。',
    targetKeyword: 'クリスマス プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'gaze-direction-prompt-guide',
    title: 'カメラ目線の英語｜looking at viewerの意味・プロンプト【コピペ】',
    description: 'カメラ目線の英語は looking at viewer。意味と facing viewer・eye contact との違い、カメラ目線にしない・外す書き方、上目遣い・横目・振り返りまで英語でコピペ。成人の作例つき。',
    targetKeyword: '目線 プロンプト',
    monthlySearchVolume: 880,
  },
  {
    slug: 'chibi-deformed-prompt-guide',
    title: 'デフォルメ・ちびキャラのプロンプト｜頭身指定【コピペOK】',
    description: 'デフォルメ・ちびキャラのAIプロンプトを英語でコピペ。chibi・super deformed の使い方、2頭身・3頭身から8頭身までの頭身指定、ミニキャラのステッカー・アイコン化、崩れるときのネガティブを Stable Diffusion・NovelAI・ChatGPT 向けに解説。',
    targetKeyword: 'デフォルメ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'skin-texture-prompt-guide',
    title: '肌の質感プロンプト｜リアルな肌・色白【コピペOK】',
    description: '肌の質感を整えるAIプロンプトを英語でコピペ。リアルな毛穴や自然な肌、のっぺり・プラスチック肌の直し方、色白・健康的な肌色の指定、アニメ塗りの肌、光の当て方まで Stable Diffusion・Midjourney・ChatGPT 向けに解説。',
    targetKeyword: '肌の質感 プロンプト',
    monthlySearchVolume: 1900,
  },
  {
    slug: 'figure-ai-prompt-guide',
    title: 'フィギュア化プロンプト｜Gemini・ChatGPT【コピペOK】',
    description: '写真やイラストをフィギュア化・ぬいぐるみ化するAIプロンプトをコピペ。Gemini（Nano Banana）・ChatGPT 向けに、1/7スケール風・箱入り・アクスタ・粘土・ペットのフィギュア化の指示文と、顔が変わる・背景が崩れるときの直し方、権利の注意点を解説。',
    targetKeyword: 'フィギュア化 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'ai-illustration-prompt-list',
    title: 'AIイラストの呪文一覧｜カテゴリ別プロンプト【コピペOK】',
    description: 'AIイラストの呪文（プロンプト）をカテゴリ別に一覧化。品質・画風・構図・目線・表情・ポーズ・髪型・服装・体型・背景・光の基本タグと、そのままコピペできる例文、詳しい解説ページへのリンクを Stable Diffusion・NovelAI・ChatGPT 向けにまとめました。',
    targetKeyword: 'aiイラスト 呪文',
    monthlySearchVolume: 1900,
  },
  {
    slug: 'stable-diffusion-lora-guide',
    title: 'LoRAの使い方｜書き方・強さ・ComfyUI【コピペOK】',
    description: 'Stable Diffusion の LoRA の使い方を解説。WebUI・Forge での LoRA タグ（lora:名前:強さ）の書き方とトリガーワードの位置、強さの目安、ComfyUI の Load LoRA の繋ぎ方、複数 LoRA の併用、効かない・崩れるときの直し方までコピペ例付きで紹介。',
    targetKeyword: 'stable diffusion lora 使い方',
    monthlySearchVolume: 1300,
  },
  {
    slug: 'controlnet-guide',
    title: 'ControlNetの使い方｜OpenPose・Canny【初心者向け】',
    description: 'ControlNet の使い方を初心者向けに解説。OpenPose・Canny・Depth・Lineart・Tile の違いと目的別の選び方、Forge・WebUI と ComfyUI での設定手順、強さと開始・終了ステップの目安、ポーズ指定や線画の色塗りに使えるプロンプト例、反映されないときの対処まで。',
    targetKeyword: 'controlnet 使い方',
    monthlySearchVolume: 4400,
  },
  {
    slug: 'stable-diffusion-model-list',
    title: 'Stable Diffusionモデル一覧｜アニメ・リアル別の選び方',
    description: 'Stable Diffusion の主要モデルを一覧で整理。SD1.5・SDXL・SD3.5・FLUX の系統の違いと、アニメ向け（Animagine・Illustrious 系）・写真風の代表モデル、モデルごとの品質タグとプロンプトの書き方、入れ方、ライセンス確認のポイントまで解説。',
    targetKeyword: 'stable diffusion モデル一覧',
    monthlySearchVolume: 1900,
  },
  {
    slug: 'novelai-prompt-guide',
    title: 'NovelAIプロンプト・呪文の書き方｜強調{}・順番・UC【コピペ】',
    description: 'NovelAIのプロンプト（呪文）の書き方をコピペで解説。基本の順番、強調の{}と[]、数値強調、Undesired Content（UC・除外要素）、プロンプトガイダンスの調整方法まで成人の作例つきでまとめます。',
    targetKeyword: 'novelai 呪文',
    monthlySearchVolume: 260,
  },
  {
    slug: 'half-up-hair-prompt-guide',
    title: 'ハーフアップのプロンプト｜英語・お団子【コピペOK】',
    description: 'ハーフアップの AI プロンプトを英語タグでコピペ。基本の half updo から、お団子・編み込み・リボン・ワンサイドアップ・ツーサイドアップ、ロング・ボブ・男性の書き分け、ポニーテールになるときの直し方まで Stable Diffusion・NovelAI・ChatGPT 向けに解説。',
    targetKeyword: 'ハーフアップ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'clothing-prompt-guide',
    title: '服装・衣装プロンプト一覧｜女性・男性の服の英語【コピペ】',
    description: '服装は英語で clothes・outfit。カジュアル、冬服、フォーマルなど全身の服装プロンプトを男女別にコピペ。トップス・ボトムス・素材の英語一覧と、同じ服を固定する方法を解説。',
    targetKeyword: 'stable diffusion 服装',
    monthlySearchVolume: 1900,
  },
  {
    slug: 'stable-diffusion-commercial-use-guide',
    title: 'Stable Diffusionの商用利用｜ライセンス別の確認点',
    description: 'Stable Diffusion は商用利用できるのかを、SD1.5・SDXL・SD3.5・FLUX のライセンス別に整理。年間売上の条件、派生モデルや LoRA の確認方法、img2img の元画像の権利、著作権の考え方、Midjourney との違い、販売前のチェックリストまで解説。',
    targetKeyword: 'stable diffusion 商用利用',
    monthlySearchVolume: 1900,
  },
  {
    slug: 'prompt-symbols-guide',
    title: 'プロンプトの記号の意味｜括弧・BREAK・重み一覧',
    description: 'AI画像生成プロンプトの記号の意味を一覧で解説。丸括弧・角括弧・波括弧による強調と弱め、数値の重み付け、BREAK・AND・縦線・コロンの使い方、エスケープ、Stable Diffusion・ComfyUI・NovelAI・Midjourney での書き方の違いまでコピペ例付き。',
    targetKeyword: 'プロンプト 記号',
    monthlySearchVolume: 480,
  },
  {
    slug: 'img2img-guide',
    title: 'img2imgの使い方｜Denoising・inpaint【初心者向け】',
    description: 'Stable Diffusion の img2img の使い方を初心者向けに解説。Denoising strength の目安、Resize mode の違い、inpaint で顔や手・服の色だけ直す方法、ラフや写真からイラストにする手順、ComfyUI での繋ぎ方、元画像の権利の注意点までプロンプト例付き。',
    targetKeyword: 'stable diffusion img2img',
    monthlySearchVolume: 480,
  },
  {
    slug: 'stable-diffusion-sampler-guide',
    title: 'Stable Diffusionのサンプラー｜CFG・ステップ数の目安',
    description: 'Stable Diffusion のサンプラー（Sampling method）の違いと選び方を解説。Euler a・DPM++ 2M などの特徴、Schedule type、ステップ数と CFG スケールの目安、seed 値の固定、Hires. fix の設定、ComfyUI の KSampler での指定まで、モデル別の設定例付き。',
    targetKeyword: 'stable diffusion sampling method',
    monthlySearchVolume: 390,
  },
  {
    slug: 'comfyui-guide',
    title: 'ComfyUIの使い方｜導入・ワークフロー【初心者向け】',
    description: 'ComfyUI の使い方を初心者向けに解説。Desktop 版とポータブル版の導入、モデルの置き場所、基本ノードの繋ぎ方、プロンプトとネガティブの書き方、ワークフローの保存と読み込み、LoRA・img2img・高画質化の追加方法、赤いノードやエラーの直し方までコピペ例付き。',
    targetKeyword: 'comfyui 使い方',
    monthlySearchVolume: 4400,
  },
  {
    slug: 'stable-diffusion-forge-guide',
    title: 'Stable Diffusion Forgeの使い方｜Neo・導入手順',
    description: 'Stable Diffusion WebUI Forge と Forge Neo の違い、AUTOMATIC1111 版との比較、インストール手順、モデルと LoRA の置き場所、txt2img の設定項目、プロンプトの書き方、拡張機能の注意点、起動しない・エラーが出るときの対処までコピペ例付きで解説。',
    targetKeyword: 'stable diffusion forge',
    monthlySearchVolume: 3600,
  },
  {
    slug: 'ai-illustration-how-to-guide',
    title: 'AIイラストの作り方｜初心者の手順とプロンプト例',
    description: 'AIイラストの作り方を初心者向けに手順で解説。スマホで使える ChatGPT・Gemini と、PC で使う Stable Diffusion（Forge・ComfyUI）の選び方、プロンプトの組み立て方、アニメキャラやアイコンの作例、崩れたときの直し方、公開前に確認したい規約と著作権まで。',
    targetKeyword: 'aiイラスト 作り方',
    monthlySearchVolume: 1900,
  },
  {
    slug: 'hires-fix-upscale-guide',
    title: 'Hires. fixの使い方｜高画質化とアップスケーラー',
    description: 'Stable Diffusion の Hires. fix の使い方と高画質化の方法を解説。Upscaler の選び方、Denoising strength と Hires steps の目安、img2img や Extras での拡大との違い、ComfyUI での繋ぎ方、崩れる・遅い・顔が変わるときの対処まで設定例とプロンプト付き。',
    targetKeyword: 'stable diffusion hires fix',
    monthlySearchVolume: 0,
  },
  {
    slug: 'adetailer-face-fix-guide',
    title: 'ADetailerの使い方｜顔が崩れるときの直し方',
    description: 'Stable Diffusion で顔が崩れる原因と直し方を解説。全身で顔が小さいときの対策、プロンプトと設定の見直し、ADetailer のインストールとモデルの選び方、Denoising やマスクの設定の目安、Forge Neo・ComfyUI での使い方までコピペできるプロンプト例付き。',
    targetKeyword: 'adetailer 使い方',
    monthlySearchVolume: 0,
  },
  {
    slug: 'stable-diffusion-getting-started-guide',
    title: 'Stable Diffusionの使い方｜始め方・導入方法【初心者】',
    description: 'Stable Diffusionの使い方を、ブラウザで試す方法と自分のPCへ入れる方法に分けて解説。Forge、ComfyUI、AUTOMATIC1111の選び方、インストールの概要、最初の一枚、アニメとイラストのプロンプト、無料で使うときの境界、起動しないときの確認順まで。2026年11月時点の公式READMEに沿った手順です。',
    targetKeyword: 'stable diffusion 使い方',
    monthlySearchVolume: 6600,
  },
  {
    slug: 'lora-training-guide',
    title: 'LoRA学習のやり方｜作り方とコツ',
    description: 'Stable DiffusionでLoRAを学習させる手順を解説。権利がある画像の選び方、キャプションとトリガーワード、繰り返しとエポックと学習率の目安、kohya-ss sd-scriptsの実行例、過学習の見方、できたファイルの置き場所とプロンプトまで。使う側の書き方は別ページです。',
    targetKeyword: 'stable diffusion 学習させる',
    monthlySearchVolume: 2900,
  },
  {
    slug: 'chatgpt-image-generation-guide',
    title: 'ChatGPTの画像生成｜制限・使い方・プロンプト例',
    description: 'ChatGPTの画像生成で上限に当たったときの見方を、2026年11月時点の公式ヘルプに沿って解説。枚数の固定値は公式ヘルプに無いこと、リセットの確認、画像が出ないときと遅いときの対処、コピペできるプロンプト、商用利用は規約を見ることをまとめます。',
    targetKeyword: 'chatgpt 画像生成 制限',
    monthlySearchVolume: 2400,
  },
  {
    slug: 'sdxl-guide',
    title: 'SDXLとは｜使い方・導入とプロンプトのコツ',
    description: 'SDXLとは何かを、SD1.5やFLUXとの違い、1024前後の解像度、VAEとRefiner、ForgeとComfyUIへの入れ方、LoRAの系統、プロンプトの書き方まで解説。数値はStability AIのモデルカードと論文の記載に限ります。',
    targetKeyword: 'stable diffusion xl',
    monthlySearchVolume: 3600,
  },
  {
    slug: 'midjourney-how-to-guide',
    title: 'Midjourneyの使い方｜Web版・始め方【日本語】',
    description: 'Midjourneyの使い方を、Web版のImagine barとDiscordの違い、始め方、無料トライアルの有無、縦横やバージョンやスタイル参照のパラメータ、スマホでの送信、日本語で書くときの注意まで公式ドキュメントに沿って解説。プロンプトの詳細は別ページです。',
    targetKeyword: 'midjourney 使い方',
    monthlySearchVolume: 18100,
  },
  {
    slug: 'comfyui-manager-guide',
    title: 'ComfyUI Managerの使い方｜インストールと表示されない時',
    description: 'ComfyUI Managerの入れ方と使い方を、Desktop、ポータブル、手動インストールに分けて解説。Managerボタン、カスタムノードと足りないノード、更新、security_level、表示されないときの確認と、成人向けのコピペ例まで。2026年11月時点の公式ドキュメントに沿っています。',
    targetKeyword: 'comfyui manager',
    monthlySearchVolume: 2900,
  },
  {
    slug: 'stable-diffusion-webui-guide',
    title: 'Stable Diffusion WebUIの使い方｜A1111の導入と日本語化',
    description: 'Stable Diffusion WebUI（AUTOMATIC1111）の導入、起動、タブ、モデルの置き場所、日本語化、ForgeやComfyUIとの違いを解説。プロンプト例つき。2026年11月時点のREADMEと拡張の一覧に沿っています。',
    targetKeyword: 'stable diffusion web ui',
    monthlySearchVolume: 4400,
  },
  {
    slug: 'ai-illustration-generator-guide',
    title: 'AIイラスト生成ツールの選び方｜無料で試す方法とプロンプト',
    description: 'AIイラストをどの公式ツールで生成するかを、自然文、アニメ調、細かい制御、商用の確認に分けて解説。ChatGPT、Gemini、Firefly、Canva、Midjourney、ローカルのStable Diffusion向けのコピペ例つき。料金と回数は公式で確認します。',
    targetKeyword: 'ai イラスト 生成',
    monthlySearchVolume: 18100,
  },
  {
    slug: 'stable-diffusion-vae-guide',
    title: 'Stable DiffusionのVAEとは｜入れ方・設定と選び方',
    description: 'Stable DiffusionのVAEとは何かを、色がおかしくなる症状、modelsフォルダ、SD VAEとComfyUIのLoad VAE、SD1.5とSDXLの違いまで解説。公式のVAE名と、配布ページの指定を優先する選び方、プロンプト例つき。',
    targetKeyword: 'stable diffusion vae',
    // Semrush lookup pending 2026-11-11
    monthlySearchVolume: 0,
  },
  {
    slug: 'effect-prompt-guide',
    title: 'エフェクトのプロンプト一覧｜光・魔法・キラキラ【コピペOK】',
    description: 'エフェクトのプロンプトを、光、魔法陣、キラキラ、炎や水や雷や風、煙、ハートや漫画の効果線、動きと揺れ、レンズフレアなどの画面効果に分けて解説。コピペできる英語タグと自然文、入れすぎを抑えるネガティブつき。',
    targetKeyword: 'エフェクト プロンプト',
    monthlySearchVolume: 320,
  },
  {
    slug: 'camera-lens-prompt-guide',
    title: 'カメラのプロンプト｜距離・レンズ・カメラワーク一覧',
    description: 'カメラのプロンプトを、距離、カメラを引く、レンズ、被写界深度、レンズフレア、フィルム写真、定点カメラ、枠の中の枠まで一覧化。動画生成AIのパン、ティルト、ドリー、ズームの書き方も公式の用語に沿って解説します。',
    targetKeyword: 'プロンプト カメラ',
    monthlySearchVolume: 260,
  },
  {
    slug: 'mob-crowd-prompt-guide',
    title: 'モブ・群衆のプロンプト｜背景の人物を自然に描く',
    description: 'モブと群衆のプロンプトで、背景の通行人や観客を大人として自然に描く英語タグを解説。主役を残すピント、人数の抑え方、街や祭りや駅やライブ会場の型、顔が複製されるときのネガティブまでコピペ例つき。',
    targetKeyword: 'モブ プロンプト',
    monthlySearchVolume: 140,
  },
  {
    slug: 'dance-prompt-guide',
    title: 'ダンスのプロンプト集｜ポーズ・ジャンル別と動画用',
    description: 'ダンスのプロンプトを、バレエ、ヒップホップ、ブレイクダンス、社交ダンス、ジャズ、日本の舞、舞台の大人の演目に分けて解説。着衣の衣装、動きの表現、二人の踊り、画像から動画にするときのカメラの言葉とコピペ例つき。',
    targetKeyword: 'ダンス プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'image-generation-prompt-guide',
    title: '画像生成AIのプロンプトの書き方｜コツと例文【コピペOK】',
    description: '画像生成AIのプロンプトの書き方を、主題から品質までの順番、タグと自然文の違い、人物や風景や食べ物や商品やアイコンの例文で解説。Stable Diffusion、Midjourney、ChatGPT、Gemini、NovelAI の違いと直し方もまとめます。',
    targetKeyword: '画像生成 プロンプト',
    monthlySearchVolume: 1600,
  },
  {
    slug: 'glasses-prompt-guide',
    title: '眼鏡・メガネのプロンプト一覧｜種類・反射・ずれ【英語】',
    description: '眼鏡とメガネのプロンプトを、丸や四角、リムレス、アンダーリム、赤縁、反射や曇り、直す・外す仕草、サングラスとゴーグルと片眼鏡まで解説。出ないときと顔に溶けるときの直し方、ChatGPTやGemini向けの自然文もコピペできます。',
    targetKeyword: '眼鏡 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'landscape-prompt-guide',
    title: '風景のプロンプト一覧｜自然・夜景・ファンタジー【コピペOK】',
    description: '風景を主題にしたプロンプトを、山や海や森、田園と里山、夜景、ファンタジー、季節と天候、ワイドや俯瞰、絵画と写真の差で解説。人物の背景用ページとの違いと、コピペできる英語タグと自然文つき。',
    targetKeyword: '風景 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'robot-mecha-prompt-guide',
    title: 'ロボット・メカのプロンプト集｜人型・巨大ロボ・関節',
    description: 'ロボットとメカのプロンプトを、人型、服を着た成人のアンドロイド、オリジナルの巨大ロボ、小さな機体、関節や目やアーム、金属と錆、コックピットと格納庫、壊れた機体まで解説。作品名は使わず、コピペできる英語タグと自然文つき。',
    targetKeyword: 'ロボット プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'plush-toy-prompt-guide',
    title: 'ぬいぐるみのプロンプト｜ぬいぐるみ化・抱く・素材別',
    description: 'ぬいぐるみのプロンプトを、テディベアや動物、フェルトや編み物、縫い目、商品写真、自分の写真やペットのぬいぐるみ化、大人が大きなぬいぐるみを抱く構図まで解説。ChatGPTとGemini向けの自然文つき。',
    targetKeyword: 'ぬいぐるみ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'snow-winter-prompt-guide',
    title: '雪・冬のプロンプト｜Gemini雪加工・雪景色・冬服【コピペ】',
    description: '雪加工（Gemini・ChatGPT）、雪景色、冬服のプロンプト。自分の写真に雪を足す日本語、縦に三段の冬の肖像、冬服の英語をコピペで解説します。',
    targetKeyword: '雪 加工 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'flower-prompt-guide',
    title: '花のプロンプト一覧｜種類・花畑・髪飾り【英語・コピペOK】',
    description: '花のプロンプトを、一輪や花束や花畑、桜や藤や梅や蓮などの名前、背景の花びらと花のアーチ、大人の髪飾りや花冠、水彩や押し花や植物図まで解説。花びらが溶けるときの直し方と、コピペできる英語タグと自然文つき。',
    targetKeyword: '花 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'hat-prompt-guide',
    title: '帽子プロンプト一覧｜ニット帽・ベレー帽とポーズ【コピペ】',
    description: '帽子の英語は hat。ニット帽（beanie）、ベレー帽、キャップ、キャスケット、麦わら帽子の種類別英語と、帽子を押さえる・脱ぐ・手に持つポーズ、帽子が透けるときの直し方を成人の作例でコピペ解説。',
    targetKeyword: '帽子 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'animal-pet-prompt-guide',
    title: '動物プロンプト一覧｜猫・犬・野生動物の英語【コピペ】',
    description: '動物プロンプトを英語で一覧に。猫・犬・うさぎなどのペットから、ライオン・鹿・フクロウ・ペンギンまで、走る・寝る動作、森や雪の背景、ChatGPTでの作り方を解説。',
    targetKeyword: '動物 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'logo-prompt-guide',
    title: 'ロゴ作成のAIプロンプト｜ChatGPT・Gemini例と注意点',
    description: 'ロゴのAIプロンプトを、ワードマークやエンブレムなどの種類、フラットや和風のスタイル、白や透明の背景、タイトルロゴ、ChatGPTとGeminiへの頼み方、文字が崩れたあとの確認まで解説。既存ロゴの模倣は避け、商標は利用前に確認します。',
    targetKeyword: 'ロゴ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'icon-prompt-guide',
    title: 'アイコンのAIプロンプト｜SNS・自分の写真・アプリ用',
    description: 'アイコンのAIプロンプトを、SNSのプロフィール、自分の写真をイラストにする頼み方、アニメや水彩、文字なしのアプリアイコン、ペットやゲームの道具、セットで揃えるコツまで解説。推奨サイズは各サービスの案内を確認します。',
    targetKeyword: 'アイコン プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'room-prompt-guide',
    title: '部屋のプロンプト一覧｜広い部屋・明るい部屋の英語',
    description: '部屋の背景プロンプトを英語でコピペ。明るい部屋、広い部屋、豪華な部屋、窓のない部屋、配信部屋など、家具や窓の光、人物なしの背景の書き方と、家具が歪むときの直し方を解説。',
    targetKeyword: '部屋 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'food-prompt-guide',
    title: '料理・食べ物のプロンプト集｜和食・スイーツ・調理シーン',
    description: '料理と食べ物のプロンプトを、ラーメンや寿司やカレー、中華、鍋、おせち、ケーキやパフェの盛り付け、真上や斜めや接写、湯気、イラストと水彩、大人が調理する・運ぶ・差し出す場面まで解説。色や箸が崩れるときの直し方と自然文つき。',
    targetKeyword: '料理 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'hoodie-prompt-guide',
    title: 'パーカープロンプト｜英語 hoodie・フードありなし【コピペ】',
    description: 'パーカーの英語は hoodie、フードをかぶるのは hood up。プルオーバー、ジップパーカー、オーバーサイズ、色と重ね着、フードや紐が崩れるときの直し方を成人の作例でコピペ解説。',
    targetKeyword: 'パーカー プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'coat-prompt-guide',
    title: 'コートのプロンプト｜英語・ダッフル・ファー・ロング【コピペ】',
    description: 'コートのプロンプトを英語でコピペ。ロング・トレンチ・ダッフル・ピーコート・ダウン・ファー付き・モッズ・レインコートの書き分け、前を閉める・開ける・肩掛け、色と素材、冬の大人の全身例と、形が混ざるときの直し方を解説。',
    targetKeyword: 'コート プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'city-town-prompt-guide',
    title: '街中・住宅街のプロンプト｜繁華街・商店街の英語',
    description: '街中、住宅街、繁華街、商店街の背景プロンプトを英語でコピペ。昼と夜、雨の通り、屋上や俯瞰、人物なしの街並み、看板の文字や建物が歪むときの直し方を成人の作例つきで解説。',
    targetKeyword: '街 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'wedding-prompt-guide',
    title: 'ウェディングドレスのプロンプト｜英語・ベール・白無垢【コピペ】',
    description: 'ウェディングドレスのプロンプトを英語でコピペ。wedding dress・bridal veil の基本、Aライン・マーメイド・プリンセスなど形と丈の書き分け、ベールやブーケ、白無垢と色打掛、タキシードの新郎、チャペルの二人の構図と崩れの直し方を解説。',
    targetKeyword: 'ウェディングドレス プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'forest-prompt-guide',
    title: '森のプロンプト一覧｜森の中・暗い森・夜の森【英語】',
    description: '森のプロンプトを、深い森や竹林、針葉樹、秋、霧、密林、木漏れ日、夜の森、道や川や空き地、森を歩く大人、背景だけの森、光るキノコまで解説。木が平らになるときと暗すぎるときの直し方と、文章で頼む例つき。',
    targetKeyword: '森 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'shoes-prompt-guide',
    title: '靴プロンプト一覧｜ローファー・ブーツ・パンプスの英語【コピペ】',
    description: '靴のプロンプトを種類別の英語一覧でコピペ。ローファー（loafers）、ブーツ・ロングブーツ・厚底ブーツ、パンプス・ハイヒール、スニーカー、革靴、サンダルの書き分け、靴が切れる・左右が違うときの直し方を成人の作例で解説。',
    targetKeyword: '靴 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'magic-prompt-guide',
    title: '魔法のプロンプト一覧｜属性・魔法陣・杖【英語】',
    description: '魔法のプロンプトを、詠唱の姿勢、光の玉や魔法陣や手からの光、炎や氷などの属性、長い杖と短い杖、魔導書、大人のローブ、塔の書庫まで解説。光が顔を隠すときと手が崩れるときの直し方と、文章で頼む例つき。',
    targetKeyword: '魔法 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'car-vehicle-prompt-guide',
    title: '車のプロンプト一覧｜車内・スポーツカー・電車【英語】',
    description: '車のプロンプトを、セダンやスポーツカー、ワゴン、バス、蒸気機関車、電車の室内まで種類別に解説。車内の大人、道路の流れ、夜の街、印のない模型、ChatGPTやGemini向けの文章と、車輪や文字が崩れるときの直し方つき。',
    targetKeyword: '車 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'line-art-prompt-guide',
    title: '線画のプロンプト一覧｜太い線と細い線',
    description: '線画のプロンプトを、太い線と細い線、白い背景、影を消すネガティブ、色の線、塗り絵の輪郭、大人の人物と物と背景だけ、ChatGPTやGeminiへの文章、自分の写真を線にする頼み方、ControlNetの線の前処理まで解説。灰色のにじみや途切れた線の直し方つき。',
    targetKeyword: '線画 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'pixel-art-prompt-guide',
    title: 'ドット絵のプロンプト｜スプライトとタイル',
    description: 'ドット絵のプロンプトを、ピクセルアートや粗い粒と少し細かい粒の語感、限られた色、ディザ、大人のスプライト、道具のアイコン、背景タイル、斜め上の部屋まで解説。ChatGPTやGeminiの文章と、ぼやけた縁を画像編集で粒に揃える一般的な直し方つき。',
    targetKeyword: 'ドット絵 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'thick-paint-prompt-guide',
    title: '厚塗りプロンプト｜英語 impasto・NovelAI対応【コピペOK】',
    description: '厚塗りは英語で impasto・painterly・thick painting。アニメ系厚塗り・半写実・油絵風の書き分け、NovelAIとStable Diffusionでそのまま使えるコピペ例、アニメ塗りに戻るときの直し方を成人の作例で解説。',
    targetKeyword: '厚塗り プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'watercolor-prompt-guide',
    title: '水彩のプロンプト一覧｜透明水彩とにじみ',
    description: '水彩のプロンプトを、透明水彩と不透明の違い、にじみと紙の質感、大人の肖像、花、景色、食べ物、動物、葉書、線と淡い塗りまで解説。写真に寄るときと紙目が消えるときの直し方と、文章で頼む例つき。',
    targetKeyword: '水彩 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'rooftop-prompt-guide',
    title: '屋上のプロンプト一覧｜夜景と屋上庭園',
    description: '屋上のプロンプトを、金網や手すりや貯水槽や階段室の扉、屋上庭園やテラス、夕景や夜景や雨、大人の立ち姿や会話や休憩や屋上のカフェ、背景だけまで解説。柵が体に溶けるときと街のパースが歪むときの直し方つき。',
    targetKeyword: '屋上 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'manga-panel-prompt-guide',
    title: 'コマ割りのプロンプト｜漫画の作り方と防止法',
    description: 'コマ割りのプロンプトを、枠と余白を足す書き方と、一枚絵が割れるときに止めるネガティブ、縦横とコマごとの距離、白黒と吹き出しをあとから足す手順まで解説。一コマずつ作って編集で並べる流れと、顔が混ざるときの直し方つき。',
    targetKeyword: 'コマ割り プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'necklace-prompt-guide',
    title: 'ネックレスプロンプト一覧｜真珠・チェーンの英語',
    description: 'ネックレスは英語で necklace。真珠、ゴールドやシルバーのチェーン、十字のモチーフ、長さの違う重ね付け、成人男性のネックレス、鎖が服に溶けるときの直し方を解説。',
    targetKeyword: 'ネックレス プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'blonde-hair-prompt-guide',
    title: '金髪のプロンプト｜英語 blonde hair・プラチナ・アッシュ【コピペ】',
    description: '金髪のプロンプトを英語 blonde hair でコピペ。プラチナ・アッシュ・ハニーなど色味の書き分け、Stable Diffusion・NovelAIでの強さ、ロングや編み込みとの組み合わせ、金髪の男性、黄ばむ・白く飛ぶ・服まで金色になるときの直し方を解説。',
    targetKeyword: '金髪 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'nurse-uniform-prompt-guide',
    title: 'ナース服のプロンプト｜スクラブとナースキャップ',
    description: 'ナース服のプロンプトを、上下のスクラブと膝丈以上の白いワンピース、キャップや名札、聴診器やクリップボード、廊下や受付で働く成人の姿勢まで解説。標章を正向に書かない注意と、丈が短くなるときの直し方つき。',
    targetKeyword: 'ナース服 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'miko-prompt-guide',
    title: '巫女・巫女服プロンプト｜英語 miko・巫女装束一覧【コピペ】',
    description: '巫女服のプロンプトを英語でコピペ。巫女は miko、白衣（hakui）と緋袴（red hakama）、リボン、巫女装束の組み合わせ、正月や初詣の境内の作例、装束が崩れるときの直し方を成人の例で解説。',
    targetKeyword: '巫女 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'straight-hair-prompt-guide',
    title: 'ストレートヘアのプロンプト｜英語 straight hair・ツヤ髪【コピペ】',
    description: 'ストレートヘアのプロンプトを英語 straight hair でコピペ。ツヤのある直毛、ロング・ボブ・姫カット、分け目、男性の直毛、波を止めるネガティブと、髪が背景に溶けるときの直し方を解説。',
    targetKeyword: 'ストレートヘア プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'black-hair-prompt-guide',
    title: '黒髪のプロンプト一覧｜黒髪ロング・ボブ・マッシュ',
    description: '黒髪のプロンプトを、真っ黒や青みや暗い茶、ロングやボブやマッシュ、内側の色、光で細部を残す書き方まで解説。灰色になるときや、顔が若く見えるときの直し方つき。',
    targetKeyword: '黒髪 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'short-hair-prompt-guide',
    title: 'ショートヘアのプロンプト｜丸みショート・ボブ・英語【コピペ】',
    description: 'ショートヘアのプロンプトを英語でコピペ。丸みショート・ショートボブ・ピクシー・ウルフの書き分け、前髪ありなし、成人の女性と男性の短髪、ChatGPTで自分の写真に丸みショートを試す指示文と、髪が伸びる・耳が隠れるときの直し方を解説。',
    targetKeyword: 'ショートヘア プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'blackboard-prompt-guide',
    title: '黒板のプロンプト｜黒板アート・チョーク文字',
    description: '黒板のプロンプトを、緑の板とチョーク画、カフェのメニュー、大学の講義室、黒板消し、文字をあとから足す手順まで解説。文字が崩れるときと、絵の具になるときの直し方つき。',
    targetKeyword: '黒板 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'armor-knight-prompt-guide',
    title: '鎧のプロンプト｜騎士・甲冑・鎧武者の英語',
    description: '鎧のプロンプトを、騎士、甲冑、鎧武者の英語で解説。板金や革や鎖、成人の騎士、色と場面、肩当てが揃わないときの直し方つき。',
    targetKeyword: '鎧 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'ponytail-prompt-guide',
    title: 'ポニーテールプロンプト｜英語一覧・高さ・動き別【コピペ】',
    description: 'ポニーテールの英語は ponytail。高い位置（high ponytail）、ローポニー（low ponytail）、サイドポニー、カール、後れ毛、風でなびく動きの英語を一覧で解説。成人の作例つきでコピペできます。',
    targetKeyword: 'ポニーテール プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'space-prompt-guide',
    title: '宇宙のプロンプト｜宇宙船・宇宙空間・飛行士',
    description: '宇宙のプロンプトを、星空や星雲、宇宙船の外と船内、ステーション、成人の飛行士、友好的な宇宙人と猫まで解説。星がうるさくなるときと、ヘルメットの面が曇るときの直し方つき。',
    targetKeyword: '宇宙 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'sitting-pose-prompt-guide',
    title: 'あぐら・座り方プロンプト｜cross-legged・正座・椅子【コピペ】',
    description: 'あぐらのプロンプトは英語で sitting cross-legged。あぐらをかく・胡坐、正座（seiza）、椅子に座る、床に座る、並んで座る座り方の英語と、足が崩れる・脚が増えるときの直し方を成人の作例でコピペ解説。',
    targetKeyword: 'あぐら プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'rain-prompt-guide',
    title: '雨のプロンプト｜雨の日・傘・雨上がり',
    description: '雨のプロンプトを、小雨と本降り、透明な傘と赤い傘、夜の路面、窓の雨粒、雨上がりの虹と紫陽花まで解説。筋が傷に見えるときと、傘の形が崩れるときの直し方つき。',
    targetKeyword: '雨 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'shrine-prompt-guide',
    title: '神社のプロンプト｜鳥居・参道・本殿の背景',
    description: '神社のプロンプトを、鳥居と参道と本殿、灯籠や狛犬、寺との書き分け、季節、着物の参拝まで解説。鳥居の形が崩れるときと、絵馬の文字を書かせない手順つき。',
    targetKeyword: '神社 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'mesh-inner-color-hair-prompt-guide',
    title: 'メッシュ・インナーカラーのプロンプト｜髪・前髪・英語【コピペ】',
    description: '髪のメッシュとインナーカラーのプロンプトを英語でコピペ。メッシュは streaked hair、インナーカラーは colored inner hair、前髪メッシュ・赤メッシュ・ピンクのインナーカラー、地の色の置き方と、服や目に色が移るときの直し方を解説。',
    targetKeyword: 'メッシュ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'casual-outfit-prompt-guide',
    title: '私服・カジュアルのプロンプト｜普段着コーデ',
    description: '私服とカジュアルな服装のプロンプト。普段着、カジュアルコーデ、オフィスカジュアル、ビジネスカジュアルを、上から靴までの順で書く英語を解説します。',
    targetKeyword: '私服 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'male-body-type-prompt-guide',
    title: '男性の体型プロンプト｜マッチョ・大柄・胸筋・太めの英語',
    description: '細身・細マッチョ・マッチョ・大柄（大男）・ぽっちゃり／太めの男性と胸板・肩幅の英語を、服を着た成人男性のコピペ例で解説します。',
    targetKeyword: '男性 体型 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'backlight-prompt-guide',
    title: '逆光のプロンプト｜英語 backlighting・シルエット・順光【コピペ】',
    description: '逆光のプロンプトを英語でコピペ。逆光は backlighting、順光・半逆光・リムライトとの違い、シルエット、強い逆光とレンズフレア、顔が暗いときの補助光、逆光を防ぐネガティブまで成人の作例で解説。',
    targetKeyword: '逆光 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'chatgpt-hairstyle-prompt-guide',
    title: 'ChatGPTの髪型プロンプト｜似合う髪型診断・シミュレーション【コピペ】',
    headline: 'ChatGPTの髪型プロンプト｜似合う髪型診断・シミュレーション',
    description: 'ChatGPTで似合う髪型を診断・シミュレーションするプロンプトをコピペで。顔型の分析、写真の髪型だけを変える指示、6案を並べる比較、前髪・髪色・長さの微調整、美容院へのオーダー文、顔が変わるときの直し方を解説。',
    targetKeyword: 'チャットgpt 髪型 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'male-hairstyle-prompt-guide',
    title: '男性の髪型プロンプト一覧｜ChatGPTで似合う髪型を試す',
    description: '男性の髪型プロンプト一覧。短髪、ツーブロック、センターパート、前髪まで英語でまとめ、ChatGPTとGeminiで自分の写真の似合う髪型をイメージ確認する文も解説します。',
    targetKeyword: '男性 髪型 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'character-sheet-prompt-guide',
    title: 'キャラクターシートのプロンプト｜三面図・表情差分【コピペOK】',
    description: 'キャラクターシートのプロンプトを、三面図・表情差分・ポーズ・色見本までコピペ。ChatGPTとGeminiの自然文、Stable DiffusionとNovelAIのタグ、同じキャラを出し続ける書き方を解説します。版権キャラの再現は扱いません。',
    targetKeyword: 'キャラクターシート プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'robe-cape-prompt-guide',
    title: 'マントのプロンプト｜英語 cape・cloak・ローブの違い【コピペ】',
    headline: 'マントのプロンプト｜英語 cape・cloak・ローブの違い',
    description: 'マントのプロンプトを英語でコピペ。マントは英語で cape か cloak、mantle との違い、ローブ・ケープ・ポンチョの書き分け、フードの上げ下ろし、色と留め具、魔法使い・騎士・旅人の大人の全身例と、ドレスに化けるときの直し方を解説。',
    targetKeyword: 'マント プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'hair-accessory-prompt-guide',
    title: '髪飾り・カチューシャプロンプト｜リボンの英語一覧',
    description: 'カチューシャは英語で hairband、headband。リボン・パール・幅広カチューシャ、花の髪飾り、バンスクリップ、ヘアピンの位置と髪型別の組み合わせを成人の作例でコピペ解説。',
    targetKeyword: '髪飾り プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'mole-freckles-prompt-guide',
    title: 'ほくろプロンプト｜英語 mole・泣きぼくろ・消す方法【コピペOK】',
    description: 'ほくろは英語で mole。泣きぼくろ（mole under eye）・口元・頬・首の位置タグとそばかすの書き分け、同じ顔に固定するコツ、ほくろを自然に消すネガティブとChatGPT/Gemini自然文を成人の例でコピペ解説。',
    targetKeyword: 'ほくろ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'night-view-illumination-prompt-guide',
    title: '夜景・イルミネーションのプロンプト｜ネオン・夜の街【コピペOK】',
    description: '夜景とイルミネーションのプロンプト。夜にならないときの書き方、高台の街、水辺の反射、電飾、ネオン、光のにじみと反射、大人の人物と背景だけまでコピペで解説。実在の催し名は書きません。',
    targetKeyword: 'イルミネーション プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'wall-pose-prompt-guide',
    title: '壁に手をつく・もたれるプロンプト｜壁のポーズ英語【コピペOK】',
    description: '壁に手をつく、壁にもたれる、背中をつけるプロンプトを英語でコピペ。片手、両手、肩、靴の裏、壁際に座るまで、触れる場所を一つに決める書き方と、手が壁に溶けるときの直し方を解説します。',
    targetKeyword: '壁に手をつく プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'two-side-up-prompt-guide',
    title: 'ツーサイドアップ・ハーフツインの英語｜two side up【コピペ】',
    description: 'ツーサイドアップ・ハーフツインの英語プロンプトは two side up。ツインテールやハーフアップとの違い、耳の高さ・結びの位置、残す髪の長さ、ツインテールに寄るときの直し方を成人の作例でコピペ解説。',
    targetKeyword: 'ツーサイドアップ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'nano-banana-prompt-guide',
    title: 'Nano Bananaのプロンプトの書き方｜コツと例文集',
    description: 'Nano Banana 2.1・Pro・2・2 Liteの違いを2026年12月時点の公式情報で整理し、被写体・構図・光・文字の書き方、日本語で書くときの注意、イラストや写真編集のコピペ例文をまとめます。',
    targetKeyword: 'nano banana プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'back-view-prompt-guide',
    title: '振り返る・後ろ姿のプロンプト｜英語 looking back【コピペ】',
    description: '振り返るは looking back、肩越しは looking over shoulder。少しだけ・しっかり振り返る角度、歩きながらや座っての振り向き、表情と後ろ姿、首が不自然なときの直し方を解説。',
    targetKeyword: '後ろ姿 英語',
    monthlySearchVolume: 0,
  },
  {
    slug: 'suit-prompt-guide',
    title: 'スーツのプロンプト｜男性・女性の英語と種類一覧【コピペ】',
    description: 'スーツのプロンプトを男性・女性で書き分け。ビジネススーツ、スリーピース、パンツスーツと膝丈のスカートスーツ、色やネクタイの英語をコピペできます。',
    targetKeyword: 'スーツ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'fashion-style-prompt-guide',
    title: 'ファッション系統のプロンプト｜ストリート・Y2K・量産型【コピペ】',
    description: 'ストリート、Y2K、パンク、ゴシック、ガーリー、量産型、韓国風などファッション系統の英語プロンプトを全身コーデでコピペ。系統が出ないときの直し方も解説します。',
    targetKeyword: 'ファッション プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'brown-hair-prompt-guide',
    title: '茶髪プロンプト一覧｜英語 brown hair・明るい茶髪【コピペ】',
    headline: '茶髪のプロンプト一覧｜英語 brown hair・明るい茶髪・暗い茶髪【コピペ】',
    description: '茶髪のプロンプトを英語でコピペ。茶髪は brown hair。明るい茶髪（light brown hair）、暗い茶髪（dark brown hair）、栗色・チョコブラウン、ミルクティー・アッシュブラウンの違い、茶髪が金髪や黒髪になるときの直し方を成人の作例で解説。',
    targetKeyword: '茶髪 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'skirt-prompt-guide',
    title: 'スカートプロンプト一覧｜プリーツ・フレア・丈の英語【コピペ】',
    headline: 'スカートのプロンプト一覧｜プリーツ・フレア・ロング丈の英語【コピペ】',
    description: 'スカートのプロンプトを英語でコピペ。プリーツスカート（pleated skirt）、フレア・Aライン・タイト・マーメイド・ロング・膝丈の種類、素材と柄、スカートをつまむ・風になびく作例、丈が変わるときの直し方を成人女性の作例で解説。',
    targetKeyword: 'プリーツスカート プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'holding-object-prompt-guide',
    title: '物を持つ・手に持つプロンプト｜英語 holding・スマホ・本【コピペ】',
    headline: '物を持つ・手に持つプロンプト一覧｜英語 holding・スマホ・本・傘【コピペ】',
    description: '手に持つ・物を持つプロンプトを英語でコピペ。holding の基本構文から、スマホ・本・マグカップ・傘・花束・バッグなど持ち物別の英語一覧、片手・両手の指定、物が消える・指と溶ける崩れの直し方まで成人の作例で解説。',
    targetKeyword: '手に持つ プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'eyebrow-prompt-guide',
    title: '眉毛プロンプト一覧｜困り眉・つり眉・角度の英語【コピペ】',
    description: '眉毛のプロンプトを英語でコピペ。細い眉、太い眉、つり眉、下がり眉、困り眉（八の字眉）、眉をひそめる・眉を上げる表情の英語と、眉が前髪で隠れるときの直し方を成人の作例で解説。',
    targetKeyword: '眉毛 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'bouquet-prompt-guide',
    title: '花束プロンプト一覧｜持つ・渡す・薔薇・ブーケの英語【コピペ】',
    description: '花束のプロンプトは英語で bouquet、持つは holding bouquet。薔薇・チューリップ・ひまわりの花束、ラッピングと色合わせ、両手で抱える・渡す・受け取る場面、手が花と溶けるときの直し方を成人の作例で解説。',
    targetKeyword: '花束 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'train-interior-prompt-guide',
    title: '電車内プロンプト一覧｜車内・座席・車窓の英語【コピペ】',
    description: '電車内のプロンプトは英語で train interior。ロングシートやボックス席、吊り革、車窓の景色、新幹線やレトロな車両、夜の車内まで、成人の旅行動作と背景だけの作例をコピペで解説。',
    targetKeyword: '電車内 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'magic-wand-prompt-guide',
    title: '魔法の杖プロンプト一覧｜wand・長い杖の英語【コピペ】',
    description: '魔法の杖は英語で、短い杖が wand、長い杖が staff。木・水晶・宝石の杖、振る・掲げるポーズ、杖だけのデザイン画、杖と手が溶けるときの直し方を成人の作例でコピペ解説。',
    targetKeyword: '魔法の杖 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'novelai-emphasis-prompt-guide',
    title: 'NovelAIの強調プロンプト｜{}・[]・数値の書き方',
    description: 'NovelAIの強調は{ }、弱めるのは[ ]、数値指定は1.5::タグ::の形。重ね書き、複数タグ、マイナス指定、V4・V4.5以降の違い、Stable Diffusionとの変換を成人の作例で解説。',
    targetKeyword: 'novelai 強調 プロンプト',
    monthlySearchVolume: 0,
  },
  {
    slug: 'gradient-hair-prompt-guide',
    title: 'グラデーションヘアのプロンプト｜英語・配色一覧',
    description: 'グラデーションヘアは英語で gradient hair。根元と毛先の色の指定、2色・3色の配色、ロングやショート、男性の髪色、ツートンとの違いと色が混ざるときの直し方を解説。',
    targetKeyword: 'グラデーションヘア プロンプト',
    monthlySearchVolume: 0,
  },
]

// Guide ↔ Tool/Category mapping for internal linking
export const GUIDE_RELATIONS: Record<string, { tools: string[]; categories: string[] }> = {
  'what-is-prompt': {
    tools: ['chatgpt', 'stable-diffusion', 'midjourney', 'claude', 'dall-e'],
    categories: [],
  },
  'stable-diffusion-prompt-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'midjourney-prompt-guide': {
    tools: ['midjourney'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'chatgpt-prompt-techniques': {
    tools: ['chatgpt', 'claude'],
    categories: ['writing', 'programming', 'business', 'education', 'creative'],
  },
  'negative-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'prompt-language-game': {
    tools: ['chatgpt', 'claude', 'gemini'],
    categories: ['writing', 'business', 'creative', 'education', 'programming'],
  },
  'cosplay-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['cosplay', 'clothing', 'costume'],
  },
  'hairstyle-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['hairstyle', 'anime', 'color'],
  },
  'anime-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime', 'hairstyle', 'cosplay'],
  },
  'body-type-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['body-type', 'camera', 'clothing'],
  },
  'color-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['color', 'anime', 'camera', 'hairstyle'],
  },
  'prompt-writing-guide': {
    tools: ['chatgpt', 'claude', 'gemini', 'stable-diffusion', 'midjourney', 'dall-e'],
    categories: ['writing', 'programming', 'business', 'education', 'creative'],
  },
  'ai-coloring-page-prompt': {
    tools: ['stable-diffusion', 'dall-e', 'midjourney'],
    categories: ['creative'],
  },
  'image-to-video-ai-prompt-guide': {
    tools: ['gemini', 'dall-e', 'midjourney'],
    categories: ['creative', 'camera', 'anime'],
  },
  'image-aspect-ratio-916-prompt-guide': {
    tools: ['gemini', 'dall-e', 'midjourney'],
    categories: ['creative', 'camera', 'anime'],
  },
  'ai-wallpaper-prompt-guide': {
    tools: ['chatgpt', 'gemini', 'stable-diffusion'],
    categories: ['creative', 'camera', 'anime'],
  },
  'height-difference-pair-prompt': {
    tools: ['stable-diffusion', 'midjourney', 'dall-e'],
    categories: ['body-type', 'anime', 'cosplay', 'clothing'],
  },
  'oshi-height-difference-ai-guide': {
    tools: ['stable-diffusion', 'midjourney', 'dall-e'],
    categories: ['body-type', 'anime', 'cosplay', 'clothing'],
  },
  'body-size-difference-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'dall-e'],
    categories: ['body-type', 'anime', 'cosplay', 'clothing'],
  },
  'height-difference-illustration-composition-guide': {
    tools: ['stable-diffusion', 'midjourney', 'dall-e'],
    categories: ['body-type', 'anime', 'cosplay', 'clothing'],
  },
  'two-person-composition-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'dall-e'],
    categories: ['anime', 'body-type', 'clothing', 'cosplay'],
  },
  'bl-composition-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'dall-e'],
    categories: ['anime', 'body-type', 'clothing'],
  },
  'bl-pose-collection-guide': {
    tools: ['stable-diffusion', 'midjourney', 'dall-e'],
    categories: ['anime', 'body-type', 'clothing'],
  },
  'stable-diffusion-expression-prompt': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime', 'camera'],
  },
  'low-angle-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['camera'],
  },
  'stable-diffusion-pose-prompt': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['body-type', 'anime', 'camera'],
  },
  'background-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['camera', 'color'],
  },
  'wall-background-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['camera', 'color'],
  },
  'age-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime', 'body-type'],
  },
  'short-height-petite-prompt': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['body-type'],
  },
  'kiss-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime'],
  },
  'hug-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime', 'body-type'],
  },
  'dark-room-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['camera', 'color'],
  },
  'illustrious-prompt-guide': {
    tools: ['stable-diffusion'],
    categories: ['anime'],
  },
  'hair-color-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['hairstyle', 'color'],
  },
  'muscular-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['body-type'],
  },
  'high-angle-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['camera'],
  },
  'kabedon-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime', 'body-type'],
  },
  'princess-carry-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime', 'body-type'],
  },
  'hand-holding-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime', 'body-type'],
  },
  'twintail-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['hairstyle'],
  },
  'slim-body-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['body-type'],
  },
  'plump-body-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['body-type'],
  },
  'maid-outfit-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['cosplay', 'clothing', 'costume'],
  },
  'tall-height-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['body-type'],
  },
  'height-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['body-type'],
  },
  'quality-tags-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime'],
  },
  'accessory-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['hairstyle', 'color'],
  },
  'suit-lab-coat-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['cosplay', 'clothing', 'costume'],
  },
  'art-style-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime', 'color'],
  },
  'long-hair-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['hairstyle', 'anime', 'color'],
  },
  'braid-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['hairstyle', 'anime', 'color'],
  },
  'bangs-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['hairstyle', 'anime', 'color'],
  },
  'kimono-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['cosplay', 'clothing', 'costume'],
  },
  'fantasy-outfit-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['cosplay', 'clothing', 'costume'],
  },
  'dress-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['cosplay', 'clothing', 'costume'],
  },
  'eye-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['hairstyle', 'anime', 'color'],
  },
  'composition-angle-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['camera'],
  },
  'face-direction-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['camera', 'anime'],
  },
  'new-year-card-ai-prompt-guide': {
    tools: ['chatgpt', 'gemini', 'stable-diffusion'],
    categories: ['color', 'anime'],
  },
  'male-character-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['body-type', 'anime', 'clothing'],
  },
  'id-photo-ai-prompt-guide': {
    tools: ['chatgpt', 'gemini'],
    categories: ['photo-edit'],
  },
  'hand-finger-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime', 'camera'],
  },
  'waving-hand-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime', 'camera'],
  },
  'reaching-hand-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['anime', 'camera'],
  },
  'novelai-prompt-extraction-guide': {
    tools: ['stable-diffusion', 'chatgpt', 'gemini'],
    categories: ['anime'],
  },
  'closed-eyes-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['anime', 'camera'],
  },
  'silver-hair-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['hairstyle', 'anime', 'color'],
  },
  'hand-pose-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['anime', 'camera'],
  },
  'lighting-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['camera'],
  },
  'christmas-prompt-guide': {
    tools: ['chatgpt', 'gemini', 'stable-diffusion'],
    categories: ['color', 'anime'],
  },
  'gaze-direction-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['camera'],
  },
  'chibi-deformed-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime', 'body-type'],
  },
  'skin-texture-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['photo-edit', 'camera'],
  },
  'figure-ai-prompt-guide': {
    tools: ['chatgpt', 'gemini'],
    categories: ['photo-edit'],
  },
  'ai-illustration-prompt-list': {
    tools: ['chatgpt', 'stable-diffusion', 'midjourney', 'claude', 'dall-e'],
    categories: [],
  },
  'stable-diffusion-lora-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'controlnet-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'stable-diffusion-model-list': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'novelai-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'half-up-hair-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['hairstyle', 'anime', 'color'],
  },
  'clothing-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['cosplay', 'clothing', 'costume'],
  },
  'stable-diffusion-commercial-use-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'prompt-symbols-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'img2img-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'stable-diffusion-sampler-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'comfyui-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'stable-diffusion-forge-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'ai-illustration-how-to-guide': {
    tools: ['chatgpt', 'stable-diffusion', 'midjourney', 'claude', 'dall-e'],
    categories: [],
  },
  'hires-fix-upscale-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'adetailer-face-fix-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'stable-diffusion-getting-started-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'lora-training-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'chatgpt-image-generation-guide': {
    tools: ['chatgpt', 'gemini'],
    categories: [],
  },
  'sdxl-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'midjourney-how-to-guide': {
    tools: ['midjourney'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'comfyui-manager-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'stable-diffusion-webui-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'ai-illustration-generator-guide': {
    tools: ['chatgpt', 'gemini', 'stable-diffusion', 'midjourney'],
    categories: [],
  },
  'stable-diffusion-vae-guide': {
    tools: ['stable-diffusion'],
    categories: ['hairstyle', 'clothing', 'anime', 'color', 'camera', 'body-type', 'costume', 'cosplay'],
  },
  'effect-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['camera', 'anime'],
  },
  'camera-lens-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['camera'],
  },
  'mob-crowd-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['camera', 'anime'],
  },
  'dance-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['camera', 'anime'],
  },
  'image-generation-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['anime', 'camera'],
  },
  'glasses-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['anime', 'clothing'],
  },
  'landscape-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['camera'],
  },
  'robot-mecha-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['anime', 'cosplay'],
  },
  'plush-toy-prompt-guide': {
    tools: ['chatgpt', 'gemini', 'stable-diffusion'],
    categories: ['photo-edit', 'anime'],
  },
  'snow-winter-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['clothing', 'camera'],
  },
  'flower-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['hairstyle', 'camera'],
  },
  'hat-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['clothing', 'costume'],
  },
  'animal-pet-prompt-guide': {
    tools: ['chatgpt', 'gemini', 'stable-diffusion'],
    categories: ['photo-edit', 'anime'],
  },
  'logo-prompt-guide': {
    tools: ['chatgpt', 'gemini', 'stable-diffusion'],
    categories: [],
  },
  'icon-prompt-guide': {
    tools: ['chatgpt', 'gemini', 'stable-diffusion'],
    categories: ['anime', 'photo-edit'],
  },
  'room-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['camera'],
  },
  'food-prompt-guide': {
    tools: ['chatgpt', 'gemini', 'stable-diffusion'],
    categories: ['camera'],
  },
  'hoodie-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['clothing', 'costume'],
  },
  'coat-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['clothing', 'costume'],
  },
  'city-town-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['camera'],
  },
  'wedding-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['clothing', 'costume'],
  },
  'forest-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['camera'],
  },
  'shoes-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['clothing', 'costume'],
  },
  'magic-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['costume', 'anime'],
  },
  'car-vehicle-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['camera'],
  },
  'line-art-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['anime', 'color'],
  },
  'pixel-art-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['anime', 'color'],
  },
  'thick-paint-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['anime', 'color'],
  },
  'watercolor-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['anime', 'color'],
  },
  'rooftop-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt'],
    categories: ['camera'],
  },
  'manga-panel-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['anime', 'camera'],
  },
  'necklace-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['clothing', 'color'],
  },
  'blonde-hair-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['hairstyle', 'color'],
  },
  'nurse-uniform-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['cosplay', 'clothing', 'costume'],
  },
  'miko-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['cosplay', 'clothing', 'costume'],
  },
  'straight-hair-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['hairstyle', 'color'],
  },
  'black-hair-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['hairstyle', 'color'],
  },
  'short-hair-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['hairstyle', 'color'],
  },
  'blackboard-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['anime', 'camera'],
  },
  'armor-knight-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['costume', 'cosplay', 'clothing'],
  },
  'ponytail-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['hairstyle', 'color'],
  },
  'space-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['camera', 'anime'],
  },
  'sitting-pose-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['body-type', 'camera', 'anime'],
  },
  'rain-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['camera', 'clothing'],
  },
  'shrine-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['camera', 'costume'],
  },
  'mesh-inner-color-hair-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['hairstyle', 'color'],
  },
  'casual-outfit-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['clothing', 'costume'],
  },
  'male-body-type-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['body-type', 'clothing'],
  },
  'backlight-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['camera', 'color'],
  },
  'chatgpt-hairstyle-prompt-guide': {
    tools: ['chatgpt', 'gemini', 'stable-diffusion'],
    categories: ['hairstyle'],
  },
  'male-hairstyle-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['hairstyle', 'color'],
  },
  'character-sheet-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['anime', 'camera'],
  },
  'robe-cape-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['costume', 'cosplay', 'clothing'],
  },
  'hair-accessory-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['hairstyle', 'clothing'],
  },
  'mole-freckles-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['photo-edit', 'camera'],
  },
  'night-view-illumination-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['camera', 'color'],
  },
  'wall-pose-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['camera', 'body-type'],
  },
  'two-side-up-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['hairstyle', 'color'],
  },
  'nano-banana-prompt-guide': {
    tools: ['gemini', 'chatgpt'],
    categories: ['anime', 'camera'],
  },
  'back-view-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['camera', 'anime'],
  },
  'suit-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['clothing', 'costume'],
  },
  'fashion-style-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['clothing', 'costume'],
  },
  'brown-hair-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['hairstyle', 'anime', 'color'],
  },
  'skirt-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['clothing', 'costume'],
  },
  'holding-object-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['anime', 'camera'],
  },
  'eyebrow-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['anime', 'camera'],
  },
  'bouquet-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['camera'],
  },
  'train-interior-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['camera'],
  },
  'magic-wand-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['costume', 'anime'],
  },
  'novelai-emphasis-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney'],
    categories: ['anime', 'hairstyle', 'clothing'],
  },
  'gradient-hair-prompt-guide': {
    tools: ['stable-diffusion', 'midjourney', 'chatgpt', 'gemini'],
    categories: ['hairstyle', 'color', 'anime'],
  },
}

export function getGuidesForTool(toolSlug: string): Guide[] {
  return GUIDES.filter(g => GUIDE_RELATIONS[g.slug]?.tools.includes(toolSlug))
}

export function getGuidesForCategory(categorySlug: string): Guide[] {
  return GUIDES.filter(g => GUIDE_RELATIONS[g.slug]?.categories.includes(categorySlug))
}

export function getRelatedGuides(currentSlug: string): Guide[] {
  const current = GUIDE_RELATIONS[currentSlug]
  if (!current) return []
  return GUIDES.filter(g => {
    if (g.slug === currentSlug) return false
    const other = GUIDE_RELATIONS[g.slug]
    if (!other) return false
    return other.tools.some(t => current.tools.includes(t))
      || other.categories.some(c => current.categories.includes(c))
  })
}

// Per-tool extended SEO content. Add an entry to give a tool page a long-form
// intro, use cases, tips, and FAQ schema. Tools without an entry render the
// default [tool] template only.
export interface ToolPageContent {
  /** Override for <title> + H1 keyword line. If absent, fall back to "{Tool}プロンプト集..." default. */
  seoTitle?: string
  seoDescription?: string
  /** Long-form intro block between hero and prompt grid */
  intro: {
    heading: string
    paragraphs: string[]
  }
  useCases: {
    heading: string
    items: { name: string; desc: string }[]
  }
  tips: {
    heading: string
    items: { name: string; desc: string }[]
  }
  faqs: { question: string; answer: string }[]
}

export const TOOL_PAGE_CONTENT: Record<string, ToolPageContent> = {
  chatgpt: {
    seoTitle: 'ChatGPTプロンプト集｜業務で使える厳選テンプレートとコツ',
    seoDescription: 'ChatGPT向けの実用プロンプトを無料公開。文章作成・コード生成・要約・アイデア出しなど業務で使えるテンプレート集と効果的な書き方のコツ、GPT-5新機能の活用法を解説。',
    intro: {
      heading: 'ChatGPTプロンプトとは？— OpenAI ChatGPTを使いこなすための指示文',
      paragraphs: [
        'ChatGPTプロンプトとは、OpenAIが提供する対話型AI「ChatGPT」に与える指示文のことです。プロンプトの質によって、文章作成・要約・翻訳・コード生成・アイデア出しなど、あらゆるタスクの出力品質が大きく変わります。',
        'ChatGPTは2022年11月の公開以来、日本でも数千万人が利用する主要AIツールとなり、無料版（GPT-4o mini）でも実用的なタスクをこなせるレベルに到達しています。ただし、AI から良い結果を引き出すには「ロール設定」「具体的な背景情報」「出力形式の指定」など、プロンプトエンジニアリングの基本テクニックを意識する必要があります。',
        'Promptaでは、ビジネス・ライティング・プログラミング・教育・クリエイティブなどシーン別に、ChatGPTで実際に使えるプロンプトを多数公開しています。コピペするだけですぐに業務に活用できる実用テンプレートを揃えています。',
      ],
    },
    useCases: {
      heading: 'ChatGPTプロンプトの代表的な活用シーン',
      items: [
        { name: 'ビジネス文書作成', desc: 'メール・議事録要約・提案書・お詫び文・FAQ作成など、定型業務を2〜5倍速化。' },
        { name: 'プログラミング支援', desc: 'コード生成・リファクタリング・バグ調査・テストケース生成・技術ドキュメント作成。' },
        { name: 'ライティング・編集', desc: 'ブログ記事下書き・SNS投稿文・キャッチコピー大量生成・文章校正。' },
        { name: 'マーケティング・営業', desc: 'ターゲットペルソナ設計・広告コピーA/Bテスト案・競合分析レポート。' },
        { name: '教育・学習', desc: '概念説明の言い換え・練習問題自動作成・英会話練習相手・専門書の要約。' },
        { name: 'アイデア発想', desc: 'ブレスト・ネーミング・ストーリー構成・企画書のたたき台生成。' },
      ],
    },
    tips: {
      heading: 'ChatGPTで効果的なプロンプトを書く5つのコツ',
      items: [
        { name: 'ロールを設定する', desc: '「あなたは○○の専門家です」と冒頭で役割を与えると、専門性の高い回答が得られます。職種＋経験年数＋対象を組み合わせるとさらに精度向上。' },
        { name: '具体的な背景情報を渡す', desc: '対象読者・目的・利用シーンを明示します。「30代女性向け」「社内研修資料として」など、文脈を共有することで的外れな回答を防げます。' },
        { name: '出力形式を指定する', desc: '「箇条書きで5つ」「比較表で」「Markdown形式で」のように、後工程で使いやすい形を指定します。' },
        { name: '例示する（Few-Shot）', desc: '「Input: A → Output: B」のように、期待する入出力ペアを1〜3個提示すると、抽象的なルール定義よりも遥かに高い精度を得られます。' },
        { name: '段階指示する（Chain of Thought）', desc: '複雑なタスクには「ステップバイステップで考えてください」を追加すると、論理推論精度が大幅に向上します。' },
      ],
    },
    faqs: [
      { question: 'ChatGPTのプロンプトとは何ですか？', answer: 'ChatGPTに対して入力する「指示文」のことです。「メールを書いて」のような短い指示から、ロール設定・背景情報・出力形式を含む詳細な指示まで、すべてプロンプトと呼びます。プロンプトの質によってAIの出力品質が大きく変わるため、効果的な書き方を学ぶことが重要です。' },
      { question: 'ChatGPTで効果的なプロンプトの書き方は？', answer: '(1) ロールを設定する「あなたは○○の専門家です」、(2) 具体的な背景情報を渡す、(3) 出力形式を指定する、(4) 例示する（Few-Shot）、(5) 段階指示する（Chain of Thought）の5つが基本です。詳しくは<a href="/guides/prompt-writing-guide" class="text-sky-600 hover:underline">プロンプトの書き方完全ガイド</a>と<a href="/guides/chatgpt-prompt-techniques" class="text-sky-600 hover:underline">ChatGPTプロンプト術</a>をご覧ください。' },
      { question: 'ChatGPT プロンプトテンプレートはどこで入手できますか？', answer: 'Promptaでは、文章作成・コード生成・要約・アイデア出しなど、業務カテゴリ別に実用プロンプトテンプレートを無料公開しています。コピペで即実践できる形式で整備しています。テンプレート設計のコツは<a href="/guides/prompt-writing-guide" class="text-sky-600 hover:underline">プロンプトの書き方完全ガイド</a>で解説しています。' },
      { question: 'ChatGPTは日本語のプロンプトに対応していますか？', answer: 'はい、ChatGPTは日本語プロンプトに完全対応しています。GPT-4o以降のモデルは、日本語特有の敬語・ビジネス慣習も理解できるため、英語で書く必要はありません。ただし、専門的な技術文書やコード生成のときは英語の方が精度が出やすい場合もあります。' },
      { question: 'ChatGPTのプロンプトは無料で使えますか？', answer: 'Promptaに掲載しているChatGPTプロンプトはすべて無料でコピー・利用可能です。商用利用も自由ですが、生成された結果物の利用条件はOpenAIの利用規約に従ってください。ChatGPT本体の利用は、無料版（GPT-4o mini中心）と有料版（ChatGPT Plus/Pro/Team/Enterprise）が選べます。' },
      { question: 'ChatGPTとClaudeでプロンプトの書き方は違いますか？', answer: '基本テクニック（ロール設定・出力形式指定・Few-Shot）は共通ですが、ChatGPTはシステムプロンプト（カスタム指示）でグローバル設定を、Claudeは<context>や<task>などXMLタグで構造化するスタイルが特に効果的です。長文の文脈理解はClaudeが、創造的ライティングとコード生成はChatGPTがそれぞれ強みを持ちます。' },
      { question: 'GPT-5でプロンプトの書き方は変わりますか？', answer: 'GPT-5は長文理解・推論・マルチモーダル能力が向上していますが、基本テクニックは変わりません。むしろ高性能モデルほど、長すぎるプロンプトより簡潔で明確な指示の方が良い結果を引き出せる傾向があります。「対話で改善していく」アプローチがGPT-5世代でも有効です。' },
      { question: 'ChatGPTプロンプトをチームで共有・管理するには？', answer: '小規模なら .md ファイルでGit管理、規模が大きくなればNotion・Confluence・PromptLayer・LangChain などの専用ツールに移行します。重要なのは「変数化」「メタデータ追加」「バージョン履歴」の3点です。Promptaのような共有プラットフォームを社内・個人で使うのも有効です。' },
    ],
  },
  gemini: {
    seoTitle: 'Geminiプロンプト集｜Google Gemini 2.5活用テンプレートとマルチモーダル指示の書き方',
    seoDescription: 'Google Gemini向けの実用プロンプトを無料公開。マルチモーダル理解（画像・動画・音声）と最大1Mトークン長文対応を活かす指示テンプレート、Nano Banana画像生成、Gemini独自機能の活用法を解説。',
    intro: {
      heading: 'Geminiプロンプトとは？— Google Gemini 2.5を使いこなすための指示文',
      paragraphs: [
        'Geminiプロンプトとは、Google が提供するマルチモーダル AI「Gemini」に与える指示文のことです。テキスト・画像・動画・音声を統合的に扱える点が最大の特徴で、ChatGPTやClaudeと比較しても画像理解とマルチモーダル指示で頭一つ抜けています。',
        '2026年5月時点で主力モデルは Gemini 2.5 Pro / 2.5 Flash / 2.5 Flash Image（通称 Nano Banana）の3系統です。Pro は最大1Mトークンの超長文に対応し、論文・コード・大量資料の分析に圧倒的な強み。Flash は応答速度とコストのバランスがよく、業務の定型タスクで実用度が高い。Flash Image (Nano Banana) は画像編集に特化し、写真加工や合成で Stable Diffusion / Midjourney に並ぶ品質を実現しています。',
        'PromptaではGeminiで使える実用プロンプトを、文章生成・コード生成・画像理解・写真加工などのシーン別に多数公開しています。特に Nano Banana を使った写真加工プロンプト（似合う髪色・パーソナルカラー・背景置換など）はPromptaでツール化して提供しており、コピペで即試せます。',
      ],
    },
    useCases: {
      heading: 'Geminiプロンプトの代表的な活用シーン',
      items: [
        { name: '長文ドキュメント分析', desc: '最大1Mトークン対応を活かし、論文・契約書・技術仕様書をまるごと読ませて要点抽出・比較分析。' },
        { name: 'マルチモーダル指示', desc: '画像・動画・音声を含めて「これを見て○○して」と指示。OCR・図表理解・動画要約も自然言語で完結。' },
        { name: '写真加工（Nano Banana）', desc: '似合う髪色シミュレーション・パーソナルカラー診断・背景置換・写真修復など、Gemini 2.5 Flash Image での画像編集タスク。' },
        { name: 'Google サービス統合', desc: 'Gmail・Docs・Sheets・Drive と統合した業務自動化。Workspace 連携で資料探索や予定調整も自然言語で。' },
        { name: 'コード生成・分析', desc: '長文コードベース全体を読ませてリファクタリング提案・バグ調査・テストケース生成・技術ドキュメント作成。' },
        { name: 'リアルタイム情報取得', desc: 'Google検索と統合された AI Mode / Gemini App から最新情報・ニュース・株価・天気を加味した回答を生成。' },
      ],
    },
    tips: {
      heading: 'Geminiで効果的なプロンプトを書く5つのコツ',
      items: [
        { name: 'マルチモーダル素材を活かす', desc: '画像・PDF・動画・音声を直接添付できるのがGeminiの最大の強み。「この画像/動画を見て○○して」と素材を渡す前提でプロンプトを設計します。' },
        { name: '長文を惜しまず渡す', desc: '最大1Mトークン対応を活用し、関連資料・コードベース・過去の議論をまるごと文脈として渡します。要約せずに渡した方が精度が出やすい場面が多いです。' },
        { name: '構造化を明示する', desc: '「JSON形式で」「Markdown表で」「箇条書きで5つ」など出力形式を指示。Geminiは構造化出力に強く、後工程の自動化と組み合わせやすい。' },
        { name: 'ロール + 目的 + 制約', desc: 'ChatGPT/Claudeと同様、ロール設定（「あなたは○○の専門家」）＋目的（「○○のために」）＋制約（文字数・トーン）の3点セットが効果的。' },
        { name: '画像編集は具体的に指示', desc: 'Nano Banana で写真加工する場合、「自然に」「違和感なく」など曖昧表現を避け、「髪の色だけを暗めのアッシュベージュに変更、髪型・表情・背景は完全保持」のように保持要素を明示します。' },
      ],
    },
    faqs: [
      { question: 'Geminiのプロンプトとは何ですか？', answer: 'Google が提供する AI「Gemini」に対して入力する指示文のことです。テキストだけでなく画像・動画・音声・PDFも一緒に渡せるマルチモーダル指示が可能で、最大1Mトークンの超長文にも対応しています。プロンプトの質によって出力品質が大きく変わるのは他のAIと同じです。' },
      { question: 'Geminiで効果的なプロンプトの書き方は？', answer: '(1) マルチモーダル素材を活かす、(2) 長文を惜しまず渡す、(3) 出力形式を明示する、(4) ロール・目的・制約の3点セット、(5) 画像編集は保持要素を明示する、の5つが基本です。詳しい一般テクニックは<a href="/guides/prompt-writing-guide" class="text-sky-600 hover:underline">プロンプトの書き方完全ガイド</a>で解説しています。' },
      { question: 'Gemini 2.5 Pro / Flash / Flash Image (Nano Banana) の違いは？', answer: '2.5 Pro は最大1Mトークン対応で長文分析・複雑な推論に最強、API コストは高め。2.5 Flash は速度とコストのバランス重視で日常業務に最適、ChatGPT API より安価。2.5 Flash Image（Nano Banana）は画像編集特化モデルで、写真加工・合成タスクが得意。用途に応じて使い分けます。' },
      { question: 'Geminiは日本語のプロンプトに対応していますか？', answer: 'はい、Gemini は日本語に完全対応しています。敬語・ビジネス用語も自然に扱え、ChatGPT・Claudeと同等の日本語品質です。マルチモーダル機能（画像内のテキスト読み取りなど）も日本語OCRに強く、Google翻訳の血統が活きています。' },
      { question: 'GeminiとChatGPT・Claudeの使い分けは？', answer: '画像・動画・音声を含むマルチモーダルタスクと、超長文（書籍・大量資料）の分析はGeminiが最強。創造的ライティングと対話型UIはChatGPTが優位、長文の精緻な要約・分析と倫理的応答はClaudeが優位です。Googleサービスとの統合が必要ならGemini一択になります。' },
      { question: 'Nano Banana 2.1 で写真加工するには？', answer: '元写真と「○○を××に変更、その他要素は完全保持」という保持要素明示プロンプトを組み合わせます。Promptaでは似合う髪色診断・パーソナルカラー診断・背景置換など Nano Banana 2.1 活用ツールを<a href="/tools/hair-color-diagnosis" class="text-sky-600 hover:underline">無料公開中</a>で、コピペ不要で写真をアップロードするだけで試せます。' },
      { question: 'Geminiのプロンプトは無料で使えますか？', answer: 'Promptaに掲載しているGeminiプロンプトはすべて無料でコピー・利用可能です。Gemini本体の利用は、無料版（gemini.google.com）と有料版（Gemini Advanced / AI Pro / Vertex AI API）が選べます。商用利用時の規約はGoogle側の利用規約に従ってください。' },
      { question: 'GeminiのAPIで業務自動化するには？', answer: 'Google AI Studio または Vertex AI 経由で API キーを取得し、プロンプトを JSON で送ります。画像生成の現行モデルは Interactions API の Nano Banana 2.1 です。Promptaでもこの API を使った写真加工ツール（パーソナルカラー診断・似合う髪色診断）を運用しており、プロンプトテンプレートを工夫することで安定した品質を実現しています。' },
    ],
  },
}

// Tool slug to tool lookup
export function getToolBySlug(slug: string): Tool | undefined {
  return TOOLS.find(t => t.slug === slug)
}

export function getToolPageContent(slug: string): ToolPageContent | undefined {
  return TOOL_PAGE_CONTENT[slug]
}

// Category slug to category lookup
export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find(c => c.slug === slug)
}
