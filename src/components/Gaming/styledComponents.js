import styled from 'styled-components'

export const GamingContainer = styled.div`
  flex-grow: 1;
  min-height: 100vh;
  padding: 20px;
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
`

export const Banner = styled.div`
  width: 100%;
  height: 180px;
  background-color: ${props => (props.isDark ? '#212121' : '#f1f5f9')};
  display: flex;
  align-items: center;
  padding: 0 20px;
  margin-bottom: 20px;
`

export const BannerIcon = styled.div`
  font-size: 36px;
  color: #4f46e5; /* purple gaming color */
  margin-right: 16px;
`

export const ChannelName = styled.p`
  font-size: 14px;
  margin: 0;
  color: ${props => (props.isDark ? '#d7dfe9' : '#606060')};
`

export const BannerText = styled.h1`
  font-size: 24px;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
`

export const VideoList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
`

export const VideoItem = styled.li`
  width: 250px;
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.isDark ? '#181818' : '#ffffff')};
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
  height: 140px;
  object-fit: cover;
  flex-shrink: 0;
`

export const VideoInfo = styled.div`
  padding: 10px;
  display: flex;
  flex-direction: column;
`

export const VideoTitle = styled.h3`
  font-size: 16px;
  margin: 0 0 5px 0;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
`

export const ViewCount = styled.p`
  font-size: 14px;
  margin: 0;
  color: ${props => (props.isDark ? '#d7dfe9' : '#606060')};
`
