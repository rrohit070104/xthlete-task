import React from 'react';

const AboutSection: React.FC = () => {
  const [isReadHover, setIsReadHover] = React.useState(false);

  const styles = {
    section: {
      padding: '5rem 1.5rem',
      backgroundColor: '#ffffff',
      fontFamily: "'Inter', sans-serif",
    } as React.CSSProperties,
    container: {
      maxWidth: '72rem',
      margin: '0 auto',
    } as React.CSSProperties,
    grid: {
      display: 'grid',
      gap: '3rem',
      alignItems: 'center',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    } as React.CSSProperties,
    collageWrap: {
      position: 'relative',
      width: '100%',
      height: '34rem',
    } as React.CSSProperties,
    imgCommon: {
      position: 'absolute' as const,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderRadius: '0.75rem',
      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)',
    },
    imgTopSmall: {
      top: 0,
      left: 0,
      width: '44%',
      height: '14rem',
      transform: 'translate(22px, -6px)',
      zIndex: 10,
      borderRadius: '0.5rem',
      backgroundImage:
        "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60')",
    } as React.CSSProperties,
    imgMiddleLarge: {
      top: '8%',
      left: '44%',
      width: '56%',
      height: '24rem',
      zIndex: 8,
      boxShadow:
        '0 25px 50px -12px rgba(0,0,0,0.25), 0 10px 15px -3px rgba(0,0,0,0.1)',
      backgroundImage:
        "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=60')",
    } as React.CSSProperties,
    imgBottomLargest: {
      top: '46%',
      left: '6%',
      width: '46%',
      height: '18rem',
      transform: 'translateY(0.5rem)',
      zIndex: 3,
      backgroundImage:
        "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=60')",
    } as React.CSSProperties,
    contentCol: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      position: 'relative' as const,
    } as React.CSSProperties,
    eyebrow: {
      color: '#FF8C42',
      fontWeight: 600,
      fontSize: '0.875rem',
      letterSpacing: '0.06em',
      textTransform: 'uppercase' as const,
    } as React.CSSProperties,
    headerRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '1.25rem',
    } as React.CSSProperties,
    readBadge: {
      width: '4.5rem',
      height: '4.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '9999px',
      backgroundColor: '#ffffff',
      boxShadow:
        '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
      cursor: 'default',
      userSelect: 'none' as const,
    } as React.CSSProperties,
    heading: {
      fontSize: '2rem',
      fontWeight: 800,
      color: '#0D1B2A',
      lineHeight: 1.2,
    } as React.CSSProperties,
    body: {
      color: '#6B7280',
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '1rem',
    } as React.CSSProperties,
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.grid}>
          {/* Left - collage */}
          <div style={styles.collageWrap}>
            <div style={{ ...styles.imgCommon, ...styles.imgTopSmall }} />
            <div style={{ ...styles.imgCommon, ...styles.imgMiddleLarge }} />
            <div style={{ ...styles.imgCommon, ...styles.imgBottomLargest }} />
          </div>

          {/* Right - content */}
          <div style={styles.contentCol}>
            <p style={styles.eyebrow}>About Us</p>

            <div style={styles.headerRow}>
              <div
                style={styles.readBadge}
                onMouseEnter={() => setIsReadHover(true)}
                onMouseLeave={() => setIsReadHover(false)}
                aria-hidden
              >
                <svg viewBox="0 0 72 72" width={64} height={64} aria-hidden>
                  <defs>
                    <path id="badgePath2" d="M36 36 m -24,0 a24,24 0 1,1 48,0 a24,24 0 1,1 -48,0" />
                  </defs>
                  <g>
                    <text style={{ fontSize: 8, fill: isReadHover ? '#FF8C42' : '#0D1B2A' }}>
                      <textPath href="#badgePath2" startOffset="6%">Read More • Read More •</textPath>
                    </text>
                    <g transform="translate(36,36)">
                      <path d="M-6 0 L0 -8 L6 0" stroke={isReadHover ? '#FF8C42' : '#0D1B2A'} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </g>
                </svg>
              </div>

              <h2 style={styles.heading}>
                We Are The Best Travel Agency
              </h2>
            </div>

            <div style={styles.body}>
              <p>
                With years of experience in curating exceptional travel experiences, we pride ourselves on
                delivering unforgettable journeys tailored to your preferences. From breathtaking mountain
                retreats to pristine beach getaways, we handle every detail with precision and care.
              </p>
              <p>
                Our dedicated team of travel experts works tirelessly to ensure that your adventure is
                seamless from start to finish. We believe that travel is not just about the destination,
                but about creating memories that last a lifetime.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
