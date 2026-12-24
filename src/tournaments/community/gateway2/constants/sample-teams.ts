import type { Team } from "../types";

// チームカード（`components/players/TeamCard.astro`）の見た目を確認するためのチーム。
// 開発サーバーでだけ表示される（`./teams.ts` を参照）。チーム名も選手も架空のもの。
//
// 崩れやすい内容をひととおり入れてある。
// - 5 人と 6 人のチーム
// - 長いチーム名、日本語のチーム名、半角と全角が混ざったチーム名
// - 長い名前や読み、読みがない選手、X のアカウントがない選手

const TWITTER_URL = "https://x.com/revati_jp";

export const SAMPLE_TEAMS: readonly Team[] = [
  {
    name: "Grow Muscles",
    players: [
      { name: "あいう", reading: "aiu" },
      { name: "かきく", reading: "kakiku", twitterUrl: TWITTER_URL },
      { name: "さしす", reading: "sashisu", twitterUrl: TWITTER_URL },
      { name: "たちつ", reading: "tachitsu", twitterUrl: TWITTER_URL },
      { name: "なにぬ", reading: "naninu", twitterUrl: TWITTER_URL },
    ],
  },
  {
    name: "Midnight Parfait Syndicate",
    players: [
      { name: "Sample01", twitterUrl: TWITTER_URL },
      { name: "longname0123", twitterUrl: TWITTER_URL },
      { name: "ABCD", reading: "エービーシーディー", twitterUrl: TWITTER_URL },
      { name: "√sample", reading: "ルートサンプル", twitterUrl: TWITTER_URL },
      { name: "OnlySample", reading: "オンリーサンプル" },
      { name: "はひふ", reading: "hahifu", twitterUrl: TWITTER_URL },
    ],
  },
  {
    name: "オムライス同好会",
    players: [
      { name: "まみむめ", reading: "mamimume", twitterUrl: TWITTER_URL },
      { name: "やゆよ", reading: "yayuyo", twitterUrl: TWITTER_URL },
      { name: "らりるれ", reading: "rarirure" },
      {
        name: "アルティメットサンプル",
        reading: "ultimate sample",
        twitterUrl: TWITTER_URL,
      },
      { name: "ワヲ", reading: "wawo", twitterUrl: TWITTER_URL },
      { name: "仮名太郎次郎", reading: "kamei taro jiro" },
    ],
  },
  {
    name: "ねむねむタイフーン",
    watermark: "ねむ",
    players: [
      { name: "がぎ", reading: "gagi", twitterUrl: TWITTER_URL },
      { name: "Sample02", reading: "さんぷるに", twitterUrl: TWITTER_URL },
      { name: "sample", twitterUrl: TWITTER_URL },
      { name: "SAMPLEQUEEN", reading: "サンプルクイーン" },
      { name: "ざじずぜ", reading: "zajizuze", twitterUrl: TWITTER_URL },
    ],
  },
  {
    name: "T1ny Giants",
    players: [
      { name: "Abc", twitterUrl: TWITTER_URL },
      { name: "SMP3", reading: "サンプルスリー", twitterUrl: TWITTER_URL },
      { name: "sample999", reading: "さんぷる", twitterUrl: TWITTER_URL },
      { name: "SampleX", reading: "さんぷるえっくす", twitterUrl: TWITTER_URL },
      { name: "だぢづ", reading: "dajizu", twitterUrl: TWITTER_URL },
      { name: "efgh", twitterUrl: TWITTER_URL },
    ],
  },
  {
    name: "夜更かしクラブ",
    players: [
      { name: "ばびぶべ", reading: "babibube", twitterUrl: TWITTER_URL },
      { name: "ぱぴぷぺぽ", reading: "papipupepo", twitterUrl: TWITTER_URL },
      { name: "アイウエ", reading: "aiue" },
      { name: "カキク", reading: "kakiku", twitterUrl: TWITTER_URL },
      { name: "サシスセ", reading: "sashisuse", twitterUrl: TWITTER_URL },
    ],
  },
  {
    name: "ばなな TTV ファンクラブ",
    players: [
      { name: "ijklmn", reading: "アイジェイ", twitterUrl: TWITTER_URL },
      { name: "opqrst", reading: "オーピーキュー", twitterUrl: TWITTER_URL },
      { name: "タチ", reading: "tachi", twitterUrl: TWITTER_URL },
      { name: "uvwx", reading: "ユーブイ" },
      { name: "Sample", reading: "サンプル", twitterUrl: TWITTER_URL },
      { name: "なぁーにぬね", reading: "naninune", twitterUrl: TWITTER_URL },
    ],
  },
  {
    name: "NEXT GATE",
    watermark: "NXGT",
    players: [
      { name: "sample1", reading: "サンプルワン", twitterUrl: TWITTER_URL },
      { name: "ハヒフヘ", reading: "hahifuhe", twitterUrl: TWITTER_URL },
      { name: "マミムメ", reading: "mamimume", twitterUrl: TWITTER_URL },
      { name: "sample2", reading: "サンプルツー", twitterUrl: TWITTER_URL },
      { name: "yz", reading: "ワイゼット" },
    ],
  },
];
