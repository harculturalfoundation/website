export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.harfoundation.org.au";
export const CW_URL = "https://www.harcreativeweek.com/";
export const EMAIL = "info@harfoundation.org.au";
export const INSTAGRAM = "http://instagram.com/harbookclub";
export const FACEBOOK = "https://www.facebook.com/profile.php?id=61586403814641";
export const MAPS = "https://maps.app.goo.gl/WcESRbU1TuUBxG258";
export const ABN = "62 693 799 183";

/** Stripe Payment Links (or another provider's hosted page). Unset = online giving shows a "coming soon" note. */
export const DONATE_URL_ONCE = process.env.NEXT_PUBLIC_DONATE_URL_ONCE || "";
export const DONATE_URL_MONTHLY = process.env.NEXT_PUBLIC_DONATE_URL_MONTHLY || "";

/** Official ACNC Registered Charity Tick, downloaded by the foundation from the ACNC Charity Portal. */
export const ACNC_TICK = process.env.NEXT_PUBLIC_ACNC_TICK_SRC || "";
export const ACNC_REGISTER_URL = "https://www.acnc.gov.au/charity/charities?search=62693799183";

const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MF = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function splitDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return { y, m: M[+m - 1], d };
}
export function longDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${+d} ${MF[+m - 1]} ${y}`;
}
