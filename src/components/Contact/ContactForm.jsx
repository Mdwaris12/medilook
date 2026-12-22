"use client";

import { useState } from "react";

const API_BASE = `${process.env.NEXT_PUBLIC_WP_API_BASE || "https://app.medilook.in/wp-json"}/medilook/v1`;

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitForm = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email and message.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Invalid server response");
      }

      if (data?.success === true) {
        setSuccess("Thank you! We will contact you shortly.");
        setForm(EMPTY);
      } else {
        setError(data?.error || "Submission failed. Please try again later.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again or contact us on WhatsApp.");
      console.error("CONTACT FORM ERROR:", err);
    }
    setLoading(false);
  };

  return (
    <form className="ct-form" onSubmit={submitForm} noValidate>
      <div className="ct-row">
        <div className="ct-field">
          <label htmlFor="ct-name">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input id="ct-name" type="text" name="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="ct-field">
          <label htmlFor="ct-email">
            Email <span aria-hidden="true">*</span>
          </label>
          <input id="ct-email" type="email" name="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
        </div>
      </div>

      <div className="ct-row">
        <div className="ct-field">
          <label htmlFor="ct-phone">Phone</label>
          <input id="ct-phone" type="tel" name="phone" autoComplete="tel" placeholder="+91" value={form.phone} onChange={handleChange} />
        </div>
        <div className="ct-field">
          <label htmlFor="ct-subject">Subject</label>
          <input id="ct-subject" type="text" name="subject" placeholder="Product or requirement" value={form.subject} onChange={handleChange} />
        </div>
      </div>

      <div className="ct-field">
        <label htmlFor="ct-message">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea id="ct-message" name="message" rows={5} placeholder="Tell us what you need — products, quantity, delivery location…" value={form.message} onChange={handleChange} required />
      </div>

      <button type="submit" className="ct-submit" disabled={loading}>
        {loading ? "Sending…" : "Send Request"}
      </button>

      {success && (
        <p className="ct-alert ct-alert-success" role="status">
          {success}
        </p>
      )}
      {error && (
        <p className="ct-alert ct-alert-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}