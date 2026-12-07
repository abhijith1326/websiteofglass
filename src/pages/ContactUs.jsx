import React from 'react';
import { Phone, Mail, Globe, MapPin, ShieldCheck, ExternalLink, Navigation } from 'lucide-react';
import FAQSection from '../components/home/FAQSection';

const COMPANY_ADDRESS = 'CIT Road Near CORDIAL MAGNOLIA, Aarannoor, Surya Nagar, Karamana, Thiruvananthapuram, Keralam 695002';
const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/Ni5q3YrNkdbzj4mn8?g_st=aw';

export default function ContactUs() {
  const localAreas = [
    'Thiruvananthapuram', 'Trivandrum', 'Kazhakkoottam', 'Sreekaryam',
    'Pattom', 'Kowdiar', 'Vellayambalam', 'Peroorkada',
    'Ulloor', 'Kesavadasapuram', 'Vattiyoorkavu', 'Nemom', 'Kovalam', 'Neyyattinkara'
  ];

  return (
    <div style={{ background: '#04070D', color: '#F8FAFC', overflowX: 'hidden' }}>
      <style>{`
        .contact-hero {
          padding: clamp(3rem, 6vw, 5.5rem) clamp(1rem, 4vw, 1.5rem) clamp(2.5rem, 5vw, 4rem);
          background: #080C14;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          text-align: center;
        }
        .contact-main-section {
          padding: clamp(2.5rem, 5vw, 4.5rem) clamp(1rem, 4vw, 1.5rem);
          background: #04070D;
        }
        .contact-details-header {
          text-align: center;
          margin-bottom: clamp(1.75rem, 3.5vw, 2.5rem);
        }
        .contact-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.25rem;
          margin-bottom: 1.5rem;
        }
        .contact-bottom-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.25rem;
          align-items: stretch;
        }
        .contact-info-card {
          padding: 1.5rem;
          border-radius: 16px;
          background: rgba(15, 23, 42, 0.75);
          border: 1px solid rgba(255, 255, 255, 0.12);
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          min-width: 0;
          height: 100%;
          box-sizing: border-box;
        }
        .contact-coverage-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 1.5rem;
          border-radius: 16px;
          min-width: 0;
          box-sizing: border-box;
        }
        .contact-map-section {
          padding: clamp(2.5rem, 5vw, 4rem) clamp(1rem, 4vw, 1.5rem) clamp(3rem, 6vw, 5rem);
          background: #070C16;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }
        .contact-map-container {
          position: relative;
          width: 100%;
          height: 420px;
          background: #0B132B;
        }
        .contact-map-iframe {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
          filter: invert(90%) hue-rotate(180deg) contrast(90%);
        }
        .contact-map-overlay {
          position: absolute;
          top: 1.25rem;
          left: 1.25rem;
          background: rgba(11, 19, 43, 0.94);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          padding: 1.25rem;
          max-width: 360px;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.6);
          color: #FFFFFF;
          z-index: 2;
        }
        @media (max-width: 900px) {
          .contact-bottom-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        @media (max-width: 768px) {
          .contact-cards-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 1rem;
          }
          .contact-bottom-grid {
            gap: 1rem;
          }
        }
        @media (max-width: 640px) {
          .contact-info-card {
            padding: 1.125rem;
            gap: 0.85rem;
            border-radius: 14px;
          }
          .contact-coverage-card {
            padding: 1.125rem;
            border-radius: 14px;
          }
          .contact-map-container {
            height: auto;
            display: flex;
            flex-direction: column;
          }
          .contact-map-iframe {
            height: 270px;
          }
          .contact-map-overlay {
            position: static;
            max-width: 100%;
            border-radius: 0;
            border: none;
            border-top: 1px solid rgba(255, 255, 255, 0.14);
            box-shadow: none;
            padding: 1.15rem;
          }
          .contact-directions-cta {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      {/* Hero Banner */}
      <section className="contact-hero">
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ color: '#60A5FA', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '1rem' }}>
            GET IN TOUCH WITH TRIVANDRUM GLASS
          </div>
          <h1 style={{ fontSize: 'clamp(1.85rem, 5vw, 3.75rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', color: '#FFFFFF', lineHeight: 1.15, marginBottom: '1.25rem' }}>
            LET'S BUILD SOMETHING <span style={{ color: '#60A5FA' }}>BEAUTIFUL WITH GLASS</span>
          </h1>
          <p style={{ color: '#94A3B8', fontSize: 'clamp(0.95rem, 2vw, 1.2rem)', lineHeight: 1.7, maxWidth: '780px', margin: '0 auto' }}>
            Have a residential, commercial, architectural, or wholesale distribution requirement? We distribute all over South India (Kerala, Tamil Nadu, Karnataka, Andhra Pradesh, Telangana) and provide turnkey glass installations in Trivandrum. Talk to our team for accurate recommendations and freight estimates.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main-section">
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div className="contact-details-header">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#34D399', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.65rem' }}>
              <ShieldCheck size={16} /> OFFICIAL CONTACT DETAILS
            </div>
            <h2 style={{ fontSize: 'clamp(1.65rem, 3.5vw, 2.25rem)', fontWeight: 900, color: '#FFFFFF', margin: 0 }}>
              Get in Touch
            </h2>
          </div>

          <div className="contact-cards-grid">
            {/* Phone */}
            <div className="glass-card-3d contact-info-card">
              <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(96, 165, 250, 0.15)', color: '#60A5FA', flexShrink: 0 }}>
                <Phone size={24} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>Phone Numbers</div>
                <div style={{ fontSize: 'clamp(0.98rem, 2.5vw, 1.125rem)', fontWeight: 800, color: '#F8FAFC', marginTop: '4px', display: 'flex', flexWrap: 'wrap', gap: '0.4rem 0.5rem', alignItems: 'center' }}>
                  <a href="tel:+916235666962" style={{ color: 'inherit', textDecoration: 'none' }}>+91 62356 66962</a>
                  <span style={{ color: '#64748B' }}>/</span>
                  <a href="tel:+918075064109" style={{ color: 'inherit', textDecoration: 'none' }}>+91 8075 064 109</a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="glass-card-3d contact-info-card">
              <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(52, 211, 153, 0.15)', color: '#34D399', flexShrink: 0 }}>
                <Mail size={24} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>Email Address</div>
                <div style={{ fontSize: 'clamp(0.92rem, 2.4vw, 1.05rem)', fontWeight: 800, color: '#F8FAFC', marginTop: '4px', overflowWrap: 'anywhere' }}>
                  <a href="mailto:trivandrumglassplywoods@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>trivandrumglassplywoods@gmail.com</a>
                </div>
              </div>
            </div>

            {/* Website */}
            <div className="glass-card-3d contact-info-card">
              <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B', flexShrink: 0 }}>
                <Globe size={24} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase' }}>Official Website</div>
                <div style={{ fontSize: 'clamp(0.92rem, 2.4vw, 1.05rem)', fontWeight: 800, color: '#F8FAFC', marginTop: '4px', overflowWrap: 'anywhere' }}>
                  <a href="https://darkorange-cat-191632.hostingersite.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>darkorange-cat-191632.hostingersite.com</a>
                </div>
              </div>
            </div>

            {/* South India Distribution Reach */}
            <div className="glass-card-3d contact-info-card" style={{ border: '1px solid rgba(56, 189, 248, 0.3)' }}>
              <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(56, 189, 248, 0.15)', color: '#38BDF8', flexShrink: 0 }}>
                <Globe size={24} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#38BDF8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Distribution Footprint</div>
                <div style={{ fontSize: 'clamp(1rem, 2.5vw, 1.125rem)', fontWeight: 800, color: '#F8FAFC', marginTop: '4px' }}>
                  All Over South India
                </div>
                <div style={{ fontSize: '0.8125rem', color: '#94A3B8', marginTop: '4px', lineHeight: 1.5 }}>
                  Kerala • Tamil Nadu • Karnataka • Andhra Pradesh • Telangana
                </div>
              </div>
            </div>
          </div>

          <div className="contact-bottom-grid">
            {/* Official Office & Experience Centre */}
            <div className="glass-card-3d contact-info-card">
              <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(167, 139, 250, 0.15)', color: '#A78BFA', flexShrink: 0 }}>
                <MapPin size={24} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#A78BFA', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Headquarters & Works Address</div>
                <div style={{ fontSize: 'clamp(0.95rem, 2.4vw, 1.05rem)', fontWeight: 800, color: '#F8FAFC', marginTop: '4px', lineHeight: 1.5 }}>
                  {COMPANY_ADDRESS}
                </div>
                <div style={{ fontSize: '0.8125rem', color: '#94A3B8', marginTop: '6px', lineHeight: 1.5 }}>
                  Precision site measurements, custom fabrication & turnkey installation across Trivandrum.
                </div>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.45rem',
                    marginTop: '0.85rem',
                    padding: '0.45rem 0.95rem',
                    borderRadius: '8px',
                    background: 'rgba(167, 139, 250, 0.15)',
                    border: '1px solid rgba(167, 139, 250, 0.35)',
                    color: '#DDD6FE',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Navigation size={13} />
                  <span>Open Location on Google Maps</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* Pan-South India Coverage & Local SEO Serving Areas */}
            <div className="contact-coverage-card">
              <div style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#38BDF8', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
                Distributing All Over South India:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem', marginBottom: '1.25rem' }}>
                {[
                  'Kerala (HQ & Statewide)',
                  'Tamil Nadu (Chennai, Coimbatore, Madurai)',
                  'Karnataka (Bangalore, Mysuru, Mangalore)',
                  'Andhra Pradesh (Visakhapatnam, Vijayawada)',
                  'Telangana (Hyderabad, Warangal)'
                ].map((st, idx) => (
                  <span key={idx} style={{ background: 'rgba(56, 189, 248, 0.12)', border: '1px solid rgba(56, 189, 248, 0.25)', color: '#BAE6FD', padding: '0.3rem 0.65rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700 }}>
                    {st}
                  </span>
                ))}
              </div>

              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#60A5FA', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Trivandrum Local Installation Coverage:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                {localAreas.map((area, idx) => (
                  <span key={idx} style={{ background: 'rgba(255,255,255,0.05)', color: '#94A3B8', padding: '0.25rem 0.625rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700 }}>
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Google Maps Location Showcase */}
      <section className="contact-map-section">
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#60A5FA', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.75rem' }}>
              <MapPin size={16} /> VISIT OUR SHOWROOM & WORKS
            </div>
            <h2 style={{ fontSize: 'clamp(1.65rem, 4vw, 2.75rem)', fontWeight: 900, color: '#FFFFFF', marginBottom: '0.75rem' }}>
              Our Facility in Thiruvananthapuram
            </h2>
            <div style={{ color: '#E2E8F0', fontSize: 'clamp(0.92rem, 2.2vw, 1.05rem)', maxWidth: '780px', margin: '0 auto 1.5rem auto', lineHeight: 1.6, fontWeight: 600 }}>
              {COMPANY_ADDRESS}
            </div>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-directions-cta"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.85rem 1.85rem',
                borderRadius: '9999px',
                background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.875rem',
                textDecoration: 'none',
                boxShadow: '0 8px 25px rgba(37, 99, 235, 0.4)',
                transition: 'all 0.25s ease',
                boxSizing: 'border-box',
              }}
            >
              <Navigation size={18} />
              <span>Get Directions on Google Maps</span>
              <ExternalLink size={16} />
            </a>
          </div>

          {/* Interactive Google Map Embed Card */}
          <div
            className="glass-card-3d"
            style={{
              borderRadius: '24px',
              overflow: 'hidden',
              background: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid rgba(96, 165, 250, 0.25)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
              position: 'relative',
            }}
          >
            <div className="contact-map-container">
              <iframe
                title="Trivandrum Glass and Plywoods Google Map Location"
                src="https://maps.google.com/maps?q=CIT+Road+Near+CORDIAL+MAGNOLIA+Aarannoor+Surya+Nagar+Karamana+Thiruvananthapuram+Kerala+695002&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="contact-map-iframe"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Floating Location Overlay Card (docks cleanly below map on mobile) */}
              <div className="contact-map-overlay">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#34D399', boxShadow: '0 0 10px #34D399' }} />
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#34D399', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Open For Consultations
                  </span>
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 900, marginBottom: '0.35rem' }}>
                  Trivandrum Glass & Plywoods
                </div>
                <div style={{ fontSize: '0.8125rem', color: '#CBD5E1', lineHeight: 1.5, marginBottom: '0.85rem' }}>
                  {COMPANY_ADDRESS}
                </div>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '0.6rem 1rem',
                    borderRadius: '8px',
                    background: '#2563EB',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textDecoration: 'none',
                    letterSpacing: '0.02em',
                  }}
                >
                  <Navigation size={13} />
                  <span>Get Driving Directions</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ & AEO Section */}
      <FAQSection showQuickAnswer={true} background="#080C14" />
    </div>
  );
}
