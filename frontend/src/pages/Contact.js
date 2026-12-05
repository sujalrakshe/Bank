import PageHead from '../components/PageHead';
import Async from '../components/Async';
import useFetch from '../services/useFetch';
import useForm, { Field, EMAIL } from '../components/useForm';
import { BANK } from '../config';

const initial = { name: '', email: '', phone: '', subject: '', message: '' };
const validate = (v) => {
  const e = {};
  ['name', 'email', 'subject', 'message'].forEach((f) => { if (!v[f].trim()) e[f] = 'This field is required'; });
  if (!e.email && !EMAIL.test(v.email)) e.email = 'Enter a valid email address';
  return e;
};

export default function Contact() {
  const branches = useFetch('/branches');
  const form = useForm(initial, validate, '/contact');
  return (
    <>
      <PageHead title="Contact us" text="Visit a branch, call, or send us a message." />
      <div className="container section contact-layout">
        <div>
          <h2>Send a message</h2>
          {form.status && <div className={`alert alert-${form.status.type}`} role="alert">{form.status.text}</div>}
          <form onSubmit={form.onSubmit} noValidate>
            <Field label="Name" name="name" form={form} />
            <Field label="Email" name="email" form={form} type="email" />
            <Field label="Phone (optional)" name="phone" form={form} />
            <Field label="Subject" name="subject" form={form} />
            <Field label="Message" name="message" form={form} as="textarea" rows={4} />
            <button className="btn-cta" type="submit" disabled={form.busy}>{form.busy ? 'Sending...' : 'Send message'}</button>
          </form>
        </div>
        <aside>
          <h2>Head office</h2>
          <p>{BANK.address}<br />Phone: {BANK.phone}<br />Email: {BANK.email}</p>
          <h3>Working hours</h3><p>Monday to Friday 10:00-17:00<br />Saturday 10:00-14:00<br />Closed on Sundays and bank holidays</p>
          <figure className="map"><iframe title="Bank location on Google Maps" loading="lazy" src="https://www.google.com/maps?q=Sitabuldi,Nagpur&output=embed" /></figure>
        </aside>
      </div>
      <section className="container section pt-0"><h2>Our branches</h2>
        <Async state={branches}>{(rows) => (
          <div className="card-grid">{rows.map((b) => (<article key={b.id} className="product-card"><h3>{b.name}</h3><p>{b.address}</p><p>Phone: {b.phone}<br />{b.email}<br />{b.hours}</p></article>))}</div>
        )}</Async>
      </section>
    </>
  );
}
