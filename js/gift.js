(function () {
  var btn = document.getElementById('giftBtn');
  var page = document.getElementById('giftPage');
  var video = document.getElementById('giftVideo');
  var close = document.getElementById('giftClose');

  var openDate = new Date(2026, 11, 31, 0, 0, 0);
  var videoUrl = './video/Advent_2027.mp4';

  var unlocked = false;

  try {
    unlocked = localStorage.getItem('adventGift2027') === '1';
  } catch (e) {}

  function updateGift() {
    var diff = openDate - new Date();

    if (diff > 0) {
      var d = Math.floor(diff / 86400000);
      var h = Math.floor(diff / 3600000) % 24;
      var m = Math.floor(diff / 60000) % 60;
      var s = Math.floor(diff / 1000) % 60;

      function p(v) {
        return String(v).padStart(2, '0');
      }

      btn.disabled = true;

      btn.innerHTML =
        'Новогодний подарок' +
        '<span class="shop-timer">Откроется через ' +
        d + ' д ' + p(h) + ':' + p(m) + ':' + p(s) +
        '</span>';

      return;
    }

    if (openedDays.indexOf(31) >= 0 && !unlocked) {
      unlocked = true;

      try {
        localStorage.setItem('adventGift2027', '1');
      } catch (e) {}
    }

    if (!unlocked) {
      btn.disabled = true;
      btn.innerHTML =
        'Новогодний подарок' +
        '<span class="shop-timer">' +
        'Пройди 31-ю игру, чтобы получить подарок</span>';

      return;
    }

    btn.disabled = false;
    btn.textContent = 'Новогодний подарок';
  }

  btn.addEventListener('click', function () {
    updateGift();

    if (btn.disabled) return;

    page.classList.add('active');
    document.body.classList.add('shop-open');

    if (!video.hasAttribute('src')) {
      video.src = videoUrl;
    }

    video.play().catch(function () {});
  });

  close.addEventListener('click', function () {
    video.pause();
    page.classList.remove('active');
    document.body.classList.remove('shop-open');
  });

  updateGift();
  setInterval(updateGift, 1000);
})();