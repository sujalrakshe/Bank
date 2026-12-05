import PageHead from '../components/PageHead';
import Async from '../components/Async';
import useFetch from '../services/useFetch';

export default function Rates() {
  const state = useFetch('/interest-rates');
  return (
    <>
      <PageHead title="Interest rates" text="Current deposit and loan rates, per annum." />
      <div className="container section">
        <p className="demo-note">Demonstration data. These are sample rates, not an offer.</p>
        <Async state={state}>{({ deposits, loans }) => (
          <>
            <section><h2>Deposit rates</h2>
              <div className="table-responsive"><table className="table rate-table">
                <caption className="visually-hidden">Deposit interest rates</caption>
                <thead><tr><th>Product</th><th>Duration</th><th>General (%)</th><th>Senior citizen (%)</th></tr></thead>
                <tbody>{deposits.map((d) => (<tr key={d.id}><td>{d.product}</td><td>{d.duration}</td><td>{d.general_rate}</td><td>{d.senior_rate ?? 'Not applicable'}</td></tr>))}</tbody>
              </table></div></section>
            <section className="mt-5"><h2>Loan rates</h2>
              <div className="table-responsive"><table className="table rate-table">
                <caption className="visually-hidden">Loan interest rates</caption>
                <thead><tr><th>Loan</th><th>Interest (% p.a.)</th><th>Processing fee</th><th>Max tenure</th></tr></thead>
                <tbody>{loans.map((l) => (<tr key={l.id}><td>{l.loan_name}</td><td>{l.rate_min} - {l.rate_max}</td><td>{l.processing_fee}</td><td>{l.max_tenure}</td></tr>))}</tbody>
              </table></div></section>
          </>
        )}</Async>
      </div>
    </>
  );
}
