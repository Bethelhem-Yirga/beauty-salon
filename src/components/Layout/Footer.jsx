import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { 
  FaFacebook, 
  FaInstagram, 
  FaTwitter, 
  FaYoutube,
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope,
  FaClock
} from 'react-icons/fa';

const FooterContainer = styled.footer`
  background: var(--dark-brown);
  color: white;
  padding-top: 80px;
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  margin-bottom: 60px;
`;

const FooterSection = styled.div`
  h3 {
    color: var(--primary-gold);
    font-size: 1.3rem;
    margin-bottom: 25px;
    position: relative;
    padding-bottom: 15px;
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 50px;
      height: 2px;
      background: var(--primary-gold);
    }
  }
`;

const FooterLogo = styled(Link)`
  font-size: 28px;
  font-weight: 700;
  color: var(--primary-gold);
  text-decoration: none;
  margin-bottom: 20px;
  display: block;
  
  span {
    color: white;
  }
`;

const FooterDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.8;
  margin-bottom: 25px;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 15px;
  
  a {
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    text-decoration: none;
    transition: var(--transition);
    
    &:hover {
      background: var(--primary-gold);
      transform: translateY(-3px);
    }
  }
`;

const FooterLinks = styled.ul`
  list-style: none;
  
  li {
    margin-bottom: 12px;
  }
  
  a {
    color: rgba(255, 255, 255, 0.7);
    text-decoration: none;
    transition: var(--transition);
    
    &:hover {
      color: var(--primary-gold);
      padding-left: 5px;
    }
  }
`;

const ContactInfo = styled.div`
  margin-bottom: 20px;
  display: flex;
  align-items: flex-start;
  gap: 15px;
  color: rgba(255, 255, 255, 0.7);
  
  svg {
    color: var(--primary-gold);
    margin-top: 5px;
  }
  
  p {
    margin: 0;
    line-height: 1.6;
  }
`;

const HoursList = styled.div`
  color: rgba(255, 255, 255, 0.7);
  
  div {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    padding-bottom: 10px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
`;

const NewsletterForm = styled.form`
  display: flex;
  margin-top: 20px;
  
  input {
    flex: 1;
    padding: 12px 15px;
    border: none;
    border-radius: 5px 0 0 5px;
    font-family: inherit;
    
    &:focus {
      outline: none;
    }
  }
  
  button {
    background: var(--primary-gold);
    color: white;
    border: none;
    padding: 0 20px;
    border-radius: 0 5px 5px 0;
    cursor: pointer;
    transition: var(--transition);
    
    &:hover {
      background: var(--secondary-gold);
    }
  }
`;

const Copyright = styled.div`
  background: rgba(0, 0, 0, 0.2);
  padding: 25px 0;
  text-align: center;
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.9rem;
`;

function Footer() {
  const handleNewsletter = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
  };

  return (
    <FooterContainer>
      <div className="container">
        <FooterContent>
          <FooterSection>
            <FooterLogo to="/">
              <span>Glow</span>Beauty
            </FooterLogo>
            <FooterDescription>
              Luxury beauty salon offering premium services since 2010. 
              Our expert team is dedicated to enhancing your natural beauty.
            </FooterDescription>
            <SocialLinks>
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaYoutube /></a>
            </SocialLinks>
          </FooterSection>

          <FooterSection>
            <h3>Quick Links</h3>
            <FooterLinks>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/team">Our Team</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </FooterLinks>
          </FooterSection>

          <FooterSection>
            <h3>Contact Info</h3>
            <ContactInfo>
              <FaMapMarkerAlt />
              <p>123 Beauty Street,<br />New York, NY 10001</p>
            </ContactInfo>
            <ContactInfo>
              <FaPhone />
              <p>(123) 456-7890<br />(123) 456-7891</p>
            </ContactInfo>
            <ContactInfo>
              <FaEnvelope />
              <p>info@glowbeauty.com<br />bookings@glowbeauty.com</p>
            </ContactInfo>
          </FooterSection>

          <FooterSection>
            <h3>Business Hours</h3>
            <HoursList>
              <div>
                <span>Monday - Friday</span>
                <span>9:00 AM - 8:00 PM</span>
              </div>
              <div>
                <span>Saturday</span>
                <span>9:00 AM - 6:00 PM</span>
              </div>
              <div>
                <span>Sunday</span>
                <span>10:00 AM - 4:00 PM</span>
              </div>
            </HoursList>
            
            <h3 style={{ marginTop: '30px' }}>Newsletter</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '15px' }}>
              Subscribe for beauty tips & exclusive offers
            </p>
            <NewsletterForm onSubmit={handleNewsletter}>
              <input type="email" placeholder="Your email address" required />
              <button type="submit">Subscribe</button>
            </NewsletterForm>
          </FooterSection>
        </FooterContent>
      </div>

      <Copyright>
        <div className="container">
          &copy; {new Date().getFullYear()} GlowBeauty Salon. All rights reserved. | 
          Designed with ❤️ for beauty lovers
        </div>
      </Copyright>
    </FooterContainer>
  );
}

export default Footer;