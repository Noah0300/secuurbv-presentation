import React from 'react';
import FinalCtaBanner from '../components/FinalCtaBanner';
import Seo from '../components/Seo';
import './Werkwijze.css';

export default function Werkwijze() {
  const sections = [
    {
      title: 'Onze werkwijze',
      text: 'Bij Secuur Brandveiligheid draait het niet alleen om brandveiligheid, maar ook om de mensen in het pand. Of het nu gaat om bewoners, clienten, patienten of gebruikers: wij werken met aandacht voor hun belangen en beperken overlast zoveel mogelijk.'
    },
    {
      title: 'Onderzoek en plan van aanpak',
      text: 'Wij starten waar nodig met een onderzoek of brandscan, zodat risico\'s en gebreken vroegtijdig in beeld zijn. Op basis daarvan stellen we samen met u een praktisch en technisch haalbaar plan van aanpak op, inclusief passende materialen, certificeringen en een duidelijke prijsopgave.'
    },
    {
      title: 'Uitvoering met minimale overlast',
      text: 'Tijdens de uitvoering zorgen wij voor heldere communicatie, goede afstemming en een zorgvuldige planning. Zo weten alle betrokkenen wat er gebeurt en wanneer. Overlast voorkomen of beperken is daarbij steeds een belangrijk uitgangspunt.'
    },
    {
      title: 'Kwaliteitsborging en digitaal logboek',
      text: 'De kwaliteit van ons werk bewaken we met interne controles, steekproeven en digitale vastlegging. Via een digitaal logboek leggen wij de uitgevoerde werkzaamheden, toegepaste materialen, certificaten en foto\'s overzichtelijk vast. Zo is de voortgang en kwaliteit van het werk real time inzichtelijk.'
    },
    {
      title: 'Afronding en eindrapport',
      text: 'Na afronding ontvangt u een compleet eindrapport. Daarmee is direct aantoonbaar dat de werkzaamheden correct en met gecertificeerde materialen zijn uitgevoerd. Desgewenst verzorgen wij ook de afstemming met het bevoegd gezag. Zo maken wij brandveiligheid niet alleen technisch goed geregeld, maar ook praktisch en overzichtelijk georganiseerd.'
    }
  ];

  const heroBg = `${process.env.PUBLIC_URL}/images/Onderzoek-Advies19201080.jpeg`;

  return (
    <div className="werkwijze-page">
      <Seo
        title="Onze Werkwijze"
        description="Ontdek de werkwijze van Secuur Brandveiligheid: onderzoek, plan van aanpak, uitvoering, kwaliteitsborging en een compleet eindrapport."
        keywords="werkwijze brandveiligheid, onderzoek brandveiligheid, plan van aanpak brandveiligheid, eindrapport brandveiligheid"
        breadcrumbItems={[
          { name: 'Home', path: '/' },
          { name: 'Werkwijze', path: '/werkwijze' }
        ]}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Werkwijze brandveiligheidsprojecten',
          serviceType: 'Onderzoek, uitvoering en rapportage brandveiligheid',
          provider: { '@type': 'Organization', name: 'Secuur Brandveiligheid B.V.' },
          areaServed: 'Nederland'
        }}
      />

      {/* Hero */}
      <section className="ww-hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="ww-hero-overlay" aria-hidden="true" />
        <div className="container ww-hero-inner">
          <span className="ww-eyebrow">Werkwijze</span>
          <h1 className="ww-title">Onze werkwijze</h1>
          <p className="ww-lead">
            Een duidelijke aanpak in een logische volgorde, met aandacht voor veiligheid,
            planning en de mensen in het gebouw.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="ww-timeline">
        <div className="container">
          <ol className="ww-timeline-list">
            {sections.map((section, index) => (
              <li key={section.title} className="ww-step">
                <div className="ww-step-marker" aria-hidden="true">
                  <span className="ww-step-num">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="ww-step-card">
                  <h2 className="ww-step-title">{section.title}</h2>
                  <p className="ww-step-text">{section.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinalCtaBanner />
    </div>
  );
}
