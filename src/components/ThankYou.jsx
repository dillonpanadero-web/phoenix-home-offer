import './ThankYou.css'

function ThankYou({ name }) {
  return (
    <div className="thankyou">
      <div className="ty-card">
        <div className="ty-icon">✓</div>
        <h1>Thank You{name ? `, ${name.split(' ')[0]}` : ''}!</h1>
        <p className="ty-msg">
          We received your information and will call you within <strong>24 hours</strong> with
          your free cash offer.
        </p>
        <div className="ty-details">
          <p>In the meantime:</p>
          <ul>
            <li>Check your phone — we'll call from a local Phoenix number</li>
            <li>No need to do anything else — we handle everything</li>
            <li>No obligation — our offer is completely free</li>
          </ul>
        </div>
        <p className="ty-footer">Questions? We're here to help.</p>
      </div>
    </div>
  )
}

export default ThankYou
