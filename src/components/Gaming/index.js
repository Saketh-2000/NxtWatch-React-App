import {Component} from 'react'
import Cookies from 'js-cookie'
import {SiYoutubegaming} from 'react-icons/si'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  GamingContainer,
  VideoList,
  VideoItem,
  Thumbnail,
  VideoInfo,
  VideoTitle,
  ChannelName,
  BannerText,
  Banner,
  BannerIcon,
} from './styledComponents'

class Gaming extends Component {
  state = {
    videos: [],
    loading: true,
    error: false,
  }

  componentDidMount() {
    this.fetchGamingVideos()
  }

  fetchGamingVideos = async () => {
    this.setState({loading: true, error: false})
    try {
      const response = await fetch('https://apis.ccbp.in/videos/gaming', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${Cookies.get('jwt_token')}`,
        },
      })
      if (!response.ok) {
        throw new Error('Failed to fetch')
      }
      const data = await response.json()

      const formattedData = data.videos.map(video => ({
        id: video.id,
        title: video.title,
        thumbnailUrl: video.thumbnail_url,
        viewCount: video.view_count,
      }))
      this.setState({videos: formattedData, loading: false})
    } catch (err) {
      this.setState({error: true, loading: false})
    }
  }

  getVideoId = id => {
    const {history} = this.props
    history.push(`/videos/${id}`)
  }

  render() {
    const {videos, loading, error} = this.state

    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDark} = value

          if (loading) {
            return (
              <GamingContainer isDark={isDark} data-testid="loader">
                Loading...
              </GamingContainer>
            )
          }

          if (error) {
            return (
              <GamingContainer isDark={isDark}>
                Failed to load gaming videos.
              </GamingContainer>
            )
          }

          return (
            <GamingContainer isDark={isDark}>
              <Banner isDark={isDark}>
                <BannerIcon>
                  <SiYoutubegaming />
                </BannerIcon>
                <BannerText isDark={isDark}>Gaming</BannerText>
              </Banner>
              <VideoList>
                {videos.map(video => (
                  <VideoItem
                    key={video.id}
                    onClick={() => this.getVideoId(video.id)}
                    isDark={isDark}
                  >
                    <Thumbnail src={video.thumbnailUrl} alt="video thumbnail" />
                    <VideoInfo>
                      <VideoTitle isDark={isDark}>{video.title}</VideoTitle>
                      <ChannelName isDark={isDark}>
                        {video.viewCount} Watching now
                      </ChannelName>
                    </VideoInfo>
                  </VideoItem>
                ))}
              </VideoList>
            </GamingContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Gaming
