import { useState } from 'react'
import { supabase } from '../supabase'
import './LandingPage.css'

const CALL_TIMES = [
  'Morning (8am–12pm)',
  'Afternoon (12pm–5pm)',
  'Evening (5pm–8pm)',
  'Anytime',
]

function LandingPage({ onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    best_time: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone is required'
    } else if (!/^\+?[\d\s\-().]{7,15}$/.test(form.phone.trim())) {
      newErrors.phone = 'Enter a valid phone number'
    }
    if (!form.address.trim()) newErrors.address = 'Property address is required'
    if (!form.best_time) newErrors.best_time = 'Please select a best time to call'
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)
    setSubmitError('')

    try {
      const { error } = await supabase.from('leads').insert([
        {
          name: form.name.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          best_time: form.best_time,
          source: 'phoenix-home-offer',
          created_at: new Date().toISOString(),
        },
      ])

      if (error) throw error

      onSubmit(form)
    } catch (err) {
      console.error('Submission error:', err)
      setSubmitError('Something went wrong. Please try again or call us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="landing">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <span className="logo">Phoenix Home Offer</span>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <div className="trust-badge">No Fees. No Repairs. No Hassle.</div>
          <h1 className="headline">
            Sell Your Phoenix Home Fast —<br />
            No Repairs, No Fees, Close in 7 Days
          </h1>
          <p className="subheadline">
            We buy houses in any condition, any situation. Get a fair cash offer today.
          </p>
          <div className="proof-strip">
            <span>✓ Close in as little as 7 days</span>
            <span>✓ No agent commissions</span>
            <span>✓ No repairs needed</span>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="form-section">
        <div className="form-card">
          <h2 className="form-title">Get Your Free Cash Offer</h2>
          <p className="form-subtitle">Fill out the form below — we'll call you within 24 hours.</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Your Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="John Smith"
                value={form.name}
                onChange={handleChange}
                className={errors.name ? 'error' : ''}
                autoComplete="name"
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="phone">Phone Number *</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="(602) 555-0100"
                value={form.phone}
                onChange={handleChange}
                className={errors.phone ? 'error' : ''}
                autoComplete="tel"
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>

            <div className="field">
              <label htmlFor="address">Property Address *</label>
              <input
                id="address"
                name="address"
                type="text"
                placeholder="123 Main St, Phoenix, AZ"
                value={form.address}
                onChange={handleChange}
                className={errors.address ? 'error' : ''}
                autoComplete="street-address"
              />
              {errors.address && <span className="field-error">{errors.address}</span>}
            </div>

            <div className="field">
              <label htmlFor="best_time">Best Time to Call *</label>
              <select
                id="best_time"
                name="best_time"
                value={form.best_time}
                onChange={handleChange}
                className={errors.best_time ? 'error' : ''}
              >
                <option value="">Select a time...</option>
                {CALL_TIMES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {errors.best_time && <span className="field-error">{errors.best_time}</span>}
            </div>

            {submitError && <p className="submit-error">{submitError}</p>}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Submitting...' : 'Get My Cash Offer →'}
            </button>

            <p className="privacy-note">
              🔒 Your information is private and never shared.
            </p>
          </form>
        </div>
      </section>

      {/* Social Proof */}
      <section className="social-proof">
        <div className="proof-inner">
          <h2>Why Phoenix Homeowners Choose Us</h2>
          <div className="testimonials">
            <div className="testimonial">
              <p>"Closed in 5 days. No hassle, fair price. Couldn't believe how easy it was."</p>
              <strong>— Maria T., South Phoenix</strong>
            </div>
            <div className="testimonial">
              <p>"Needed to move fast after a job change. They made it happen. Highly recommend."</p>
              <strong>— James R., Glendale</strong>
            </div>
            <div className="testimonial">
              <p>"No repairs, no open houses, no waiting. Just a fast, fair cash offer."</p>
              <strong>— Linda K., Tempe</strong>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="how-inner">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <h3>Submit Your Info</h3>
              <p>Fill out the form above with your property details.</p>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <h3>Get Your Offer</h3>
              <p>We call you within 24 hours with a fair, no-obligation cash offer.</p>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <h3>Close on Your Schedule</h3>
              <p>Pick your closing date. We can close in as little as 7 days.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Phoenix Home Offer. All rights reserved.</p>
        <p>We buy houses in Phoenix and surrounding areas.</p>
      </footer>
    </div>
  )
}

export default LandingPage
