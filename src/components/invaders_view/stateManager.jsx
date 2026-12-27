import MenuState from './gameState/menuState.jsx'
import PlayingState from './gameState/playingState.jsx'
import KeyManager from './keyManager.jsx'
import SpaceInvadersConfig from './spaceInvadersConfig.jsx'

class StateManager {
  constructor(init) {
    this.config = SpaceInvadersConfig
    this.gameWidth = SpaceInvadersConfig.gameWidth
    this.gameHeight = SpaceInvadersConfig.gameHeight
    this.keyManager = new KeyManager({stateManager: this})
    this.menuState = new MenuState({stateManager: this})
    this.playingState = new PlayingState({stateManager: this})
    this.currentState = this.menuState
    this.context = init.context
    this.reactView = init.reactView
    this.running = false
    this.forceUpdate = undefined
  }

  showMenu() {
    this.setMenuState()
    this.run()
  }

  unMountGame() {
    this.running = false
    if (this.interval) {
      clearInterval(this.interval)
      this.interval = null
    }
    this.keyManager.clearKeyListeners()
  }
  setMenuState(){
    this.currentState = this.menuState
    this.keyManager.addStartListener()
  }

  addScoreListener(listener) {
    this.forceUpdate = listener
    return {
      remove: () => delete this.forceUpdate
    }
  }

  preTick() {
    this.currentState.preTick()
  }


  tick() {
    this.currentState.tick()
  }

  render() {
    this.context.clearRect(0, 0, 800, 600)
    this.currentState.render()
  }

  postRender() {
    this.currentState.postRender()
  }

  run() {
    this.running = true;
    this.interval = setInterval(() => {
          if (this.running) {
            this.forceUpdate()
            this.tick()
            this.render()
          } else {
            clearInterval(this.interval)
            this.interval = null;
          }
    }, 1000/60)
  }

}

export default StateManager
