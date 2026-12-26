import React from 'react';
import IntroductionView from './introduction_view/IntroductionView.jsx';
import ContactView from './contact_view/ContactView.jsx';
import InvadersView from './invaders_view/InvadersView.jsx';
import BlocksView from './tetris_view/BlocksView.jsx';
import SampleAppView from './sample_app/SampleAppView.jsx';
import TileGameView from './tile_game/TileGameView.jsx';


let Views = {
    "Introduction": IntroductionView,
    "BlazeFury": TileGameView,
    "Blocks": BlocksView,
    "Invaders": InvadersView,
    "App": SampleAppView,
    "Contact": ContactView

}

export default Views

