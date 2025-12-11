// src/engine/engine.js
export function createEngine() {
  // Worker import (Vite + React compatible)
  const worker = new Worker(new URL("./engine-worker.js", import.meta.url), {
    type: "module",
  });

  let bestMoveCallback = null;

  // Listen for messages coming from worker
  worker.onmessage = (event) => {
    const data = event.data;

    if (data.type === "bestmove") {
      if (bestMoveCallback) {
        bestMoveCallback(data); 
      }
    }
  };

  return {
    /**
     * Ask engine to calculate best move.
     * @param {string} fen - Current position in FEN
     * @param {number} depth - Search depth (1,2,3…)
     * @param {string} difficulty - "easy" | "medium" | "hard"
     */
    search(fen, depth = 2, difficulty = "medium") {
      worker.postMessage({
        type: "search",
        fen,
        depth,
        difficulty,
      });
    },

    /**
     * Assign callback when worker sends the best move.
     */
    onBestMove(callback) {
      bestMoveCallback = callback;
    },

    /**
     * Clean destroy worker
     */
    terminate() {
      worker.terminate();
    },
  };
}
