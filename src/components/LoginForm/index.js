// LoginForm.js
import './index.css'
import {Component} from 'react'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    errorMessage: '',
  }

  // Update username in state
  onUsernameInput = event => {
    this.setState({username: event.target.value, errorMessage: ''})
  }

  // Update password in state
  onPasswordInput = event => {
    this.setState({password: event.target.value, errorMessage: ''})
  }

  // Handle login form submit
  onLogin = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}

    if (username === '' || password === '') {
      this.setState({errorMessage: 'Username and password is invalid'})
      return
    }

    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()

      if (response.ok) {
        // Success: store JWT and redirect
        localStorage.setItem('jwt_token', data.jwt_token)
        const {history} = this.props
        history.replace('/')
      } else {
        this.setState({errorMessage: data.error_msg})
      }
    } catch (err) {
      this.setState({errorMessage: 'Something went wrong, Please try again'})
    }
  }

  render() {
    const {username, password, errorMessage} = this.state

    return (
      <form className="bg-container-loginForm" onSubmit={this.onLogin}>
        <div>
          <img
            alt="website login"
            className="websitelogin-image"
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-login-img.png"
          />
        </div>

        <div className="login-container">
          <div>
            <img
              className="website-logo-image"
              alt="website logo"
              src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
            />
          </div>

          {/* Username input */}
          <div className="username-login-container">
            <label htmlFor="username" className="label">
              USERNAME
            </label>
            <input
              id="username"
              type="text"
              placeholder="username"
              className="username-input"
              value={username}
              onChange={this.onUsernameInput}
            />
          </div>

          {/* Password input */}
          <div className="username-login-container">
            <label htmlFor="password" className="label">
              PASSWORD
            </label>
            <input
              id="password"
              type="password"
              placeholder="password"
              className="username-input"
              value={password}
              onChange={this.onPasswordInput}
            />
          </div>
          {errorMessage && <p className="error-message">{errorMessage}</p>}

          <button className="login-button" type="submit">
            Login
          </button>
        </div>
      </form>
    )
  }
}

export default LoginForm
