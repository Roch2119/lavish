// ==========================================
// SERVICES DATA — synced from brand price list
// ==========================================
const servicesData = {
    lashes: [
        {
            name: 'Hybrid Full Set',
            description: 'A blend of classic and volume for soft dimension and everyday glam.',
            price: '$120'
        },
        {
            name: 'Wet Full Set',
            description: 'Glossy, spiky wet-look lashes for a fresh modern finish.',
            price: '$130'
        },
        {
            name: 'Volume Full Set',
            description: 'Lightweight fans for soft, full glamour.',
            price: '$140'
        },
        {
            name: 'Mega Full Set',
            description: 'Dramatic, fluffy fans for maximum impact and fullness.',
            price: '$155'
        },
        {
            name: 'Hybrid 2 Week Fill',
            description: 'Maintenance refill to keep your hybrid set looking full.',
            price: '$85'
        },
        {
            name: 'Wet 2 Week Fill',
            description: 'Maintenance refill for your wet-look set.',
            price: '$85'
        },
        {
            name: 'Volume 2 Week Fill',
            description: 'Maintenance refill for your volume set.',
            price: '$85'
        },
        {
            name: 'Mega 2 Week Fill',
            description: 'Maintenance refill for your mega volume set.',
            price: '$95'
        },
        {
            name: '3 Week Fill',
            description: 'Extended fill window for sets still holding well.',
            price: '$105'
        },
        {
            name: 'Mini Fill Weekly',
            description: 'Quick weekly touch-up between full fills.',
            price: '$65'
        },
        {
            name: 'Lash Removal Only',
            description: 'Safe, gentle removal of existing extensions.',
            price: '$25'
        }
    ],
    lips: [
        {
            name: '0.5 ML Lip Enhancement',
            description: 'Subtle lip enhancement for soft shape and hydration.',
            price: '$175'
        },
        {
            name: '1 ML Lip Enhancement',
            description: 'Fuller lip enhancement for more defined volume.',
            price: '$250'
        },
        {
            name: 'Bestie Experience (1 ML each)',
            description: 'Book together — 1 ML each. Must come together.',
            price: '$200 ea'
        },
        {
            name: 'Mini Bestie Experience (0.5 ML each)',
            description: 'Book together — 0.5 ML each. Must come together.',
            price: '$150 ea'
        },
        {
            name: 'Lip Dissolver',
            description: 'Dissolving treatment for previous filler.',
            price: '$150'
        }
    ],
    products: [
        { name: 'Lip Liner', price: '$7' },
        { name: 'Lip Butter Balm', price: '$15' },
        { name: 'Lip Oil', price: '$15' },
        { name: 'Blush', price: '$10' },
        { name: 'Bronzer Duo Palette', price: '$20' },
        { name: 'Concealer', price: '$15' },
        { name: 'Lash Trays', price: '$13' },
        { name: 'Adhesive', price: '$45' }
    ]
};

// ==========================================
// RENDER SERVICES (rate-card rows)
// ==========================================
function renderServices(category) {
    const grid = document.getElementById('servicesGrid');
    const services = servicesData[category];

    grid.innerHTML = services.map((service, index) => `
        <div class="service-row" style="animation-delay: ${index * 0.06}s">
            <div class="service-top">
                <h3 class="service-name">${service.name}</h3>
                <span class="service-price">${service.price}</span>
            </div>
            ${service.description ? `<p class="service-description">${service.description}</p>` : ''}
        </div>
    `).join('');
}

document.querySelectorAll('.service-tab').forEach(tab => {
    tab.addEventListener('click', function () {
        document.querySelectorAll('.service-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        renderServices(this.dataset.category);
    });
});

renderServices('lashes');

// ==========================================
// NAV SCROLL STATE
// ==========================================
const siteNav = document.getElementById('siteNav');

function updateNavScroll() {
    if (window.scrollY > 40) {
        siteNav.classList.add('scrolled');
    } else {
        siteNav.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', updateNavScroll, { passive: true });
updateNavScroll();

// ==========================================
// MOBILE MENU
// ==========================================
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

function closeMobileMenu() {
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
}

function openMobileMenu() {
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
}

navToggle.addEventListener('click', () => {
    if (mobileMenu.classList.contains('open')) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
});

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// ==========================================
// LIGHTBOX
// ==========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || '';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
}

function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
    lightboxImg.src = '';
}

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        openLightbox(item.dataset.src, item.dataset.caption);
    });
});

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
        closeMobileMenu();
    }
});

// ==========================================
// POLICIES ACCORDION
// ==========================================
function togglePolicy(header) {
    const item = header.parentElement;
    const wasOpen = item.classList.contains('open');

    document.querySelectorAll('.policy-item').forEach(i => i.classList.remove('open'));

    if (!wasOpen) {
        item.classList.add('open');
    }
}

// ==========================================
// CALENDAR
// ==========================================
let currentDate = new Date();
let selectedDate = null;

function renderCalendar() {
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    document.getElementById('currentMonth').textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    let calendarHTML = '';

    for (let i = 0; i < firstDay; i++) {
        calendarHTML += '<div class="calendar-day disabled"></div>';
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const isToday = date.toDateString() === today.toDateString();
        const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();

        let classes = 'calendar-day';
        if (isPast) classes += ' disabled';
        if (isToday) classes += ' today';
        if (isSelected) classes += ' selected';

        calendarHTML += `<div class="${classes}" ${!isPast ? `onclick="selectDate(${year}, ${month}, ${day})"` : ''}>${day}</div>`;
    }

    document.getElementById('calendarDays').innerHTML = calendarHTML;
}

function selectDate(year, month, day) {
    selectedDate = new Date(year, month, day);
    renderCalendar();
}

function changeMonth(delta) {
    currentDate.setMonth(currentDate.getMonth() + delta);
    renderCalendar();
}

renderCalendar();

// ==========================================
// TIME SLOT SELECTION
// ==========================================
document.getElementById('timeSlots').addEventListener('click', function (e) {
    if (e.target.classList.contains('time-slot') && !e.target.classList.contains('unavailable')) {
        document.querySelectorAll('.time-slot').forEach(slot => slot.classList.remove('selected'));
        e.target.classList.add('selected');
    }
});

// ==========================================
// BOOKING & CONTACT HANDLERS
// ==========================================
function handleBooking() {
    alert('Thank you for your interest! This is a demo mockup. In production, this would connect to a real booking system.\n\nComing soon to Lavish x Beauty Co!');
}

function handleContactForm(event) {
    event.preventDefault();
    alert('Thank you for your message! This is a demo form. In production, this would send your message to the studio.\n\nWe\'ll be in touch soon!');
    event.target.reset();
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// ==========================================
// SMOOTH SCROLL FOR CTA / NAV LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const id = this.getAttribute('href');
        if (id === '#' || id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const offset = siteNav ? siteNav.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});
