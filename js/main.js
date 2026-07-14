(function () {
    'use strict';

    /* ===== DOM refs ===== */
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.getElementById('modalClose');

    /* ===== Navbar ===== */
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });

    /* ===== Render cards ===== */
    function renderFilms() {
        const grid = document.getElementById('filmsGrid');
        grid.innerHTML = SITE_DATA.films.map((f, i) => `
            <div class="card reveal" data-index="film-${i}" style="animation-delay:${i * 0.1}s">
                <span class="card-year">${f.year}</span>
                <img class="card-img" src="${f.img}" alt="${f.title}" loading="lazy">
                <div class="card-body">
                    <div class="card-title">${f.title}</div>
                    <div class="card-sub">${f.director} · ${f.country}</div>
                </div>
            </div>
        `).join('');
    }

    function renderBooks() {
        const grid = document.getElementById('booksGrid');
        grid.innerHTML = SITE_DATA.books.map((b, i) => `
            <div class="card reveal" data-index="book-${i}">
                <img class="card-img" src="${b.img}" alt="${b.title}" loading="lazy">
                <div class="card-body">
                    <div class="card-title">${b.title}</div>
                    <div class="card-sub">${b.author} · ${b.country}</div>
                </div>
            </div>
        `).join('');
    }

    function renderPoetry() {
        const container = document.getElementById('poetryContainer');
        container.innerHTML = SITE_DATA.poetry.map((p, i) => `
            <div class="poem-card reveal" data-index="poem-${i}">
                <div class="poem-title">《${p.title}》</div>
                <div class="poem-author">${p.author} · ${p.source}</div>
                <div class="poem-text">${p.text.split('\n')[0]}<br>${p.text.split('\n')[1] || ''}<br>${p.text.split('\n')[2] || ''}</div>
                <div class="poem-source">点击阅读全文</div>
            </div>
        `).join('');
    }

    function renderPhotos() {
        const grid = document.getElementById('photoGrid');
        grid.innerHTML = SITE_DATA.photography.map((ph, i) => {
            let cls = 'photo-item reveal';
            if (i % 5 === 0) cls += ' tall';
            if (i % 7 === 0) cls += ' wide';
            return `
                <div class="${cls}" data-index="photo-${i}">
                    <img class="photo-img" src="${ph.img}" alt="${ph.title}" loading="lazy">
                    <div class="photo-caption">
                        <div class="photo-caption-title">${ph.title}</div>
                        <div class="photo-caption-sub">${ph.subtitle}</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    /* ===== Intersection Observer for reveal ===== */
    function observeReveal() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }

    /* ===== Modal ===== */
    function openModal(html) {
        modalBody.innerHTML = html;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeModal();
    });

    /* ===== Film modal ===== */
    document.getElementById('filmsGrid').addEventListener('click', e => {
        const card = e.target.closest('.card');
        if (!card) return;
        const idx = card.dataset.index;
        if (!idx || !idx.startsWith('film-')) return;
        const data = SITE_DATA.films[+idx.split('-')[1]];
        openModal(`
            <img class="modal-img" src="${data.img}" alt="${data.title}">
            <div class="modal-title">${data.title} <span style="font-size:0.9rem;color:#6b6763">${data.titleEn}</span></div>
            <div class="modal-sub">${data.director} · ${data.country} · ${data.year}</div>
            <div class="modal-desc">${data.desc}</div>
            <div class="modal-detail">${data.detail.replace(/\n/g, '<br>')}</div>
        `);
    });

    /* ===== Book modal ===== */
    document.getElementById('booksGrid').addEventListener('click', e => {
        const card = e.target.closest('.card');
        if (!card) return;
        const idx = card.dataset.index;
        if (!idx || !idx.startsWith('book-')) return;
        const data = SITE_DATA.books[+idx.split('-')[1]];
        openModal(`
            <img class="modal-img" src="${data.img}" alt="${data.title}">
            <div class="modal-title">《${data.title}》</div>
            <div class="modal-sub">${data.author} · ${data.country} · ${data.year}</div>
            <div class="modal-desc">${data.desc}</div>
            <div class="modal-detail">${data.detail.replace(/\n/g, '<br>')}</div>
        `);
    });

    /* ===== Poetry modal ===== */
    document.getElementById('poetryContainer').addEventListener('click', e => {
        const card = e.target.closest('.poem-card');
        if (!card) return;
        const idx = card.dataset.index;
        if (!idx || !idx.startsWith('poem-')) return;
        const data = SITE_DATA.poetry[+idx.split('-')[1]];
        openModal(`
            <div class="modal-title">《${data.title}》</div>
            <div class="modal-sub">${data.author} · ${data.source}</div>
            <div class="poem-full">${data.text}</div>
            <div class="modal-detail">${data.desc}</div>
        `);
    });

    /* ===== Photo modal ===== */
    document.getElementById('photoGrid').addEventListener('click', e => {
        const item = e.target.closest('.photo-item');
        if (!item) return;
        const idx = item.dataset.index;
        if (!idx || !idx.startsWith('photo-')) return;
        const data = SITE_DATA.photography[+idx.split('-')[1]];
        openModal(`
            <img class="modal-img" src="${data.img}" alt="${data.title}" style="max-height:400px;">
            <div class="modal-title">${data.title}</div>
            <div class="modal-sub">${data.subtitle}</div>
            <div class="modal-desc">${data.caption}</div>
        `);
    });

    /* ===== Smooth scroll for anchor links ===== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ===== Hero scroll click ===== */
    document.querySelector('.hero-scroll')?.addEventListener('click', () => {
        document.getElementById('films')?.scrollIntoView({ behavior: 'smooth' });
    });

    /* ===== Init ===== */
    renderFilms();
    renderBooks();
    renderPoetry();
    renderPhotos();

    // Observe after rendering
    requestAnimationFrame(() => {
        observeReveal();
        // check already-visible elements
        document.querySelectorAll('.reveal').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('visible');
            }
        });
    });

})();
