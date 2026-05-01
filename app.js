const COMPANY_DATA = {
    about: "Макеевкокс — градообразующее предприятие с богатой историей, которое наращивает мощности и увеличивает ассортимент производимой продукции. Завод стабильно производит коксохимическую продукцию, которая реализуется как внутри ЮГМК, так и на внешнем рынке.",
    stats: [
        { value: "1.2 млн", label: "тонн кокса в год", icon: "fa-solid fa-industry" },
        { value: "2 500+", label: "сотрудников", icon: "fa-solid fa-users" },
        { value: "90+", label: "лет истории", icon: "fa-solid fa-clock" },
        { value: "15", label: "коксовых печей", icon: "fa-solid fa-fire-flame-curved" }
    ],
    history: [
        { year: "1934", title: "Основание завода", desc: "Введена в эксплуатацию первая коксовая батарея" },
        { year: "1955", title: "Расширение производства", desc: "Построена новая коксовая батарея №3" },
        { year: "1970", title: "Техническая модернизация", desc: "Полная реконструкция оборудования" },
        { year: "1998", title: "Приватизация", desc: "Переход в состав ЮГМК" },
        { year: "2015", title: "Модернизация", desc: "Внедрение современных технологий" },
        { year: "2021", title: "Новое развитие", desc: "Увеличение объёмов производства" }
    ],
    products: [
        { name: "Кокс металлургический", img: "/images/product1.jpg", desc: "Основной продукт предприятия, используемый в металлургии", specs: ["Фракция 30-80мм", "Влажность 5-6%", "Зольность 12-13%"] },
        { name: "Кокс литейный", img: "/images/product2.jpg", desc: "Высококачественный кокс для литейного производства", specs: ["Фракция 25-60мм", "Низкая зольность", "Высокая прочность"] },
        { name: "Смола каменноугольная", img: "/images/product3.jpg", desc: "Химическое сырьё для различных отраслей", specs: ["Смолянистость 18-22%", "Влага до 2%", "Фенолы 3-5%"] },
        { name: "Аммиак", img: "/images/product4.jpg", desc: "Производство удобрений и химических продуктов", specs: ["Концентрация 98%", "Жидкий аммиак", "Сельхозхимия"] },
        { name: "Бензол", img: "/images/product5.jpg", desc: "Сырьё для нефтехимии", specs: ["Чистота 99%", "Сырой бензол", "Химическая промышленность"] },
        { name: "Коксовый орех", img: "/images/product6.jpg", desc: "Фракция 10-25мм для литейной промышленности", specs: ["Мелкая фракция", "Высокая теплота", "Литейное производство"] }
    ],
    specs: [
        { param: "Влажность", value: "5-6%", norm: "ГОСТ 54247-2010" },
        { param: "Зольность", value: "12-13%", norm: "ГОСТ 54247-2010" },
        { param: "Летучие вещества", value: "1,5-2,5%", norm: "ГОСТ 54247-2010" },
        { param: "Прочность", value: "85-90%", norm: "ГОСТ 54247-2010" },
        { param: "Фракция", value: "30-80 мм", norm: "ТУ 14-11-247-98" }
    ],
    shops: [
        { name: "Коксовый цех", img: "/images/item-img1.jpg", desc: "Основное производство кокса. Обслуживание коксовых батарей и печей.", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80" },
        { name: "Цех улавливания", img: "/images/item-img2.jpg", desc: "Переработка побочных продуктов коксования. Производство химической продукции.", image: "https://images.unsplash.com/photo-1535189041504-fe9798a0c4b6?w=400&q=80" },
        { name: "Ремонтно-механический цех", img: "/images/item-img3.jpg", desc: "Обслуживание и ремонт производственного оборудования.", image: "https://images.unsplash.com/photo-1565610222536-ef125c59da2e?w=400&q=80" },
        { name: "Энергоцех", img: "/images/item-img4.jpg", desc: "Обеспечение производства электроэнергией и теплом.", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&q=80" }
    ],
    enterprises: [
        { name: "Алчевский металлургический комбинат", desc: "Крупнейшее предприятие чёрной металлургии Донбасса", icon: "fa-solid fa-city" },
        { name: "Енакиевский металлургический завод", desc: "Один из старейших промышленных очагов Донбасса", icon: "fa-solid fa-industry" },
        { name: "Стахановский завод ферросплавов", desc: "Крупнейший производитель ферросплавов в ЛНР и ДНР", icon: "fa-solid fa-bolt" },
        { name: "Ясиновский коксохимический завод", desc: "Перворец послевоенных пятилеток", icon: "fa-solid fa-fire" },
        { name: "Комсомольское рудоуправление", desc: "Крупнейший производитель флюсового известняка", icon: "fa-solid fa-mountain" },
        { name: "Макеевский металлургический завод", desc: "Производство арматурного проката и катанки", icon: "fa-solid fa-gears" }
    ],
    contacts: {
        address: "ДНР, г. Макеевка, Донецкое шоссе, 1",
        phone: "+7 (949) 123-45-67",
        email: "makeevkoks@ygmk.ru"
    },
    vacancies: [
        { title: "Коксовщик", salary: "от 45 000 ₽", desc: "Обслуживание коксовых печей, контроль технологического процесса", location: "г. Макеевка", type: "Полная занятость" },
        { title: "Мастер смены", salary: "от 60 000 ₽", desc: "Управление производственным участком, контроль качества", location: "г. Макеевка", type: "Полная занятость" },
        { title: "Инженер-технолог", salary: "от 55 000 ₽", desc: "Разработка технологических процессов, оптимизация производства", location: "г. Макеевка", type: "Полная занятость" },
        { title: "Электромонтёр", salary: "от 40 000 ₽", desc: "Обслуживание электрооборудования, ремонтные работы", location: "г. Макеевка", type: "Полная занятость" }
    ]
};

function initData() {
    const data = localStorage.getItem('makeevkoks_data');
    if (!data) {
        localStorage.setItem('makeevkoks_data', JSON.stringify(COMPANY_DATA));
    }
}

function getData() {
    try {
        const data = localStorage.getItem('makeevkoks_data');
        if (!data) return COMPANY_DATA;
        const parsed = JSON.parse(data);
        if (!parsed.products) throw new Error('No products');
        return { ...COMPANY_DATA, ...parsed };
    } catch (e) {
        localStorage.removeItem('makeevkoks_data');
        return COMPANY_DATA;
    }
}

function initHeader() {
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    
    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            if (nav.style.display === 'flex') {
                nav.style.display = 'none';
            } else {
                nav.style.display = 'flex';
                nav.style.position = 'absolute';
                nav.style.top = '80px';
                nav.style.left = '0';
                nav.style.right = '0';
                nav.style.background = '#fff';
                nav.style.flexDirection = 'column';
                nav.style.padding = '20px';
                nav.style.boxShadow = 'var(--shadow)';
            }
        });
    }
}

function renderStats() {
    const statsGrid = document.getElementById('stats-grid');
    if (statsGrid) {
        const data = getData();
        const stats = data.stats || COMPANY_DATA.stats;
        statsGrid.innerHTML = stats.map(stat => `
            <div class="stat-card">
                <i class="${stat.icon} stat-card-icon"></i>
                <span class="stat-card-value">${stat.value}</span>
                <span class="stat-card-label">${stat.label}</span>
            </div>
        `).join('');
    }
}

function renderTimeline() {
    const timeline = document.getElementById('timeline');
    if (timeline) {
        const data = getData();
        const history = data.history || COMPANY_DATA.history;
        timeline.innerHTML = history.map(item => `
            <div class="timeline-item">
                <div class="timeline-year">${item.year}</div>
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <div class="timeline-card">
                        <h4>${item.title}</h4>
                        <p>${item.desc}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (productsGrid) {
        const data = getData();
        const products = data.products || COMPANY_DATA.products;
        const isPreview = document.querySelector('.products-preview') !== null;
        const displayProducts = isPreview ? products.slice(0, 3) : products;
        productsGrid.innerHTML = displayProducts.map((product, i) => `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.img || '/images/about.jpg'}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;">
                </div>
                <div class="product-content">
                    <h3>${product.name}</h3>
                    <p>${product.desc}</p>
                    <div class="product-specs">
                        ${(product.specs || []).map(spec => `<span class="spec-tag">${spec}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function renderSpecsTable() {
    const specsTable = document.getElementById('specs-table');
    if (specsTable) {
        const data = getData();
        specsTable.innerHTML = data.specs.map(spec => `
            <tr style="border-bottom: 1px solid var(--border);">
                <td style="padding: 16px 20px; font-weight: 600; color: var(--primary);">${spec.param}</td>
                <td style="padding: 16px 20px;">${spec.value}</td>
                <td style="padding: 16px 20px; color: var(--text-muted); font-size: 14px;">${spec.norm}</td>
            </tr>
        `).join('');
    }
}

function renderShops() {
    const shopsGrid = document.getElementById('shops-grid');
    if (shopsGrid) {
        const data = getData();
        const shops = data.shops || COMPANY_DATA.shops;
        shopsGrid.innerHTML = shops.map(shop => `
            <div class="shop-card">
                <div class="shop-image">
                    <img src="${shop.img || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80'}" alt="${shop.name}">
                </div>
                <div class="shop-content">
                    <h3>${shop.name}</h3>
                    <p>${shop.desc}</p>
                </div>
            </div>
        `).join('');
    }
}

function renderEnterprises() {
    const enterprisesGrid = document.getElementById('enterprises-grid');
    if (enterprisesGrid) {
        const data = getData();
        const enterprises = data.enterprises || COMPANY_DATA.enterprises;
        enterprisesGrid.innerHTML = enterprises.map(ent => `
            <div class="enterprise-card">
                <i class="${ent.icon} enterprise-icon"></i>
                <h3>${ent.name}</h3>
                <p>${ent.desc}</p>
            </div>
        `).join('');
    }
}

function renderContacts() {
    const contactsGrid = document.getElementById('contacts-grid');
    if (contactsGrid) {
        const data = getData();
        contactsGrid.innerHTML = `
            <div class="contact-card">
                <div class="contact-icon"><i class="fa-solid fa-location-dot"></i></div>
                <h3>Адрес</h3>
                <p>${data.contacts.address}</p>
            </div>
            <div class="contact-card">
                <div class="contact-icon"><i class="fa-solid fa-phone"></i></div>
                <h3>Телефон</h3>
                <p><a href="tel:${data.contacts.phone}">${data.contacts.phone}</a></p>
            </div>
            <div class="contact-card">
                <div class="contact-icon"><i class="fa-solid fa-envelope"></i></div>
                <h3>Email</h3>
                <p><a href="mailto:${data.contacts.email}">${data.contacts.email}</a></p>
            </div>
        `;
    }
}

function renderVacancies() {
    const vacanciesGrid = document.getElementById('vacancies-grid');
    if (vacanciesGrid) {
        const data = getData();
        vacanciesGrid.innerHTML = data.vacancies.map(vacancy => `
            <div class="vacancy-card">
                <div class="vacancy-header">
                    <h3 class="vacancy-title">${vacancy.title}</h3>
                    <span class="vacancy-salary">${vacancy.salary}</span>
                </div>
                <p class="vacancy-desc">${vacancy.desc}</p>
                <div class="vacancy-meta">
                    <span><i class="fa-solid fa-location-dot"></i> ${vacancy.location}</span>
                    <span><i class="fa-solid fa-clock"></i> ${vacancy.type}</span>
                </div>
            </div>
        `).join('');
    }
}

function initForms() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.');
            contactForm.reset();
        });
    }

    const vacancyForm = document.getElementById('vacancy-form');
    if (vacancyForm) {
        vacancyForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Спасибо! Ваше резюме отправлено. Мы свяжемся с вами в ближайшее время.');
            vacancyForm.reset();
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initData();
    initHeader();
    initMobileMenu();
    renderStats();
    renderTimeline();
    renderProducts();
    renderSpecsTable();
    renderShops();
    renderEnterprises();
    renderContacts();
    renderVacancies();
    initForms();
});