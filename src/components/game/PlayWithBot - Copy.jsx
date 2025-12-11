import React, { useState, useEffect } from "react";
import Board from "../board/Board";
import { Chess } from "chess.js";
import { findBestMove } from "../../engine/simpleEngine";

const PlayWithBot = ({ engine, moveList, setMoveList }) => {
  const [game] = useState(new Chess());

  const [board, setBoard] = useState(game.board());
  const [turn, setTurn] = useState("w");

  const [selectedSquare, setSelectedSquare] = useState(null);
  const [validMoves, setValidMoves] = useState([]);

  // -----------------------------
  // USER CLICK ON A SQUARE
  // -----------------------------
  const handleSquareClick = (square) => {
    // No piece selected yet → try to select piece
    if (!selectedSquare) {
      const moves = game.moves({ square, verbose: true });

      if (moves.length === 0) return; // no legal moves from here

      setSelectedSquare(square);
      setValidMoves(moves.map((m) => m.to));
      return;
    }

    // If clicked square is a valid move
    if (validMoves.includes(square)) {
      const move = game.move({ from: selectedSquare, to: square });

      if (move) {
        setBoard(game.board());
        setTurn(game.turn());
        setMoveList([...moveList, move.san]);

        // Tell bot to think
        if (engine) {
          engine.send(`position fen ${game.fen()}`);
          engine.send("go depth 10");
        }
      }
    }

    // Reset selection
    setSelectedSquare(null);
    setValidMoves([]);
  };

  // -----------------------------
  // BOT MOVE HANDLING
  // -----------------------------
  const onBotMove = (uciMove) => {
    const from = uciMove.slice(0, 2);
    const to = uciMove.slice(2, 4);

    const move = game.move({ from, to });

    if (move) {
      setBoard(game.board());
      setTurn(game.turn());
      setMoveList((prev) => [...prev, move.san]);
    }
  };

  // -----------------------------
  // ENGINE MESSAGE LISTENER
  // -----------------------------
  useEffect(() => {
    if (!engine) return;

    engine.onMessage((msg) => {
      console.log("ENGINE:", msg);

      if (msg.startsWith("bestmove")) {
        const parts = msg.split(" ");
        const bestMove = parts[1];

        if (bestMove && bestMove !== "(none)") {
          onBotMove(bestMove);
        }
      }
    });
  }, [engine]);

  // -----------------------------
  // RENDER BOARD
  // -----------------------------
  return (
    <Board
      boardState={board}
      turn={turn}
      selectedSquare={selectedSquare}
      validMoves={validMoves}
      onSquareClick={handleSquareClick}
    />
  );
};

export default PlayWithBot;
