(() => {
    const links = [...document.querySelectorAll('.years a')];
    const sections = links.map(link => document.querySelector(link.hash));
    function trackYear() {
        const current = sections.filter(section => section.getBoundingClientRect().top <= 90).length - 1;
        links.forEach((link, i) => {
            if (i === Math.max(0, current)) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    window.addEventListener('scroll', trackYear, { passive: true });
    window.addEventListener('resize', trackYear);
    window.addEventListener('load', trackYear);
    trackYear();

    const images = [...document.querySelectorAll('.award img, .award_zjyn img, .award_dgb img')];
    const viewer = document.querySelector('.viewer');
    const stage = viewer.querySelector('.viewer-stage');
    const photo = stage.querySelector('img');
    const zoom = viewer.querySelector('[data-action=zoom]');
    let current = 0;

    function setZoom(enlarge) {
        const width = photo.getBoundingClientRect().width;
        stage.classList.toggle('zoomed', enlarge);
        photo.style.width = enlarge ? width * 2.5 + 'px' : '';
        zoom.textContent = enlarge ? '还原' : '放大';
        stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
        stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
    }

    function show(index) {
        current = (index + images.length) % images.length;
        const source = images[current];
        setZoom(false);
        photo.src = source.src;
        photo.alt = source.alt;
        viewer.querySelector('p').textContent = source.alt;
        viewer.querySelector('span').textContent = (current + 1) + ' / ' + images.length;
        if (!viewer.open) viewer.showModal();
    }

    images.forEach((image, i) => {
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-label', '查看大图：' + image.alt);
        image.title = '点击查看大图';
        image.addEventListener('click', () => show(i));
        image.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                show(i);
            }
        });
    });
    viewer.querySelector('[data-action=close]').onclick = () => viewer.close();
    viewer.querySelector('[data-action=prev]').onclick = () => show(current - 1);
    viewer.querySelector('[data-action=next]').onclick = () => show(current + 1);
    zoom.onclick = () => setZoom(!stage.classList.contains('zoomed'));
    photo.onclick = zoom.onclick;
    stage.onclick = event => { if (event.target === stage) viewer.close(); };
    viewer.onkeydown = event => {
        if (stage.classList.contains('zoomed')) return;
        if (event.key === 'ArrowLeft') show(current - 1);
        if (event.key === 'ArrowRight') show(current + 1);
    };
})();
