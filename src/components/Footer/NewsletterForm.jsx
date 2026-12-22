"use client";

import { useState } from "react";

// No backend endpoint yet — prevents a page reload and shows a thank-you message.
// Add a fetch() call here once the endpoint is ready.
export default function NewsletterForm({ className = "ft-newsletter", placeholder = "Enter email", buttonText = "Subscribe" }) {
  const [done, setDone] = useState(false);

  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
        e.currentTarget.reset();
      }}
    >
      <input type="email" placeholder={done ? "Thank you for subscribing!" : placeholder} aria-label="Email" required />
      <button type="submit">{buttonText}</button>
    </form>
  );
}