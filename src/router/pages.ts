// 画面ごとの題と説明。組み立て（vite.config.ts）とルーターの両方が使う。
// GitHub Pages は置いてあるファイルしか返さないので、画面ごとに HTML を書き出しておかないと、
// アドレスを直接開いたときと再読み込みのときに 404 になり、検索にも載らない。
export const SITE_URL = 'https://menchin.p-craft.dev'
export const HOME_TITLE = 'めんちんどーじょー２ | チンイツ・牌理練習アプリ'

export const pages = [
  {
    name: 'nanimachi100',
    title: 'チンイツ何待ち100本ノック | めんちんどーじょー２',
    description:
      'チンイツの待ち牌を当てる問題を、10問または100問続けて解きます。回答にかかった時間がわかります。',
  },
  {
    name: 'nanikiru',
    title: 'チンイツ何切る練習 | めんちんどーじょー２',
    description:
      '1枚ツモったチンイツの手牌から、有効牌がいちばん多くなる打牌を当てる練習です。回答のあとに、打牌ごとの待ちと残り枚数がわかります。',
  },
  {
    name: 'help',
    title: 'ヘルプ | めんちんどーじょー２',
    description:
      'めんちんどーじょー２の使い方です。出題の設定、解説の見方、キーボードショートカットをまとめています。',
  },
] as const
