import { useState } from 'react'
import sparkleImage from '../../assets/blog-sparkles.png'

const questions = [
  ['What is an SMM panel?', 'An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others.'],
  ['Is my account safe? Do you need my password?', 'Your account stays safe. We only need the public link or username needed to deliver a service. We never ask for your social media password.'],
  ['How fast does delivery start?', 'Most orders begin within one minute, although exact delivery times vary by platform and service type.'],
  ['Do you offer refills?', 'Yes. Eligible services include refill protection, and our support team can help with any service-specific refill request.'],
  ['Can I get a refund?', 'If an order fails, cancels, or does not deliver as promised, you can request a refund or replacement through support.'],
  ['What is drip feed delivery?', 'Drip feed sends an order gradually over a selected period so your growth looks more natural and consistent.'],
  ['What is the minimum order?', 'Minimum quantities vary by service, with many options starting from just 100 units.'],
]

export default function MostAskedQuestion() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="most-asked" id="faq">
      <div className="most-asked-content">
        <div className="most-asked-copy">
          <img className="most-asked-sparkles" src={sparkleImage} alt="" aria-hidden="true" />
          <span className="most-asked-kicker">Frequently Asked Question</span>
          <h2><strong>Most Asked Questions</strong><br />On Our SMM Panel</h2>
          <p>See our replies to some of the most asked questions about SMM panels.</p>
          <a className="stats-button most-asked-button" href="#contact">Contact Us <span>-&gt;</span></a>
        </div>
        <div className="most-asked-list">
          {questions.map(([question, answer], index) => {
            const isOpen = openIndex === index
            return (
              <div className={`most-asked-item ${isOpen ? 'is-open' : ''}`} key={question}>
                <button type="button" onClick={() => setOpenIndex(isOpen ? -1 : index)} aria-expanded={isOpen}>
                  <span>{question}</span><b>{isOpen ? '-' : '+'}</b>
                </button>
                {isOpen && <p>{answer}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
