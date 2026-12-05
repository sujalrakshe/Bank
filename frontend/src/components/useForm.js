import { useState } from 'react';
import api from '../services/api';

// Shared submit logic: client validation, POST, server-error mapping, notifications.
export default function useForm(initial, validate, endpoint) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // {type, text}
  const [busy, setBusy] = useState(false);

  const onChange = (e) => { setValues({ ...values, [e.target.name]: e.target.value }); setErrors({ ...errors, [e.target.name]: undefined }); };
  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      await api.post(endpoint, values);
      setStatus({ type: 'success', text: 'Thank you. Your request was submitted and our team will contact you soon.' });
      setValues(initial);
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors);
      setStatus({ type: 'danger', text: 'We could not submit the form. Fix the highlighted fields or try again later.' });
    } finally { setBusy(false); }
  };
  return { values, setValues, errors, status, busy, onChange, onSubmit };
}

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MOBILE = /^[6-9]\d{9}$/;
export function Field({ label, name, form, as = 'input', children, ...rest }) {
  const Tag = as;
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <Tag id={name} name={name} value={form.values[name]} onChange={form.onChange} className={`form-control ${form.errors[name] ? 'is-invalid' : ''}`} {...rest}>{children}</Tag>
      {form.errors[name] && <div className="invalid-feedback d-block">{form.errors[name]}</div>}
    </div>
  );
}
