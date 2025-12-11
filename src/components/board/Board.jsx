import React from "react";
import "../../styles/board.css";

// piece images
import b_bishop from "../../assets/pieces/b_bishop.svg";
import b_king from "../../assets/pieces/b_king.svg";
import b_knight from "../../assets/pieces/b_knight.svg";
import b_pawn from "../../assets/pieces/b_pawn.svg";
import b_queen from "../../assets/pieces/b_queen.svg";
import b_rook from "../../assets/pieces/b_rook.svg";

import w_bishop from "../../assets/pieces/w_bishop.svg";
import w_king from "../../assets/pieces/w_king.svg";
import w_knight from "../../assets/pieces/w_knight.svg";
import w_pawn from "../../assets/pieces/w_pawn.svg";
import w_queen from "../../assets/pieces/w_queen.svg";
import w_rook from "../../assets/pieces/w_rook.svg";

// map piece types to images
const pieceImages = {
  p: b_pawn,
  r: b_rook,
  n: b_knight,
  b: b_bishop,
  q: b_queen,
  k: b_king,

  P: w_pawn,
  R: w_rook,
  N: w_knight,
  B: w_bishop,
  Q: w_queen,
  K: w_king,
};

// board coordinates
const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
const ranks = [8, 7, 6, 5, 4, 3, 2, 1];

const Board = ({
  boardState,
  turn,
  selectedSquare,
  validMoves,
  onSquareClick,
}) => {
  return (
    <div className="board-wrapper">

      <div className="turn-indicator">
        {turn === "w" ? "White to move" : "Black to move"}
      </div>

      <div className="chess-board">
        {ranks.map((rank, rankIdx) =>
          files.map((file, fileIdx) => {
            const isDark = (rankIdx + fileIdx) % 2 === 0;
            const squareName = `${file}${rank}`;
            const piece = boardState[rankIdx][fileIdx];

            return (
              <div
                key={squareName}
                onClick={() => onSquareClick(squareName)}
                className={`
                  chess-square
                  ${isDark ? "dark" : "light"}
                  ${selectedSquare === squareName ? "selected" : ""}
                  ${validMoves.includes(squareName) ? "highlight" : ""}
                  ${
                    validMoves.includes(squareName) && piece
                      ? "capture"
                      : ""
                  }
                `}
              >
                {/* piece */}
                {piece && (
                  <img
                    src={
                      piece.color === "w"
                        ? pieceImages[piece.type.toUpperCase()]
                        : pieceImages[piece.type]
                    }
                    className="piece"
                  />
                )}

                {/* coordinate labels */}
                {file === "a" && (
                  <span className="square-label rank">{rank}</span>
                )}
                {rank === 1 && (
                  <span className="square-label file">{file}</span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Board;
