import {Component} from 'react'
import Cookies from 'js-cookie'

import NxtWatchContext from '../../context/NxtWatchContext'

import {
  LoginContainer,
  NxtWatchLogo,
  ShowPasswordLabel,
  LoginPageContainer,
  UsernameLabel,
  UsernameInput,
  PasswordLabel,
  PasswordInput,
  ShowPasswordCheckbox,
  CustomButton,
} from './styledComponents'

class Login extends Component {
  state = {
    showPassword: false,
    usernameInput: '',
    passwordInput: '',
    errorMsg: false,
  }

  isDev = process.env.NODE_ENV === 'development'

  onToggleShowPassword = event => {
    this.setState({showPassword: event.target.checked})
  }

  onChangeUsername = event => {
    this.setState({usernameInput: event.target.value})
  }

  onChangePassword = event => {
    this.setState({passwordInput: event.target.value})
  }

  onLogin = async event => {
    event.preventDefault()

    const {usernameInput, passwordInput} = this.state
    const {history} = this.props

    const userDetails = {
      username: usernameInput,
      password: passwordInput,
    }

    const options = {
      method: 'POST',

      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch('https://apis.ccbp.in/login', options)
      const data = await response.json()

      if (response.ok) {
        Cookies.set('jwt_token', data.jwt_token, {
          expires: 30,
          path: '/',
        })
        history.replace('/')
      } else {
        this.setState(prevState => !prevState.errorMsg)
        console.log(data.error_msg)
      }
    } catch (error) {
      console.log('Fetch error:', error)
    }
  }

  render() {
    const {errorMsg, showPassword} = this.state

    return (
      <NxtWatchContext.Consumer>
        {value => {
          const {isDark} = value

          return (
            <LoginPageContainer>
              <LoginContainer>
                <NxtWatchLogo>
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
                </NxtWatchLogo>

                <div>
                  <UsernameLabel htmlFor="username">USERNAME</UsernameLabel>
                  <br />
                  <UsernameInput
                    type="text"
                    id="username"
                    onChange={this.onChangeUsername}
                    placeholder="Username"
                  />
                </div>

                <div>
                  <PasswordLabel htmlFor="password">PASSWORD</PasswordLabel>
                  <br />
                  <PasswordInput
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    onChange={this.onChangePassword}
                    placeholder="Password"
                  />
                </div>

                <div>
                  <ShowPasswordCheckbox
                    id="showPassword"
                    type="checkbox"
                    onChange={this.onToggleShowPassword}
                  />
                  <ShowPasswordLabel htmlFor="showPassword">
                    SHOW PASSWORD
                  </ShowPasswordLabel>
                </div>

                <CustomButton onClick={this.onLogin}>Login</CustomButton>
              </LoginContainer>
              {errorMsg && <p>Incorrect Credintils</p>}
            </LoginPageContainer>
          )
        }}
      </NxtWatchContext.Consumer>
    )
  }
}

export default Login
