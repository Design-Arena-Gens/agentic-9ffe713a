import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-column">
          <div className="brand">
            <span className="brand-mark">AE</span>
            <span>Atlas &amp; Ember</span>
          </div>
          <p style={{ marginTop: '1rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
            A design-forward travel studio curating soulful journeys across the globe with purpose,
            craft, and environmental respect.
          </p>
        </div>
        <div className="footer-column">
          <h4>Featured Journeys</h4>
          <ul>
            <li>
              <Link href="/destinations/kyoto-japan">Kyoto, Japan</Link>
            </li>
            <li>
              <Link href="/destinations/lisbon-portugal">Lisbon, Portugal</Link>
            </li>
            <li>
              <Link href="/destinations/marrakech-morocco">Marrakech, Morocco</Link>
            </li>
            <li>
              <Link href="/destinations/reykjavik-iceland">Reykjavík, Iceland</Link>
            </li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Travel Manual</h4>
          <ul>
            <li>
              <a href="#destinations">Journey Curation</a>
            </li>
            <li>
              <a href="#experiences">Signature Experiences</a>
            </li>
            <li>
              <a href="#travel-tips">Smart Travel Tips</a>
            </li>
            <li>
              <a href="#cta">Partner With Us</a>
            </li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Stay Inspired</h4>
          <ul>
            <li>hello@atlasember.com</li>
            <li>@atlas.and.ember</li>
            <li>Weekly field notes from the road</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Atlas &amp; Ember. All rights reserved.</span>
        <span>Crafted with conscious travel principles.</span>
      </div>
    </footer>
  );
}
