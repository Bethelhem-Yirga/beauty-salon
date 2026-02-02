// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero/Hero';
import PopularServices from '../components/Services/PopularServices';
import styled from 'styled-components';

const HomePageContainer = styled.div`
  overflow: hidden;
`;

const CTASection = styled.section`
  background: linear-gradient(135deg, var(--dark-brown), #1a0f0a);
  color: white;
  text-align: center;
  padding: 100px 0;
  
  h2 {
    font-size: 2.5rem;
    margin-bottom: 20px;
    color: white;
  }
  
  p {
    font-size: 1.2rem;
    margin-bottom: 40px;
    max-width: 700px;
    margin: 0 auto 40px;
    color: rgba(255, 255, 255, 0.9);
  }
`;

function Home() {
  return (
    <HomePageContainer>
      <Hero />
      <PopularServices />
      
      <CTASection>
        <div className="container">
          <h2>Ready for Your Beauty Transformation?</h2>
          <p>
            Book your appointment today and experience luxury beauty treatments
            performed by our expert stylists in a relaxing environment.
          </p>
          <a href="/booking" className="btn-primary" style={{ 
            fontSize: '18px', 
            padding: '16px 45px',
            background: 'var(--primary-gold)'
          }}>
            Book Now
          </a>
        </div>
      </CTASection>
    </HomePageContainer>
  );
}

export default Home;