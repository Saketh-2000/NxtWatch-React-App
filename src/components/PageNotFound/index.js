import NxtWatchContext from '../../context/NxtWatchContext'

export const PageNotFound = () => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isDark} = value

      return (
        <div>
          {isDark ? (
            <img
              alt="not found logo"
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png"
            />
          ) : (
            <img
              alt="not found logo"
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png"
            />
          )}

          <h1>Page Not Found</h1>
          <p>We are sorry, the page you requested could not be found.</p>
        </div>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default PageNotFound
