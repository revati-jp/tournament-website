// 画面を斜めに切り替える、低解像度のピクセル風ワイプのマスク画像。
// `components/ui/FullScreenDialog.astro` の表示・非表示に使う。
//
// 画像の 1 単位が、画面での 1 マスになる。左上から右下へ 45 度の境界線があり、その右側を塗る。
// 画像を左へ動かすと、塗った部分（見える部分）が、画面の右上から左下へ広がる。

/** 画像の縦のマス数。画面の縦と横が、どちらもこのマス数に収まるように、マスの大きさを決める。 */
export const WIPE_ROWS = 20;

/** 画像の横のマス数。境界線が画面を通り抜けるまで、右側を塗り続けられる幅にする。 */
const COLUMNS = WIPE_ROWS * 2 + 4;

const createMask = (): string => {
  let path = "";
  // 1 行ごとに 1 マスずつ右へずらして、境界を階段状にする
  for (let y = 0; y < WIPE_ROWS; y++) {
    path += `M${y + 1} ${y}H${COLUMNS}v1H${y + 1}z`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COLUMNS} ${WIPE_ROWS}" shape-rendering="crispEdges"><path d="${path}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

/** マスク画像（CSS の `url()`） */
export const WIPE_MASK = createMask();
