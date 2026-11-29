"use client";
import React, { useState } from "react";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone, Send } from "lucide-react";

const initialForm = {
  firstName: "", lastName: "", email: "", phone: "", service: "",
  propertyType: "", budget: "", message: "", newsletter: false,
};

export default function ContactPage() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((previous) => ({ ...previous, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setStatus("Sending your message…");
    try {
      const response = await fetch("/api/sendemail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to send your message right now.");
      setStatus("Your message has been sent successfully. Our team will be in touch.");
      setFormData(initialForm);
    } catch (error) {
      setStatus(error.message || "An error occurred while sending the email.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="page-content premium-inner-page contact-page">
      <section className="page-header premium-page-hero">
        <div className="container">
          <span className="section-kicker section-kicker-light"><span></span> LET’S START A CONVERSATION</span>
          <h1>Let’s make clean energy <em>happen.</em></h1>
          <p>Tell us what you’re looking to power. Our team will help you explore a solar solution that fits.</p>
        </div>
      </section>
      <section className="section contact-page-section">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-7">
              <div className="contact-form contact-page-form">
                <span className="section-kicker"><span></span> SEND AN ENQUIRY</span>
                <h2>Tell us about your project.</h2>
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6"><label className="form-label" htmlFor="firstName">First name</label><input id="firstName" type="text" name="firstName" className="form-control" required value={formData.firstName} onChange={handleChange}/></div>
                    <div className="col-md-6"><label className="form-label" htmlFor="lastName">Last name</label><input id="lastName" type="text" name="lastName" className="form-control" required value={formData.lastName} onChange={handleChange}/></div>
                    <div className="col-md-6"><label className="form-label" htmlFor="email">Email</label><input id="email" type="email" name="email" className="form-control" required value={formData.email} onChange={handleChange}/></div>
                    <div className="col-md-6"><label className="form-label" htmlFor="phone">Phone number</label><input id="phone" type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange}/></div>
                    <div className="col-md-6"><label className="form-label" htmlFor="service">Service interest</label><select id="service" name="service" className="form-control" value={formData.service} onChange={handleChange}><option value="">Select a service</option><option value="residential">Residential Solar</option><option value="commercial">Commercial Solar</option><option value="industrial">Industrial Rooftop Solar</option><option value="epc">EPC Solutions</option><option value="maintenance">O&M and Asset Management</option><option value="consulting">Consulting and Re-engineering</option></select></div>
                    <div className="col-md-6"><label className="form-label" htmlFor="propertyType">Property type</label><select id="propertyType" name="propertyType" className="form-control" value={formData.propertyType} onChange={handleChange}><option value="">Select property type</option><option value="residential">Residential</option><option value="commercial">Commercial</option><option value="industrial">Industrial</option><option value="agricultural">Agricultural</option></select></div>
                    <div className="col-md-6"><label className="form-label" htmlFor="budget">Budget range</label><select id="budget" name="budget" className="form-control" value={formData.budget} onChange={handleChange}><option value="">Select budget range</option><option value="under-10k">Under ₹10,000</option><option value="10k-25k">₹10,000 – ₹25,000</option><option value="25k-50k">₹25,000 – ₹50,000</option><option value="50k-100k">₹50,000 – ₹100,000</option><option value="over-100k">Over ₹100,000</option></select></div>
                    <div className="col-12"><label className="form-label" htmlFor="message">Project details</label><textarea id="message" name="message" className="form-control" rows="5" value={formData.message} onChange={handleChange} placeholder="Share a few details about your site, energy needs or project…"/></div>
                  </div>
                  <div className="form-check contact-newsletter"><input id="newsletter" type="checkbox" name="newsletter" className="form-check-input" checked={formData.newsletter} onChange={handleChange}/><label className="form-check-label" htmlFor="newsletter">Subscribe to our newsletter</label></div>
                  <div className="contact-page-submit-row"><button type="submit" className="btn-submit" disabled={isLoading}>{isLoading ? "Sending…" : "Send enquiry"} <Send size={16}/></button><small>Your information will be used to respond to this enquiry.</small></div>
                  {status && <p role="status" aria-live="polite" className="contact-status">{status}</p>}
                </form>
              </div>
            </div>
            <div className="col-lg-5">
              <aside className="contact-page-aside">
                <span className="section-kicker section-kicker-light"><span></span> GET IN TOUCH</span>
                <h2>We’re here to help.</h2>
                <div className="contact-detail"><span className="contact-detail-icon"><MapPin size={19}/></span><span><strong>Visit our office</strong><small>Plot No. 64, G2 Lakshmi Nagar, Eurasia Foundation, 200 ft Service Road, Anakaputhur, Chennai-600070</small></span></div>
                <div className="contact-detail"><span className="contact-detail-icon"><Phone size={19}/></span><span><strong>Call us</strong><small><a href="tel:+919750402731">+91 97504 02731</a><br/><a href="tel:+919790866659">+91 97908 66659</a><br/><a href="tel:+918056465693">+91 80564 65693</a></small></span></div>
                <div className="contact-detail"><span className="contact-detail-icon"><Mail size={19}/></span><span><strong>Email us</strong><small><a href="mailto:universalsolarpower2020@gmail.com">universalsolarpower2020@gmail.com</a></small></span></div>
                <div className="contact-detail"><span className="contact-detail-icon"><Clock3 size={19}/></span><span><strong>Office hours</strong><small>Monday – Saturday · 9:00 AM – 6:00 PM</small></span></div>
                <a className="contact-aside-link" href="https://www.google.com/maps/search/?api=1&query=Anakaputhur%2C+Chennai" target="_blank" rel="noreferrer">Find us in Anakaputhur <ArrowUpRight size={17}/></a>
              </aside>
            </div>
          </div>
          <div className="contact-map-card">
            <div className="contact-map-heading"><span><small>FIND OUR OFFICE</small><strong>Anakaputhur, Chennai</strong></span><a href="https://www.google.com/maps/search/?api=1&query=Anakaputhur%2C+Chennai" target="_blank" rel="noreferrer">Open in Maps <ArrowUpRight size={16}/></a></div>
            <div className="contact-map"><iframe title="Universal Solar Power Solutions location in Anakaputhur, Chennai" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5815307159947!2d80.12294!3d12.936715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525e7c4f3dbbf3%3A0x93d7e1e7c0a9e0e3!2sAnakaputhur%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1635936000000!5m2!1sen!2sin" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>
          </div>
        </div>
      </section>
    </main>
  );
}
