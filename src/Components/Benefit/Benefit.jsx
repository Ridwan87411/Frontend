import { useState } from 'react'
import sparkleImage from '../../assets/blog-sparkles.png'
import './Benefit.css'

const benefits = [
  ['Digital Marketing Agencies', 'Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.'],
  ['E-commerce & Local Businesses', 'Grow visibility, attract more customers, and keep your social channels active with reliable, affordable marketing services.'],
  ['Influencers & Content Creators', 'Build engagement, strengthen your reach, and keep every new piece of content moving in front of the right audience.'],
  ['Musicians & Artists', 'Promote releases, grow fan communities, and create momentum around every new project or performance.'],
  ['Startups & New Brands', 'Launch with confidence using simple, affordable growth tools that help your brand get noticed faster.'],
  ['Non-Profits & Event Organisers', 'Spread your message, increase attendance, and connect your campaigns with the people who matter most.'],
]

export default function Benefit() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="benefit" id="benefits">
      <div className="benefit-content">
        <div className="benefit-copy">
          <img className="benefit-sparkles" src={sparkleImage} alt="" />
          <span className="benefit-kicker">Who can benefit?</span>
          <h2><strong>Who Can Benefit</strong> From<br />Our SMM Services?</h2>
          <p>From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media growth at a price that makes sense for their budget.</p>
          <a className="stats-button benefit-button" href="#sign-up">Don’t Wait <span aria-hidden="true">↗</span></a>
        </div>

        <div className="benefit-list">
          {benefits.map(([title, description], index) => {
            const isOpen = openIndex === index
            return (
              <div className={`most-asked-item ${isOpen ? 'is-open' : ''}`} key={title}>
                <button type="button" onClick={() => setOpenIndex(isOpen ? -1 : index)} aria-expanded={isOpen}>
                  <span>{title}</span>
                  <b aria-hidden="true">{isOpen ? '-' : '+'}</b>
                </button>
                {isOpen && <p>{description}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
