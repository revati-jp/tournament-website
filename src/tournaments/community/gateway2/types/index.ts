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

/** キャスト（`components/cast/CastCard.astro`）。 */
export interface CastMember {
  name: string;
  /** 担当（例: `実況 - DAY1・DAY2`）。名前の上に表示する。 */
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
