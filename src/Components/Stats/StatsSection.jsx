import star from '../../assets/stats-star.png'
import glow from '../../assets/stats-glow.png'
import active from '../../assets/stats-active.png'
import services from '../../assets/stats-services.png'
import users from '../../assets/stats-users.png'
import orders from '../../assets/stats-orders.png'
import completed from '../../assets/stats-completed.png'
import tickets from '../../assets/stats-tickets.png'
import './StatsSection.css'

const stats = [
  { label: 'Total Active Users', value: '13,485', icon: active },
  { label: 'Total Services', value: '4,298', icon: services },
  { label: 'Total Users', value: '13,590', icon: users },
  { label: 'Total Orders', value: '13,90,199', icon: orders },
  { label: 'Total Completed Orders', value: '11,09,869', icon: completed },
  { label: 'Total Ticket', value: '10,561', icon: tickets },
]

export default function StatsSection() {
  return (
    <section className="stats-section stats-reference" id="about" aria-labelledby="stats-title">
      <div className="stats-intro">
        <div className="stats-decoration" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((position) => <img key={position} src={star} alt="" />)}
        </div>
        <div className="stats-intro-copy">
          <span className="stats-kicker">Global Leader in SMM</span>
          <h2 id="stats-title">#1 Global Growth Platform</h2>
          <p>Join us today, and let&apos;s take<br />your social media expertise<br />to the next level!</p>
        </div>
        <div className="stats-intro-action">
          <p>We started as a wholesale SMM panel built for resellers. We grew into a platform trusted by creators, agencies, and brands across 20+ countries, with one dashboard, fast delivery, and pricing that actually leaves room for profit.</p>
          <a className="stats-button" href="#contact">Get In Touch <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div className="stats-showcase">
        <img className="stats-side-glow" src={glow} alt="" />
        <img className="stats-side-glow stats-side-glow-right" src={glow} alt="" />
        <div className="stats-grid">
          {stats.map(({ label, value, icon }) => (
            <article className="stat-card" key={label}>
              <img className="stat-icon" src={icon} alt="" />
              <span>{label}</span>
              <strong>{value}</strong>
            </article>
          ))}
        </div>
        <a className="stats-button stats-button-large" href="#service">Starting Prices <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  )
}
