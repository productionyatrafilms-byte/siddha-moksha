function cardsOffsets(sw) {
    var w = sw.el.offsetWidth;
    sw.params.slidesOffsetBefore = w * 120.4 / 1920;
    sw.params.slidesOffsetAfter = w * 111.2 / 1920;
}

var cardsSwiper = new Swiper('.cards-swiper', {
    slidesPerView: 'auto',
    spaceBetween: '11.625%',
    slidesOffsetBefore: document.querySelector('.cards-swiper').offsetWidth * 120.4 / 1920,
    slidesOffsetAfter: document.querySelector('.cards-swiper').offsetWidth * 111.2 / 1920,
    slidesPerGroup: 1,
    speed: 600,
    grabCursor: true,
    resistance: true,
    resistanceRatio: 0.85,
    keyboard: { enabled: true, onlyInViewport: true },
    navigation: { nextEl: '.cards-next', prevEl: '.cards-prev' },
    on: {
        beforeResize: cardsOffsets,
        touchStart: function () {
            $('.stage-rays').addClass('is-dragging');
        },
        touchEnd: function () {
            $('.stage-rays').removeClass('is-dragging');
        },
        progress: function (sw, progress) {
            $('.stage-rays').css('transform', 'translate(-50%, -50%) rotate(' + (progress * 1440) + 'deg)');
        }
    }
});

$('.cards-swiper').addClass('is-ready');

var detailSwipers = {};

function initDetail(key) {
    var view = $('[data-detail-view="' + key + '"]');
    if (!detailSwipers[key]) {
        detailSwipers[key] = new Swiper(view.find('.detail-swiper')[0], {
            speed: 600,
            grabCursor: true,
            navigation: { nextEl: view.find('.detail-next')[0], prevEl: view.find('.detail-prev')[0] },
            on: {
                slideChange: function (sw) {
                    playSlideVideo(sw.el, sw.activeIndex);
                    view.find('.detail-caption-text').each(function (i) {
                        $(this).toggleClass('is-active', i === sw.activeIndex).toggleClass('is-past', i < sw.activeIndex);
                    });
                }
            }
        });
    }
    detailSwipers[key].update();
    playSlideVideo(view.find('.detail-swiper')[0], detailSwipers[key].activeIndex);
    return view;
}

var morphing = false;

$('.quality-card[data-detail]').on('click', function () {
    if (morphing) {
        return;
    }
    morphing = true;
    var stage = $('.stage');
    var cardRect = this.getBoundingClientRect();
    $('.view-detail').hide();
    stage.addClass('is-morphing');
    var view = initDetail($(this).data('detail')).show();
    var frame = view.find('.detail-frame')[0];
    var end = frame.getBoundingClientRect();
    var dx = (cardRect.left - end.left) / end.width * 100;
    var dy = (cardRect.top - end.top) / end.height * 100;
    var sx = cardRect.width / end.width;
    var sy = cardRect.height / end.height;
    frame.style.transition = 'none';
    frame.style.transform = 'translate(' + dx + '%, ' + dy + '%) scale(' + sx + ', ' + sy + ')';
    frame.getBoundingClientRect();
    frame.style.transition = '';
    stage.addClass('is-morph-go');
    frame.style.transform = '';
    setTimeout(function () {
        stage.removeClass('is-morphing is-morph-go').addClass('is-detail');
        morphing = false;
    }, 700);
});

$('.detail-back').on('click', function () {
    $('.detail-swiper').each(function () {
        playSlideVideo(this, -1);
    });
    $('.stage').removeClass('is-detail');
    $('.view-detail').hide();
    cardsSwiper.update();
});
