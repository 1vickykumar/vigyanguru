import "./Home.css"

export default function Home() {
  return (
    <div>
      

      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to SarvaDharma</h1>
        <p>A Spiritual Marketplace for All Faiths</p>
        <a href="/shop" className="btn">Explore Shop</a>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <h2>Explore Faiths</h2>
        <div className="category-grid">
          <div className="category">🕉 Hindu</div>
          <div className="category">☬ Sikh</div>
          <div className="category">☪ Muslim</div>
          <div className="category">✝ Christian</div>
          <div className="category">🌍 All Faiths</div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>About SarvaDharma</h2>
        <p>
          SarvaDharma is a spiritual marketplace that unites all faiths.
          Whether you follow Hinduism, Sikhism, Islam, Christianity, or any
          other path, here you can find pooja essentials, guides, and resources
          to deepen your spiritual journey.
        </p>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Join Our Spiritual Community</h2>
        <p>Subscribe to get updates on spiritual products, guides & events.</p>
        <form className="subscribe-form">
          <input type="email" placeholder="Enter your email" />
          <button type="submit">Subscribe</button>
        </form>
      </section>

    
    </div>
  );
}
