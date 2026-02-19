import {Component} from 'react'
import Cookies from 'js-cookie'
import {differenceInYears} from 'date-fns'
import {FaRegSave} from 'react-icons/fa'
import {AiOutlineDislike, AiOutlineLike} from 'react-icons/ai'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  VideosContainer,
  PlayerWrapper,
  Title,
  Stats,
  ChannelRow,
  ChannelImage,
  ActionButton,
  ChannelName,
  Subscribers,
  Description,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

/* component */

class VideoPlayer extends Component {
  state = {
    videoDetail: null,
    apiStatus: apiStatusConstants.initial,
    likeStatus: false,
    dislikeStatus: false,
  }

  componentDidMount() {
    this.getVideoDetail()
  }

  changeDislikeStatus = () => {
    this.setState(prevState => !prevState.dislikeStatus)
  }

  changeLikeStatus = () => {
    this.setState(prev => ({
      likeStatus: !prev.likeStatus,
      dislikeStatus: false,
    }))
  }

  changeDislikeStatus = () => {
    this.setState(prev => ({
      dislikeStatus: !prev.dislikeStatus,
      likeStatus: false,
    }))
  }

  getVideoDetail = async () => {
    this.setState({apiStatus: apiStatusConstants.loading})

    const {match} = this.props
    const {id} = match.params

    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/videos/${id}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()
      const video = data.video_details

      const updatedVideo = {
        id: video.id,
        title: video.title,
        videoUrl: video.video_url,
        thumbnailUrl: video.thumbnail_url,
        channelName: video.channel.name,
        channelProfile: video.channel.profile_image_url,
        subscribers: video.channel.subscriber_count,
        viewCount: video.view_count,
        publishedAt: video.published_at,
        description: video.description,
      }

      this.setState({
        videoDetail: updatedVideo,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  getEmbedUrl = url => {
    const videoId = url.split('v=')[1]
    return `https://www.youtube.com/embed/${videoId}`
  }

  renderLoadingView = () => <p>Loading...</p>

  renderFailureView = () => (
    <div>
      <p>Something went wrong</p>
      <button type="button" onClick={this.getVideoDetail}>
        Retry
      </button>
    </div>
  )

  renderVideoView = (isDark, savedVideos, addSavedVideo) => {
    const {videoDetail} = this.state

    const embedUrl = this.getEmbedUrl(videoDetail.videoUrl)
    const {likeStatus, dislikeStatus} = this.state

    const isSaved = savedVideos.some(each => each.id === videoDetail.id)

    return (
      <PlayerWrapper>
        <iframe
          width="100%"
          height="450"
          src={embedUrl}
          title={videoDetail.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />

        <Title isDark={isDark}>{videoDetail.title}</Title>

        <Stats>
          <div>
            {videoDetail.viewCount} views •{' '}
            {differenceInYears(new Date(), new Date(videoDetail.publishedAt))}{' '}
            years ago
          </div>

          <div style={{display: 'flex', alignItems: 'center'}}>
            <ActionButton
              type="button"
              onClick={this.changeLikeStatus}
              isActive={likeStatus}
            >
              <AiOutlineLike />
              Like
            </ActionButton>

            <ActionButton
              type="button"
              onClick={this.changeDislikeStatus}
              isActive={dislikeStatus}
            >
              <AiOutlineDislike />
              Dislike
            </ActionButton>

            <ActionButton
              type="button"
              onClick={() => {
                addSavedVideo(videoDetail)
              }}
              isActive={isSaved}
            >
              <FaRegSave />
              {isSaved ? 'Saved' : 'Save'}
            </ActionButton>
          </div>
        </Stats>

        <ChannelRow>
          <ChannelImage src={videoDetail.channelProfile} alt="channel logo" />

          <div>
            <ChannelName isDark={isDark}>{videoDetail.channelName}</ChannelName>
            <Subscribers>{videoDetail.subscribers} subscribers</Subscribers>
          </div>
        </ChannelRow>

        <Description isDark={isDark}>{videoDetail.description}</Description>
      </PlayerWrapper>
    )
  }

  renderContent = (isDark, savedVideos, addSavedVideo) => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.loading:
        return this.renderLoadingView()
      case apiStatusConstants.success:
        return this.renderVideoView(isDark, savedVideos, addSavedVideo)
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDark, savedVideos, addSavedVideo} = value

          return (
            <VideosContainer isDark={isDark}>
              {this.renderContent(isDark, savedVideos, addSavedVideo)}
            </VideosContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default VideoPlayer
