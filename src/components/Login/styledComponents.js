import styled from 'styled-components'

export const LoginPageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f9f9f9;
`

export const LoginContainer = styled.div`
  width: 380px;
  padding: 32px;
  border-radius: 8px;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.15);
`

export const NxtWatchLogo = styled.div`
  margin-bottom: 32px;

  img {
    width: 180px;
  }
`

export const UsernameLabel = styled.label`
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 6px;
  color: #475569;
`

export const ShowPasswordLabel = styled.label`
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 6px;
  color: #475569;
`

export const UsernameInput = styled.input`
  width: 320px;
  height: 40px;
  padding: 8px;
  margin-bottom: 16px;
  border: 1px solid #d7dfe9;
  border-radius: 4px;
  outline: none;
`

export const PasswordLabel = styled.label`
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 6px;
  color: #475569;
`

export const PasswordInput = styled.input`
  width: 320px;
  height: 40px;
  padding: 8px;
  margin-bottom: 16px;
  border: 1px solid #d7dfe9;
  border-radius: 4px;
  outline: none;
`

export const ShowPasswordCheckbox = styled.input`
  margin-right: 8px;
  cursor: pointer;
`

export const CustomButton = styled.button`
  width: 320px;
  height: 40px;
  background-color: #3b82f6;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 20px;

  &:hover {
    opacity: 0.9;
  }
`
