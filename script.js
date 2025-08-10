const boardEl = document.getElementById('board');
const messageEl = document.getElementById('message');
const xWinsEl = document.getElementById('xWins');
oWinsEl = document.getElementById('oWins');
drawsEl = document.getElementById('draws');
const newGameBtn = document.getElementById('newGame');

let board = Array(9).fill(null);
let turn = 'X';
let gameOver = false;

const winningCombos = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function createBoard(){
  boardEl.innerHTML = '';
  for(let i=0;i<9;i++){
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = i;
    cell.addEventListener('click', onCellClick);
    boardEl.appendChild(cell);
  }
}

function onCellClick(e){
  const idx = e.target.dataset.index;
  if(board[idx] || gameOver) return;
  board[idx] = turn;
  render();
  const winner = checkWinner();
  if(winner){
    messageEl.textContent = `${winner} wins!`;
    gameOver = true;
  } else if(board.every(Boolean)){
    messageEl.textContent = 'Draw!';
    gameOver = true;
  } else {
    turn = turn === 'X' ? 'O' : 'X';
    messageEl.textContent = `Turn: ${turn}`;
  }
}

function checkWinner(){
  for(const [a,b,c] of winningCombos){
    if(board[a] && board[a] === board[b] && board[a] === board[c]){
      return board[a];
    }
  }
  return null;
}

function render(){
  for(let i=0;i<9;i++){
    const cell = boardEl.children[i];
    cell.textContent = board[i] || '';
    if(board[i]) cell.classList.add('disabled');
  }
}

function resetGame(){
  board = Array(9).fill(null);
  turn = 'X';
  gameOver = false;
  messageEl.textContent = 'Make a move';
  render();
}

newGameBtn.addEventListener('click', resetGame);

createBoard();