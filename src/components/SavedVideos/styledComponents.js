import styled from 'styled-components'

export const SavedVideosContainer = styled.div`
  min-height: 100vh;
  padding: 24px;
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
`

export const VideosList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
`

export const VideoCard = styled.div`
  width: 260px;
  cursor: pointer;
`
export const SavedVideosImage = styled.img`
  width: 290px;
`

export const Thumbnail = styled.img`
  width: 100%;
  border-radius: 6px;
`

export const VideoTitle = styled.p`
  margin-top: 8px;
  font-size: 14px;
  color: ${props => (props.isDark ? '#ffffff' : '#1e293b')};
`
