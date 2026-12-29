// Dark mode: follows the system by default, the header toggle overrides
// and is remembered. The inline script in index.html sets data-theme
// before first paint; this wires the toggle and live system changes.
const STORAGE_KEY = 'cheffy-theme';
const BG = { light: '#f6f0e3', dark: '#17100a' };

function applyTheme(theme){
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', BG[theme]);
    const toggle = document.querySelector('.theme-toggle');
    if (toggle){
        const dark = theme === 'dark';
        toggle.setAttribute('aria-label', dark ? 'Attiva tema chiaro' : 'Attiva tema scuro');
        toggle.setAttribute('title', dark ? 'Tema chiaro' : 'Tema scuro');
    }
}

export function initTheme(){
    applyTheme(document.documentElement.dataset.theme || 'light');

    document.querySelector('.theme-toggle')?.addEventListener('click', () =>{
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem(STORAGE_KEY, next);
        applyTheme(next);
    });

    // follow live system changes only while the user hasn't chosen
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) =>{
        if (!localStorage.getItem(STORAGE_KEY)) applyTheme(e.matches ? 'dark' : 'light');
    });
}
