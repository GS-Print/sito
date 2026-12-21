export const EMAIL = "gsprint.prev@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/_gs_print_/";
export const INSTAGRAM_DM = "https://ig.me/m/_gs_print_";
export const mailto = (oggetto: string, testo = "") =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(oggetto)}${testo ? `&body=${encodeURIComponent(testo)}` : ""}`;
