import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TypingText from '../components/common/TypingText';
import { 
  MapPin, 
  Building, 
  ArrowRight, 
  X, 
  Phone, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Full client projects aligned with the architectural showcase design
  const allProjects = [
    {
      id: 'sandy-resort',
      name: 'SANDY RESORT',
      category: 'HOSPITALITY',
      subtitle: 'Premium Glass Solutions for Luxury Resorts',
      location: 'Kerala',
      scope: 'Facade | Interiors',
      galleryCount: 38,
      galleryLink: '/gallery?project=sandy-resort',
      buttonTheme: 'white', // White button in mockup
      buttonText: 'View Gallery (38) →',
      image: '/assets/images/sandy_resort.jpg',
      specs: ['Tempered Frameless Balustrades', 'Oceanfront Thermal Glazing', 'Acoustic Sound Insulation', 'UV-Resistant Tinting'],
      description: 'Comprehensive oceanfront architectural glazing installation including custom laminated glass balustrades, acoustic sound insulation, and thermal-treated structural panoramic systems overlooking Kovalam coast.'
    },
    {
      id: 'cdfc-hospital',
      name: 'CDFC HOSPITAL',
      category: 'HEALTHCARE',
      subtitle: 'Advanced Glass Facade & Interior Solutions',
      location: 'Kerala',
      scope: 'Facade | Partitions',
      galleryCount: 8,
      galleryLink: '/gallery?project=cdfc-hospital',
      buttonTheme: 'blue',
      buttonText: 'View Gallery (8) →',
      image: '/assets/images/cdfc_hospital.jpg',
      specs: ['Structural Curtain Wall Facade', 'Hygienic Antimicrobial Partitions', 'Acoustic Sound Dampening', 'Hermetic Automatic Entrances'],
      description: 'Full-scale clinical glass infrastructure featuring structural insulated curtain wall facades, hermetically sealed patient room partitions, and acoustic glass systems engineered for hospital safety standards.'
    },
    {
      id: 'm-loft',
      name: 'M LOFT',
      category: 'COMMERCIAL',
      subtitle: 'Modern Glass Interiors & Partitions',
      location: 'Kerala',
      scope: 'Interiors | Partitions',
      buttonTheme: 'blue',
      buttonText: 'View Gallery',
      image: '/assets/images/m_loft.jpg',
      specs: ['Double-Height Loft Glazing', 'Industrial Black Framing', 'Mezzanine Safety Glass', 'Minimalist Interior Dividers'],
      description: 'Contemporary double-height loft architectural glass system featuring sleek matte-black aluminum structural framing, sound-attenuated meeting partitions, and custom mezzanine safety glass.'
    },
    {
      id: 'saint-gobain',
      name: 'SAINT GOBAIN',
      category: 'CORPORATE',
      subtitle: 'High-Performance Architectural Glass',
      location: 'Kerala',
      scope: 'Facade | Interiors',
      buttonTheme: 'blue',
      buttonText: 'View Gallery',
      image: '/assets/images/saint_gobain.jpg',
      specs: ['High-Performance Low-E Solar Control', 'Frameless Spider Glazing', 'Acoustic Glass Conference Enclosures', 'Fire-Rated Safety Barriers'],
      description: 'Corporate glass showcase utilizing premier Saint-Gobain Low-E high-efficiency solar control glazing, spider-fitting glass facade systems, and precision acoustic conference partitions.'
    },
    {
      id: 'cashify-store',
      name: 'CASHIFY STORE',
      category: 'RETAIL',
      subtitle: 'Modern Retail Glass & Interior Solutions',
      location: 'Kerala',
      scope: 'Storefront | Interiors',
      buttonTheme: 'blue',
      buttonText: 'View Gallery',
      image: '/assets/images/cashify_store.jpg',
      specs: ['Extra-Clear Low-Iron Storefront', 'High-Security Toughened Glass', 'Anti-Reflective Product Showcases', 'Dormakaba Hardware Integration'],
      description: 'Ultra-modern retail storefront installation at Lulu Mall featuring high-transparency low-iron glass, anti-reflective display showcases, and high-traffic commercial glass door mechanisms.'
    },
    {
      id: 'bewakoof-store',
      name: 'BEWAKOOF STORE',
      category: 'RETAIL',
      subtitle: 'Premium Storefront & Display Glass',
      location: 'Kerala',
      scope: 'Storefront | Displays',
      buttonTheme: 'blue',
      buttonText: 'View Gallery',
      image: '/assets/images/bewakoof_store.jpg',
      specs: ['Illuminated Storefront Glazing', 'Tempered Safety Glass Facade', 'Custom Display Glass Cubes', 'Impact-Resistant Entrance Doors'],
      description: 'High-impact retail facade designed for high pedestrian engagement, featuring illuminated glass signage framing, wide-span clear glass displays, and engineered safety entrances.'
    },
    {
      id: 'the-indian-gauge',
      name: 'THE INDIAN GAUGE',
      category: 'RETAIL',
      subtitle: 'Stylish Storefront & Interior Glass Works',
      location: 'Kerala',
      scope: 'Storefront | Interiors',
      buttonTheme: 'blue',
      buttonText: 'View Gallery',
      image: '/assets/images/indian_gauge.jpg',
      specs: ['Industrial Glass Storefront', 'Black Profile Partitioning', 'Commercial Tempered Doors', 'Custom Architectural Fittings'],
      description: 'Bespoke industrial aesthetic storefront featuring seamless heavy-duty glass panels, stylish black metal framework, and custom interior retail glass fittings.'
    },
    {
      id: 'bose',
      name: 'BOSE',
      category: 'RETAIL',
      subtitle: 'Premium Retail Glass & Acoustic Interiors',
      location: 'Kerala',
      scope: 'Storefront | Interiors',
      buttonTheme: 'blue',
      buttonText: 'View Gallery',
      image: '/assets/images/bose_store.jpg',
      specs: ['High-Performance Acoustic Glass', 'Optically Clear Storefront Facade', 'Sound-Dampening Listening Room Enclosure', 'Premium Glass Fixtures'],
      description: 'Acoustically engineered retail experience featuring specialized multi-layer sound-dampening glass partitions, pristine optical storefront glazing, and frameless acoustic enclosures.'
    },
    {
      id: 'gg-pharmacies',
      name: 'GG PHARMACIES',
      category: 'HEALTHCARE',
      subtitle: 'Hospital-Grade Glass Partitions & Facades',
      location: 'Kerala',
      scope: 'Facade | Interiors',
      buttonTheme: 'blue',
      buttonText: 'View Gallery',
      image: '/assets/images/gg_pharmacies.jpg',
      specs: ['Antimicrobial Glass Coating', 'Hygienic Counter Barriers', 'High-Clarity Dispensing Facades', 'Heavy-Duty Tempered Glass'],
      description: 'Hospital-grade architectural glass solution with antimicrobial surface coatings, high-clarity customer dispensing counters, and cleanroom-compliant glass partitions.'
    }
  ];

  // If showAll is false, show the 8 featured projects matching the user's mockup exactly
  const displayedProjects = showAll ? allProjects : allProjects.slice(0, 8);

  return (
    <div style={{ background: '#FFFFFF', color: '#0F172A', minHeight: '100vh', overflowX: 'hidden' }}>
      
      {/* Inline styles for custom hover states and responsive design */}
      <style>{`
        .projects-mockup-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.5rem;
        }
        @media (max-width: 1240px) {
          .projects-mockup-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 1.25rem !important;
          }
        }
        @media (max-width: 640px) {
          .projects-mockup-grid {
            grid-template-columns: 1fr !important;
          }
          .projects-header-wrapper {
            flex-direction: column !important;
            align-items: center !important;
            gap: 1.25rem !important;
          }
          .view-all-btn-desktop {
            position: static !important;
            transform: none !important;
            margin-top: 0.5rem !important;
          }
        }
        .project-showcase-card {
          border-radius: 20px;
          overflow: hidden;
          position: relative;
          height: 430px;
          background: #020C24;
          border: 1px solid rgba(226, 232, 240, 0.8);
          box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.12), 0 8px 10px -6px rgba(15, 23, 42, 0.08);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease, border-color 0.35s ease;
          cursor: pointer;
        }
        .project-showcase-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 35px -5px rgba(2, 12, 36, 0.32), 0 0 20px rgba(37, 99, 235, 0.2);
          border-color: rgba(96, 165, 250, 0.6);
        }
        .project-showcase-card:hover .project-card-img {
          transform: scale(1.06);
        }
        .project-showcase-card:hover .circle-arrow-btn {
          background: #2563EB !important;
          border-color: #2563EB !important;
          transform: rotate(-45deg);
        }
        .card-action-btn:hover {
          filter: brightness(1.08);
          transform: translateY(-1px);
        }
      `}</style>

      {/* Main Section */}
      <section style={{
        position: 'relative',
        padding: 'clamp(3.5rem, 6vw, 5.5rem) 1.5rem clamp(4rem, 8vw, 6.5rem) 1.5rem',
        background: 'radial-gradient(ellipse 800px 400px at 50% 0%, #E8F2FD 0%, #F8FAFC 55%, #FFFFFF 100%)',
        borderBottom: '1px solid #E2E8F0'
      }}>
        
        {/* Subtle architectural grid pattern background */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(rgba(37, 99, 235, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: '1360px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          
          {/* Header Section matching mockup */}
          <div className="projects-header-wrapper" style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '3rem'
          }}>
            
            {/* Center titles */}
            <div style={{ textAlign: 'center', maxWidth: '820px' }}>
              
              {/* Badge: TRIVANDRUM GLASS • FEATURED CLIENT PORTFOLIO */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.4rem 1.4rem',
                borderRadius: '9999px',
                backgroundColor: '#EFF6FF',
                border: '1px solid #DBEAFE',
                color: '#2563EB',
                fontSize: '0.75rem',
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '0.85rem',
                boxShadow: '0 1px 3px rgba(37, 99, 235, 0.08)'
              }}>
                TRIVANDRUM GLASS • FEATURED CLIENT PORTFOLIO
              </div>

              {/* Title: OUR COMPLETED PROJECTS */}
              <h1 style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                color: '#0F172A',
                lineHeight: 1.15,
                margin: '0 0 0.85rem 0'
              }}>
                OUR <span style={{ color: '#2563EB' }}>COMPLETED PROJECTS</span>
              </h1>

              {/* Subtitle */}
              <p style={{
                color: '#475569',
                fontSize: 'clamp(0.95rem, 1.8vw, 1.15rem)',
                fontWeight: 500,
                lineHeight: 1.65,
                maxWidth: '780px',
                margin: '0 auto 1.15rem auto'
              }}>
                Explore our architectural glass installations executed for prestigious corporate headquarters, retail brands, resorts, hospitals, and luxury residences.
              </p>

              {/* Centered blue accent line */}
              <div style={{
                width: '44px',
                height: '3.5px',
                backgroundColor: '#2563EB',
                borderRadius: '9999px',
                margin: '0 auto'
              }} />

            </div>

            {/* Top-Right "View All Projects →" Button */}
            <div className="view-all-btn-desktop" style={{
              position: 'absolute',
              right: 0,
              top: '50%',
              transform: 'translateY(-50%)'
            }}>
              <button
                onClick={() => setShowAll(!showAll)}
                style={{
                  backgroundColor: '#2563EB',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  padding: '0.65rem 1.35rem',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)',
                  transition: 'all 0.25s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#1D4ED8';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(37, 99, 235, 0.45)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#2563EB';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 14px rgba(37, 99, 235, 0.35)';
                }}
              >
                <span>{showAll ? 'Show Featured (8)' : 'View All Projects'}</span>
                <ArrowRight size={15} />
              </button>
            </div>

          </div>

          {/* 8 Featured Projects Grid (4 columns × 2 rows) */}
          <div className="projects-mockup-grid">
            {displayedProjects.map((p) => {
              return (
                <div
                  key={p.id}
                  className="project-showcase-card"
                  onClick={() => {
                    if (p.galleryLink) {
                      window.location.href = p.galleryLink;
                    } else {
                      setSelectedProject(p);
                    }
                  }}
                >
                  {/* Full-bleed background image */}
                  <img
                    src={p.image}
                    alt={p.name}
                    className="project-card-img"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                  />

                  {/* Gradient Overlay from bottom to top */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(3, 15, 38, 0.2) 0%, rgba(3, 15, 38, 0.05) 25%, rgba(3, 16, 44, 0.6) 55%, rgba(2, 10, 30, 0.95) 86%, #020a1e 100%)',
                    pointerEvents: 'none'
                  }} />

                  {/* Bottom Content Area */}
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: 2,
                    padding: '1.25rem 1.25rem 1.35rem 1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem'
                  }}>
                    
                    {/* Title Row with Circle Arrow */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <h3 style={{
                        fontSize: '1.25rem',
                        fontWeight: 900,
                        color: '#FFFFFF',
                        textTransform: 'uppercase',
                        letterSpacing: '0.02em',
                        margin: 0,
                        lineHeight: 1.2
                      }}>
                        {p.name}
                      </h3>
                      
                      <div
                        className="circle-arrow-btn"
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          border: '1px solid rgba(255, 255, 255, 0.45)',
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(6px)',
                          WebkitBackdropFilter: 'blur(6px)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#FFFFFF',
                          flexShrink: 0,
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <ArrowRight size={14} />
                      </div>
                    </div>

                    {/* Subtitle / Description line */}
                    <p style={{
                      fontSize: '0.82rem',
                      color: '#E2E8F0',
                      fontWeight: 500,
                      margin: 0,
                      lineHeight: 1.35,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {p.subtitle}
                    </p>

                    {/* Metadata: Location | Scope */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.75rem',
                      color: '#94A3B8',
                      margin: '0.05rem 0 0.35rem 0'
                    }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <MapPin size={12} style={{ color: '#60A5FA' }} />
                        <span>{p.location}</span>
                      </span>
                      <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>|</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Building size={12} style={{ color: '#60A5FA' }} />
                        <span>{p.scope}</span>
                      </span>
                    </div>

                    {/* Action Button */}
                    <div>
                      {p.galleryLink ? (
                        <Link
                          to={p.galleryLink}
                          onClick={(e) => e.stopPropagation()}
                          className="card-action-btn"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.45rem',
                            padding: '0.55rem 1.15rem',
                            borderRadius: '9999px',
                            fontWeight: 700,
                            fontSize: '0.82rem',
                            textDecoration: 'none',
                            transition: 'all 0.25s ease',
                            ...(p.buttonTheme === 'white'
                              ? {
                                  backgroundColor: '#FFFFFF',
                                  color: '#1D4ED8',
                                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
                                }
                              : {
                                  backgroundColor: '#2563EB',
                                  color: '#FFFFFF',
                                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.35)'
                                })
                          }}
                        >
                          <span>{p.buttonText}</span>
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(p);
                          }}
                          className="card-action-btn"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.45rem',
                            padding: '0.55rem 1.15rem',
                            borderRadius: '9999px',
                            fontWeight: 700,
                            fontSize: '0.82rem',
                            border: 'none',
                            cursor: 'pointer',
                            backgroundColor: '#2563EB',
                            color: '#FFFFFF',
                            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.35)',
                            transition: 'all 0.25s ease'
                          }}
                        >
                          <span>{p.buttonText}</span>
                        </button>
                      )}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Project Quick-Preview Modal */}
      {selectedProject && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(2, 6, 23, 0.8)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem'
          }}
          onClick={() => setSelectedProject(null)}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              maxWidth: '680px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image Header */}
            <div style={{ position: 'relative', height: '260px', width: '100%' }}>
              <img
                src={selectedProject.image}
                alt={selectedProject.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(2, 6, 23, 0.2) 0%, rgba(2, 6, 23, 0.7) 100%)'
              }} />

              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(15, 23, 42, 0.75)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'background 0.2s ease'
                }}
              >
                <X size={18} />
              </button>

              {/* Header Title over image */}
              <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.5rem', right: '1.5rem' }}>
                <span style={{
                  display: 'inline-block',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  backgroundColor: '#2563EB',
                  color: '#FFFFFF',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '0.5rem'
                }}>
                  {selectedProject.category}
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#FFFFFF', margin: 0, textTransform: 'uppercase' }}>
                  {selectedProject.name}
                </h2>
              </div>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                {selectedProject.description}
              </p>

              {/* Specifications Chips */}
              <div>
                <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.65rem' }}>
                  Architectural Glazing Specifications:
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.5rem' }}>
                  {selectedProject.specs.map((spec, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: '#334155' }}>
                      <CheckCircle2 size={15} style={{ color: '#2563EB', flexShrink: 0 }} />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #E2E8F0' }}>
                <Link
                  to="/contact"
                  style={{
                    flex: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    backgroundColor: '#2563EB',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    padding: '0.75rem 1.25rem',
                    borderRadius: '9999px',
                    textDecoration: 'none',
                    textAlign: 'center'
                  }}
                  onClick={() => setSelectedProject(null)}
                >
                  <Phone size={15} />
                  <span>Request Glazing Consultation</span>
                </Link>
                <button
                  onClick={() => setSelectedProject(null)}
                  style={{
                    padding: '0.75rem 1.25rem',
                    borderRadius: '9999px',
                    border: '1px solid #CBD5E1',
                    backgroundColor: '#F8FAFC',
                    color: '#475569',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    cursor: 'pointer'
                  }}
                >
                  Close
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
