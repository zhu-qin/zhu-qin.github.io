import React from 'react';
// import LeftPanelIntro from '../intro/left_panel_intro';
import IntroductionLeftPanel from '../introduction_view/IntroductionLeftPanel.jsx'
import {GameScreen} from './GameScreen.tsx'

const textStyle = {
  padding: '5px',
  fontSize: '18px',
  textAlign: 'left'
}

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
