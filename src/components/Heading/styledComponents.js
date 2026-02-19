import styled from 'styled-components'

export const Header = styled.nav`
  height: 70px;
  padding: 0 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${props => (props.isDark ? '#181818' : '#f9f9f9')};
  box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.1);
`

export const CustomImage = styled.div`
  img {
    width: 160px;
  }
  cursor: pointer;
`

export const HeadingProfileItems = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`

export const ToggleImage = styled.button`
  background-color: transparent;
  border: none;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
  font-size: 30px;
  font-weight: 600;
  cursor: pointer;
`

export const ProfileImage = styled.div`
  img {
    width: 32px;
    height: 32px;
    border-radius: 50%;
  }
`

export const LogoutButton = styled.button`
  background-color: transparent;
  color: #3b82f6;
  border: 1px solid #3b82f6;
  padding: 6px 14px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background-color: #3b82f6;
    color: #ffffff;
  }
`
