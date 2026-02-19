import {Component} from 'react'
import Cookies from 'js-cookie'
import {withRouter} from 'react-router-dom'

import {MdBrightness4, MdBrightness7} from 'react-icons/md'

import {
  Header,
  CustomImage,
  HeadingProfileItems,
  ToggleImage,
  ProfileImage,
  LogoutButton,
} from './styledComponents'

class Heading extends Component {
  onLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = this.props
    history.replace('/')
  }

  render() {
    const {isDark, history, toggleTheme} = this.props
    return (
      <Header isDark={isDark}>
        <CustomImage onClick={() => history.push('/')}>
          {isDark ? (
            <img
              alt="nxtWatch-logo"
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png"
            />
          ) : (
            <img
              alt="nxtWatch-logo"
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            />
          )}
        </CustomImage>

        <HeadingProfileItems>
          <ToggleImage isDark={isDark} onClick={toggleTheme}>
            {isDark ? <MdBrightness7 /> : <MdBrightness4 />}
          </ToggleImage>

          <ProfileImage>
            <img
              alt="profile"
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
            />
          </ProfileImage>
          <LogoutButton onClick={this.onLogout}>Logout</LogoutButton>
        </HeadingProfileItems>
      </Header>
    )
  }
}

export default withRouter(Heading)
