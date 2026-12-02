document.addEventListener("DOMContentLoaded", () => {
    const boardElement = document.getElementById("board");
    const statusMessage = document.getElementById("status-message");
    const startBtn = document.getElementById("start-btn");
    const restartBtn = document.getElementById("restart-btn");
    const player1Input = document.getElementById("player1-name");
    const player2Input = document.getElementById("player2-name");

    const ROWS = 6;
    const COLS = 7;
    let board = [];
    let currentPlayer = 1;
    let gameActive = false;
    let player1Name = "Spieler 1";
    let player2Name = "Spieler 2";
    let isProcessing = false; // Schutz vor schnellen Doppelklicks

    startBtn.addEventListener("click", startGame);
    restartBtn.addEventListener("click", startGame);

    function startGame() {
        const name1 = player1Input.value.trim();
        const name2 = player2Input.value.trim();

        if (!name1 || !name2) {
            alert("Bitte geben Sie Namen für beide Spieler ein!");
            return;
        }
        if (name1 === name2) {
            alert("Die Spielernamen müssen unterschiedlich sein!");
            return;
        }

        player1Name = name1;
        player2Name = name2;
        currentPlayer = 1;
        gameActive = true;
        isProcessing = false;

        restartBtn.style.display = "inline-block";
        statusMessage.textContent = `Am Zug: ${player1Name} (Rot)`;

        initBoard();
        renderBoard();
    }

    function initBoard() {
        board = [];
        for (let r = 0; r < ROWS; r++) {
            board[r] = [];
            for (let c = 0; c < COLS; c++) {
                board[r][c] = 0;
            }
        }
    }

    function renderBoard() {
        boardElement.innerHTML = "";
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const cell = document.createElement("div");
                cell.classList.add("cell");
                cell.dataset.row = r;
                cell.dataset.col = c;

                if (board[r][c] === 1) {
                    cell.classList.add("p1");
                } else if (board[r][c] === 2) {
                    cell.classList.add("p2");
                }

                cell.addEventListener("click", () => handleCellClick(c));
                boardElement.appendChild(cell);
            }
        }
    }

    function handleCellClick(col) {
        if (!gameActive || isProcessing) return;
        
        isProcessing = true;

        let targetRow = -1;
        for (let r = ROWS - 1; r >= 0; r--) {
            if (board[r][col] === 0) {
                targetRow = r;
                break;
            }
        }

        if (targetRow === -1) {
            alert("Diese Spalte ist voll! Wählen Sie eine andere.");
            isProcessing = false;
            return;
        }

        board[targetRow][col] = currentPlayer;
        renderBoard();

        if (checkWin(targetRow, col)) {
            const winnerName = currentPlayer === 1 ? player1Name : player2Name;
            statusMessage.textContent = `🎉 Gewonnen! Herzlichen Glückwunsch, ${winnerName}!`;
            gameActive = false;
            isProcessing = false;
            return;
        }

        if (checkDraw()) {
            statusMessage.textContent = "🤝 Unentschieden! Das Spielfeld ist voll.";
            gameActive = false;
            isProcessing = false;
            return;
        }

        currentPlayer = currentPlayer === 1 ? 2 : 1;
        const currentName = currentPlayer === 1 ? player1Name : player2Name;
        const currentColor = currentPlayer === 1 ? "(Rot)" : "(Gelb)";
        statusMessage.textContent = `Am Zug: ${currentName} ${currentColor}`;

        setTimeout(() => {
            isProcessing = false;
        }, 200);
    }

    function checkWin(row, col) {
        return (
            checkDirection(row, col, 0, 1) ||  // Horizontal
            checkDirection(row, col, 1, 0) ||  // Vertikal
            checkDirection(row, col, 1, 1) ||  // Diagonal (\)
            checkDirection(row, col, 1, -1)    // Diagonal (/)
        );
    }

    function checkDirection(row, col, rowDir, colDir) {
        let count = 0;
        let p = board[row][col];

        for (let i = -3; i <= 3; i++) {
            let r = row + i * rowDir;
            let c = col + i * colDir;

            if (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === p) {
                count++;
                if (count >= 4) return true;
            } else {
                count = 0;
            }
        }
        return false;
    }

    function checkDraw() {
        for (let c = 0; c < COLS; c++) {
            if (board[0][c] === 0) return false;
        }
        return true;
    }
});