import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const values = [
  {
    number: '01',
    title: 'Personalized Learning',
    text: 'Every learner is different. Our one-to-one lessons allow learning to be adapted to your needs, level, and goals.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 21a8 8 0 0 0-16 0" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Clear & Practical Teaching',
    text: 'We focus on making what you learn understandable, useful, and applicable — not simply something to memorize.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 19.5V5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22" />
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Learning With Confidence',
    text: 'Progress is built step by step. We aim to help learners become more confident in using Arabic and engaging with the Qur’an.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 4 7v5c0 5 3.4 8.8 8 10 4.6-1.2 8-5 8-10V7l-8-4Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const categories = [
  {
    title: 'Arabic',
    description:
      'Build your Arabic skills through reading, conversation, and understanding the language of the Qur’an.',
    label: '3 Courses',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z" />
        <path d="M8 7h8M8 11h6" />
      </svg>
    ),
  },
  {
    title: 'Quran',
    description:
      'Develop your Qur’an reading, memorization, and recitation journey through personalized lessons.',
    label: '3 Courses',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 4h14v16H5z" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
  {
    title: 'Tajweed',
    description:
      'Learn and apply Tajweed rules while improving pronunciation and recitation.',
    label: '1 Course',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 12a8 8 0 1 0 16 0" />
        <path d="M8 12a4 4 0 1 0 8 0" />
        <path d="M12 4v8" />
      </svg>
    ),
  },
  {
    title: 'Islamic Studies',
    description:
      'Explore essential Islamic knowledge in a structured and accessible way.',
    label: '2 Courses',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 8 4-8 4-8-4 8-4Z" />
        <path d="m6 10v5c0 2 2.7 4 6 4s6-2 6-4v-5" />
        <path d="M20 7v7" />
      </svg>
    ),
  },
];

const benefits = [
  {
    title: 'One-to-One Lessons',
    text: 'Focused lessons with attention dedicated to you or your child.',
    icon: '01',
  },
  {
    title: 'Native Arabic Teachers',
    text: 'Learn Arabic with native speakers who can support your language development naturally.',
    icon: '02',
  },
  {
    title: 'Flexible Learning',
    text: 'Choose lesson durations and schedules that fit your needs.',
    icon: '03',
  },
  {
    title: 'Free Trial Lesson',
    text: 'Start with a 45- or 60-minute free trial and experience the learning approach before making a commitment.',
    icon: '04',
  },
  {
    title: '24/7 Support',
    text: 'Our support team is available around the clock to help with your questions and learning journey.',
    icon: '05',
  },
];

const journey = [
  {
    number: '01',
    title: 'Understand',
    text: 'Build a clear understanding of what you are learning and why it matters.',
  },
  {
    number: '02',
    title: 'Practice',
    text: 'Use what you learn through guided exercises, reading, speaking, and recitation.',
  },
  {
    number: '03',
    title: 'Build Confidence',
    text: 'Strengthen your skills through consistent practice and personalized feedback.',
  },
  {
    number: '04',
    title: 'Keep Progressing',
    text: 'Continue developing your abilities step by step toward your personal goals.',
  },
];

const learners = [
  {
    title: 'Children',
    text: 'Engaging, age-appropriate learning designed to build strong foundations.',
  },
  {
    title: 'Teenagers',
    text: 'Structured support for developing Arabic and Qur’an skills with confidence.',
  },
  {
    title: 'Adults',
    text: 'Flexible one-to-one learning for beginners and continuing learners.',
  },
  {
    title: 'Beginners',
    text: 'Start from the foundations with a clear and supportive learning path.',
  },
  {
    title: 'Continuing Learners',
    text: 'Build on what you already know and focus on the skills you want to improve.',
  },
];

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

export default function AboutPage() {
  const intro = useReveal();
  const valuesReveal = useReveal();
  const categoriesReveal = useReveal();
  const benefitsReveal = useReveal();
  const journeyReveal = useReveal();
  const learnersReveal = useReveal();

  return (
    <main className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-overlay" />

        <div className="about-hero-content">
          <span className="about-eyebrow">ABOUT EZ ARABIC ACADEMY</span>

          <h1>
            Learn Arabic.
            <br />
            Understand the Qur’an.
            <br />
            <span>Grow With Confidence.</span>
          </h1>

          <p>
            We make learning Arabic, the Qur’an, Tajweed, and essential
            Islamic knowledge a clear and personalized experience for learners
            of all ages.
          </p>

          <div className="about-hero-actions">
            <Link to="/free-trial" className="about-primary-button">
              Book a Free Trial
            </Link>

            <Link to="/courses" className="about-secondary-button">
              Explore Our Courses
            </Link>
          </div>
        </div>

        <div className="about-hero-scroll">
          <span>Discover EZ Arabic Academy</span>
          <span className="about-scroll-line" />
        </div>
      </section>

      {/* Who We Are */}
      <section className="about-intro-section">
        <div
          ref={intro.ref}
          className={`about-container about-intro-grid ${
            intro.visible ? 'is-visible' : ''
          }`}
        >
          <div className="about-section-heading about-intro-heading">
            <span className="about-eyebrow">WHO WE ARE</span>

            <h2>
              Learning That
              <br />
              <span>Fits You.</span>
            </h2>
          </div>

          <div className="about-intro-copy">
            <p className="about-lead">
              EZ Arabic Academy provides personalized one-to-one online
              lessons designed around each learner’s needs, level, and goals.
            </p>

            <p>
              Whether you are starting Arabic from the beginning, improving
              your conversation skills, learning to read the Qur’an,
              developing your Tajweed, or seeking a deeper understanding of
              the Qur’anic language, our courses are designed to give you a
              clear path forward.
            </p>

            <p>
              We believe learning becomes more effective when the lesson is
              focused on the learner — their goals, their pace, and the areas
              where they need the most support.
            </p>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="about-values-section">
        <div
          ref={valuesReveal.ref}
          className={`about-container ${
            valuesReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="about-centered-heading">
            <span className="about-eyebrow">WHAT WE BELIEVE</span>

            <h2>Our Approach to Learning</h2>

            <p>
              A thoughtful learning experience starts with the learner.
            </p>
          </div>

          <div className="about-values-grid">
            {values.map((value, index) => (
              <article
                className="about-value-card"
                style={{ transitionDelay: `${index * 100}ms` }}
                key={value.number}
              >
                <div className="about-value-top">
                  <span className="about-value-number">{value.number}</span>
                  <div className="about-value-icon">{value.icon}</div>
                </div>

                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="about-categories-section">
        <div
          ref={categoriesReveal.ref}
          className={`about-container ${
            categoriesReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="about-section-heading about-section-heading-wide">
            <div>
              <span className="about-eyebrow">WHAT WE OFFER</span>
              <h2>
                Explore What
                <br />
                <span>You Can Learn.</span>
              </h2>
            </div>

            <p>
              From building your Arabic foundations to developing your Qur’an
              journey, we offer a range of personalized online courses.
            </p>
          </div>

          <div className="about-category-grid">
            {categories.map((category, index) => (
              <article
                className="about-category-card"
                style={{ transitionDelay: `${index * 80}ms` }}
                key={category.title}
              >
                <div className="about-category-icon">{category.icon}</div>

                <div className="about-category-content">
                  <div className="about-category-meta">
                    <span>{category.label}</span>
                  </div>

                  <h3>{category.title}</h3>
                  <p>{category.description}</p>

                  <Link to="/courses" className="about-category-link">
                    Explore Courses
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why EZ */}
      <section className="about-benefits-section">
        <div
          ref={benefitsReveal.ref}
          className={`about-container about-benefits-grid ${
            benefitsReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="about-benefits-intro">
            <span className="about-eyebrow">WHY LEARN WITH EZ?</span>

            <h2>
              A Learning Experience
              <br />
              <span>Built Around You.</span>
            </h2>

            <p>
              We keep the learning experience focused, personal, and flexible
              so you can concentrate on making meaningful progress.
            </p>

            <Link to="/free-trial" className="about-outline-button">
              Start With a Free Trial
            </Link>
          </div>

          <div className="about-benefits-list">
            {benefits.map((benefit, index) => (
              <article
                className="about-benefit-item"
                style={{ transitionDelay: `${index * 80}ms` }}
                key={benefit.icon}
              >
                <span className="about-benefit-number">{benefit.icon}</span>

                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Approach */}
      <section className="about-journey-section">
        <div
          ref={journeyReveal.ref}
          className={`about-container ${
            journeyReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="about-centered-heading about-journey-heading">
            <span className="about-eyebrow">OUR LEARNING APPROACH</span>

            <h2>A Clear Path to Progress</h2>

            <p>
              Every lesson is part of a bigger journey toward your personal
              learning goals.
            </p>
          </div>

          <div className="about-journey">
            <div className="about-journey-line">
              <span />
            </div>

            {journey.map((step, index) => (
              <article
                className="about-journey-step"
                style={{ transitionDelay: `${index * 100}ms` }}
                key={step.number}
              >
                <div className="about-journey-node">
                  <span>{step.number}</span>
                </div>

                <div className="about-journey-copy">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Teach */}
      <section className="about-learners-section">
        <div
          ref={learnersReveal.ref}
          className={`about-container ${
            learnersReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="about-section-heading about-learners-heading">
            <div>
              <span className="about-eyebrow">WHO WE TEACH</span>

              <h2>
                Learning for
                <br />
                <span>Every Stage.</span>
              </h2>
            </div>

            <p>
              Our courses are designed for learners at different stages of
              their Arabic and Qur’an journey.
            </p>
          </div>

          <div className="about-learners-grid">
            {learners.map((learner, index) => (
              <article
                className="about-learner-card"
                style={{ transitionDelay: `${index * 70}ms` }}
                key={learner.title}
              >
                <span className="about-learner-dot" />
                <h3>{learner.title}</h3>
                <p>{learner.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="about-final-cta">
        <div className="about-final-decoration about-final-decoration-one" />
        <div className="about-final-decoration about-final-decoration-two" />

        <div className="about-container about-final-cta-inner">
          <div className="about-final-cta-content">
            <span className="about-final-label">
              <span />
              START YOUR JOURNEY
              <span />
            </span>

            <h2>Ready to Begin Your Learning Journey?</h2>

            <p>
              Take your first step with a free trial lesson and discover a
              learning experience built around you.
            </p>

            <div className="about-final-actions">
              <Link to="/free-trial" className="about-final-primary">
                Book a Free Trial
              </Link>

              <Link to="/courses" className="about-final-secondary">
                Explore Our Courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}