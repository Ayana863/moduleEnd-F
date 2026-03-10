import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function Footer  () {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container>
        <Row>
          {/* About Section */}
          <Col md={4} className="mb-3">
            <h5>About Us</h5>
            <p>
              MERN E-Commerce is a full-stack project built with React, Redux, Node.js, Express, and MongoDB.  
              We provide a seamless online shopping experience.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={4} className="mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-light text-decoration-none">Home</Link></li>
              <li><Link to="/cart" className="text-light text-decoration-none">Cart</Link></li>
              <li><Link to="/auth" className="text-light text-decoration-none">Login/Register</Link></li>
              <li><Link to="/" className="text-light text-decoration-none">Products</Link></li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col md={4} className="mb-3">
            <h5>Contact</h5>
            <p>Email: support@mernshop.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Address: Kannur, Kerala, India</p>
          </Col>
        </Row>

        <hr className="bg-light" />

        {/* Copyright */}
        <Row>
          <Col className="text-center">
            <p className="mb-0">
              &copy; 2026 MERN E-Commerce Project | Built with React + Redux + Node + MongoDB
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer