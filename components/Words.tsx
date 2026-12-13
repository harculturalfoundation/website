import { Fragment } from "react";
import type { Lang } from "@/lib/i18n";

const seg = new Intl.Segmenter("zh-Hans", { granularity: "word" });

/**
 * Large Chinese statements: lines may break between words but never inside one
 * (CSS sets word-break: keep-all and each <wbr> marks a word boundary).
 */
export function Words({ lang, children }: { lang: Lang; children: string }) {
  if (lang !== "zh") return children;
  return [...seg.segment(children)].map((s, i) => (
    <Fragment key={i}>
      {i > 0 && s.isWordLike && <wbr />}
      {s.segment}
    </Fragment>
  ));
}
