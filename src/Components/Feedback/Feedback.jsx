import { useRef, useState } from 'react'
import emilyPortrait from '../../assets/feedback-emily.png'
import zimPortrait from '../../assets/feedback-zim.png'
import './Feedback.css'

const testimonials = [
  { name: 'Zin Min Khant', role: 'Business Owner', portrait: zimPortrait },
  { name: 'Emily', role: 'Social Media Influencer', portrait: emilyPortrait },
]

const lastPosition = 6

export default function Feedback() {
  const [position, setPosition] = useState(2)
  const touchStart = useRef(null)

  function handleSwipeEnd(event) {
    const start = touchStart.current
    touchStart.current = null
    if (!start) return

    const dx = event.changedTouches[0].clientX - start.clientX
    const dy = event.changedTouches[0].clientY - start.clientY
    if (Math.abs(dx) < 44 || Math.abs(dx) <= Math.abs(dy)) return

    setPosition((current) => Math.max(0, Math.min(lastPosition, current - Math.sign(dx))))
  }

  return (
    <section className="feedback feedback-reference" id="feedback" aria-labelledby="feedback-title">
      <div className="feedback-header">
        <div className="feedback-sparkles" aria-hidden="true">✦ ✦ <span>✦</span> ✦ ✦</div>
        <span className="feedback-kicker">Testimonial</span>
        <h2 id="feedback-title">Client feedback on our<br /><strong>Cheap SMM Panel Services</strong></h2>
        <p className="feedback-intro">Nothing speaks louder than the voices of satisfied customers. At Inforisen, we pride ourselves on the positive impacts we&apos;ve made on our clients.</p>
      </div>

      <div
        className="feedback-carousel"
        onTouchStart={(event) => { touchStart.current = event.touches.length === 1 ? event.touches[0] : null }}
        onTouchEnd={handleSwipeEnd}
        onTouchCancel={() => { touchStart.current = null }}
      >
        <div className="feedback-slides" style={{ '--position': position }}>
          {Array.from({ length: lastPosition + 4 }, (_, index) => {
            const { name, role, portrait } = testimonials[(index + 1) % testimonials.length]

            return (
              <article className="feedback-slide" key={index}>
                <div className="feedback-bubble">
                  <div className="feedback-stars" aria-label="5 out of 5 stars">★★★★★</div>
                  <p>I&apos;ve been using Inforisen&apos;s SMM panel services for a few months now, and the results blew me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!</p>
                </div>
                <div className="feedback-author">
                  <img className="feedback-portrait" src={portrait} alt="" />
                  <div><strong>{name}</strong><small>{role}</small></div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <div className="feedback-scrubber" style={{ '--progress': `${(position / lastPosition) * 100}%` }}>
        <input
          type="range"
          min="0"
          max={lastPosition}
          value={position}
          aria-label="Browse client feedback"
          onChange={(event) => setPosition(Number(event.target.value))}
        />
      </div>
    </section>
  )
}
