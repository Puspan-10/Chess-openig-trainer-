const boardEl = document.getElementById("board");
const openingSelect = document.getElementById("openingSelect");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const resetBtn = document.getElementById("resetBtn");
const statusEl = document.getElementById("status");
const practiceToggleBtn = document.getElementById("practiceToggleBtn");
const playWhiteBtn = document.getElementById("playWhiteBtn");
const playBlackBtn = document.getElementById("playBlackBtn");

const initialBoard = [
    ["r", "n", "b", "q", "k", "b", "n", "r"],
    ["p", "p", "p", "p", "p", "p", "p", "p"],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["P", "P", "P", "P", "P", "P", "P", "P"],
    ["R", "N", "B", "Q", "K", "B", "N", "R"]
];

const pieceSymbols = {
    K: "\u2654", Q: "\u2655", R: "\u2656", B: "\u2657", N: "\u2658", P: "\u2659",
    k: "\u265A", q: "\u265B", r: "\u265C", b: "\u265D", n: "\u265E", p: "\u265F"
};

let currentStep = 0;
let isPracticeMode = false;
let playerSide = "white";
let autoMoveTimer = null;
let selectedSquare = null;
let hintSquares = [];
let wrongAttempts = 0;

const openings = {
    ruylopez: {
        name: "Ruy Lopez",
        moves: [
            { san: "1. e4", from: [6, 4], to: [4, 4] },
            { san: "1... e5", from: [1, 4], to: [3, 4] },
            { san: "2. Nf3", from: [7, 6], to: [5, 5] },
            { san: "2... Nc6", from: [0, 1], to: [2, 2] },
            { san: "3. Bb5", from: [7, 5], to: [3, 1] },
            { san: "3... a6", from: [1, 0], to: [2, 0] },
            { san: "4. Ba4", from: [3, 1], to: [4, 0] },
            { san: "4... Nf6", from: [0, 6], to: [2, 5] },
            { san: "5. 0-0", castle: "kingside" },
            { san: "5... Be7", from: [0, 5], to: [1, 4] },
            { san: "6. Re1", from: [7, 5], to: [7, 4] },
            { san: "6... b5", from: [1, 1], to: [3, 1] },
            { san: "7. Bb3", from: [4, 0], to: [5, 1] },
            { san: "7... d6", from: [1, 3], to: [2, 3] },
            { san: "8. c3", from: [6, 2], to: [5, 2] },
            { san: "8... 0-0", castle: "black-kingside" },
            { san: "9. h3", from: [6, 7], to: [5, 7] },
            { san: "9... Bb7", from: [0, 2], to: [1, 1] },
            { san: "10. d4", from: [6, 3], to: [4, 3] },
            { san: "10... Re8", from: [0, 5], to: [0, 4] }
        ]
    },
    italian: {
        name: "Italian Game",
        moves: [
            { san: "1. e4", from: [6, 4], to: [4, 4] },
            { san: "1... e5", from: [1, 4], to: [3, 4] },
            { san: "2. Nf3", from: [7, 6], to: [5, 5] },
            { san: "2... Nc6", from: [0, 1], to: [2, 2] },
            { san: "3. Bc4", from: [7, 5], to: [4, 2] },
            { san: "3... Bc5", from: [0, 5], to: [3, 2] },
            { san: "4. c3", from: [6, 2], to: [5, 2] },
            { san: "4... Nf6", from: [0, 6], to: [2, 5] },
            { san: "5. d3", from: [6, 3], to: [5, 3] },
            { san: "5... d6", from: [1, 3], to: [2, 3] },
            { san: "6. O-O", castle: "kingside" },
            { san: "6... O-O", castle: "black-kingside" },
            { san: "7. Re1", from: [7, 5], to: [7, 4] },
            { san: "7... a6", from: [1, 0], to: [2, 0] },
            { san: "8. Bb3", from: [4, 2], to: [5, 1] },
            { san: "8... Ba7", from: [3, 2], to: [1, 0] },
            { san: "9. h3", from: [6, 7], to: [5, 7] },
            { san: "9... h6", from: [1, 7], to: [2, 7] },
            { san: "10. Nbd2", from: [7, 1], to: [6, 3] },
            { san: "10... Re8", from: [0, 5], to: [0, 4] }
        ]
    },
    sicilian: {
        name: "Sicilian Defense",
        moves: [
            { san: "1. e4", from: [6, 4], to: [4, 4] },
            { san: "1... c5", from: [1, 2], to: [3, 2] },
            { san: "2. Nf3", from: [7, 6], to: [5, 5] },
            { san: "2... d6", from: [1, 3], to: [2, 3] },
            { san: "3. d4", from: [6, 3], to: [4, 3] },
            { san: "3... cxd4", from: [3, 2], to: [4, 3] },
            { san: "4. Nxd4", from: [5, 5], to: [4, 3] },
            { san: "4... Nf6", from: [0, 6], to: [2, 5] },
            { san: "5. Nc3", from: [7, 1], to: [5, 2] },
            { san: "5... a6", from: [1, 0], to: [2, 0] },
            { san: "6. Be2", from: [7, 5], to: [6, 4] },
            { san: "6... e5", from: [1, 4], to: [3, 4] },
            { san: "7. Nb3", from: [4, 3], to: [5, 1] },
            { san: "7... Be7", from: [0, 5], to: [1, 4] },
            { san: "8. O-O", castle: "kingside" },
            { san: "8... Be6", from: [0, 2], to: [2, 4] },
            { san: "9. Be3", from: [7, 2], to: [4, 5] },
            { san: "9... Nbd7", from: [0, 1], to: [1, 3] },
            { san: "10. a4", from: [6, 0], to: [4, 0] },
            { san: "10... O-O", castle: "black-kingside" }
        ]
    },
    scandinavian: {
        name: "Scandinavian Defense",
        moves: [
            { san: "1. e4", from: [6, 4], to: [4, 4] },
            { san: "1... d5", from: [1, 3], to: [3, 3] },
            { san: "2. exd5", from: [4, 4], to: [3, 3] },
            { san: "2... Qxd5", from: [0, 3], to: [3, 3] },
            { san: "3. Nc3", from: [7, 1], to: [5, 2] },
            { san: "3... Qa5", from: [3, 3], to: [3, 0] },
            { san: "4. d4", from: [6, 3], to: [4, 3] },
            { san: "4... Nf6", from: [0, 6], to: [2, 5] },
            { san: "5. Nf3", from: [7, 6], to: [5, 5] },
            { san: "5... Bf5", from: [0, 2], to: [2, 5] },
            { san: "6. Bc4", from: [7, 5], to: [4, 2] },
            { san: "6... e6", from: [1, 4], to: [2, 4] },
            { san: "7. O-O", castle: "kingside" },
            { san: "7... Nbd7", from: [0, 1], to: [1, 3] },
            { san: "8. Bd2", from: [7, 2], to: [6, 3] },
            { san: "8... c6", from: [1, 2], to: [2, 2] },
            { san: "9. Re1", from: [7, 5], to: [7, 4] },
            { san: "9... Qc7", from: [3, 0], to: [1, 2] },
            { san: "10. Ne2", from: [5, 5], to: [6, 4] },
            { san: "10... Bd6", from: [0, 5], to: [2, 3] }
        ]
    },
    french: {
        name: "French Defense",
        moves: [
            { san: "1. e4", from: [6, 4], to: [4, 4] },
            { san: "1... e6", from: [1, 4], to: [2, 4] },
            { san: "2. d4", from: [6, 3], to: [4, 3] },
            { san: "2... d5", from: [1, 3], to: [3, 3] },
            { san: "3. Nc3", from: [7, 1], to: [5, 2] },
            { san: "3... Bb4", from: [0, 5], to: [4, 1] },
            { san: "4. e5", from: [4, 4], to: [3, 4] },
            { san: "4... c5", from: [1, 2], to: [3, 2] },
            { san: "5. a3", from: [6, 0], to: [5, 0] },
            { san: "5... Bxc3+", from: [4, 1], to: [6, 2] },
            { san: "6. bxc3", from: [6, 1], to: [6, 2] },
            { san: "6... Ne7", from: [0, 6], to: [1, 4] },
            { san: "7. Qg4", from: [7, 3], to: [4, 6] },
            { san: "7... Qc7", from: [0, 3], to: [1, 2] },
            { san: "8. Qxg7", from: [4, 6], to: [1, 6] },
            { san: "8... Rg8", from: [0, 7], to: [0, 6] },
            { san: "9. Qxh7", from: [1, 6], to: [1, 7] },
            { san: "9... cxd4", from: [3, 2], to: [4, 3] },
            { san: "10. Ne2", from: [5, 2], to: [6, 4] },
            { san: "10... Nbc6", from: [0, 1], to: [2, 2] }
        ]
    },
    carokann: {
        name: "Caro-Kann Defense",
        moves: [
            { san: "1. e4", from: [6, 4], to: [4, 4] },
            { san: "1... c6", from: [1, 2], to: [2, 2] },
            { san: "2. d4", from: [6, 3], to: [4, 3] },
            { san: "2... d5", from: [1, 3], to: [3, 3] },
            { san: "3. Nc3", from: [7, 1], to: [5, 2] },
            { san: "3... dxe4", from: [3, 3], to: [4, 4] },
            { san: "4. Nxe4", from: [5, 2], to: [4, 4] },
            { san: "4... Bf5", from: [0, 2], to: [3, 5] },
            { san: "5. Ng3", from: [4, 4], to: [5, 6] },
            { san: "5... Bg6", from: [3, 5], to: [2, 6] },
            { san: "6. h4", from: [6, 7], to: [4, 7] },
            { san: "6... h6", from: [1, 7], to: [2, 7] },
            { san: "7. Nf3", from: [7, 6], to: [5, 5] },
            { san: "7... Nd7", from: [0, 1], to: [1, 3] },
            { san: "8. h5", from: [4, 7], to: [3, 7] },
            { san: "8... Bh7", from: [2, 6], to: [1, 7] },
            { san: "9. Bd3", from: [7, 5], to: [5, 3] },
            { san: "9... Bxd3", from: [1, 7], to: [5, 3] },
            { san: "10. Qxd3", from: [7, 3], to: [5, 3] },
            { san: "10... e6", from: [1, 4], to: [2, 4] }
        ]
    },
    queensgambit: {
        name: "Queen's Gambit",
        moves: [
            { san: "1. d4", from: [6, 3], to: [4, 3] },
            { san: "1... d5", from: [1, 3], to: [3, 3] },
            { san: "2. c4", from: [6, 2], to: [4, 2] },
            { san: "2... e6", from: [1, 4], to: [2, 4] },
            { san: "3. Nc3", from: [7, 1], to: [5, 2] },
            { san: "3... Nf6", from: [0, 6], to: [2, 5] },
            { san: "4. Bg5", from: [7, 2], to: [3, 6] },
            { san: "4... Be7", from: [0, 5], to: [1, 4] },
            { san: "5. e3", from: [6, 4], to: [5, 4] },
            { san: "5... O-O", castle: "black-kingside" },
            { san: "6. Nf3", from: [7, 6], to: [5, 5] },
            { san: "6... Nbd7", from: [0, 1], to: [1, 3] },
            { san: "7. Rc1", from: [7, 0], to: [7, 2] },
            { san: "7... c6", from: [1, 2], to: [2, 2] },
            { san: "8. Bd3", from: [7, 5], to: [5, 3] },
            { san: "8... dxc4", from: [3, 3], to: [4, 2] },
            { san: "9. Bxc4", from: [5, 3], to: [4, 2] },
            { san: "9... Nd5", from: [2, 5], to: [3, 3] },
            { san: "10. Bxe7", from: [3, 6], to: [1, 4] },
            { san: "10... Qxe7", from: [0, 3], to: [1, 4] }
        ]
    },
    kingsindian: {
        name: "King's Indian Defense",
        moves: [
            { san: "1. d4", from: [6, 3], to: [4, 3] },
            { san: "1... Nf6", from: [0, 6], to: [2, 5] },
            { san: "2. c4", from: [6, 2], to: [4, 2] },
            { san: "2... g6", from: [1, 6], to: [2, 6] },
            { san: "3. Nc3", from: [7, 1], to: [5, 2] },
            { san: "3... Bg7", from: [0, 5], to: [1, 6] },
            { san: "4. e4", from: [6, 4], to: [4, 4] },
            { san: "4... d6", from: [1, 3], to: [2, 3] },
            { san: "5. Nf3", from: [7, 6], to: [5, 5] },
            { san: "5... O-O", castle: "black-kingside" },
            { san: "6. Be2", from: [7, 5], to: [6, 4] },
            { san: "6... e5", from: [1, 4], to: [3, 4] },
            { san: "7. O-O", castle: "kingside" },
            { san: "7... Nc6", from: [0, 1], to: [2, 2] },
            { san: "8. d5", from: [4, 3], to: [3, 3] },
            { san: "8... Ne7", from: [2, 2], to: [1, 4] },
            { san: "9. Ne1", from: [5, 5], to: [6, 4] },
            { san: "9... Nd7", from: [2, 5], to: [1, 3] },
            { san: "10. Nd3", from: [6, 4], to: [5, 3] },
            { san: "10... f5", from: [1, 5], to: [3, 5] }
        ]
    },
    nimzoindian: {
        name: "Nimzo-Indian Defense",
        moves: [
            { san: "1. d4", from: [6, 3], to: [4, 3] },
            { san: "1... Nf6", from: [0, 6], to: [2, 5] },
            { san: "2. c4", from: [6, 2], to: [4, 2] },
            { san: "2... e6", from: [1, 4], to: [2, 4] },
            { san: "3. Nc3", from: [7, 1], to: [5, 2] },
            { san: "3... Bb4", from: [0, 5], to: [4, 1] },
            { san: "4. e3", from: [6, 4], to: [5, 4] },
            { san: "4... O-O", castle: "black-kingside" },
            { san: "5. Bd3", from: [7, 5], to: [5, 3] },
            { san: "5... d5", from: [1, 3], to: [3, 3] },
            { san: "6. Nf3", from: [7, 6], to: [5, 5] },
            { san: "6... c5", from: [1, 2], to: [3, 2] },
            { san: "7. O-O", castle: "kingside" },
            { san: "7... Nc6", from: [0, 1], to: [2, 2] },
            { san: "8. a3", from: [6, 0], to: [5, 0] },
            { san: "8... Bxc3", from: [4, 1], to: [5, 2] },
            { san: "9. bxc3", from: [6, 1], to: [5, 2] },
            { san: "9... dxc4", from: [3, 3], to: [4, 2] },
            { san: "10. Bxc4", from: [5, 3], to: [4, 2] },
            { san: "10... Qc7", from: [0, 3], to: [1, 2] }
        ]
    },
    english: {
        name: "English Opening",
        moves: [
            { san: "1. c4", from: [6, 2], to: [4, 2] },
            { san: "1... e5", from: [1, 4], to: [3, 4] },
            { san: "2. Nc3", from: [7, 1], to: [5, 2] },
            { san: "2... Nf6", from: [0, 6], to: [2, 5] },
            { san: "3. Nf3", from: [7, 6], to: [5, 5] },
            { san: "3... Nc6", from: [0, 1], to: [2, 2] },
            { san: "4. g3", from: [6, 6], to: [5, 6] },
            { san: "4... d5", from: [1, 3], to: [3, 3] },
            { san: "5. cxd5", from: [4, 2], to: [3, 3] },
            { san: "5... Nxd5", from: [2, 5], to: [3, 3] },
            { san: "6. Bg2", from: [7, 5], to: [6, 6] },
            { san: "6... Nb6", from: [3, 3], to: [2, 1] },
            { san: "7. O-O", castle: "kingside" },
            { san: "7... Be7", from: [0, 5], to: [1, 4] },
            { san: "8. a3", from: [6, 0], to: [5, 0] },
            { san: "8... O-O", castle: "black-kingside" },
            { san: "9. b4", from: [6, 1], to: [4, 1] },
            { san: "9... Be6", from: [0, 2], to: [2, 4] },
            { san: "10. d3", from: [6, 3], to: [5, 3] },
            { san: "10... f6", from: [1, 5], to: [2, 5] }
        ]
    }
};

function isWhiteTurn(step) {
    return step % 2 === 0;
}

function isPlayerTurn(step) {
    return (isWhiteTurn(step) && playerSide === "white") ||
           (!isWhiteTurn(step) && playerSide === "black");
}

function getSquareCoord(row, col) {
    const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
    return `${files[col]}${8 - row}`;
}

function coordToRowCol(coord) {
    const fileIndex = coord.charCodeAt(0) - "a".charCodeAt(0);
    const rankNum = Number(coord[1]);
    return {
        row: 8 - rankNum,
        col: fileIndex
    };
}

function isWhitePiece(piece) {
    return piece && piece === piece.toUpperCase();
}

function isEnemyPiece(board, row, col, whiteTurn) {
    const target = board[row][col];
    if (!target) return false;
    return isWhitePiece(target) !== whiteTurn;
}

function inBounds(row, col) {
    return row >= 0 && row < 8 && col >= 0 && col < 8;
}

function getPseudoLegalMoves(board, row, col) {
    const piece = board[row][col];
    if (!piece) return [];

    const white = isWhitePiece(piece);
    const type = piece.toLowerCase();
    const moves = [];

    const addIfValid = (r, c) => {
        if (!inBounds(r, c)) return false;
        const target = board[r][c];
        if (!target) {
            moves.push(getSquareCoord(r, c));
            return true;
        }
        if (isWhitePiece(target) !== white) {
            moves.push(getSquareCoord(r, c));
        }
        return false;
    };

    const slide = (directions) => {
        for (const [dr, dc] of directions) {
            let r = row + dr;
            let c = col + dc;
            while (inBounds(r, c)) {
                const canContinue = addIfValid(r, c);
                if (!canContinue) break;
                r += dr;
                c += dc;
            }
        }
    };

    if (type === "p") {
        const dir = white ? -1 : 1;
        const startRow = white ? 6 : 1;

        if (inBounds(row + dir, col) && !board[row + dir][col]) {
            moves.push(getSquareCoord(row + dir, col));
            if (row === startRow && !board[row + 2 * dir][col]) {
                moves.push(getSquareCoord(row + 2 * dir, col));
            }
        }

        for (const dc of [-1, 1]) {
            const r = row + dir;
            const c = col + dc;
            if (inBounds(r, c) && isEnemyPiece(board, r, c, white)) {
                moves.push(getSquareCoord(r, c));
            }
        }
    } else if (type === "n") {
        const jumps = [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1]
        ];
        for (const [dr, dc] of jumps) {
            addIfValid(row + dr, col + dc);
        }
    } else if (type === "b") {
        slide([[-1, -1], [-1, 1], [1, -1], [1, 1]]);
    } else if (type === "r") {
        slide([[-1, 0], [1, 0], [0, -1], [0, 1]]);
    } else if (type === "q") {
        slide([
            [-1, -1], [-1, 1], [1, -1], [1, 1],
            [-1, 0], [1, 0], [0, -1], [0, 1]
        ]);
    } else if (type === "k") {
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                addIfValid(row + dr, col + dc);
            }
        }
    }

    return moves;
}

function coordsToCoord(rc) {
    if (!Array.isArray(rc) || rc.length !== 2) return null;
    return getSquareCoord(rc[0], rc[1]);
}

function getCastleSquares(castleType) {
    if (castleType === "kingside") return { from: "e1", to: "g1" };
    if (castleType === "queenside") return { from: "e1", to: "c1" };
    if (castleType === "black-kingside") return { from: "e8", to: "g8" };
    if (castleType === "black-queenside") return { from: "e8", to: "c8" };
    return null;
}

function getExpectedMoveCoords(move) {
    if (!move) return null;
    if (move.castle) return getCastleSquares(move.castle);
    return {
        from: coordsToCoord(move.from),
        to: coordsToCoord(move.to)
    };
}

function squareToCenter(coord) {
    const fileIndex = coord.charCodeAt(0) - "a".charCodeAt(0);
    const rankNum = Number(coord[1]);
    const rowIndex = 8 - rankNum;
    const drawFile = playerSide === "black" ? 7 - fileIndex : fileIndex;
    const drawRow = playerSide === "black" ? 7 - rowIndex : rowIndex;
    return {
        x: drawFile * 100 + 50,
        y: drawRow * 100 + 50
    };
}

function showMoveArrow(fromCoord, toCoord, durationMs = 1400) {
    const layer = document.getElementById("moveArrowLayer");
    const line = document.getElementById("moveArrowLine");
    if (!layer || !line || !fromCoord || !toCoord) return;

    const start = squareToCenter(fromCoord);
    const end = squareToCenter(toCoord);

    line.setAttribute("x1", start.x);
    line.setAttribute("y1", start.y);
    line.setAttribute("x2", end.x);
    line.setAttribute("y2", end.y);
    layer.classList.add("visible");

    clearTimeout(showMoveArrow._timer);
    showMoveArrow._timer = setTimeout(() => {
        layer.classList.remove("visible");
    }, durationMs);
}

function clearMoveArrow() {
    const layer = document.getElementById("moveArrowLayer");
    if (layer) layer.classList.remove("visible");
}

function flashWrongSquare(coord) {
    const el = document.querySelector(`.square[data-square="${coord}"]`);
    if (!el) return;
    el.classList.add("wrong");
    setTimeout(() => el.classList.remove("wrong"), 400);
}

function getBoardAtStep(openingKey, step) {
    const board = initialBoard.map(row => [...row]);
    const moves = openings[openingKey].moves;
    for (let i = 0; i < step && i < moves.length; i++) {
        if (moves[i].castle === "kingside") {
            board[7][6] = board[7][4];
            board[7][4] = "";
            board[7][5] = board[7][7];
            board[7][7] = "";
        } else if (moves[i].castle === "queenside") {
            board[7][2] = board[7][4];
            board[7][4] = "";
            board[7][3] = board[7][0];
            board[7][0] = "";
        } else if (moves[i].castle === "black-kingside") {
            board[0][6] = board[0][4];
            board[0][4] = "";
            board[0][5] = board[0][7];
            board[0][7] = "";
        } else if (moves[i].castle === "black-queenside") {
            board[0][2] = board[0][4];
            board[0][4] = "";
            board[0][3] = board[0][0];
            board[0][0] = "";
        } else {
            const [fr, fc] = moves[i].from;
            const [tr, tc] = moves[i].to;
            board[tr][tc] = board[fr][fc];
            board[fr][fc] = "";
        }
    }
    return board;
}

function handlePracticeSquareClick(coord, expectedMove) {
    if (!isPracticeMode || !expectedMove || !isPlayerTurn(currentStep)) return;

    const coords = getExpectedMoveCoords(expectedMove);
    if (!coords || !coords.from || !coords.to) return;

    const activeOpening = openings[openingSelect.value];
    const maxSteps = activeOpening.moves.length;

    if (!selectedSquare) {
        if (coord !== coords.from) {
            flashWrongSquare(coord);
            showMoveArrow(coords.from, coords.to);
            statusEl.textContent = `Practice: Select ${coords.from} for ${expectedMove.san}`;
            return;
        }
        const board = getBoardAtStep(openingSelect.value, currentStep);
        const { row, col } = coordToRowCol(coord);
        selectedSquare = coord;
        hintSquares = getPseudoLegalMoves(board, row, col);
        if (!hintSquares.includes(coords.to)) {
            hintSquares.push(coords.to);
        }
        updateTrainer();
        return;
    }

    if (selectedSquare === coord) {
        selectedSquare = null;
        hintSquares = [];
        updateTrainer();
        return;
    }

    if (coord === coords.to) {
        selectedSquare = null;
        hintSquares = [];
        wrongAttempts = 0;
        clearMoveArrow();
        currentStep = Math.min(currentStep + 1, maxSteps);
        updateTrainer();
    } else {
        wrongAttempts += 1;
        flashWrongSquare(coord);
        showMoveArrow(coords.from, coords.to);
        statusEl.textContent = `Practice: Not ${coord}. Expected ${expectedMove.san} (${coords.from} -> ${coords.to})`;
    }
}

function maybeAutoPlayComputerMove() {
    clearTimeout(autoMoveTimer);
    if (!isPracticeMode) return;

    const key = openingSelect.value;
    const opening = openings[key];
    const maxSteps = opening.moves.length;
    if (currentStep >= maxSteps) return;

    if (!isPlayerTurn(currentStep)) {
        autoMoveTimer = setTimeout(() => {
            if (!isPracticeMode || isPlayerTurn(currentStep)) return;
            currentStep = Math.min(currentStep + 1, maxSteps);
            resetPracticeState();
            updateTrainer();
        }, 450);
    }
}

function renderBoard(board) {
    boardEl.innerHTML = "";

    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const row = playerSide === "black" ? 7 - r : r;
            const col = playerSide === "black" ? 7 - c : c;

            const square = document.createElement("div");
            const isLight = (row + col) % 2 === 0;
            const coord = getSquareCoord(row, col);

            square.className = "square " + (isLight ? "light" : "dark");
            square.dataset.square = coord;

            if (coord === selectedSquare) square.classList.add("selected");
            if (hintSquares.includes(coord)) square.classList.add("hint");

            const piece = board[row][col];
            square.textContent = pieceSymbols[piece] || "";

            square.addEventListener("click", () => {
                if (!isPracticeMode) return;
                const activeOpening = openings[openingSelect.value];
                const expectedMove = activeOpening ? activeOpening.moves[currentStep] : null;
                handlePracticeSquareClick(coord, expectedMove);
            });

            boardEl.appendChild(square);
        }
    }
}

function updateTrainer() {
    const key = openingSelect.value;
    const opening = openings[key];
    const maxSteps = opening.moves.length;
    currentStep = Math.max(0, Math.min(currentStep, maxSteps));
    renderBoard(getBoardAtStep(key, currentStep));
    prevBtn.disabled = currentStep === 0;
    nextBtn.disabled = currentStep === maxSteps;

    if (isPracticeMode && currentStep < maxSteps) {
        const nextMoveObj = opening.moves[currentStep];
        if (isPlayerTurn(currentStep)) {
            statusEl.textContent = `Practice (${opening.name} - Your turn as ${playerSide}): Play ${nextMoveObj.san} (${currentStep}/${maxSteps})`;
        } else {
            statusEl.textContent = `Practice (${opening.name}): Computer playing ${nextMoveObj.san}... (${currentStep}/${maxSteps})`;
        }
    } else if (currentStep === 0) {
        statusEl.textContent = `${opening.name}: Starting position (0/${maxSteps} moves)`;
    } else {
        statusEl.textContent = `${opening.name}: ${opening.moves[currentStep - 1].san} (${currentStep}/${maxSteps})`;
    }

    maybeAutoPlayComputerMove();
}

function resetPracticeState() {
    clearTimeout(autoMoveTimer);
    selectedSquare = null;
    hintSquares = [];
    wrongAttempts = 0;
    clearMoveArrow();
}

function setPlayerSide(side) {
    playerSide = side;
    if (playWhiteBtn) {
        const isWhite = side === "white";
        playWhiteBtn.classList.toggle("active", isWhite);
        playWhiteBtn.setAttribute("aria-pressed", String(isWhite));
    }
    if (playBlackBtn) {
        const isBlack = side === "black";
        playBlackBtn.classList.toggle("active", isBlack);
        playBlackBtn.setAttribute("aria-pressed", String(isBlack));
    }
    resetPracticeState();
    updateTrainer();
}

nextBtn.addEventListener("click", () => {
    currentStep++;
    resetPracticeState();
    updateTrainer();
});

prevBtn.addEventListener("click", () => {
    currentStep--;
    resetPracticeState();
    updateTrainer();
});

resetBtn.addEventListener("click", () => {
    currentStep = 0;
    resetPracticeState();
    updateTrainer();
});

openingSelect.addEventListener("change", () => {
    currentStep = 0;
    resetPracticeState();
    updateTrainer();
});

if (practiceToggleBtn) {
    practiceToggleBtn.addEventListener("click", () => {
        isPracticeMode = !isPracticeMode;
        resetPracticeState();

        practiceToggleBtn.classList.toggle("active", isPracticeMode);
        practiceToggleBtn.setAttribute("aria-pressed", String(isPracticeMode));
        practiceToggleBtn.textContent = isPracticeMode ? "Practice Mode: ON" : "Practice Mode: OFF";

        updateTrainer();
    });
}

if (playWhiteBtn) {
    playWhiteBtn.addEventListener("click", () => setPlayerSide("white"));
}

if (playBlackBtn) {
    playBlackBtn.addEventListener("click", () => setPlayerSide("black"));
}

updateTrainer();