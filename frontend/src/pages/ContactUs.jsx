import React, { useState } from 'react';
import { MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';
import { FaLinkedin, FaGithub, FaFacebook, FaInstagram } from 'react-icons/fa';

const ContactUs = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // محاكاة إرسال (يمكنك ربطها بـ backend لاحقاً)
    setTimeout(() => {
      try {
        const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        messages.push({ ...form, date: new Date().toISOString() });
        localStorage.setItem('contactMessages', JSON.stringify(messages));
        setStatus({ type: 'success', text: '✓ Your message has been sent successfully! We\'ll get back to you soon.' });
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
        setTimeout(() => setStatus({ type: '', text: '' }), 5000);
      } catch (error) {
        setStatus({ type: 'error', text: '✗ Something went wrong. Please try again.' });
      } finally {
        setLoading(false);
      }
    }, 500);
  };

  return (
    <div className="contact-page-wrapper">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="container">
          <h1>Get In Touch</h1>
          <p>We'd love to hear from you. Send us a message and we'll respond within 24 hours.</p>
        </div>
      </div>

      <div className="container contact-page">
        <div className="contact-grid">
          {/* معلومات الاتصال */}
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p className="contact-desc">Reach out through any of the channels below, or fill out the form.</p>
            <div className="info-item">
              <div className="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="24" height="24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div><strong>Visit Us</strong><br />Minya Minya, Egypt</div>
            </div>
            <div className="info-item">
              <div className="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="24" height="24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-2.625c0-.6-.482-1.08-1.08-1.08l-2.1-.54a1.125 1.125 0 00-1.303.553l-1.08 2.16c-2.172-.858-3.9-2.586-4.758-4.758l2.16-1.08a1.125 1.125 0 00.553-1.303l-.54-2.1A1.125 1.125 0 0011.625 3H9A2.25 2.25 0 006.75 5.25v2.25z" />
                </svg>
              </div>
              <div><strong>Call Us</strong><br />+20 123 456 789<br />+20 987 654 321</div>
            </div>
            <div className="info-item">
              <div className="info-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="24" height="24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <div><strong>Email Us</strong><br />support@electroshop.com<br />sales@electroshop.com</div>
            </div>
            <div className="social-section">
              <h4>Follow Us</h4>
              <div className="social-icons">
                <a href="https://www.facebook.com/mstfy.ahmd.tl.t.2025" aria-label="Facebook" target='_blank'><FaFacebook /></a>
                <a href="https://www.linkedin.com/in/mustafa-ahmed-talaat-57a09b2a3/" aria-label="LinkedIn" target='_blank'>
                    <FaLinkedin />
                </a>
                <a href="https://instagram.com" aria-label="instagram" target='_blank'><FaInstagram/></a>
              </div>
            </div>
          </div>

          {/* نموذج الاتصال */}
          <div className="contact-form-wrapper">
            <h3>Send us a Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <input type="text" name="name" placeholder="Full Name *" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <input type="email" name="email" placeholder="Email Address *" value={form.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <input type="tel" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <input type="text" name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} />
                </div>
              </div>
              <div className="form-group">
                <textarea name="message" rows="5" placeholder="Your Message *" value={form.message} onChange={handleChange} required></textarea>
              </div>
              <button type="submit" className="btn submit-btn" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message →'}
              </button>
              {status.text && (
                <div className={`status-message ${status.type}`}>
                  {status.text}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;