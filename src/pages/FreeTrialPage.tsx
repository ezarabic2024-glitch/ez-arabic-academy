import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";

type Country = {
  name: string;
  code: string;
  flag: string;
};

const countries: Country[] = [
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
  { name: "Spain", code: "+34", flag: "🇪🇸" },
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

const courses = [
  "Arabic Reading",
  "Arabic Conversation",
  "Understanding the Qur'an",
  "Quran Reading",
  "Quran Memorization",
  "Ijazah",
  "Tajweed",
  "ما لا يسع الطفل المسلم جهله",
  "Islamic Studies",
];

export default function FreeTrialPage() {
  const [duration, setDuration] = useState<45 | 60>(45);
  const [country, setCountry] = useState("United Kingdom");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const selectedCountry =
    countries.find((item) => item.name === country) ?? countries[0];

  function handleCountryChange(event: ChangeEvent<HTMLSelectElement>) {
    setCountry(event.target.value);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const fullName = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const whatsapp = String(formData.get("whatsapp") || "").trim();
    const selectedCourse = String(formData.get("course") || "").trim();

    try {
      const response = await fetch("/api/send-free-trial", {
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
          course: selectedCourse,
          duration,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to send your trial request."
        );
      }

      setSubmitted(true);
      form.reset();

    } catch (error) {
      console.error("Free trial submission error:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <main className="free-trial-page">
        <section className="free-trial-success-section">
          <div className="free-trial-success-card">
            <div className="free-trial-success-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.5 9.2 17 19 7" />
              </svg>
            </div>

            <span className="section-eyebrow">REQUEST RECEIVED</span>

            <h1>Your Free Trial Request Has Been Sent.</h1>

            <p>
              Thank you for choosing EZ Arabic Academy. We’ll contact you
              shortly to arrange your free trial lesson.
            </p>

            <div className="free-trial-success-actions">
              <Link to="/" className="free-trial-secondary-button">
                Back to Home
              </Link>

              <Link to="/courses" className="free-trial-primary-button">
                Explore Our Courses
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="free-trial-page">
      {/* Hero */}
      <section className="free-trial-hero">
        <div className="free-trial-hero-content">
          <span className="section-eyebrow">BOOK YOUR FREE TRIAL</span>

          <h1>Start Your Learning Journey.</h1>
        </div>
      </section>

      {/* Form */}
      <section className="free-trial-form-section">
        <div className="free-trial-container">
          <div className="free-trial-form-intro">
            <span className="section-eyebrow">YOUR FREE TRIAL</span>

            <h2>Tell Us About Yourself.</h2>

            <p>
              Complete the form below and our team will contact you to arrange
              your trial lesson.
            </p>
          </div>

          <div className="free-trial-form-layout">
            {/* Benefits */}
            <aside className="free-trial-benefits">
              <div className="free-trial-benefit">
                <div className="free-trial-benefit-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3v18" />
                    <path d="M5 8h14" />
                    <path d="M7 8c0 4 2.2 6 5 6s5-2 5-6" />
                    <path d="M5 8c0 3.5-1.3 6-3 7" />
                    <path d="M19 8c0 3.5 1.3 6 3 7" />
                  </svg>
                </div>

                <div>
                  <h3>One-to-One Learning</h3>
                  <p>
                    Personal attention focused on your goals and learning
                    needs.
                  </p>
                </div>
              </div>

              <div className="free-trial-benefit">
                <div className="free-trial-benefit-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7v5l3.5 2" />
                  </svg>
                </div>

                <div>
                  <h3>Choose Your Duration</h3>
                  <p>
                    Try a 45-minute or 60-minute lesson based on your
                    preference.
                  </p>
                </div>
              </div>

              <div className="free-trial-benefit">
                <div className="free-trial-benefit-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v13A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5z" />
                    <path d="M8 8h8" />
                    <path d="M8 12h8" />
                    <path d="M8 16h5" />
                  </svg>
                </div>

                <div>
                  <h3>Simple & Personal</h3>
                  <p>
                    Tell us what you want to learn and we’ll help you find the
                    right starting point.
                  </p>
                </div>
              </div>
            </aside>

            {/* Form */}
            <form className="free-trial-form" onSubmit={handleSubmit}>
              <div className="free-trial-form-header">
                <span>LET’S GET STARTED</span>
                <p>All fields marked with * are required.</p>
              </div>

              <div className="free-trial-form-grid">
                {/* Full Name */}
                <div className="free-trial-field">
                  <label htmlFor="fullName">
                    Full Name <span>*</span>
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                  />
                </div>

                {/* Email */}
                <div className="free-trial-field">
                  <label htmlFor="email">
                    Email Address <span>*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </div>

                {/* WhatsApp */}
                <div className="free-trial-field free-trial-field-full">
                  <label htmlFor="whatsapp">
                    WhatsApp Number <span>*</span>
                  </label>

                  <div className="free-trial-phone-field">
                    <div className="free-trial-country-code">
                      <span className="free-trial-phone-flag">
                        {selectedCountry.flag}
                      </span>

                      <select
                        value={country}
                        onChange={handleCountryChange}
                        aria-label="WhatsApp country code"
                        className="free-trial-country-code-select"
                      >
                        {countries.map((item) => (
                          <option key={item.name} value={item.name}>
                            {item.flag} {item.code || "Other"} — {item.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <input
                      type="tel"
                      id="whatsapp"
                      name="whatsapp"
                      inputMode="numeric"
                      pattern="[0-9]{6,15}"
                      minLength={6}
                      maxLength={15}
                      placeholder="Enter your WhatsApp number"
                      required
                      onChange={(e) => {
                        e.target.value = e.target.value.replace(/\D/g, "");
                      }}
                    />
                  </div>
                </div>

                {/* Country */}
                <div className="free-trial-field free-trial-field-full">
                  <label htmlFor="country">
                    Country <span>*</span>
                  </label>

                  <div className="free-trial-select-wrapper">
                    <select
                      id="country"
                      name="country"
                      value={country}
                      onChange={handleCountryChange}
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

                {/* Course */}
                <div className="free-trial-field free-trial-field-full">
                  <label htmlFor="course">
                    Course / Subject <span>*</span>
                  </label>

                  <div className="free-trial-select-wrapper">
                    <select
                      id="course"
                      name="course"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a course
                      </option>

                      {courses.map((course) => (
                        <option key={course} value={course}>
                          {course}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Duration */}
                <div className="free-trial-field free-trial-field-full">
                  <label>
                    Trial Duration <span>*</span>
                  </label>

                  <div className="free-trial-duration-options">
                    <button
                      type="button"
                      className={`free-trial-duration-option ${
                        duration === 45 ? "is-selected" : ""
                      }`}
                      onClick={() => setDuration(45)}
                      aria-pressed={duration === 45}
                    >
                      <strong>45</strong>
                      <span>Minutes</span>
                    </button>

                    <button
                      type="button"
                      className={`free-trial-duration-option ${
                        duration === 60 ? "is-selected" : ""
                      }`}
                      onClick={() => setDuration(60)}
                      aria-pressed={duration === 60}
                    >
                      <strong>60</strong>
                      <span>Minutes</span>
                    </button>
                  </div>
                </div>
              </div>

              {errorMessage && (
                <div
                  className="free-trial-error-message"
                  role="alert"
                >
                  {errorMessage}
                </div>
              )}

              <div className="free-trial-form-footer">
                <p>
                  Your information is only used to arrange your free trial
                  lesson.
                </p>

                <button
                  type="submit"
                  className="free-trial-submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Book My Free Trial"}

                  {!isSubmitting && (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h13" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="free-trial-bottom-cta">
        <div className="free-trial-bottom-cta-inner">
          <div>
            <span className="section-eyebrow">NOT SURE WHERE TO START?</span>

            <h2>Explore Our Courses First.</h2>

            <p>
              Discover the learning options available at EZ Arabic Academy.
            </p>
          </div>

          <Link to="/courses" className="free-trial-cta-button">
            Explore Courses
          </Link>
        </div>
      </section>
    </main>
  );
}