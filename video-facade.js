/* Click-to-load video: the poster is a local image, and the Wistia player is
   only created when a visitor presses play. Keeps the first paint light and
   means the videos still work if a player script is blocked until it is needed. */
(function () {
    'use strict';

    var PLAYER_SRC = 'https://fast.wistia.com/player.js';
    var playerScriptAdded = false;

    function ensurePlayerScript() {
        if (playerScriptAdded) return;
        playerScriptAdded = true;
        var script = document.createElement('script');
        script.src = PLAYER_SRC;
        script.async = true;
        document.head.appendChild(script);
    }

    function startWhenReady(player) {
        // The click that opened the player is the user gesture, so playback with
        // sound is allowed. The player defines itself asynchronously, so retry
        // briefly; if it never starts the poster and play button are still there.
        var tries = 0;
        var timer = window.setInterval(function () {
            tries += 1;
            var video = player.shadowRoot && player.shadowRoot.querySelector('video');
            if (video && !video.paused && video.currentTime > 0.2) {
                window.clearInterval(timer);
                return;
            }
            try {
                if (player.play) player.play();
            } catch (e) {
                /* leave the player's own play button for the visitor */
            }
            if (tries > 20) window.clearInterval(timer);
        }, 400);
    }

    function load(button) {
        var id = button.getAttribute('data-wistia-id');
        if (!id) return;
        var card = button.closest('.wistia-card') || button.parentNode;

        ensurePlayerScript();

        var module = document.createElement('script');
        module.type = 'module';
        module.src = 'https://fast.wistia.com/embed/' + id + '.js';
        document.head.appendChild(module);

        var player = document.createElement('wistia-player');
        player.setAttribute('media-id', id);
        player.className = 'video-embed-player';
        card.innerHTML = '';
        card.appendChild(player);

        startWhenReady(player);
    }

    document.addEventListener('click', function (event) {
        var button = event.target.closest ? event.target.closest('.video-facade') : null;
        if (!button) return;
        event.preventDefault();
        load(button);
    });
})();
