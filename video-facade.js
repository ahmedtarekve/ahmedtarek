/* Click-to-load video. The page ships a local poster and a play button; the
   video file is only requested once a visitor presses play, so the first paint
   stays light and no player script is loaded up front. Each video is served
   from its own Wistia delivery URL as a plain MP4. */
(function () {
    'use strict';

    var SOURCES = {
        "lkmfcstwkx": "https://embed-ssl.wistia.com/deliveries/32c047169d97901a4b0b61144298a7a2dd72484b.bin",
        "wc9px3ta86": "https://embed-ssl.wistia.com/deliveries/cbaff5ef9c80668c379143be3ce9a71b6599cb1f.bin",
        "fqxv163bbz": "https://embed-ssl.wistia.com/deliveries/c477c6a231b872050d326fd5f6a70c6e4bb8e1f1.bin",
        "hj3b7jyhnn": "https://embed-ssl.wistia.com/deliveries/7bd6077d67b4d8b8b4d32e3709dec9129c9c35d3.bin",
        "406or55x14": "https://embed-ssl.wistia.com/deliveries/d313fc2413e317ca0b092e52ee70f15d3e8a3fea.bin",
        "uni6my2jzd": "https://embed-ssl.wistia.com/deliveries/3ec98da807eef57627821feb389e7d363c38e653.bin",
        "21k7u1z5i9": "https://embed-ssl.wistia.com/deliveries/4de6935757793b4c7f7d4520c574d35081221ab7.bin",
        "frzqz0a5fa": "https://embed-ssl.wistia.com/deliveries/fd55bf2a872db01be556a2037c8f162a9b2b9967.bin",
        "y43pz9lezv": "https://embed-ssl.wistia.com/deliveries/17f72bf1001fd1a92b9fe236ae32bc9f23f19a8a.bin",
        "bbftrbwlvt": "https://embed-ssl.wistia.com/deliveries/e38b493adef8f8fecd17ba27babdd6bec99876b3.bin",
        "k7hxbxu0xg": "https://embed-ssl.wistia.com/deliveries/48cb75a340afa23bfcbd42e5a060154e7c724583.bin",
        "4k5p6sjhd7": "https://embed-ssl.wistia.com/deliveries/7349043d99dddcaa6ed105c0fafa6df6721f1856.bin",
        "5oswhc6zhj": "https://embed-ssl.wistia.com/deliveries/25d4c6f836d063c9ea3656ac8992694f16c3d717.bin",
        "rmktfrlg68": "https://embed-ssl.wistia.com/deliveries/1be4a9ac2d2a019518e14ab7f1fef9dc3f766769.bin",
        "gmv249blvf": "https://embed-ssl.wistia.com/deliveries/1a86b3bc7bba5357a58d1cee768e8c8080d3e15a.bin",
        "liotij8p16": "https://embed-ssl.wistia.com/deliveries/4560a9ecd1f3cb1da61aedcde19c677512c28bd0.bin",
        "qhwc9gl51m": "https://embed-ssl.wistia.com/deliveries/5549a9f6da32df4609f76d9b6c9658880a1646fb.bin",
        "hd9m9z4vym": "https://embed-ssl.wistia.com/deliveries/2697699734a8b2542aa54e90ce9380aa56b98760.bin",
        "cstgmadioi": "https://embed-ssl.wistia.com/deliveries/07c88972b53ea7e006d5cc4b294dbf3fbb903a93.bin",
        "dbbn6z6jjk": "https://embed-ssl.wistia.com/deliveries/1ca6ec6ce4ea249a2e3b818e48bc42ab93cf902f.bin",
        "vi31qw5ax5": "https://embed-ssl.wistia.com/deliveries/3036bf44dc6b1f468e4ccd17c8c101eb7a6763ce.bin",
        "8ufr08olrf": "https://embed-ssl.wistia.com/deliveries/cacff6093771d9ce656d5989e1c2ab1c472b66c9.bin",
        "2iwbvfxy6f": "https://embed-ssl.wistia.com/deliveries/8ab56e7736db951b48921b02990d204f6f8da4c8.bin"
    };

    function load(button) {
        var id = button.getAttribute('data-wistia-id');
        var src = SOURCES[id];
        if (!src) return;

        var card = button.closest('.wistia-card') || button.parentNode;
        var poster = button.querySelector('img');

        var video = document.createElement('video');
        video.className = 'video-embed-player';
        video.src = src;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.setAttribute('playsinline', '');
        video.preload = 'auto';
        if (poster) video.poster = poster.getAttribute('src');

        card.innerHTML = '';
        card.appendChild(video);

        // The click is the user gesture, so playback with sound is allowed.
        var attempt = video.play();
        if (attempt && attempt.catch) {
            attempt.catch(function () {
                video.muted = true;
                var retry = video.play();
                if (retry && retry.catch) retry.catch(function () {});
            });
        }
    }

    document.addEventListener('click', function (event) {
        var button = event.target.closest ? event.target.closest('.video-facade') : null;
        if (!button) return;
        event.preventDefault();
        load(button);
    });
})();
