import React from 'react';
import IntroductionLeftPanel from '../introduction_view/IntroductionLeftPanel.jsx'
import {GameScreen} from './GameScreen.tsx'

function TileGameView(props) {
    return (
        <div className="game-wrapper">
          <IntroductionLeftPanel/>
          <div className="gameview">
                <GameScreen/>
          </div>
        </div>
    );
  
}

export default TileGameView;
