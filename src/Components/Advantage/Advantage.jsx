import star from '../../assets/advantage-star.png'
import range from '../../assets/advantage-range.png'
import dashboard from '../../assets/advantage-dashboard.png'
import cost from '../../assets/advantage-cost.png'
import payment from '../../assets/advantage-payment.png'
import speed from '../../assets/advantage-speed.png'
import refund from '../../assets/advantage-refund.png'
import countries from '../../assets/advantage-countries.png'
import storyBitcoin from '../../assets/story-bitcoin.png'
import storyArrowTop from '../../assets/story-arrow-top.png'
import storyArrowBottom from '../../assets/story-arrow-bottom.png'
import './Advantage.css'

const icons = { '⭐': star, '📈': range, '🚀': dashboard, '💰': cost, '💳': payment, '⏱️': speed, '📞': cost, '🤝': refund, '🌐': countries }
const advantages = [
  ['⭐', 'High-Quality Engagements', 'Every service on our panel delivers real-looking engagement backed by high-end accounts and bot-based tools, wherever it is your goal. Drive results else below 5% across all major social platforms. Our services keep your profile and followers active and ready for delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.'],
  ['📈', 'Wide Range of Services', 'From Instagram and TikTok to LinkedIn, Twitch, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers; your entire social media presence is managed in one simple dashboard.'],
  ['🚀', 'User-Friendly Dashboard', 'Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from one place. It is simple, no technical knowledge required.'],
  ['💰', 'Cost-Effective SMM Services (From $0.01)', 'You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can start any service without overspending. Affordable prices and cost-effective growth options make managing your brand easy, meaning the more you order, the more you save.'],
  ['💳', '10+ methods Payment Systems', 'Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.'],
  ['⏱️', 'Orders start in 1 minute', 'Most orders start within 1 minute of placement. Every service area fits the flow you select, allowing you to know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run from view your dashboard.'],
  ['📞', 'Avg response under 5 minutes (24/7 Support)', 'Our support team is available around the clock across Telegram and Facebook. Reach us any time for urgent support, even in the middle of the night. Whether you are troubleshooting an order or navigating a campaign, you always receive helpful, responsive communication. Support is available in English, Bengali, Hindi, and Urdu.'],
  ['🤝', 'Refund Opportunity', 'Every order on our panel is covered. If your order fails, delays partially, or runs into a payment issue, you are eligible for a refund or replacement. Submit your request through the form, and our team will review it promptly. Your balance and amount are credited to your panel balance within 12 hours.'],
  ['🌐', 'Country-Specific Services', 'Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, and more. So your followers, likes, and views come from the audiences that actually matter to your campaign.'],
]

export default function Advantage() {
  return (
    <>
    <section className="advantage advantage-story" aria-label="The story behind Inforisen">
      <div className="advantage-hero">
        <div className="advantage-hero-copy">
          <div className="advantage-sparkles" aria-hidden="true">✦ ✦ <span>✦</span> ✦ ✦</div>
          <span className="advantage-kicker">SMM Panel Services Provider</span>
          <h2>The Story Behind <strong>Inforisen</strong></h2>
          <p>Inforisen started in 2020 after our founder experienced overpriced panels, frequent scams, slow delivery, and poor refunds firsthand. So we built what the market was missing.</p>
          <p>Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+ countries, including the USA, UK, India, Thailand, Philippines, and Nigeria. We never ask for your password or bank details. Our Trade License is publicly listed, and every transaction runs through verified payment gateways.</p>
          <p>We exist because resellers, creators, and businesses deserve a panel they can actually trust.</p>
          <a className="stats-button story-sign-up" href="#sign-up">Sign Up for Free</a>
        </div>
        <div className="story-art" aria-hidden="true">
          <div className="story-rings">
            <img className="story-bitcoin" src={storyBitcoin} alt="" />
          </div>
          <img className="story-arrow story-arrow-top" src={storyArrowTop} alt="" />
          <img className="story-arrow story-arrow-bottom" src={storyArrowBottom} alt="" />
        </div>
      </div>

    </section>
    <section className="advantage advantage-reference" id="advantages" aria-labelledby="advantage-title">
      <div className="advantage-heading">
        <div className="advantage-sparkles" aria-hidden="true">✦ ✦ <span>✦</span> ✦ ✦</div>
        <span className="advantage-kicker">The Key Power</span>
        <h2 id="advantage-title">Advantages of Using <strong>Our Top SMM Panels Services</strong></h2>
        <p>Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption.</p>
      </div>

      <div className="advantage-grid">
        {advantages.map(([icon, title, text]) => (
          <article className="advantage-card" key={title}>
            <div className="advantage-icon"><img src={icons[icon]} alt="" /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <a className="stats-button advantage-cta" href="#sign-up">Buy Now <span>↗</span></a>
    </section>
    </>
  )
}
