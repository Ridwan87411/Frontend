import countryFlags from '../../assets/provider-country-flags.png'

const countries = [
  ['Best SMM Panel in the USA', 'YouTube dominates social media growth in the US market. We cover subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.'],
  ['Best SMM Panel in India', 'Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforise delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India\'s fast-growing creator and business market.'],
  ['Best SMM Panel in Bangladesh', 'bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.'],
  ['Best SMM Panel in the UK', 'Facebook remains the dominant platform for UK businesses and brands. Inforise provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.'],
]

export default function BestProvider() {
  return (
    <section className="best-provider" id="countries" aria-labelledby="best-provider-title">
      <header className="best-provider-intro">
        <div className="best-provider-stars" aria-hidden="true">✦ ✦ <span>✦</span> ✦ ✦</div>
        <span className="best-provider-label">SMM Panel Provider</span>
        <h2 id="best-provider-title">Best SMM Panel Provider <strong>By Countries</strong></h2>
        <p>The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions.</p>
      </header>
      <div className="best-provider-timeline">
        <div className="best-provider-line" />
        {countries.map(([title, description], index) => (
          <article
            className={`provider-country provider-country-${index} provider-country-${index % 2 ? 'right' : 'left'}`}
            key={title}
          >
            <span className="provider-dot" />
            <div className="provider-country-card">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="best-provider-summary">
        <p>These providers excel in their respective countries by offering tailored solutions, understanding local dynamics, and delivering results that meet the unique needs of businesses and individuals in the <strong>UK, USA, India, and Bangladesh.</strong></p>
        <img className="best-provider-country-flags" src={countryFlags} alt="" />
      </div>
    </section>
  )
}
