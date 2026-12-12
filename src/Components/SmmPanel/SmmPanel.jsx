import { useState } from 'react'
import character from '../../assets/smm-portrait.png'
import facebookOrb from '../../assets/smm-facebook-orb.png'
import heart from '../../assets/smm-heart.png'
import rocket from '../../assets/smm-rocket.png'
import facebook from '../../assets/social-facebook.png'
import instagram from '../../assets/social-instagram.png'
import linkedin from '../../assets/social-linkedin.png'
import spotify from '../../assets/social-spotify.png'
import telegram from '../../assets/social-telegram.png'
import tiktok from '../../assets/social-tiktok.png'
import './SmmPanel.css'

const platforms = [
  ['Facebook', facebook], ['Instagram', instagram], ['YouTube', null],
  ['LinkedIn', linkedin], ['X (Twitter)', null], ['TikTok', tiktok],
  ['Telegram', telegram], ['Spotify', spotify], ['Sound Cloud', null],
  ['Threads', null], ['Discord', null], ['Traffic', null], ['Shopee', null],
]

export default function SmmPanel() {
  const [selected, setSelected] = useState(platforms[0])
  const [platform, platformIcon] = selected

  return (
    <section className="smm-panel smm-reference" id="service" aria-labelledby="smm-title">
      <div className="smm-heading">
        <div className="smm-sparkles" aria-hidden="true">✦ ✦ <span>✦</span> ✦ ✦</div>
        <span className="smm-kicker">SMM Panel Services</span>
        <h2 id="smm-title">Our Affordable <strong>SMM Panel Services</strong> for Your Brand Success</h2>
        <p>Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing.</p>
      </div>

      <div className="smm-platforms" role="group" aria-label="Social platforms">
        {[platforms.slice(0, 6), platforms.slice(6)].map((row) => (
          <div className="smm-platform-row" key={row[0][0]}>
            {row.map((entry) => {
              const [name, icon] = entry
              return (
                <button className={`smm-platform ${platform === name ? 'is-active' : ''}`} key={name} type="button" aria-pressed={platform === name} aria-controls="smm-feature" onClick={() => setSelected(entry)}>
                  {icon ? <img src={icon} alt="" /> : <span className="smm-platform-dot" aria-hidden="true">{name.charAt(0)}</span>}
                  {name}
                </button>
              )
            })}
          </div>
        ))}
      </div>

      <article className="smm-feature-card" id="smm-feature">
        <div className="smm-feature-art" aria-hidden="true">
          <div className="smm-art-backdrop" />
          <img className="smm-art-heart" src={heart} alt="" />
          <div className="smm-art-platform">
            {platform === 'Facebook' || platformIcon
              ? <img src={platform === 'Facebook' ? facebookOrb : platformIcon} alt="" />
              : <span>{platform.charAt(0)}</span>}
          </div>
          <div className="smm-art-target" />
          <img className="smm-art-rocket" src={rocket} alt="" />
          <img className="smm-character" src={character} alt="" />
        </div>
        <div className="smm-feature-copy" aria-live="polite">
          <h3>Best SMM Panel for {platform}</h3>
          {platform === 'Facebook' ? (
            <p>Use our Facebook SMM panel for customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It&apos;s essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.</p>
          ) : (
            <p>Explore our {platform} services and choose the option that fits your campaign goals.</p>
          )}
          <a className="stats-button" href="#contact">Our {platform} Service <span>↗</span></a>
        </div>
      </article>

      <a className="stats-button smm-more-button" href="#service">View More Services &amp; Prices <span>↗</span></a>
    </section>
  )
}
