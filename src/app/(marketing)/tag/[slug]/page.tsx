import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/constants'
import { getPromptsByTagPaginated, getApprovedTagSlugs, getTagBySlug, getPrimaryCategoryForTag, getPopularTagsByCategory } from '@/lib/data'
import { PromptGrid } from '@/components/prompt/PromptGrid'
import Pagination from '@/components/Pagination'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { generateCollectionPageSchema, generateBreadcrumbSchema } from '@/lib/schema'
import { notFound } from 'next/navigation'
import { REVALIDATE_LIST_SECONDS } from '@/lib/cache-policy'
import { isTagIndexable } from '@/lib/seo/indexing-policy'

export const revalidate = REVALIDATE_LIST_SECONDS

// Tag-level guide override — checked before the category fallback. Use when a
// specific tag has a more precisely-matched guide than its parent category's
// default (e.g. 身長差/体格差 → dedicated pair-prompt guide, not the broader
// body-type guide that absorbs every body-related query).
const TAG_TO_GUIDE: Record<string, { slug: string; title: string }> = {
  '身長差': { slug: 'height-difference-pair-prompt', title: '身長差プロンプトのやり方・作り方完全ガイド' },
  '身長': { slug: 'height-prompt-guide', title: '身長のプロンプト｜cm指定・高身長・低身長の英語【コピペ】' },
  '体格差': { slug: 'body-size-difference-prompt-guide', title: '体格差プロンプト集｜英語タグと筋肉量・肩幅【コピペOK】' },
  'BL': { slug: 'bl-composition-prompt-guide', title: 'BL カップル構図のAIプロンプト完全ガイド' },
  'BL ポーズ': { slug: 'bl-pose-collection-guide', title: 'BL ポーズ集｜AIで再現する男性 2 人の定番 30 ポーズ完全ガイド' },
  '二人構図': { slug: 'two-person-composition-prompt-guide', title: 'カップルポーズ・二人構図のAIプロンプト完全ガイド' },
  'カップル': { slug: 'two-person-composition-prompt-guide', title: 'カップルポーズ・二人構図のAIプロンプト完全ガイド' },
  '壁ドン': { slug: 'kabedon-prompt-guide', title: '壁ドンプロンプト｜身長差・視点別の英語呪文【コピペOK】' },
  'キス': { slug: 'kiss-prompt-guide', title: 'キスプロンプト集｜キス顔・頬キス・キス待ちの英語呪文【コピペOK】' },
  'ハグ': { slug: 'hug-prompt-guide', title: '抱きつく・抱き合うプロンプト｜ハグ・密着の英語【コピペ】' },
  'バックハグ': { slug: 'hug-prompt-guide', title: '抱きつく・抱き合うプロンプト｜ハグ・密着の英語【コピペ】' },
  '抱き合う': { slug: 'hug-prompt-guide', title: '抱きつく・抱き合うプロンプト｜ハグ・密着の英語【コピペ】' },
  '後ろから抱きつく': { slug: 'hug-prompt-guide', title: '抱きつく・抱き合うプロンプト｜ハグ・密着の英語【コピペ】' },
  '暗い': { slug: 'dark-room-prompt-guide', title: '暗い部屋プロンプト｜薄暗い室内・夜の照明の英語呪文【コピペOK】' },
  '低身長': { slug: 'short-height-petite-prompt', title: '低身長・小柄プロンプト｜大人の小柄キャラの英語呪文【コピペOK】' },
  '小柄': { slug: 'short-height-petite-prompt', title: '低身長・小柄プロンプト｜大人の小柄キャラの英語呪文【コピペOK】' },
  'お姫様抱っこ': { slug: 'princess-carry-prompt-guide', title: 'お姫様抱っこのプロンプト｜英語と抱っこの種類【コピペOK】' },
  'ぽっちゃり': { slug: 'plump-body-prompt-guide', title: 'ぽっちゃりプロンプト｜ふくよか体型の英語呪文【コピペOK】' },
  '見上げる': { slug: 'two-person-composition-prompt-guide', title: '二人構図プロンプト完全ガイド｜見上げる構図' },
  'ローアングル': { slug: 'low-angle-prompt-guide', title: '下からのアングルプロンプト【コピペOK】' },
  'カメラアングル': { slug: 'composition-angle-prompt-guide', title: '構図・アングル・顔の向きプロンプト｜横顔・斜め45度【コピペOK】' },
  '俯瞰': { slug: 'high-angle-prompt-guide', title: '見下ろす構図・俯瞰プロンプト｜上からのアングル【コピペOK】' },
  '金髪': { slug: 'blonde-hair-prompt-guide', title: '金髪のプロンプト｜英語 blonde hair・プラチナ・アッシュ【コピペ】' },
  'ブロンド': { slug: 'blonde-hair-prompt-guide', title: '金髪のプロンプト｜英語 blonde hair・プラチナ・アッシュ【コピペ】' },
  '黒髪': { slug: 'black-hair-prompt-guide', title: '黒髪のプロンプト一覧｜黒髪ロング・ボブ・マッシュ' },
  '赤髪': { slug: 'hair-color-prompt-guide', title: '髪色のプロンプト一覧｜英語・グラデーション・2色【コピペ】' },
  '銀髪': { slug: 'hair-color-prompt-guide', title: '髪色のプロンプト一覧｜英語・グラデーション・2色【コピペ】' },
  'ハーフアップ': { slug: 'half-up-hair-prompt-guide', title: 'ハーフアップのプロンプト｜英語・お団子【コピペOK】' },
  'お団子': { slug: 'half-up-hair-prompt-guide', title: 'ハーフアップのプロンプト｜英語・お団子【コピペOK】' },
  'マルチカラー': { slug: 'hair-color-prompt-guide', title: '髪色のプロンプト一覧｜英語・グラデーション・2色【コピペ】' },
  '背景': { slug: 'background-prompt-guide', title: '背景プロンプト一覧【場所別・コピペOK】' },
  '表情変更': { slug: 'stable-diffusion-expression-prompt', title: '表情プロンプト一覧｜目・口・眉と照れ・驚きの英語【コピペOK】' },
  'ネックレス': { slug: 'necklace-prompt-guide', title: 'ネックレスのプロンプト一覧｜種類・素材・モチーフ' },
  'ジュエリー': { slug: 'accessory-prompt-guide', title: 'アクセサリーのプロンプト一覧｜イヤリング・指輪・髪飾り' },
  'アクセサリー': { slug: 'accessory-prompt-guide', title: 'アクセサリーのプロンプト一覧｜イヤリング・指輪・髪飾り' },
  'スーツ': { slug: 'suit-prompt-guide', title: 'スーツのプロンプト｜男性・女性の英語と種類一覧【コピペ】' },
  'ビジネススーツ': { slug: 'suit-prompt-guide', title: 'スーツのプロンプト｜男性・女性の英語と種類一覧【コピペ】' },
  '線画': { slug: 'line-art-prompt-guide', title: '線画のプロンプト一覧｜太い線と細い線' },
  '水彩': { slug: 'watercolor-prompt-guide', title: '水彩のプロンプト一覧｜透明水彩とにじみ' },
  '厚塗り': { slug: 'thick-paint-prompt-guide', title: '厚塗りのプロンプト｜英語タグと塗りの例【コピペOK】' },
  '画風': { slug: 'art-style-prompt-guide', title: '画風プロンプト一覧｜アニメ・リアル・漫画の画風指定【コピペ】' },
  '油絵': { slug: 'art-style-prompt-guide', title: '画風プロンプト一覧｜アニメ・リアル・漫画の画風指定【コピペ】' },
  'ドット絵': { slug: 'pixel-art-prompt-guide', title: 'ドット絵のプロンプト｜スプライトとタイル' },
  'ロングヘア': { slug: 'long-hair-prompt-guide', title: 'ロングヘアのプロンプト｜英語 long hair・超ロング・種類【コピペ】' },
  'ストレート': { slug: 'long-hair-prompt-guide', title: 'ロングヘアのプロンプト｜英語 long hair・超ロング・種類【コピペ】' },
  'ストレートヘア': { slug: 'long-hair-prompt-guide', title: 'ロングヘアのプロンプト｜英語 long hair・超ロング・種類【コピペ】' },
  '黒髪ロング': { slug: 'long-hair-prompt-guide', title: 'ロングヘアのプロンプト｜英語 long hair・超ロング・種類【コピペ】' },
  '編み込み': { slug: 'braid-prompt-guide', title: '三つ編み・編み込みプロンプト｜英語 braid・おさげの一覧【コピペ】' },
  '三つ編み': { slug: 'braid-prompt-guide', title: '三つ編み・編み込みプロンプト｜英語 braid・おさげの一覧【コピペ】' },
  'おさげ': { slug: 'braid-prompt-guide', title: '三つ編み・編み込みプロンプト｜英語 braid・おさげの一覧【コピペ】' },
  '前髪': { slug: 'bangs-prompt-guide', title: '前髪プロンプト一覧｜ぱっつん・分け目の英語呪文【コピペOK】' },
  'ぱっつん': { slug: 'bangs-prompt-guide', title: '前髪プロンプト一覧｜ぱっつん・分け目の英語呪文【コピペOK】' },
  '姫カット': { slug: 'bangs-prompt-guide', title: '前髪プロンプト一覧｜ぱっつん・分け目の英語呪文【コピペOK】' },
  '着物': { slug: 'kimono-prompt-guide', title: '着物・浴衣のプロンプト｜振袖・袴・白無垢の英語【コピペOK】' },
  '白無垢': { slug: 'kimono-prompt-guide', title: '着物・浴衣のプロンプト｜振袖・袴・白無垢の英語【コピペOK】' },
  '浴衣': { slug: 'kimono-prompt-guide', title: '着物・浴衣のプロンプト｜振袖・袴・白無垢の英語【コピペOK】' },
  '和服': { slug: 'kimono-prompt-guide', title: '着物・浴衣のプロンプト｜振袖・袴・白無垢の英語【コピペOK】' },
  '和装': { slug: 'kimono-prompt-guide', title: '着物・浴衣のプロンプト｜振袖・袴・白無垢の英語【コピペOK】' },
  '袴': { slug: 'kimono-prompt-guide', title: '着物・浴衣のプロンプト｜振袖・袴・白無垢の英語【コピペOK】' },
  '振袖': { slug: 'kimono-prompt-guide', title: '着物・浴衣のプロンプト｜振袖・袴・白無垢の英語【コピペOK】' },
  'ファンタジー衣装': { slug: 'fantasy-outfit-prompt-guide', title: 'ファンタジー衣装プロンプト｜騎士・魔法使いの呪文【コピペOK】' },
  '鎧': { slug: 'armor-knight-prompt-guide', title: '鎧のプロンプト｜騎士・甲冑・鎧武者の英語' },
  '甲冑': { slug: 'armor-knight-prompt-guide', title: '鎧のプロンプト｜騎士・甲冑・鎧武者の英語' },
  '兜': { slug: 'armor-knight-prompt-guide', title: '鎧のプロンプト｜騎士・甲冑・鎧武者の英語' },
  '魔法使い': { slug: 'fantasy-outfit-prompt-guide', title: 'ファンタジー衣装プロンプト｜騎士・魔法使いの呪文【コピペOK】' },
  'マント': { slug: 'robe-cape-prompt-guide', title: 'マントのプロンプト｜英語 cape・cloak・ローブの違い【コピペ】' },
  'ローブ': { slug: 'robe-cape-prompt-guide', title: 'マントのプロンプト｜英語 cape・cloak・ローブの違い【コピペ】' },
  'ケープ': { slug: 'robe-cape-prompt-guide', title: 'マントのプロンプト｜英語 cape・cloak・ローブの違い【コピペ】' },
  'ファンタジーキャラ': { slug: 'fantasy-outfit-prompt-guide', title: 'ファンタジー衣装プロンプト｜騎士・魔法使いの呪文【コピペOK】' },
  '全身': { slug: 'composition-angle-prompt-guide', title: '構図・アングル・顔の向きプロンプト｜横顔・斜め45度【コピペOK】' },
  '構図': { slug: 'composition-angle-prompt-guide', title: '構図・アングル・顔の向きプロンプト｜横顔・斜め45度【コピペOK】' },
  'アングル': { slug: 'composition-angle-prompt-guide', title: '構図・アングル・顔の向きプロンプト｜横顔・斜め45度【コピペOK】' },
  '後ろ姿': { slug: 'back-view-prompt-guide', title: '後ろ姿・振り返るのプロンプト｜英語 looking back【コピペ】' },
  '振り返り': { slug: 'back-view-prompt-guide', title: '後ろ姿・振り返るのプロンプト｜英語 looking back【コピペ】' },
  '振り向き': { slug: 'back-view-prompt-guide', title: '後ろ姿・振り返るのプロンプト｜英語 looking back【コピペ】' },
  '横顔': { slug: 'composition-angle-prompt-guide', title: '構図・アングル・顔の向きプロンプト｜横顔・斜め45度【コピペOK】' },
  '年賀状': { slug: 'new-year-card-ai-prompt-guide', title: '年賀状プロンプト2027｜Gemini・ChatGPT・未年【コピペ】' },
  'お正月': { slug: 'new-year-card-ai-prompt-guide', title: '年賀状プロンプト2027｜Gemini・ChatGPT・未年【コピペ】' },
  '正月': { slug: 'new-year-card-ai-prompt-guide', title: '年賀状プロンプト2027｜Gemini・ChatGPT・未年【コピペ】' },
  'ドレス': { slug: 'dress-prompt-guide', title: 'ドレスプロンプト｜種類・色・丈の英語呪文一覧【コピペOK】' },
  'ウェディングドレス': { slug: 'dress-prompt-guide', title: 'ドレスプロンプト｜種類・色・丈の英語呪文一覧【コピペOK】' },
  'イブニングドレス': { slug: 'dress-prompt-guide', title: 'ドレスプロンプト｜種類・色・丈の英語呪文一覧【コピペOK】' },
  'ワンピース': { slug: 'dress-prompt-guide', title: 'ドレスプロンプト｜種類・色・丈の英語呪文一覧【コピペOK】' },
  'オッドアイ': { slug: 'eye-prompt-guide', title: '目・瞳のプロンプト一覧｜色・形・ハイライト【コピペOK】' },
  '瞳': { slug: 'eye-prompt-guide', title: '目・瞳のプロンプト一覧｜色・形・ハイライト【コピペOK】' },
  '目': { slug: 'eye-prompt-guide', title: '目・瞳のプロンプト一覧｜色・形・ハイライト【コピペOK】' },
  '青い目': { slug: 'eye-prompt-guide', title: '目・瞳のプロンプト一覧｜色・形・ハイライト【コピペOK】' },
  '赤い目': { slug: 'eye-prompt-guide', title: '目・瞳のプロンプト一覧｜色・形・ハイライト【コピペOK】' },
  '男性': { slug: 'male-character-prompt-guide', title: '男性キャラのプロンプト一覧｜体型・髪型・服装【コピペOK】' },
  'イケメン': { slug: 'male-character-prompt-guide', title: '男性キャラのプロンプト一覧｜体型・髪型・服装【コピペOK】' },
  '男性キャラ': { slug: 'male-character-prompt-guide', title: '男性キャラのプロンプト一覧｜体型・髪型・服装【コピペOK】' },
  'メンズ': { slug: 'male-character-prompt-guide', title: '男性キャラのプロンプト一覧｜体型・髪型・服装【コピペOK】' },
  '執事': { slug: 'male-character-prompt-guide', title: '男性キャラのプロンプト一覧｜体型・髪型・服装【コピペOK】' },
  '証明写真': { slug: 'id-photo-ai-prompt-guide', title: '証明写真のAIプロンプト｜ChatGPT・Gemini【コピペOK】' },
  '履歴書写真': { slug: 'id-photo-ai-prompt-guide', title: '証明写真のAIプロンプト｜ChatGPT・Gemini【コピペOK】' },
  'プロフィール写真': { slug: 'id-photo-ai-prompt-guide', title: '証明写真のAIプロンプト｜ChatGPT・Gemini【コピペOK】' },
  '手': { slug: 'hand-finger-prompt-guide', title: '手のプロンプト一覧｜手の位置・手を振る・崩れ対策【コピペ】' },
  '指': { slug: 'hand-finger-prompt-guide', title: '手のプロンプト一覧｜手の位置・手を振る・崩れ対策【コピペ】' },
  'ピース': { slug: 'hand-finger-prompt-guide', title: '手のプロンプト一覧｜手の位置・手を振る・崩れ対策【コピペ】' },
  'ハンドサイン': { slug: 'hand-finger-prompt-guide', title: '手のプロンプト一覧｜手の位置・手を振る・崩れ対策【コピペ】' },
  '手のポーズ': { slug: 'hand-finger-prompt-guide', title: '手のプロンプト一覧｜手の位置・手を振る・崩れ対策【コピペ】' },
  '逆光': { slug: 'backlight-prompt-guide', title: '逆光のプロンプト｜英語 backlighting・シルエット・順光【コピペ】' },
  '光': { slug: 'lighting-prompt-guide', title: '光・照明のプロンプト一覧｜英語・影・リムライト【コピペOK】' },
  '照明': { slug: 'lighting-prompt-guide', title: '光・照明のプロンプト一覧｜英語・影・リムライト【コピペOK】' },
  'ライティング': { slug: 'lighting-prompt-guide', title: '光・照明のプロンプト一覧｜英語・影・リムライト【コピペOK】' },
  '影': { slug: 'lighting-prompt-guide', title: '光・照明のプロンプト一覧｜英語・影・リムライト【コピペOK】' },
  'シネマティック': { slug: 'lighting-prompt-guide', title: '光・照明のプロンプト一覧｜英語・影・リムライト【コピペOK】' },
  'クリスマス': { slug: 'christmas-prompt-guide', title: 'クリスマス・サンタコスのプロンプト｜サンタ服の英語【コピペ】' },
  'サンタ': { slug: 'christmas-prompt-guide', title: 'クリスマス・サンタコスのプロンプト｜サンタ服の英語【コピペ】' },
  'サンタクロース': { slug: 'christmas-prompt-guide', title: 'クリスマス・サンタコスのプロンプト｜サンタ服の英語【コピペ】' },
  'イルミネーション': { slug: 'christmas-prompt-guide', title: 'クリスマス・サンタコスのプロンプト｜サンタ服の英語【コピペ】' },
  '目線': { slug: 'gaze-direction-prompt-guide', title: 'カメラ目線の英語｜looking at viewerの意味・プロンプト【コピペ】' },
  '視線': { slug: 'gaze-direction-prompt-guide', title: 'カメラ目線の英語｜looking at viewerの意味・プロンプト【コピペ】' },
  'カメラ目線': { slug: 'gaze-direction-prompt-guide', title: 'カメラ目線の英語｜looking at viewerの意味・プロンプト【コピペ】' },
  '上目遣い': { slug: 'gaze-direction-prompt-guide', title: 'カメラ目線の英語｜looking at viewerの意味・プロンプト【コピペ】' },
  '横目': { slug: 'gaze-direction-prompt-guide', title: 'カメラ目線の英語｜looking at viewerの意味・プロンプト【コピペ】' },
  'ちび': { slug: 'chibi-deformed-prompt-guide', title: 'デフォルメ・ちびキャラのプロンプト｜頭身指定【コピペOK】' },
  'デフォルメ': { slug: 'chibi-deformed-prompt-guide', title: 'デフォルメ・ちびキャラのプロンプト｜頭身指定【コピペOK】' },
  'ちびキャラ': { slug: 'chibi-deformed-prompt-guide', title: 'デフォルメ・ちびキャラのプロンプト｜頭身指定【コピペOK】' },
  'ミニキャラ': { slug: 'chibi-deformed-prompt-guide', title: 'デフォルメ・ちびキャラのプロンプト｜頭身指定【コピペOK】' },
  '頭身': { slug: 'chibi-deformed-prompt-guide', title: 'デフォルメ・ちびキャラのプロンプト｜頭身指定【コピペOK】' },
  '肌': { slug: 'skin-texture-prompt-guide', title: '肌の質感プロンプト｜リアルな肌・色白【コピペOK】' },
  '肌の質感': { slug: 'skin-texture-prompt-guide', title: '肌の質感プロンプト｜リアルな肌・色白【コピペOK】' },
  'リアル肌': { slug: 'skin-texture-prompt-guide', title: '肌の質感プロンプト｜リアルな肌・色白【コピペOK】' },
  '色白': { slug: 'skin-texture-prompt-guide', title: '肌の質感プロンプト｜リアルな肌・色白【コピペOK】' },
  '美肌加工': { slug: 'skin-texture-prompt-guide', title: '肌の質感プロンプト｜リアルな肌・色白【コピペOK】' },
  'フィギュア': { slug: 'figure-ai-prompt-guide', title: 'フィギュア化プロンプト｜Gemini・ChatGPT【コピペOK】' },
  'フィギュア化': { slug: 'figure-ai-prompt-guide', title: 'フィギュア化プロンプト｜Gemini・ChatGPT【コピペOK】' },
  'ぬいぐるみ': { slug: 'figure-ai-prompt-guide', title: 'フィギュア化プロンプト｜Gemini・ChatGPT【コピペOK】' },
  'ぬいぐるみ化': { slug: 'figure-ai-prompt-guide', title: 'フィギュア化プロンプト｜Gemini・ChatGPT【コピペOK】' },
  'アクスタ': { slug: 'figure-ai-prompt-guide', title: 'フィギュア化プロンプト｜Gemini・ChatGPT【コピペOK】' },
  'グッズ': { slug: 'figure-ai-prompt-guide', title: 'フィギュア化プロンプト｜Gemini・ChatGPT【コピペOK】' },
  '服装プロンプト': { slug: 'clothing-prompt-guide', title: '服装・衣装プロンプト一覧｜女性・男性の服の英語【コピペ】' },
  '服装': { slug: 'clothing-prompt-guide', title: '服装・衣装プロンプト一覧｜女性・男性の服の英語【コピペ】' },
  'ファッション': { slug: 'fashion-style-prompt-guide', title: 'ファッション系統のプロンプト｜ストリート・Y2K・量産型【コピペ】' },
  '薄暗い': { slug: 'dark-room-prompt-guide', title: '暗い部屋プロンプト｜薄暗い室内・夜の照明の英語呪文【コピペOK】' },
  '白衣': { slug: 'suit-lab-coat-prompt-guide', title: '白衣・スーツのプロンプト｜医師・研究者の英語【コピペOK】' },
}

const TAG_ALSO_GUIDES: Record<string, { slug: string; title: string; description: string }> = {
  '俯瞰': {
    slug: 'low-angle-prompt-guide',
    title: '下からのアングルプロンプト【コピペOK】',
    description: '下から見上げる構図です。見下ろす構図とはカメラの向きが逆になります。',
  },
  'カップル': {
    slug: 'hug-prompt-guide',
    title: '抱きつく・抱き合うプロンプト｜ハグ・密着の英語【コピペ】',
    description: '抱き合う、バックハグ、後ろから抱きつくときの腕の位置を英語タグでまとめています。',
  },
  '二人構図': {
    slug: 'hand-holding-prompt-guide',
    title: '恋人繋ぎプロンプト｜手をつなぐ英語呪文【コピペOK】',
    description: '恋人繋ぎ・手をつなぐときの指の位置と、指が増えるときの直し方を英語タグでまとめています。',
  },
  'お姫様抱っこ': {
    slug: 'hug-prompt-guide',
    title: '抱きつく・抱き合うプロンプト｜ハグ・密着の英語【コピペ】',
    description: '抱きしめる・バックハグはこちら。',
  },
  'BL': {
    slug: 'hug-prompt-guide',
    title: '抱きつく・抱き合うプロンプト｜ハグ・密着の英語【コピペ】',
    description: '後ろから抱きつく構図と、腕を回す位置の英語タグです。',
  },
}

const TAG_META_OVERRIDE: Record<string, { title: string; description: string }> = {
  'セーラー服': {
    title: 'セーラー服プロンプト集｜スカーフ・夏服・冬服【コピペOK】',
    description: 'セーラー服プロンプト集。スカーフ、夏服の半袖、冬服の長袖、黒セーラーを英語タグでコピペできます。',
  },
  '証明写真': {
    title: '証明写真プロンプト｜ChatGPT・Gemini用【コピペOK】',
    description: '証明写真をAIで作るプロンプト集。ChatGPT・Geminiに自撮りを渡して、履歴書・パスポート・マイナンバー・在留カード規格に近づける背景色やサイズ、服装の指示文をコピペで使えます。仕上がりが提出できるかは、発行元の指定で確認してください。',
  },
  'ぽっちゃり': {
    title: '「ぽっちゃり」プロンプト作例集｜ふくよか・プラスサイズ',
    description: 'ぽっちゃり・ふくよか・プラスサイズ体型の大人キャラのAIプロンプト作例集。plump・plus-size の使い分けと崩れ対策は、ぽっちゃりプロンプトの解説ガイドで紹介しています。',
  },
  '暗い': {
    title: '「暗い部屋」プロンプト作例集｜薄暗い室内・夜の照明',
    description: '暗い部屋・薄暗い室内・夜の間接照明のAIプロンプト作例集。英語タグの書き方と、暗くなりすぎるときの直し方は暗い部屋プロンプトの解説ガイドで紹介しています。',
  },
  'キス': {
    title: '「キス」プロンプト作例集｜キス顔・キスシーン',
    description: 'キス顔・キスシーンのAIプロンプト作例集。頬へのキスやキス待ち顔の英語タグと、顔が崩れるときの直し方はキスプロンプトの解説ガイドで紹介しています。',
  },
  '金髪': {
    title: '「金髪」プロンプト作例集｜ブロンドヘアの英語タグ',
    description: '金髪・ブロンドヘアのAIプロンプト作例集。プラチナやアッシュなどの色味は金髪のプロンプト、メッシュとインナーカラーは髪色プロンプトの解説ガイドで紹介しています。',
  },
}

// Category → canonical guide fallback. Used to surface a "詳しい解説ガイド" CTA
// on tag pages so prompt-seeking visitors who'd rather read context (~11% of
// /tag/身長差 sessions already do this) get a clear path in addition to the
// inline prompts.
const CATEGORY_TO_GUIDE: Record<string, { slug: string; title: string }> = {
  'hairstyle': { slug: 'hairstyle-prompt-guide', title: '髪型プロンプトの書き方ガイド' },
  'cosplay':   { slug: 'cosplay-prompt-guide', title: 'コスプレプロンプトの書き方ガイド' },
  'anime':     { slug: 'anime-prompt-guide', title: 'アニメ風プロンプトの書き方ガイド' },
  'body-type': { slug: 'body-type-prompt-guide', title: '体型・身長差プロンプトの書き方ガイド' },
  'color':     { slug: 'color-prompt-guide', title: '色・カラープロンプトの書き方ガイド' },
}

const TAG_GUIDE_CTA_COPY: Record<string, { label: string; description: string }> = {
  '身長差': {
    label: 'やり方・作り方を先に読む',
    description: '推しとの身長差、BL・百合・男女カップル、逆身長差、体格差の英語プロンプト例をまとめています。',
  },
  '体格差': {
    label: '体格差の出し方を先に読む',
    description: '筋肉質 × 小柄、騎士 × 魔法使いなど、身長差と体格差を分けて指定するコツを解説しています。',
  },
  '壁ドン': {
    label: '詳しい書き方ガイド',
    description: '壁ドンの英語タグ、する側とされる側、身長差と視点の書き方を解説しています。',
  },
  '金髪': {
    label: '詳しい書き方ガイド',
    description: 'プラチナ、アッシュ、ハニーなど金髪の色味と、黄ばむときの直し方を解説しています。',
  },
  'お姫様抱っこ': {
    label: '詳しい書き方ガイド',
    description: 'お姫様抱っこの英語タグと、腕や脚が崩れるときの直し方を解説しています。',
  },
  'ネックレス': {
    label: '詳しい書き方ガイド',
    description: 'チェーン、真珠、素材の書き方と、鎖が服に溶けるときの直し方を解説しています。',
  },
  '証明写真': {
    label: '詳しい書き方ガイド',
    description: 'ChatGPT と Gemini で証明写真風に整えるときの背景色、服装、注意点を解説しています。',
  },
  'キス': {
    label: '詳しい書き方ガイド',
    description: '頬へのキスやキス待ちの顔の英語タグと、顔が崩れるときの直し方を解説しています。',
  },
  '黒髪': {
    label: '詳しい書き方ガイド',
    description: '黒髪ロング、ボブ、マッシュと、灰色になるときの直し方を解説しています。',
  },
}

const TAG_TO_TOOL: Record<string, { href: string; label: string; title: string; description: string }> = {
  '身長差': {
    href: '/tools/height-difference-maker',
    label: '身長差メーカー',
    title: '推しとの身長差プロンプトを作成する',
    description: '身長・関係性・ポーズを選ぶだけで、Stable Diffusion / Midjourney / ChatGPT 用の英語プロンプトを生成できます。',
  },
  '体格差': {
    href: '/tools/height-difference-maker',
    label: '体格差ツール',
    title: '体格差構図プロンプトを作成する',
    description: '筋肉量・肩幅・横幅の差を強調する体格差プロンプトとネガティブプロンプトを生成できます。',
  },
}

export async function generateStaticParams() {
  const slugs = await getApprovedTagSlugs()
  return slugs.map(slug => ({ slug: encodeURIComponent(slug) }))
}

/** Decode once or twice. A double-encoded param would otherwise miss the tag and noindex the real URL. */
export function decodeTagSlug(raw: string): string {
  let value = raw
  for (let i = 0; i < 2; i++) {
    if (!/%[0-9A-Fa-f]{2}/.test(value)) break
    try {
      const next = decodeURIComponent(value)
      if (next === value) break
      value = next
    } catch {
      break
    }
  }
  return value
}

export async function tagMetadata(rawSlug: string, page: number): Promise<Metadata> {
  const tag = decodeTagSlug(rawSlug)
  const suffix = page > 1 ? ` — ページ${page}` : ''

  const tagData = await getTagBySlug(tag)
  const isApproved = tagData?.isApproved ?? false
  const indexable = isTagIndexable(tag, isApproved)

  const override = TAG_META_OVERRIDE[tag]
  const defaultTitle = `「${tag}」プロンプト一覧【無料・コピペOK】${suffix}`
  const defaultDescription = `「${tag}」関連のAIプロンプト集。Stable Diffusion・Midjourney・ChatGPT・Claude・DALL-E対応。コピペでそのまま使えるサンプルを多数掲載しています。`

  const title = override
    ? `${override.title}${suffix}`
    : tagData?.seoTitle
      ? `${tagData.seoTitle}${suffix}`
      : defaultTitle
  const description = page === 1 && override
    ? override.description
    : page === 1 && tagData?.seoDescription
      ? tagData.seoDescription
      : defaultDescription

  return {
    title,
    description,
    alternates: { canonical: `${SITE_CONFIG.url}/tag/${encodeURIComponent(tag)}${page > 1 ? `/page/${page}` : ''}` },
    ...(!indexable && { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } }),
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  return tagMetadata(params.slug, 1)
}

export async function TagListing({ slug: rawSlug, page }: { slug: string; page: number }) {
  const tag = decodeTagSlug(rawSlug)
  const [tagData, { prompts, total, totalPages }] = await Promise.all([
    getTagBySlug(tag),
    getPromptsByTagPaginated(tag, page),
  ])
  if (page > Math.max(totalPages, 1)) notFound()

  const primaryCategory = tagData ? await getPrimaryCategoryForTag(tag) : null
  const relatedTags = primaryCategory
    ? (await getPopularTagsByCategory(primaryCategory.slug, 8)).filter(t => t.slug !== tag).slice(0, 6)
    : []
  const relatedGuide =
    TAG_TO_GUIDE[tag] ?? (primaryCategory ? CATEGORY_TO_GUIDE[primaryCategory.slug] : undefined)
  const alsoGuide = TAG_ALSO_GUIDES[tag]
  const guideCtaCopy = TAG_GUIDE_CTA_COPY[tag]
  const relatedTool = TAG_TO_TOOL[tag]

  const tagUrl = `${SITE_CONFIG.url}/tag/${encodeURIComponent(tag)}`
  const collectionSchema = generateCollectionPageSchema(
    `「${tag}」プロンプト一覧`,
    tagData?.seoDescription ?? `「${tag}」関連のAIプロンプト集`,
    tagUrl,
    total,
  )
  const breadcrumbSchema = generateBreadcrumbSchema(
    [
      { name: 'ホーム', url: '/' },
      { name: '全プロンプト', url: '/prompts' },
      { name: `# ${tag}`, url: `/tag/${encodeURIComponent(tag)}` },
    ],
    SITE_CONFIG.url,
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: '全プロンプト', href: '/prompts' }, { name: `# ${tag}`, href: `/tag/${encodeURIComponent(tag)}` }]} />
      </div>
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2"># {tag}</h1>
            <p className="text-gray-500">「{tag}」タグが付いたプロンプト {total}件</p>
          </div>

          {relatedGuide && page === 1 && (
            <Link
              href={`/guides/${relatedGuide.slug}`}
              className="group flex items-center gap-3 mb-6 p-4 bg-sky-50 border border-sky-200 rounded-lg hover:border-sky-400 hover:bg-sky-100 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-semibold text-sky-700 uppercase tracking-wide mb-0.5">
                  {guideCtaCopy?.label ?? '解説ガイド'}
                </p>
                <p className="text-sm font-bold text-gray-900 group-hover:text-sky-700 transition-colors truncate">
                  {relatedGuide.title}
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  {guideCtaCopy?.description ?? 'プロンプトの書き方・使い方を詳しく解説（5分）'}
                </p>
              </div>
              <span className="flex-shrink-0 text-sky-600 group-hover:translate-x-0.5 transition-transform">→</span>
            </Link>
          )}

          {alsoGuide && page === 1 && alsoGuide.slug !== relatedGuide?.slug && (
            <Link
              href={`/guides/${alsoGuide.slug}`}
              className="group flex items-center gap-3 mb-6 p-4 bg-white border border-sky-200 rounded-lg hover:border-sky-400 hover:bg-sky-50 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-semibold text-sky-700 uppercase tracking-wide mb-0.5">
                  関連ガイド
                </p>
                <p className="text-sm font-bold text-gray-900 group-hover:text-sky-700 transition-colors truncate">
                  {alsoGuide.title}
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  {alsoGuide.description}
                </p>
              </div>
              <span className="flex-shrink-0 text-sky-600 group-hover:translate-x-0.5 transition-transform">→</span>
            </Link>
          )}

          {relatedTool && page === 1 && (
            <Link
              href={relatedTool.href}
              className="group flex items-center gap-3 mb-6 p-4 bg-white border border-sky-200 rounded-lg hover:border-sky-400 hover:bg-sky-50 transition-colors"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-sky-50 text-lg shrink-0">
                📏
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-semibold text-sky-700 uppercase tracking-wide mb-0.5">
                  {relatedTool.label}
                </p>
                <p className="text-sm font-bold text-gray-900 group-hover:text-sky-700 transition-colors">
                  {relatedTool.title}
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  {relatedTool.description}
                </p>
              </div>
              <span className="flex-shrink-0 text-sky-600 group-hover:translate-x-0.5 transition-transform">→</span>
            </Link>
          )}

          <PromptGrid
            prompts={prompts}
            showInlinePrompt
            inlinePromptSurface="tag-card"
          />
          <Pagination currentPage={page} totalPages={totalPages} basePath={`/tag/${encodeURIComponent(tag)}`} />
        </div>
      </section>

      {tagData?.seoIntro && (
        <section className="py-10 bg-white border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">「{tag}」プロンプトとは？</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {tagData.seoIntro}
            </p>
          </div>
        </section>
      )}

      {relatedTags.length > 0 && (
        <section className="py-10 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">関連タグ</h2>
            <div className="flex flex-wrap gap-2">
              {relatedTags.map(t => (
                <Link
                  key={t.slug}
                  href={`/tag/${encodeURIComponent(t.slug)}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-50 text-sky-700 text-sm font-medium rounded-full border border-sky-200 hover:bg-sky-100 hover:border-sky-300 transition-colors"
                >
                  <span>#</span>
                  <span>{t.name}</span>
                  <span className="text-xs text-sky-500">{t.promptCount}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {primaryCategory && (
        <section className="py-8 bg-white border-t border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href={`/prompts/${primaryCategory.slug}`}
              className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 font-medium"
            >
              <span>{primaryCategory.icon}</span>
              <span>「{primaryCategory.name}」カテゴリの全プロンプトを見る →</span>
            </Link>
          </div>
        </section>
      )}
    </>
  )
}

export default function TagPage({ params }: { params: { slug: string } }) {
  return <TagListing slug={params.slug} page={1} />
}
