import React from 'react';
import { FaUser, FaArrowUp, FaMedal } from 'react-icons/fa';

const featureStyles = {
  section: {
    padding: '4rem 1.5rem',
    backgroundColor: '#ffffff',
    fontFamily: "'Inter', sans-serif",
  },
  container: {
    maxWidth: '80rem',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '1rem',
    padding: '2rem',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 20px rgba(13, 27, 42, 0.08)',
  },
  cardHover: {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 30px rgba(13, 27, 42, 0.15)',
  },
  iconContainer: {
    width: '4rem',
    height: '4rem',
    borderRadius: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1.5rem',
  },
  peach: { backgroundColor: '#FFDAB9' },
  green: { backgroundColor: '#C8E6C9' },
  gray: { backgroundColor: '#E0E0E0' },
  title: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#0D1B2A',
    marginBottom: '1rem',
  },
  description: {
    color: '#6B7280',
    marginBottom: '1.5rem',
    lineHeight: '1.6',
  },
  button: {
    width: '100%',
    padding: '0.75rem',
    backgroundColor: 'transparent',
    color: '#FF8C42',
    border: '2px solid #FF8C42',
    borderRadius: '0.5rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  buttonHover: {
    backgroundColor: '#FF8C42',
    color: '#ffffff',
  },
};

const features = [
  {
    icon: FaUser,
    title: "Build your X.Profile",
    description: "Create your athletic identity with stats, achievements, and tournament history.",
    bgColor: featureStyles.peach,
  },
  {
    icon: FaArrowUp,
    title: "Get Ranked",
    description: "Climb the leaderboards with X.Rank and showcase your performance across tournaments.",
    bgColor: featureStyles.green,
  },
  {
    icon: FaMedal,
    title: "Get Sponsored",
    description: "Connect with brands through X.Sponsor and turn your passion into a career.",
    bgColor: featureStyles.gray,
  },
];

const FeatureCards: React.FC = () => {
  const [hoveredCard, setHoveredCard] = React.useState<number | null>(null);

  return (
    <section style={featureStyles.section}>
      <div style={featureStyles.container}>
        <div style={featureStyles.grid}>
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                style={{
                  ...featureStyles.card,
                  ...(hoveredCard === index ? featureStyles.cardHover : {}),
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div style={{ ...featureStyles.iconContainer, ...feature.bgColor }}>
                  <IconComponent style={{ width: '2rem', height: '2rem', color: '#0D1B2A' }} />
                </div>
                <h3 style={featureStyles.title}>{feature.title}</h3>
                <p style={featureStyles.description}>{feature.description}</p>
                <button style={featureStyles.button}>
                  Create My Profile
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;