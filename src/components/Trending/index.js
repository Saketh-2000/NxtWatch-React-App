import {Component} from 'react'
import Cookies from 'js-cookie'
import {HiFire} from 'react-icons/hi'
import NxtWatchContext from '../../context/NxtWatchContext'
import {
  TrendingContainer,
  Banner,
  BannerIcon,
  BannerText,
  VideoList,
  VideoItem,
  Thumbnail,
  VideoInfo,
  VideoTitle,
  ChannelName,
} from './styledComponents'

class Trending extends Component {
  state = {
    videos: [],
    loading: true,
    error: false,
  }

  componentDidMount() {
    this.fetchTrendingVideos()
  }

  fetchTrendingVideos = async () => {
    this.setState({loading: true, error: false})
    try {
      const response = await fetch('https://apis.ccbp.in/videos/trending', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${Cookies.get('jwt_token')}`,
          // 'Cache-Control': 'no-cache',
        },
      })
      if (!response.ok) {
        throw new Error('Failed to fetch')
      }
      const data = await response.json()
      console.log(data)
      const formattedData = data.videos.map(video => ({
        id: video.id,
        title: video.title,
        thumbnailUrl: video.thumbnail_url,
        channelName: video.channel.name,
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
              <TrendingContainer isDark={isDark} data-testid="loader">
                Loading...
              </TrendingContainer>
            )
          }

          if (error) {
            return (
              <TrendingContainer isDark={isDark}>
                Failed to load trending videos.
              </TrendingContainer>
            )
          }

          return (
            <TrendingContainer isDark={isDark}>
              <Banner isDark={isDark}>
                <BannerIcon>
                  <HiFire />
                </BannerIcon>
                <BannerText isDark={isDark}>Trending</BannerText>
              </Banner>
              <VideoList>
                {videos.map(video => (
                  <VideoItem
                    onClick={() => this.getVideoId(video.id)}
                    key={video.id}
                    isDark={isDark}
                  >
                    <Thumbnail src={video.thumbnailUrl} alt="video thumbnail" />
                    <VideoInfo>
                      <VideoTitle isDark={isDark}>{video.title}</VideoTitle>
                      <ChannelName isDark={isDark}>
                        {video.channelName} • {video.viewCount} views
                      </ChannelName>
                    </VideoInfo>
                  </VideoItem>
                ))}
              </VideoList>
            </TrendingContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Trending
