// Write your JS code here
import './index.css'

const Header = () => (
  <div className="bg-container-header">
    <nav className="nav-container">
      <img
        className="website-logo-image"
        alt="website logo"
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
      />
      <ul className="home-product-login-container">
        <li className="list" to="/">
          Home
        </li>
        <li className="list" to="/product">
          Products
        </li>
        <li className="list" to="/cart">
          Cart
        </li>
        <button className="logout-button">Logout</button>
      </ul>
    </nav>
  </div>
)
export default Header
