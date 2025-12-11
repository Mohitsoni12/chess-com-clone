import React, { useState, useEffect } from "react";
import "./BotGame.css";

import { createEngine } from "../../engine/engine";
import PlayWithBot from "../../components/game/PlayWithBot";

const BotGame = () => {
  const [moveList, setMoveList] = useState([]);
  const [engine, setEngine] = useState(null);

  // NEW - difficulty state
  const [difficulty, setDifficulty] = useState("medium");

  const groupedMoves = [];
  for (let i = 0; i < moveList.length; i += 2) {
    groupedMoves.push({
      white: moveList[i],
      black: moveList[i + 1] || "",
    });
  }

  useEffect(() => {
    const eng = createEngine();
    setEngine(eng);

    return () => {
      eng.terminate();
    };
  }, []);

  return (
    <div className="bot-game-root">
      {/* LEFT SIDE - GAME + BOARD */}
      <section className="bot-game-left">
        {/* PASSING DIFFICULTY */}
        <PlayWithBot
          engine={engine}
          moveList={moveList}
          setMoveList={setMoveList}
          difficulty={difficulty}   
          
        />
      </section>

      {/* RIGHT SIDE - INFO + MOVES */}
      <section className="bot-game-right">
        <div className="bot-header">
          <div className="bot-avatar" />
          <div>
            <div className="bot-name">Computer</div>

            {/* SHOW LEVEL */}
            <div className="bot-rating">Level: {difficulty}</div>
          </div>
        </div>

        <div className="bot-panel">

          {/* NEW - difficulty dropdown */}
          <div className="bot-panel-section">
            <h3>Difficulty</h3>
            <select
              className="difficulty-select"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          {/* MOVE LIST */}
          <div className="bot-panel-section">
            <h3>Moves</h3>
            <div className="moves-list">
              {groupedMoves.length === 0 ? (
                <p>No moves yet.</p>
              ) : (
                <table className="move-table">
                  <tbody>
                    {groupedMoves.map((mv, index) => (
                      <tr key={index}>
                        <td className="move-number">{index + 1}.</td>
                        <td>{mv.white}</td>
                        <td>{mv.black}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* CONTROLS */}
          <div className="bot-panel-section">
            <h3>Controls</h3>
            <div className="bot-buttons">
              <button disabled>Undo</button>
              <button>Resign</button>
              <button>New Game</button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default BotGame;
