window.BONUS_GAMES.ice = function (host, finish) {

    const levels = [
        [
            'RDRUU',
            'UDLUL',
            'UDDUL',
            'RRRRR',
            'UDLUL'
        ],
        [
            'LLLLLL',
            'UUUDLL',
            'UDUDUL',
            'ULULLD',
            'URDDUD',
            'RRRRDR'
        ],
        [
            'RRRRURD',
            'RRRRRRD',
            'DUUULUD',
            'DLUURUD',
            'DULLRUD',
            'LLLLLLL',
            'LLUUUUR'
        ]
    ];

    const directions = {
        U: [-1, 0],
        D: [1, 0],
        L: [0, -1],
        R: [0, 1]
    };

    const icons = {
        U: 'fa-arrow-up',
        D: 'fa-arrow-down',
        L: 'fa-arrow-left',
        R: 'fa-arrow-right'
    };

    let round = 0;
    let state = [];
    let remaining = 0;
    let locked = false;

    host.innerHTML = `
        <div class="bi-game">

            <h2>Ледяная ловушка</h2>

            <div class="bi-round"></div>

            <p class="bi-description">
                Убери все блоки, освобождая им путь.
            </p>

            <div class="bi-board"></div>

            <div class="bi-message"></div>

            <button class="btn ghost bi-reset">
                <i class="fa-solid fa-arrow-rotate-left"></i>
                Начать заново
            </button>

            <button class="btn green bi-next" hidden>
                Следующий раунд
            </button>

        </div>
    `;

    const board = host.querySelector('.bi-board');
    const roundLabel = host.querySelector('.bi-round');
    const message = host.querySelector('.bi-message');
    const reset = host.querySelector('.bi-reset');
    const next = host.querySelector('.bi-next');

    function startRound() {

        locked = false;

        state = levels[round].map(row => row.split(''));

        const size = state.length;

        remaining = size * size;

        board.innerHTML = '';
        board.style.setProperty('--bi-size', size);

        roundLabel.textContent =
            `Раунд ${round + 1} из ${levels.length}`;

        next.hidden = true;
        reset.hidden = false;
        reset.disabled = false;

        updateMessage();

        state.forEach((row, r) => {

            row.forEach((direction, c) => {

                const cell = document.createElement('div');
                cell.className = 'bi-cell';

                const block = document.createElement('button');
                block.className = 'bi-block';

                block.innerHTML = `
                    <i class="fa-solid ${icons[direction]}"></i>
                `;

                block.onclick = () => move(r, c, block);

                cell.appendChild(block);
                board.appendChild(cell);
            });
        });
    }

    function canMove(r, c) {

        const direction = state[r][c];

        if (!direction) return false;

        const [dr, dc] = directions[direction];
        const size = state.length;

        let nr = r + dr;
        let nc = c + dc;

        while (
            nr >= 0 && nr < size &&
            nc >= 0 && nc < size
        ) {

            if (state[nr][nc]) return false;

            nr += dr;
            nc += dc;
        }

        return true;
    }

    function move(r, c, block) {

        if (locked || !state[r][c]) return;

        if (!canMove(r, c)) {

            block.classList.remove('bi-blocked');

            void block.offsetWidth;

            block.classList.add('bi-blocked');

            return;
        }

        const [dr, dc] = directions[state[r][c]];

        state[r][c] = null;
        remaining--;

        block.disabled = true;

        block.style.setProperty(
            '--bi-x',
            dc * board.clientWidth + 'px'
        );

        block.style.setProperty(
            '--bi-y',
            dr * board.clientHeight + 'px'
        );

        block.classList.remove('bi-blocked');
        block.classList.add('bi-moving');

        setTimeout(() => block.remove(), 300);

        updateMessage();

        if (remaining === 0) {

            locked = true;
            reset.disabled = true;

            if (round === levels.length - 1) {

                reset.hidden = true;
                next.hidden = true;

                finish();

            } else {

                message.textContent = 'Раунд пройден!';
                next.hidden = false;
            }
        }
    }

    function updateMessage() {

        message.textContent =
            `Блоков осталось: ${remaining}`;
    }

    reset.onclick = startRound;

    next.onclick = () => {
        round++;
        startRound();
    };

    startRound();
};