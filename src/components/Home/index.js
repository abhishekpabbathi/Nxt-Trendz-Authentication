// Write your JS code here
import Header from '../Header'
import './index.css'

const Home = () => (
  <div className="bg-container-home">
    <Header />

    <div className="body-content-image-container">
      <div className="head-para-button-container">
        <h1 className="heading">
          Clothes That Get YOU
          <br />
          Noticed
        </h1>
        <p className="paragraph">
          Fashion is part of the daily air and it does not quite help that it{' '}
          <br /> changes all the time . Clothes have always been a marker of the
          era and we are <br /> in a revolution . Your Fashon makes you been
          seen and heard that way you <br /> are. So, celebrates the seasons new
          and exciting fashion in your own <br />
          way.
        </p>
        <button className="shop-now-button">Shop Now</button>
      </div>
      <img
        alt="clothes that get you noticed"
        className="clothes-that-get-you-image"
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png"
      />
    </div>
  </div>
)

export default Home
