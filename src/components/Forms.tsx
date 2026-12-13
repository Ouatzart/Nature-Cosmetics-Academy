import { useState } from 'react'

export function PaymentRegionStrip() {
  return <section className="payment-strip" aria-label="Country and payment information">
    <div className="container payment-strip-inner">
      <label className="payment-region">
        <span>Country/region</span>
        <select defaultValue="LT">
          <option value="MA">Morocco</option>
          <option value="US">United States</option>
          <option value="CA">Canada</option>
          <option value="AU">Australia</option>
          <option value="IN">India</option>
          <option value="CN">China</option>
          <option value="JP">Japan</option>
          <option value="DE">Germany</option>
          <option value="FR">France</option>
          <option value="ES">Spain</option>
          <option value="IT">Italy</option>
          <option value="NL">Netherlands</option>
          <option value="BR">Brazil</option>
          <option value="MX">Mexico</option>
          <option value="ZA">South Africa</option>
          <option value="TR">Turkey</option>
          <option value="LT">Lithuania</option>
          <option value="PL">Poland</option>
          <option value="GB">United Kingdom</option>
          <option value="SA">Saudi Arabia</option>
          <option value="AE">United Arab Emirates</option>
          <option value="QA">Qatar</option>
          <option value="KW">Kuwait</option>
          <option value="BH">Bahrain</option>
          <option value="OM">Oman</option>
          <option value="JO">Jordan</option>
          <option value="LB">Lebanon</option>
          <option value="EG">Egypt</option>
        </select>
      </label>
      <div className="payment-methods">
        <div className="payment-methods-list" role="list" aria-label="Payment methods preview">
          <span className="payment-badge payment-amex" role="listitem" aria-label="American Express">AMEX</span>
          <span className="payment-badge payment-apple" role="listitem">Apple Pay</span>
          <span className="payment-badge payment-discover" role="listitem">DISCOVER</span>
          <span className="payment-badge payment-google" role="listitem"><b>G</b> Pay</span>
          <span className="payment-badge payment-mastercard" role="listitem" aria-label="Mastercard"><i /><i /></span>
          <span className="payment-badge payment-shop" role="listitem">shop</span>
          <span className="payment-badge payment-visa" role="listitem">VISA</span>
        </div>
        <p>Prices remain in USD. Payment options are a preview; checkout isn’t connected yet.</p>
      </div>
    </div>
  </section>
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    setSubmitted(true)
  }
  return submitted
    ? <div className="success-panel" role="status"><strong>Thanks for reaching out.</strong><p>Your message is ready. This demonstration form does not send or store submissions yet.</p><button className="text-link" onClick={() => setSubmitted(false)}>Send another message</button></div>
    : <form className="contact-form" onSubmit={submit}>
      <label>Your name<input name="name" required minLength={2} placeholder="Name" /></label>
      <label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label>
      <label>What can we help with?<select name="topic" defaultValue="General enquiry"><option>General enquiry</option><option>Courses</option><option>Shop and orders</option><option>Partnerships</option></select></label>
      <label>Your message<textarea name="message" rows={5} required minLength={10} placeholder="Tell us a little more..." /></label>
      <button className="button button-dark" type="submit">Send message <span>↗</span></button>
    </form>
}
