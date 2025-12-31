import React from 'react';
import './Classes.css';


const Classes = () => {
  return (
    <div className="classes">
      <h2>Exclusive Classes at Arabian Gold Wellness </h2>
      <p className="classes-intro">Indulge in world-class fitness experiences tailored for Dubai's elite. Our classes blend cutting-edge techniques with luxurious amenities.</p>
      <div className="classes-list">
        <div className="class-item">
          <h3>Yoga Serenity</h3>
          <p>Find inner peace with Vinyasa flow overlooking Dubai's skyline. Perfect for stress relief in the bustling city.</p>
          <div className="class-details">
            <span className="time">Mon/Wed/Fri: 7:00 AM - 8:00 AM</span>
            <span className="instructor">Instructor: Aisha Al-Mansoori</span>
          </div>
          <button className="book-btn">Book Now</button>
        </div>
        <div className="class-item">
          <h3>HIIT Power</h3>
          <p>High-intensity interval training to sculpt your body like Dubai's iconic architecture. Burn calories fast with expert guidance.</p>
          <div className="class-details">
            <span className="time">Tue/Thu: 6:00 PM - 7:00 PM</span>
            <span className="instructor">Instructor: Khalid Hassan</span>
          </div>
          <button className="book-btn">Book Now</button>
        </div>
        <div className="class-item">
          <h3>Pilates Elegance</h3>
          <p>Strengthen your core with graceful movements, inspired by Dubai's refined lifestyle. Includes private sessions available.</p>
          <div className="class-details">
            <span className="time">Sat: 10:00 AM - 11:00 AM</span>
            <span className="instructor">Instructor: Fatima Noor</span>
          </div>
          <button className="book-btn">Book Now</button>
        </div>
        <div className="class-item">
          <h3>Boxing Mastery</h3>
          <p>Channel Dubai's energy into powerful punches. Professional boxing for fitness and self-defense.</p>
          <div className="class-details">
            <span className="time">Mon/Fri: 8:00 PM - 9:00 PM</span>
            <span className="instructor">Instructor: Omar Al-Farsi</span>
          </div>
          <button className="book-btn">Book Now</button>
        </div>
        <div className="class-item">
          <h3>Swimming Luxury</h3>
          <p>Lap swimming in our infinity pool with views of the Arabian Gulf. Relaxed yet invigorating.</p>
          <div className="class-details">
            <span className="time">Daily: 9:00 AM - 10:00 AM</span>
            <span className="instructor">Instructor: Layla Ahmed</span>
          </div>
          <button className="book-btn">Book Now</button>
        </div>
        <div className="class-item">
          <h3>Meditation Oasis</h3>
          <p>Mindful meditation sessions in our serene Dubai-inspired lounge. Recharge amidst the city's hustle.</p>
          <div className="class-details">
            <span className="time">Sun: 11:00 AM - 12:00 PM</span>
            <span className="instructor">Instructor: Rashid Al-Maktoum</span>
          </div>
          <button className="book-btn">Book Now</button>
        </div>
      </div>
      <div className="classes-cta">
        <h3>Ready to Elevate Your Fitness?</h3>
        <p>Join our exclusive classes and experience Dubai's finest.</p>
        <button className="cta-btn">View Full Schedule</button>
      </div>
    </div>
  );
};

export default Classes;
