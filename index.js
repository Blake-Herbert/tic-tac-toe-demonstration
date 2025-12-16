const ticTacToe = () => {
    const board = document.getElementById('board');

    const endMessage = document.createElement('h2');
    const gridItems = document.querySelectorAll('.grid-item');
    const players = ['X', 'O'];

    let currentPlayer = players[0];

    endMessage.textContent = `X's turn!`;
    endMessage.style.marginTop = '30px';
    endMessage.style.textAlign = 'center';

    board.after(endMessage);

    const winning_combinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    const select = (i) => {
        gridItems[i].addEventListener('click', () => {
            if (gridItems[i].textContent !== '') {
                return;
            }

            gridItems[i].textContent = currentPlayer;

            console.log(gridItems[i].textContent);

            if (checkWin(currentPlayer)) {
                endMessage.textContent = `Game over! ${ currentPlayer } wins!`;
                return;
            }
            if (checkTie()) {
                endMessage.textContent = `Game is tied!`;
                return;
            }
            currentPlayer = (currentPlayer === players[0]) ? players[1] : players[0];
            if (currentPlayer == players[0]) {
                endMessage.textContent = `X's turn!`;
            } else {
                endMessage.textContent = `O's turn!`;
            }
        });
    };

    gridItems.forEach((gridItem, index) => {
        gridItem.addEventListener('click', select.bind(null, index));
    });

    function checkWin(currentPlayer) {
        for (let i = 0; i < winning_combinations.length; i++) {
            const [a, b, c] = winning_combinations[i];
            if (gridItems[a].textContent === currentPlayer && gridItems[b].textContent === currentPlayer && gridItems[c].textContent === currentPlayer) {
                return true;
            }
        }
        return false;
    }

    function checkTie() {
        for (let i = 0; i < gridItems.length; i++) {
            if (gridItems[i].textContent === '') {
                return false;
            }
        }
        return true;
    }

    function restartButton() {
        for (let i = 0; i < gridItems.length; i++) {
            gridItems[i].textContent = "";
        }
        endMessage.textContent = `X's turn!`;
        currentPlayer = players[0];
    }

};

// Initialize the game!
window.onload = ticTacToe;
