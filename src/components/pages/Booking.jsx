// src/pages/Booking.jsx
import React from 'react';
import styled from 'styled-components';

const BookingContainer = styled.div`
  padding: 100px 0;
  min-height: 80vh;
  display: flex;
  align-items: center;
`;

const BookingForm = styled.div`
  max-width: 600px;
  margin: 0 auto;
  background: white;
  padding: 40px;
  border-radius: 15px;
  box-shadow: var(--shadow);
`;

function Booking() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Appointment booked successfully! We will contact you shortly.');
  };

  return (
    <BookingContainer className="container">
      <BookingForm>
        <h2 style={{ textAlign: 'center', marginBottom: '30px', color: 'var(--dark-brown)' }}>
          Book Your Appointment
        </h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <input 
            type="text" 
            placeholder="Your Full Name" 
            required
            style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' }}
          />
          <input 
            type="email" 
            placeholder="Email Address" 
            required
            style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' }}
          />
          <input 
            type="tel" 
            placeholder="Phone Number" 
            required
            style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' }}
          />
          <select style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' }}>
            <option value="">Select Service</option>
            <option value="hair">Hair Styling</option>
            <option value="nails">Nail Care</option>
            <option value="makeup">Makeup</option>
            <option value="spa">Spa Treatment</option>
            <option value="eyebrow">Eyebrow Shaping</option>
            <option value="waxing">Waxing</option>
          </select>
          <input 
            type="date" 
            required
            style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' }}
          />
          <select style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' }}>
            <option value="">Select Time</option>
            <option value="9:00">9:00 AM</option>
            <option value="10:00">10:00 AM</option>
            <option value="11:00">11:00 AM</option>
            <option value="12:00">12:00 PM</option>
            <option value="13:00">1:00 PM</option>
            <option value="14:00">2:00 PM</option>
            <option value="15:00">3:00 PM</option>
            <option value="16:00">4:00 PM</option>
            <option value="17:00">5:00 PM</option>
          </select>
          <textarea 
            placeholder="Additional Notes (Optional)"
            rows="4"
            style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px', fontFamily: 'inherit' }}
          ></textarea>
          <button 
            type="submit" 
            className="btn-primary"
            style={{ width: '100%', padding: '15px', fontSize: '16px' }}
          >
            Book Appointment
          </button>
        </form>
      </BookingForm>
    </BookingContainer>
  );
}

export default Booking;