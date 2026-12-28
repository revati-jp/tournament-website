import type { Timetable } from "../types";

// TODO: 各日の開始と終了の時刻は確定。進行の内訳（チェックイン・休憩など）が決まり次第、枠を分ける。

/** 予選のスケジュール。 */
export const QUALIFIER_TIMETABLE = {
  title: "予選スケジュール",
  start: "14:00",
  end: "17:00",
  days: [
    {
      label: "予選 DAY1",
      date: "2027-01-16",
      events: [
        { start: "14:00", end: "17:00", label: "グループ別ラウンドロビン" },
      ],
    },
    {
      label: "予選 DAY2",
      date: "2027-01-17",
      events: [
        { start: "14:00", end: "17:00", label: "シングルエリミネーション" },
      ],
    },
  ],
} as const satisfies Timetable;

/** 本戦のスケジュール。 */
export const FINALS_TIMETABLE = {
  title: "本戦スケジュール",
  start: "14:00",
  end: "19:30",
  days: [
    {
      label: "本戦 DAY1",
      date: "2027-01-23",
      events: [
        { start: "14:00", end: "19:30", label: "ダブルエリミネーション" },
      ],
    },
    {
      label: "本戦 DAY2",
      date: "2027-01-24",
      events: [
        { start: "14:00", end: "19:30", label: "ダブルエリミネーション" },
      ],
    },
    {
      label: "本戦 DAY3",
      date: "2027-01-30",
      events: [
        {
          start: "14:00",
          end: "18:00",
          label: "エキシビションマッチ・決勝戦",
        },
      ],
    },
  ],
} as const satisfies Timetable;
