import React from 'react';
import './Services.css';


const Services = () => {
  return (
    <div className="services">
      <h2>Premium Services at Arabian Gold wellness</h2>
      <p className="services-intro">Discover unparalleled fitness and wellness experiences crafted for Dubai's discerning clientele. From elite training to rejuvenating therapies, elevate your lifestyle.</p>
      <div className="services-grid">
        <div className="service-card">
          <h3>Personal Training</h3>
          <p>One-on-one coaching with certified trainers, tailored to your goals in Dubai's vibrant environment.</p>
          <ul className="service-features">
            <li>Customized workout plans</li>
            <li>Nutrition guidance</li>
            <li>Progress tracking</li>
          </ul>
          <div className="service-price">Starting at AED 500/session</div>
          <button className="learn-btn">Learn More</button>
        </div>
        <div className="service-card">
          <h3>Group Fitness Classes</h3>
          <p>Join dynamic sessions in our state-of-the-art studios, inspired by Dubai's energy and innovation.</p>
          <ul className="service-features">
            <li>Variety of classes (HIIT, Yoga)</li>
            <li>Motivational instructors</li>
            <li>Community vibe</li>
          </ul>
          <div className="service-price">AED 200/month</div>
          <button className="learn-btn">Learn More</button>
        </div>
        <div className="service-card">
          <h3>Spa & Recovery</h3>
          <p>Rejuvenate with luxury massages and recovery treatments, perfect for post-workout relaxation in Dubai's heat.</p>
          <ul className="service-features">
            <li>Deep tissue massages</li>
            <li>Cryotherapy sessions</li>
            <li>Herbal saunas</li>
          </ul>
          <div className="service-price">AED 300/session</div>
          <button className="learn-btn">Learn More</button>
        </div>
        <div className="service-card">
          <h3>Nutrition Consulting</h3>
          <p>Expert advice on balanced diets, featuring local Dubai flavors and international cuisines.</p>
          <ul className="service-features">
            <li>Meal planning</li>
            <li>Supplement recommendations</li>
            <li>Weight management</li>
          </ul>
          <div className="service-price">AED 400/consultation</div>
          <button className="learn-btn">Learn More</button>
        </div>
        <div className="service-card">
          <h3>Equipment Rentals</h3>
          <p>Access premium gear for home workouts, including the latest from Dubai's fitness tech scene.</p>
          <ul className="service-features">
            <li>Treadmills & weights</li>
            <li>Smart wearables</li>
            <li>Delivery service</li>
          </ul>
          <div className="service-price">AED 100/day</div>
          <button className="learn-btn">Learn More</button>
        </div>
        <div className="service-card">
          <h3>Membership Packages</h3>
          <p>Exclusive plans with VIP perks, designed for Dubai's elite—unlimited access and priority bookings.</p>
          <ul className="service-features">
            <li>24/7 gym access</li>
            <li>Guest passes</li>
            <li>Free personal training</li>
          </ul>
          <div className="service-price">AED 1,500/month</div>
          <button className="learn-btn">Learn More</button>
        </div>
      </div>
      <div className="services-cta">
        <h3>Transform Your Fitness Journey</h3>
        <p>Book a consultation today and experience Dubai's luxury wellness.</p>
        <button className="cta-btn">Get Started</button>
      </div>
    </div>
  );
};


export default Services; 