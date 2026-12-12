import ethereumImage from '../../assets/blog-ethereum.png'
import cubesImage from '../../assets/blog-cubes.png'
import brainImage from '../../assets/blog-brain.png'
import blogSparkles from '../../assets/blog-sparkles.png'

const posts = [
  ['What Is SMM Panel? Why SMM Panels Are Important in 2024?', 'In today\'s digital age, Social Media Marketing (SMM) is a fundamental part of any successful online strategy. Learn why SMM panels are important and how they help your brand grow.', 'SMM Panel', brainImage],
  ['Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from', 'Welcome to the most complete guide for TikTok SMM Panel Service in Thailand. Discover how to grow your audience and build more engagement, faster.', 'Marketing', cubesImage],
  ['Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh', 'Are you struggling to make your Facebook posts viral? A complete guideline to buy the best Facebook SMM Panel service right for your business.', 'SMM Panel', ethereumImage],
]

export default function Blog() {
  return (
    <section className="blog" id="blog">
      <img className="blog-sparkles" src={blogSparkles} alt="" aria-hidden="true" />
      <span className="blog-kicker">Our Blog</span>
      <h2>Recently Posted <strong>Blog</strong></h2>
      <p className="blog-intro">This section addresses frequently asked questions to help you better understand our services,<br />timelines, and how we deliver consistent, high-quality results.</p>
      <div className="blog-grid">
        {posts.map(([title, excerpt, tag, image]) => (
          <article className="blog-card" key={title}>
            <div className="blog-art">
              <img src={image} alt="" />
              <span>{tag}</span>
            </div>
            <small>Sunday, 08 Mar 2026</small>
            <h3>{title}</h3>
            <p>{excerpt}</p>
            <a href="#blog">Read More <span>-&gt;</span></a>
          </article>
        ))}
      </div>
      <a className="stats-button blog-button" href="#blog">View Our All Blog Post <span>-&gt;</span></a>
    </section>
  )
}
