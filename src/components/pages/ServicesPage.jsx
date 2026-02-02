// src/pages/ServicesPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const ServicesPageContainer = styled.div`
  padding: 100px 0;
`;

function ServicesPage() {
  return (
    <ServicesPageContainer className="container">
      <h1 style={{ textAlign: 'center', fontSize: '3rem', marginBottom: '20px', color: 'var(--dark-brown)' }}>
        All Our Services
      </h1>
      <p style={{ textAlign: 'center', fontSize: '1.2rem', marginBottom: '50px', color: 'var(--text-light)' }}>
        Explore our complete range of beauty and wellness services
      </p>
      <div style={{ textAlign: 'center' }}>
        <Link to="/booking" className="btn-primary">
          Book a Service Now
        </Link>
      </div>
    </ServicesPageContainer>
  );
}

export default ServicesPage;