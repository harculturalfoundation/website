import type { Lang } from "./i18n";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.harfoundation.org.au";
export const CW_URL = "https://www.harcreativeweek.com/";
export const EMAIL = "info@harfoundation.org.au";
export const MAPS = "https://maps.app.goo.gl/WcESRbU1TuUBxG258";
export const ABN = "62 693 799 183";

/** Stripe Payment Links (or another provider's hosted page). Unset = online giving shows a "coming soon" note. */
export const DONATE_URL_ONCE = process.env.NEXT_PUBLIC_DONATE_URL_ONCE || "";
export const DONATE_URL_MONTHLY = process.env.NEXT_PUBLIC_DONATE_URL_MONTHLY || "";

/** Contact form and newsletter need Resend. Read at build time on the server: redeploy after adding the key. */
export const formsReady = () => Boolean(process.env.RESEND_API_KEY);

/** Official ACNC Registered Charity Tick, supplied by the foundation. Show unaltered and link to the register. */
export const ACNC_TICK = "/img/acnc-tick.png";
export const ACNC_REGISTER_URL = "https://www.acnc.gov.au/charity/charities?search=62693799183";

const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MF = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function splitDate(iso: string, lang: Lang = "en") {
  const [y, m, d] = iso.split("-");
  if (lang === "zh") return { y, m: `${+m}月`, d };
  return { y, m: M[+m - 1], d };
}
export function longDate(iso: string, lang: Lang = "en") {
  const [y, m, d] = iso.split("-");
  if (lang === "zh") return `${y}年${+m}月${+d}日`;
  return `${+d} ${MF[+m - 1]} ${y}`;
}
