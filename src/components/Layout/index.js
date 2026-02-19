// components/Layout/index.js
import {Switch, Route} from 'react-router-dom'
import Sidebar from '../Sidebar'
import Home from '../Home'
import VideoPlayer from '../VideoPlayer'
import Trending from '../Trending'
import SavedVideos from '../SavedVideos'
import Heading from '../Heading'
import {PageNotFound} from '../PageNotFound'
import Gaming from '../Gaming'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  LayoutContainer,
  SidebarContainer,
  ContentContainer,
} from './styledComponents'

const Layout = () => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isDark, toggleTheme} = value

      return (
        <>
          <Heading isDark={isDark} toggleTheme={toggleTheme} />

          <LayoutContainer>
            <SidebarContainer>
              <Sidebar />
            </SidebarContainer>

            <ContentContainer>
              <Switch>
                <Route exact path="/" component={Home} />
                <Route exact path="/trending" component={Trending} />
                <Route exact path="/gaming" component={Gaming} />
                <Route exact path="/saved-videos" component={SavedVideos} />
                <Route exact path="/videos/:id" component={VideoPlayer} />
                <Route component={PageNotFound} />
              </Switch>
            </ContentContainer>
          </LayoutContainer>
        </>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default Layout
