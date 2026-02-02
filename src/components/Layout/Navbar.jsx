import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaPhoneAlt } from 'react-icons/fa';
import styled from 'styled-components';

const Nav = styled.nav`
  background: white;
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 1000;
  box-shadow: var(--shadow);
  padding: 20px 0;
`;

const NavContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Logo = styled(Link)`
  font-size: 28px;
  font-weight: 700;
  color: var(--primary-gold);
  text-decoration: none;
  
  span {
    color: var(--dark-brown);
  }
`;

const NavMenu = styled.ul`
  display: flex;
  list-style: none;
  align-items: center;
  gap: 40px;

  @media (max-width: 768px) {
    position: fixed;
    top: 80px;
    left: ${({ isOpen }) => (isOpen ? '0' : '-100%')};
    width: 100%;
    height: calc(100vh - 80px);
    background: white;
    flex-direction: column;
    padding: 40px;
    transition: var(--transition);
    z-index: 999;
  }
`;

const NavItem = styled.li``;

const NavLink = styled(Link)`
  color: var(--dark-brown);
  text-decoration: none;
  font-weight: 500;
  font-size: 16px;
  transition: var(--transition);
  padding: 5px 0;
  position: relative;

  &:hover {
    color: var(--primary-gold);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--primary-gold);
    transition: var(--transition);
  }

  &:hover::after {
    width: 100%;
  }
`;

const PhoneLink = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--primary-gold);
  text-decoration: none;
  font-weight: 600;
  font-size: 16px;
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  color: var(--dark-brown);
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const BookNowButton = styled(Link)`
  background: var(--primary-gold);
  color: white;
  padding: 12px 28px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);

  &:hover {
    background: var(--secondary-gold);
    transform: translateY(-2px);
  }
`;

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Nav>
      <NavContainer>
        <Logo to="/">
          <span>Glow</span>Beauty
        </Logo>

        <MobileMenuButton onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </MobileMenuButton>

        <NavMenu isOpen={isOpen}>
          <NavItem>
            <NavLink to="/" onClick={() => setIsOpen(false)}>Home</NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/services" onClick={() => setIsOpen(false)}>Services</NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/about" onClick={() => setIsOpen(false)}>About</NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/gallery" onClick={() => setIsOpen(false)}>Gallery</NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/contact" onClick={() => setIsOpen(false)}>Contact</NavLink>
          </NavItem>
          <NavItem>
            <PhoneLink href="tel:+1234567890">
              <FaPhoneAlt /> (123) 456-7890
            </PhoneLink>
          </NavItem>
          <NavItem>
            <BookNowButton to="/booking" onClick={() => setIsOpen(false)}>
              Book Now
            </BookNowButton>
          </NavItem>
        </NavMenu>
      </NavContainer>
    </Nav>
  );
}

export default Navbar;