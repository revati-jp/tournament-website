import type { ScheduleDay, ScheduleEvent, Time, Timetable } from "../types";

/** タイムテーブルの 1 枠（1 行）の長さ（分）。 */
export const SLOT_MINUTES = 30;

/** 位置を計算した枠。位置は、表示する時間帯の先頭から数えた枠の番号（0 始まり）。 */
export interface PlacedEvent extends ScheduleEvent {
  startSlot: number;
  /** 終了時刻の枠の番号。この枠自体は含まない。 */
  endSlot: number;
}

export interface PlacedDay extends Omit<ScheduleDay, "events"> {
  events: PlacedEvent[];
}

/** 時刻の目盛り。 */
export interface HourMark {
  label: string;
  slot: number;
}

export interface TimetableLayout {
  /** 表示する時間帯の枠の数 */
  slotCount: number;
  /** 1 時間ごとの目盛り。表示する時間帯の先頭から始まる。 */
  hours: HourMark[];
  days: PlacedDay[];
}

/**
 * 時刻を 0:00 からの分に変換する。
 *
 * 終了時刻として `24:00` も受け付ける。
 */
export function toMinutes(time: Time): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time);
  const hours = Number(match?.[1]);
  const minutes = Number(match?.[2]);
  const total = hours * 60 + minutes;
  if (match === null || 59 < minutes || 24 * 60 < total) {
    throw new Error(`時刻の形式が正しくありません: ${time}`);
  }
  return total;
}

const weekdayFormat = new Intl.DateTimeFormat("ja-JP", {
  weekday: "short",
  timeZone: "UTC",
});

/** 日付（`YYYY-MM-DD`）を、見出しに書く「月/日」と曜日に分ける。 */
export function formatDate(date: string): {
  monthDay: string;
  weekday: string;
} {
  const parsed = new Date(`${date}T00:00:00Z`);
  // 2/30 のような存在しない日付は、翌月の日付として解釈されることがあるので、元の文字列と比べる
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== date
  ) {
    throw new Error(`日付の形式が正しくありません: ${date}`);
  }
  return {
    monthDay: `${parsed.getUTCMonth() + 1}/${parsed.getUTCDate()}`,
    weekday: weekdayFormat.format(parsed),
  };
}

/**
 * タイムテーブルの枠の数・時刻の目盛り・各枠の位置を計算する。
 *
 * 表が崩れる内容（30 分単位でない時刻、表示する時間帯の外の時刻、長さが 0 以下の枠や時間帯）は、
 * 黙って崩れた表を出さないように、エラーにする。
 */
export function layoutTimetable(timetable: Timetable): TimetableLayout {
  const startMinutes = toMinutes(timetable.start);
  const endMinutes = toMinutes(timetable.end);

  /** 時刻が、表示する時間帯の先頭から何枠目か（0 始まり）を返す。 */
  function toSlot(time: Time): number {
    const minutes = toMinutes(time);
    if (
      minutes % SLOT_MINUTES !== 0 ||
      minutes < startMinutes ||
      endMinutes < minutes
    ) {
      throw new Error(
        `${timetable.title}: ${time} は、${timetable.start}〜${timetable.end} の 30 分単位の時刻ではありません`,
      );
    }
    return (minutes - startMinutes) / SLOT_MINUTES;
  }

  // 開始時刻も同じ条件で検査する（30 分単位でないと、枠の数が整数にならない）
  toSlot(timetable.start);
  const slotCount = toSlot(timetable.end);
  if (slotCount === 0) {
    throw new Error(`${timetable.title}: 表示する時間帯の長さが 0 です`);
  }

  const hours = Array.from(
    { length: Math.floor((endMinutes - startMinutes) / 60) + 1 },
    (_, i): HourMark => {
      const minutes = startMinutes + i * 60;
      return {
        label: `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`,
        slot: (i * 60) / SLOT_MINUTES,
      };
    },
  );

  const days = timetable.days.map((day): PlacedDay => ({
    ...day,
    events: day.events.map((event) => {
      const startSlot = toSlot(event.start);
      const endSlot = toSlot(event.end);
      if (endSlot <= startSlot) {
        throw new Error(
          `${timetable.title}: 「${event.label}」の終了時刻（${event.end}）が、開始時刻（${event.start}）より後ではありません`,
        );
      }
      return { ...event, startSlot, endSlot };
    }),
  }));

  return { slotCount, hours, days };
}
