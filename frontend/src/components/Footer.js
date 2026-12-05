import { Link } from 'react-router-dom';
import { BANK } from '../config';

export default function Footer() {
  return (
    <footer id="site-footer">
      <div className="container footer-grid">
        <section><h3>{BANK.name}</h3><p>{BANK.tagline}</p><p>{BANK.address}</p></section>
        <section><h3>Quick links</h3>
          <ul className="list-unstyled">
            <li><Link to="/accounts">Accounts</Link></li><li><Link to="/loans">Loans</Link></li>
            <li><Link to="/interest-rates">Interest rates</Link></li><li><Link to="/enquiry">Loan enquiry</Link></li><li><Link to="/contact">Contact us</Link></li>
          </ul></section>
        <section><h3>Contact</h3><p>Phone: <a href={`tel:${BANK.phone}`}>{BANK.phone}</a></p><p>Email: <a href={`mailto:${BANK.email}`}>{BANK.email}</a></p><p>Mon-Fri 10:00-17:00, Sat 10:00-14:00</p></section>
      </div>
      <p className="footer-note">Demonstration website. Rates and branch details are sample data. &copy; {new Date().getFullYear()}</p>
    </footer>
  );
}
