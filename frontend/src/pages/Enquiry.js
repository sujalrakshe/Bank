import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHead from '../components/PageHead';
import useFetch from '../services/useFetch';
import useForm, { Field, EMAIL, MOBILE } from '../components/useForm';

const initial = { fullName: '', mobile: '', email: '', dob: '', address: '', loanType: '', loanAmount: '', employmentType: '', monthlyIncome: '', city: '', message: '' };
const required = ['fullName', 'mobile', 'email', 'dob', 'address', 'loanType', 'loanAmount', 'employmentType', 'monthlyIncome', 'city'];

function validate(v) {
  const e = {};
  required.forEach((f) => { if (!String(v[f]).trim()) e[f] = 'This field is required'; });
  if (!e.mobile && !MOBILE.test(v.mobile)) e.mobile = 'Enter a valid 10-digit mobile number';
  if (!e.email && !EMAIL.test(v.email)) e.email = 'Enter a valid email address';
  if (!e.loanAmount && !(Number(v.loanAmount) > 0)) e.loanAmount = 'Enter an amount greater than 0';
  if (!e.monthlyIncome && !(Number(v.monthlyIncome) > 0)) e.monthlyIncome = 'Enter an amount greater than 0';
  if (!e.dob && new Date(v.dob) > new Date()) e.dob = 'Date of birth cannot be in the future';
  return e;
}

export default function Enquiry() {
  const [params] = useSearchParams();
  const loans = useFetch('/loans');
  const form = useForm(initial, validate, '/enquiries');
  const { setValues } = form;
  useEffect(() => { const t = params.get('type'); if (t) setValues((v) => ({ ...v, loanType: t })); }, [params, setValues]);

  return (
    <>
      <PageHead title="Loan enquiry" text="Tell us what you need. A loan officer will call you back." />
      <div className="container section narrow">
        {form.status && <div className={`alert alert-${form.status.type}`} role="alert">{form.status.text}</div>}
        <form onSubmit={form.onSubmit} noValidate className="form-grid">
          <Field label="Full name" name="fullName" form={form} autoComplete="name" />
          <Field label="Mobile number" name="mobile" form={form} inputMode="numeric" maxLength={10} autoComplete="tel" />
          <Field label="Email address" name="email" form={form} type="email" autoComplete="email" />
          <Field label="Date of birth" name="dob" form={form} type="date" />
          <Field label="City" name="city" form={form} />
          <Field label="Loan type" name="loanType" form={form} as="select">
            <option value="">Select a loan</option>
            {(loans.data || []).map((l) => <option key={l.id} value={l.name}>{l.name}</option>)}
            {form.values.loanType && !(loans.data || []).some((l) => l.name === form.values.loanType) && <option value={form.values.loanType}>{form.values.loanType}</option>}
          </Field>
          <Field label="Required loan amount (Rs.)" name="loanAmount" form={form} type="number" min="1" />
          <Field label="Employment type" name="employmentType" form={form} as="select">
            <option value="">Select</option><option>Salaried</option><option>Self-employed</option><option>Farmer</option><option>Retired</option><option>Student</option>
          </Field>
          <Field label="Monthly income (Rs.)" name="monthlyIncome" form={form} type="number" min="1" />
          <div className="full"><Field label="Address" name="address" form={form} as="textarea" rows={2} /></div>
          <div className="full"><Field label="Message (optional)" name="message" form={form} as="textarea" rows={3} /></div>
          <div className="full"><button className="btn-cta" type="submit" disabled={form.busy}>{form.busy ? 'Submitting...' : 'Submit enquiry'}</button></div>
        </form>
      </div>
    </>
  );
}
