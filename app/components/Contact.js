'use client'
import React, { useState } from 'react'

export default function Contact() {
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!message.trim()) { setStatus('Please enter a message'); return }
    setIsLoading(true)
    setStatus('Sending...')
    try {
      const res = await fetch('/api/sendcontact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message.trim() }),
      })
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
      const contentType = res.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) throw new Error('Response is not JSON')
      const data = await res.json()
      if (res.status === 200) { setStatus('Message sent successfully!'); setMessage('') }
      else setStatus(`Failed: ${data.error || 'Unknown error'}`)
    } catch (error) {
      console.error('Error:', error)
      setStatus(error.message.includes('405') ? 'API route not found. Check your file structure.' : error.message.includes('JSON') ? 'Server error. Check console for details.' : 'Failed to send message. Please try again.')
    } finally { setIsLoading(false) }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <span className="contact-kicker-home">START A CONVERSATION</span>
        <h2 className="section-title" data-aos="fade-up">Let’s discuss your solar project.</h2>
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="contact-info">
              <h3 className="h4 mb-4">Contact Information</h3>
              <div className="contact-item mb-3"><i className="fas fa-map-marker-alt text-primary"></i><span>Plot No. 64, G2 Lakshmi Nagar, Eurasia Foundation, 200 ft Service Road, Anakaputhur, Chennai-600070</span></div>
              <div className="contact-item mb-3"><i className="fas fa-phone text-primary"></i><span><a href="tel:+919750402731">+91 97504 02731</a><br/><a href="tel:+919790866659">+91 97908 66659</a><br/><a href="tel:+918056465693">+91 80564 65693</a></span></div>
              <div className="contact-item mb-3"><i className="fas fa-envelope text-primary"></i><a href="mailto:universalsolarpower2020@gmail.com">universalsolarpower2020@gmail.com</a></div>
              <div className="contact-item mb-4"><i className="fas fa-clock text-primary"></i><span>Mon - Sat: 9:00 AM - 6:00 PM</span></div>
              <div className="map-container"><iframe title="Universal Solar Power Solutions office location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5815307159947!2d80.12294!3d12.936715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525e7c4f3dbbf3%3A0x93d7e1e7c0a9e0e3!2sAnakaputhur%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1635936000000!5m2!1sen!2sin" width="100%" height="220" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe></div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="contact-form">
              <h3 className="h4 mb-4">Send Us a Message</h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-3"><textarea className="form-control" rows="6" placeholder="Tell us about your site, energy needs or project…" value={message} onChange={(e) => setMessage(e.target.value)} required disabled={isLoading}></textarea></div>
                <button type="submit" className="btn btn-submit w-100" disabled={isLoading}>{isLoading ? 'Sending...' : 'Send Message'}</button>
                {status && <div role="status" aria-live="polite" className={`mt-3 alert ${status.includes('success') ? 'alert-success' : 'alert-secondary'}`}>{status}</div>}
              </form>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        .contact-kicker-home { display:block; color:#39856b; text-align:center; font-size:.72rem; font-weight:800; letter-spacing:.16em; margin-bottom:10px; }
        .contact-item { display:flex; gap:12px; align-items:flex-start; }
        .contact-item i { min-width:18px; margin-top:5px; }
        .contact-item a { color:#526c79; text-decoration:none; }
        .contact-item a:hover { color:#39856b; }
        .contact-info h3,.contact-form h3 { color:#0a2639; font-weight:800; }
        .map-container iframe { display:block; border-radius:16px; overflow:hidden; }
      `}</style>
    </section>
  )
}
