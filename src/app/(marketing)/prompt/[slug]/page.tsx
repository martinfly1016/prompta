import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { GUIDES, SITE_CONFIG, getGuidesForTool, getGuidesForCategory } from '@/lib/constants'
import { getPromptBySlug, getPromptSlugs, getRelatedPrompts, getApprovedTagSlugs } from '@/lib/data'
import { PromptGrid } from '@/components/prompt/PromptGrid'
import { PromptViewTracker } from '@/components/prompt/PromptViewTracker'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { generatePromptSchema } from '@/lib/schema'
import { ShareButtons } from '@/components/ui/ShareButtons'
import { EmbedButton } from '@/components/ui/EmbedButton'
import { getPromptParamsConfig } from '@/lib/prompt-params/registry'
import { getVerifiedTools, TOOL_BADGE_META } from '@/lib/verified-tools'
import { PromptInteractive } from '@/components/prompt/PromptInteractive'
import { REVALIDATE_DETAIL_SECONDS } from '@/lib/cache-policy'
import { isPromptIndexable } from '@/lib/seo/indexing-policy'

export const revalidate = REVALIDATE_DETAIL_SECONDS

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  const slugs = await getPromptSlugs()
  return slugs.map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params
  const prompt = await getPromptBySlug(decodeURIComponent(resolvedParams.slug))
  if (!prompt) return {}
  const ogImage = `${SITE_CONFIG.url}/api/og?title=${encodeURIComponent(prompt.title)}${prompt.toolSlug ? `&tool=${prompt.toolSlug}` : ''}${prompt.categoryName ? `&category=${encodeURIComponent(prompt.categoryName)}` : ''}`
  const title = `${prompt.title}【コピペOK】`
  const indexable = isPromptIndexable(prompt.slug)
  return {
    title,
    description: prompt.description,
    alternates: { canonical: `${SITE_CONFIG.url}/prompt/${prompt.slug}` },
    ...(!indexable && { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } }),
    openGraph: {
      title,
      description: prompt.description,
      type: 'article',
      images: [{ url: ogImage, width: 1200, height: 630, alt: prompt.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: prompt.description,
      images: [ogImage],
    },
  }
}

const PROMPT_GUIDE_PINS: Record<string, string[]> = {
  'bl-couple-hug-from-behind': ['hug-prompt-guide'],
  'braid-sidelocks-body-markings': ['braid-prompt-guide'],
  'french-braid-blonde-long-hair': ['braid-prompt-guide'],
  'blue-braided-hair-pink-eyes': ['braid-prompt-guide', 'eye-prompt-guide'],
  'straight-long-black-hair-glossy': ['long-hair-prompt-guide', 'straight-hair-prompt-guide'],
  'wedding-shiromuku-japanese': ['kimono-prompt-guide'],
  'hair-color-natural-simulation': ['hair-color-prompt-guide'],
  'fantasy-swordswoman-confident': ['fantasy-outfit-prompt-guide'],
  'hooded-assassin-leather-armor': ['fantasy-outfit-prompt-guide'],
  'knight-armor-fantasy-0': ['fantasy-outfit-prompt-guide'],
  'knight-armor-fantasy-2': ['fantasy-outfit-prompt-guide'],
  'knight-armor-fantasy-3': ['fantasy-outfit-prompt-guide'],
  'knight-princess-gold-cape': ['fantasy-outfit-prompt-guide'],
  'elf-warrior-braided-hair': ['fantasy-outfit-prompt-guide'],
  'elegant-dress-woman': ['dress-prompt-guide'],
  'formal-evening-gown': ['dress-prompt-guide'],
  'red-cocktail-dress-elegant': ['dress-prompt-guide'],
  'red-cocktail-dress-elegant-4bys': ['dress-prompt-guide'],
  'snow-queen-fantasy-gown': ['dress-prompt-guide', 'fantasy-outfit-prompt-guide'],
  'mermaid-ocean-kingdom-gown': ['dress-prompt-guide', 'fantasy-outfit-prompt-guide'],
  'blue-eyes-slender-digital-portrait': ['eye-prompt-guide'],
  'elegant-short-hair-yellow-eyes': ['eye-prompt-guide'],
  'futuristic-headdress-orange-eyes': ['eye-prompt-guide'],
  'full-body-warrior-stance-rear-view': ['composition-angle-prompt-guide'],
  'aerial-birds-eye-view-square': ['composition-angle-prompt-guide'],
  'id-photo-chatgpt-japan-license': ['id-photo-ai-prompt-guide'],
  'id-photo-asia-2-inch-blue': ['id-photo-ai-prompt-guide'],
  'passport-id-photo-icao-compliant': ['id-photo-ai-prompt-guide'],
  'linkedin-professional-headshot': ['id-photo-ai-prompt-guide'],
  'studio-lighting-portrait-detailed': ['lighting-prompt-guide', 'skin-texture-prompt-guide'],
  'neutral-v-neck-casual-gaze': ['gaze-direction-prompt-guide'],
  'blonde-wavy-hair-portrait-gaze': ['gaze-direction-prompt-guide'],
  'natural-skin-retouching-gentle': ['skin-texture-prompt-guide'],
  'ultra-macro-portrait-photography': ['skin-texture-prompt-guide'],
  'action-figure-box-toy': ['figure-ai-prompt-guide'],
  'miniature-figurine-shelf': ['figure-ai-prompt-guide'],
  'plush-stuffed-toy-cute': ['figure-ai-prompt-guide'],
  'sticker-die-cut-portrait': ['figure-ai-prompt-guide'],
  'studio-lighting-portrait-detailed-tqeu': ['lighting-prompt-guide'],
  'cinematic-lighting-fujifilm-setup': ['lighting-prompt-guide'],
  'dramatic-red-light-blonde-portrait': ['lighting-prompt-guide'],
  'colorful-paint-thoughtful-elderly-man': ['male-character-prompt-guide'],
  'dark-fantasy-tavern-warrior': ['male-character-prompt-guide'],
  'season-winter-outfit-swap': ['christmas-prompt-guide'],
  'elegant-winter-couple-ornate-clothing': ['christmas-prompt-guide'],
  'pose-correct-face-forward': ['controlnet-guide'],
  'ponytail-highlights-sidelocks': ['half-up-hair-prompt-guide'],
  'blonde-bun-hairstyle-casual-bar': ['half-up-hair-prompt-guide'],
  'business-suit-woman-8s35': ['clothing-prompt-guide'],
  'uniform-medical-doctor': ['suit-lab-coat-prompt-guide'],
  'uniform-medical-doctor-white-coat': ['suit-lab-coat-prompt-guide'],
  'remove-mole-natural-keep': ['mole-freckles-prompt-guide'],
  'bl-couple-rooftop-sunset': ['rooftop-prompt-guide'],
  'chalk-blackboard-sketch': ['blackboard-prompt-guide'],
  'height-diff-hetero-couple-classic': ['height-difference-pair-prompt'],
  'bodytype-diff-bodybuilder-female-slim-male-extreme': ['body-size-difference-prompt-guide', 'muscular-prompt-guide'],
}

function isDoctorLabCoatPrompt(slug: string): boolean {
  return slug === 'uniform-medical-doctor'
    || slug === 'uniform-medical-doctor-white-coat'
    || slug.includes('medical-doctor')
    || slug.includes('lab-coat')
}

export default async function PromptDetailPage({ params }: Props) {
  const resolvedParams = await params
  const slug = decodeURIComponent(resolvedParams.slug)
  const prompt = await getPromptBySlug(slug)
  if (!prompt) notFound()

  const [related, approvedTagSlugs] = await Promise.all([
    getRelatedPrompts(prompt, 4),
    getApprovedTagSlugs(),
  ])
  const approvedSet = new Set(approvedTagSlugs)

  // Show "Try in ChatGPT" button only for text-based AI tools (not image generators)
  const IMAGE_TOOLS = new Set(['stable-diffusion', 'midjourney', 'dall-e'])
  const isTextPrompt = prompt.toolSlug ? !IMAGE_TOOLS.has(prompt.toolSlug) : false
  // photo-edit prompts (Gemini-based image editing) get a "Try in Gemini" button
  const isPhotoEdit = prompt.categorySlug === 'photo-edit' && prompt.toolSlug === 'gemini'

  // Optional interactive parameter panel (registry-driven, slug-keyed)
  const paramsConfig = getPromptParamsConfig(prompt.slug)

  // Find relevant guides based on the prompt's tool and category
  const toolGuides = prompt.toolSlug ? getGuidesForTool(prompt.toolSlug) : []
  const categoryGuides = prompt.categorySlug ? getGuidesForCategory(prompt.categorySlug) : []
  const pinnedGuides = (PROMPT_GUIDE_PINS[prompt.slug] ?? [])
    .map(guideSlug => GUIDES.find(g => g.slug === guideSlug))
    .filter((g): g is (typeof GUIDES)[number] => Boolean(g))
  const relevantGuides = [...new Map([...pinnedGuides, ...toolGuides, ...categoryGuides].map(g => [g.slug, g])).values()].slice(0, 3)

  const schema = generatePromptSchema(
    { id: prompt.slug, title: prompt.title, description: prompt.description, content: prompt.content, category: prompt.categoryName ? { name: prompt.categoryName } : undefined, createdAt: prompt.createdAt, updatedAt: prompt.updatedAt },
    { baseUrl: SITE_CONFIG.url, siteName: SITE_CONFIG.nameEn },
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PromptViewTracker
        promptId={prompt.id}
        slug={prompt.slug}
        category={prompt.categorySlug}
        tool={prompt.toolSlug}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[
          ...(prompt.toolSlug ? [{ name: prompt.toolName!, href: `/tools/${prompt.toolSlug}` }] : []),
          ...(prompt.categorySlug ? [{ name: prompt.categoryName, href: `/prompts/${prompt.categorySlug}` }] : []),
          { name: prompt.title.slice(0, 30), href: `/prompt/${prompt.slug}` },
        ]} />
      </div>

      <article className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {prompt.toolName && (
                <Link href={`/tools/${prompt.toolSlug}`} className="inline-flex items-center gap-1.5 px-3 py-1 text-sm font-medium text-white rounded-md" style={{ backgroundColor: prompt.toolColor || '#6b7280' }}>
                  {prompt.toolIcon} {prompt.toolName}
                </Link>
              )}
              {prompt.categoryName && (
                <Link href={`/prompts/${prompt.categorySlug}`} className="inline-flex items-center gap-1 px-3 py-1 text-sm font-medium bg-sky-50 text-sky-700 rounded-md hover:bg-sky-100 transition-colors">
                  {prompt.categoryIcon} {prompt.categoryName}
                </Link>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">{prompt.title}</h1>
            <p className="text-gray-600 leading-relaxed">{prompt.description}</p>
            {isDoctorLabCoatPrompt(prompt.slug) && (
              <p className="mt-4 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-gray-800">
                白衣のパーツと英語の書き方は{' '}
                <Link href="/guides/suit-lab-coat-prompt-guide#hakui" className="font-semibold text-sky-700 hover:underline">
                  詳しい書き方ガイド
                </Link>
                にまとめています。
              </p>
            )}
            {(() => {
              const verified = getVerifiedTools(prompt.slug)
              if (verified.length === 0) return null
              return (
                <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-100 px-3 py-2">
                  <span className="text-sm font-medium text-emerald-800">
                    🎨 動作確認済み:
                  </span>
                  {verified.map((toolSlug) => {
                    const meta = TOOL_BADGE_META[toolSlug]
                    return (
                      <Link
                        key={toolSlug}
                        href={meta.href}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium bg-white text-emerald-700 border border-emerald-200 rounded-full hover:bg-emerald-100 hover:border-emerald-300 transition-colors"
                      >
                        <span>{meta.icon}</span>
                        <span>{meta.label}</span>
                      </Link>
                    )
                  })}
                  <span className="text-xs text-emerald-600 ml-1">
                    どのツールにコピペしても OK
                  </span>
                </div>
              )
            })()}
            <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                {prompt.viewCount.toLocaleString()} 閲覧
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                {prompt.copyCount.toLocaleString()} コピー
              </span>
              <time className="text-gray-400">{new Date(prompt.updatedAt).toLocaleDateString('ja-JP')}</time>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <ShareButtons url={`${SITE_CONFIG.url}/prompt/${prompt.slug}`} title={prompt.title} />
              <EmbedButton slug={prompt.slug} baseUrl={SITE_CONFIG.url} />
            </div>
          </header>

          {/* Before / After 効果サンプル */}
          {prompt.sampleBeforeUrl && prompt.sampleAfterUrl && (
            <section className="mb-8">
              <h2 className="text-lg font-bold text-gray-900 mb-3">効果サンプル（Before / After）</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <figure className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
                  <Image
                    src={prompt.sampleBeforeUrl}
                    alt={`${prompt.title} — Before`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                  <figcaption className="absolute top-2 left-2 px-2 py-1 text-xs font-medium bg-white/90 text-gray-900 rounded">Before</figcaption>
                </figure>
                <figure className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
                  <Image
                    src={prompt.sampleAfterUrl}
                    alt={`${prompt.title} — After`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <figcaption className="absolute top-2 left-2 px-2 py-1 text-xs font-medium bg-sky-500 text-white rounded">After</figcaption>
                </figure>
              </div>
              <p className="mt-2 text-xs text-gray-500">Gemini 2.5 Flash Image で生成したサンプル。実際の出力はソース写真と指示文の組み合わせで変わります。</p>
            </section>
          )}

          {/* Images */}
          {prompt.images.length > 0 && (
            <section className="mb-8">
              <div className={`grid gap-4 ${prompt.images.length === 1 ? 'grid-cols-1 max-w-lg' : 'grid-cols-1 sm:grid-cols-2'}`}>
                {prompt.images.map((img, i) => (
                  <div key={i} className="relative overflow-hidden rounded-xl bg-gray-100">
                    <Image
                      src={img.url}
                      alt={img.alt || prompt.title}
                      width={img.width ?? 1024}
                      height={img.height ?? 1024}
                      sizes={prompt.images.length === 1 ? '(max-width: 640px) 100vw, 512px' : '(max-width: 640px) 100vw, 50vw'}
                      className="w-full h-auto object-cover"
                      priority={i === 0 && !prompt.sampleBeforeUrl}
                      loading={i === 0 ? undefined : 'lazy'}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Prompt Content + Customize panel + In-site execution
              (PromptInteractive lifts state up so customized content
              flows into PromptExecutor + out-bound ChatGPT/Gemini buttons) */}
          <PromptInteractive
            prompt={{
              id: prompt.id,
              slug: prompt.slug,
              title: prompt.title,
              content: prompt.content,
              categorySlug: prompt.categorySlug,
              toolSlug: prompt.toolSlug,
            }}
            paramsConfig={paramsConfig}
            isTextPrompt={isTextPrompt}
            isPhotoEdit={isPhotoEdit}
          />

          {/* Usage */}
          <section className="mb-8 p-6 bg-sky-50 rounded-xl">
            <h2 className="text-lg font-bold text-gray-900 mb-4">使い方</h2>
            <ol className="space-y-3 text-sm text-gray-700">
              {(isTextPrompt
                ? [
                    '「ChatGPTで試す」ボタンを押すと、ChatGPTが自動で開き入力欄にプロンプトが貼り付けられます。',
                    'または「プロンプトをコピー」ボタンで内容をコピーし、お好みのAIツールに貼り付けてください。',
                    '必要に応じて、{ }で囲まれた部分を自分の内容に置き換えてください。',
                    '送信して結果を確認します。',
                  ]
                : [
                    '上のプロンプトをコピーボタンでコピーします。',
                    `${prompt.toolName ?? 'AIツール'}を開き、プロンプト入力欄に貼り付けます。`,
                    '必要に応じて、{ }で囲まれた部分を自分の内容に置き換えてください。',
                    '生成を実行して結果を確認します。',
                  ]
              ).map((text, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex items-center justify-center w-6 h-6 bg-sky-600 text-white text-xs font-bold rounded-full shrink-0">{i + 1}</span>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Tags */}
          {prompt.tags.length > 0 && (
            <section className="mb-8">
              <h2 className="text-lg font-bold text-gray-900 mb-3">タグ</h2>
              <div className="flex flex-wrap gap-2">
                {prompt.tags.map(tag =>
                  approvedSet.has(tag) ? (
                    <Link key={tag} href={`/tag/${encodeURIComponent(tag)}`} className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-sky-50 hover:text-sky-700 transition-colors">
                      # {tag}
                    </Link>
                  ) : (
                    <span key={tag} className="px-3 py-1.5 text-sm bg-gray-50 text-gray-400 rounded-lg">
                      # {tag}
                    </span>
                  )
                )}
              </div>
            </section>
          )}

          {/* Related Guides */}
          {relevantGuides.length > 0 && (
            <section className="mb-8 p-6 bg-amber-50 rounded-xl">
              <h2 className="text-lg font-bold text-gray-900 mb-3">関連ガイド</h2>
              <div className="space-y-2">
                {relevantGuides.map(guide => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
                    className="flex items-start gap-3 p-3 bg-white rounded-lg border border-amber-100 hover:border-sky-300 hover:shadow-sm transition-all"
                  >
                    <span className="text-sky-500 mt-0.5 shrink-0">📖</span>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">{guide.title}</h3>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{guide.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">関連プロンプト</h2>
            <PromptGrid prompts={related} />
          </div>
        </section>
      )}
    </>
  )
}
