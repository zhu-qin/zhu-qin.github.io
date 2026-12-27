import { useEffect, useRef, useState } from 'react';
import StateManager from './stateManager.jsx';
import Images from './assets/images.jsx';
import LeftPanelSpaceInvaders from './left_panel_space_invaders.jsx';

let imagesLoaded = false;
let loadingPromise = null;

function InvadersView() {
  const [game, setGame] = useState(null);
  const canvasRef = useRef(null);
  const gameRef = useRef(null);

  useEffect(() => {
    let isActive = true;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    ctx.font = '24px serif';
    ctx.fillStyle = '#fff';

    if (!localStorage.highScores) {
      localStorage.highScores = '0';
    }

    const startGame = () => {
      if (!isActive) return;

      // Clean up any prior instance before creating a new one
      gameRef.current?.unMountGame();

      const nextGame = new StateManager({ context: ctx, reactView: null });
      nextGame.showMenu();
      gameRef.current = nextGame;
      setGame(nextGame);
    };

    if (imagesLoaded) {
      startGame();
    } else {
      if (!loadingPromise) {
        loadingPromise = Images.loadImages(ctx)
          .then(() => {
            imagesLoaded = true;
          })
          .catch((err) => {
            loadingPromise = null; // Allow retry if a load fails
            console.error('Failed to load Space Invaders images:', err);
          });
      }
      loadingPromise.then(() => {
        if (imagesLoaded) startGame();
      });
    }

    return () => {
      isActive = false;
      gameRef.current?.unMountGame();
      gameRef.current = null;
    };
  }, []);

  return (
    <div className="game-wrapper">
      {game && <LeftPanelSpaceInvaders game={game} />}
      <div className="gameview">
        <canvas ref={canvasRef} id="canvas" height="600" width="800" />
      </div>
    </div>
  );
}

export default InvadersView;