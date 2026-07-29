"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

const inputClasses =
  "w-full border-b border-charcoal bg-transparent py-4 text-base outline-none transition-colors focus:border-warm-grey";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("Residential");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${name || "website"} — ${projectType}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:hello@fourseasons.co.za?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label htmlFor="name" className="text-xs uppercase tracking-[0.15em] text-charcoal">
          Full Name
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="email" className="text-xs uppercase tracking-[0.15em] text-charcoal">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="projectType" className="text-xs uppercase tracking-[0.15em] text-charcoal">
          Project Type
        </label>
        <select
          id="projectType"
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          className={`${inputClasses} appearance-none`}
        >
          <option>Residential</option>
          <option>Commercial</option>
          <option>Hospitality</option>
          <option>Interiors</option>
          <option>Public</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="text-xs uppercase tracking-[0.15em] text-charcoal">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClasses} resize-none`}
        />
      </div>

      <button
        type="submit"
        data-cursor-hover
        className="group flex items-center gap-3 bg-charcoal px-10 py-5 text-xs uppercase tracking-[0.2em] text-off-white transition-all duration-300 hover:bg-warm-grey"
      >
        Send Message
        <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
      </button>

      <AnimatePresence>
        {sent && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm text-warm-grey"
          >
            Your email client should now be open — thank you for reaching out.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
