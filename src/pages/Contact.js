import React, { useState } from 'react';
import './Contact.css';



const Contact = () => {
  return (
    <div className="contact">
      <h2>Contact US</h2>
      <p className="contact-intro">Reach out to us for inquiries, memberships, or personalized consultations. We're here to elevate your fitness experience in the heart of Dubai.</p>
      
      <div className="contact-content">
        <div className="contact-form-section">
          <h3>Send Us a Message</h3>
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="your@email.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" placeholder="+971-XX-XXXXXXX" />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <select id="subject" name="subject">
                <option value="">Select a topic</option>
                <option value="membership">Membership Inquiry</option>
                <option value="classes">Class Booking</option>
                <option value="personal-training">Personal Training</option>
                <option value="spa">Spa Services</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="Tell us how we can help..." rows="5" required></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
        
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <div className="info-item">
            <h4>Address</h4>
            <p>Dubai Luxury Gym<br />123 Sheikh Zayed Road<br />Dubai, UAE</p>
          </div>
          <div className="info-item">
            <h4>Phone</h4>
            <p>+971-4-123-4567</p>
          </div>
          <div className="info-item">
            <h4>Email</h4>
            <p>info@dubaigym.com</p>
          </div>
          <div className="info-item">
            <h4>Hours</h4>
            <p>Mon-Fri: 5:00 AM - 12:00 PM<br />Sat-Sun: 6:00 AM - 12:00 PM</p>
          </div>
          
          <div className="contact-map">
            <h4>Find Us</h4>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3614.123456789012!2d55.123456!3d25.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDA3JzI0LjQiTiA1NcKwMDcnMjQuMyJF!5e0!3m2!1sen!2sae!4v1234567890123!5m2!1sen!2sae" 
              width="100%" 
              height="250" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              title="Our Location">
            </iframe>
          </div>
          
          <div className="social-links">
            <h4>Follow Us</h4>
            <a href="#" className="social-icon">Facebook</a>
            <a href="#" className="social-icon">Instagram</a>
            <a href="#" className="social-icon">Twitter</a>
            <a href="#" className="social-icon">LinkedIn</a>
          </div>
          
          <div className="contact-icons">
            <h4>Quick Contact</h4>
            <div className="icon-grid">
              <div className="icon-item">
                <span className="icon">📞</span>
                <p>Call Now</p>
              </div>
              <div className="icon-item">
                <span className="icon">💬</span>
                <p>Live Chat</p>
              </div>
              <div className="icon-item">
                <span className="icon">📧</span>
                <p>Email Us</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="contact-newsletter">
        <h3>Stay Updated</h3>
        <p>Subscribe to our newsletter for exclusive offers, class schedules, and Dubai fitness tips.</p>
        <form className="newsletter-form">
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
      
      <div className="contact-faqs">
        <h3>Frequently Asked Questions</h3>
        <div className="faq-item">
          <h4>What are your membership options?</h4>
          <p>We offer monthly, annual, and VIP packages with varying perks like personal training and spa access.</p>
        </div>
        <div className="faq-item">
          <h4>Do you have parking?</h4>
          <p>Yes, we provide valet parking and secure underground facilities for your convenience.</p>
        </div>
        <div className="faq-item">
          <h4>Can I bring a guest?</h4>
          <p>Guests are welcome with a day pass. Contact us for details.</p>
        </div>
        <div className="faq-item">
          <h4>Are there locker rooms?</h4>
          <p>Absolutely! Our luxury locker rooms include showers, saunas, and complimentary amenities.</p>
        </div>
        <div className="faq-item">
          <h4>What payment methods do you accept?</h4>
          <p>We accept credit cards, cash, and digital wallets like Apple Pay for your ease.</p>
        </div>
        <div className="faq-item">
          <h4>Do you offer trial sessions?</h4>
          <p>Yes, new members can enjoy a free trial class to experience our Dubai luxury firsthand.</p>
        </div>
      </div>
    </div>
  );
};




export default Contact;