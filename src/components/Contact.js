import React, { useState } from 'react';
import { SocialLinks } from './Header';
import { FaCheckCircle, FaPaperPlane } from 'react-icons/fa';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: '',
};

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      setFeedback('Please add your name, email, and a message.');
      return;
    }

    setStatus('submitting');
    setFeedback('Sending your message…');

    try {
      const payload = new FormData();
      payload.append('name', form.name);
      payload.append('email', form.email);
      payload.append('message', form.message);
      payload.append('_subject', form.subject || `Portfolio enquiry from ${form.name}`);
      payload.append('_template', 'table');
      payload.append('_captcha', 'false');
      payload.append('_honey', form.botcheck);

      const response = await fetch('https://formsubmit.co/ajax/galenyuan1@gmail.com', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: payload,
      });

      const result = await response.json();

      if (!response.ok || ![true, 'true'].includes(result.success)) {
        throw new Error(result.message || 'The message could not be sent.');
      }

      setForm(initialForm);
      setStatus('success');
      setFeedback('Thanks — your message has been sent. I’ll get back to you soon.');
    } catch (error) {
      setStatus('error');
      setFeedback(error.message || 'Something went wrong. Please email me directly instead.');
    }
  };

  return (
    <section className="page">
      <h1>Get in touch</h1>
      <div className="contact-layout">
        <aside>
          <p>Have a question about a project or a role in applied AI? I’d love to hear from you.</p>
          <a className="text-link" href="mailto:galenyuan1@gmail.com">galenyuan1@gmail.com</a>
          <SocialLinks />
        </aside>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form__row">
            <label>
              <span>Name</span>
              <input
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </label>
            <label>
              <span>Email</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </label>
          </div>

          <label>
            <span>Subject <small>Optional</small></span>
            <input
              name="subject"
              type="text"
              value={form.subject}
              onChange={handleChange}
              placeholder="What would you like to discuss?"
            />
          </label>

          <label>
            <span>Message</span>
            <textarea
              name="message"
              rows="7"
              value={form.message}
              onChange={handleChange}
              placeholder="How can I help?"
              required
            />
          </label>

          <input
            name="botcheck"
            type="text"
            value={form.botcheck}
            onChange={handleChange}
            className="contact-form__botcheck"
            tabIndex="-1"
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="contact-form__footer">
            <button className="button primary" type="submit" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending…' : 'Send message'}
              <FaPaperPlane aria-hidden="true" />
            </button>
            <p>
              This form uses FormSubmit.
            </p>
          </div>

          {feedback && (
            <div className={`contact-form__feedback contact-form__feedback--${status}`} role="status" aria-live="polite">
              {status === 'success' && <FaCheckCircle aria-hidden="true" />}
              <span>{feedback}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
