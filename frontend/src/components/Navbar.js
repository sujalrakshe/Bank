import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { BANK } from '../config';

const links = [['/', 'Home'], ['/accounts', 'Accounts'], ['/loans', 'Loans'], ['/interest-rates', 'Interest Rates'], ['/contact', 'Contact']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header id="site-header">
      <nav className="nav-bar" aria-label="Main">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>{BANK.name}</Link>
        <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FaTimes /> : <FaBars />}</button>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(([to, label]) => (
            <li key={to}><NavLink to={to} end={to === '/'} title={label} onClick={() => setOpen(false)}>{label}</NavLink></li>
          ))}
          <li><Link to="/enquiry" className="btn-cta" title="Apply for a loan" onClick={() => setOpen(false)}>Loan Enquiry</Link></li>
        </ul>
      </nav>
    </header>
  );
}
