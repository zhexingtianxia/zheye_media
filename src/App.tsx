import { siteBase } from './sitePath';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Contact } from './pages/Contact';
import { Cases } from './pages/Cases';
import { CaseDetail } from './pages/CaseDetail';
import { ContactUIProvider } from './components/ContactModalContext';

export default function App() {
  return (
    <ContactUIProvider>
      <Router basename={siteBase}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/cases/:id" element={<CaseDetail />} />
        </Routes>
      </Router>
    </ContactUIProvider>
  );
}
