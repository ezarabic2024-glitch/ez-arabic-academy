import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { Container } from "../common/Container";

type Step = {
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Choose Your Course",
    description:
      "Choose Arabic, Quran, Tajweed, or Islamic Studies based on your goals and learning needs.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v15.5A2.5 2.5 0 0 0 16.5 16H7.5A2.5 2.5 0 0 0 5 18.5Z" />
        <path d="M5 5.5v13" />
        <path d="M9 7h6" />
        <path d="M9 10h6" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Book Your Free Trial",
    description:
      "Tell us about your learning goals and choose a convenient trial duration to get started.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4" />
        <path d="M16 3v4" />
        <path d="M4 9h16" />
        <path d="m9 14 2 2 4-4" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Start Learning",
    description:
      "Meet your teacher and begin personalized one-to-one lessons at your own pace.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19c.4-3.1 2.4-5 5.5-5s5.1 1.9 5.5 5" />
        <path d="M15 14.5 18 17.5 21 14.5" />
        <path d="M18 17.5V9" />
      </svg>
    ),
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`how-it-works-section ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <Container>
        <div className="how-it-works-header">
          <span className="section-eyebrow">How It Works</span>

          <h2 className="how-it-works-title">
            Start learning in three simple steps.
          </h2>

          <p className="how-it-works-intro">
            From choosing your course to starting your lessons, getting
            started with EZ Arabic Academy is simple and straightforward.
          </p>
        </div>

        <div className="how-it-works-steps">
          <div className="how-it-works-connector" aria-hidden="true" />

          {steps.map((step, index) => (
            <article
              key={step.number}
              className="how-it-works-step"
              style={
                {
                  "--step-delay": `${index * 140}ms`,
                } as CSSProperties
              }
            >
              <div className="how-it-works-number">
                {step.number}
              </div>

              <div className="how-it-works-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="how-it-works-action">
          <Link
            to="/free-trial"
            className="how-it-works-button"
          >
            <span>Book Your Free Trial</span>

            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M5 12h13" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </Link>
        </div>
      </Container>
    </section>
  );
}