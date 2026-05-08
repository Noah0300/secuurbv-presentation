import React from 'react';
import { Link } from 'react-router-dom';
import FinalCtaBanner from '../components/FinalCtaBanner';
import Seo from '../components/Seo';
import './Vacatures.css';

export default function Vacatures() {
  const heroBg = `${process.env.PUBLIC_URL}/images/Aan-het-werk-5-1200x800-1.jpeg`;

  return (
    <div className="vacatures-page">
      <Seo
        title="Vacatures"
        description="Bekijk de actuele vacatures bij Secuur Brandveiligheid of neem contact op voor een open sollicitatie. Wij zoeken vakmensen voor passieve en bouwkundige brandveiligheid."
        keywords="vacatures brandveiligheid, werken bij Secuur Brandveiligheid, open sollicitatie brandveiligheid, brandveiligheid banen"
        breadcrumbItems={[
          { name: 'Home', path: '/' },
          { name: 'Vacatures', path: '/vacatures' }
        ]}
      />

      {/* Hero */}
      <section className="vac-hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="vac-hero-overlay" aria-hidden="true" />
        <div className="container vac-hero-inner">
          <span className="vac-eyebrow">Vacatures</span>
          <h1 className="vac-title">Neem een kijkje tussen onze vacatures</h1>
          <p className="vac-lead">
            Dagelijks werken wij voor gemeentes, zorginstellingen, VvE&rsquo;s, woningcorporaties en aannemers. Ook andere opdrachtgevers kunnen rekenen op onze expertise, zodat mensen meer tijd krijgen om veilig weg te komen.
          </p>
        </div>
      </section>

      {/* Empty state — geen openstaande vacatures */}
      <section className="vac-empty-section">
        <div className="container">
          <div className="vac-empty-card">
            <div className="vac-empty-main">
              <span className="vac-empty-label">Vacatures</span>
              <h2 className="vac-empty-title">Op dit moment hebben wij geen openstaande vacatures</h2>
              <p className="vac-empty-text">
                Denk je dat je goed bij Secuur Brandveiligheid past? Neem gerust contact met ons op.
                We maken graag kennis en bekijken samen de mogelijkheden.
              </p>
              <div className="vac-empty-actions">
                <Link to="/contact" className="vac-empty-btn">
                  Neem contact op
                  <span className="vac-empty-btn-arrow" aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            <aside className="vac-empty-aside">
              <span className="vac-aside-kicker">Wij denken graag mee</span>
              <h3 className="vac-aside-title">Open sollicitatie</h3>
              <p className="vac-aside-text">
                Ook zonder openstaande vacature staan we open voor gemotiveerde vakmensen.
              </p>
              <div className="vac-aside-contacts">
                <a href="tel:+31103214216" className="vac-aside-contact">
                  <span className="vac-aside-contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </span>
                  010 321 42 16
                </a>
                <a href="mailto:info@secuurbv.nl" className="vac-aside-contact">
                  <span className="vac-aside-contact-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </span>
                  info@secuurbv.nl
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
