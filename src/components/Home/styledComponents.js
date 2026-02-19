import styled from 'styled-components'

export const HomeContainer = styled.div`
  flex-grow: 1;
  padding: 20px;
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
`

export const VideoList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  flex-direction: row;
`

export const VideoItem = styled.li`
  display: flex;
  width: 200px;
  flex-direction: column;
  margin-bottom: 20px;
  background-color: ${props => (props.isDark ? '#181818' : '#f9f9f9')};
  border-radius: 8px;
  overflow: hidden;
  box-shadow: ${props =>
    props.isDark
      ? '0px 2px 5px rgba(0,0,0,0.5)'
      : '0px 2px 5px rgba(0,0,0,0.1)'};
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.02);
  }
`

export const Thumbnail = styled.img`
  width: 100%;
  height: 100px;
  object-fit: cover;
  flex-shrink: 0;
`

export const VideoInfo = styled.div`
  padding: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`

export const SearchContainer = styled.div`
  display: flex;
  margin-bottom: 20px;
`

export const SearchInput = styled.input`
  padding: 8px 12px;
  font-size: 14px;
  border: 1px solid #d7dfe9;
  outline: none;
  border-right: none;
  border-radius: 4px 0 0 4px;
`

export const SearchButton = styled.button`
  padding: 8px 16px;
  font-size: 14px;
  border: 1px solid #d7dfe9;
  background-color: #f1f5f9;
  cursor: pointer;
  border-r
`

export const BannerImageBackground = styled.div`
  width: 100%;
  height: 200px;
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png ');
  background-size: cover;
  display: flex;
  justify-content: space-between;
`

export const CustomImage = styled.div`
  img {
    width: 160px;
  }
`

export const GetNow = styled.button`
  background-color: transparent;
  color: '#0f0f0f';
`

export const VideoTitle = styled.h3`
  font-size: 16px;
  margin: 0 0 5px 0;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
`

export const ChannelName = styled.p`
  font-size: 14px;
  margin: 0;
  color: ${props => (props.isDark ? '#d7dfe9' : '#606060')};
`
