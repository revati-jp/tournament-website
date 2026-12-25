import type { ImageMetadata } from "astro";

/** 表（`components/ui/InfoTable.astro`）の 1 行。 */
export interface InfoRow {
  label: string;
  value: string;
}

/** 時刻（`HH:MM`）。 */
export type Time = `${number}:${number}`;

/** タイムテーブル（`components/schedule/Timetable.astro`）の 1 枠。 */
export interface ScheduleEvent {
  start: Time;
  end: Time;
  label: string;
  /** チェックインや休憩など、試合以外の短い枠 */
  minor?: boolean;
}

/** タイムテーブルの 1 日（1 列）。 */
export interface ScheduleDay {
  label: string;
  /** 日付（`YYYY-MM-DD`）。見出しの横に表示する。 */
  date?: string;
  /** 進行が未定のあいだは空にする。「詳細は後日公開」と表示される。 */
  events: readonly ScheduleEvent[];
}

/** タイムテーブル。時刻はすべて 30 分単位で書く。 */
export interface Timetable {
  title: string;
  /** 表示する時間帯の開始 */
  start: Time;
  /** 表示する時間帯の終了 */
  end: Time;
  days: readonly ScheduleDay[];
}

/** 本戦出場チームの選手。 */
export interface Player {
  name: string;
  /** 名前の読み。名前の下に、かっこで囲んで表示する。 */
  reading?: string;
  /** アイコン。省略すると、仮のアイコンを表示する。 */
  avatar?: ImageMetadata;
  /** X のプロフィールの URL。省略すると、リンクの代わりに「-」を表示する。 */
  twitterUrl?: string;
}

/** 本戦出場チーム（`components/players/TeamCard.astro`）。 */
export interface Team {
  name: string;
  /**
   * カードの背景に敷く文字。省略すると、チーム名の先頭から作る（`utils/watermark.ts`）。
   *
   * 自動で作った文字が不自然なときに書く。半角なら 4 文字、全角なら 2 文字が目安。
   */
  watermark?: string;
  /** 選手。5 人か 6 人。 */
  players: readonly Player[];
}

/** キャスト（`components/cast/CastCard.astro`）。 */
export interface CastMember {
  name: string;
  /** 担当（例: `実況 - 本戦 DAY1・DAY2`）。名前の上に表示する。 */
  role: string;
  /** 紹介文。省略せずに全文を表示するので、90 字くらいまでを目安にする。 */
  description: string;
  /** 写真。正方形に切り抜いて表示する。 */
  image: ImageMetadata;
  // SNS のプロフィールの URL。書いたものだけ、X・YouTube・Twitch の順にアイコンを表示する。
  twitterUrl?: string;
  youtubeUrl?: string;
  twitchUrl?: string;
}

/** スポンサー・パートナー・運営（`components/sections/Sponsors.astro`）。 */
export interface Sponsor {
  /** 名前。ロゴの代替テキストに使う。 */
  name: string;
  /** ロゴ。白い背景と余白も含めた画像。ビルド時に変換せず、そのまま配信する。作り方は仕様書の `sponsors.md` を参照。 */
  logo: ImageMetadata;
  /** ロゴを押したときに、ダイアログ（`components/sponsors/SponsorDialog.astro`）に表示する内容。省略すると、押せないロゴになる。 */
  details?: {
    description?: string;
    // 書いたものだけ、ウェブサイト・X の順にボタンを表示する
    websiteUrl?: string;
    twitterUrl?: string;
  };
}
