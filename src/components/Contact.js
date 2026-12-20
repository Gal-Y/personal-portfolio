import React, { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUpRight, FiCheck, FiCheckCircle, FiCopy, FiMail, FiSend } from 'react-icons/fi';
import letter from '../assets/letter.webp';

const email = 'galenyuan1@gmail.com';

function ContactDetails() {
  const [notice, setNotice] = useState('');
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setNotice('Copied!');
    } catch {
      setNotice('Select the address to copy it.');
    }
  };

  return <div className="contact-details">
    <h1>Get in <em>touch</em>.</h1>
    <p>Have a project or role in mind?</p>
    <div className="direct-email">
      <a href={'mailto:' + email}><FiMail aria-hidden="true" />{email}</a>
      <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
        {notice === 'Copied!' ? <FiCheck /> : <FiCopy />}
      </button>
      <span role="status">{notice}</span>
    </div>
    <div className="contact-profiles">
      <a href="https://www.linkedin.com/in/galen-yuan/"><FaLinkedin /> LinkedIn <FiArrowUpRight /></a>
      <a href="https://github.com/Gal-Y"><FaGithub /> GitHub <FiArrowUpRight /></a>
    </div>
    <img src={letter} alt="" width="1024" height="512" />
  </div>;
}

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
    if (status === 'submitting') return;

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

      const response = await fetch('https://formsubmit.co/ajax/' + email, {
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
    <section className="contact-layout">
      <ContactDetails />
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="note-heading">
          <h2>Write me a note</h2>
          <div className="postage" aria-hidden="true">
            <svg viewBox="0 0 70 32" fill="none" stroke="currentColor">
              {[2, 9, 16, 23].map(y => <path key={y} d="M1 4 Q10 -2 20 4 T40 4 T60 4 T80 4" transform={'translate(0 ' + y + ')'} />)}
            </svg>
          </div>
        </div>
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
            placeholder="What’s this about?"
          />
        </label>

        <label>
          <span>Message</span>
          <textarea
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            placeholder="Hi Galen,"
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
            <FiSend aria-hidden="true" />
          </button>
          <p>Via FormSubmit</p>
        </div>

        {feedback && (
          <div className={`contact-form__feedback contact-form__feedback--${status}`} role="status" aria-live="polite">
            {status === 'success' && <FiCheckCircle aria-hidden="true" />}
            <span>{feedback}</span>
          </div>
        )}
      </form>
    </section>
  );
};

export default Contact;
