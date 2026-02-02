import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const HeroContainer = styled.section`
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
              url('https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  min-height: 100vh;
  display: flex;
  align-items: center;
  color: white;
  position: relative;
  overflow: hidden;
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
  position: relative;
  z-index: 2;
`;

const HeroTitle = styled(motion.h1)`
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 20px;
  color: var(--light-gold);
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2.8rem;
  }

  @media (max-width: 480px) {
    font-size: 2.2rem;
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-size: 1.3rem;
  margin-bottom: 40px;
  color: rgba(255, 255, 255, 0.9);
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.8;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const HeroButtons = styled(motion.div)`
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
`;

const StatsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-top: 60px;
  flex-wrap: wrap;
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--primary-gold);
  margin-bottom: 5px;
`;

const StatLabel = styled.div`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  letter-spacing: 1px;
`;

// Animation variants
const titleVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const subtitleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, delay: 0.3, ease: "easeOut" }
  }
};

const buttonVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, delay: 0.6, ease: "easeOut" }
  }
};

const statVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: 0.8 + (i * 0.1),
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

function Hero() {
  const stats = [
    { number: "10+", label: "Years Experience" },
    { number: "5K+", label: "Happy Clients" },
    { number: "50+", label: "Services" },
    { number: "15+", label: "Expert Stylists" }
  ];

  return (
    <HeroContainer>
      <HeroContent>
        <HeroTitle
          variants={titleVariants}
          initial="hidden"
          animate="visible"
        >
          Experience Luxury Beauty <br />
          <span style={{ color: 'var(--primary-gold)' }}>Redefined</span>
        </HeroTitle>
        
        <HeroSubtitle
          variants={subtitleVariants}
          initial="hidden"
          animate="visible"
        >
          Indulge in premium beauty treatments at our award-winning salon. 
          Where luxury meets expertise for your ultimate beauty transformation.
        </HeroSubtitle>
        
        <HeroButtons
          variants={buttonVariants}
          initial="hidden"
          animate="visible"
        >
          <Link to="/booking" className="btn-primary">
            Book Appointment Now
          </Link>
          <Link to="/services" className="btn-secondary">
            Explore Services
          </Link>
        </HeroButtons>
        
        <StatsContainer>
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              custom={index}
              variants={statVariants}
              initial="hidden"
              animate="visible"
            >
              <StatItem>
                <StatNumber>{stat.number}</StatNumber>
                <StatLabel>{stat.label}</StatLabel>
              </StatItem>
            </motion.div>
          ))}
        </StatsContainer>
      </HeroContent>
      
      {/* Floating elements for visual interest */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '5%',
        width: '50px',
        height: '50px',
        background: 'var(--primary-gold)',
        borderRadius: '50%',
        opacity: '0.1',
        animation: 'float 6s ease-in-out infinite'
      }}></div>
      
      <div style={{
        position: 'absolute',
        bottom: '15%',
        right: '10%',
        width: '80px',
        height: '80px',
        border: '2px solid var(--primary-gold)',
        borderRadius: '50%',
        opacity: '0.1',
        animation: 'float 8s ease-in-out infinite reverse'
      }}></div>
    </HeroContainer>
  );
}

export default Hero;