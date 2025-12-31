import React from 'react';
import './Home.css';
       

       


const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Arabian Gold Wellness</h1>
          <p>Experience unparalleled fitness in the heart of Dubai. Elevate your wellness with world-class amenities and personalized training.</p>
          <button className="cta-button">Join Now</button>
        </div>
      </section>
      
    <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Elite Equipment</h3>
            <p>State-of-the-art machines from top brands, designed for optimal performance.</p>
          </div>
          <div className="feature-card">
            <h3>Personalized Training</h3>
            <p>Expert trainers tailor programs to your goals, ensuring results in Dubai's fast-paced lifestyle.</p>
          </div>
          <div className="feature-card">
            <h3>Luxury Spa</h3>
            <p>Rejuvenate with massages and recovery therapies after your workout.</p>
          </div>
          <div className="feature-card">
            <h3>24/7 Access</h3>
            <p>Flexible hours for busy professionals and night owls in the city of gold.</p>
          </div>
        </div>
      </section>

      <section className="stats">
        <h2>Our Achievements</h2>
        <div className="stats-grid">
          <div className="stat-item">
            <h3>5000+</h3>
            <p>Happy Members</p>
          </div>
          <div className="stat-item">
            <h3>50+</h3>
            <p>Expert Trainers</p>
          </div>
          <div className="stat-item">
            <h3>20+</h3>
            <p>Years of Excellence</p>
          </div>
          <div className="stat-item">
            <h3>100%</h3>
            <p>Satisfaction Rate</p>
          </div>
        </div>
      </section>
      
      <section className="membership">
        <h2>Membership Perks</h2>
        <div className="membership-grid">
          <div className="membership-card">
            <h3>Gold Membership</h3>
            <p>Unlimited access, personal training, and spa sessions.</p>
            <span className="price">AED 1,500/month</span>
            <button className="cta-button">Sign Up</button>
          </div>
          <div className="membership-card">
            <h3>Platinum Membership</h3>
            <p>All Gold perks plus guest passes and priority booking.</p>
            <span className="price">AED 2,500/month</span>
            <button className="cta-button">Sign Up</button>
          </div>
          <div className="membership-card">
            <h3>VIP Membership</h3>
            <p>Exclusive events, private coaching, and luxury amenities.</p>
            <span className="price">AED 5,000/month</span>
            <button className="cta-button">Sign Up</button>
          </div>
        </div>
      </section>
      
      <section className="news">
        <h2>Latest News & Tips</h2>
        <div className="news-grid">
          <div className="news-item">
            <h3>Fitness Trends in Dubai 2023</h3>
            <p>Discover the latest wellness trends shaping the UAE's fitness scene.</p>
            <a href="#" className="read-more">Read More</a>
          </div>
          <div className="news-item">
            <h3>Nutrition Secrets for Busy Professionals</h3>
            <p>Quick tips to maintain a healthy diet in Dubai's fast-paced life.</p>
            <a href="#" className="read-more">Read More</a>
          </div>
          <div className="news-item">
            <h3>Member Spotlight: Ahmed's Transformation</h3>
            <p>How our programs helped Ahmed achieve his fitness goals.</p>
            <a href="#" className="read-more">Read More</a>
          </div>
        </div>
      </section>
      
      <section className="testimonials">
        <h2>What Our Members Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial">
            <p>"Arabian Gold Wellness transformed my fitness journey. The luxury and care are unmatched!"</p>
            <cite>- Ahmed Al-Rashid</cite>
          </div>
          <div className="testimonial">
            <p>"Incredible facilities and staff. Perfect for Dubai's elite lifestyle."</p>
            <cite>- Sophie Al ali</cite>
          </div>
          <div className="testimonial">
            <p>"From classes to spa, every detail screams elegance. Highly recommend!"</p>
            <cite>- Khalid Al-Mansoori</cite>
          </div>
        </div>
      </section>
      
      <section className="cta-section">
        <h2>Ready to Start Your Journey?</h2>
        <p>Join our gym premier fitness destination today.</p>
        <button className="cta-button">Get Started</button>
      </section>
    </div>
  );
};



export default Home;