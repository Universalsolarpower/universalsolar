"use client";
import React, { useState } from "react";
import { FaPaperPlane, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from "react-icons/fa";

const initialForm = {
  firstName: "", lastName: "", email: "", phone: "", service: "",
  propertyType: "", budget: "", message: "", newsletter: false,
};

export default function ContactPage() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("Sending your message…");
    try {
      const res = await fetch("/api/sendemail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Unable to send your message right now.");
      setStatus("Your message has been sent successfully. Our team will be in touch.");
      setFormData(initialForm);
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus(error.message || "An error occurred while sending the email.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="page-content contact-page">
      <div className="page-header">
        <div className="container">
          <div className="row justify-content-center text-center"><div className="col-lg-8">
            <span className="contact-overline">LET’S START A CONVERSATION</span>
            <h1>Let’s make clean energy happen.</h1>
            <p>Tell us what you’re looking to power. Our team will help you explore a solar solution that fits.</p>
          </div></div>
        </div>
      </div>
      <div className="container section-padding">
        <div className="row g-4 align-items-start">
          <div className="col-lg-8">
            <div className="contact-form fade-in">
              <span className="contact-kicker">SEND AN ENQUIRY</span>
              <h2 className="h3 mb-4">Tell us about your project</h2>
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3"><label className="form-label" htmlFor="firstName">First Name</label><input id="firstName" type="text" name="firstName" className="form-control" required value={formData.firstName} onChange={handleChange} /></div>
                  <div className="col-md-6 mb-3"><label className="form-label" htmlFor="lastName">Last Name</label><input id="lastName" type="text" name="lastName" className="form-control" required value={formData.lastName} onChange={handleChange} /></div>
                </div>
                <div className="row">
                  <div className="col-md-6 mb-3"><label className="form-label" htmlFor="email">Email</label><input id="email" type="email" name="email" className="form-control" required value={formData.email} onChange={handleChange} /></div>
                  <div className="col-md-6 mb-3"><label className="form-label" htmlFor="phone">Phone Number</label><input id="phone" type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} /></div>
                </div>
                <div className="mb-3"><label className="form-label" htmlFor="service">Service Interest</label><select id="service" name="service" className="form-control" value={formData.service} onChange={handleChange}><option value="">Select a service</option><option value="residential">Residential Solar</option><option value="commercial">Commercial Solar</option><option value="storage">Energy Storage</option><option value="maintenance">Maintenance</option><option value="consulting">Energy Consulting</option><option value="monitoring">Smart Monitoring</option></select></div>
                <div className="row">
                  <div className="col-md-6 mb-3"><label className="form-label" htmlFor="propertyType">Property Type</label><select id="propertyType" name="propertyType" className="form-control" value={formData.propertyType} onChange={handleChange}><option value="">Select property type</option><option value="residential">Residential</option><option value="commercial">Commercial</option><option value="industrial">Industrial</option><option value="agricultural">Agricultural</option></select></div>
                  <div className="col-md-6 mb-3"><label className="form-label" htmlFor="budget">Budget Range</label><select id="budget" name="budget" className="form-control" value={formData.budget} onChange={handleChange}><option value="">Select budget range</option><option value="under-10k">Under ₹10,000</option><option value="10k-25k">₹10,000 - ₹25,000</option><option value="25k-50k">₹25,000 - ₹50,000</option><option value="50k-100k">₹50,000 - ₹100,000</option><option value="over-100k">Over ₹100,000</option></select></div>
                </div>
                <div className="mb-3"><label className="form-label" htmlFor="message">Message</label><textarea id="message" name="message" className="form-control" rows="5" value={formData.message} onChange={handleChange} placeholder="Share a few details about your energy needs…"></textarea></div>
                <div className="form-check mb-4"><input id="newsletter" type="checkbox" name="newsletter" className="form-check-input" checked={formData.newsletter} onChange={handleChange} /><label className="form-check-label" htmlFor="newsletter">Subscribe to our newsletter</label></div>
                <button type="submit" className="btn btn-primary contact-submit" disabled={isLoading}><FaPaperPlane className="me-2" />{isLoading ? "Sending…" : "Send Enquiry"}</button>
                {status && <p role="status" aria-live="polite" className={`mt-3 mb-0 ${status.includes("successfully") ? "text-success" : "text-muted"}`}>{status}</p>}
              </form>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="contact-side-card">
              <span className="contact-kicker">GET IN TOUCH</span>
              <h3 className="h4 mb-4">We’re here to help.</h3>
              <div className="contact-detail"><span className="contact-detail-icon"><FaMapMarkerAlt /></span><div><strong>Visit Our Office</strong><p>Plot No. 64, G2 Lakshmi Nagar, Eurasia Foundation, 200 ft Service Road, Anakaputhur, Chennai-600070</p></div></div>
              <div className="contact-detail"><span className="contact-detail-icon"><FaPhone /></span><div><strong>Call Us</strong><p><a href="tel:+919750402731">+91 97504 02731</a><br/><a href="tel:+919790866659">+91 97908 66659</a><br/><a href="tel:+918056465693">+91 80564 65693</a></p></div></div>
              <div className="contact-detail"><span className="contact-detail-icon"><FaEnvelope /></span><div><strong>Email Us</strong><p><a href="mailto:universalsolarpower2020@gmail.com">universalsolarpower2020@gmail.com</a></p></div></div>
              <div className="contact-detail"><span className="contact-detail-icon"><FaClock /></span><div><strong>Office Hours</strong><p>Monday – Saturday<br/>9:00 AM – 6:00 PM</p></div></div>
            </div>
          </div>
        </div>
        <div className="glass-card mt-5 p-3 p-md-4">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3"><div><span className="contact-kicker">FIND OUR OFFICE</span><h3 className="h5 mb-0">Anakaputhur, Chennai</h3></div><a className="map-open-link" href="https://www.google.com/maps/search/?api=1&query=Anakaputhur%2C+Chennai" target="_blank" rel="noreferrer">Open in Maps ↗</a></div>
          <div className="contact-map"><iframe title="Universal Solar Power Solutions location in Anakaputhur, Chennai" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5815307159947!2d80.12294!3d12.936715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525e7c4f3dbbf3%3A0x93d7e1e7c0a9e0e3!2sAnakaputhur%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1635936000000!5m2!1sen!2sin" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe></div>
        </div>
      </div>
      <style jsx>{`
        .contact-overline { color:#f4bd39; font-size:.72rem; font-weight:800; letter-spacing:.17em; }
        .contact-kicker { color:#39856b; font-size:.72rem; font-weight:800; letter-spacing:.15em; display:inline-block; margin-bottom:12px; }
        .contact-form { padding:clamp(24px,4vw,42px); }
        .contact-form h2 { font-weight:800; }
        .form-label { color:#143449; font-size:.88rem; font-weight:700; }
        .contact-submit { display:inline-flex; align-items:center; padding:14px 25px; }
        .contact-side-card { position:sticky; top:105px; border-radius:26px; padding:30px; background:linear-gradient(145deg,#0b2a3e,#15566a); color:#fff; box-shadow:0 22px 55px rgba(10,38,57,.2); }
        .contact-side-card h3,.contact-side-card strong { color:#fff; }
        .contact-detail { display:flex; gap:14px; padding:18px 0; border-top:1px solid rgba(255,255,255,.12); }
        .contact-detail-icon { flex-shrink:0; width:42px; height:42px; display:grid; place-items:center; background:rgba(244,189,57,.16); color:#f4bd39; border-radius:13px; }
        .contact-detail p { color:rgba(255,255,255,.72); font-size:.88rem; margin:5px 0 0; overflow-wrap:anywhere; }
        .contact-detail a { color:rgba(255,255,255,.82); text-decoration:none; }
        .contact-detail a:hover { color:#f4bd39; }
        .contact-map { height:360px; overflow:hidden; border-radius:17px; }
        .map-open-link { color:#123b57; font-size:.88rem; font-weight:700; text-decoration:none; border-bottom:1px solid #f4bd39; }
        @media(max-width:991px){ .contact-side-card{position:static;} }
        @media(max-width:575px){ .contact-map{height:280px;} }
      `}</style>
    </section>
  );
}
