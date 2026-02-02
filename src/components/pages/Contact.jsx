// src/pages/Contact.jsx
import React from 'react';
import styled from 'styled-components';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const ContactContainer = styled.div`
  padding: 100px 0;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  margin-top: 50px;
`;

const ContactInfo = styled.div`
  background: white;
  padding: 40px;
  border-radius: 15px;
  box-shadow: var(--shadow);
`;

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 30px;
  
  svg {
    color: var(--primary-gold);
    font-size: 24px;
    margin-top: 5px;
  }
`;

const ContactForm = styled.form`
  background: white;
  padding: 40px;
  border-radius: 15px;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-family: inherit;
  font-size: 16px;
  
  &:focus {
    outline: none;
    border-color: var(--primary-gold);
  }
`;

const TextArea = styled.textarea`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-family: inherit;
  font-size: 16px;
  min-height: 150px;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: var(--primary-gold);
  }
`;

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully! We will contact you soon.');
  };

  return (
    <ContactContainer className="container">
      <h1 style={{ textAlign: 'center', fontSize: '3rem', marginBottom: '20px', color: 'var(--dark-brown)' }}>
        Contact Us
      </h1>
      <p style={{ textAlign: 'center', fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '50px' }}>
        Get in touch with us for appointments and inquiries
      </p>
      
      <ContactGrid>
        <ContactInfo>
          <h3 style={{ marginBottom: '30px', color: 'var(--dark-brown)' }}>Contact Information</h3>
          
          <InfoItem>
            <FaMapMarkerAlt />
            <div>
              <h4 style={{ marginBottom: '5px', color: 'var(--dark-brown)' }}>Address</h4>
              <p style={{ color: 'var(--text-light)' }}>123 Beauty Street<br />New York, NY 10001</p>
            </div>
          </InfoItem>
          
          <InfoItem>
            <FaPhone />
            <div>
              <h4 style={{ marginBottom: '5px', color: 'var(--dark-brown)' }}>Phone</h4>
              <p style={{ color: 'var(--text-light)' }}>(123) 456-7890<br />(123) 456-7891</p>
            </div>
          </InfoItem>
          
          <InfoItem>
            <FaEnvelope />
            <div>
              <h4 style={{ marginBottom: '5px', color: 'var(--dark-brown)' }}>Email</h4>
              <p style={{ color: 'var(--text-light)' }}>info@glowbeauty.com<br />bookings@glowbeauty.com</p>
            </div>
          </InfoItem>
          
          <InfoItem>
            <FaClock />
            <div>
              <h4 style={{ marginBottom: '5px', color: 'var(--dark-brown)' }}>Hours</h4>
              <p style={{ color: 'var(--text-light)' }}>Mon-Fri: 9AM - 8PM<br />Sat: 9AM - 6PM<br />Sun: 10AM - 4PM</p>
            </div>
          </InfoItem>
        </ContactInfo>
        
        <ContactForm onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: '20px', color: 'var(--dark-brown)' }}>Send us a Message</h3>
          <Input type="text" placeholder="Your Name" required />
          <Input type="email" placeholder="Email Address" required />
          <Input type="tel" placeholder="Phone Number" />
          <TextArea placeholder="Your Message" required />
          <button type="submit" className="btn-primary" style={{ padding: '15px' }}>
            Send Message
          </button>
        </ContactForm>
      </ContactGrid>
    </ContactContainer>
  );
}

export default Contact;