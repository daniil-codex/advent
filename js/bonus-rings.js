window.BONUS_GAMES.rings = function (host, finish) {

    const levels = [
        {
            swap: 2,
            rings: [
                [0, 0, 1, 1, 0, 1],
                [0, 1, 1, 0, 1, 0]
            ]
        },
        {
            swap: 2,
            rings: [
                [0, 0, 0, 1, 1, 1, 0, 1],
                [1, 0, 0, 0, 1, 0, 1, 1]
            ]
        },
        {
            swap: 3,
            rings: [
                [0, 0, 1, 1, 0, 1, 0, 1, 1, 0],
                [0, 0, 1, 1, 0, 1, 1, 0, 0, 1]
            ]
        }
    ];

    let round = 0;
    let rings = [];
    let locked = false;

    host.innerHTML = `
        <div class="br-game">
            <h2>Звёздные кольца</h2>

            <div class="br-round"></div>

            <p class="br-description">
                Раздели шарики по цветам.
            </p>

            <div class="br-board">
                <button class="br-ring br-left">
                    <i class="fa-solid fa-rotate-right"></i>
                </button>

                <button class="br-ring br-right">
                    <i class="fa-solid fa-rotate-right"></i>
                </button>

                <button class="br-swap">
                    <i class="fa-solid fa-right-left"></i>
                </button>
            </div>

            <div class="br-message"></div>

            <button class="btn ghost br-reset">
                <i class="fa-solid fa-arrow-rotate-left"></i>
                Начать заново
            </button>

            <button class="btn green br-next" hidden>
                Следующий раунд
            </button>
        </div>
    `;

    const board = host.querySelector('.br-board');
    const roundLabel = host.querySelector('.br-round');
    const message = host.querySelector('.br-message');
    const next = host.querySelector('.br-next');
    const reset = host.querySelector('.br-reset');
    const swapButton = host.querySelector('.br-swap');

    function startRound() {

        locked = false;

        board.querySelectorAll('.br-ball')
            .forEach(ball => ball.remove());

        roundLabel.textContent =
            `Раунд ${round + 1} из ${levels.length}`;

        message.textContent =
            `Обмен шариков: ${levels[round].swap}`;

        message.hidden = false;
        reset.hidden = false;
        reset.disabled = false;
        next.hidden = true;

        rings = levels[round].rings.map(ring =>
            ring.map(color => {

                const element = document.createElement('div');

                element.className = 'br-ball ' +
                    (color === 0 ? 'br-red' : 'br-blue');

                board.appendChild(element);

                return { color, element };
            })
        );

        const step = Math.PI * 2 / rings[0].length;
        const edge = step * (levels[round].swap - 1) / 2;

        swapButton.style.width =
            (60 - 40 * Math.cos(edge)) + '%';

        swapButton.style.height =
            (80 * Math.sin(edge) + 20) + '%';

        render();
    }

    function render() {

        const swapCount = levels[round].swap;

        rings.forEach((ring, ringIndex) => {

            const centerX = ringIndex === 0 ? 25 : 75;
            const step = Math.PI * 2 / ring.length;

            const startAngle =
                (ringIndex === 0 ? 0 : Math.PI)
                - step * (swapCount - 1) / 2;

            ring.forEach((ball, index) => {

                const angle = startAngle + index * step;

                ball.element.style.left =
                    (centerX + 20 * Math.cos(angle)) + '%';

                ball.element.style.top =
                    (50 + 40 * Math.sin(angle)) + '%';
            });
        });
    }

    function rotate(index) {

        if (locked) return;

        rings[index].unshift(rings[index].pop());

        render();
        checkWin();
    }

    function swap() {

        if (locked) return;

        const count = levels[round].swap;

        for (let i = 0; i < count; i++) {

            const j = count - 1 - i;
            const temp = rings[0][i];

            rings[0][i] = rings[1][j];
            rings[1][j] = temp;
        }

        render();
        checkWin();
    }

    function checkWin() {

        const leftReady = rings[0].every(ball =>
            ball.color === rings[0][0].color
        );

        const rightReady = rings[1].every(ball =>
            ball.color === rings[1][0].color
        );

        const differentColors =
            rings[0][0].color !== rings[1][0].color;

        if (!leftReady || !rightReady || !differentColors) {
            return;
        }

        locked = true;
        reset.disabled = true;

        if (round === levels.length - 1) {

            message.hidden = true;
            reset.hidden = true;
            next.hidden = true;

            finish();

        } else {

            message.textContent = 'Раунд пройден!';
            next.hidden = false;
        }
    }

    host.querySelector('.br-left').onclick = () => rotate(0);

    host.querySelector('.br-right').onclick = () => rotate(1);

    swapButton.onclick = swap;

    reset.onclick = startRound;

    next.onclick = () => {
        round++;
        startRound();
    };

    startRound();
};