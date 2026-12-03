import { useId, useState } from 'react';
import { enquirerTypes } from '../../content/home.js';
import { siteLinks } from '../../content/site.js';
import { Container, Eyebrow, SmartLink } from '../ui.jsx';

// Handled by api/enquiry.js (saves the enquiry to Airtable).
const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT || '/api/enquiry';

const EMPTY = {
  website: '', // honeypot, hidden from real visitors
  name: '',
  organisation: '',
  email: '',
  phone: '',
  role: '',
  country: '',
  message: '',
  consent: false,
};

function validate(v) {
  const errors = {};
  if (!v.name.trim()) errors.name = 'Please enter your name.';
  if (!v.email.trim()) errors.email = 'Please enter your email.';
  else if (!/^\S+@\S+\.\S+$/.test(v.email)) errors.email = 'Please enter a valid email address.';
  if (!v.consent) errors.consent = 'Please agree so we can respond to your enquiry.';
  return errors;
}

function Field({ id, label, error, children, wide = false }) {
  return (
    <div className={`field${wide ? ' field--wide' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <span id={`${id}-error`} className="field__error">
          {error}
        </span>
      )}
    </div>
  );
}

export default function Contact() {
  const uid = useId();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const id = (name) => `${uid}-${name}`;
  const set = (name) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };
  const a11y = (name) => ({
    id: id(name),
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id(name)}-error` : undefined,
  });

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(id(Object.keys(found)[0]))?.focus();
      return;
    }
    if (!ENDPOINT) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('sent');
      setValues(EMPTY);
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="contact">
      <Container className="contact__inner">
        <div className="contact__intro">
          <Eyebrow tone="rust">CONTACT US</Eyebrow>
          <h2 className="h2 h2--xl">Start a conversation.</h2>
          <p className="body-lg">
            Tell us about your institution and objectives. The relevant team will respond directly.
          </p>
          <div className="contact__details">
            <span>[Phone number]</span>
          </div>
        </div>

        <form className="contact-form" noValidate onSubmit={onSubmit}>
          <Field id={id('name')} label="Full name" error={errors.name}>
            <input type="text" autoComplete="name" placeholder="Your name" value={values.name} onChange={set('name')} {...a11y('name')} />
          </Field>
          <Field id={id('organisation')} label="Organisation">
            <input type="text" autoComplete="organization" placeholder="Company or institution" value={values.organisation} onChange={set('organisation')} {...a11y('organisation')} />
          </Field>
          <Field id={id('email')} label="Email" error={errors.email}>
            <input type="email" autoComplete="email" placeholder="name@organisation.com" value={values.email} onChange={set('email')} {...a11y('email')} />
          </Field>
          <Field id={id('phone')} label="Phone (optional)">
            <input type="tel" autoComplete="tel" placeholder="+000 000 000 000" value={values.phone} onChange={set('phone')} {...a11y('phone')} />
          </Field>
          <Field id={id('role')} label="I am a">
            <select value={values.role} onChange={set('role')} {...a11y('role')}>
              <option value="">Choose one</option>
              {enquirerTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
          <Field id={id('country')} label="Country">
            <input type="text" autoComplete="country-name" placeholder="Where you operate" value={values.country} onChange={set('country')} {...a11y('country')} />
          </Field>
          <Field id={id('message')} label="Message" wide>
            <textarea rows={5} placeholder="How would you like to work with Grain54?" value={values.message} onChange={set('message')} {...a11y('message')} />
          </Field>

          <div className="field field--wide">
            <label className="consent">
              <input type="checkbox" checked={values.consent} onChange={set('consent')} {...a11y('consent')} />
              <span>
                I agree to Grain54 processing my details to respond to this enquiry, in line with
                the <SmartLink href={siteLinks.privacy}>privacy policy</SmartLink>.
              </span>
            </label>
            {errors.consent && (
              <span id={`${id('consent')}-error`} className="field__error">
                {errors.consent}
              </span>
            )}
          </div>

          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
            <label>
              Leave this empty
              <input type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} name="website" />
            </label>
          </div>

          <div className="contact-form__footer">
            <p className="contact-form__note" role="status" aria-live="polite">
              {status === 'sent' && 'Thank you. Your message has been sent.'}
              {status === 'error' &&
                (ENDPOINT
                  ? 'Something went wrong sending your message. Please try again.'
                  : 'Online enquiries aren’t connected yet. Please contact us by phone.')}
              {(status === 'idle' || status === 'sending') &&
                'We typically respond within a few working days.'}
            </p>
            <button type="submit" className="btn btn--primary btn--lg" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </div>
        </form>
      </Container>
    </section>
  );
}
