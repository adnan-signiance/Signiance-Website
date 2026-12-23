export const PALETTE_KEY = "signiance-palette";

/** Runs in <head>, before anything is painted, so a visitor who chose green never sees a flash of blue. */
export const paletteScript = `try{if(localStorage.getItem("${PALETTE_KEY}")==="green")document.documentElement.dataset.palette="green"}catch(e){}`;
