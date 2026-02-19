import {Component} from 'react'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  SavedVideosContainer,
  VideosList,
  VideoCard,
  SavedVideosImage,
  Thumbnail,
  VideoTitle,
} from './styledComponents'

class SavedVideos extends Component {
  render() {
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDark, savedVideos} = value
          if (savedVideos.length === 0) {
            return (
              <div>
                <SavedVideosImage
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                  alt="no saved videos"
                />
                <h1>No saved videos found</h1>
                <p>You can save your videos while watching them</p>
              </div>
            )
          }
          return (
            <SavedVideosContainer isDark={isDark}>
              <VideosList>
                {savedVideos.map(eachVideo => (
                  <VideoCard key={eachVideo.id} isDark={isDark}>
                    <Thumbnail
                      src={eachVideo.thumbnailUrl}
                      alt={eachVideo.title}
                    />
                    <VideoTitle isDark={isDark}>{eachVideo.title}</VideoTitle>
                  </VideoCard>
                ))}
              </VideosList>
            </SavedVideosContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default SavedVideos
