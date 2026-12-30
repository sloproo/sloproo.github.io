/**
 * Common JavaScript for navigation, multi-era theme engine, and shared functionality
 */

const THEME_STORAGE_KEY = 'pyry_site_theme';
const GOOGLE_FONTS_URL =
    'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600;700&family=Open+Sans:wght@300;400;600&family=Plus+Jakarta+Sans:wght@500;600;700&family=Roboto:wght@400;500&family=Silkscreen&family=VT323&display=swap';

const SITE_THEMES = [
    {
        id: 'unix-green',
        label: 'UNIX CRT',
        dark: true,
        svg: `<svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="3" width="20" height="16" rx="2" fill="#061406" stroke="#33ff33" stroke-width="1.6"/>
            <path d="M6 9l3.5 2.5L6 14" fill="none" stroke="#33ff33" stroke-width="1.8" stroke-linecap="square"/>
            <line x1="11.5" y1="14" x2="17" y2="14" stroke="#33ff33" stroke-width="1.8"/>
            <line x1="7" y1="21" x2="17" y2="21" stroke="#33ff33" stroke-width="1.6"/>
        </svg>`
    },
    {
        id: 'win1',
        label: 'Windows 1.0 (1985)',
        dark: false,
        svg: `<svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="3" width="20" height="18" fill="#00aaaa" stroke="#000" stroke-width="1.5"/>
            <rect x="4" y="5" width="7" height="6" fill="#0000aa" stroke="#fff" stroke-width="1"/>
            <rect x="12" y="5" width="8" height="6" fill="#0000aa" stroke="#fff" stroke-width="1"/>
            <rect x="4" y="12" width="7" height="7" fill="#0000aa" stroke="#fff" stroke-width="1"/>
            <rect x="12" y="12" width="8" height="7" fill="#0000aa" stroke="#fff" stroke-width="1"/>
        </svg>`
    },
    {
        id: 'mac-classic-bw',
        label: 'Macintosh 1984 (1-bit)',
        dark: false,
        svg: `<svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="2.5" width="16" height="19" rx="1.5" fill="#fff" stroke="#000" stroke-width="1.6"/>
            <rect x="6.5" y="5" width="11" height="8.5" fill="#fff" stroke="#000" stroke-width="1.2"/>
            <rect x="9" y="7.5" width="1.5" height="1.5" fill="#000"/>
            <rect x="13.5" y="7.5" width="1.5" height="1.5" fill="#000"/>
            <path d="M9.5 11c1.3 1.2 3.7 1.2 5 0" fill="none" stroke="#000" stroke-width="1.2"/>
            <line x1="12" y1="17" x2="17" y2="17" stroke="#000" stroke-width="1.3"/>
            <rect x="7" y="16.3" width="2" height="1.4" fill="#000"/>
        </svg>`
    },
    {
        id: 'frontpage',
        label: 'MS FrontPage (Oletus)',
        dark: false,
        svg: `<svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6.5c3-1.5 5.5-1.5 8 0v5c-2.5-1.5-5-1.5-8 0z" fill="#e53935"/>
            <path d="M12.5 6.5c2.5 1.5 5.5 1.5 8.5 0v5c-3 1.5-6 1.5-8.5 0z" fill="#43a047"/>
            <path d="M3 13c3-1.5 5.5-1.5 8 0v5c-2.5-1.5-5-1.5-8 0z" fill="#1e88e5"/>
            <path d="M12.5 13c2.5 1.5 5.5 1.5 8.5 0v5c-3 1.5-6 1.5-8.5 0z" fill="#fdd835"/>
        </svg>`
    },
    {
        id: 'aero',
        label: 'Windows Aero (Vista/7)',
        dark: false,
        svg: `<svg viewBox="0 0 24 24" aria-hidden="true">
            <defs>
                <radialGradient id="aeroOrb" cx="35%" cy="28%" r="70%">
                    <stop offset="0%" stop-color="#c9f3ff"/>
                    <stop offset="45%" stop-color="#2ea6e8"/>
                    <stop offset="100%" stop-color="#0b467a"/>
                </radialGradient>
            </defs>
            <circle cx="12" cy="12" r="9.5" fill="url(#aeroOrb)" stroke="#ffffff" stroke-width="1"/>
            <path d="M6.5 8.5c2-.8 3.5-.8 5 0v3c-1.5-.8-3-.8-5 0z" fill="#ff5722"/>
            <path d="M12.5 8.5c1.5.8 3 .8 5 0v3c-2 .8-3.5.8-5 0z" fill="#76ff03"/>
            <path d="M6.5 12.5c2-.8 3.5-.8 5 0v3c-1.5-.8-3-.8-5 0z" fill="#00e5ff"/>
            <path d="M12.5 12.5c1.5.8 3 .8 5 0v3c-2 .8-3.5.8-5 0z" fill="#ffea00"/>
            <ellipse cx="12" cy="6.8" rx="6" ry="2.5" fill="rgba(255,255,255,0.45)"/>
        </svg>`
    },
    {
        id: 'metro',
        label: 'Windows Metro (Win 8)',
        dark: true,
        svg: `<svg viewBox="0 0 24 24" aria-hidden="true">
            <polygon points="3,5.8 10.5,4.7 10.5,11.4 3,11.4" fill="#00adef"/>
            <polygon points="11.6,4.5 21,3 21,11.4 11.6,11.4" fill="#00adef"/>
            <polygon points="3,12.5 10.5,12.5 10.5,19.3 3,18.2" fill="#00adef"/>
            <polygon points="11.6,12.5 21,12.5 21,21 11.6,19.5" fill="#00adef"/>
        </svg>`
    },
    {
        id: 'material',
        label: 'Material Design (2014)',
        dark: false,
        svg: `<svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" fill="#3f51b5"/>
            <rect x="6.5" y="6.5" width="11" height="11" fill="#ffffff" opacity="0.92"/>
            <polygon points="6.5,6.5 17.5,6.5 12,17.5" fill="#ff4081"/>
        </svg>`
    },
    {
        id: 'm3-expressive',
        label: 'M3 Expressive (2025)',
        dark: false,
        svg: `<svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.5c1.7 0 2.7 1.5 4.3 1.9 1.6.4 3.3-.4 4.2 1 .9 1.4 0 3.1.4 4.7.4 1.6 1.9 2.6 1.9 4.3s-1.5 2.7-1.9 4.3c-.4 1.6.4 3.3-1 4.2-1.4.9-3.1 0-4.7.4-1.6.4-2.6 1.9-4.3 1.9s-2.7-1.5-4.3-1.9c-1.6-.4-3.3.4-4.2-1-.9-1.4 0-3.1-.4-4.7C1.6 14.7.1 13.7.1 12s1.5-2.7 1.9-4.3c.4-1.6-.4-3.3 1-4.2 1.4-.9 3.1 0 4.7-.4C9.3 2.7 10.3 2.5 12 2.5z" fill="#6750a4" transform="scale(0.86) translate(1.9,1.9)"/>
            <circle cx="9.2" cy="11.5" r="1.4" fill="#ffd8e4"/>
            <circle cx="14.8" cy="11.5" r="1.4" fill="#ffd8e4"/>
            <path d="M9.5 15c1.4 1.4 3.6 1.4 5 0" fill="none" stroke="#ffd8e4" stroke-width="1.6" stroke-linecap="round"/>
        </svg>`
    },
    {
        id: 'liquid-glass',
        label: 'Liquid Glass (Apple 2025)',
        dark: true,
        svg: `<svg viewBox="0 0 24 24" aria-hidden="true">
            <defs>
                <linearGradient id="lgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#7dd3fc"/>
                    <stop offset="50%" stop-color="#c084fc"/>
                    <stop offset="100%" stop-color="#fb7185"/>
                </linearGradient>
            </defs>
            <path d="M12 2.5C12 2.5 5 10 5 14.8a7 7 0 0014 0C19 10 12 2.5 12 2.5z" fill="url(#lgGrad)" fill-opacity="0.72" stroke="#ffffff" stroke-width="1.4"/>
            <path d="M9 13.5c0-2 1.4-4.5 2.6-6.2" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" opacity="0.9"/>
            <circle cx="9.3" cy="16.5" r="1" fill="#ffffff" opacity="0.85"/>
        </svg>`
    }
];

function getThemeConfig(themeId) {
    return SITE_THEMES.find(t => t.id === themeId) || SITE_THEMES.find(t => t.id === 'frontpage');
}

function ensureThemeFontsLoaded(themeId) {
    if (themeId === 'frontpage') return;
    if (document.getElementById('pyry-theme-fonts')) return;
    const link = document.createElement('link');
    link.id = 'pyry-theme-fonts';
    link.rel = 'stylesheet';
    link.href = GOOGLE_FONTS_URL;
    (document.head || document.documentElement).appendChild(link);
}

function syncGiscusTheme(themeId) {
    const cfg = getThemeConfig(themeId);
    const giscusTheme = cfg.dark ? 'dark' : 'light';

    // Update script tag attribute if giscus hasn't mounted yet
    const giscusScript = document.querySelector('script[src*="giscus.app/client.js"]');
    if (giscusScript) {
        giscusScript.setAttribute('data-theme', giscusTheme);
    }

    // Update live giscus iframe if already mounted
    const iframe = document.querySelector('iframe.giscus-frame');
    if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage(
            { giscus: { setConfig: { theme: giscusTheme } } },
            'https://giscus.app'
        );
    }
}

function applyTheme(themeId, persist = true) {
    const cfg = getThemeConfig(themeId);
    const id = cfg.id;

    if (id === 'frontpage') {
        document.documentElement.removeAttribute('data-theme');
    } else {
        document.documentElement.setAttribute('data-theme', id);
        ensureThemeFontsLoaded(id);
    }

    if (persist) {
        try {
            localStorage.setItem(THEME_STORAGE_KEY, id);
        } catch (e) {
            // Ignore storage errors in restricted contexts
        }
    }

    // Update switcher UI state if rendered
    const buttons = document.querySelectorAll('.theme-btn');
    buttons.forEach(btn => {
        const isActive = btn.dataset.themeId === id;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    const nameEl = document.getElementById('theme-current-name');
    if (nameEl) {
        nameEl.textContent = cfg.label;
    }

    syncGiscusTheme(id);
}

function getInitialTheme() {
    try {
        const params = new URLSearchParams(window.location.search);
        const fromUrl = params.get('theme');
        if (fromUrl && SITE_THEMES.some(t => t.id === fromUrl)) {
            return fromUrl;
        }
    } catch (e) {}

    try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        if (saved && SITE_THEMES.some(t => t.id === saved)) {
            return saved;
        }
    } catch (e) {}

    return 'frontpage';
}

// Apply theme immediately before first paint to prevent FOUC
const INITIAL_THEME = getInitialTheme();
applyTheme(INITIAL_THEME, false);

// Re-sync Giscus once its iframe announces readiness
window.addEventListener('message', (event) => {
    if (event.origin !== 'https://giscus.app') return;
    const active = document.documentElement.getAttribute('data-theme') || 'frontpage';
    if (getThemeConfig(active).dark) {
        syncGiscusTheme(active);
    }
});

function renderThemeSwitcherHTML(currentThemeId) {
    const cfg = getThemeConfig(currentThemeId);
    const buttonsHTML = SITE_THEMES.map(theme => {
        const isActive = theme.id === cfg.id;
        return `<button type="button" class="theme-btn${isActive ? ' active' : ''}" data-theme-id="${theme.id}" title="${theme.label}" aria-label="Vaihda ulkoasu: ${theme.label}" aria-pressed="${isActive ? 'true' : 'false'}">${theme.svg}</button>`;
    }).join('');

    return `
        <div class="theme-switcher" role="region" aria-label="Sivuston ulkoasu">
            <div class="theme-switcher-label">Ulkoasu:</div>
            <div class="theme-grid">
                ${buttonsHTML}
            </div>
            <div class="theme-current-name" id="theme-current-name">${cfg.label}</div>
        </div>
    `;
}

function renderNavigation(activePage) {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'frontpage';
    const navItems = [
        { id: 'index', href: 'index.html', label: 'Etusivu' },
        { id: 'cv', href: 'cv.html', label: 'CV / Resume' },
        { id: 'projects', href: 'projects.html', label: 'Projektit' },
        { id: 'sam_archive', href: 'sam_archive.html', label: 'Sam-arkisto' },
        { id: 'areena_rss', href: 'areena_rss.html', label: 'Areena RSS' },
        { id: 'links', href: 'links.html', label: 'Linkit' },
        { id: 'guestbook', href: 'guestbook.html', label: 'Vieraskirja' }
    ];

    const linksHTML = navItems.map(item => {
        const isActive = activePage === item.id;
        const activeClass = isActive ? ' active-nav' : '';
        const activeStyle = isActive ? ' style="background-color: #e0e0e0; border-style: inset;"' : '';
        return `<a href="${item.href}" class="nav-button${activeClass}"${activeStyle}>${item.label}</a>`;
    }).join('\n                ');

    const navHTML = `
                <br>
                <!-- KUVA SKAALATTU PIENEMMÄKSI (width: 60px) -->
                <img src="images/bullet_256.png" alt="bullet" style="width: 60px; height: auto;"> 
                <br>
                <b>Menu</b>
                <br><br>
                
                ${linksHTML}
                <a href="mailto:hallamaa@iki.fi" class="nav-button">Sähköposti</a>
                
                <br>
                <hr width="80%">

                ${renderThemeSwitcherHTML(currentTheme)}
                
                <br>
                <div style="border: 1px solid #888; background: #fff; padding: 5px; font-size: 10px;">
                    <!-- KUVA SKAALATTU PIENEMMÄKSI (width: 88px) -->
                    <a href="https://www.firefox.com/" target="_blank"><img src="images/firefox.jpg" alt="Best viewed with Firefox" style="width: 88px; height: auto; border: 0;"></a><br>
                    Best viewed with<br><a href="https://www.firefox.com/" target="_blank">Firefox</a>
                </div>
    `;

    const navPlaceholder = document.getElementById('nav-placeholder');
    if (navPlaceholder) {
        navPlaceholder.innerHTML = navHTML;

        // Wire up theme buttons
        navPlaceholder.querySelectorAll('.theme-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                applyTheme(btn.dataset.themeId, true);
            });
            btn.addEventListener('mouseenter', () => {
                const nameEl = document.getElementById('theme-current-name');
                if (nameEl) nameEl.textContent = btn.title;
            });
            btn.addEventListener('mouseleave', () => {
                const nameEl = document.getElementById('theme-current-name');
                const activeId = document.documentElement.getAttribute('data-theme') || 'frontpage';
                if (nameEl) nameEl.textContent = getThemeConfig(activeId).label;
            });
        });
    }
}

function updateVisitorCounter() {
    // Check if element exists (only on index.html)
    const counterElement = document.querySelector('.counter');
    if (!counterElement) return;

    // Namespace for this specific site
    const NAMESPACE = 'sloproo.github.io';
    const KEY = 'visits_v2'; // New key for reset
    const OFFSET = 12; // Start from 12

    // Using countapi.xyz
    fetch(`https://api.countapi.xyz/hit/${NAMESPACE}/${KEY}`)
        .then(response => response.json())
        .then(data => {
            const count = data.value + OFFSET;
            counterElement.innerText = count.toString().padStart(6, '0');
        })
        .catch(err => {
            console.warn('Counter API failed, falling back to local storage', err);
            // Fallback for demo/local purposes
            let visits = parseInt(localStorage.getItem('visits_v2') || '0');
            visits++;
            localStorage.setItem('visits_v2', visits);

            const count = visits + OFFSET;
            counterElement.innerText = count.toString().padStart(6, '0');
        });
}

document.addEventListener('DOMContentLoaded', () => {
    // Auto-detect active page
    const path = window.location.pathname;
    let page = 'index'; // Default

    if (path.includes('projects.html')) {
        page = 'projects';
    } else if (path.includes('cv.html')) {
        page = 'cv';
    } else if (path.includes('links.html')) {
        page = 'links';
    } else if (path.includes('sam_archive.html')) {
        page = 'sam_archive';
    } else if (path.includes('areena_rss.html')) {
        page = 'areena_rss';
    } else if (path.includes('guestbook.html')) {
        page = 'guestbook';
    }

    renderNavigation(page);
    updateVisitorCounter();
    syncGiscusTheme(document.documentElement.getAttribute('data-theme') || 'frontpage');
});
