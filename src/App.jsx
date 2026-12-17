import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import Layout from './Components/Layout';
import Home from './pages/Home';
import KaskaziPrivacyPolicy from './pages/KaskaziPrivacyPolicy';


function App() {
  return (
    // <AuthProvider>
    <Router>
      {/* <Layout> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kaskazi-privacy-policy" element={<KaskaziPrivacyPolicy />} />
        <Route path="/kaskazi-terms-of-service" element={<KaskaziPrivacyPolicy />} />


      </Routes>
      {/* </Layout> */}
    </Router>
    
  );
}

export default App;