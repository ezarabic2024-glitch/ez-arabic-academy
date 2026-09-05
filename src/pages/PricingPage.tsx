import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { Container } from "../components/common/Container";
import { siteConfig } from "../config/site";

type PricingPlan = {
  name: string;
  description: string;
  lessonsPerWeek: number;
  lessonDuration: number;
  lessonsPerMonth: number;
  hoursPerMonth: number;
  price: number;
  popular?: boolean;
  features: string[];
};

const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    description:
      "A simple and comfortable way to begin your Arabic or Quran learning journey.",
    lessonsPerWeek: 2,
    lessonDuration: 30,
    lessonsPerMonth: 8,
    hoursPerMonth: 4,
    price: 40,
    features: [
      "2 one-to-one lessons per week",
      "30-minute lessons",
      "8 lessons per month",
      "Personalised learning support",
    ],
  },
  {
    name: "Plus",
    description:
      "A balanced plan for learners who want consistent progress every week.",
    lessonsPerWeek: 3,
    lessonDuration: 45,
    lessonsPerMonth: 12,
    hoursPerMonth: 9,
    price: 90,
    popular: true,
    features: [
      "3 one-to-one lessons per week",
      "45-minute lessons",
      "12 lessons per month",
      "Personalised learning support",
    ],
  },
  {
    name: "Standard",
    description:
      "More learning time each week for learners who want to make faster progress.",
    lessonsPerWeek: 3,
    lessonDuration: 60,
    lessonsPerMonth: 12,
    hoursPerMonth: 12,
    price: 120,
    features: [
      "3 one-to-one lessons per week",
      "60-minute lessons",
      "12 lessons per month",
      "Personalised learning support",
    ],
  },
];

const lessonDurations = [30, 45, 60];

const journeySteps = [
  {
    number: "01",
    title: "Choose Your Plan",
    description:
      "Select the learning plan that best fits your goals and schedule.",
    icon: "plan",
  },
  {
    number: "02",
    title: "Book Your Free Trial",
    description:
      "Meet your teacher and experience a personalised one-to-one lesson.",
    icon: "trial",
  },
  {
    number: "03",
    title: "Set Your Schedule",
    description:
      "Choose lesson times that work comfortably for your weekly routine.",
    icon: "schedule",
  },
  {
    number: "04",
    title: "Start Learning",
    description:
      "Begin your learning journey with guidance and support every step of the way.",
    icon: "learn",
  },
];

function JourneyIcon({ type }: { type: string }) {
  if (type === "plan") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="4" width="14" height="16" rx="2" />
        <path d="M8 8h8" />
        <path d="M8 12h5" />
        <path d="M8 16h4" />
      </svg>
    );
  }

  if (type === "trial") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3v-3.7A2.5 2.5 0 0 1 4 14.5z" />
        <path d="M9 10.5h6" />
        <path d="M12 7.5v6" />
      </svg>
    );
  }

  if (type === "schedule") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4" />
        <path d="M16 3v4" />
        <path d="M4 9h16" />
        <path d="M8 13h3" />
        <path d="M13 13h3" />
        <path d="M8 16h3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2h9A2.5 2.5 0 0 1 19 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 19.5z" />
      <path d="M8 7h8" />
      <path d="M8 11h8" />
      <path d="M8 15h5" />
    </svg>
  );
}

function createWhatsAppUrl(message: string) {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    message,
  )}`;
}

export function PricingPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const journeyRef = useRef<HTMLElement | null>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [journeyVisible, setJourneyVisible] = useState(false);

  const [monthlyHours, setMonthlyHours] = useState(4);
  const [lessonDuration, setLessonDuration] = useState(60);

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(page);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = journeyRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setJourneyVisible(true);
        } else {
          setJourneyVisible(false);
        }
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const customPlan = useMemo(() => {
    const lessonsNeeded = Math.ceil(
      (monthlyHours * 60) / lessonDuration,
    );

    const actualMinutes = lessonsNeeded * lessonDuration;
    const actualHours = actualMinutes / 60;
    const price = actualHours * 10;

    return {
      lessonsNeeded,
      actualMinutes,
      actualHours,
      price,
    };
  }, [monthlyHours, lessonDuration]);

  const handleMonthlyHoursChange = (
  event: ChangeEvent<HTMLInputElement>,
) => {
    const value = Number(event.target.value);

    if (!Number.isFinite(value)) return;

    setMonthlyHours(Math.max(1, Math.min(60, value)));
  };

  const handleDurationChange = (duration: number) => {
    setLessonDuration(duration);
  };

  const createFixedPlanMessage = (plan: PricingPlan) => {
    return `Hello EZ Arabic Academy,

I would like to book the ${plan.name} plan.

Plan details:
- ${plan.lessonsPerWeek} lessons per week
- ${plan.lessonDuration} minutes per lesson
- ${plan.lessonsPerMonth} lessons per month
- ${plan.hoursPerMonth} hours per month
- $${plan.price} per month

I would also like to book my free trial.`;
  };

  const customPlanMessage = `Hello EZ Arabic Academy,

I would like to book a Build Your Own plan.

My preferred plan:
- ${customPlan.lessonsNeeded} lessons per month
- ${lessonDuration} minutes per lesson
- ${customPlan.actualHours} hours per month
- $${customPlan.price} per month

I would also like to book my free trial.`;

  return (
    <div
      ref={pageRef}
      className={`pricing-page ${isVisible ? "is-visible" : ""}`}
    >
      {/* Pricing Hero */}
      <section className="pricing-hero">
        <Container>
          <div className="pricing-hero-content">
            <span className="section-eyebrow">Simple & Flexible Pricing</span>

            <h1>
              Choose the plan that fits
              <span> your learning goals.</span>
            </h1>

            <p>
              Learn Arabic, Quran, Tajweed, or Islamic Studies through
              personalised one-to-one lessons designed around your needs.
            </p>
          </div>
        </Container>
      </section>

      {/* Monthly Plans */}
      <section className="pricing-plans-section">
        <Container>
          <div className="pricing-section-heading">
            <span className="section-eyebrow">Monthly Plans</span>

            <h2>
              Simple plans. <span>Meaningful progress.</span>
            </h2>

            <p>
              Choose a plan that gives you the right balance of learning
              time, consistency, and flexibility.
            </p>
          </div>

          <div className="pricing-plans-grid">
            {pricingPlans.map((plan, index) => (
              <article
                key={plan.name}
                className={`pricing-plan-card ${
                  plan.popular ? "is-popular" : ""
                }`}
                style={
                  {
                    "--pricing-card-delay": `${index * 120}ms`,
                  } as CSSProperties
                }
              >
                {plan.popular && (
                  <div className="pricing-popular-badge">
                    Most Popular
                  </div>
                )}

                <div className="pricing-plan-top">
                  <h3>{plan.name}</h3>

                  <p className="pricing-plan-description">
                    {plan.description}
                  </p>
                </div>

                <div className="pricing-plan-price">
                  <span className="pricing-currency">$</span>
                  <strong>{plan.price}</strong>
                  <span className="pricing-period">/month</span>
                </div>

                <div className="pricing-plan-summary">
                  <div>
                    <strong>{plan.lessonsPerWeek}</strong>
                    <span>lessons/week</span>
                  </div>

                  <div>
                    <strong>{plan.lessonDuration}</strong>
                    <span>min/lesson</span>
                  </div>

                  <div>
                    <strong>{plan.hoursPerMonth}</strong>
                    <span>hours/month</span>
                  </div>
                </div>

                <div className="pricing-plan-divider" />

                <ul className="pricing-plan-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span aria-hidden="true">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={createWhatsAppUrl(
                    createFixedPlanMessage(plan),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pricing-plan-button"
                >
                  Book This Plan
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Build Your Own */}
      <section className="pricing-custom-section">
        <Container>
          <div className="pricing-custom-card">
            <div className="pricing-custom-content">
              <span className="section-eyebrow">
                Build Your Own
              </span>

              <h2>
                Create a plan that works
                <span> for you.</span>
              </h2>

              <p>
                Prefer a different schedule? Choose your monthly
                learning time and lesson duration, and we will
                calculate your plan automatically.
              </p>

              <div className="pricing-custom-options">
                <div className="pricing-custom-option">
                  <label htmlFor="monthly-hours">
                    Monthly learning hours
                  </label>

                  <div className="pricing-hours-input">
                    <input
                      id="monthly-hours"
                      type="number"
                      min="1"
                      max="60"
                      step="1"
                      value={monthlyHours}
                      onChange={handleMonthlyHoursChange}
                    />

                    <span>hours</span>
                  </div>
                </div>

                <div className="pricing-custom-option">
                  <span className="pricing-custom-label">
                    Lesson duration
                  </span>

                  <div className="pricing-duration-options">
                    {lessonDurations.map((duration) => (
                      <button
                        key={duration}
                        type="button"
                        className={
                          lessonDuration === duration
                            ? "is-selected"
                            : ""
                        }
                        onClick={() =>
                          handleDurationChange(duration)
                        }
                      >
                        {duration} min
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pricing-custom-note">
                <span aria-hidden="true">✦</span>
                Your final lesson count is automatically adjusted
                to give you at least the monthly learning time you
                selected.
              </div>
            </div>

            <div className="pricing-custom-result">
              <span className="pricing-result-label">
                Your estimated plan
              </span>

              <div className="pricing-result-price">
                <span>$</span>
                <strong>{customPlan.price}</strong>
                <small>/month</small>
              </div>

              <div className="pricing-result-details">
                <div>
                  <strong>{customPlan.lessonsNeeded}</strong>
                  <span>lessons/month</span>
                </div>

                <div>
                  <strong>{lessonDuration}</strong>
                  <span>minutes/lesson</span>
                </div>

                <div>
                  <strong>{customPlan.actualHours}</strong>
                  <span>hours/month</span>
                </div>
              </div>

              <a
                href={createWhatsAppUrl(customPlanMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="pricing-custom-button"
              >
                Book This Plan
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* How Your Plan Works */}
      <section
        ref={journeyRef}
        className={`pricing-journey-section ${
          journeyVisible ? "is-visible" : ""
        }`}
      >
        <Container>
          <div className="pricing-journey-header">
            <span className="section-eyebrow">
              How Your Plan Works
            </span>

            <h2>
              From your first step to
              <span> your first lesson.</span>
            </h2>

            <p>
              Getting started is simple. Choose your plan, meet your
              teacher, set your schedule, and begin learning.
            </p>
          </div>

          <div className="pricing-journey">
            <div className="pricing-journey-line" aria-hidden="true">
              <div className="pricing-journey-progress" />
              <div className="pricing-journey-arrow" />
            </div>

            {journeySteps.map((step, index) => (
              <div
                key={step.number}
                className="pricing-journey-step"
                style={
                  {
                    "--journey-delay": `${index * 180}ms`,
                  } as CSSProperties
                }
              >
                <div className="pricing-journey-node">
                  <span className="pricing-journey-number">
                    {step.number}
                  </span>

                  <span className="pricing-journey-icon">
                    <JourneyIcon type={step.icon} />
                  </span>
                </div>

                <div className="pricing-journey-copy">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="pricing-final-cta">
        <Container>
          <div className="pricing-final-cta-inner">
            <div
              className="pricing-final-cta-decoration pricing-final-cta-decoration-one"
              aria-hidden="true"
            />

            <div
              className="pricing-final-cta-decoration pricing-final-cta-decoration-two"
              aria-hidden="true"
            />

            <div className="pricing-final-cta-content">
              <div className="pricing-final-cta-label">
                <span />
                <span>Ready to Start?</span>
                <span />
              </div>

              <h2>Your learning journey starts here.</h2>

              <p>
                Book your free trial and discover a learning
                experience built around you.
              </p>

              <div className="pricing-final-cta-actions">
                <a
                  href={createWhatsAppUrl(
                    "Hello EZ Arabic Academy,\n\nI would like to book a free trial.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pricing-final-primary"
                >
                  Book a Free Trial
                  <span aria-hidden="true">→</span>
                </a>

                <Link
                  to="/courses"
                  className="pricing-final-secondary"
                >
                  Explore Our Courses
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing Note */}
      <section className="pricing-note-section">
        <Container>
          <p className="pricing-note">
            <strong>Please note:</strong> Monthly plans are based
            on the number of lessons included in each plan. Lesson
            schedules can be arranged according to availability.
          </p>
        </Container>
      </section>
    </div>
  );
}