import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";

const countries = [
  { name: "United Kingdom", code: "+44", flag: "🇬🇧" },
  { name: "United States", code: "+1", flag: "🇺🇸" },
  { name: "Canada", code: "+1", flag: "🇨🇦" },
  { name: "Australia", code: "+61", flag: "🇦🇺" },
  { name: "New Zealand", code: "+64", flag: "🇳🇿" },
  { name: "Ireland", code: "+353", flag: "🇮🇪" },
  { name: "United Arab Emirates", code: "+971", flag: "🇦🇪" },
  { name: "Saudi Arabia", code: "+966", flag: "🇸🇦" },
  { name: "Qatar", code: "+974", flag: "🇶🇦" },
  { name: "Kuwait", code: "+965", flag: "🇰🇼" },
  { name: "Bahrain", code: "+973", flag: "🇧🇭" },
  { name: "Oman", code: "+968", flag: "🇴🇲" },
  { name: "Egypt", code: "+20", flag: "🇪🇬" },
  { name: "Jordan", code: "+962", flag: "🇯🇴" },
  { name: "Pakistan", code: "+92", flag: "🇵🇰" },
  { name: "India", code: "+91", flag: "🇮🇳" },
  { name: "South Africa", code: "+27", flag: "🇿🇦" },
  { name: "Germany", code: "+49", flag: "🇩🇪" },
  { name: "France", code: "+33", flag: "🇫🇷" },
  { name: "Italy", code: "+39", flag: "🇮🇹" },
  { name: "Netherlands", code: "+31", flag: "🇳🇱" },
  { name: "Sweden", code: "+46", flag: "🇸🇪" },
  { name: "Norway", code: "+47", flag: "🇳🇴" },
  { name: "Denmark", code: "+45", flag: "🇩🇰" },
  { name: "Switzerland", code: "+41", flag: "🇨🇭" },
  { name: "Turkey", code: "+90", flag: "🇹🇷" },
  { name: "Malaysia", code: "+60", flag: "🇲🇾" },
  { name: "Singapore", code: "+65", flag: "🇸🇬" },
  { name: "Other", code: "", flag: "🌍" },
];

const subjects = [
  "Arabic Courses",
  "Quran Courses",
  "Tajweed",
  "Islamic Studies",
  "Pricing & Plans",
  "Free Trial",
  "General Inquiry",
  "Other",
];

export default function ContactPage() {
  const [country, setCountry] = useState("United Kingdom");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const selectedCountry =
    countries.find((item) => item.name === country) ?? countries[0];

  function handleCountryChange(value: string) {
    setCountry(value);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const fullName = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const whatsapp = String(formData.get("whatsapp") || "").trim();
    const selectedSubject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    try {
      const response = await fetch("/api/send-contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          whatsapp,
          country,
          countryCode: selectedCountry.code,
          subject: selectedSubject,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to send your message."
        );
      }

      setSubmitted(true);
      form.reset();
      setCountry("United Kingdom");
    } catch (error) {
      console.error("Contact form submission error:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="section-eyebrow">CONTACT EZ ARABIC ACADEMY</span>

          <h1>We’re Here to Help.</h1>

          <p>
            Have a question about our courses, pricing, or learning options?
            Get in touch with EZ Arabic Academy and we’ll be happy to help.
          </p>
        </div>
      </section>

      <section className="contact-main-section">
        <div className="contact-container contact-grid">
          <div className="contact-info">
            <div className="contact-section-heading">
              <span className="section-eyebrow">GET IN TOUCH</span>
              <h2>Let’s Talk.</h2>
              <p>
                Whether you are exploring your options or ready to begin,
                we’re here to answer your questions.
              </p>
            </div>

            <div className="contact-info-list">
              <a
                href="https://wa.me/201501595018"
                target="_blank"
                rel="noreferrer"
                className="contact-info-card"
              >
                <span className="contact-info-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 11.5a8.5 8.5 0 0 1-12.9 7.3L4 20l1.3-3.1A8.5 8.5 0 1 1 20 11.5Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <path
                      d="M8.6 8.4c.2-.3.4-.3.7-.3h.5c.2 0 .4.1.5.4l.6 1.4c.1.3.1.5-.1.7l-.5.6c.6 1.1 1.5 2 2.6 2.6l.6-.5c.2-.2.4-.2.7-.1l1.4.6c.3.1.4.3.4.5v.5c0 .3-.1.5-.3.7-.3.3-.8.5-1.3.5-2.7-.2-6.1-3.6-6.3-6.3-.1-.5.1-1 .5-1.3Z"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <span className="contact-info-copy">
                  <strong>WhatsApp</strong>
                  <span>+20 150 159 5018</span>
                </span>

                <span className="contact-info-arrow">↗</span>
              </a>

              <a
                href="mailto:ezarabic2024@gmail.com"
                className="contact-info-card"
              >
                <span className="contact-info-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect
                      x="3.5"
                      y="5"
                      width="17"
                      height="14"
                      rx="2.5"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <path
                      d="m5 7 7 5.2L19 7"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <span className="contact-info-copy">
                  <strong>Email</strong>
                  <span>ezarabic2024@gmail.com</span>
                </span>

                <span className="contact-info-arrow">↗</span>
              </a>

              <div className="contact-info-card contact-social-card">
                <span className="contact-info-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M8 3.5h8A4.5 4.5 0 0 1 20.5 8v8a4.5 4.5 0 0 1-4.5 4.5H8A4.5 4.5 0 0 1 3.5 16V8A4.5 4.5 0 0 1 8 3.5Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3.5"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <circle
                      cx="17.4"
                      cy="6.8"
                      r="1"
                      fill="currentColor"
                    />
                  </svg>
                </span>

                <span className="contact-info-copy">
                  <strong>Follow Us</strong>

                  <span className="contact-social-links">
                    <a
                      href="https://www.facebook.com/ezarabic4you"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Facebook
                    </a>

                    <a
                      href="https://instagram.com/ezarabic4you"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Instagram
                    </a>
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success">
                <div className="contact-success-icon" aria-hidden="true">
                  ✓
                </div>

                <span className="section-eyebrow">MESSAGE RECEIVED</span>

                <h2>Thank You for Getting in Touch.</h2>

                <p>
                  Your message has been sent successfully. We’ll get back to
                  you as soon as possible.
                </p>

                <button
                  type="button"
                  className="contact-success-button"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <div className="contact-form-heading">
                  <span className="section-eyebrow">SEND US A MESSAGE</span>
                  <h2>How Can We Help?</h2>
                  <p>
                    Complete the form below and our team will get back to you.
                  </p>
                </div>

                {errorMessage && (
                  <div className="contact-error-message" role="alert">
                    {errorMessage}
                  </div>
                )}

                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-form-row">
                    <div className="contact-field">
                      <label htmlFor="contact-fullName">Full Name</label>
                      <input
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        required
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-email">Email Address</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        autoComplete="email"
                        required
                      />
                    </div>
                  </div>

                  <div className="contact-form-row">
                    <div className="contact-field">
                      <label htmlFor="contact-whatsapp">WhatsApp Number</label>

                      <div className="contact-phone-field">
                        <div className="contact-country-code">
                          <span className="contact-phone-flag">
                            {selectedCountry.flag}
                          </span>

                          <select
                            value={country}
                            onChange={(event) =>
                              handleCountryChange(event.target.value)
                            }
                            aria-label="WhatsApp country code"
                            className="contact-country-code-select"
                          >
                            {countries.map((item) => (
                              <option key={item.name} value={item.name}>
                                {item.flag} {item.code || "Other"} —{" "}
                                {item.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <input
                          id="contact-whatsapp"
                          name="whatsapp"
                          type="tel"
                          inputMode="numeric"
                          pattern="[0-9]{6,15}"
                          minLength={6}
                          maxLength={15}
                          placeholder="Enter your WhatsApp number"
                          autoComplete="tel"
                          required
                          onChange={(event) => {
                            event.target.value =
                              event.target.value.replace(/\D/g, "");
                          }}
                        />
                      </div>
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-country">Country</label>

                      <select
                        id="contact-country"
                        name="country"
                        value={country}
                        onChange={(event) =>
                          handleCountryChange(event.target.value)
                        }
                        required
                      >
                        {countries.map((item) => (
                          <option key={item.name} value={item.name}>
                            {item.flag} {item.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-subject">Subject</label>

                    <select
                      id="contact-subject"
                      name="subject"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>

                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-message">Message</label>

                    <textarea
                      id="contact-message"
                      name="message"
                      rows={6}
                      placeholder="Write your message here..."
                      required
                    />
                  </div>

                  <div className="contact-form-footer">
                    <p>
                      We respect your privacy and will only use your details
                      to respond to your inquiry.
                    </p>

                    <button
                      type="submit"
                      className="contact-submit-button"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="contact-cta-inner">
          <div className="contact-cta-content">
            <span className="contact-cta-label">READY TO BEGIN?</span>

            <h2>Start Your Learning Journey Today.</h2>

            <p>
              Book your free trial and discover a learning experience built
              around you.
            </p>

            <div className="contact-cta-actions">
              <Link to="/free-trial" className="contact-cta-primary">
                Book a Free Trial
              </Link>

              <Link to="/courses" className="contact-cta-secondary">
                Explore Our Courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}