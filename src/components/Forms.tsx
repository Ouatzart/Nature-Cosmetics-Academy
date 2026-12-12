import { useState } from 'react'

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
