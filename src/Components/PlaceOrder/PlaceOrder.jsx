import './PlaceOrder.css'

const steps = [
  {
    number: 'I',
    title: 'Sign Up',
    description: 'Sign up with your email in under 2 minutes. No verification delays, no setup fees.',
    action: 'Sign Up Now',
    primary: true,
  },
  {
    number: 'II',
    title: 'Add Funds',
    description: 'Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.',
    action: 'Check Payment Methods',
    href: '#payment-methods',
  },
  {
    number: 'III',
    title: 'Browse Our Services',
    description: '4,562+ services across 12 platforms — find the right service for your campaign.',
    action: 'Check Our Service',
    href: '#service',
  },
  {
    number: 'IV',
    title: 'Place Your Order',
    description: 'Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.',
    action: 'Sign Up Now',
  },
  {
    number: 'V',
    title: 'Get Result',
    description: 'Small orders start within 1 minute. Track live delivery status directly from your dashboard.',
    action: 'Sign Up Now',
  },
]

export default function PlaceOrder() {
  return (
    <section className="place-order place-order-reference" id="how-it-works" aria-labelledby="place-order-title">
      <div className="place-order-content">
        <div className="place-order-sparkles" aria-hidden="true">✦ ✦ <span>✦</span> ✦ ✦</div>
        <span className="place-order-kicker">How Does SMM Panel Work?</span>
        <h2 id="place-order-title">Want To Start Placing Orders On Our Panel?<strong>Follow These Easy Steps.</strong></h2>

        <div className="place-order-grid">
          {steps.map((step) => (
            <article className="place-order-card" key={step.number}>
              <span className="place-order-number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <a className={step.primary ? 'stats-button' : 'place-order-button'} href={step.href ?? '#sign-up'}>
                  {step.primary && <span className="place-order-lock" aria-hidden="true" />}{step.action}
                </a>
              </div>
            </article>
          ))}
        </div>

        <a className="stats-button place-order-cta" href="#sign-up">Get Started <span>↗</span></a>
      </div>
    </section>
  )
}
