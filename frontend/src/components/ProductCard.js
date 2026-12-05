import { Link } from 'react-router-dom';

// One card for both accounts and loans: `facts` = [label, value] pairs, `lists` = [heading, items[]] pairs.
export default function ProductCard({ title, description, facts, lists, cta, to }) {
  return (
    <article className="product-card">
      <h2>{title}</h2>
      <p>{description}</p>
      <dl className="facts">{facts.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
      {lists.map(([h, items]) => (<div key={h}><h3>{h}</h3><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></div>))}
      <Link className="btn-cta" to={to} title={cta}>{cta}</Link>
    </article>
  );
}
