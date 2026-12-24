import type { Timetable } from "../types";

// TODO: 各日の日付は仮。大会の初日（1/16）と最終日（1/30）以外は、土日に開催すると仮定して置いたもの。
// 日付が決まり次第、差し替える。

/** 予選のスケジュール。 */
export const QUALIFIER_TIMETABLE = {
  title: "予選スケジュール",
  start: "12:00",
  end: "19:00",
  days: [
    {
      label: "予選 DAY1",
      date: "2027-01-16",
      events: [
        { start: "12:30", end: "13:00", label: "チェックイン", minor: true },
        {
          start: "13:00",
          end: "15:30",
          label: "グループ別ラウンドロビン 前半",
        },
        { start: "15:30", end: "16:00", label: "休憩", minor: true },
        {
          start: "16:00",
          end: "18:30",
          label: "グループ別ラウンドロビン 後半",
        },
        {
          start: "18:30",
          end: "19:00",
          label: "DAY2進出チーム発表",
          minor: true,
        },
      ],
    },
    {
      label: "予選 DAY2",
      date: "2027-01-17",
      events: [
        { start: "12:30", end: "13:00", label: "チェックイン", minor: true },
        { start: "13:00", end: "15:30", label: "ダブルエリミネーション 前半" },
        { start: "15:30", end: "16:00", label: "休憩", minor: true },
        { start: "16:00", end: "18:30", label: "ダブルエリミネーション 後半" },
        {
          start: "18:30",
          end: "19:00",
          label: "本戦出場8チーム発表",
          minor: true,
        },
      ],
    },
  ],
} as const satisfies Timetable;

// TODO: 仮の内容。時間帯（16:00〜20:00）も仮。
// 本戦の進行が決まり次第、時間帯を直し、予選と同じように各日の `events` を埋める。
/** 本戦のスケジュール。 */
export const FINALS_TIMETABLE = {
  title: "本戦スケジュール",
  start: "16:00",
  end: "20:00",
  days: [
    { label: "本戦 DAY1", date: "2027-01-23", events: [] },
    { label: "本戦 DAY2", date: "2027-01-24", events: [] },
    { label: "本戦 DAY3", date: "2027-01-30", events: [] },
  ],
} as const satisfies Timetable;
