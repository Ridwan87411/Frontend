import portrait from '../../assets/earn-portrait.png'
import controls from '../../assets/earn-controls.png'
import network from '../../assets/earn-network.png'
import './Earn.css'

export default function Earn() {
  return (
    <section className="earn earn-reference" id="affiliate" aria-labelledby="earn-title">
      <div className="earn-content">
        <div className="earn-copy">
          <div className="earn-sparkles" aria-hidden="true">✦ ✦ <span>✦</span> ✦ ✦</div>
          <span className="earn-kicker">Affiliate &amp; Child Panel</span>
          <h2 id="earn-title">Want To Earn Money With <strong>Affiliate &amp; Child Panel In Bangladesh?</strong></h2>
          <p>If you&apos;re interested in partnering with us and starting to earn through our Affiliate or Child Panel program, this is the perfect opportunity for you. We provide high profit margins, a private child panel setup, and a super easy earning system — even if you have no technical skills.</p>
          <p>Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
          <a className="stats-button earn-button" href="#sign-up"><span className="earn-lock" aria-hidden="true" />Sign Up for Free</a>
        </div>

        <div className="earn-art" aria-hidden="true">
          <div className="earn-panel" />
          <img className="earn-portrait" src={portrait} alt="" />
          <img className="earn-network-art" src={network} alt="" />
          <img className="earn-controls-art" src={controls} alt="" />
        </div>
      </div>
    </section>
  )
}
