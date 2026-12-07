import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Phone, MapPin, Send, ExternalLink } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import Logo from '../common/Logo';

export default function Footer() {
  const { addToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    addToast('Subscribed to Trivandrum Glass & Plywood Architectural Journal!');
    e.target.reset();
  };

  return (
    <footer className="site-footer" style={{ background: '#0B192C', color: '#FFFFFF', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 'clamp(2.5rem, 5vw, 4rem)', paddingBottom: '2rem' }}>
      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr 0.95fr 1.2fr;
          gap: 2.5rem;
          margin-bottom: 3rem;
        }
        .footer-bottom-bar {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding-top: 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem 1.5rem;
          font-size: 0.75rem;
          color: #94A3B8;
        }
        .footer-designed-by {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          font-size: 0.875rem;
        }
        .footer-designed-link {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          color: #60A5FA;
          font-weight: 600;
          padding: 0.45rem 0.95rem;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.25s ease;
        }
        .footer-designed-link:hover {
          background: rgba(255, 255, 255, 0.09);
          border-color: rgba(96, 165, 250, 0.45);
          transform: translateY(-1px);
        }
        .footer-designed-logo {
          height: 48px;
          width: auto;
          object-fit: contain;
          display: block;
        }
        .footer-legal-links {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        @media (max-width: 1100px) {
          .footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 2.25rem;
          }
          .footer-bottom-bar {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 1.25rem;
          }
          .footer-legal-links {
            justify-content: center;
          }
        }
        @media (max-width: 640px) {
          .site-footer {
            padding-bottom: 4.75rem !important;
          }
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
            margin-bottom: 2.25rem;
          }
          .footer-designed-by {
            flex-direction: column;
            gap: 0.5rem;
            font-size: 0.8125rem;
          }
          .footer-designed-link {
            padding: 0.4rem 0.8rem;
            gap: 0.6rem;
          }
          .footer-designed-logo {
            height: 38px;
          }
          .footer-legal-links {
            gap: 0.75rem 1.25rem;
          }
        }
      `}</style>
      <div style={{ maxWidth: '1340px', margin: '0 auto', paddingInline: 'clamp(1rem, 4vw, 3rem)' }}>
        <div className="footer-grid">
          {/* Col 1: Brand Info */}
          <div style={{ minWidth: 0 }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <Logo size="medium" />
            </div>
            <p style={{ color: '#94A3B8', fontSize: '0.875rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
              Pioneering high-performance architectural glass and structural plywood solutions across commercial landmarks, luxury residences, and institutional developments. Distributing all over South India — Kerala, Tamil Nadu, Karnataka, Andhra Pradesh & Telangana.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#60A5FA', fontSize: '0.8125rem', fontWeight: 800 }}>
              <ShieldCheck size={18} style={{ flexShrink: 0 }} />
              <span>ISO 9001:2015 & ASTM Certified</span>
            </div>
          </div>

          {/* Col 2: Glass & Plywood Solutions */}
          <div style={{ minWidth: 0 }}>
            <h4 style={{ fontSize: '0.9375rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fff', marginBottom: '1.25rem' }}>
              Product Solutions
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem', fontSize: '0.875rem', color: '#CBD5E1' }}>
              <li><Link to="/glass-solutions" style={{ color: 'inherit' }}>Toughened Safety Glass</Link></li>
              <li><Link to="/glass-solutions" style={{ color: 'inherit' }}>Acoustic Laminated Glass</Link></li>
              <li><Link to="/glass-solutions" style={{ color: 'inherit' }}>Double/Triple Insulated Units</Link></li>
              <li><Link to="/plywood-solutions" style={{ color: 'inherit' }}>BS 1088 Marine Grade Plywood</Link></li>
              <li><Link to="/plywood-solutions" style={{ color: 'inherit' }}>Fire-Retardant Architectural Ply</Link></li>
              <li><Link to="/products" style={{ color: 'inherit' }}>Decorative & Specialty Veneers</Link></li>
            </ul>
          </div>

          {/* Col 3: Company & Tools */}
          <div style={{ minWidth: 0 }}>
            <h4 style={{ fontSize: '0.9375rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fff', marginBottom: '1.25rem' }}>
              Quick Navigation
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem', fontSize: '0.875rem', color: '#CBD5E1' }}>
              <li><Link to="/about" style={{ color: 'inherit' }}>About Us</Link></li>
              <li><Link to="/gallery" style={{ color: 'inherit' }}>Project Gallery</Link></li>
              <li><Link to="/process" style={{ color: 'inherit' }}>Engineering & Manufacturing Process</Link></li>
              <li><Link to="/projects" style={{ color: 'inherit' }}>Featured Project Portfolio</Link></li>
              <li><Link to="/quality" style={{ color: 'inherit' }}>Quality Testing & Certifications</Link></li>
              <li><Link to="/sustainability" style={{ color: 'inherit' }}>Carbon Neutral Directives</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact & Newsletter */}
          <div style={{ minWidth: 0 }}>
            <h4 style={{ fontSize: '0.9375rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fff', marginBottom: '1.25rem' }}>
              Architectural Advisory
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: '#CBD5E1', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem' }}>
                <MapPin size={16} color="#60A5FA" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div style={{ minWidth: 0 }}>
                  <a
                    href="https://maps.app.goo.gl/Ni5q3YrNkdbzj4mn8?g_st=aw"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open in Google Maps"
                    style={{ color: 'inherit', textDecoration: 'none', lineHeight: 1.5, display: 'block' }}
                  >
                    <span style={{ color: '#F1F5F9', fontWeight: 600, display: 'block', fontSize: '0.8125rem' }}>
                      CIT Road Near CORDIAL MAGNOLIA, Aarannoor, Surya Nagar, Karamana, Thiruvananthapuram, Keralam 695002
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#60A5FA', fontSize: '0.75rem', fontWeight: 700, marginTop: '4px' }}>
                      <span>View on Google Maps</span>
                      <ExternalLink size={11} />
                    </span>
                  </a>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem' }}>
                <Phone size={16} color="#60A5FA" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', minWidth: 0 }}>
                  <a href="tel:+916235666962" style={{ color: 'inherit', textDecoration: 'none' }}>+91 62356 66962</a>
                  <span style={{ color: '#64748B' }}>/</span>
                  <a href="tel:+918075064109" style={{ color: 'inherit', textDecoration: 'none' }}>+91 8075 064 109</a>
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem' }}>
                <Mail size={16} color="#60A5FA" style={{ flexShrink: 0, marginTop: '2px' }} />
                <a href="mailto:trivandrumglassplywoods@gmail.com" style={{ color: 'inherit', textDecoration: 'none', overflowWrap: 'anywhere', minWidth: 0 }}>
                  trivandrumglassplywoods@gmail.com
                </a>
              </div>
            </div>

            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
              <input
                type="email"
                placeholder="Architect email address"
                required
                style={{ flex: 1, minWidth: 0, padding: '0.625rem 0.875rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.05)', color: '#fff', fontSize: '0.8125rem', outline: 'none' }}
              />
              <button
                type="submit"
                style={{ flexShrink: 0, padding: '0.625rem 1rem', borderRadius: '6px', background: '#1D4ED8', border: 'none', color: '#fff', cursor: 'pointer' }}
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div>© {new Date().getFullYear()} TRAVANCORE GLASS & PLYWOOD. All Rights Reserved.</div>

          <div className="footer-designed-by">
            <span>Website is designed by</span>
            <a
              href="https://www.agileinfoz.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="Visit Agile Infotech (https://www.agileinfoz.com/)"
              className="footer-designed-link"
            >
              <img
                src="/assets/images/agileinfotech-logo.png"
                alt="Agile Infotech"
                className="footer-designed-logo"
              />
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: 'inherit' }}>
                <span>www.agileinfoz.com</span>
                <ExternalLink size={14} />
              </span>
            </a>
          </div>

          <div className="footer-legal-links">
            <Link to="/quality" style={{ color: 'inherit' }}>Privacy Policy</Link>
            <Link to="/quality" style={{ color: 'inherit' }}>Terms of Specification</Link>
            <Link to="/quality" style={{ color: 'inherit' }}>ISO Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

