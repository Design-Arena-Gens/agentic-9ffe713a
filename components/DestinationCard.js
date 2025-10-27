import Image from 'next/image';
import Link from 'next/link';

export default function DestinationCard({ destination }) {
  const { slug, name, region, heroImage, summary, tripStyles, bestSeasons, budgetTier, featured } =
    destination;

  return (
    <Link href={`/destinations/${slug}`} className="glass-panel destination-card">
      <div className="destination-card-image">
        <Image
          src={heroImage}
          alt={name}
          fill
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={featured}
        />
      </div>
      <div className="destination-card-content">
        <div className="badge-row">
          {featured && <span className="badge featured">Signature</span>}
          <span className="badge">{region}</span>
          <span className="badge">{budgetTier}</span>
        </div>
        <div>
          <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.45rem', lineHeight: 1.3 }}>{name}</h3>
          <p style={{ margin: 0, color: 'var(--color-muted)', lineHeight: 1.6 }}>{summary}</p>
        </div>
        <div className="highlights">
          <strong style={{ fontSize: '0.8rem', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
            Trip Vibe
          </strong>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.55rem' }}>
            {tripStyles.map((style) => (
              <span key={style} className="badge">
                {style}
              </span>
            ))}
          </div>
        </div>
        <div className="highlights">
          <strong style={{ fontSize: '0.8rem', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
            Best Seasons
          </strong>
          <span>{bestSeasons.join(' • ')}</span>
        </div>
      </div>
    </Link>
  );
}
