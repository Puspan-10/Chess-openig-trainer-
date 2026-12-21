const boardEl=document.getElementById("board");
const initialBoard=[
    ["r","n","b","q","k","b","n","r"],
    ["p","p","p","p","p","p","p","p"],
    ["", "", "", "", "", "", "", "" ],
    ["", "", "", "", "", "", "", "" ],
    ["", "", "", "", "", "", "", "" ],
    ["", "", "", "", "", "", "", "" ],
    ["P","P","P","P","P","P","P","P"],
    ["R","N","B","Q","K","B","N","R"]
];
const pieceSymbols={
    K:"\u2654",Q:"\u2655",R:"\u2656",B:"\u2657",N:"\u2658",P:"\u2659",
    k:"\u265A",q:"\u265B",r:"\u265C",b:"\u265D",n:"\u265E",p:"\u265F",
}
function renderBoard(board){
    boardEl.innerHTML="";
    for(let row=0;row<8;row++){
        for(let col=0;col<8;col++){
            const square=document.createElement("div");
            const isLight=(row+col)%2===0;
            square.className="square " +(isLight ? "light" : "dark");
            const piece=board[row][col];
            square.textContent = pieceSymbols[piece] || "";
            boardEl.appendChild(square);

        }
    }
}
renderBoard(initialBoard);
const openingSelect = document.getElementById("openingSelect");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const resetBtn = document.getElementById("resetBtn");
const statusEl = document.getElementById("status");
let currentStep = 0;
const openings = {
    ruylopez: {
        name: "Ruy Lopez",
        moves: [
            { san: "1. e4",from: [6,4], to: [4,4] },
            { san: "1... e5",from: [1,4], to: [3,4] },
            { san: "2. Nf3",from: [7,6] , to: [5,5] },
            { san: "2... Nc6",from: [0,1], to: [2,2] },
            { san: "3. Bb5",from: [7,5], to: [3,1] },
            { san: "3... a6",from: [1,0], to: [2,0] },
            { san: "4. Ba4",from: [3,1], to: [4,0] },
            { san: "4... Nf6",from: [0,6] , to: [2,5] },
            { san: "5. 0-0", castle: "kingside" },
            { san: "5... Be7",from: [0,5], to: [1,4] },
            { san: "6. Re1",from: [7,5], to: [7,4] },
            { san: "6... b5",from: [1,1], to: [3,1] },
            { san: "7. Bb3",from: [4,0] , to: [5,1] },
            { san: "7... d6",from: [1,3], to: [2,3] },
            { san: "8. c3",from: [6,2], to: [5,2] },
            { san: "8... 0-0", castle: "black-kingside" },
            { san: "9. h3",from: [6,7], to: [5,7] },
            { san: "9... Bb7",from: [0,2] , to: [1,1] },
            { san: "10. d4",from: [6,3], to: [4,3] },
            { san: "10... Re8",from: [0,5], to: [0,4] }
        ]
        
    },
    italian: {
      name: "Italian Game",
      moves: [
        { san: "1. e4", from: [6, 4], to: [4, 4] },
        { san: "1... e5", from: [1, 4], to: [3, 4] },
        { san: "2. ♘f3", from: [7, 6], to: [5, 5] },
        { san: "2... ♞c6", from: [0, 1], to: [2, 2] },
        { san: "3. ♗c4", from: [7, 5], to: [4, 2] },
        { san: "3... ♝c5", from: [0, 5], to: [3, 2] },
        { san: "4. c3", from: [6, 2], to: [5, 2] },
        { san: "4... ♞f6", from: [0, 6], to: [2, 5] },
        { san: "5. d3", from: [6, 3], to: [5, 3] },
        { san: "5... d6", from: [1, 3], to: [2, 3] },
        { san: "6. O-O", castle: "kingside" },
        { san: "6... O-O", castle: "black-kingside" },
        { san: "7. ♖e1", from: [7, 5], to: [7, 4] },
        { san: "7... a6", from: [1, 0], to: [2, 0] },
        { san: "8. ♗b3", from: [4, 2], to: [5, 1] },
        { san: "8... ♝a7", from: [3, 2], to: [1, 0] },
        { san: "9. h3", from: [6, 7], to: [5, 7] },
        { san: "9... h6", from: [1, 7], to: [2, 7] },
        { san: "10. ♘bd2", from: [7, 1], to: [6, 3] },
        { san: "10... ♜e8", from: [0, 5], to: [0, 4] }
      ]
    },
    sicilian: {
      name: "Sicilian Defense",
      moves: [
        { san: "1. e4", from: [6, 4], to: [4, 4] },
        { san: "1... c5", from: [1, 2], to: [3, 2] },
        { san: "2. ♘f3", from: [7, 6], to: [5, 5] },
        { san: "2... d6", from: [1, 3], to: [2, 3] },
        { san: "3. d4", from: [6, 3], to: [4, 3] },
        { san: "3... cxd4", from: [3, 2], to: [4, 3] },
        { san: "4. ♘xd4", from: [5, 5], to: [4, 3] },
        { san: "4... ♞f6", from: [0, 6], to: [2, 5] },
        { san: "5. ♘c3", from: [7, 1], to: [5, 2] },
        { san: "5... a6", from: [1, 0], to: [2, 0] },
        { san: "6. ♗e2", from: [7, 5], to: [6, 4] },
        { san: "6... e5", from: [1, 4], to: [3, 4] },
        { san: "7. ♘b3", from: [4, 3], to: [5, 1] },
        { san: "7... ♝e7", from: [0, 5], to: [1, 4] },
        { san: "8. O-O", castle: "kingside" },
        { san: "8... ♝e6", from: [0, 2], to: [2, 4] },
        { san: "9. ♗e3", from: [7, 2], to: [4, 5] },
        { san: "9... ♞bd7", from: [0, 1], to: [1, 3] },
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
        { san: "2... ♛xd5", from: [0, 3], to: [3, 3] },
        { san: "3. ♘c3", from: [7, 1], to: [5, 2] },
        { san: "3... ♛a5", from: [3, 3], to: [3, 0] },
        { san: "4. d4", from: [6, 3], to: [4, 3] },
        { san: "4... ♞f6", from: [0, 6], to: [2, 5] },
        { san: "5. ♘f3", from: [7, 6], to: [5, 5] },
        { san: "5... ♝f5", from: [0, 2], to: [2, 5] },
        { san: "6. ♗c4", from: [7, 5], to: [4, 2] },
        { san: "6... e6", from: [1, 4], to: [2, 4] },
        { san: "7. O-O", castle: "kingside" },
        { san: "7... ♞bd7", from: [0, 1], to: [1, 3] },
        { san: "8. ♗d2", from: [7, 2], to: [6, 3] },
        { san: "8... c6", from: [1, 2], to: [2, 2] },
        { san: "9. ♖e1", from: [7, 5], to: [7, 4] },
        { san: "9... ♛c7", from: [3, 0], to: [1, 2] },
        { san: "10. ♘e2", from: [5, 5], to: [6, 4] },
        { san: "10... ♝d6", from: [0, 5], to: [2, 3] }
      ]
    },
    french: {
      name: "French Defense",
      moves: [
        { san: "1. e4", from: [6, 4], to: [4, 4] },
        { san: "1... e6", from: [1, 4], to: [2, 4] },
        { san: "2. d4", from: [6, 3], to: [4, 3] },
        { san: "2... d5", from: [1, 3], to: [3, 3] },
        { san: "3. ♘c3", from: [7, 1], to: [5, 2] },
        { san: "3... ♝b4", from: [0, 5], to: [4, 1] },
        { san: "4. e5", from: [4, 4], to: [3, 4] },
        { san: "4... c5", from: [1, 2], to: [3, 2] },
        { san: "5. a3", from: [6, 0], to: [5, 0] },
        { san: "5... ♝xc3+", from: [4, 1], to: [6, 2] },
        { san: "6. bxc3", from: [6, 1], to: [6, 2] },
        { san: "6... ♞e7", from: [0, 6], to: [1, 4] },
        { san: "7. ♕g4", from: [7, 3], to: [4, 6] },
        { san: "7... ♛c7", from: [0, 3], to: [1, 2] },
        { san: "8. ♕xg7", from: [4, 6], to: [1, 6] },
        { san: "8... ♜g8", from: [0, 7], to: [0, 6] },
        { san: "9. ♕xh7", from: [1, 6], to: [1, 7] },
        { san: "9... cxd4", from: [3, 2], to: [4, 3] },
        { san: "10. ♘e2", from: [5, 2], to: [6, 4] },
        { san: "10... ♞bc6", from: [0, 1], to: [2, 2] }
      ]
    },
    carokann: {
      name: "Caro-Kann Defense",
      moves: [
        { san: "1. e4", from: [6, 4], to: [4, 4] },
        { san: "1... c6", from: [1, 2], to: [2, 2] },
        { san: "2. d4", from: [6, 3], to: [4, 3] },
        { san: "2... d5", from: [1, 3], to: [3, 3] },
        { san: "3. ♘c3", from: [7, 1], to: [5, 2] },
        { san: "3... dxe4", from: [3, 3], to: [4, 4] },
        { san: "4. ♘xe4", from: [5, 2], to: [4, 4] },
        { san: "4... ♝f5", from: [0, 2], to: [3, 5] },
        { san: "5. ♘g3", from: [4, 4], to: [5, 6] },
        { san: "5... ♝g6", from: [3, 5], to: [2, 6] },
        { san: "6. h4", from: [6, 7], to: [4, 7] },
        { san: "6... h6", from: [1, 7], to: [2, 7] },
        { san: "7. ♘f3", from: [7, 6], to: [5, 5] },
        { san: "7... ♞d7", from: [0, 1], to: [1, 3] },
        { san: "8. h5", from: [4, 7], to: [3, 7] },
        { san: "8... ♝h7", from: [2, 6], to: [1, 7] },
        { san: "9. ♗d3", from: [7, 5], to: [5, 3] },
        { san: "9... ♝xd3", from: [1, 7], to: [5, 3] },
        { san: "10. ♕xd3", from: [7, 3], to: [5, 3] },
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
        { san: "3. ♘c3", from: [7, 1], to: [5, 2] },
        { san: "3... ♞f6", from: [0, 6], to: [2, 5] },
        { san: "4. ♗g5", from: [7, 2], to: [3, 6] },
        { san: "4... ♝e7", from: [0, 5], to: [1, 4] },
        { san: "5. e3", from: [6, 4], to: [5, 4] },
        { san: "5... O-O", castle: "black-kingside" },
        { san: "6. ♘f3", from: [7, 6], to: [5, 5] },
        { san: "6... ♞bd7", from: [0, 1], to: [1, 3] },
        { san: "7. ♖c1", from: [7, 0], to: [7, 2] },
        { san: "7... c6", from: [1, 2], to: [2, 2] },
        { san: "8. ♗d3", from: [7, 5], to: [5, 3] },
        { san: "8... dxc4", from: [3, 3], to: [4, 2] },
        { san: "9. ♗xc4", from: [5, 3], to: [4, 2] },
        { san: "9... ♞d5", from: [2, 5], to: [3, 3] },
        { san: "10. ♗xe7", from: [3, 6], to: [1, 4] },
        { san: "10... ♛xe7", from: [0, 3], to: [1, 4] }
      ]
    },
    kingsindian: {
      name: "King's Indian Defense",
      moves: [
        { san: "1. d4", from: [6, 3], to: [4, 3] },
        { san: "1... ♞f6", from: [0, 6], to: [2, 5] },
        { san: "2. c4", from: [6, 2], to: [4, 2] },
        { san: "2... g6", from: [1, 6], to: [2, 6] },
        { san: "3. ♘c3", from: [7, 1], to: [5, 2] },
        { san: "3... ♝g7", from: [0, 5], to: [1, 6] },
        { san: "4. e4", from: [6, 4], to: [4, 4] },
        { san: "4... d6", from: [1, 3], to: [2, 3] },
        { san: "5. ♘f3", from: [7, 6], to: [5, 5] },
        { san: "5... O-O", castle: "black-kingside" },
        { san: "6. ♗e2", from: [7, 5], to: [6, 4] },
        { san: "6... e5", from: [1, 4], to: [3, 4] },
        { san: "7. O-O", castle: "kingside" },
        { san: "7... ♞c6", from: [0, 1], to: [2, 2] },
        { san: "8. d5", from: [4, 3], to: [3, 3] },
        { san: "8... ♞e7", from: [2, 2], to: [1, 4] },
        { san: "9. ♘e1", from: [5, 5], to: [6, 4] },
        { san: "9... ♞d7", from: [2, 5], to: [1, 3] },
        { san: "10. ♘d3", from: [6, 4], to: [5, 3] },
        { san: "10... f5", from: [1, 5], to: [3, 5] }
      ]
    },
    nimzoindian: {
      name: "Nimzo-Indian Defense",
      moves: [
        { san: "1. d4", from: [6, 3], to: [4, 3] },
        { san: "1... ♞f6", from: [0, 6], to: [2, 5] },
        { san: "2. c4", from: [6, 2], to: [4, 2] },
        { san: "2... e6", from: [1, 4], to: [2, 4] },
        { san: "3. ♘c3", from: [7, 1], to: [5, 2] },
        { san: "3... ♝b4", from: [0, 5], to: [4, 1] },
        { san: "4. e3", from: [6, 4], to: [5, 4] },
        { san: "4... O-O", castle: "black-kingside" },
        { san: "5. ♗d3", from: [7, 5], to: [5, 3] },
        { san: "5... d5", from: [1, 3], to: [3, 3] },
        { san: "6. ♘f3", from: [7, 6], to: [5, 5] },
        { san: "6... c5", from: [1, 2], to: [3, 2] },
        { san: "7. O-O", castle: "kingside" },
        { san: "7... ♞c6", from: [0, 1], to: [2, 2] },
        { san: "8. a3", from: [6, 0], to: [5, 0] },
        { san: "8... ♝xc3", from: [4, 1], to: [5, 2] },
        { san: "9. bxc3", from: [6, 1], to: [5, 2] },
        { san: "9... dxc4", from: [3, 3], to: [4, 2] },
        { san: "10. ♗xc4", from: [5, 3], to: [4, 2] },
        { san: "10... ♛c7", from: [0, 3], to: [1, 2] }
      ]
    },
    english: {
      name: "English Opening",
      moves: [
        { san: "1. c4", from: [6, 2], to: [4, 2] },
        { san: "1... e5", from: [1, 4], to: [3, 4] },
        { san: "2. ♘c3", from: [7, 1], to: [5, 2] },
        { san: "2... ♞f6", from: [0, 6], to: [2, 5] },
        { san: "3. ♘f3", from: [7, 6], to: [5, 5] },
        { san: "3... ♞c6", from: [0, 1], to: [2, 2] },
        { san: "4. g3", from: [6, 6], to: [5, 6] },
        { san: "4... d5", from: [1, 3], to: [3, 3] },
        { san: "5. cxd5", from: [4, 2], to: [3, 3] },
        { san: "5... ♞xd5", from: [2, 5], to: [3, 3] },
        { san: "6. ♗g2", from: [7, 5], to: [6, 6] },
        { san: "6... ♞b6", from: [3, 3], to: [2, 1] },
        { san: "7. O-O", castle: "kingside" },
        { san: "7... ♝e7", from: [0, 5], to: [1, 4] },
        { san: "8. a3", from: [6, 0], to: [5, 0] },
        { san: "8... O-O", castle: "black-kingside" },
        { san: "9. b4", from: [6, 1], to: [4, 1] },
        { san: "9... ♝e6", from: [0, 2], to: [2, 4] },
        { san: "10. d3", from: [6, 3], to: [5, 3] },
        { san: "10... f6", from: [1, 5], to: [2, 5] }
      ]
    }
};
function getBoardAtStep(openingKey, step) {
    const board= initialBoard.map(row => [...row]);
    const moves =openings[openingKey].moves;
    for(let i=0;i<step && i<moves.length;i++){
        if(moves[i].castle === "kingside"){
            board[7][6]=board[7][4];
            board[7][4] ="";
            board[7][5]=board[7][7];
            board[7][7] ="";

        }else if(moves[i].castle === "queenside"){
            board[7][2]=board[7][4];
            board[7][4] ="";
            board[7][3]=board[7][0];
            board[7][0] ="";
        }
        else if(moves[i].castle === "black-kingside"){
            board[0][6]=board[0][4];
            board[0][4] ="";
            board[0][5]=board[0][7];
            board[0][7] ="";

        }else if(moves[i].castle === "black-queenside"){
            board[0][2]=board[0][4];
            board[0][4] ="";
            board[0][3]=board[0][0];
            board[0][0] ="";
        }else{    
        const [fr,fc] = moves[i].from;
        const [tr,tc] = moves[i].to;
        board[tr][tc] = board[fr][fc];
        board[fr][fc] = "";
    }
}
    return board;
}
function updateTrainer() {
    const key = openingSelect.value;
    const opening = openings[key];
    const maxSteps = opening.moves.length;
    currentStep = Math.max(0, Math.min(currentStep, maxSteps));
    renderBoard(getBoardAtStep(key, currentStep));
    prevBtn.disabled = currentStep === 0;
    nextBtn.disabled = currentStep === maxSteps;
    if (currentStep === 0){
        statusEl.textContent = `${opening.name}: Starting position (0/${maxSteps} moves )`;
    } else {
        statusEl.textContent = `${opening.name}: ${opening.moves[currentStep - 1].san} (${currentStep}/${maxSteps})`;

    }

}
nextBtn.addEventListener("click", () => {
    currentStep++;
    updateTrainer();

} ) ;
prevBtn.addEventListener("click", () => {
    currentStep--;
    updateTrainer();

} ) ;
resetBtn.addEventListener("click", () => {
    currentStep = 0;
    updateTrainer();

} ) ;
openingSelect.addEventListener("change", () => {
    currentStep = 0;
    updateTrainer();

} ) ;
updateTrainer();