import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';  
import Contact from './pages/Contact';
import Classes from './pages/Classes';  


axios.get("http://localhost:5000/campuses")

.then(res => setCampuses(res.data));


axios.get("/classes").then(response => {

console.log(response.data);

});


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/classes" element={<Classes />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;