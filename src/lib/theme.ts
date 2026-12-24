/** Light is the default; dark is remembered per browser under its own key (separate from learning progress). */
export const THEME_KEY = "ert-theme";

/** Runs before first paint so a saved dark theme never flashes white. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
