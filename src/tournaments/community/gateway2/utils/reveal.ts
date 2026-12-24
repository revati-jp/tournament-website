/**
 * 画面に入った要素に `data-revealed` 属性を付ける。登場の動きそのものは、各コンポーネントの style が持つ。
 *
 * @param selector 対象の要素のセレクター
 */
export function revealOnScroll(selector: string) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.toggleAttribute("data-revealed", true);
        observer.unobserve(entry.target);
      }
    },
    // 画面の下端に少し入っただけでは動かさず、見える位置まで来てから動かす
    { rootMargin: "0px 0px -12% 0px" },
  );

  for (const element of document.querySelectorAll(selector)) {
    observer.observe(element);
  }
}
