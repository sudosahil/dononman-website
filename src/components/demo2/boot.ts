export const THEME_KEY = "dononman-theme";

// Both run before the first paint. The theme: a page chosen dark never flashes light; light is the default.
// The film: it opens the first page of a visit, as on the main site (components/Intro.tsx), and never under reduced motion.
const THEME = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
const FILM = `try{if(!sessionStorage.getItem("dn-intro-seen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro")}catch(e){}`;
export const BOOT = `${THEME};${FILM}`;
