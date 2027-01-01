import React from 'react';
import IntroductionLeftPanel from '../introduction_view/IntroductionLeftPanel.jsx'



const textStyle = {
  padding: '5px',
  fontSize: '18px',
  textAlign: 'left'
}

class SampleAppView extends React.Component {
  constructor(props) {
    super(props)
  }

  render() {
    return (
        <div className="game-wrapper">
          <IntroductionLeftPanel/>
          <div className="gameview">
            <div className="intro-wrapper">
              <div style={textStyle}>
                This application was built as a digital asset management tool.<br></br>
              </div>
              <video src="src/assets/nuxeo_app.mp4" controls></video>
            </div>
          </div>
        </div>
    );
  }
}

export default SampleAppView;
