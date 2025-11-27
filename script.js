// Factory: Player
const Player = (name, mark) => {
    const getName = () => name || (mark === "X" ? "Jogador 1" : "Jogador 2");
    const getMark = () => mark;
    return { getName, getMark };
  };
  
  // Module: Gameboard (IIFE)
  const Gameboard = (() => {
    const board = Array(9).fill(""); // 0..8
  
    const getBoard = () => [...board];
    const setCell = (index, mark) => {
      if (board[index] !== "" || index < 0 || index > 8) return false;
      board[index] = mark;
      return true;
    };
    const reset = () => board.fill("");
  
    // Checa estados de vitória/empate
    const winningLines = [
      [0,1,2],[3,4,5],[6,7,8], // linhas
      [0,3,6],[1,4,7],[2,5,8], // colunas
      [0,4,8],[2,4,6]          // diagonais
    ];
  
    const getResult = () => {
      for (const [a,b,c] of winningLines) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
          return { status: "win", winnerMark: board[a], line: [a,b,c] };
        }
      }
      if (board.every(cell => cell !== "")) return { status: "draw" };
      return { status: "ongoing" };
    };
  
    return { getBoard, setCell, reset, getResult, winningLines };
  })();
  
  // Module: DisplayController (IIFE)
  const DisplayController = (() => {
    const boardEl = document.getElementById("board");
    const statusEl = document.getElementById("status");
    const startBtn = document.getElementById("startBtn");
    const resetBtn = document.getElementById("resetBtn");
    const p1Input = document.getElementById("player1");
    const p2Input = document.getElementById("player2");
  
    // Gera células
    const renderBoardSkeleton = () => {
      boardEl.innerHTML = "";
      for (let i = 0; i < 9; i++) {
        const cell = document.createElement("button");
        cell.className = "cell";
        cell.setAttribute("role", "gridcell");
        cell.setAttribute("data-index", i);
        cell.setAttribute("aria-label", `Posição ${i}`);
        boardEl.appendChild(cell);
      }
    };
  
    const renderBoardMarks = (board, winningLine = []) => {
      const cells = boardEl.querySelectorAll(".cell");
      cells.forEach((cell, i) => {
        cell.textContent = board[i];
        cell.classList.toggle("win", winningLine.includes(i));
        cell.setAttribute("aria-disabled", board[i] ? "true" : "false");
      });
    };
  
    const setStatus = (text) => { statusEl.textContent = text; };
    const setBoardStateClass = (state) => {
      boardEl.classList.remove("win", "draw");
      if (state === "win") boardEl.classList.add("win");
      if (state === "draw") boardEl.classList.add("draw");
    };
  
    const toggleControls = (playing) => {
      p1Input.disabled = playing;
      p2Input.disabled = playing;
      startBtn.disabled = playing;
    };
  
    // Expondo apenas o que é necessário
    return {
      renderBoardSkeleton,
      renderBoardMarks,
      setStatus,
      setBoardStateClass,
      toggleControls,
      hooks: { boardEl, statusEl, startBtn, resetBtn, p1Input, p2Input }
    };
  })();
  
  // Module: GameController (IIFE)
  const GameController = (() => {
    let players = [];
    let current = 0; // índice do jogador atual
    let playing = false;
  
    const start = (p1Name, p2Name) => {
      players = [Player(p1Name, "X"), Player(p2Name, "O")];
      current = 0;
      playing = true;
      Gameboard.reset();
      DisplayController.renderBoardSkeleton();
      bindBoardEvents();
      DisplayController.renderBoardMarks(Gameboard.getBoard());
      DisplayController.setStatus(`Vez de ${players[current].getName()} ( ${players[current].getMark()} )`);
      DisplayController.setBoardStateClass("ongoing");
      DisplayController.toggleControls(true);
    };
  
    const reset = () => {
      Gameboard.reset();
      playing = false;
      DisplayController.renderBoardSkeleton();
      DisplayController.renderBoardMarks(Gameboard.getBoard());
      DisplayController.setStatus("Preencha os nomes e clique em Iniciar.");
      DisplayController.setBoardStateClass("ongoing");
      DisplayController.toggleControls(false);
      unbindBoardEvents(); // limpa handlers por segurança
    };
  
    const bindBoardEvents = () => {
      DisplayController.hooks.boardEl.addEventListener("click", onCellClick);
    };
    const unbindBoardEvents = () => {
      DisplayController.hooks.boardEl.removeEventListener("click", onCellClick);
    };
  
    const onCellClick = (e) => {
      const cell = e.target.closest(".cell");
      if (!cell || !playing) return;
  
      const index = Number(cell.dataset.index);
      const mark = players[current].getMark();
  
      // Tenta jogar
      const placed = Gameboard.setCell(index, mark);
      if (!placed) return; // posição ocupada
  
      // Render
      const result = Gameboard.getResult();
      const winningLine = result.line || [];
      DisplayController.renderBoardMarks(Gameboard.getBoard(), winningLine);
  
      // Verifica estado do jogo
      if (result.status === "win") {
        playing = false;
        DisplayController.setBoardStateClass("win");
        DisplayController.setStatus(`Vitória de ${players[current].getName()} ( ${mark} )!`);
        return;
      }
      if (result.status === "draw") {
        playing = false;
        DisplayController.setBoardStateClass("draw");
        DisplayController.setStatus("Empate! Ninguém venceu desta vez.");
        return;
      }
  
      // Alterna jogador
      current = (current + 1) % 2;
      DisplayController.setStatus(`Vez de ${players[current].getName()} ( ${players[current].getMark()} )`);
    };
  
    return { start, reset };
  })();
  
  // Wire-up: botões e inicialização visual
  (() => {
    const { startBtn, resetBtn, p1Input, p2Input } = DisplayController.hooks;
    DisplayController.renderBoardSkeleton();
    DisplayController.renderBoardMarks(Gameboard.getBoard());
  
    startBtn.addEventListener("click", () => {
      const p1 = p1Input.value.trim() || "Jogador 1";
      const p2 = p2Input.value.trim() || "Jogador 2";
      GameController.start(p1, p2);
    });
  
    resetBtn.addEventListener("click", () => GameController.reset());
  })();
  