window.BONUS_GAMES.squares = function (host, finish) {

    const levels = [
        {
            size: 4,
            moves: 3,
            target: 4,
            h: ['1010', '1110', '1110', '1000', '0000'],
            v: ['11110', '11110', '11000', '00000']
        },
        {
            size: 4,
            moves: 4,
            target: 5,
            h: ['1110', '1111', '1011', '1010', '0000'],
            v: ['11110', '11111', '11110', '00000']
        },
        {
            size: 4,
            moves: 5,
            target: 6,
            h: ['0011', '0000', '1111', '1000', '1100'],
            v: ['00101', '00101', '11100', '11100']
        }
    ];

    let round = 0;
    let filled = new Set();
    let selected = null;
    let history = [];
    let slots = new Map();
    let squares = [];
    let locked = false;

    host.innerHTML = `
        <div class="bs-game">

            <h2>Снежные квадраты</h2>

            <div class="bs-round"></div>

            <p class="bs-description">
                Выбери палочку, затем свободное место.
                Все палочки должны входить в квадраты.
            </p>

            <div class="bs-goal"></div>

            <div class="bs-board"></div>

            <div class="bs-counter"></div>

            <div class="bs-message"></div>

            <button class="btn ghost bs-undo">
                <i class="fa-solid fa-arrow-rotate-left"></i>
                Отменить ход
            </button>

            <button class="btn ghost bs-reset">
                Начать заново
            </button>

            <button class="btn green bs-next" hidden>
                Следующий раунд
            </button>

        </div>
    `;

    const board = host.querySelector('.bs-board');
    const roundLabel = host.querySelector('.bs-round');
    const goal = host.querySelector('.bs-goal');
    const counter = host.querySelector('.bs-counter');
    const message = host.querySelector('.bs-message');
    const reset = host.querySelector('.bs-reset');
    const undo = host.querySelector('.bs-undo');
    const next = host.querySelector('.bs-next');

    function key(type, r, c) {
        return `${type}:${r}:${c}`;
    }

    function startRound() {

        const level = levels[round];
        const n = level.size;

        filled = new Set();
        history = [];
        selected = null;
        slots = new Map();
        squares = [];
        locked = false;

        board.innerHTML = '';

        roundLabel.textContent =
            `Раунд ${round + 1} из ${levels.length}`;

        goal.textContent =
            `Получи ${level.target} квадрата(ов) за ${level.moves} ход(а)`;

        const step = 84 / n;

        for (let r = 0; r <= n; r++) {
            for (let c = 0; c <= n; c++) {

                const dot = document.createElement('span');

                dot.className = 'bs-dot';
                dot.style.left = (8 + c * step) + '%';
                dot.style.top = (8 + r * step) + '%';

                board.appendChild(dot);
            }
        }

        for (let r = 0; r <= n; r++) {
            for (let c = 0; c < n; c++) {

                createSlot('h', r, c, step);

                if (level.h[r][c] === '1') {
                    filled.add(key('h', r, c));
                }
            }
        }

        for (let r = 0; r < n; r++) {
            for (let c = 0; c <= n; c++) {

                createSlot('v', r, c, step);

                if (level.v[r][c] === '1') {
                    filled.add(key('v', r, c));
                }
            }
        }

        buildSquares(n);

        render();
    }

    function createSlot(type, r, c, step) {

        const id = key(type, r, c);
        const element = document.createElement('button');

        element.className = 'bs-slot bs-' + type;

        if (type === 'h') {

            element.style.left =
                (8 + (c + .5) * step) + '%';

            element.style.top =
                (8 + r * step) + '%';
            
            element.style.width = (step - 1.8) + '%';

        } else {

            element.style.left =
                (8 + c * step) + '%';

            element.style.top =
                (8 + (r + .5) * step) + '%';

            element.style.height = (step - 1.8) + '%';
        }

        element.onclick = () => selectSlot(id);

        slots.set(id, element);

        board.appendChild(element);
    }

    function buildSquares(n) {

        for (let size = 1; size <= n; size++) {

            for (let r = 0; r + size <= n; r++) {

                for (let c = 0; c + size <= n; c++) {

                    const edges = [];

                    for (let i = 0; i < size; i++) {

                        edges.push(key('h', r, c + i));

                        edges.push(key('h', r + size, c + i));

                        edges.push(key('v', r + i, c));

                        edges.push(key('v', r + i, c + size));
                    }

                    squares.push(edges);
                }
            }
        }
    }

    function analyze() {

        let count = 0;

        const used = new Set();

        squares.forEach(square => {

            if (square.every(id => filled.has(id))) {

                count++;

                square.forEach(id => used.add(id));
            }
        });

        return {
            count,
            allUsed: used.size === filled.size
        };
    }

    function selectSlot(id) {

        if (locked) return;

        if (history.length >= levels[round].moves) return;

        if (filled.has(id)) {

            selected = selected === id ? null : id;

        } else if (selected !== null) {

            history.push({
                from: selected,
                to: id
            });

            filled.delete(selected);
            filled.add(id);

            selected = null;
        }

        render();
    }

    function render() {

        const level = levels[round];

        const info = analyze();

        const exhausted =
            history.length >= level.moves;

        const won =
            info.count === level.target &&
            info.allUsed &&
            history.length === level.moves;

        const justWon = won && !locked;

        if (justWon) locked = true;

        slots.forEach((element, id) => {

            element.classList.toggle(
                'bs-filled',
                filled.has(id)
            );

            element.classList.toggle(
                'bs-selected',
                selected === id
            );

            element.disabled = locked || exhausted;
        });

        counter.textContent =
            `Квадраты: ${info.count} | Ходы: ${history.length}/${level.moves}`;

        const last = round === levels.length - 1;

        undo.disabled = locked || history.length === 0;
        reset.disabled = locked;

        undo.hidden = locked && last;
        reset.hidden = locked && last;

        next.hidden = !(locked && !last);

        if (locked) {

            message.textContent =
                last ? '' : 'Раунд пройден!';

        } else if (exhausted) {

            message.textContent =
                'Ходы закончились. Отмени ход или начни заново.';

        } else {

            message.textContent = '';
        }

        if (justWon && last) {
            finish();
        }
    }

    undo.onclick = () => {

        if (locked || history.length === 0) return;

        const move = history.pop();

        filled.delete(move.to);
        filled.add(move.from);

        selected = null;

        render();
    };

    reset.onclick = startRound;

    next.onclick = () => {
        round++;
        startRound();
    };

    startRound();
};