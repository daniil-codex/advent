(function () {
  var btn = document.getElementById('bonusBtn');
  var openDate = new Date(2026, 11, 27, 0, 0, 0);

  function updateBonus() {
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
        'Тайник Деда Мороза' +
        '<span class="shop-timer">Откроется через ' +
        d + ' д ' + p(h) + ':' + p(m) + ':' + p(s) +
        '</span>';

      return;
    }

    var passed = 0;

    for (var i = 1; i <= 27; i++) {
      if (openedDays.indexOf(i) >= 0) {
        passed++;
      }
    }

    if (passed < 27) {
      btn.disabled = true;

      btn.innerHTML =
        'Тайник Деда Мороза' +
        '<span class="shop-timer">' +
        'Пройди игры 1–27 (' + passed + '/27)' +
        '</span>';

      return;
    }

    btn.disabled = false;
    btn.textContent = 'Тайник Деда Мороза';
  }

  var page = document.getElementById('bonusPage');
  var close = document.getElementById('bonusClose');

  btn.addEventListener('click', function () {
  updateBonus();

  if (btn.disabled) return;

  page.classList.add('active');
  document.body.classList.add('shop-open');
  });

  close.addEventListener('click', function () {
  page.classList.remove('active');
  document.body.classList.remove('shop-open');
  });

  window.BONUS_GAMES = {};

var menu = document.getElementById('bonusMenu');
var area = document.getElementById('bonusGameArea');

function showBonusMenu() {
    area.innerHTML = '';
    menu.style.display = '';
    updateBonusCards();
}

function getCompletedBonus() {
  try {
    var data = JSON.parse(
      localStorage.getItem('adventBonus2026') || '[]'
    );

    return Array.isArray(data) ? data : [];
  } catch(e) {
    return [];
  }
}

function updateBonusCards() {
    const completed = getCompletedBonus();

    const cards = {
        rings: { id: 'bonusRings', day: 27 },
        ice: { id: 'bonusIce', day: 29 },
        squares: { id: 'bonusSquares', day: 31 }
    };

    Object.keys(cards).forEach(id => {
        const card = document.getElementById(cards[id].id);

        const locked = new Date() <
            new Date(2026, 11, cards[id].day);

        card.disabled = locked;

        card.classList.toggle(
            'bonus-completed',
            completed.includes(id)
        );

        card.querySelector('span').dataset.openLabel =
            locked ? `Откроется ${cards[id].day} декабря` : '';
    });
}

updateBonusCards();
setInterval(updateBonusCards, 1000);

function launchBonus(id) {
  var game = window.BONUS_GAMES[id];

  if (typeof game !== 'function') return;

  menu.style.display = 'none';
  area.innerHTML = '';

  var back = document.createElement('button');
  back.className = 'btn ghost';
  back.textContent = 'Назад';
  back.onclick = showBonusMenu;
  area.appendChild(back);

  var host = document.createElement('div');
  area.appendChild(host);

game(host, function () {

    if (host.querySelector('.bonus-result')) return;

    const completed = getCompletedBonus();
    const before = getTotalStars();
    const alreadyCompleted = completed.indexOf(id) !== -1;

    const result = document.createElement('div');
    result.className = 'bonus-result';

    if (!alreadyCompleted) {

        completed.push(id);

        try {
            localStorage.setItem(
                'adventBonus2026',
                JSON.stringify(completed)
            );
        } catch (e) {
            result.textContent = 'Не удалось сохранить награду';
            host.appendChild(result);
            return;
        }
    }

    updateProgress();

    if (alreadyCompleted) {
        result.innerHTML = `
            <i class="fa-solid fa-star"></i>
            Звезда уже получена
        `;
    } else {
        result.innerHTML = `
            <i class="fa-solid fa-star"></i>
            Звезда получена!
        `;
    }

    host.appendChild(result);
    const finishButton = document.createElement('button');
    finishButton.className = 'btn green';
    finishButton.textContent = 'Завершить';
    finishButton.onclick = showBonusMenu;

    host.appendChild(finishButton);
});
}

document.getElementById('bonusRings').onclick = function(){
  launchBonus('rings');
};

document.getElementById('bonusIce').onclick = function(){
  launchBonus('ice');
};

document.getElementById('bonusSquares').onclick = function(){
  launchBonus('squares');
};

close.addEventListener('click', showBonusMenu);
  updateBonus();
  setInterval(updateBonus, 1000);
})();