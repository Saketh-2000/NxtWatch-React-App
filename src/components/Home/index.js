import {Component} from 'react'
import {IoCloseSharp} from 'react-icons/io5'
import Cookies from 'js-cookie'
import {differenceInYears} from 'date-fns'
import {Redirect} from 'react-router-dom'
import NxtWatchContext from '../../context/NxtWatchContext'

import {
  HomeContainer,
  BannerImageBackground,
  VideoList,
  VideoItem,
  Thumbnail,
  VideoInfo,
  VideoTitle,
  ChannelName,
  GetNow,
  CustomImage,
  SearchInput,
  SearchContainer,
  SearchButton,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Home extends Component {
  state = {
    videos: [],
    apiStatus: apiStatusConstants.initial,
    searchInput: '',
    showBannerBackground: true,
  }

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.loading})

    const {searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/all?search=${searchInput}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()

      const updatedVideos = data.videos.map(video => ({
        id: video.id,
        title: video.title,
        thumbnailUrl: video.thumbnail_url,
        channelName: video.channel.name,
        viewCount: video.view_count,
        publishedAt: video.published_at,
      }))

      this.setState({
        videos: updatedVideos,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoadingView = () => <p>Loading...</p>

  renderFailureView = () => {
    const {isDark} = this.props
    return (
      <div>
        {isDark ? (
          <img
            alt="failure logo"
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png"
          />
        ) : (
          <img
            alt="failure logo"
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view--light-img.png"
          />
        )}
        <h1>oops! Something Went Wrong</h1>
        <p>We are having some trouble to complete your Request.</p>
        <p>Please try again.</p>
        <button type="button" onClick={this.getVideos}>
          Retry
        </button>
      </div>
    )
  }

  searchResult = event => {
    this.setState({searchInput: event.target.value})
  }

  getVideoId = id => {
    const {history} = this.props
    history.push(`/videos/${id}`)
  }

  onClose = () => {
    this.setState(prevState => ({
      showBannerBackground: !prevState.showBannerBackground,
    }))
  }

  renderVideosView = isDark => {
    const {videos} = this.state

    if (videos.length === 0) {
      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            alt="no videos"
            style={{
              width: '250px',
            }}
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png "
          />
        </div>
      )
    }

    return (
      <VideoList>
        {videos.map(video => (
          <VideoItem
            key={video.id}
            onClick={() => this.getVideoId(video.id)}
            isDark={isDark}
          >
            <Thumbnail src={video.thumbnailUrl} alt="video thumbnail" />
            <VideoInfo>
              <VideoTitle>{video.title}</VideoTitle>
              <ChannelName>{video.channelName}</ChannelName>
              <ChannelName>
                {video.viewCount} views •
                {differenceInYears(new Date(), new Date(video.publishedAt))}
                years ago
              </ChannelName>
            </VideoInfo>
          </VideoItem>
        ))}
      </VideoList>
    )
  }

  renderHomeContent = isDark => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.loading:
        return this.renderLoadingView()
      case apiStatusConstants.success:
        return this.renderVideosView(isDark)
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')

    if (!jwtToken) {
      return <Redirect to="/login" />
    }

    const {showBannerBackground, searchInput} = this.state

    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDark} = value

          return (
            <HomeContainer isDark={isDark}>
              <SearchContainer>
                <SearchInput
                  type="search"
                  placeholder="Search"
                  value={searchInput}
                  onChange={this.searchResult}
                />

                <SearchButton type="button" onClick={this.getVideos}>
                  Search
                </SearchButton>
              </SearchContainer>

              {showBannerBackground && (
                <BannerImageBackground>
                  <div>
                    <CustomImage>
                      <img
                        alt="nxtWatch-logo"
                        src={
                          isDark
                            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                        }
                      />
                    </CustomImage>
                    <p>Buy NXT WATCH Premium prepaid plans with UPI</p>
                    <GetNow>GET IT NOW</GetNow>
                  </div>
                  <IoCloseSharp
                    style={{cursor: 'pointer'}}
                    onClick={this.onClose}
                  />
                </BannerImageBackground>
              )}

              {this.renderHomeContent(isDark)}
            </HomeContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Home
