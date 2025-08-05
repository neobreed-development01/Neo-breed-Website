import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import FloatingCTA from './components/FloatingCTA.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Companies from './pages/Companies.jsx';
import Investors from './pages/Investors.jsx';
import Founder from './pages/Founder.jsx';
import JoinUs from './pages/JoinUs.jsx';
import Contact from './pages/Contact.jsx';
import HumanResources from './pages/HumanResources.jsx';
import Marketing from './pages/Marketing.jsx';

function App() {
  return (
    <Router>
      <div className="App bg-gradient-primary min-h-screen overflow-x-hidden">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/investors" element={<Investors />} />
            <Route path="/founder" element={<Founder />} />
            <Route path="/join-us" element={<JoinUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/human-resources" element={<HumanResources />} />
            <Route path="/marketing" element={<Marketing />} />
          </Routes>
        </main>
        <Footer />
        <FloatingCTA />
      </div>
    </Router>
  );
}

export default App; 