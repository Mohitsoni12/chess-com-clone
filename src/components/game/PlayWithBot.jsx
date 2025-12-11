import React, { useState, useEffect } from "react";
import Board from "../board/Board";
import { Chess } from "chess.js";

const PlayWithBot = ({ engine, moveList, setMoveList, difficulty }) => {
  const [game] = useState(new Chess());

  const [board, setBoard] = useState(game.board());
  const [turn, setTurn] = useState("w");

  const [selectedSquare, setSelectedSquare] = useState(null);
  const [validMoves, setValidMoves] = useState([]);

  // --------------------------------------
  // USER MOVE HANDLER
  // --------------------------------------
  const handleSquareClick = (square) => {
    if (turn !== "w") return; // user = white only for now

    // Select piece
    if (!selectedSquare) {
      const moves = game.moves({ square, verbose: true });
      if (moves.length === 0) return;

      setSelectedSquare(square);
      setValidMoves(moves.map((m) => m.to));
      return;
    }

    // If clicked is valid destination
    if (validMoves.includes(square)) {
      const move = game.move({ from: selectedSquare, to: square });

      if (move) {
        setBoard(game.board());
        setTurn(game.turn());
        setMoveList((prev) => [...prev, move.san]);

        // --------------------------------------
        // Ask Engine to Think
        // --------------------------------------
        if (engine) {
          const depth =
            difficulty === "easy" ? 1 :
            difficulty === "medium" ? 2 :
            3; // hard = depth 3

          engine.search(game.fen(), depth, difficulty);
        }
      }
    }

    // Reset selection
    setSelectedSquare(null);
    setValidMoves([]);
  };

  // --------------------------------------
  // BOT MOVE APPLY
  // --------------------------------------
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

  // --------------------------------------
  // ENGINE LISTENER
  // --------------------------------------
  useEffect(() => {
    if (!engine) return;

    engine.onBestMove((msg) => {
      if (!msg || !msg.move) return;
      onBotMove(msg.move);
    });
  }, [engine]);

  // --------------------------------------
  // RENDER BOARD
  // --------------------------------------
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
