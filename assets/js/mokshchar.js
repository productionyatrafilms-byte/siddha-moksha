var detailSwiper = new Swiper('.detail-swiper', {
    speed: 600,
    grabCursor: true,
    keyboard: { enabled: true, onlyInViewport: true },
    navigation: { nextEl: '.detail-next', prevEl: '.detail-prev' },
    on: {
        slideChange: function (sw) {
            $('.pranam-arrow').toggleClass('is-visible', sw.isEnd);
            $('.detail-caption-text').each(function (i) {
                $(this).toggleClass('is-active', i === sw.activeIndex).toggleClass('is-past', i < sw.activeIndex);
            });
        }
    }
});
