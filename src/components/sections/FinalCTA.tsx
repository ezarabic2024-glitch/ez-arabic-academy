import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "../common/Container";

export function FinalCTA() {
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
      { threshold: 0.2 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`final-cta-section ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="final-cta-glow final-cta-glow-one" />
      <div className="final-cta-glow final-cta-glow-two" />

      <Container>
        <div className="final-cta-content">
          <div className="final-cta-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 3.5 14.6 9l5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2L9.4 9 12 3.5Z" />
            </svg>
          </div>

          <span className="final-cta-eyebrow">
            Your Learning Journey Starts Here
          </span>

          <h2 className="final-cta-title">
            Ready to start learning?
          </h2>

          <p className="final-cta-description">
            Take the first step with a free trial and discover a learning
            experience built around your goals, your pace, and your needs.
          </p>

          <div className="final-cta-actions">
            <Link to="/free-trial" className="final-cta-primary">
              <span>Book a Free Trial</span>

              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h13" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>

            <Link to="/courses" className="final-cta-secondary">
              Explore Our Courses
            </Link>
          </div>

          <p className="final-cta-supporting">
            Arabic <span>•</span> Quran <span>•</span> Tajweed
            <span>•</span> Islamic Studies
          </p>
        </div>
      </Container>
    </section>
  );
}