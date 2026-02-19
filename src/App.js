import {Component} from 'react'
import {Switch, Route} from 'react-router-dom'
import NxtWatchContext from './context/NxtWatchContext'
import Login from './components/Login'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'

class App extends Component {
  state = {
    isDark: false,
    savedVideos: [],
  }

  addSavedVideo = video => {
    this.setState(prev => ({
      savedVideos: [...prev.savedVideos, video],
    }))
  }

  toggleTheme = () => {
    this.setState(prevState => ({isDark: !prevState.isDark}))
  }

  render() {
    const {isDark, savedVideos} = this.state
    console.log('savedVideos', savedVideos.length)
    return (
      <NxtWatchContext.Provider
        value={{
          isDark,
          toggleTheme: this.toggleTheme,
          savedVideos,
          addSavedVideo: this.addSavedVideo,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute path="/" component={Layout} />
        </Switch>
      </NxtWatchContext.Provider>
    )
  }
}

export default App
