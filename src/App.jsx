import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import Layout from './Components/Layout';
import Home from './pages/Home';
import KaskaziPrivacyPolicy from './pages/KaskaziPrivacyPolicy';
import KaskaziTermsOfService from './pages/KaskaziTermsOfService';

import UnitPrivacyPolicy from './pages/UnitPrivacyPolicy';
import UnitTermsOfService from './pages/UnitTermsOfService';


function App() {
  return (
    // <AuthProvider>
    <Router>
      {/* <Layout> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kaskazi-privacy-policy" element={<KaskaziPrivacyPolicy />} />
        <Route path="/kaskazi-terms-of-service" element={<KaskaziTermsOfService />} />

        <Route path="/unit-terms-of-service" element={<UnitTermsOfService />} />
        <Route path="/unit-privacy-policy" element={<UnitPrivacyPolicy />} />


      </Routes>
      {/* </Layout> */}
    </Router>
    
  );
}

export default App;