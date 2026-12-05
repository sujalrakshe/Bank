import { Link } from 'react-router-dom';
import { FaPiggyBank, FaHandHoldingUsd, FaUsers, FaShieldAlt, FaMobileAlt, FaMapMarkerAlt } from 'react-icons/fa';
import Async from '../components/Async';
import useFetch from '../services/useFetch';
import bankAwareness from '../images/bank-awareness.png';
import { BANK, IMAGES, VIDEO_URL } from '../config';

const services = [
  [FaPiggyBank, 'Savings and deposits', 'Savings, fixed and recurring deposits with steady returns.', '/accounts'],
  [FaHandHoldingUsd, 'Member loans', 'Home, vehicle, business, education and farm credit.', '/loans'],
  [FaMobileAlt, 'Digital banking', 'NEFT, RTGS, UPI and SMS alerts for everyday banking.', '/contact'],
];
const reasons = [[FaUsers, 'Owned by members', 'Profits stay within the community.'], [FaShieldAlt, 'Regulated and insured', 'Deposits are covered under DICGC limits.'], [FaMapMarkerAlt, 'Local branches', 'Staff who know your area and your needs.']];

export default function Home() {
  const rates = useFetch('/interest-rates');
  const loans = useFetch('/loans');
  const branches = useFetch('/branches');
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>{BANK.name}</h1>
            <p className="lead">{BANK.tagline} Savings, loans and deposits from a bank that answers to its members.</p>
            <Link className="btn-cta" to="/enquiry" title="Start a loan enquiry">Enquire about a loan</Link>{' '}
            <Link className="btn-ghost" to="/accounts" title="See account types">Open an account</Link>
          </div>
          <aside className="rate-board" aria-label="Rate highlights">
            <h2>Rates at a glance</h2>
            <Async state={rates}>{({ deposits, loans: lr }) => {
              const fd = deposits.filter((d) => d.product === 'Fixed Deposit');
              const topFd = Math.max(...fd.map((d) => Number(d.general_rate)));
              const home = lr.find((l) => l.loan_name === 'Home Loan');
              return (<dl><div><dt>Fixed deposit up to</dt><dd>{topFd}%</dd></div>
                <div><dt>Savings account</dt><dd>{deposits.find((d) => d.product === 'Savings Account')?.general_rate}%</dd></div>
                {home && <div><dt>Home loan from</dt><dd>{home.rate_min}%</dd></div>}</dl>);
            }}</Async>
            <Link to="/interest-rates" title="Full rate tables">See all rates</Link>
          </aside>
        </div>
      </section>

      <section className="container section"><h2>About the bank</h2>
        <p className="measure">{BANK.name} is a cooperative bank serving families, farmers and small businesses across Nagpur district. Every depositor can become a member, and decisions are made by an elected board.</p>
        <div className="card-grid">{services.map(([Icon, t, d, to]) => (
          <article className="product-card" key={t}><Icon className="icon" aria-hidden="true" /><h3>{t}</h3><p>{d}</p><Link to={to} title={t}>Learn more</Link></article>))}</div>
      </section>

      <section className="band"><div className="container"><h2>Latest loan schemes</h2>
        <Async state={loans}>{(rows) => (
          <div className="card-grid">{rows.slice(0, 3).map((l) => (
            <article className="product-card" key={l.id}><h3>{l.name}</h3><p>From {l.rate_min}% p.a. | {l.tenure}</p><Link to={`/enquiry?type=${encodeURIComponent(l.name)}`} title={`Apply for ${l.name}`}>Apply now</Link></article>))}</div>
        )}</Async></div></section>

      <section className="container section"><h2>Our branches</h2>
        <div className="photo-row">{IMAGES.branches.map((i) => (<figure key={i.src}><img src={i.src} alt={i.alt} loading="lazy" /></figure>))}</div>
        <Async state={branches}>{(rows) => <p>{rows.length} branches across Nagpur district. <Link to="/contact">Find your nearest branch</Link>.</p>}</Async>
      </section>


      <section className="band">
        <div className="container">
          <h2>Bank Awareness</h2>

          <figure className="awareness-image">
            <img
              src={bankAwareness}
              alt="Jan Vikas Sahakari Bank Awareness"
              loading="lazy"
            />
          </figure>
        </div>
      </section>


      <section className="container section"><h2>Why choose us</h2>
        <div className="card-grid">{reasons.map(([Icon, t, d]) => (<article className="product-card" key={t}><Icon className="icon" aria-hidden="true" /><h3>{t}</h3><p>{d}</p></article>))}</div>
        <p className="mt-4"><Link className="btn-cta" to="/contact">Talk to a branch</Link></p>
      </section>
    </>
  );
}
