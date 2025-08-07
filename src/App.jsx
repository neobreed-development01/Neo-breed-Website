import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import FloatingCTA from './components/FloatingCTA.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import JoinUs from './pages/JoinUs.jsx';
import Contact from './pages/Contact.jsx';
import HumanResources from './pages/HumanResources.jsx';
import Marketing from './pages/Marketing.jsx';
import Finance from './pages/Finance.jsx';
import Technology from './pages/Technology.jsx';
import Operations from './pages/Operations.jsx';

function App() {
  return (
    <Router>
      <div className="App bg-gradient-primary min-h-screen overflow-x-hidden">
        <ScrollToTop />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/join-us" element={<JoinUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/human-resources" element={<HumanResources />} />
            <Route path="/marketing" element={<Marketing />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/operations" element={<Operations />} />
          </Routes>
        </main>
        <Footer />
        <FloatingCTA />
      </div>
    </Router>
  );
}

export default App; 