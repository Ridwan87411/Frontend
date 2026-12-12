import facebook from '../../assets/social-facebook.png'
import instagram from '../../assets/social-instagram.png'
import linkedin from '../../assets/social-linkedin.png'
import spotify from '../../assets/social-spotify.png'
import telegram from '../../assets/social-telegram.png'
import tiktok from '../../assets/social-tiktok.png'
import footerWordmark from '../../assets/footer-wordmark.png'

const socialLinks = [
  ['Facebook', facebook],
  ['Instagram', instagram],
  ['LinkedIn', linkedin],
  ['Spotify', spotify],
  ['Telegram', telegram],
  ['TikTok', tiktok],
]

const quickLinks = ['Home', 'Services', 'Sign Up']
const helpLinks = ['API', 'Payment Method', 'Blog', 'Tutorial Video']
const services = [
  'Facebook SMM Panel',
  'YouTube SMM Channel',
  'TikTok SMM Channel',
  'X/Twitter SMM Channel',
  'Telegram SMM Channel',
  'Spotify SMM Channel',
]
const serviceAreas = [
  'SMM Panel BD',
  'SMM Panel UK',
  'SMM Panel India',
  'SMM Panel Indonesia',
  'SMM Panel Thailand',
  'SMM Panel Pakistan',
]

function FooterColumn({ title, items }) {
  return (
    <div className="footer-column">
      <h3>{title}</h3>
      {items.map((item) => <a href="#" key={item}>{item}</a>)}
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-content">
        <div className="footer-top">
          <div className="footer-brand">
            <h2>Inforisen</h2>
            <p>We are the World's best and cheapest wholesale SMM Panel service provider. All our panels are cost-effective and genuine, with no bots or fake accounts.</p>
          </div>
          <div className="footer-social">
            <h3>Follow Us On Social Media</h3>
            <div className="footer-social-list">
              {socialLinks.map(([name, image]) => (
                <a className="footer-social-link" href="#" aria-label={name} key={name}>
                  <img src={image} alt="" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-columns">
          <div className="footer-column footer-contact">
            <h3>Address</h3>
            <p>Daffodil Smart City, Birulia, Savar,<br />Dhaka-1216, Bangladesh</p>
            <strong>Email</strong>
            <a href="mailto:info@inforisen.com">info@inforisen.com</a>
          </div>
          <FooterColumn title="Quick Links" items={quickLinks} />
          <FooterColumn title="Help" items={helpLinks} />
          <FooterColumn title="Our Services" items={services} />
          <FooterColumn title="Service Areas" items={serviceAreas} />
        </div>

        <div className="footer-bottom">
          <span>© Copyright 2026 Inforisen | Owned and Operated by Inforisen</span>
          <div className="footer-legal"><a href="#">Privacy Policy</a><a href="#">Terms &amp; Conditions</a></div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          <img src={footerWordmark} alt="" />
        </div>
      </div>
    </footer>
  )
}
