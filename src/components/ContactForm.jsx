import React, { useState } from "react";
import { Send } from "lucide-react";
import { siteConfig } from "../config";
import { trackEvent } from "../lib/analytics";

const initialValues = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.subject.trim()) {
    errors.subject = "Please add a subject.";
  }
  if (!values.message.trim()) {
    errors.message = "Please write a short message.";
  } else if (values.message.trim().length < 20) {
    errors.message = "Please add at least 20 characters.";
  }

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    if (status.type !== "idle") {
      setStatus({ type: "idle", message: "" });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: "error", message: "Please fix the highlighted fields." });
      return;
    }

    if (values.website.trim()) {
      setStatus({
        type: "success",
        message: "Thanks — your message has been received.",
      });
      setValues(initialValues);
      return;
    }

    if (!siteConfig.contact.endpoint) {
      setStatus({
        type: "error",
        message:
          "The contact form is not connected yet. Add VITE_FORMSPREE_ENDPOINT to the environment configuration.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch(siteConfig.contact.endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.fullName.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("The contact service returned an error.");
      }

      setStatus({
        type: "success",
        message: "Thanks — your message was sent successfully.",
      });
      setValues(initialValues);
      trackEvent("contact_form_submission", { provider: "formspree" });
    } catch {
      setStatus({
        type: "error",
        message:
          "Something went wrong while sending your message. Please try again or email me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form-heading">
        <div>
          <span className="project-number">SEND A MESSAGE</span>
          <h3>Let&apos;s connect.</h3>
        </div>
        <Send size={19} aria-hidden="true" />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            required
          />
          {errors.fullName && (
            <small id="fullName-error" className="form-error">
              {errors.fullName}
            </small>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
          {errors.email && (
            <small id="email-error" className="form-error">
              {errors.email}
            </small>
          )}
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={handleChange}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            required
          />
          {errors.subject && (
            <small id="subject-error" className="form-error">
              {errors.subject}
            </small>
          )}
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="6"
            value={values.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            required
          />
          {errors.message && (
            <small id="message-error" className="form-error">
              {errors.message}
            </small>
          )}
        </div>

        <div className="honeypot" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex="-1"
            autoComplete="off"
            value={values.website}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="contact-form-footer">
        <p
          className={"form-status " + status.type}
          aria-live="polite"
        >
          {status.message}
        </p>
        <button
          className="button button-primary"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending..." : "Send message"}
          <Send size={16} />
        </button>
      </div>
    </form>
  );
}
