import type { Timetable } from "../types";

// TODO: 各日の日付が決まったら、日付を載せるかどうかと、その見せ方を決める。

/** 予選のスケジュール。 */
export const QUALIFIER_TIMETABLE = {
  title: "予選スケジュール",
  start: "12:00",
  end: "19:00",
  days: [
    {
      label: "予選 DAY1",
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
    { label: "本戦 DAY1", events: [] },
    { label: "本戦 DAY2", events: [] },
    { label: "本戦 DAY3", events: [] },
  ],
} as const satisfies Timetable;
