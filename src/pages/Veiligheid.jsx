import React from 'react';
import { siteData } from '../data/siteData';
import FinalCtaBanner from '../components/FinalCtaBanner';
import Seo from '../components/Seo';
import './Veiligheid.css';

export default function Veiligheid() {
  const { veiligheid } = siteData;
  const heroBg = `${process.env.PUBLIC_URL}/images/Secuur_brandveiligheid_parking_garages_doorvoer_plafond-9.jpeg`;

  return (
    <div className="veiligheid-page">
      <Seo
        title="Veiligheid"
        description="Secuur brengt brandvertragende middelen aan op vloeren, muren, plafonds en draagconstructies voor extra tijd bij brand en veilige ontruiming. Vraag direct advies aan voor uw gebouw."
        keywords="brandvertragende oplossingen, passieve brandveiligheid, brandveiligheid gebouwen, veilige ontruiming"
        breadcrumbItems={[
          { name: 'Home', path: '/' },
          { name: 'Veiligheid', path: '/veiligheid' }
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Brandvertragende bescherming',
          serviceType: 'Bescherming van vloeren, muren, plafonds en draagconstructies',
          provider: { '@type': 'Organization', name: 'Secuur Brandveiligheid B.V.' },
          areaServed: 'Nederland',
          url: 'https://www.secuurbv.nl/veiligheid',
          description: 'Brandvertragende oplossingen voor vloeren, muren, plafonds en draagconstructies met extra tijd voor veilige ontruiming.'
        }}
      />

      {/* Hero */}
      <section className="vh-hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="vh-hero-overlay" aria-hidden="true" />
        <div className="container vh-hero-inner">
          <span className="vh-eyebrow">Veiligheid</span>
          <h1 className="vh-title">Onze veiligheid</h1>
          <p className="vh-lead">
            Brandvertragende oplossingen voor vloeren, muren, plafonds en draagconstructies met extra tijd voor veilige ontruiming.
          </p>
        </div>
      </section>

      {/* Feature blocks met de bestaande content uit siteData */}
      <section className="vh-features">
        <div className="container">
          {veiligheid.sections.map((section, index) => (
            <article
              key={index}
              className={`vh-feature ${index % 2 === 0 ? 'is-normal' : 'is-reverse'}`}
            >
              <div className="vh-feature-text">
                <h2>{section.title}</h2>
                {section.content.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="vh-feature-image">
                <img src={section.image} alt="" loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
