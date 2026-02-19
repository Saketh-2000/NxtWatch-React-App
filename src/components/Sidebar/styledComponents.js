import styled from 'styled-components'
import {Link} from 'react-router-dom'

// Sidebar wrapper
export const SidebarContainer = styled.div`
  width: 240px;
  min-height: 100vh;
  justify-content: space-between;
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.isDark ? '#181818' : '#f9f9f9')};
  padding-top: 20px;
`

// Navigation list
export const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`

export const LogoImage = styled.img`
  width: 23px;
  margin-right: 2px;
`
// Helper to determine background color
const getBackgroundColor = (isActive, isDark) => {
  if (!isActive) return 'transparent'
  if (isDark) return '#313131'
  return '#e2e8f0'
}

// Individual nav item
export const NavItem = styled.li`
  list-style: none;
  display: flex;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;
  background-color: ${props =>
    getBackgroundColor(props.isActive, props.isDark)};

  &:hover {
    background-color: ${props => (props.isDark ? '#303030' : '#f1f5f9')};
  }
  gap: 20px;
`

// Link wrapper (flat, no nested a)
export const StyledLink = styled(Link)`
  text-decoration: none;
  display: block;
`
export const NavBottom = styled.div`
  flex-direction: column;
  display: flex;
`

export const LogoContainer = styled.div`
  display: flex;
`
// Link text
export const NavLinkText = styled.p`
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
`
