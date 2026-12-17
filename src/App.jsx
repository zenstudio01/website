import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import Layout from './Components/Layout';
import Home from './pages/Home';
import KaskaziPrivacyPolicy from './pages/KaskaziPrivacyPolicy';
import KaskaziTermsOfService from './pages/KaskaziTermsOfService';


function App() {
  return (
    // <AuthProvider>
    <Router>
      {/* <Layout> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kaskazi-privacy-policy" element={<KaskaziPrivacyPolicy />} />
        <Route path="/kaskazi-terms-of-service" element={<KaskaziTermsOfService />} />


      </Routes>
      {/* </Layout> */}
    </Router>
    
  );
}

export default App;