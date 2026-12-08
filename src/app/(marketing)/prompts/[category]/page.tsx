import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_CONFIG, getGuidesForCategory, CATEGORY_INTROS, CATEGORY_SEO_OVERRIDES } from '@/lib/constants'
import { getCategoryBySlug, getCategorySlugs, getPromptsByCategoryPaginated, getTools, getCategories, getPopularTagsByCategory } from '@/lib/data'
import { PromptGrid } from '@/components/prompt/PromptGrid'
import Pagination from '@/components/Pagination'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { generateCollectionPageSchema, generateFaqSchema } from '@/lib/schema'
import { REVALIDATE_LIST_SECONDS } from '@/lib/cache-policy'

const IMAGE_CATEGORIES = new Set(['hairstyle', 'clothing', 'cosplay', 'anime', 'color', 'costume', 'body-type', 'camera'])

/** Hide school-uniform chips on category pages without deleting the tags. */
const POPULAR_TAG_DISPLAY_DENYLIST = new Set(['セーラー服', '制服', '学生服', '女子高生', 'JK'])

export const revalidate = REVALIDATE_LIST_SECONDS

export async function generateStaticParams() {
  const slugs = await getCategorySlugs()
  return slugs.map(category => ({ category }))
}

export async function categoryMetadata(categorySlug: string, page: number): Promise<Metadata> {
  const cat = await getCategoryBySlug(categorySlug)
  if (!cat) return {}
  const suffix = page > 1 ? ` — ページ${page}` : ''
  const { total } = await getPromptsByCategoryPaginated(categorySlug, page)
  const countLabel = page === 1 && total > 0 ? `${total}選` : ''
  const isImage = IMAGE_CATEGORIES.has(cat.slug)
  const toolList = isImage ? 'Stable Diffusion・Midjourney・DALL-E' : 'ChatGPT・Claude・Gemini'
  const nameEnPart = cat.nameEn ? `${cat.nameEn} ` : ''
  const override = CATEGORY_SEO_OVERRIDES[cat.slug]
  const defaultTitle = page === 1
    ? `${cat.name}プロンプト集【無料・コピペOK】${countLabel} — ${nameEnPart}AIプロンプト`
    : `${cat.name}プロンプト集 — ${nameEnPart}AIプロンプト${suffix}`
  const title = override?.seoTitle
    ? `${override.seoTitle}${suffix}`
    : defaultTitle
  const defaultDescription = `そのままコピーして使える${cat.name}プロンプト${countLabel}。${toolList}対応。${(cat.description ?? '').slice(0, 80)}`.slice(0, 158)
  const description = page === 1 && override?.seoDescription
    ? override.seoDescription
    : defaultDescription
  const ogImage = `${SITE_CONFIG.url}/api/og?title=${encodeURIComponent(`${cat.name}プロンプト集`)}&category=${encodeURIComponent(cat.name)}&type=category`
  return {
    title,
    description,
    alternates: { canonical: `${SITE_CONFIG.url}/prompts/${cat.slug}` },
    robots: page > 1 ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
  }
}

export async function generateMetadata({ params }: { params: { category: string } }): Promise<Metadata> {
  return categoryMetadata(params.category, 1)
}

export async function CategoryListing({ category: categorySlug, page }: { category: string; page: number }) {
  const [category, { prompts, total, totalPages }, tools, allCategories, popularTags] = await Promise.all([
    getCategoryBySlug(categorySlug),
    getPromptsByCategoryPaginated(categorySlug, page),
    getTools(),
    getCategories(),
    getPopularTagsByCategory(categorySlug, 8),
  ])
  if (!category) notFound()
  if (page > Math.max(totalPages, 1)) notFound()

  const categoryTools = tools.filter(tool => prompts.some(p => p.toolSlug === tool.slug))
  const seoOverride = CATEGORY_SEO_OVERRIDES[category.slug]
  const h1Text = seoOverride?.seoH1 ?? `${category.name}プロンプト集`
  const leadText = seoOverride?.seoLead ?? category.description
  const visiblePopularTags = popularTags
    .filter(tag => !POPULAR_TAG_DISPLAY_DENYLIST.has(tag.name) && !POPULAR_TAG_DISPLAY_DENYLIST.has(tag.slug))
    .slice(0, 6)
  const schema = generateCollectionPageSchema(`${category.name}プロンプト集`, leadText, `${SITE_CONFIG.url}/prompts/${category.slug}`, total)
  const categoryIntro = CATEGORY_INTROS[category.slug]
  const faqSchema = categoryIntro?.faqs?.length ? generateFaqSchema(categoryIntro.faqs) : null

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: '全プロンプト', href: '/prompts' }, { name: category.name, href: `/prompts/${category.slug}` }]} />
      </div>

      <section className="bg-gradient-to-b from-gray-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{category.icon}</span>
              <h1 className="text-3xl font-bold text-gray-900">{h1Text}</h1>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">{leadText}</p>
            {category.slug === 'body-type' && (
              <p className="text-sm text-gray-700 mb-4">
                筋肉質・マッチョの段階と部位タグは{' '}
                <Link href="/guides/muscular-prompt-guide" className="text-sky-600 hover:underline">
                  筋肉質・マッチョプロンプト
                </Link>
                に分けています。このページはスレンダー、大柄、男性の体型、小柄の作例です。男性キャラの体型・髪型・服装は{' '}
                <Link href="/guides/male-character-prompt-guide" className="text-sky-600 hover:underline">
                  男性キャラのプロンプト一覧
                </Link>
                です。マッチョ・大柄・胸筋・太めの英語は{' '}
                <Link href="/guides/male-body-type-prompt-guide" className="text-sky-600 hover:underline">
                  男性の体型プロンプト
                </Link>
                に分けています。
              </p>
            )}
            {category.slug === 'clothing' && (
              <p className="text-sm text-gray-700 mb-4">
                服装タグの一覧と書き方は{' '}
                <Link href="/guides/clothing-prompt-guide" className="text-sky-600 hover:underline">
                  服装プロンプト一覧
                </Link>
                です。普段着やカジュアルコーデは{' '}
                <Link href="/guides/casual-outfit-prompt-guide" className="text-sky-600 hover:underline">
                  私服・カジュアルのプロンプト
                </Link>
                です。
              </p>
            )}
            {category.slug === 'camera' && (
              <p className="text-sm text-gray-700 mb-4">
                正面・斜め・全身など他の構図は{' '}
                <Link href="/guides/composition-angle-prompt-guide" className="text-sky-600 hover:underline">
                  構図・アングルのプロンプト一覧
                </Link>
                にまとめています。
              </p>
            )}
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 bg-sky-50 text-sky-700 text-sm font-medium rounded-full">{total} プロンプト</span>
              {categoryTools.map(tool => (
                <Link key={tool.slug} href={`/tools/${tool.slug}`} className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-full hover:bg-sky-50 hover:text-sky-700 transition-colors">
                  {tool.icon} {tool.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PromptGrid prompts={prompts} />
          <Pagination currentPage={page} totalPages={totalPages} basePath={`/prompts/${category.slug}`} />
        </div>
      </section>

      {CATEGORY_INTROS[category.slug] && (
        <section className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{category.name}プロンプトとは？</h2>
            {category.slug === 'clothing' && (
              <p className="text-gray-700 leading-relaxed mb-4">
                服装タグの一覧と書き方は{' '}
                <Link href="/guides/clothing-prompt-guide" className="text-sky-600 hover:underline">
                  服装プロンプト一覧
                </Link>
                です。普段着の組み合わせは{' '}
                <Link href="/guides/casual-outfit-prompt-guide" className="text-sky-600 hover:underline">
                  私服・カジュアルのプロンプト
                </Link>
                です。
              </p>
            )}
            <p className="text-gray-700 leading-relaxed whitespace-pre-line mb-8">
              {CATEGORY_INTROS[category.slug].intro}
            </p>

            <h3 className="text-lg font-bold text-gray-900 mb-3">主な使用シーン</h3>
            <ul className="space-y-2 text-gray-700 mb-8">
              {CATEGORY_INTROS[category.slug].useCases.map((uc, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-sky-500 mt-1">▸</span>
                  <span>{uc}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-gray-900 mb-3">組み合わせテクニック</h3>
            <ul className="space-y-2 text-gray-700">
              {CATEGORY_INTROS[category.slug].tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-sky-500 mt-1">▸</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            {categoryIntro?.faqs?.length ? (
              <>
                <h3 className="text-lg font-bold text-gray-900 mb-3 mt-10">よくある質問</h3>
                <div className="space-y-3">
                  {categoryIntro.faqs.map((f, i) => (
                    <details key={i} className="group bg-gray-50 rounded-xl border border-gray-200 open:border-sky-300 open:bg-sky-50/30">
                      <summary className="cursor-pointer p-4 font-semibold text-sm sm:text-base text-gray-900 group-open:text-sky-700 list-none flex items-start justify-between gap-2">
                        <span>{f.question}</span>
                        <span className="text-sky-600 text-xl leading-none shrink-0 group-open:rotate-45 transition-transform">+</span>
                      </summary>
                      <div
                        className="px-4 pb-4 text-sm text-gray-700 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: f.answer }}
                      />
                    </details>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </section>
      )}

      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">{category.name}プロンプトのコツ</h2>
          <ul className="space-y-2 text-gray-600">
            {IMAGE_CATEGORIES.has(category.slug) ? (
              <>
                <li className="flex items-start gap-2"><span className="text-sky-500 mt-1">•</span><span>具体的な描写を含める（色、質感、スタイルなど）</span></li>
                <li className="flex items-start gap-2"><span className="text-sky-500 mt-1">•</span><span>品質タグ（masterpiece, best quality）を追加して品質を向上</span></li>
                <li className="flex items-start gap-2"><span className="text-sky-500 mt-1">•</span><span>ネガティブプロンプトを活用して不要な要素を除外</span></li>
                <li className="flex items-start gap-2"><span className="text-sky-500 mt-1">•</span><span>重み付け（例: (keyword:1.3)）で特定の要素を強調</span></li>
              </>
            ) : (
              <>
                <li className="flex items-start gap-2"><span className="text-sky-500 mt-1">•</span><span>明確な指示を含める（役割設定、出力形式、制約条件など）</span></li>
                <li className="flex items-start gap-2"><span className="text-sky-500 mt-1">•</span><span>具体的な例を提供して、期待する回答の方向性を示す</span></li>
                <li className="flex items-start gap-2"><span className="text-sky-500 mt-1">•</span><span>ステップバイステップで考えるよう指示して、論理的な回答を引き出す</span></li>
                <li className="flex items-start gap-2"><span className="text-sky-500 mt-1">•</span><span>出力の長さや形式を指定して、目的に合った回答を得る</span></li>
              </>
            )}
          </ul>
          {(() => {
            const categoryGuides = getGuidesForCategory(category.slug)
            return categoryGuides.length > 0 ? (
              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-sm font-semibold text-gray-700 mb-2">さらに詳しく学ぶ</p>
                {categoryGuides.slice(0, 2).map(guide => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
                    className="flex items-center gap-2 text-sm text-sky-600 hover:text-sky-700 mt-1.5"
                  >
                    <span>📖</span> {guide.title}
                  </Link>
                ))}
              </div>
            ) : null
          })()}
        </div>
      </section>

      {visiblePopularTags.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">人気タグで絞り込む</h2>
            <p className="text-sm text-gray-500 mb-6">{category.name}プロンプトの中から、よく使われるテーマ別に絞り込めます。</p>
            <div className="flex flex-wrap gap-2">
              {visiblePopularTags.map(tag => (
                <Link
                  key={tag.slug}
                  href={`/tag/${encodeURIComponent(tag.slug)}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-50 text-sky-700 text-sm font-medium rounded-full border border-sky-200 hover:bg-sky-100 hover:border-sky-300 transition-colors"
                >
                  <span>#</span>
                  <span>{tag.name}</span>
                  <span className="text-xs text-sky-500">{tag.promptCount}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連カテゴリ</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {allCategories.filter(c => c.slug !== category.slug).slice(0, 4).map(cat => (
              <Link key={cat.slug} href={`/prompts/${cat.slug}`} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-sky-300 hover:shadow-md transition-all">
                <span className="text-2xl">{cat.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm text-gray-900">{cat.name}</h3>
                  <p className="text-xs text-gray-500">{cat.nameEn}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  return <CategoryListing category={params.category} page={1} />
}
