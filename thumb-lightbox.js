/* Thumbnail lightbox: click a High-CTR thumbnail to see it full size.
   The row markup and layout stay as they are; this only adds the overlay
   behaviour, keyboard support and focus handling. */
(function () {
    'use strict';

    var row = document.getElementById('thumbRow');
    var box = document.getElementById('thumbLightbox');
    var stage = document.getElementById('thumbLightboxStage');
    if (!row || !box) return;

    var img = document.getElementById('thumbLightboxImg');
    var counter = document.getElementById('thumbLightboxCount');
    var btnClose = document.getElementById('thumbLightboxClose');
    var btnPrev = document.getElementById('thumbLightboxPrev');
    var btnNext = document.getElementById('thumbLightboxNext');

    var thumbs = Array.prototype.slice.call(row.querySelectorAll('.thumb-card img'));
    if (!thumbs.length) return;

    var index = 0;
    var lastFocus = null;

    thumbs.forEach(function (thumb, i) {
        var card = thumb.closest('.thumb-card');
        if (!card) return;

        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', 'Enlarge ' + (thumb.getAttribute('alt') || 'thumbnail ' + (i + 1)));

        card.addEventListener('click', function () { open(i, card); });
        card.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
                event.preventDefault();
                open(i, card);
            }
        });
    });

    function show(i) {
        index = (i + thumbs.length) % thumbs.length;
        var thumb = thumbs[index];
        img.src = thumb.currentSrc || thumb.src;
        img.alt = thumb.getAttribute('alt') || '';
        counter.textContent = (index + 1) + ' / ' + thumbs.length;
    }

    function isOpen() {
        return !box.hidden;
    }

    function open(i, trigger) {
        lastFocus = trigger || null;
        show(i);
        box.hidden = false;
        document.body.classList.add('thumb-lightbox-open');
        btnClose.focus();
    }

    function close() {
        if (!isOpen()) return;
        box.hidden = true;
        document.body.classList.remove('thumb-lightbox-open');
        img.removeAttribute('src');
        if (lastFocus && lastFocus.focus) lastFocus.focus();
        lastFocus = null;
    }

    btnClose.addEventListener('click', close);
    btnPrev.addEventListener('click', function () { show(index - 1); });
    btnNext.addEventListener('click', function () { show(index + 1); });

    // A click on the dark backdrop closes; clicks on the image or a button do not.
    box.addEventListener('click', function (event) {
        if (event.target === box) close();
    });

    document.addEventListener('keydown', function (event) {
        if (!isOpen()) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            close();
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            show(index - 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            show(index + 1);
        } else if (event.key === 'Tab') {
            // Keep Tab inside the dialog: the page behind it is not reachable
            // while the preview is open.
            var order = [btnClose, btnPrev, btnNext];
            var first = order[0];
            var last = order[order.length - 1];
            if (order.indexOf(document.activeElement) === -1) {
                event.preventDefault();
                first.focus();
            } else if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });
})();
