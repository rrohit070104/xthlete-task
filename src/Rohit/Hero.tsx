import React from 'react';

const heroStyles = {
  section: {
    padding: '5rem 1.5rem',
    textAlign: 'center' as const,
    backgroundColor: '#ffffff',
    fontFamily: "'Inter', sans-serif",
  },
  container: {
    maxWidth: '80rem',
    margin: '0 auto',
  },
  title: {
    fontSize: 'clamp(3rem, 5vw, 4rem)',
    fontWeight: 'bold',
    color: '#0D1B2A',
    marginBottom: '1.5rem',
    lineHeight: '1.2',
  },
  subtitle: {
    fontSize: 'clamp(1.25rem, 3vw, 1.5rem)',
    color: '#6B7280',
    maxWidth: '50rem',
    margin: '0 auto',
  },
};

const Hero: React.FC = () => {
  return (
    <section style={heroStyles.section}>
      <div style={heroStyles.container}>
        <h1 style={heroStyles.title}>
          A Player Journey That Builds Your Future
        </h1>
        <p style={heroStyles.subtitle}>
          More than just tournaments — we're building your athletic career
        </p>
      </div>
    </section>
  );
};

export default Hero;