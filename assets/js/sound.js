(function () {
    var base = './assets/audio/';
    var files = {
        pop: 'pop.mp3',
        swiper: 'swiper.mp3',
        topic: 'topic.mp3',
        transition: 'transistion-click.mp3',
        pranam: 'pranam.mp3',
        English: 'Eng.mpeg',
        Hindi: 'Hin.mpeg',
        Gujrati: 'Guj.mpeg'
    };
    var audios = {};
    var cutTimer = null;
    var lastAudio = null;

    Object.keys(files).forEach(function (name) {
        var audio = new Audio(base + files[name]);
        audio.preload = 'auto';
        audios[name] = audio;
    });

    function stopAll(except) {
        clearTimeout(cutTimer);
        Object.keys(audios).forEach(function (key) {
            if (audios[key] !== except) {
                audios[key].pause();
                audios[key].currentTime = 0;
            }
        });
    }

    function play(name, limit) {
        var audio = audios[name];
        if (!audio) {
            return null;
        }
        stopAll(audio);
        audio.currentTime = 0;
        audio.play().catch(function () {});
        if (limit) {
            cutTimer = setTimeout(function () {
                audio.pause();
                audio.currentTime = 0;
            }, limit);
        }
        return audio;
    }

    function goAfter(href, audio, wait) {
        var done = false;
        function go() {
            if (!done) {
                done = true;
                window.location.href = href;
            }
        }
        if (audio) {
            audio.addEventListener('ended', go, { once: true });
        }
        setTimeout(go, wait);
    }

    window.SiteSound = { play: play, goAfter: goAfter };

    function closest(el, selector) {
        return el && el.closest ? el.closest(selector) : null;
    }

    /* 1) capture phase: make the sound at once */
    document.addEventListener('click', function (event) {
        var t = event.target;
        lastAudio = null;

        /* language buttons E / H / G (the label click also reaches the radio, so listen on the radio) */
        if (t.matches && t.matches('#language input')) {
            play(t.value);
            return;
        }

        /* slide arrows */
        if (closest(t, '.arrow-btn')) {
            play('swiper');
            return;
        }

        /* the Pranam arrow opens the Pranam page */
        if (closest(t, '.pranam-arrow')) {
            lastAudio = play('swiper');
            return;
        }

        /* Pranam page: the back arrow says pop, the Home button stays silent */
        if (closest(t, '.pranam-back')) {
            lastAudio = play('pop');
            return;
        }
        if (closest(t, '.pranam-home')) {
            return;
        }

        /* home icon (top left) and the back arrow inside a card view */
        if (closest(t, '.back-btn, .detail-back')) {
            lastAudio = play('pop');
            return;
        }

        /* the intro on the home page */
        if (closest(t, '.home-buddha-center')) {
            play('transition');
            return;
        }

        /* menu buttons and corner pills: 1 second of the topic sound, then the page opens */
        if (closest(t, '.enter-btn')) {
            lastAudio = play('topic', 1000);
            return;
        }

        /* a card that opens its detail view */
        if (closest(t, '.quality-card')) {
            play('topic', 1000);
        }
    }, true);

    /* 2) bubble phase: hold a link back until its sound has been heard,
          unless the page's own code already handled the click */
    document.addEventListener('click', function (event) {
        if (!lastAudio || event.defaultPrevented) {
            return;
        }
        var link = closest(event.target, 'a[href]');
        var href = link && link.getAttribute('href');
        if (!href || href === '#') {
            return;
        }
        event.preventDefault();
        goAfter(link.href, lastAudio, 1000);
        lastAudio = null;
    });

    /* the Pranam page plays its sound when it opens */
    var loadSound = document.body && document.body.getAttribute('data-load-sound');
    if (loadSound && audios[loadSound]) {
        audios[loadSound].play().catch(function () {
            ['click', 'keydown', 'touchstart'].forEach(function (type) {
                document.addEventListener(type, function () {
                    play(loadSound);
                }, { once: true });
            });
        });
    }
})();
