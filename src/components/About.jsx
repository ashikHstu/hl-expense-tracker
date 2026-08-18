import React from 'react';
import { Mail, MapPin, Award, Heart, ShieldCheck, Sparkles, Send } from 'lucide-react';
import { Facebook } from './icons';

export default function About() {
  return (
    <div style={styles.container} className="animate-fade-in">
      {/* Brand Hero */}
      <div style={styles.brandHero} className="card">
        <div style={styles.brandingSquare}>
          <span style={styles.brandLetter}>H</span>
          <span style={styles.brandLetterGold}>L</span>
        </div>
        <div style={styles.heroText}>
          <h1 style={styles.title}>HOSNE-LIL</h1>
          <p style={styles.tagline}>Redefining Fashion & Elegance Since 2026</p>
          <div style={styles.separator}></div>
          <p style={styles.description}>
            Hosne-Lil is a premier online boutique catering to individuals who appreciate fine craftsmanship, exceptional fabrics, and timeless style. From royal traditional sarees like Jamdani to contemporary, fashionable kurtis and elegant menswear, we curate only the best items to brighten up your celebrations and everyday styling.
          </p>
        </div>
      </div>

      {/* Core Brand Value Columns */}
      <div style={styles.grid}>
        <div className="card" style={styles.valueCard}>
          <div style={styles.iconBg}>
            <Award size={20} color="var(--color-gold)" />
          </div>
          <h3 style={styles.cardTitle}>Premium Quality</h3>
          <p style={styles.cardText}>
            We meticulously check each fabric, stitch, and design element. When you purchase from Hosne-Lil, you receive nothing short of outstanding craftsmanship.
          </p>
        </div>

        <div className="card" style={styles.valueCard}>
          <div style={styles.iconBg}>
            <Heart size={20} color="var(--color-gold)" />
          </div>
          <h3 style={styles.cardTitle}>Artisanal Pride</h3>
          <p style={styles.cardText}>
            We support local weavers and craftsmen across Bangladesh, helping preserve our rich heritage while delivering it to your doorstep. We have different products including watches, shoes etc.
          </p>
        </div>

        <div className="card" style={styles.valueCard}>
          <div style={styles.iconBg}>
            <ShieldCheck size={20} color="var(--color-gold)" />
          </div>
          <h3 style={styles.cardTitle}>Absolute Trust</h3>
          <p style={styles.cardText}>
            Our transparent pricing code structure and flexible sizing checkups ensure you experience a reliable, professional, and pleasant shopping journey.
          </p>
        </div>
      </div>

      {/* Contact information cards */}
      <h2 style={styles.sectionHeader}>Connect With Us</h2>
      <div style={styles.contactGrid}>
        
        {/* Email card */}
        <a href="mailto:hosnelil.bd@gmail.com" style={styles.contactCard} className="card contact-card-hover">
          <div style={styles.contactHeader}>
            <div style={{ ...styles.contactIconBg, backgroundColor: 'rgba(59, 130, 246, 0.1)' }}>
              <Mail size={22} color="#3b82f6" />
            </div>
            <span style={styles.contactLabel}>Email Address</span>
          </div>
          <div style={styles.contactInfoRow}>
            <p style={styles.contactValue}>hosnelil.bd@gmail.com</p>
            <Send size={16} style={styles.sendIcon} />
          </div>
          <span style={styles.contactSubtext}>Send us inquiries or orders directly</span>
        </a>

        {/* Facebook card */}
        <a 
          href="https://www.facebook.com/hosnelil.bd" 
          target="_blank" 
          rel="noopener noreferrer" 
          style={styles.contactCard} 
          className="card contact-card-hover"
        >
          <div style={styles.contactHeader}>
            <div style={{ ...styles.contactIconBg, backgroundColor: 'rgba(24, 119, 242, 0.1)' }}>
              <Facebook size={22} color="#1877f2" />
            </div>
            <span style={styles.contactLabel}>Facebook Page</span>
          </div>
          <div style={styles.contactInfoRow}>
            <p style={styles.contactValue}>facebook.com/hosnelil.bd</p>
            <Send size={16} style={styles.sendIcon} />
          </div>
          <span style={styles.contactSubtext}>Browse our collection & inbox us</span>
        </a>

        {/* Location card */}
        <div style={styles.contactCard} className="card">
          <div style={styles.contactHeader}>
            <div style={{ ...styles.contactIconBg, backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
              <MapPin size={22} color="var(--color-success)" />
            </div>
            <span style={styles.contactLabel}>Store Location</span>
          </div>
          <div style={styles.contactInfoRow}>
            <p style={styles.contactValue}>186/1, Nahar Bhaban, Dewanpara koborsthan road, Vashantek, Dhaka-1206, Bangladesh</p>
          </div>
          <span style={styles.contactSubtext}>Online hub operations & logistics</span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
  },
  brandHero: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    alignItems: 'center',
    padding: '3rem 2rem',
    background: 'linear-gradient(135deg, var(--bg-secondary) 0%, rgba(197, 168, 128, 0.03) 100%)',
    border: '1px solid rgba(197, 168, 128, 0.12)',
  },
  brandingSquare: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '120px',
    height: '120px',
    borderRadius: '24px',
    border: '2px solid var(--color-gold)',
    background: 'radial-gradient(circle, rgba(197, 168, 128, 0.05) 0%, rgba(10, 11, 13, 0) 70%)',
    fontWeight: '800',
    fontSize: '3.5rem',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
    flexShrink: 0,
  },
  brandLetter: {
    color: '#ffffff',
  },
  brandLetterGold: {
    color: 'var(--color-gold)',
  },
  heroText: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  title: {
    fontSize: '2.25rem',
    fontWeight: '700',
    letterSpacing: '0.08em',
    color: '#ffffff',
  },
  tagline: {
    fontSize: '0.9rem',
    color: 'var(--color-gold)',
    fontWeight: '600',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    marginTop: '0.25rem',
  },
  separator: {
    width: '60px',
    height: '2px',
    backgroundColor: 'var(--color-gold)',
    margin: '1.25rem 0',
    opacity: 0.7,
  },
  description: {
    color: 'var(--text-secondary)',
    lineHeight: '1.75',
    fontSize: '1rem',
    maxWidth: '750px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
  },
  valueCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    padding: '1.75rem',
    backgroundColor: 'rgba(18, 20, 28, 0.4)',
  },
  iconBg: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '38px',
    height: '38px',
    borderRadius: '8px',
    backgroundColor: 'var(--color-gold-glow)',
    border: '1px solid rgba(197, 168, 128, 0.15)',
    marginBottom: '0.25rem',
  },
  cardTitle: {
    fontSize: '1.1rem',
    color: '#ffffff',
  },
  cardText: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    lineHeight: '1.6',
  },
  sectionHeader: {
    fontSize: '1.35rem',
    color: '#ffffff',
    marginBottom: '-1.5rem',
  },
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
  },
  contactCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    padding: '1.5rem',
    textDecoration: 'none',
    color: 'inherit',
    transition: 'var(--transition)',
  },
  contactHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  contactIconBg: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '36px',
    height: '36px',
    borderRadius: '8px',
  },
  contactLabel: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    fontWeight: '550',
  },
  contactInfoRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.5rem',
  },
  contactValue: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#ffffff',
    wordBreak: 'break-all',
  },
  sendIcon: {
    color: 'var(--text-muted)',
    transition: 'var(--transition)',
  },
  contactSubtext: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    marginTop: 'auto',
  },
};

// Add raw CSS for responsive media query triggers
const aboutStyleTag = document.createElement('style');
aboutStyleTag.innerHTML += `
  @media (min-width: 768px) {
    div[style*="brandHero"] {
      flex-direction: row !important;
      text-align: left !important;
      padding: 3.5rem 3rem !important;
    }
    div[style*="heroText"] {
      align-items: flex-start !important;
      text-align: left !important;
    }
    div[style*="separator"] {
      margin-left: 0 !important;
    }
  }

  .contact-card-hover:hover {
    border-color: var(--color-gold) !important;
    transform: translateY(-3px) !important;
  }
  .contact-card-hover:hover svg[style*="sendIcon"] {
    color: var(--color-gold) !important;
    transform: translate(2px, -2px);
  }
`;
document.head.appendChild(aboutStyleTag);
