import { useEffect, useRef, useState } from "react";
import { Container } from "../common/Container";

const highlights = [
  {
    number: "01",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 19.5V6.8a1.8 1.8 0 0 1 1.8-1.8H10a2 2 0 0 1 2 2v12.5a2 2 0 0 0-2-2H5.8A1.8 1.8 0 0 0 4 19.3Z" />
        <path d="M20 19.5V6.8A1.8 1.8 0 0 0 18.2 5H14a2 2 0 0 0-2 2v12.5a2 2 0 0 1 2-2h4.2a1.8 1.8 0 0 1 1.8 1.8Z" />
      </svg>
    ),
    title: "Native-Speaking Teachers",
    description:
      "Learn with native-speaking teachers who bring strong language skills and a natural understanding of the language.",
  },
  {
    number: "02",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7v5l3.5 2" />
        <path d="M5.8 5.8 4.5 4.5" />
        <path d="m18.2 5.8 1.3-1.3" />
      </svg>
    ),
    title: "A Structured Learning Method",
    description:
      "Follow a clear curriculum designed to build your skills step by step.",
  },
  {
    number: "03",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19c.4-3.1 2.4-5 5.5-5s5.1 1.9 5.5 5" />
        <path d="M16 11a2.7 2.7 0 1 0 0-5.4" />
        <path d="M16.5 14.2c2.2.3 3.6 1.8 4 4" />
      </svg>
    ),
    title: "Personalized One-to-One Lessons",
    description:
      "Lessons tailored to your goals, current level, and learning pace.",
  },
  {
    number: "04",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 18V10" />
        <path d="M9.3 18V6" />
        <path d="M14.7 18v-4" />
        <path d="M20 18V4" />
        <path d="M3 20h18" />
      </svg>
    ),
    title: "Progress Tracking & Guidance",
    description:
      "Stay on track with ongoing feedback and clear guidance throughout your learning journey.",
  },
  {
    number: "05",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 13a8 8 0 0 1 16 0" />
        <path d="M4 13v3.5A1.5 1.5 0 0 0 5.5 18H7v-6H5.5A1.5 1.5 0 0 0 4 13Z" />
        <path d="M20 13v3.5a1.5 1.5 0 0 1-1.5 1.5H17v-6h1.5a1.5 1.5 0 0 1 1.5 1.5Z" />
        <path d="M17 18c-.6 1.4-1.8 2-3.5 2H12" />
      </svg>
    ),
    title: "24/7 Student Support",
    description:
      "Get support whenever you need it, with assistance available around the clock.",
  },
  {
    number: "06",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4" />
        <path d="M16 3v4" />
        <path d="M4 9h16" />
        <path d="M8 13h3" />
        <path d="M8 17h5" />
      </svg>
    ),
    title: "Flexible Learning Plans",
    description:
      "Choose a schedule and plan that fits your goals, availability, and budget.",
  },
];

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`why-section ${isVisible ? "is-visible" : ""}`}
    >
      <Container>
        <div className="why-header">
          <span className="section-eyebrow">
            Why EZ Arabic Academy
          </span>

          <h2 className="section-title">
            More than a lesson.
            <br />
            <span>A complete learning experience.</span>
          </h2>

          <p className="why-intro">
            At EZ Arabic Academy, every lesson is part of a clear learning
            journey — with native-speaking teachers, structured learning,
            personalized guidance, progress tracking, and support whenever
            you need it.
          </p>
        </div>

        <div className="why-grid">
          {highlights.map((item) => (
            <article className="why-card" key={item.number}>
              <div className="why-card-heading">
                <span className="why-card-number">{item.number}</span>

                <h3>{item.title}</h3>
              </div>

              <div className="why-card-line" />

              <div className="why-card-body">
                <div className="why-card-icon">{item.icon}</div>

                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}