import { Link } from "react-router-dom";
import DressArt from "../components/DressArt";
import { CustomerHeader, Logo } from "../components/Layout";
import { dresses } from "../data";

export default function Landing() {
  const featured = dresses.slice(0, 3);
  return (
    <div className="page-customer">
      <CustomerHeader />

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Designer rentals · San Francisco</span>
          <h1>
            Wear something
            <em> unforgettable</em>, only when you need it.
          </h1>
          <p>
            Browse our curated collection of designer dresses, check real-time
            availability, and reserve your look in minutes — cleaning and care
            included.
          </p>
          <div className="hero-cta">
            <Link to="/catalog" className="btn btn-lg">
              Book Your Dress
            </Link>
            <Link to="/catalog" className="btn btn-ghost btn-lg">
              Browse the Collection
            </Link>
          </div>
          <div className="hero-trust">
            <div>
              <strong>150+</strong>
              <span>designer pieces</span>
            </div>
            <div>
              <strong>2,400+</strong>
              <span>happy rentals</span>
            </div>
            <div>
              <strong>4.9★</strong>
              <span>average rating</span>
            </div>
          </div>
        </div>

        <div className="hero-gallery">
          {featured.map((d, i) => (
            <Link
              to={`/dress/${d.id}`}
              key={d.id}
              className={`hero-card hc-${i}`}
            >
              <DressArt palette={d.palette} silhouette={d.silhouette} />
            </Link>
          ))}
        </div>
      </section>

      <section className="value-strip">
        <div className="value">
          <span className="value-icon">✶</span>
          <h3>Real-time availability</h3>
          <p>See exactly which dates each dress is free — no back-and-forth.</p>
        </div>
        <div className="value">
          <span className="value-icon">✦</span>
          <h3>Refundable deposit</h3>
          <p>A simple hold, released automatically after you return.</p>
        </div>
        <div className="value">
          <span className="value-icon">❋</span>
          <h3>Cleaning included</h3>
          <p>Wear it, love it, send it back. We handle the rest.</p>
        </div>
      </section>

      <section className="featured">
        <div className="section-head">
          <h2>This season's favourites</h2>
          <Link to="/catalog" className="link-arrow">
            View all →
          </Link>
        </div>
        <div className="featured-grid">
          {featured.map((d) => (
            <Link to={`/dress/${d.id}`} key={d.id} className="mini-card">
              <div className="mini-card-img">
                <DressArt palette={d.palette} silhouette={d.silhouette} />
              </div>
              <div className="mini-card-body">
                <h4>{d.name}</h4>
                <span>${d.rentalPrice} · {d.category}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="how">
        <h2>How it works</h2>
        <div className="how-steps">
          <div className="how-step">
            <span className="how-num">1</span>
            <h4>Choose your dress</h4>
            <p>Browse the collection and pick your size and dates.</p>
          </div>
          <div className="how-step">
            <span className="how-num">2</span>
            <h4>Reserve online</h4>
            <p>Enter your details and confirm with a refundable deposit.</p>
          </div>
          <div className="how-step">
            <span className="how-num">3</span>
            <h4>Wear & return</h4>
            <p>Pick up, shine, and drop it back — cleaning is on us.</p>
          </div>
        </div>
        <Link to="/catalog" className="btn btn-lg centered">
          Book Your Dress
        </Link>
      </section>

      <footer className="cust-footer">
        <Logo />
        <p>24 Marigold Lane, San Francisco · hello@atelier-rental.com</p>
        <span className="fine">A product demo — no real payments are taken.</span>
      </footer>
    </div>
  );
}
