import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/index.css';
import NavBar from './components/layout/NavBar';
import Footer from './components/layout/Footer';
import Silk from './components/Silk';
import Home from './pages/Home/Home';
import Collections from './pages/Collections/Collections';
import Gallery from './pages/Gallery/Gallery';
import Artists from './pages/Artists/Artists';
import Exhibitions from './pages/Exhibitions/Exhibitions';
import Stories from './pages/Stories/Stories';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import SignIn from './pages/Auth/SignIn';
import SignUp from './pages/Auth/SignUp';

function App() {
  return (
    <Router>
      <div className="bg-background relative min-h-screen">
        {/* Persistent Silk background */}
        <div className="fixed inset-0 z-0">
          <Silk
            speed={5}
            scale={1}
            color="#3B1E54"
            noiseIntensity={1.5}
            rotation={0}
          />
        </div>
        
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/artists" element={<Artists />} />
          <Route path="/exhibitions" element={<Exhibitions />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;