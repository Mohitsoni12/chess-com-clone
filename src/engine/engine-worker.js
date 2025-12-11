// src/engine/engine-worker.js
import { evaluateAllMoves } from "./simpleEngine";
import { Chess } from "chess.js";

self.onmessage = (event) => {
  const { type, fen, depth, difficulty } = event.data;
  if (type !== "search") return;

  const chess = new Chess(fen);

  // Get ALL evaluated moves
  const moves = evaluateAllMoves(fen, depth);

  if (!moves || moves.length === 0) {
    self.postMessage({ type: "bestmove", move: null });
    return;
  }

  //----------------------------------------------------
  // DIFFICULTY LOGIC
  //----------------------------------------------------
  let chosenSAN;

  if (difficulty === "easy") {
    // Pick 4th–6th best move (random)
    const idx = Math.min(5, moves.length - 1);
    chosenSAN = moves[idx].san;
  } 
  
  else if (difficulty === "medium") {
    // Pick 2nd or 3rd best
    const idx = Math.min(2, moves.length - 1);
    chosenSAN = moves[idx].san;
  } 
  
  else {
    // HARD → best move
    chosenSAN = moves[0].san;
  }

  //----------------------------------------------------
  // Convert SAN → UCI
  //----------------------------------------------------
  const verboseMoves = chess.moves({ verbose: true });
  const found = verboseMoves.find((m) => m.san === chosenSAN);

  if (!found) {
    self.postMessage({ type: "bestmove", move: null });
    return;
  }

  const uci =
    found.from + found.to + (found.promotion || "");

  //----------------------------------------------------
  // SEND RESULT BACK
  //----------------------------------------------------
  self.postMessage({
    type: "bestmove",
    move: uci,
    san: found.san,
  });
};
