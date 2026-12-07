/* index_new.html 전용 스크립트: 이미지 뷰어, 사이트 미리보기 */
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
})();
