// src/engine/simpleEngine.js
import { Chess } from "chess.js";

/*---------------------------------------------------------
  MATERIAL SCORES
---------------------------------------------------------*/
const PIECE_VALUES = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 0,
};

/*---------------------------------------------------------
  PIECE-SQUARE TABLES
---------------------------------------------------------*/
const PST = {
  p: [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [5, 5, 5, 5, 5, 5, 5, 5],
    [1, 1, 2, 3, 3, 2, 1, 1],
    [0, 0, 1, 3, 3, 1, 0, 0],
    [0, 0, 1, 3, 3, 1, 0, 0],
    [1, -1, -2, 0, 0, -2, -1, 1],
    [1, 2, 2, -3, -3, 2, 2, 1],
    [0, 0, 0, 0, 0, 0, 0, 0],
  ],
  n: [
    [-5, -4, -3, -3, -3, -3, -4, -5],
    [-4, -2, 0, 0, 0, 0, -2, -4],
    [-3, 0, 1, 1, 1, 1, 0, -3],
    [-3, 0, 1, 2, 2, 1, 0, -3],
    [-3, 0, 1, 2, 2, 1, 0, -3],
    [-3, 0, 1, 1, 1, 1, 0, -3],
    [-4, -2, 0, 0, 0, 0, -2, -4],
    [-5, -4, -3, -3, -3, -3, -4, -5],
  ],
  b: [
    [-2, -1, -1, -1, -1, -1, -1, -2],
    [-1, 0, 0, 0, 0, 0, 0, -1],
    [-1, 0, 1, 1, 1, 1, 0, -1],
    [-1, 1, 1, 1, 1, 1, 1, -1],
    [-1, 0, 1, 1, 1, 1, 0, -1],
    [-1, 1, 0, 0, 0, 0, 1, -1],
    [-1, 0, 0, 0, 0, 0, 0, -1],
    [-2, -1, -1, -1, -1, -1, -1, -2],
  ],
  r: [
    [0, 0, 0, 1, 1, 0, 0, 0],
    [-1, 0, 0, 0, 0, 0, 0, -1],
    [-1, 0, 0, 0, 0, 0, 0, -1],
    [-1, 0, 0, 0, 0, 0, 0, -1],
    [-1, 0, 0, 0, 0, 0, 0, -1],
    [-1, 0, 0, 0, 0, 0, 0, -1],
    [1, 2, 2, 2, 2, 2, 2, 1],
    [0, 0, 0, 1, 1, 0, 0, 0],
  ],
  q: Array(8).fill(Array(8).fill(0)),
  k: Array(8).fill(Array(8).fill(0)),
};

/*---------------------------------------------------------
  EVALUATION
---------------------------------------------------------*/
function evaluateBoard(chess) {
  const board = chess.board();
  let score = 0;

  // MATERIAL + PST
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece) continue;

      const val = PIECE_VALUES[piece.type];
      const pst = PST[piece.type][piece.color === "w" ? r : 7 - r][c];

      score += piece.color === "w" ? val + pst : -(val + pst);
    }
  }

  // MOBILITY
  const moves = chess.moves({ verbose: true });
  const wm = moves.filter((m) => m.color === "w").length;
  const bm = moves.filter((m) => m.color === "b").length;

  score += (wm - bm) * 5;

  return score;
}

/*---------------------------------------------------------
  MINIMAX + ALPHA-BETA
---------------------------------------------------------*/
function minimax(chess, depth, alpha, beta, maximizing) {
  if (depth === 0 || chess.isGameOver()) {
    if (chess.isCheckmate()) {
      return chess.turn() === "w" ? -99999 : 99999;
    }
    return evaluateBoard(chess);
  }

  const moves = chess.moves();

  if (maximizing) {
    let best = -Infinity;

    for (const move of moves) {
      chess.move(move);
      best = Math.max(best, minimax(chess, depth - 1, alpha, beta, false));
      chess.undo();

      alpha = Math.max(alpha, best);
      if (alpha >= beta) break;
    }

    return best;
  }

  let best = Infinity;

  for (const move of moves) {
    chess.move(move);
    best = Math.min(best, minimax(chess, depth - 1, alpha, beta, true));
    chess.undo();

    beta = Math.min(beta, best);
    if (alpha >= beta) break;
  }

  return best;
}

/*---------------------------------------------------------
  BEST MOVE (classic)
---------------------------------------------------------*/
export function findBestMove(fen, depth = 2) {
  const chess = new Chess(fen);
  const moves = chess.moves();
  if (moves.length === 0) return null;

  const isWhite = chess.turn() === "w";
  let bestMove = null;
  let bestEval = isWhite ? -Infinity : Infinity;

  for (const move of moves) {
    chess.move(move);
    const evalScore = minimax(chess, depth - 1, -Infinity, Infinity, !isWhite);
    chess.undo();

    if (isWhite && evalScore > bestEval) {
      bestEval = evalScore;
      bestMove = move;
    }

    if (!isWhite && evalScore < bestEval) {
      bestEval = evalScore;
      bestMove = move;
    }
  }

  return bestMove;
}

/*---------------------------------------------------------
  NEW: ALL MOVES SORTED BY SCORE
---------------------------------------------------------*/
export function evaluateAllMoves(fen, depth = 2) {
  const chess = new Chess(fen);
  const moves = chess.moves();
  if (moves.length === 0) return [];

  const isWhite = chess.turn() === "w";

  const results = moves.map((move) => {
    chess.move(move);
    const score = minimax(chess, depth - 1, -Infinity, Infinity, !isWhite);
    chess.undo();
    return { san: move, score };
  });

  return results.sort((a, b) =>
    isWhite ? b.score - a.score : a.score - b.score
  );
}
