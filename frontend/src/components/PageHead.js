export default function PageHead({ title, text }) {
  return (<section className="page-head"><div className="container"><h1>{title}</h1><p>{text}</p></div></section>);
}
