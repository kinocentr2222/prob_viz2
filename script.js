// Конфигурация визитки
const businessCardConfig = {
    // Основная информация
    fullName: "ПОЛИНА ЖУКОВА",
    jobTitle: "Генеральный директор",
    companyName: "ООО \"Центр Кино\"",
    
    // Контактная информация
    phone: "+7 (963) 669-22-24",
    email: "Polina.Zhukova@center-kino.ru",
    address: "г. Москва, ул. Бахрушина, д. 32, стр. 1",
    website: "https://center-kino.ru",
    
    // О себе
    aboutText: "Здесь вы можете рассказать о себе, своем опыте, достижениях и профессиональных целях. Это поможет потенциальным клиентам или работодателям лучше понять, кто вы и что можете предложить.",
    
    // Навыки
    skills: [
        { name: "Навык 1", level: 90 },
        { name: "Навык 2", level: 85 },
        { name: "Навык 3", level: 80 }
    ],
    
    // Социальные сети
    social: {
        telegram: "https://t.me/po_ponte",
        whatsapp: "https://wa.me/79001234567",
        linkedin: "https://linkedin.com/in/username",
        instagram: "https://instagram.com/username"
    },
    
    // Фото профиля
    profilePhoto: "https://via.placeholder.com/150x150/4F46E5/FFFFFF?text=Фото"
};

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initializeBusinessCard();
    startLoadingAnimation();
});

// Инициализация визитки
function initializeBusinessCard() {
    // Заполнение основной информации
    document.getElementById('full-name').textContent = businessCardConfig.fullName;
    document.getElementById('job-title').textContent = businessCardConfig.jobTitle;
    document.getElementById('company-name').textContent = businessCardConfig.companyName;
    
    // Заполнение контактной информации
    const rawPhone = businessCardConfig.phone || '';
    const telDigits = rawPhone.replace(/\D/g, '');
    document.getElementById('phone').textContent = rawPhone;
    document.getElementById('phone').setAttribute('href', `tel:+${telDigits}`);
    document.getElementById('email').textContent = businessCardConfig.email;
    document.getElementById('email').href = `mailto:${businessCardConfig.email}`;
    document.getElementById('address').textContent = businessCardConfig.address;
    // Telegram в контактной информации (как было)
    const contactTg = document.getElementById('contact-telegram');
    if (contactTg && businessCardConfig.social && businessCardConfig.social.telegram) {
        const tgUrl = businessCardConfig.social.telegram;
        contactTg.href = tgUrl;
        contactTg.textContent = tgUrl.replace('https://t.me/', '@');
    }
    
    // Заполнение информации о себе (секция может быть удалена)
    const aboutEl = document.getElementById('about-text');
    if (aboutEl) {
        aboutEl.textContent = businessCardConfig.aboutText;
    }
    
    // Заполнение навыков (секция может быть удалена)
    const skillsContainerProbe = document.getElementById('skills-container');
    if (skillsContainerProbe) {
        populateSkills();
    }
    
    // Заполнение социальных сетей
    populateSocialLinks();
    
    // Заполнение фото профиля
    // Локальное фото профиля по умолчанию (если есть)
    const profilePhotoEl = document.getElementById('profile-photo');
    if (businessCardConfig.profilePhoto) {
        profilePhotoEl.src = businessCardConfig.profilePhoto;
    } else {
        profilePhotoEl.src = 'images/profile1.jpg';
    }
    
    // Настройка кнопок действий
    setupActionButtons();

    // Настройка кнопки сохранить контакт (если есть)
    const saveBtn = document.getElementById('save-contact-btn');
    if (saveBtn) {
        saveBtn.addEventListener('click', handleSaveContact);
    }

    // Кликабельность элементов контактов
    enableInteractiveContacts();
}

// Заполнение навыков
function populateSkills() {
    const skillsContainer = document.getElementById('skills-container');
    skillsContainer.innerHTML = '';
    
    businessCardConfig.skills.forEach(skill => {
        const skillElement = document.createElement('div');
        skillElement.className = 'skill-item';
        skillElement.innerHTML = `
            <span class="skill-name">${skill.name}</span>
            <div class="skill-level">
                <div class="skill-bar" style="width: ${skill.level}%"></div>
            </div>
        `;
        skillsContainer.appendChild(skillElement);
    });
}

// Заполнение социальных сетей
function populateSocialLinks() {
    const social = businessCardConfig.social;
    
    const tgEl = document.getElementById('telegram');
    if (tgEl && social.telegram) tgEl.href = social.telegram;
    const waEl = document.getElementById('whatsapp');
    if (waEl && social.whatsapp) waEl.href = social.whatsapp;
    const liEl = document.getElementById('linkedin');
    if (liEl && social.linkedin) liEl.href = social.linkedin;
    const igEl = document.getElementById('instagram');
    if (igEl && social.instagram) igEl.href = social.instagram;
}

// Делает элементы в блоке контактов кликабельными, открывая нужные приложения
function enableInteractiveContacts() {
    const phoneEl = document.querySelector('.contact-item[data-action="phone"] #phone');
    const emailEl = document.querySelector('.contact-item[data-action="email"] #email');
    const addressEl = document.querySelector('.contact-item[data-action="address"] #address');
    const tgContactEl = document.querySelector('.contact-item[data-action="telegram"] #contact-telegram');

    // Телефон — tel:
    const phoneContainer = document.querySelector('.contact-item[data-action="phone"]');
    if (phoneContainer && phoneEl) {
        phoneContainer.addEventListener('click', () => {
            const hrefAttr = phoneEl.getAttribute('href');
            const fallbackTel = `tel:+${(businessCardConfig.phone || '').replace(/\D/g, '')}`;
            const telLink = (hrefAttr && hrefAttr.startsWith('tel:')) ? hrefAttr : fallbackTel;
            window.location.href = telLink;
        });
    }

    // Email — mailto:
    const emailContainer = document.querySelector('.contact-item[data-action="email"]');
    if (emailContainer && emailEl) {
        emailContainer.addEventListener('click', () => {
            const hrefAttr = emailEl.getAttribute('href');
            const addr = (hrefAttr && hrefAttr.startsWith('mailto:')) ? hrefAttr.replace('mailto:', '') : (emailEl.textContent || businessCardConfig.email || '');
            window.location.href = `mailto:${addr}`;
        });
    }

    // Адрес — Яндекс карты
    const addressContainer = document.querySelector('.contact-item[data-action="address"]');
    if (addressContainer && addressEl) {
        addressContainer.addEventListener('click', () => {
            const addr = encodeURIComponent(addressEl.textContent || '');
            const yandexUrl = `https://yandex.ru/maps/?text=${addr}`;
            window.open(yandexUrl, '_blank');
        });
    }

    // Telegram — ссылка в конфиге/элементе
    const tgContainer = document.querySelector('.contact-item[data-action="telegram"]');
    if (tgContainer && tgContactEl) {
        tgContainer.addEventListener('click', () => {
            const url = tgContactEl.href || (businessCardConfig.social && businessCardConfig.social.telegram) || '#';
            window.open(url, '_blank');
        });
    }
}

// Настройка кнопок действий
function setupActionButtons() {
    const callBtn = document.getElementById('call-btn');
    const msgBtn = document.getElementById('message-btn');
    const shareBtn = document.getElementById('share-btn');

    if (callBtn) {
        callBtn.addEventListener('click', function() {
            window.location.href = `tel:${businessCardConfig.phone}`;
        });
    }
    if (msgBtn) {
        msgBtn.addEventListener('click', function() {
            const message = `Здравствуйте! Я заинтересован в ваших услугах.`;
            const whatsappUrl = `https://wa.me/${businessCardConfig.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }
    if (shareBtn) {
        shareBtn.addEventListener('click', function() {
            if (navigator.share) {
                navigator.share({
                    title: `${businessCardConfig.fullName} - ${businessCardConfig.jobTitle}`,
                    text: `Посмотрите визитку ${businessCardConfig.fullName}`,
                    url: window.location.href
                });
            } else {
                copyToClipboard(window.location.href);
                showNotification('Ссылка скопирована в буфер обмена!');
            }
        });
    }
}

// Создание и скачивание vCard (работает на iOS и Android)
function handleSaveContact() {
    const fullName = (businessCardConfig.fullName || '').trim();
    const jobTitle = businessCardConfig.jobTitle || '';
    const org = businessCardConfig.companyName || '';
    const phoneDigits = (businessCardConfig.phone || '').replace(/\D/g, '');
    const phone = phoneDigits ? `+${phoneDigits.replace(/^\+/, '')}` : '';
    const email = businessCardConfig.email || '';
    const tgUrl = (businessCardConfig.social && businessCardConfig.social.telegram) ? businessCardConfig.social.telegram : '';
    const website = tgUrl || (businessCardConfig.website || '');

    // Разбор ФИО на Фамилию/Имя/Отчество (простая эвристика)
    let lastName = '';
    let firstName = '';
    let middleName = '';
    if (fullName) {
        const parts = fullName.split(/\s+/).filter(Boolean);
        if (parts.length === 1) {
            // Только одно слово — кладём в имя
            firstName = parts[0];
        } else if (parts.length === 2) {
            // "Имя Фамилия" — так отображается на карточке
            firstName = parts[0];
            lastName = parts[1];
        } else {
            // Три и более — Имя, Отчество, Фамилия (Фамилию берём последней)
            firstName = parts[0];
            lastName = parts[parts.length - 1];
            middleName = parts.slice(1, -1).join(' ');
        }
    }

    // Экранирование значений vCard
    const esc = (s) => String(s || '')
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/\r/g, "")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");

    const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        // N: Фамилия;Имя;Отчество;Префикс;Суффикс
        `N:${esc(lastName)};${esc(firstName)};${esc(middleName)};;`,
        `FN:${esc(fullName)}`,
        jobTitle ? `TITLE:${esc(jobTitle)}` : '',
        org ? `ORG:${esc(org)}` : '',
        phone ? `TEL;TYPE=CELL,VOICE:${esc(phone)}` : '',
        email ? `EMAIL;TYPE=INTERNET:${esc(email)}` : '',
        website ? `URL:${esc(website)}` : '',
        // iOS понимает itemX.URL с типом, дублируем для лучшей совместимости
        website ? `item1.URL:${esc(website)}` : '',
        website ? 'item1.X-ABLabel:Telegram' : '',
        'END:VCARD'
    ].filter(Boolean);

    const vcard = lines.join('\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    // Имя файла латиницей безопаснее для мобильных ОС
    const fileSafeName = (fullName || 'contact').replace(/[^a-zA-Z0-9_-]+/g, '_');
    a.download = `${fileSafeName}.vcf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
}

// Анимация загрузки
function startLoadingAnimation() {
    const loadingScreen = document.getElementById('loading-screen');
    const mainContent = document.getElementById('main-content');
    const body = document.body;
    const loaderVideo = loadingScreen.querySelector('video');

    let revealed = false;
    const reveal = () => {
        if (revealed) return; revealed = true;
        if (!loadingScreen.classList.contains('hidden')) loadingScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
        body.classList.remove('lock-scroll');
        setTimeout(() => { loadingScreen.style.display = 'none'; }, 500);
        animateSections();
    };

    // Старт видео немедленно (для некоторых мобильных нужен явный вызов play)
    if (loaderVideo) {
        const tryPlay = () => loaderVideo.play().catch(() => {});
        if (loaderVideo.paused) {
            tryPlay();
        }
        // Стартуем после canplaythrough для более плавного воспроизведения
        loaderVideo.addEventListener('canplaythrough', tryPlay, { once: true });
        // Когда видео закончилось — показать контент
        loaderVideo.addEventListener('ended', reveal, { once: true });
        // Фолбэк по длительности, если metadata не доступны
        const onMeta = () => {
            const durationSec = Number.isFinite(loaderVideo.duration) && loaderVideo.duration > 0 ? loaderVideo.duration : 12;
            const safeMs = Math.min(20000, Math.max(1000, Math.round(durationSec * 1000)));
            // Страховка: на 90% длительности пробуем раскрыть, затем на 110% повторная попытка
            setTimeout(reveal, Math.round(safeMs * 0.9));
            setTimeout(reveal, Math.round(safeMs * 1.1));
        };
        if (loaderVideo.readyState >= 1) {
            onMeta();
        } else {
            loaderVideo.addEventListener('loadedmetadata', onMeta, { once: true });
            // Жесткий фолбэк на случай, если metadata так и не загрузятся
            setTimeout(reveal, 12000);
        }
        // На случай ошибки воспроизведения — всё равно раскрыть
        loaderVideo.addEventListener('error', reveal, { once: true });
        // Ещё одна страховка, если ничего не сработало
        setTimeout(reveal, 15000);
    } else {
        // На случай отсутствия видео — показать через 12 секунд
        setTimeout(reveal, 12000);
    }
}

// Анимация появления секций
function animateSections() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });
}

// Копирование в буфер обмена
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
    } else {
        // Fallback для старых браузеров
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    }
}

// Показ уведомлений
function showNotification(message) {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-size: 14px;
    `;
    
    document.body.appendChild(notification);
    
    // Показываем уведомление
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Скрываем через 3 секунды
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Обработка касаний для мобильных устройств
function setupTouchHandlers() {
    // Добавляем класс для активного состояния при касании
    const touchElements = document.querySelectorAll('.contact-item, .social-item, .action-btn');
    
    touchElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
}

// Адаптация под размер экрана
function handleResize() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

// Обработчики событий
window.addEventListener('resize', handleResize);
window.addEventListener('orientationchange', handleResize);

// Инициализация обработчиков касаний
setupTouchHandlers();

// Обработка ошибок загрузки изображений
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        console.log('Ошибка загрузки изображения:', e.target.src);
        if (e.target.id === 'profile-photo') {
            // Локальный фолбэк для фото профиля
            e.target.src = 'images/profile1.jpg';
        } else if (e.target.classList.contains('custom-loading-gif')) {
            // Если не загрузилось видео/картинка загрузчика — скрыть и продолжить
            const loadingScreen = document.getElementById('loading-screen');
            setTimeout(() => loadingScreen && loadingScreen.classList.add('hidden'), 500);
        }
    }
}, true);

// Логирование успешной загрузки изображений
document.addEventListener('load', function(e) {
    if (e.target.tagName === 'IMG') {
        console.log('Изображение успешно загружено:', e.target.src);
    }
}, true);

// Добавление поддержки PWA (Progressive Web App)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Здесь можно зарегистрировать Service Worker для офлайн работы
        console.log('PWA support available');
    });
}

// Анимация прогресс-бара загрузки
// Прогресс-бар удалён вместе с оверлеем

// Добавление эффекта параллакса для фона
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('body');
    const speed = scrolled * 0.5;
    
    if (parallax) {
        parallax.style.backgroundPosition = `center ${speed}px`;
    }
});

// Улучшенная поддержка мобильных устройств
function enhanceMobileExperience() {
    // Предотвращение масштабирования при двойном касании
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Улучшение скролла на iOS
    document.body.style.webkitOverflowScrolling = 'touch';
}

// Инициализация улучшений для мобильных устройств
enhanceMobileExperience();
