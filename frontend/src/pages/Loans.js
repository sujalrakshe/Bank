import PageHead from '../components/PageHead';
import Async from '../components/Async';
import ProductCard from '../components/ProductCard';
import useFetch from '../services/useFetch';
import { inr } from '../config';

export default function Loans() {
  const state = useFetch('/loans');
  return (
    <>
      <PageHead title="Loans" text="Affordable credit for members, with clear terms." />
      <section className="container section">
        <Async state={state}>{(rows) => (
          <div className="card-grid">{rows.map((l) => (
            <ProductCard key={l.id} title={l.name} description={l.description}
              facts={[['Interest rate', `${l.rate_min}% - ${l.rate_max}% p.a.`], ['Loan amount', `Rs. ${inr(l.amount_min)} - Rs. ${inr(l.amount_max)}`], ['Repayment', l.tenure]]}
              lists={[['Eligibility', l.eligibility], ['Documents required', l.documents]]}
              cta="Apply now" to={`/enquiry?type=${encodeURIComponent(l.name)}`} />
          ))}</div>
        )}</Async>
      </section>
    </>
  );
}
