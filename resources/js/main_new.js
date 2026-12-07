/* index_new.html 전용 스크립트: 이미지 뷰어, 사이트 미리보기, 작업 이력, 메뉴, 스크롤 상태 */
(() => {
    const open = (dialog) => {
        dialog.showModal();
        document.documentElement.classList.add('is-locked');
    };

    document.querySelectorAll('dialog').forEach((dialog) => {
        dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
        dialog.addEventListener('close', () => document.documentElement.classList.remove('is-locked'));
    });

    /* ── 이미지 뷰어 ── */
    const gallery = document.getElementById('gallery');
    const stage = gallery.querySelector('.viewer__stage');
    const img = stage.querySelector('img');
    const steps = gallery.querySelectorAll('[data-step]');
    const zooms = gallery.querySelectorAll('[data-zoom]');
    let list = [], index = 0, scale = 1, title = '';

    function zoom(next) {
        scale = Math.max(1, Math.min(4, next));
        img.style.width = scale * 100 + '%';
        gallery.querySelector('[data-level]').textContent = scale * 100 + '%';
        zooms[0].disabled = scale === 1;
        zooms[1].disabled = scale === 4;
    }

    function show() {
        img.src = list[index];
        img.alt = `${title} 화면 ${index + 1}`;
        gallery.querySelector('[data-count]').textContent = `${index + 1} / ${list.length}`;
        steps[0].disabled = index === 0;
        steps[1].disabled = index === list.length - 1;
        stage.scrollTo(0, 0);
        zoom(1);
    }

    const move = (d) => {
        const next = index + d;
        if (next >= 0 && next < list.length) { index = next; show(); }
    };

    document.querySelectorAll('[data-gallery]').forEach((button) => {
        button.addEventListener('click', () => {
            list = button.dataset.gallery.split('|');
            title = button.dataset.title;
            index = 0;
            gallery.querySelector('h2').textContent = title;
            open(gallery);
            show();
        });
    });
    steps.forEach((b) => b.addEventListener('click', () => move(Number(b.dataset.step))));
    zooms.forEach((b) => b.addEventListener('click', () => zoom(scale + Number(b.dataset.zoom))));
    gallery.addEventListener('keydown', (e) => {
        /* 확대 상태에서 방향키는 스크롤에 사용 */
        if (e.key === 'ArrowLeft' && scale === 1) move(-1);
        if (e.key === 'ArrowRight' && scale === 1) move(1);
        if (e.key === '+' || e.key === '=') zoom(scale + 0.5);
        if (e.key === '-') zoom(scale - 0.5);
        if (e.key === '0') zoom(1);
    });

    /* ── 사이트 미리보기 ── */
    const CATALOG = {
        macrogen: [
            { label: '메인',   pc: 'project/macrogen/pc/html/macrogen/page-pc-01.html', mo: 'project/macrogen/mo/html/macrogen/page-mo-01.html' },
            { label: '회사소개', pc: 'project/macrogen/pc/html/macrogen/page-pc-02.html', mo: 'project/macrogen/mo/html/macrogen/page-mo-02.html' },
            { label: '연혁',   pc: 'project/macrogen/pc/html/macrogen/page-pc-03.html', mo: 'project/macrogen/mo/html/macrogen/page-mo-04.html' },
            { label: '비전',   pc: 'project/macrogen/pc/html/macrogen/page-pc-04.html', mo: 'project/macrogen/mo/html/macrogen/page-mo-03.html' }
        ],
        drg: [
            { label: '메인',       pc: 'project/drg/pc/html/drg/main.html',     mo: 'project/drg/mo/html/drg/main.html' },
            { label: 'AI 피부분석', pc: 'project/drg/pc/html/drg/sub-ai.html',   mo: 'project/drg/mo/html/drg/sub-ai.html' },
            { label: 'AI 분석결과', pc: 'project/drg/pc/html/drg/sub-ai2.html',  mo: 'project/drg/mo/html/drg/sub-ai2.html' },
            { label: 'AI 리포트',   pc: 'project/drg/pc/html/drg/sub-ai3.html',  mo: 'project/drg/mo/html/drg/sub-ai3.html' }
        ],
        cnr: [
            { label: '직원교육-봄', pc: 'project/cnr/html/main-01.html', mo: 'project/cnr/html/main-01.html' },
            { label: '직원교육-여름', pc: 'project/cnr/html/main-02.html', mo: 'project/cnr/html/main-02.html' },
            { label: '임원교육',   pc: 'project/cnr/html/main-03.html', mo: 'project/cnr/html/main-03.html' },
            { label: '안내사이트', pc: 'project/cnr/html/main-04.html', mo: 'project/cnr/html/main-04.html' }
        ],
        homelearn: [
            { label: '웹-메인',     pc: 'project/homelearn/web/html/page-01.html', mo: 'project/homelearn/web/html/page-01.html' },
            { label: '웹-추천학습', pc: 'project/homelearn/web/html/page-02.html', mo: 'project/homelearn/web/html/page-02.html' },
            { label: '웹-상품상세', pc: 'project/homelearn/web/html/page-03.html', mo: 'project/homelearn/web/html/page-03.html' },
            { label: '태블릿-수학완성', pc: 'project/homelearn/tablet/html/page-01.html' },
            { label: '태블릿-영어완성', pc: 'project/homelearn/tablet/html/page-02.html' },
            { label: '태블릿-영어완성 상세', pc: 'project/homelearn/tablet/html/page-03.html' }
        ]
    };

    const preview = document.getElementById('preview');
    const frame = preview.querySelector('iframe');
    const tabs = preview.querySelector('[data-tabs]');
    const devices = preview.querySelector('[data-devices]');
    const newTab = preview.querySelector('[data-newtab]');
    let pages = [], page = 0, device = 'pc';

    function render() {
        const current = pages[page];
        if (!current.mo) device = 'pc';
        devices.hidden = !current.mo;
        devices.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.device === device));
        tabs.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === page));
        preview.classList.toggle('is-mobile', device === 'mo');
        const src = current[device];
        frame.src = src;
        newTab.href = src;
    }

    document.querySelectorAll('[data-preview]').forEach((button) => {
        button.addEventListener('click', () => {
            pages = CATALOG[button.dataset.preview];
            page = 0;
            device = 'pc';
            tabs.replaceChildren(...pages.map((p, i) => {
                const tab = document.createElement('button');
                tab.type = 'button';
                tab.textContent = p.label;
                tab.addEventListener('click', () => { page = i; render(); });
                return tab;
            }));
            open(preview);
            render();
        });
    });
    devices.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { device = b.dataset.device; render(); }));
    preview.addEventListener('close', () => { frame.src = 'about:blank'; });

    // 작업 설명: 2줄 미리보기 + 더보기 / 전체 펼치기
    const descs = [...document.querySelectorAll('.log__desc')].map((box) => ({
        text: box.querySelector('p'),
        button: box.querySelector('.log__toggle'),
        expanded: false
    }));
    const allToggle = document.querySelector('.all-log__toggle');

    function setExpanded(item, expanded) {
        item.expanded = expanded;
        item.text.classList.toggle('is-clamped', !expanded);
        item.button.setAttribute('aria-expanded', expanded);
        item.button.querySelector('[data-label]').textContent = expanded ? '접기' : '더보기';
    }

    // 2줄 안에 끝나는 설명에는 버튼을 두지 않는다
    function updateButtons() {
        descs.forEach((item) => {
            if (!item.expanded) item.button.hidden = item.text.scrollHeight <= item.text.clientHeight + 1;
        });
    }

    function syncAllToggle() {
        const all = descs.every((item) => item.expanded || item.button.hidden);
        allToggle.setAttribute('aria-pressed', all);
        allToggle.textContent = all ? '전체 접기' : '전체 펼치기';
    }

    descs.forEach((item) => {
        setExpanded(item, false);
        item.button.addEventListener('click', () => { setExpanded(item, !item.expanded); syncAllToggle(); });
    });
    allToggle.addEventListener('click', () => {
        const expand = allToggle.getAttribute('aria-pressed') !== 'true';
        descs.forEach((item) => setExpanded(item, expand));
        updateButtons();
        syncAllToggle();
    });
    allToggle.hidden = false;
    new ResizeObserver(() => { updateButtons(); syncAllToggle(); }).observe(document.querySelector('.all-log__body'));
    document.fonts.ready.then(updateButtons);

    /* ── 모바일 메뉴 ── */
    const menu = document.getElementById('menu');
    document.querySelector('.header__menu').addEventListener('click', () => open(menu));
    /* 링크를 누르면 닫고 해당 섹션으로 이동 */
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
        menu.close();
        document.documentElement.classList.remove('is-locked');
    }));
    matchMedia('(min-width: 861px)').addEventListener('change', (e) => { if (e.matches && menu.open) menu.close(); });

    /* ── 헤더 배경색 · 현재 섹션 · 현재 연도 ── */
    const header = document.querySelector('.header');
    const themed = [...document.querySelectorAll('section[data-theme], footer[data-theme]')];
    const sections = ['about', 'projects', 'labs', 'career', 'contact'].map((id) => document.getElementById(id));
    const years = [...document.querySelectorAll('.log-year')];
    const yearNav = document.querySelector('.all-log__bar nav');
    const mark = (selector, id) => document.querySelectorAll(selector).forEach((a) => {
        if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
    });
    const last = (list, line) => list.filter((el) => el.getBoundingClientRect().top <= line).pop();

    let ticking = false;
    function onScroll() {
        ticking = false;
        const under = last(themed, header.offsetHeight * 0.8);
        header.dataset.theme = under ? under.dataset.theme : 'blush';
        header.classList.toggle('is-top', window.scrollY < 8);
        const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        const current = atEnd ? sections[sections.length - 1] : last(sections, window.innerHeight * 0.4);
        mark('.header__nav a, .menu a', current ? current.id : '');
        const year = last(years, window.innerHeight * 0.4);
        mark('.all-log__bar a', year ? year.id : '');
        /* 좁은 화면에서 현재 연도가 가려지지 않게 가로 위치만 맞춘다 */
        const active = yearNav.querySelector('[aria-current]');
        if (active) yearNav.scrollLeft = active.offsetLeft - (yearNav.clientWidth - active.offsetWidth) / 2;
    }
    const schedule = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    onScroll();

    /* ── 화면에 들어올 때 한 번만 재생 ──
       아직 화면 아래에 있는 요소만 미리 가려 두어, 보이던 것이 사라졌다 나타나지 않게 한다.
       작업 이미지 효과는 모바일에서 쓰지 않는다. */
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = matchMedia('(max-width: 680px)').matches;
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        reveal.unobserve(el);
        const image = el.querySelector('img');
        const play = () => requestAnimationFrame(() => el.classList.add('is-in'));
        if (!image) { play(); return; }
        /* 이미지 해석이 끝난 뒤에 움직여야 끊기지 않는다 */
        image.loading = 'eager';
        image.decode().then(play, play);
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => {
        if (calm || (small && el.dataset.reveal === 'image')) return;
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add('is-wait');
        reveal.observe(el);
    });
})();
