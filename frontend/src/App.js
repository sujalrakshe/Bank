import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Accounts from './pages/Accounts';
import Loans from './pages/Loans';
import Rates from './pages/Rates';
import Contact from './pages/Contact';
import Enquiry from './pages/Enquiry';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/loans" element={<Loans />} />
          <Route path="/interest-rates" element={<Rates />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/enquiry" element={<Enquiry />} />
          <Route path="*" element={<section className="container section"><h1>Page not found</h1></section>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
