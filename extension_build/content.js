// ZZZ SurGU Skin Extension Content Script

// HTML Template for ZZZ Interface
const ZZZ_TEMPLATE = `
<div class="zzz-wrapper">
    <div class="background-layer">
        <div class="bg-image"></div>
        <div class="overlay-scanlines"></div>
        <div class="overlay-vignette"></div>
        <div class="ambient-particles"></div>
    </div>

    <div class="zzz-interface-container">

        <!-- Deco Corners -->
        <div class="screen-corner top-left">Proxy System // v4.2</div>
        <div class="screen-corner top-right">Connection: <span class="status-online">STABLE</span></div>
        <div class="screen-corner bottom-left">New Eridu Network</div>
        <div class="screen-corner bottom-right">ID: 8820-SAFE</div>

        <div class="login-card">
            <div class="card-header">
                <div class="logo-container">
                    <div class="logo-glitch-wrapper">
                        <h1 class="surgu-logo" data-text="СурГУ">СурГУ</h1>
                        <span class="logo-sub">LMS SYSTEM</span>
                    </div>
                </div>
            </div>

            <div class="login-form-proxy">

                <div class="zzz-input-group">
                    <label for="zzz-username" class="zzz-input-label">ACCESS ID // ЛОГИН</label>
                    <div class="input-wrapper">
                        <input type="text" id="zzz-username" placeholder="Введите логин" autocomplete="username">
                        <div class="input-deco-corner"></div>
                    </div>
                </div>

                <div class="zzz-input-group">
                    <label for="zzz-password" class="zzz-input-label">SECURITY KEY // ПАРОЛЬ</label>
                    <div class="input-wrapper">
                        <input type="password" id="zzz-password" placeholder="Введите пароль" autocomplete="current-password">
                        <button type="button" class="toggle-password" id="zzz-toggle-pass" title="Показать пароль">
                            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                        </button>
                        <div class="input-deco-corner"></div>
                    </div>
                </div>

                <div class="form-actions">
                    <button type="button" id="zzz-login-btn" class="zzz-btn-primary">
                        <span class="btn-content">
                            <span class="btn-text">ВХОД</span>
                            <span class="btn-deco">>>></span>
                        </span>
                        <div class="btn-glitch"></div>
                    </button>
                </div>

                <div class="form-footer">
                    <a href="#" class="zzz-link warning-link" id="zzz-forgot-pass">
                        <span class="icon">!</span> Забыли пароль?
                    </a>
                </div>

            </div>

            <div class="card-footer-info">
                <div class="lang-selector">
                    <span>Region: RU</span>
                </div>
                <div class="cookie-notice">
                    <a href="#">Data Policy (Cookies)</a>
                </div>
            </div>
        </div>

        <button class="support-fab" id="zzz-support">
            <div class="fab-content">
                <span class="fab-icon">?</span>
                <span class="fab-text">SOS // SUPPORT</span>
            </div>
        </button>

    </div>
    </div>

        <!-- ZZZ Modal -->
        <div class="zzz-modal-overlay" id="zzz-cookie-modal">
            <div class="zzz-modal-window">
                <div class="zzz-modal-header">
                    <div class="zzz-modal-title">System Notice // Cookies</div>
                    <button class="zzz-modal-close" id="zzz-modal-close-btn">×</button>
                </div>
                <div class="zzz-modal-body">
                    <p><strong>В Вашем браузере должен быть разрешен прием cookies</strong></p>
                    <p>На этом сайте используется два файла cookie:</p>
                    <p>Строго необходимым является файл cookie для сеансов, обычно называемый <strong>MoodleSession</strong>. Вы должны разрешить этот файл cookie в своем браузере, чтобы обеспечить непрерывность вашей работы и возможность входа в систему при переходе с одной страницы на другую. При выходе из системы или закрытии браузера этот файл cookie уничтожается (как в браузере, так и на сервере).</p>
                    <p>Другой файл cookie предназначен исключительно для удобства, обычно называемый <strong>MOODLEID</strong> или подобным образом. Он просто запоминает ваше имя пользователя в браузере. Это означает, что при следующем посещении этого сайта поле «Логин» уже будет заполнено. От этого файла cookie можно отказаться, тогда при каждом входе в систему вам придется вводить свое имя пользователя заново.</p>
                </div>
                <div class="zzz-modal-footer">
                    <button class="zzz-modal-btn" id="zzz-modal-ok-btn">ACKNOWLEDGE</button>
                </div>
            </div>
        </div>
</div>
`;

// Inject Fonts
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@300;400;500;600;700&family=Rajdhani:wght@500;700&display=swap';
fontLink.rel = 'stylesheet';
document.head.appendChild(fontLink);

// Optimization: Hide body immediately to avoid FOUC (Flash of Unstyled Content)
// Note: This is handled by CSS mostly, but we ensure it here
document.body.classList.add('zzz-hidden-original');

// Inject ZZZ Interface
const zzzContainer = document.createElement('div');
zzzContainer.id = 'zzz-root';
zzzContainer.innerHTML = ZZZ_TEMPLATE;
document.body.appendChild(zzzContainer);

// --- LOGIC ---

// 1. Password Toggle
const passInput = document.getElementById('zzz-password');
const toggleBtn = document.getElementById('zzz-toggle-pass');

if (passInput && toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        const type = passInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passInput.setAttribute('type', type);
        toggleBtn.style.color = type === 'text' ? '#D7F910' : '';
    });
}

// 2. PROXY LOGIN FUNCTIONALITY
// We need to find the REAL input fields and submit button on the Moodle page.
// Moodle login form usually has #username and #password and #loginbtn.

function attemptLogin() {
    const zzzUser = document.getElementById('zzz-username').value;
    const zzzPass = document.getElementById('zzz-password').value;

    const realUser = document.querySelector('input[name="username"]');
    const realPass = document.querySelector('input[name="password"]');
    const realBtn = document.querySelector('#loginbtn') || document.querySelector('button[type="submit"]');

    if (realUser && realPass && realBtn) {
        realUser.value = zzzUser;
        realPass.value = zzzPass;

        // Trigger generic change events so framework detects changes if any
        realUser.dispatchEvent(new Event('input', { bubbles: true }));
        realUser.dispatchEvent(new Event('change', { bubbles: true }));
        realPass.dispatchEvent(new Event('input', { bubbles: true }));
        realPass.dispatchEvent(new Event('change', { bubbles: true }));

        // Click the login button
        realBtn.click();

        // Visual feedback
        const zzzBtn = document.getElementById('zzz-login-btn');
        if (zzzBtn) {
            zzzBtn.innerHTML = '<span class="btn-text">CONNECTING...</span>';
            zzzBtn.style.opacity = '0.7';
        }
    } else {
        console.error('SurGU ZZZ Skin: Could not find original login form elements.');
        alert('Ошибка: Не удалось найти форму входа. Попробуйте отключить скин.');
    }
}

// Attach event listener to ZZZ button
const zzzLoginBtn = document.getElementById('zzz-login-btn');
if (zzzLoginBtn) {
    zzzLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        attemptLogin();
    });
}

// Allow pressing Enter to login
document.getElementById('zzz-password').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        attemptLogin();
    }
});

document.getElementById('zzz-username').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('zzz-password').focus();
    }
});

// 3. Handle Links (Forgot Password, etc)
// We try to find the real links and proxy clicks or redirect.
const forgotLink = document.querySelector('a[href*="forgot"]');
if (forgotLink) {
    document.getElementById('zzz-forgot-pass').addEventListener('click', (e) => {
        e.preventDefault();
        forgotLink.click();
    });
}

// 5. Cookie Modal Logic
const cookieModal = document.getElementById('zzz-cookie-modal');
// We need to find the link within our specific ZZZ structure. 
// In the template, it is <div class="cookie-notice"><a href="#">Data Policy (Cookies)</a></div>
const cookieBtn = document.querySelector('.cookie-notice a');
const closeBtn = document.getElementById('zzz-modal-close-btn');
const okBtn = document.getElementById('zzz-modal-ok-btn');

function openModal() {
    if (cookieModal) cookieModal.classList.add('active');
}

function closeModal() {
    if (cookieModal) cookieModal.classList.remove('active');
}

if (cookieBtn) {
    cookieBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    });
}

if (closeBtn) closeBtn.addEventListener('click', closeModal);
if (okBtn) okBtn.addEventListener('click', closeModal);

// Close on click outside
if (cookieModal) {
    cookieModal.addEventListener('click', (e) => {
        if (e.target === cookieModal) {
            closeModal();
        }
    });
}

// 6. Console Hello
console.log(
    "%c PROXY SYSTEM CONNECTED %c v4.3 ",
    "background: #D7F910; color: #000; font-weight: bold; padding: 4px;",
    "background: #000; color: #D7F910; padding: 4px;"
);
