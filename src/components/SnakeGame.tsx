import React, { useEffect, useRef, useState, useCallback } from "react";
import { Direction, Point } from "../types";
import { GRID_SIZE, CANVAS_SIZE, INITIAL_SPEED } from "../constants";

interface SnakeGameProps {
  onGameOver: (score: number) => void;
  onScoreUpdate: (score: number) => void;
}

export const SnakeGame: React.FC<SnakeGameProps> = ({ onGameOver, onScoreUpdate }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>("RIGHT");
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
        y: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection("RIGHT");
    setScore(0);
    onScoreUpdate(0);
    generateFood([{ x: 10, y: 10 }]);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case "UP": newHead.y -= 1; break;
        case "DOWN": newHead.y += 1; break;
        case "LEFT": newHead.x -= 1; break;
        case "RIGHT": newHead.x += 1; break;
      }

      // Wall collision
      if (
        newHead.x < 0 || 
        newHead.x >= CANVAS_SIZE / GRID_SIZE || 
        newHead.y < 0 || 
        newHead.y >= CANVAS_SIZE / GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsPaused(true);
        onGameOver(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        onScoreUpdate(newScore);
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, score, generateFood, onGameOver, onScoreUpdate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp": if (direction !== "DOWN") setDirection("UP"); break;
        case "ArrowDown": if (direction !== "UP") setDirection("DOWN"); break;
        case "ArrowLeft": if (direction !== "RIGHT") setDirection("LEFT"); break;
        case "ArrowRight": if (direction !== "LEFT") setDirection("RIGHT"); break;
        case " ": setIsPaused(prev => !prev); break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused) {
      gameLoopRef.current = setInterval(moveSnake, INITIAL_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPaused, moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = "#08080a";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw snake
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#ff007f";
    ctx.fillStyle = "#ff007f";
    snake.forEach((segment, index) => {
      ctx.fillRect(segment.x * GRID_SIZE, segment.y * GRID_SIZE, GRID_SIZE - 2, GRID_SIZE - 2);
      if (index === 0) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(segment.x * GRID_SIZE + 4, segment.y * GRID_SIZE + 4, 4, 4);
        ctx.fillStyle = "#ff007f";
      }
    });

    // Draw food
    ctx.shadowColor = "#00f3ff";
    ctx.fillStyle = "#00f3ff";
    ctx.beginPath();
    ctx.arc(
      food.x * GRID_SIZE + GRID_SIZE / 2, 
      food.y * GRID_SIZE + GRID_SIZE / 2, 
      GRID_SIZE / 2 - 2, 
      0, 
      Math.PI * 2
    );
    ctx.fill();

    // Reset shadow for performance
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative group">
      <canvas
        id="snake-canvas"
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        className="neon-border-pink backdrop-blur-sm rounded-2xl grid-pattern overflow-hidden"
      />
      {isPaused && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-2xl">
          <button
            onClick={resetGame}
            className="px-8 py-3 bg-white text-black font-black uppercase tracking-widest rounded-lg hover:bg-neon-cyan hover:text-black transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            {score > 0 ? "Reboot Game" : "Input Start"}
          </button>
        </div>
      )}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="px-3 py-1 bg-black/80 rounded-full text-[10px] uppercase tracking-tighter text-pink-500 font-bold border border-pink-500/30">
          Sync Speed: {Math.floor(1000 / INITIAL_SPEED)}Hz
        </div>
        <div className="px-3 py-1 bg-black/80 rounded-full text-[10px] uppercase tracking-tighter text-cyan-500 font-bold border border-cyan-500/30">
          {isPaused ? "PAUSED [SPACE]" : "ACTIVE"}
        </div>
      </div>
    </div>
  );
};
