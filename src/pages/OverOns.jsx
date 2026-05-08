import React from 'react';
import { siteData } from '../data/siteData';
import FinalCtaBanner from '../components/FinalCtaBanner';
import Seo from '../components/Seo';
import './OverOns.css';

export default function OverOns() {
  const { overOns } = siteData;
  const vakmenSection = overOns.sections[0];
  const materialSection = overOns.sections[1];
  const qualitySection = overOns.sections[2];
  const heroBg = `${process.env.PUBLIC_URL}/images/Aan-het-werk-3-1200x800-1.jpeg`;

  return (
    <div className="over-ons-page">
      <Seo
        title="Over Ons"
        description="Lees meer over Secuur Brandveiligheid BV, onze vakmensen, gecertificeerde materialen en kwaliteitsaanpak voor passieve en bouwkundige brandveiligheid."
        keywords="over Secuur Brandveiligheid, passieve brandveiligheid specialist, bouwkundige brandveiligheid, gecertificeerde materialen"
        breadcrumbItems={[
          { name: 'Home', path: '/' },
          { name: 'Over Ons', path: '/over-ons' }
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Passieve brandveiligheid en bouwkundige brandveiligheid',
          serviceType: 'Advies en uitvoering passieve brandveiligheid',
          provider: { '@type': 'Organization', name: 'Secuur Brandveiligheid B.V.' },
          areaServed: 'Nederland',
          url: 'https://www.secuurbv.nl/over-ons',
          description: 'Secuur Brandveiligheid biedt een hoogwaardige aanpak met gecertificeerde materialen en vakmensen voor bouwkundige brandveiligheid.'
        }}
      />

      {/* Hero */}
      <section className="oo-hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="oo-hero-overlay" aria-hidden="true" />
        <div className="container oo-hero-inner">
          <span className="oo-eyebrow">Over ons</span>
          <h1 className="oo-title">Secuur Brandveiligheid</h1>
        </div>
      </section>

      {/* Intro + Vakmensen */}
      <section className="oo-intro">
        <div className="container oo-feature is-normal">
          <div className="oo-feature-text">
            <p className="oo-intro-paragraph">
              <strong>Secuur Brandveiligheid BV</strong> is specialist in passieve en bouwkundige brandveiligheid voor elk type pand. Als zusterbedrijf van <a href="https://metz-nederland.nl/" target="_blank" rel="noopener noreferrer">Metz Nederland BV</a> werken wij met dezelfde zorgvuldige aanpak. Wij zorgen voor goede samenwerking, heldere informatie en minimale overlast in de omgeving van uw opdracht.
            </p>
            <p className="oo-intro-paragraph">
              Wij geven een indruk van onze dienstverlening met gecertificeerde materialen, vakmensen en een duidelijke kwaliteitsaanpak.
            </p>

            <h2 className="oo-feature-heading">{vakmenSection.title}</h2>
            <p className="oo-feature-paragraph">{vakmenSection.content}</p>
          </div>
          <div className="oo-feature-image">
            <img src={vakmenSection.image} alt="" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Materialen + Kwaliteit */}
      <section className="oo-content">
        <div className="container oo-feature is-reverse">
          <div className="oo-feature-text">
            <h2 className="oo-feature-heading">{materialSection.title}</h2>
            <p className="oo-feature-paragraph">{materialSection.content}</p>

            <h2 className="oo-feature-heading oo-feature-heading-spaced">{qualitySection.title}</h2>
            <p className="oo-feature-paragraph">{qualitySection.content}</p>
          </div>
          <div className="oo-feature-image">
            <img src={materialSection.image} alt="" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="oo-process">
        <div className="container">
          <header className="oo-process-header">
            <span className="oo-eyebrow oo-eyebrow-dark">Werkwijze</span>
            <h2 className="oo-process-title">Onze werkwijze</h2>
          </header>
          <div className="oo-process-grid">
            {overOns.processSteps.map((step, index) => (
              <div key={index} className="oo-process-card">
                {step.iconImage && (
                  <div className="oo-process-icon">
                    <img src={step.iconImage} alt="" loading="lazy" />
                  </div>
                )}
                <h3>{step.title}</h3>
                <p>{step.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
