// ===== STATUS TEXT =====
const statusText = document.getElementById("status");

// ===== MODE BUTTONS =====
const pvpBtn = document.getElementById("pvpBtn");
const pvcBtn = document.getElementById("pvcBtn");

// ===== SCOREBOARD =====
const scoreX = document.getElementById("scoreX");
const scoreDraw = document.getElementById("scoreDraw");
const scoreO = document.getElementById("scoreO");

// ===== GAME BOARD & CELLS =====
const board = document.getElementById("board");
const cells = document.querySelectorAll(".cell");

// ===== ACTION BUTTONS =====
const resetBtn = document.getElementById("resetBtn");
const clearBtn = document.getElementById("clearBtn");

let gameBoard = ["", "", "", "", "", "", "", "", ""]

let winningConditions = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], //horizontal
  [0, 3, 6], [1, 4, 7], [2, 5, 8], //vertical
  [0, 4, 8], [2, 4, 6] //diagonal
]

let vsComputer = false

let scores = {"X": 0, "O": 0, "draws": 0} 

let gameActive = true;

let currentPlayer = "X";

pvpBtn.addEventListener("click", () => {
  vsComputer = false
  setTimeout(switchMode, 500)
})

pvcBtn.addEventListener("click", () => {
  vsComputer = true
  setTimeout(switchMode, 500)
})

function switchMode() {
  if (vsComputer) {
    pvcBtn.classList.add("active")
    pvpBtn.classList.remove("active")
  } else {
    pvpBtn.classList.add("active")
    pvcBtn.classList.remove("active")
  }
  
  cells.forEach(cell => {
    cell.textContent = ""
    cell.classList.remove("winner", "x", "o", "filled")
  })
  
  gameBoard = ["", "", "", "", "", "", "", "", ""]
    
  currentPlayer = "X"
  statusText.textContent = `Player ${currentPlayer}'s Turn`
  
  gameActive = true
}

cells.forEach(cell => {
  cell.addEventListener("click", () => handleCellClick(cell))
})

function handleCellClick(cell) {
  const index = Number(cell.getAttribute("data-index"))
   
  if (gameBoard[index] !== "" || !gameActive) return
  
  if (vsComputer && currentPlayer === "O") return
  
  makeMove(index, currentPlayer)
  
  if (vsComputer && gameActive && currentPlayer === "O") {
    setTimeout(computerMove, 500)
  }
}

function makeMove(index, player) {
  gameBoard[index] = currentPlayer
  cells[index].textContent = currentPlayer
  cells[index].classList.add(currentPlayer.toLowerCase())
  cells[index].classList.add("filled")
  
  checkResult()
}

function computerMove() {
  if (!gameActive) return
  
  const move = findWinningMove("O") || findWinningMove("X") || getRandomMove() 
  
  if (move !== null) {
    makeMove(move, "O")
  }
}

function findWinningMove(player) {
  for (let condition of winningConditions) {
    const [a, b, c] = condition 
    const values = [gameBoard[a], gameBoard[b], gameBoard[c]]
    
    if (values.filter(value => value === player).length === 2 && values.includes("")) {
      return condition[values.indexOf("")]
    }
  }
  
  return null
}

function getRandomMove() {
  const emptySports = gameBoard.map((value, index) => value === "" ? index : null).filter(val => val !== null)
  
  if (emptySports.length === 0) return null
  
  const randomIndex = Math.floor(Math.random() * emptySports.length)
  
  return emptySports[randomIndex]
}

function checkResult() {
  let roundWon = false;
  let winningCells = []
  
  for (let conditon of winningConditions) {
    const [a, b, c] = conditon
    
    const cond = gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]
    
    if ( cond ) {
      roundWon = true
      winningCells = [a, b, c]
      
      break
    }
  }
  
  if ( roundWon ) {
    statusText.textContent = `Player ${currentPlayer} Wins!`
    gameActive = false
    highlightWinner(winningCells)
    
    scores[currentPlayer] += 1;
    updateScoreboard()
    
    return true
  }
  
  if (!gameBoard.includes("")) {
    statusText.textContent = "It is Draw";
    scores.draws += 1;
    updateScoreboard()
    gameActive = false
    return false
  }
  
  currentPlayer = currentPlayer === "X" ? "O" : "X" 
  statusText.textContent = `Player ${currentPlayer}'s Turn`
  
  return null  
}

function updateScoreboard() {
  scoreX.textContent = scores.X
  scoreO.textContent = scores.O
  scoreDraw.textContent = scores.draws
}

function highlightWinner(winningCells) {
  winningCells.forEach(index => {
    cells[index].classList.add("winner")
  })
}

resetBtn.addEventListener("click", () => {
  cells.forEach(cell => {
    cell.textContent = ""
    cell.classList.remove("winner", "x", "o", "filled")
  })
  
  gameBoard = ["", "", "", "", "", "", "", "", ""]
    
  currentPlayer = "X"
  statusText.textContent = `Player ${currentPlayer}'s Turn`
  
  gameActive = true
})

clearBtn.addEventListener("click", () => {
  scores = {"X": 0, "O": 0, "draws": 0} 
  scoreX.textContent = scores.X
  scoreO.textContent = scores.O
  scoreDraw.textContent = scores.draws
})


