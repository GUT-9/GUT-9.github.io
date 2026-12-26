document.querySelectorAll('.bili-wrapper').forEach(wrapper => {
    const cover = wrapper.querySelector('.video-cover');
    const template = wrapper.querySelector('template');
    const controls = wrapper.nextElementSibling;
    const status = controls.querySelector('[role="status"]');
    const retry = controls.querySelector('button');
    let player;
    let timer;

    function fail(reason) {
        clearTimeout(timer);
        player?.remove();
        player = null;
        cover.hidden = false;
        status.textContent = reason;
        retry.hidden = false;
    }

    function play() {
        clearTimeout(timer);
        player?.remove();
        if (!navigator.onLine) {
            fail('网络已断开，请联网后重试。');
            return;
        }
        cover.hidden = true;
        retry.hidden = true;
        status.textContent = '正在加载播放器…';
        const frame = template.content.querySelector('iframe').cloneNode();
        player = frame;
        frame.onerror = () => {
            if (frame === player) fail('播放器加载失败。');
        };
        frame.onload = () => {
            if (frame !== player) return;
            clearTimeout(timer);
            // 跨域 iframe 的 load 事件不能证明视频正常播放，始终保留重试和原站入口。
            status.textContent = '无法播放？';
            retry.hidden = false;
        };
        timer = setTimeout(() => fail('播放器加载超时。'), 15000);
        wrapper.append(frame);
    }

    cover.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        play();
    });
    retry.addEventListener('click', play);
});
