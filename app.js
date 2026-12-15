/* Iron Kingdom IP LLC — Evidence Log: the app layer.
   Added December 15, 2026 (visual + app layer). Loaded by every page.
   1) Registers the service worker (scope = this script's own folder, so the
      same file works from the root pages and from network/ pages alike).
   2) Drives the GET THE APP button: fires the browser's install prompt when
      the browser offers one; otherwise reveals the one-line manual
      instruction. The button is never decorative.
   3) Drives the copy buttons on the tech-support page: one tap copies the
      CID or the marker list, and the button says so when it has done it. */
(function () {
  var base = './';
  if (document.currentScript && document.currentScript.src) {
    base = document.currentScript.src.replace(/app\.js(?:\?.*)?$/, '');
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(base + 'sw.js', { scope: base }).catch(function () {});
    });
  }

  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    deferredPrompt = event;
  });
  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
  });

  function flashCopied(button) {
    if (!button.getAttribute('data-label')) {
      button.setAttribute('data-label', button.textContent);
    }
    button.textContent = 'COPIED — NOW PASTE IT IN YOUR SEARCH';
    window.setTimeout(function () {
      button.textContent = button.getAttribute('data-label');
    }, 2400);
  }

  function copyText(text, button) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
      flashCopied(button);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        flashCopied(button);
      }, fallback);
    } else {
      fallback();
    }
  }

  document.addEventListener('click', function (event) {
    var node = event.target;
    while (node && node !== document) {
      if (node.id === 'ik-install-btn') {
        event.preventDefault();
        if (deferredPrompt) {
          deferredPrompt.prompt();
          deferredPrompt.userChoice.then(function () { deferredPrompt = null; });
        } else {
          var help = document.getElementById('ik-install-help');
          if (help) {
            help.style.display = 'block';
            help.scrollIntoView({ block: 'center' });
          }
        }
        return;
      }
      if (node.classList && node.classList.contains('copybtn')) {
        event.preventDefault();
        copyText(node.getAttribute('data-copy') || '', node);
        return;
      }
      node = node.parentElement;
    }
  });
})();
