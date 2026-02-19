import styled from 'styled-components'

export const VideosContainer = styled.div`
  width: 100%;
  padding: 24px;
  background-color: ${props => (props.isDark ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
`

export const PlayerWrapper = styled.div`
  width: 100%;
  max-width: 900px;
`

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  background: transparent;
  border: none;
  cursor: pointer;
  margin-right: 16px;
  font-size: 14px;

  color: ${props => (props.isActive ? '#2563eb' : '#64748b')};

  svg {
    margin-right: 6px;
    font-size: 20px;
  }
`

export const Title = styled.h2`
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
  margin-top: 16px;
`

export const Stats = styled.p`
  color: #64748b;
  display: flex;
  justify-content: space-between;
  margin: 8px 0;
`

export const ChannelRow = styled.div`
  display: flex;
  align-items: center;
  margin-top: 16px;
`

export const ChannelImage = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 12px;
`

export const ChannelName = styled.p`
  margin: 0;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
  font-weight: 500;
`

export const Subscribers = styled.p`
  margin: 4px 0 0 0;
  color: #64748b;
  font-size: 14px;
`

export const Description = styled.p`
  margin-top: 16px;
  color: ${props => (props.isDark ? '#e2e8f0' : '#475569')};
  line-height: 1.6;
`
