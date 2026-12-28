import type { InfoRow } from "../types";

/** 出場資格。 */
export const ELIGIBILITY = [
  {
    label: "大会出場歴",
    value:
      "大会開始時点で、OWCS 2025 Stage3以前のOWCSメインステージ、およびOWLへの出場経験がないこと",
  },
  { label: "年齢", value: "大会開始時点で満25歳以下であること" },
  { label: "国籍", value: "大会開始時点で日本国籍を有していること" },
  { label: "プレイ環境", value: "Overwatch（PC版）で大会に参加できること" },
  { label: "ロスター", value: "1チームにつき最大6名の選手を登録可能" },
] as const satisfies InfoRow[];

/** 大会形式。 */
export const FORMAT = [
  { label: "予選 DAY1", value: "全試合 FT2・グループ別ラウンドロビン" },
  { label: "予選 DAY2", value: "全試合 FT2・シングルエリミネーション" },
  {
    label: "本戦",
    value: "トーナメントの段階に応じて FT2 / FT3 / FT4・ダブルエリミネーション",
  },
] as const satisfies InfoRow[];
