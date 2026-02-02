// src/pages/Gallery.jsx
import React from 'react';
import styled from 'styled-components';

const GalleryContainer = styled.div`
  padding: 100px 0;
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 50px;
`;

const GalleryImage = styled.div`
  height: 300px;
  background: ${props => `url(${props.bg})`};
  background-size: cover;
  background-position: center;
  border-radius: 10px;
  transition: transform 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: scale(1.05);
  }
`;

function Gallery() {
  const images = [
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1607779099151-3a4593f7acd5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1596703923338-48f1c07e4f2e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
  ];

  return (
    <GalleryContainer className="container">
      <h1 style={{ textAlign: 'center', fontSize: '3rem', marginBottom: '20px', color: 'var(--dark-brown)' }}>
        Our Gallery
      </h1>
      <p style={{ textAlign: 'center', fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '50px' }}>
        See our amazing transformations and beautiful results
      </p>
      
      <GalleryGrid>
        {images.map((img, index) => (
          <GalleryImage key={index} bg={img} />
        ))}
      </GalleryGrid>
    </GalleryContainer>
  );
}

export default Gallery;