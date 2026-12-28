import { describe, expect, test } from "vite-plus/test";
import { FINALS_TIMETABLE, QUALIFIER_TIMETABLE } from "../constants/schedule";
import type { ScheduleEvent, Time, Timetable } from "../types";
import { formatDate, layoutTimetable, toMinutes } from "./timetable";

/** テスト用のタイムテーブルを作る。指定しなかった項目は、12:00〜19:00 の 1 日ぶん（枠なし）になる。 */
function createTimetable(overrides: Partial<Timetable> = {}): Timetable {
  return {
    title: "テスト",
    start: "12:00",
    end: "19:00",
    days: [{ label: "DAY1", events: [] }],
    ...overrides,
  };
}

/** 枠を 1 つだけ持つタイムテーブルを作る。 */
function createTimetableWithEvent(event: Partial<ScheduleEvent>): Timetable {
  return createTimetable({
    days: [
      {
        label: "DAY1",
        events: [{ start: "13:00", end: "15:30", label: "試合", ...event }],
      },
    ],
  });
}

describe("toMinutes", () => {
  test.each([
    ["0:00", 0],
    ["09:05", 545],
    ["12:30", 750],
    ["23:59", 1439],
    ["24:00", 1440],
  ] as const)("%s は %d 分", (time, expected) => {
    expect(toMinutes(time)).toBe(expected);
  });

  test.each(["12:60", "24:30", "25:00", "12:5", "123:00", "-1:00", "12", ""])(
    "「%s」はエラーにする",
    (time) => {
      // 型では防げない書き間違いを確かめるため、型を外して渡す
      expect(() => toMinutes(time as Time)).toThrow(
        "時刻の形式が正しくありません",
      );
    },
  );
});

describe("formatDate", () => {
  test.each([
    ["2027-01-16", "1/16", "土"],
    ["2027-01-17", "1/17", "日"],
    ["2027-10-05", "10/5", "火"],
    ["2028-02-29", "2/29", "火"],
  ])("%s は %s(%s)", (date, monthDay, weekday) => {
    expect(formatDate(date)).toEqual({ monthDay, weekday });
  });

  test.each(["2027-02-30", "2027-13-01", "2027/01/16", "2027-1-16", ""])(
    "「%s」はエラーにする",
    (date) => {
      expect(() => formatDate(date)).toThrow("日付の形式が正しくありません");
    },
  );
});

describe("layoutTimetable", () => {
  describe("枠の数", () => {
    test("30 分を 1 枠として数える", () => {
      expect(layoutTimetable(createTimetable()).slotCount).toBe(14);
    });

    test("30 分で終わる時間帯も数えられる", () => {
      const timetable = createTimetable({ start: "12:30", end: "14:00" });
      expect(layoutTimetable(timetable).slotCount).toBe(3);
    });
  });

  describe("時刻の目盛り", () => {
    test("開始から終了まで、1 時間ごとに 2 枠おきに置く", () => {
      const timetable = createTimetable({ start: "16:00", end: "18:00" });
      expect(layoutTimetable(timetable).hours).toEqual([
        { label: "16:00", slot: 0 },
        { label: "17:00", slot: 2 },
        { label: "18:00", slot: 4 },
      ]);
    });

    test("30 分から始まる時間帯では、目盛りも 30 分になる", () => {
      const timetable = createTimetable({ start: "12:30", end: "14:30" });
      expect(layoutTimetable(timetable).hours).toEqual([
        { label: "12:30", slot: 0 },
        { label: "13:30", slot: 2 },
        { label: "14:30", slot: 4 },
      ]);
    });

    test("終了が目盛りの時刻でなければ、終了時刻の目盛りは置かない", () => {
      const timetable = createTimetable({ start: "12:00", end: "13:30" });
      expect(layoutTimetable(timetable).hours).toEqual([
        { label: "12:00", slot: 0 },
        { label: "13:00", slot: 2 },
      ]);
    });

    test("1 桁の時は 0 で埋めない", () => {
      const timetable = createTimetable({ start: "9:00", end: "10:00" });
      expect(
        layoutTimetable(timetable).hours.map((hour) => hour.label),
      ).toEqual(["9:00", "10:00"]);
    });
  });

  describe("枠の位置", () => {
    test("表示する時間帯の先頭から数えた枠の番号にする", () => {
      const layout = layoutTimetable(
        createTimetableWithEvent({ start: "13:00", end: "15:30" }),
      );
      expect(layout.days[0]?.events[0]).toMatchObject({
        startSlot: 2,
        endSlot: 7,
      });
    });

    test("時間帯の端から端までの枠を置ける", () => {
      const layout = layoutTimetable(
        createTimetableWithEvent({ start: "12:00", end: "19:00" }),
      );
      expect(layout.days[0]?.events[0]).toMatchObject({
        startSlot: 0,
        endSlot: 14,
      });
    });

    test("日と枠の内容はそのまま残す", () => {
      const timetable = createTimetable({
        days: [
          {
            label: "DAY1",
            date: "2027-01-16",
            events: [
              {
                start: "12:30",
                end: "13:00",
                label: "チェックイン",
                minor: true,
              },
            ],
          },
          { label: "DAY2", events: [] },
        ],
      });
      expect(layoutTimetable(timetable).days).toEqual([
        {
          label: "DAY1",
          date: "2027-01-16",
          events: [
            {
              start: "12:30",
              end: "13:00",
              label: "チェックイン",
              minor: true,
              startSlot: 1,
              endSlot: 2,
            },
          ],
        },
        { label: "DAY2", events: [] },
      ]);
    });
  });

  describe("表示する時間帯の検査", () => {
    test("開始が 30 分単位でなければエラーにする", () => {
      const timetable = createTimetable({ start: "12:15" });
      expect(() => layoutTimetable(timetable)).toThrow(
        "テスト: 12:15 は、12:15〜19:00 の 30 分単位の時刻ではありません",
      );
    });

    test("終了が 30 分単位でなければエラーにする", () => {
      const timetable = createTimetable({ end: "18:45" });
      expect(() => layoutTimetable(timetable)).toThrow(
        "18:45 は、12:00〜18:45 の 30 分単位の時刻ではありません",
      );
    });

    test("開始と終了が同じならエラーにする", () => {
      const timetable = createTimetable({ start: "12:00", end: "12:00" });
      expect(() => layoutTimetable(timetable)).toThrow(
        "表示する時間帯の長さが 0 です",
      );
    });

    test("終了が開始より前ならエラーにする", () => {
      const timetable = createTimetable({ start: "19:00", end: "12:00" });
      expect(() => layoutTimetable(timetable)).toThrow();
    });
  });

  describe("枠の検査", () => {
    test.each([
      ["開始が 30 分単位でない", { start: "13:10" }],
      ["終了が 30 分単位でない", { end: "15:45" }],
      ["開始が時間帯より前", { start: "11:30" }],
      ["終了が時間帯より後", { end: "19:30" }],
    ] as const)("%sならエラーにする", (_, event) => {
      expect(() => layoutTimetable(createTimetableWithEvent(event))).toThrow(
        "30 分単位の時刻ではありません",
      );
    });

    test.each([
      ["開始と終了が同じ", { start: "13:00", end: "13:00" }],
      ["終了が開始より前", { start: "16:00", end: "15:30" }],
    ] as const)("%sならエラーにする", (_, event) => {
      expect(() => layoutTimetable(createTimetableWithEvent(event))).toThrow(
        "「試合」の終了時刻",
      );
    });
  });
});

describe("実際の内容（constants/schedule.ts）", () => {
  const timetables: readonly Timetable[] = [
    QUALIFIER_TIMETABLE,
    FINALS_TIMETABLE,
  ];

  test.each(timetables)("$title は検査を通る", (timetable) => {
    expect(() => layoutTimetable(timetable)).not.toThrow();
  });

  test.each(timetables)("$title の日付は正しい形式", (timetable) => {
    const dates = timetable.days.flatMap((day) => day.date ?? []);
    for (const date of dates) {
      expect(() => formatDate(date)).not.toThrow();
    }
  });
});
