import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import InstagramAndStoriesBand from '../components/InstagramAndStoriesBand';
import { HERMAN_BRAND } from '../data/hermanContent';
import { submitContactInquiry, fetchPortfolioProjects } from '../services/api';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  weddingDate: '',
  location: '',
  packageInterest: '',
  message: '',
};

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [stories, setStories] = useState([]);

  useEffect(() => {
    const pkg = searchParams.get('package');
    if (pkg) {
      setForm((prev) => ({ ...prev, packageInterest: pkg }));
    }
    fetchPortfolioProjects({ featured: 'true' })
      .then((res) => setStories(res || []))
      .catch(() => {});
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFeedback({
        type: 'error',
        text: 'Please complete your Name, Email, and Message so we can respond to your inquiry.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContactInquiry({
        ...form,
        eventType: form.packageInterest || 'Wedding Photography',
      });
      setFeedback({
        type: 'success',
        text:
          res.message ||
          'Thank you! Your inquiry has been received. Herman will get back to you shortly.',
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.msg ||
        'Something went wrong sending your message. Please text or call 647.300.0315 or email her.man@hermanphotos.com.';
      setFeedback({ type: 'error', text: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout hasHero>
      <Helmet>
        <title>Contact — Herman Photography | Toronto Wedding Photographer</title>
        <meta
          name="description"
          content="Contact Herman Photography in Toronto & Markham. Reach out via form, text 647.300.0315, or email her.man@hermanphotos.com."
        />
      </Helmet>

      {/* Inner Editorial Banner (Mango Contact Pattern) */}
      <section className="inner-banner" style={{ minHeight: '62vh' }}>
        <img
          src="/assets/images/contact/Herman-Photography-Contact.jpg"
          alt="Contact Herman Photography"
        />
        <div className="inner-banner-content">
          <p className="kicker" style={{ color: '#f3e3b8' }}>
            CONTACT
          </p>
          <h1 className="inner-banner-title">ready to chat?</h1>
          <p className="inner-banner-sub">
            Hit me up through this form, throw me a text, or send me an email.
          </p>
        </div>
      </section>

      {/* Contact Intro & Functional Inquiry Form */}
      <section className="sec">
        <div className="wrap contact-layout">
          <div className="stack">
            <p className="kicker">Let’s Talk</p>
            <h2 className="h2">Confirm Availability &amp; Share Your Story</h2>
            <div className="body">
              <p>
                Hit me up through this form, throw me a text, or send me an email. Whether you are
                planning an intimate celebration in Toronto or a destination wedding abroad, I
                would love to hear all about your day.
              </p>
            </div>

            <div
              style={{
                borderTop: '1px solid #e4e1db',
                paddingTop: '24px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <p className="kicker" style={{ color: '#0d0d0d' }}>
                Direct Contact
              </p>
              <a
                href={HERMAN_BRAND.phoneHref}
                className="sans"
                style={{ fontSize: '18px', fontWeight: 700 }}
              >
                {HERMAN_BRAND.phoneDisplay}
              </a>
              <a
                href={HERMAN_BRAND.emailHref}
                className="sans"
                style={{ fontSize: '15px', fontWeight: 600, color: '#9a7431' }}
              >
                {HERMAN_BRAND.email}
              </a>
              <div className="sans" style={{ fontSize: '13px', color: '#5a5a5a', marginTop: '8px' }}>
                {HERMAN_BRAND.addressLines.map((ln) => (
                  <div key={ln}>{ln}</div>
                ))}
              </div>
            </div>
          </div>

          <form className="editorial-form" onSubmit={handleSubmit} noValidate>
            {feedback && (
              <div
                className={`form-alert ${feedback.type}`}
                role={feedback.type === 'error' ? 'alert' : 'status'}
              >
                {feedback.text}
              </div>
            )}

            <div className="form-field">
              <label className="form-label" htmlFor="name">
                Name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="form-input"
                placeholder="Your full name(s)"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="phone">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className="form-input"
                placeholder="647-000-0000"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="email">
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="weddingDate">
                Wedding Date
              </label>
              <input
                id="weddingDate"
                name="weddingDate"
                type="date"
                className="form-input"
                value={form.weddingDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="location">
                Wedding Location
              </label>
              <input
                id="location"
                name="location"
                type="text"
                className="form-input"
                placeholder="Toronto, Mexico, Aruba, etc."
                value={form.location}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="packageInterest">
                Collection Interest
              </label>
              <select
                id="packageInterest"
                name="packageInterest"
                className="form-select"
                value={form.packageInterest}
                onChange={handleChange}
              >
                <option value="">Select a package (optional)</option>
                <option value="Toronto Wedding Photography Packages (Starting at CAD 3,999)">
                  Toronto Wedding Package — Starting at CAD 3,999
                </option>
                <option value="Destination Wedding Photography Packages (Starting at CAD 4,999)">
                  Destination Wedding Package — Starting at CAD 4,999
                </option>
                <option value="Engagement / Pre-Wedding Photography Session (Starting at $4,999)">
                  Engagement / Pre-Wedding Session — Starting at $4,999
                </option>
              </select>
            </div>

            <div className="form-field full">
              <label className="form-label" htmlFor="message">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                placeholder="Tell Herman about your wedding vision, venue, timeline, or questions..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field full">
              <button type="submit" className="btn btn-dark" disabled={submitting}>
                <span className="live-dot" aria-hidden="true" />
                {submitting ? 'Sending Inquiry...' : 'Send Inquiry'}
              </button>
            </div>
          </form>
        </div>
      </section>

      <InstagramAndStoriesBand stories={stories} />
    </Layout>
  );
}
