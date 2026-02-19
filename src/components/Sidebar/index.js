import {withRouter} from 'react-router-dom'
import {GoHome} from 'react-icons/go'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {BiListPlus} from 'react-icons/bi'
import NxtWatchContext from '../../context/NxtWatchContext'
import {
  SidebarContainer,
  NavBottom,
  NavList,
  LogoImage,
  NavItem,
  StyledLink,
  LogoContainer,
  NavLinkText,
} from './styledComponents'

const Sidebar = ({location}) => {
  const {pathname} = location
  console.log('my pathname is', pathname)
  return (
    <NxtWatchContext.Consumer>
      {value => {
        const {isDark} = value

        const getIconColor = active => {
          if (active) return '#ff0000'
          return isDark ? '#909090' : '#606060'
        }

        return (
          <SidebarContainer isDark={isDark}>
            <div>
              <NavList>
                <NavItem isActive={pathname === '/'} isDark={isDark}>
                  <GoHome size={22} color={getIconColor(pathname === '/')} />
                  <StyledLink to="/" isDark={isDark}>
                    <NavLinkText isDark={isDark}>Home</NavLinkText>
                  </StyledLink>
                </NavItem>

                <NavItem isActive={pathname === '/trending'} isDark={isDark}>
                  <HiFire
                    size={22}
                    color={getIconColor(pathname === '/trending')}
                  />
                  <StyledLink to="/trending" isDark={isDark}>
                    <NavLinkText isDark={isDark}>Trending</NavLinkText>
                  </StyledLink>
                </NavItem>

                <NavItem isActive={pathname === '/gaming'} isDark={isDark}>
                  <SiYoutubegaming
                    size={22}
                    color={getIconColor(pathname === '/gaming')}
                  />
                  <StyledLink to="/gaming" isDark={isDark}>
                    <NavLinkText isDark={isDark}>Gaming</NavLinkText>
                  </StyledLink>
                </NavItem>

                <NavItem
                  isActive={pathname === '/saved-videos'}
                  isDark={isDark}
                >
                  <BiListPlus
                    size={22}
                    color={getIconColor(pathname === '/saved-videos')}
                  />
                  <StyledLink to="/saved-videos" isDark={isDark}>
                    <NavLinkText isDark={isDark}>Saved Videos</NavLinkText>
                  </StyledLink>
                </NavItem>
              </NavList>
            </div>
            <NavBottom>
              <h8>CONTACT US</h8>
              <LogoContainer>
                <LogoImage
                  alt="facebook logo"
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                />
                <LogoImage
                  alt="twitter logo"
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                />
                <LogoImage
                  alt="linked in logo"
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                />
              </LogoContainer>
              <p>Enjoy! Now to see Your channels and recommendations!</p>
            </NavBottom>
          </SidebarContainer>
        )
      }}
    </NxtWatchContext.Consumer>
  )
}

export default withRouter(Sidebar)
