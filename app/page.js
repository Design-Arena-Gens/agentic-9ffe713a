'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DestinationCard from '../components/DestinationCard';
import destinationsData from '../data/destinations';

const regions = ['All', ...new Set(destinationsData.map((destination) => destination.region))];
const styles = ['All', ...new Set(destinationsData.flatMap((destination) => destination.tripStyles))];
const seasons = ['All', ...new Set(destinationsData.flatMap((destination) => destination.bestSeasons))];

export default function HomePage() {
  const [regionFilter, setRegionFilter] = useState('All');
  const [styleFilter, setStyleFilter] = useState('All');
  const [seasonFilter, setSeasonFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDestinations = useMemo(() => {
    return destinationsData.filter((destination) => {
      const matchesRegion = regionFilter === 'All' || destination.region === regionFilter;
      const matchesStyle = styleFilter === 'All' || destination.tripStyles.includes(styleFilter);
      const matchesSeason = seasonFilter === 'All' || destination.bestSeasons.includes(seasonFilter);
      const matchesSearch =
        searchTerm.trim().length === 0 ||
        destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        destination.summary.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesRegion && matchesStyle && matchesSeason && matchesSearch;
    });
  }, [regionFilter, styleFilter, seasonFilter, searchTerm]);

  const featuredDestinations = useMemo(
    () => destinationsData.filter((destination) => destination.featured),
    []
  );

  const signatureExperiences = useMemo(() => {
    return destinationsData
      .flatMap((destination) =>
        destination.experiences.map((experience) => ({
          ...experience,
          destination: destination.name,
          slug: destination.slug,
          heroImage: destination.heroImage
        }))
      )
      .slice(0, 6);
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="hero" id="featured">
          <div className="hero-content">
            <span className="tagline">Atlas &amp; Ember</span>
            <h1>Design-forward travel guides for curious, conscious wanderers.</h1>
            <p>
              We curate intentional itineraries, rare experiences, and modern rituals that honor local
              cultures. Explore our signature destinations crafted for travelers who chase beauty,
              meaning, and awe.
            </p>
            <div className="hero-actions">
              <Link href="#destinations" className="btn-primary">
                Explore Destinations
              </Link>
              <Link href="#cta" className="btn-secondary">
                Build A Custom Journey
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-card">
                <strong>40+</strong>
                <span style={{ color: 'var(--color-muted)' }}>Handpicked experiences</span>
              </div>
              <div className="stat-card">
                <strong>18</strong>
                <span style={{ color: 'var(--color-muted)' }}>Partnered local curators</span>
              </div>
              <div className="stat-card">
                <strong>72h</strong>
                <span style={{ color: 'var(--color-muted)' }}>Average itinerary turnaround</span>
              </div>
            </div>
          </div>
          <div className="glass-panel" style={{ padding: '2rem', display: 'grid', gap: '1.6rem' }}>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '2.1rem' }}>
              Signature Spotlights
            </h2>
            <div style={{ display: 'grid', gap: '1.4rem' }}>
              {featuredDestinations.map((destination) => (
                <Link
                  key={destination.slug}
                  href={`/destinations/${destination.slug}`}
                  style={{ display: 'grid', gap: '0.35rem' }}
                >
                  <strong style={{ fontSize: '1.2rem' }}>{destination.name}</strong>
                  <span style={{ color: 'var(--color-muted)' }}>{destination.summary}</span>
                  <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem' }}>
                    {destination.tripStyles.join(' • ')}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="glass-panel" style={{ padding: '2.5rem', marginBottom: '3.5rem' }}>
          <div className="filters">
            <h2 style={{ marginBottom: '0.5rem' }}>Tailor your journey</h2>
            <input
              type="search"
              placeholder="Search by city, vibe, or inspiration…"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              style={{
                flex: '1 1 240px',
                padding: '0.85rem 1.2rem',
                borderRadius: '18px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(13, 27, 42, 0.6)',
                color: 'var(--color-text)'
              }}
            />
          </div>

          <div className="filters" style={{ marginBottom: '1.5rem' }}>
            <strong style={{ fontSize: '.85rem', letterSpacing: '.22em', textTransform: 'uppercase' }}>
              Regions
            </strong>
            <div className="filter-tabs">
              {regions.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`filter-tab ${regionFilter === option ? 'active' : ''}`}
                  onClick={() => setRegionFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="filters" style={{ marginBottom: '1.5rem' }}>
            <strong style={{ fontSize: '.85rem', letterSpacing: '.22em', textTransform: 'uppercase' }}>
              Trip Style
            </strong>
            <div className="filter-tabs">
              {styles.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`filter-tab ${styleFilter === option ? 'active' : ''}`}
                  onClick={() => setStyleFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="filters" style={{ marginBottom: 0 }}>
            <strong style={{ fontSize: '.85rem', letterSpacing: '.22em', textTransform: 'uppercase' }}>
              Season
            </strong>
            <div className="filter-tabs">
              {seasons.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`filter-tab ${seasonFilter === option ? 'active' : ''}`}
                  onClick={() => setSeasonFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="destinations" className="section">
          <h2 className="section-heading">Curated Destinations</h2>
          {filteredDestinations.length === 0 ? (
            <div className="empty-state">
              <h3 style={{ marginTop: 0 }}>We&apos;re crafting new journeys here.</h3>
              <p>
                Adjust your filters or reach out for a bespoke itinerary tailored to your travel
                rhythm.
              </p>
            </div>
          ) : (
            <div className="destinations-grid">
              {filteredDestinations.map((destination) => (
                <DestinationCard key={destination.slug} destination={destination} />
              ))}
            </div>
          )}
        </section>

        <section id="experiences" className="section">
          <h2 className="section-heading">Signature Experiences</h2>
          <div className="highlight-grid">
            {signatureExperiences.map((experience) => (
              <Link
                key={`${experience.destination}-${experience.title}`}
                href={`/destinations/${experience.slug}`}
                className="highlight-item"
              >
                <strong>{experience.duration}</strong>
                <h3 style={{ margin: 0 }}>{experience.title}</h3>
                <p style={{ margin: 0, color: 'var(--color-muted)' }}>{experience.description}</p>
                <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem' }}>
                  {experience.destination}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section id="travel-tips" className="section">
          <h2 className="section-heading">Smart Travel Rituals</h2>
          <div className="travel-tips">
            <div className="glass-panel tip-card">
              <h3>Pack With Purpose</h3>
              <p>
                Build destination capsules with breathable fabrics, refillable toiletries, and a
                curated palette that transitions from day markets to twilight dinners.
              </p>
              <ul>
                <li>Layer technical pieces with artisan-made accessories.</li>
                <li>Use packing cubes to separate adventure, city, and wellness segments.</li>
                <li>Carry a compact steamer or wrinkle-release spray to stay polished.</li>
              </ul>
            </div>
            <div className="glass-panel tip-card">
              <h3>Savor Local Flavor</h3>
              <p>
                Reserve small-group tastings where chefs narrate heritage, hunt seasonal markets,
                and learn how terroir shapes each plate and pour.
              </p>
              <ul>
                <li>Ask for chef table counter seats to watch artistry unfold.</li>
                <li>Book morning market tours to access freshest ingredients.</li>
                <li>Support regenerative farms and zero-waste culinary labs.</li>
              </ul>
            </div>
            <div className="glass-panel tip-card">
              <h3>Travel Lightly</h3>
              <p>
                Embrace responsible tourism with carbon considerations, vetted lodgings, and
                experiences that uplift community custodians.
              </p>
              <ul>
                <li>Offset thoughtfully via local rewilding and conservation programs.</li>
                <li>Invest in refillable water solutions and plastic-free rituals.</li>
                <li>Tip generously and credit the artisans behind every keepsake.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="cta" className="cta-banner glass-panel">
          <h2 style={{ margin: 0, fontSize: '2rem' }}>Let’s design your next extraordinary journey.</h2>
          <p>
            Share your travel rhythm, and our curators will craft a layered itinerary within 72 hours—
            complete with accommodations, experiences, and a sensory field guide.
          </p>
          <div className="cta-actions">
            <Link href="mailto:hello@atlasember.com" className="btn-primary">
              Start A Collaboration
            </Link>
            <Link href="#featured" className="btn-secondary">
              Browse Signature Guides
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
