import { useState } from 'react'
import apiIcon from '../../assets/feature-api.png'
import orderIcon from '../../assets/feature-mass-order.png'
import dripIcon from '../../assets/feature-drip-feed.png'
import './KeyFeatures.css'

const features = [
  {
    icon: apiIcon,
    title: 'API Integration',
    text: 'Our SMM panel API runs on REST with JSON response, free for all accounts, no language signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.',
  },
  {
    icon: orderIcon,
    title: 'Mass Order',
    text: 'Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at a wholesale pricing, so the bigger your campaign. The more you order, the more you save.',
  },
  {
    icon: dripIcon,
    title: 'Drip Feed System',
    text: 'Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.',
  },
]

export default function KeyFeatures({ id = 'features' }) {
  const [first, setFirst] = useState(0)
  const orderedFeatures = [...features.slice(first), ...features.slice(0, first)]

  return (
    <section className="key-features key-features-reference" id={id} aria-labelledby={`${id}-title`}>
      <div className="key-features-content">
        <div className="key-features-sparkles" aria-hidden="true">✦ ✦ <span>✦</span> ✦ ✦</div>
        <span className="key-features-kicker">Key Features</span>
        <h2 id={`${id}-title`}>Key Features of <strong>Our SMM Panel</strong></h2>
        <p className="key-features-intro">From API integration to drip-feed control, every feature in our SMM panel is built to give<br />resellers, creators, and agencies full control over how their orders run.</p>

        <div className="key-features-grid">
          {orderedFeatures.map((feature) => (
            <article className="key-feature-card" key={feature.title}>
              <div className="key-feature-icon"><img src={feature.icon} alt="" /></div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>

        <div className="key-features-controls">
          <button type="button" aria-label="Previous feature" onClick={() => setFirst((first + features.length - 1) % features.length)}>‹</button>
          <i aria-hidden="true" />
          <button type="button" aria-label="Next feature" onClick={() => setFirst((first + 1) % features.length)}>›</button>
        </div>
      </div>
    </section>
  )
}
