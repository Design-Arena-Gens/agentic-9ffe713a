import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import destinations from '../../../data/destinations';

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export function generateMetadata({ params }) {
  const destination = destinations.find((item) => item.slug === params.slug);

  if (!destination) {
    return {
      title: 'Destination Not Found — Atlas & Ember'
    };
  }

  return {
    title: `${destination.name} Travel Guide — Atlas & Ember`,
    description: destination.summary,
    openGraph: {
      title: `${destination.name} Travel Guide — Atlas & Ember`,
      description: destination.summary,
      images: [
        {
          url: destination.heroImage,
          width: 1600,
          height: 900,
          alt: destination.name
        }
      ]
    }
  };
}

export default function DestinationPage({ params }) {
  const destination = destinations.find((item) => item.slug === params.slug);

  if (!destination) {
    notFound();
  }

  return (
    <>
      <Header />
      <main style={{ width: 'min(960px, 90vw)' }}>
        <Link
          href="/"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '.35rem', marginBottom: '1.5rem' }}
        >
          ← Back to all destinations
        </Link>
        <div className="glass-panel" style={{ overflow: 'hidden', marginBottom: '2.5rem' }}>
          <div style={{ position: 'relative', height: '420px' }}>
            <Image
              src={destination.heroImage}
              alt={destination.name}
              fill
              sizes="(max-width: 768px) 100vw, 960px"
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
          <div style={{ padding: '2.2rem 2.5rem', display: 'grid', gap: '1.6rem' }}>
            <div>
              <span className="badge featured" style={{ marginBottom: '1rem' }}>
                {destination.region} • {destination.budgetTier}
              </span>
              <h1 style={{ margin: '0 0 1rem', fontSize: '3rem', fontFamily: 'var(--font-serif)' }}>
                {destination.name}
              </h1>
              <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '1.1rem', lineHeight: 1.7 }}>
                {destination.summary}
              </p>
            </div>
            <div
              style={{
                display: 'grid',
                gap: '1.2rem',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))'
              }}
            >
              <Fact label="Best Seasons" value={destination.bestSeasons.join(' • ')} />
              <Fact label="Ideal Duration" value={destination.duration} />
              <Fact label="Trip Style" value={destination.tripStyles.join(' • ')} />
              <Fact label="Climate" value={destination.climate} />
            </div>
          </div>
        </div>

        <section style={{ display: 'grid', gap: '2rem', marginBottom: '3rem' }}>
          <div className="glass-panel" style={{ padding: '2.4rem', display: 'grid', gap: '1.4rem' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              Insider Highlights
            </h2>
            <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '.85rem' }}>
              {destination.highlights.map((highlight) => (
                <li key={highlight} style={{ color: 'var(--color-muted)', lineHeight: 1.7 }}>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel" style={{ padding: '2.4rem' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              Essential Intel
            </h2>
            <div
              style={{
                display: 'grid',
                gap: '1.3rem',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))'
              }}
            >
              {Object.entries(destination.quickFacts).map(([key, value]) => (
                <div key={key} className="highlight-item" style={{ gap: '.4rem' }}>
                  <span
                    style={{
                      fontSize: '.75rem',
                      letterSpacing: '.22em',
                      color: 'rgba(255,255,255,0.55)',
                      textTransform: 'uppercase'
                    }}
                  >
                    {key}
                  </span>
                  <span style={{ color: 'var(--color-text)', fontWeight: 600 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '3.5rem' }}>
          <h2 className="section-heading" style={{ margin: '0 0 1.5rem' }}>
            Curated Experiences
          </h2>
          <div className="highlight-grid">
            {destination.experiences.map((experience) => (
              <div key={experience.title} className="highlight-item">
                <strong>{experience.duration}</strong>
                <h3 style={{ margin: 0 }}>{experience.title}</h3>
                <p style={{ margin: 0, color: 'var(--color-muted)' }}>{experience.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '4rem' }}>
          <h2 className="section-heading" style={{ margin: '0 0 1.5rem' }}>
            Travel Wisdom
          </h2>
          <div className="travel-tips">
            {destination.travelTips.map((tip) => (
              <div key={tip} className="glass-panel tip-card">
                <p>{tip}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cta-banner glass-panel" style={{ marginBottom: '5rem' }}>
          <h2 style={{ margin: 0, fontSize: '2rem' }}>
            Ready to craft your {destination.name} escape?
          </h2>
          <p>
            Our travel designers stitch accommodations, tastings, ateliers, and guides into a seamless
            itinerary aligned with your pace.
          </p>
          <div className="cta-actions">
            <Link href="mailto:hello@atlasember.com" className="btn-primary">
              Reserve A Consultation
            </Link>
            <Link href="/" className="btn-secondary">
              Explore All Destinations
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Fact({ label, value }) {
  return (
    <div className="highlight-item" style={{ gap: '.35rem' }}>
      <span
        style={{
          fontSize: '.75rem',
          letterSpacing: '.22em',
          color: 'rgba(255,255,255,0.55)',
          textTransform: 'uppercase'
        }}
      >
        {label}
      </span>
      <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>{value}</span>
    </div>
  );
}
