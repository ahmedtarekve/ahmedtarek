// --- Projects Database (Wistia Portfolio) ---

// Video cards are click-to-load facades (see video-facade.js); only the grid styling is injected here.
(function injectPortfolioStyles() {

    const gridStyle = document.createElement('style');
    gridStyle.innerHTML = `
        .portfolio-grid .portfolio-item {
            width: 100% !important;
            border-radius: 16px;
            overflow: hidden;
            background: #000;
            border: 1px solid rgba(255, 255, 255, 0.06);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
            transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .portfolio-grid .portfolio-item:hover {
            transform: translateY(-5px);
            border-color: rgba(245, 158, 11, 0.5);
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.6), 0 0 15px rgba(245, 158, 11, 0.15);
        }
        .portfolio-grid .portfolio-item .video-facade {
            width: 100%;
            height: 100%;
            display: block;
            border-radius: 16px;
        }
        .portfolio-grid .portfolio-item wistia-player {
            width: 100%;
            height: 100%;
            display: block;
            border-radius: 16px;
        }
    `;
    document.head.appendChild(gridStyle);
})();

const allProjects = [
    // Featured: newest video (no category picked yet; shows under All Projects)
    {
        categories: ['all'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="lkmfcstwkx" aria-label="Play portfolio video">
                <img src="posters/lkmfcstwkx.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Previous featured video (no category picked yet; shows under All Projects)
    {
        categories: ['all'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="wc9px3ta86" aria-label="Play portfolio video">
                <img src="posters/wc9px3ta86.jpg" alt="" width="800" height="343" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 1
    {
        categories: ['all', 'brand-film'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="hj3b7jyhnn" aria-label="Play portfolio video">
                <img src="posters/hj3b7jyhnn.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 2
    {
        categories: ['all', 'documentaries'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="k7hxbxu0xg" aria-label="Play portfolio video">
                <img src="posters/k7hxbxu0xg.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 4
    {
        categories: ['all', 'documentaries'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="2iwbvfxy6f" aria-label="Play portfolio video">
                <img src="posters/2iwbvfxy6f.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 5
    {
        categories: ['all', 'essays'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="gmv249blvf" aria-label="Play portfolio video">
                <img src="posters/gmv249blvf.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 6
    {
        categories: ['all', 'shorts'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="fqxv163bbz" aria-label="Play portfolio video">
                <img src="posters/fqxv163bbz.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 7
    {
        categories: ['all', 'brand-film'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="qhwc9gl51m" aria-label="Play portfolio video">
                <img src="posters/qhwc9gl51m.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 8
    {
        categories: ['all', 'talking-head-motion'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="hd9m9z4vym" aria-label="Play portfolio video">
                <img src="posters/hd9m9z4vym.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 9
    {
        categories: ['all', 'essays'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="21k7u1z5i9" aria-label="Play portfolio video">
                <img src="posters/21k7u1z5i9.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 10
    {
        categories: ['all', 'shorts'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="vi31qw5ax5" aria-label="Play portfolio video">
                <img src="posters/vi31qw5ax5.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 11
    {
        categories: ['all', 'essays'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="bbftrbwlvt" aria-label="Play portfolio video">
                <img src="posters/bbftrbwlvt.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 12
    {
        categories: ['all', 'shorts'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="406or55x14" aria-label="Play portfolio video">
                <img src="posters/406or55x14.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 13
    {
        categories: ['all', 'documentaries'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="cstgmadioi" aria-label="Play portfolio video">
                <img src="posters/cstgmadioi.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 14
    {
        categories: ['all', 'shorts'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="dbbn6z6jjk" aria-label="Play portfolio video">
                <img src="posters/dbbn6z6jjk.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 15
    {
        categories: ['all', 'essays'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="4k5p6sjhd7" aria-label="Play portfolio video">
                <img src="posters/4k5p6sjhd7.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 16
    {
        categories: ['all', 'talking-head-motion'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="uni6my2jzd" aria-label="Play portfolio video">
                <img src="posters/uni6my2jzd.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 17
    {
        categories: ['all', 'essays'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="5oswhc6zhj" aria-label="Play portfolio video">
                <img src="posters/5oswhc6zhj.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 18
    {
        categories: ['all', 'talking-head-motion'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="y43pz9lezv" aria-label="Play portfolio video">
                <img src="posters/y43pz9lezv.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 19
    {
        categories: ['all', 'essays'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="frzqz0a5fa" aria-label="Play portfolio video">
                <img src="posters/frzqz0a5fa.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 20
    {
        categories: ['all', 'documentaries'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="8ufr08olrf" aria-label="Play portfolio video">
                <img src="posters/8ufr08olrf.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },

    // Video 21
    {
        categories: ['all', 'talking-head-motion'],
        type: 'horizontal',
        content: `
            <button class="video-facade" type="button" data-wistia-id="rmktfrlg68" aria-label="Play portfolio video">
                <img src="posters/rmktfrlg68.jpg" alt="" width="800" height="450" loading="lazy" decoding="async">
                <span class="video-facade-play" aria-hidden="true"><i class="fas fa-play"></i></span>
            </button>
        `
    },
];
