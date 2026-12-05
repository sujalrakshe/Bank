import PageHead from '../components/PageHead';
import Async from '../components/Async';
import ProductCard from '../components/ProductCard';
import useFetch from '../services/useFetch';
import { inr } from '../config';

export default function Accounts() {
  const state = useFetch('/accounts');
  return (
    <>
      <PageHead title="Accounts" text="Pick the account that fits how you save and spend." />
      <section className="container section">
        <Async state={state}>{(rows) => (
          <div className="card-grid">{rows.map((a) => (
            <ProductCard key={a.id} title={a.name} description={a.description}
              facts={[['Minimum balance', a.min_balance > 0 ? `Rs. ${inr(a.min_balance)}` : 'Zero balance'], ['Eligibility', a.eligibility]]}
              lists={[['Benefits', a.benefits], ['Documents required', a.documents]]}
              cta="Enquire now" to={`/enquiry?type=${encodeURIComponent(a.name)}`} />
          ))}</div>
        )}</Async>
      </section>
    </>
  );
}
