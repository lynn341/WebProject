import React from 'react';
import './About.css';



const About = () => {
  return (
    <div className="about">
      <div className="about-content">
        <h2>About Arabian Gold Wellness</h2>
        <p className="about-intro">Nestled in the heart of Dubai, we redefine fitness with unparalleled luxury and innovation. Our state-of-the-art facility combines world-class equipment with serene Arabian-inspired designs, offering an elite wellness experience for the city's discerning clientele.</p>
        
        <div className="about-section">
          <h3>Our Mission</h3>
          <p>To empower Dubai's community with transformative fitness journeys, blending cutting-edge technology, personalized coaching, and luxurious amenities in a welcoming, inspiring environment.</p>
        </div>
        
        <div className="about-section">
          <h3>Our History</h3>
          <p>Founded in 2015, Arabian Gold Wellness started as a vision to bring elite fitness to the UAE. From humble beginnings to a premier destination, we've grown by prioritizing member satisfaction, incorporating local culture, and staying ahead of global trends.</p>
        </div>
        
        <div className="about-image"></div>
        
        <div className="about-team">
          <h3>Meet Our Expert Team</h3>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-photo1"></div>
              <h4>Aisha Al-Mansoori</h4>
              <p>Head Trainer</p>
              <p>Certified in yoga and HIIT, Aisha brings 10 years of experience to guide you through Dubai's fitness scene.</p>
            </div>
            <div className="team-member">
              <div className="member-photo2"></div>
              <h4>Khalid Hassan</h4>
              <p>Nutrition Specialist</p>
              <p>Expert in UAE diets, Khalid helps members achieve balanced, flavorful nutrition for optimal results.</p>
            </div>
            <div className="team-member">
              <div className="member-photo3"></div>
              <h4>sophie al Rashide</h4>
              <p>Spa Manager</p>
              <p>Overseeing recovery therapies, Fatima ensures every session rejuvenates your body and mind.</p>
            </div>
          </div>
        </div>
        
        <div className="about-testimonials">
          <h3>What Our Members Say</h3>
          <div className="testimonials-grid">
            <div className="testimonial">
              <p>"Dubai Luxury Gym transformed my routine. The luxury and personalized care are unmatched!"</p>
              <cite>- Omar Al-Farsi, Business Executive</cite>
            </div>
            <div className="testimonial">
              <p>"Incredible facilities and staff. It's the perfect escape in Dubai's busy lifestyle."</p>
              <cite>- Layla Ahmed, Entrepreneur</cite>
            </div>
            <div className="testimonial">
              <p>"From classes to spa, every detail screams elegance. Highly recommend!"</p>
              <cite>- Rashid Al-Maktoum, Fitness Enthusiast</cite>
            </div>
          </div>
        </div>
        
        <div className="about-cta">
          <h3>Join the Arabian wellness Family </h3>
          <p>Experience the pinnacle of fitness. Start your journey today.</p>
          <button className="cta-btn">Become a Member</button>
        </div>
      </div>
    </div>
  );
};

export default About;
