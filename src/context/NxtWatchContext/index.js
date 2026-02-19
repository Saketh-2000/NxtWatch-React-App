import {createContext} from 'react'

const NxtWatchContext = createContext({
  isDark: false,
  toggleTheme: () => {},
  savedVideos: [],
  addSavedVideo: () => {},
})

export default NxtWatchContext
