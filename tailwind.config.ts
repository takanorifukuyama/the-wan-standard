import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'p1': '#F5EFE6',  // 生成り: メイン背景
        'p2': '#3E2E22',  // 焦茶: ロゴ・本文
        'p3': '#1A1613',  // 陶器黒: Hero見出し
        's1': '#A0322E',  // 朱: 万印専用
        's2': '#C9A766',  // 金箔: アクセント線
        'n1': '#A69E94',  // 土灰: 補助テキスト
      },
      fontFamily: {
        'serif-en': ['Cormorant Garamond', 'serif'],
        'serif-ja': ['Noto Serif JP', 'serif'],
        'sans-en': ['Inter', 'sans-serif'],
        'sans-ja': ['Noto Sans JP', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
