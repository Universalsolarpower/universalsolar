'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Clock3, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';

export default function Contact() {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!message.trim()) {
      setStatus('Please enter a message.');
      return;
    }
    setIsLoading(true);
    setStatus('Sending your message…');
    try {
      const response = await fetch('/api/sendcontact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message.trim() }),
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) throw new Error('Unexpected server response.');
      const data = await response.json();
      if (data?.error) throw new Error(data.error);
      setStatus('Thanks — your message has been sent.');
      setMessage('');
    } catch (error) {
      setStatus(error.message || 'Unable to send your message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="section contact-section premium-contact">
      <div className="container">
        <div className="contact-banner">
          <div className="contact-banner-glow" aria-hidden="true"></div>
          <div className="contact-banner-copy">
            <span className="section-kicker section-kicker-light"><span></span> START A CONVERSATION</span>
            <h2>Ready to make the move to <em>solar?</em></h2>
            <p>Tell us about your site and energy requirements. Let’s discuss the right next step for your project.</p>
          </div>
          <a href="tel:+919750402731" className="contact-banner-button">Talk to our team <ArrowUpRight size={18} /></a>
        </div>

        <div className="row g-4 contact-layout">
          <div className="col-lg-5">
            <div className="contact-info premium-contact-info">
              <span className="section-kicker"><span></span> GET IN TOUCH</span>
              <h3>Let’s start with a conversation.</h3>
              <p className="contact-info-lead">Reach out to our team for solar project enquiries, service information and support.</p>
              <div className="contact-detail"><span className="contact-detail-icon"><MapPin size={19} /></span><span><strong>Visit our office</strong><small>Plot No. 64, G2 Lakshmi Nagar, Eurasia Foundation, 200 ft Service Road, Anakaputhur, Chennai-600070</small></span></div>
              <div className="contact-detail"><span className="contact-detail-icon"><Phone size={19} /></span><span><strong>Call us</strong><small><a href="tel:+919750402731">+91 97504 02731</a><br/><a href="tel:+919790866659">+91 97908 66659</a><br/><a href="tel:+918056465693">+91 80564 65693</a></small></span></div>
              <div className="contact-detail"><span className="contact-detail-icon"><Mail size={19} /></span><span><strong>Email us</strong><small><a href="mailto:universalsolarpower2020@gmail.com">universalsolarpower2020@gmail.com</a></small></span></div>
              <div className="contact-detail"><span className="contact-detail-icon"><Clock3 size={19} /></span><span><strong>Office hours</strong><small>Monday – Saturday · 9:00 AM – 6:00 PM</small></span></div>
              <a className="contact-map-link" href="https://www.google.com/maps/search/?api=1&query=Anakaputhur%2C+Chennai" target="_blank" rel="noreferrer">Find us in Anakaputhur <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="contact-form premium-contact-form">
              <div className="contact-form-heading">
                <span className="contact-form-icon"><Sparkles size={19} /></span>
                <span><small>PROJECT ENQUIRY</small><strong>Tell us what you’re planning.</strong></span>
              </div>
              <form onSubmit={handleSubmit}>
                <label className="form-label" htmlFor="project-message">How can we help?</label>
                <textarea id="project-message" className="form-control contact-message" rows="7" placeholder="Share a few details about your site, energy needs or solar project…" value={message} onChange={(event) => setMessage(event.target.value)} required disabled={isLoading}></textarea>
                <div className="contact-form-submit-row">
                  <small>Our team will get back to you using your submitted enquiry details.</small>
                  <button type="submit" className="btn-submit contact-submit" disabled={isLoading}>{isLoading ? 'Sending…' : 'Send enquiry'} <Send size={16} /></button>
                </div>
                {status && <p className="contact-status" role="status" aria-live="polite">{status}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
