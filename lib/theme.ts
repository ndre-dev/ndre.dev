// The first visit follows the device's light or dark setting. A visitor who
// presses the switch keeps that choice on later visits.

export const themeKey = 'theme';
export const themeColour = { dark: '#171717', light: '#ffffff' };

export const introKey = 'intro-seen';

// Runs in <head> before the page paints:
// - the theme is right from the first frame
// - the intro plays once per visit, not on every language switch
export const themeScript = `(function(){var d=document.documentElement;var t;try{t=localStorage.getItem('${themeKey}')}catch(e){}if(t==='light'||(t!=='dark'&&matchMedia('(prefers-color-scheme: light)').matches))d.dataset.theme='light';try{if(sessionStorage.getItem('${introKey}'))d.dataset.intro='done';else sessionStorage.setItem('${introKey}','1')}catch(e){}})()`;
