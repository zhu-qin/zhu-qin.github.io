import { Game } from "./src/game.tsx";
import { useEffect, useRef } from "react";

function GameScreen() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        const game = new Game(800,800,canvasRef.current);
        game.start();

        return () => {
            game.destroy();
        };
    }, []);

    return (
    <canvas
        ref={canvasRef}
        width={800}
        height={800}
        style={{ border: "1px solid black" }}
    />
);
}

export {GameScreen}



