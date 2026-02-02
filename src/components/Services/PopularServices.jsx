import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FaCut, 
  FaPaintBrush, 
  FaSpa, 
  FaFemale, 
  FaEye, 
  FaHandSparkles,
  FaArrowRight,
  FaStar
} from 'react-icons/fa';

const ServicesContainer = styled.section`
  background: var(--light-beige);
  padding: 100px 0;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 50px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
`;

const ServiceCard = styled(motion.div)`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
  height: 100%;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
`;

const ServiceImage = styled.div`
  height: 200px;
  background: ${props => `url(${props.bgImage})`};
  background-size: cover;
  background-position: center;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.3));
  }
`;

const ServiceContent = styled.div`
  padding: 30px;
`;

const ServiceIcon = styled.div`
  width: 60px;
  height: 60px;
  background: var(--light-gold);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  color: var(--primary-gold);
  font-size: 24px;
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  color: var(--dark-brown);
  margin-bottom: 15px;
`;

const ServiceDescription = styled.p`
  color: var(--text-light);
  margin-bottom: 20px;
  line-height: 1.6;
`;

const ServicePrice = styled.div`
  color: var(--primary-gold);
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 20px;
  
  span {
    font-size: 0.9rem;
    color: var(--text-light);
    font-weight: 400;
  }
`;

const ServiceButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--primary-gold);
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
  
  &:hover {
    gap: 12px;
    color: var(--secondary-gold);
  }
`;

const ServiceBadge = styled.span`
  position: absolute;
  top: 15px;
  right: 15px;
  background: var(--primary-gold);
  color: white;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 5px;
`;

const CTAWrapper = styled.div`
  text-align: center;
  margin-top: 60px;
`;

// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut"
    }
  })
};

// Sample services data
const servicesData = [
  {
    id: 1,
    title: "Luxury Hair Styling",
    description: "Professional haircuts, coloring, and styling by our expert stylists. Transform your look with our premium hair services.",
    price: "$65+",
    duration: "1-3 hours",
    icon: <FaCut />,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    popular: true
  },
  {
    id: 2,
    title: "Nail Art & Care",
    description: "Manicure, pedicure, and creative nail art designs. Perfectly groomed nails with the latest trends.",
    price: "$45+",
    duration: "1-2 hours",
    icon: <FaPaintBrush />,
    image: "https://images.unsplash.com/photo-1607779099151-3a4593f7acd5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    popular: true
  },
  {
    id: 3,
    title: "Relaxing Spa Treatments",
    description: "Rejuvenating facials and body treatments. Experience ultimate relaxation with our spa services.",
    price: "$85+",
    duration: "1.5-3 hours",
    icon: <FaSpa />,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    popular: false
  },
  {
    id: 4,
    title: "Professional Makeup",
    description: "Makeup application for any occasion. From natural looks to glamorous transformations.",
    price: "$75+",
    duration: "1-2 hours",
    icon: <FaFemale />,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    popular: true
  },
  {
    id: 5,
    title: "Eyebrow Shaping",
    description: "Precision eyebrow shaping and tinting. Frame your face with perfectly shaped brows.",
    price: "$35+",
    duration: "30-45 mins",
    icon: <FaEye />,
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    popular: false
  },
  {
    id: 6,
    title: "Waxing Services",
    description: "Professional waxing for smooth, hair-free skin. Quick and comfortable treatments.",
    price: "$25+",
    duration: "15-60 mins",
    icon: <FaHandSparkles />,
    image: "https://images.unsplash.com/photo-1596703923338-48f1c07e4f2e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    popular: false
  }
];

function PopularServices() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredServices = servicesData.filter(service => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'popular') return service.popular;
    return true;
  });

  return (
    <ServicesContainer className="container">
      <div className="section-title">
        <h2>Our Popular Services</h2>
        <p>Discover our most requested beauty treatments and services</p>
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '20px', 
        marginBottom: '40px',
        flexWrap: 'wrap' 
      }}>
        <button
          onClick={() => setSelectedCategory('all')}
          style={{
            background: selectedCategory === 'all' ? 'var(--primary-gold)' : 'white',
            color: selectedCategory === 'all' ? 'white' : 'var(--dark-brown)',
            padding: '10px 25px',
            border: selectedCategory === 'all' ? 'none' : '2px solid var(--primary-gold)',
            borderRadius: '25px',
            cursor: 'pointer',
            fontWeight: '600',
            transition: 'var(--transition)'
          }}
        >
          All Services
        </button>
        <button
          onClick={() => setSelectedCategory('popular')}
          style={{
            background: selectedCategory === 'popular' ? 'var(--primary-gold)' : 'white',
            color: selectedCategory === 'popular' ? 'white' : 'var(--dark-brown)',
            padding: '10px 25px',
            border: selectedCategory === 'popular' ? 'none' : '2px solid var(--primary-gold)',
            borderRadius: '25px',
            cursor: 'pointer',
            fontWeight: '600',
            transition: 'var(--transition)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <FaStar /> Most Popular
        </button>
      </div>

      <ServicesGrid>
        {filteredServices.map((service, index) => (
          <ServiceCard
            key={service.id}
            custom={index}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
          >
            <ServiceImage bgImage={service.image}>
              {service.popular && (
                <ServiceBadge>
                  <FaStar /> Popular
                </ServiceBadge>
              )}
            </ServiceImage>
            <ServiceContent>
              <ServiceIcon>{service.icon}</ServiceIcon>
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServiceDescription>{service.description}</ServiceDescription>
              <ServicePrice>
                From {service.price} <span>• {service.duration}</span>
              </ServicePrice>
              <ServiceButton to={`/services/${service.id}`}>
                Learn More <FaArrowRight />
              </ServiceButton>
            </ServiceContent>
          </ServiceCard>
        ))}
      </ServicesGrid>

      <CTAWrapper>
        <Link to="/services" className="btn-primary" style={{ fontSize: '18px', padding: '16px 40px' }}>
          View All Services
        </Link>
      </CTAWrapper>
    </ServicesContainer>
  );
}

export default PopularServices;