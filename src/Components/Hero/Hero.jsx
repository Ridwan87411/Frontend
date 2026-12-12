import './Hero.css'
import planet from '../../assets/hero-planet.png'
import board from '../../assets/hero-board.png'
import growthChart from '../../assets/hero-growth.png'
import character from '../../assets/hero-character.png'
import lockIcon from '../../assets/lock.png'
import spotify from '../../assets/social-spotify.png'
import facebook from '../../assets/social-facebook.png'
import instagram from '../../assets/social-instagram.png'
import linkedin from '../../assets/social-linkedin.png'
import telegram from '../../assets/social-telegram.png'
import tiktok from '../../assets/social-tiktok.png'

const Hero = () => {
  return (
    <main className="hero-section hero-reference" id="home">
      <div className="hero-inner">
        <div className="hero-content">
        <p className="hero-eyebrow">World&apos;s #1 SMM PANEL</p>
        <h1>
          World&apos;s Best and<br />
          <span>Cheapest SMM Panel</span><br />
          Services Provider
        </h1>
        <p className="hero-description">
          4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at
          $0.01/1K. Orders begin in 1 minute.
        </p>
        <p className="hero-offer">Special Offer: Deposit $100 and get a 5% Bonus instantly.</p>
        <div className="hero-actions">
          <a className="hero-button hero-button-primary" href="#sign-in">
            <img src={lockIcon} alt="" />
            Sign In
          </a>
          <a className="hero-button hero-button-secondary" href="#create-account">
            Create An Account
          </a>
        </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <img className="hero-planet" src={planet} alt="" />
          <img className="hero-board" src={board} alt="" />
          <img className="hero-character" src={character} alt="" />
          <img className="hero-growth" src={growthChart} alt="" />
          <div className="hero-brand-card">
            <strong>Inforisen</strong>
            <div className="social-links">
              <img src={facebook} alt="" />
              <img src={instagram} alt="" />
              <img src={linkedin} alt="" />
              <img src={spotify} alt="" />
              <img src={telegram} alt="" />
              <img src={tiktok} alt="" />
            </div>
          </div>
        </div>
      </div>

    </main>
  )
}

export default Hero
