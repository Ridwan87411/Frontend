import google from '../../assets/choose-google.png'
import trustpilot from '../../assets/choose-trustpilot.png'
import trustpilotStar from '../../assets/choose-trustpilot-star.png'
import facebook from '../../assets/choose-facebook.png'
import './Choose.css'

export default function Choose() {
  return (
    <section className="choose choose-reference" id="reviews" aria-labelledby="choose-title">
      <div className="choose-content">
        <div className="choose-sparkles" aria-hidden="true">✦ ✦ <span>✦</span> ✦ ✦</div>
        <span className="choose-kicker">Why Choose Us</span>
        <h2 id="choose-title">Why Users Choose Us?</h2>
        <div className="choose-grid">
          <article className="choose-card">
            <div className="choose-logo"><img src={google} alt="Google" /></div>
            <div className="choose-stars" role="img" aria-label="5 out of 5 stars">★★★★★</div>
          </article>
          <article className="choose-card">
            <div className="choose-logo choose-logo-trustpilot">
              <img src={trustpilotStar} alt="" />
              <img src={trustpilot} alt="Trustpilot" />
            </div>
            <div className="choose-stars" role="img" aria-label="5 out of 5 stars">★★★★★</div>
          </article>
          <article className="choose-card">
            <div className="choose-logo choose-logo-facebook"><img src={facebook} alt="Facebook" /></div>
            <div className="choose-stars" role="img" aria-label="5 out of 5 stars">★★★★★</div>
          </article>
        </div>
      </div>
    </section>
  )
}
