import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Container } from "../common/Container";

type Testimonial = {
  name: string;
  role: string;
  review: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Usman",
    role: "Arabic Student",
    review:
      "I have really enjoyed my Arabic lessons. The teacher explains everything clearly and patiently, and the one-to-one lessons allow me to focus on the areas I need most.",
  },
  {
    name: "Omar",
    role: "Parent",
    review:
      "The lessons have been a great experience for my son. He feels comfortable with his teacher, enjoys the sessions, and has become much more confident in his Arabic.",
  },
  {
    name: "Ruqayyah",
    role: "Quran Student",
    review:
      "I have noticed a real improvement in my Quran reading and recitation. The lessons are well organised, and I really appreciate the personalised guidance and encouragement.",
  },
];

export function Testimonials() {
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
      className={`testimonials-section ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <Container>
        <div className="testimonials-header">
          <span className="section-eyebrow">What Our Students Say</span>

          <h2 className="testimonials-title">
            Learning that makes a difference.
          </h2>

          <p className="testimonials-intro">
            See what learners and families value about their experience
            with EZ Arabic Academy.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className="testimonial-card"
              style={
                {
                  "--testimonial-delay": `${index * 140}ms`,
                } as CSSProperties
              }
            >
              <div className="testimonial-person-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="3.2" />
                  <path d="M5.5 20c.5-3.7 2.7-5.7 6.5-5.7s6 2 6.5 5.7" />
                </svg>
              </div>

              <div
                className="testimonial-stars"
                aria-label="5 out of 5 stars"
              >
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>

              <p className="testimonial-review">
                “{testimonial.review}”
              </p>

              <div className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden="true">
                  {testimonial.name.charAt(0)}
                </div>

                <div>
                  <h3>{testimonial.name}</h3>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}