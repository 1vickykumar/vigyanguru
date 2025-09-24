import Header from "../components/Header";
import Footer from "../components/Footer";
import "./categories.css";

export default function Categories() {
  return (
    <div>
      <Header />

      <section className="categories-hero">
        <h1>Shop by Faith</h1>
        <p>Find spiritual items from different religions & cultures</p>
      </section>

      <section className="categories-grid">

        {/* Hindu */}
        <div className="category-card">
          <h2>🕉 Hindu</h2>
          <ul>
            <li>🌸 Pooja Flowers</li>
            <li>🪔 Diyas & Incense</li>
            <li>📿 Rudraksha Mala</li>
            <li>📘 Bhagavad Gita</li>
          </ul>
          <a href="/shop/hindu" className="btn-cat">Explore</a>
        </div>

        {/* Muslim */}
        <div className="category-card">
          <h2>☪ Muslim</h2>
          <ul>
            <li>📖 Quran</li>
            <li>🧎 Prayer Mat</li>
            <li>🌹 Attar Perfume</li>
            <li>📿 Tasbih Beads</li>
          </ul>
          <a href="/shop/muslim" className="btn-cat">Explore</a>
        </div>

        {/* Christian */}
        <div className="category-card">
          <h2>✝ Christian</h2>
          <ul>
            <li>📖 Bible</li>
            <li>🕯 Holy Candles</li>
            <li>✝ Cross Pendant</li>
            <li>🙏 Rosary</li>
          </ul>
          <a href="/shop/christian" className="btn-cat">Explore</a>
        </div>

        {/* Sikh */}
        <div className="category-card">
          <h2>☬ Sikh</h2>
          <ul>
            <li>📖 Guru Granth Sahib</li>
            <li>🧣 Rumala Sahib</li>
            <li>🔗 Kara</li>
            <li>📿 Sikh Beads</li>
          </ul>
          <a href="/shop/sikh" className="btn-cat">Explore</a>
        </div>

      </section>

      <Footer />
    </div>
  );
}
