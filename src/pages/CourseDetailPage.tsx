import { Link, useParams } from "react-router-dom";
import { Container } from "../components/common/Container";
import { getCourseBySlug } from "../data/courses";

export function CourseDetailPage() {
  const { slug } = useParams();

  const course = slug ? getCourseBySlug(slug) : undefined;

  if (!course) {
    return (
      <div className="course-not-found">
        <Container>
          <div className="course-not-found-content">
            <span className="section-eyebrow">
              Course Not Found
            </span>

            <h1>We couldn't find this course.</h1>

            <p>
              The course you are looking for may have moved or may no
              longer be available.
            </p>

            <Link
              to="/courses"
              className="course-detail-primary-button"
            >
              <span>View All Courses</span>

              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h13" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="course-detail-page">
      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="course-detail-hero">
        <Container>
          <div className="course-detail-hero-grid">
            <div className="course-detail-hero-content">
              <Link
                to="/courses"
                className="course-detail-back-link"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 12H5" />
                  <path d="m11 18-6-6 6-6" />
                </svg>

                <span>All Courses</span>
              </Link>

              <span className="course-detail-category">
                {course.category === "islamic-studies"
                  ? "Islamic Studies"
                  : course.category}
              </span>

              <h1>{course.name}</h1>

              <p className="course-detail-hero-description">
                {course.shortDescription}
              </p>

              <div className="course-detail-hero-actions">
                <Link
                  to="/free-trial"
                  className="course-detail-primary-button"
                >
                  <span>Book a Free Trial</span>

                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M5 12h13" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </Link>

                <a
                  href="#what-youll-learn"
                  className="course-detail-secondary-button"
                >
                  What You'll Learn
                </a>
              </div>
            </div>

            <div className="course-detail-hero-visual">
              <div className="course-detail-visual-card">
                <div className="course-detail-visual-icon">
                  {course.icon}
                </div>

                <span>One-to-One Learning</span>

                <strong>{course.name}</strong>

                <div className="course-detail-visual-line" />

                <p>
                  Personalized lessons designed around your goals,
                  level, and pace.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          OVERVIEW
          ===================================================== */}

      <section className="course-detail-overview">
        <Container>
          <div className="course-detail-overview-grid">
  <div className="course-detail-overview-visual">
    <div className="course-detail-overview-image-wrapper">
      <img
        src={course.detailImage}
        alt={`${course.name} learning`}
        className="course-detail-overview-image"
        loading="lazy"
      />

      <div
        className="course-detail-overview-image-accent"
        aria-hidden="true"
      />
    </div>
  </div>

  <div className="course-detail-overview-content">
    <div className="course-detail-overview-heading">
      <span className="section-eyebrow">
        About This Course
      </span>

      <h2>
        A learning experience built around{" "}
        <span>you.</span>
      </h2>
    </div>

    <div className="course-detail-overview-copy">
      <p>{course.description}</p>

      <p>
        Your lessons are delivered one-to-one, giving you the
        opportunity to learn at a comfortable pace and receive
        guidance based on your individual learning needs.
      </p>
    </div>
  </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          WHAT YOU'LL LEARN
          ===================================================== */}

      <section
        id="what-youll-learn"
        className="course-detail-learning"
      >
        <Container>
          <div className="course-detail-section-heading">
            <span className="section-eyebrow">
              What You'll Learn
            </span>

            <h2>
              Focus on the skills that{" "}
              <span>matter most.</span>
            </h2>

            <p>
              Your learning journey is centered around practical,
              focused progress — with lessons adapted to your current
              level and goals.
            </p>
          </div>

          <div className="course-detail-features">
            {course.features.map((feature, index) => (
              <article
                key={feature}
                className="course-detail-feature"
              >
                <span className="course-detail-feature-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3>{feature}</h3>

                  <span className="course-detail-feature-line" />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================
          HOW WE HELP
          ===================================================== */}

      <section className="course-detail-method">
        <Container>
          <div className="course-detail-method-grid">
            <div className="course-detail-method-heading">
              <span className="section-eyebrow">
                Our Approach
              </span>

              <h2>
                Learn step by step.
                <br />
                <span>Build with confidence.</span>
              </h2>
            </div>

            <div className="course-detail-method-steps">
              <div className="course-detail-method-step">
                <span>01</span>

                <div>
                  <h3>Understand</h3>

                  <p>
                    Build a clear understanding of the skills and
                    concepts you are learning.
                  </p>
                </div>
              </div>

              <div className="course-detail-method-step">
                <span>02</span>

                <div>
                  <h3>Practice</h3>

                  <p>
                    Put what you learn into practice through guided
                    one-to-one activities and exercises.
                  </p>
                </div>
              </div>

              <div className="course-detail-method-step">
                <span>03</span>

                <div>
                  <h3>Improve</h3>

                  <p>
                    Receive personalized feedback and work on the
                    areas where you can make the most progress.
                  </p>
                </div>
              </div>

              <div className="course-detail-method-step">
                <span>04</span>

                <div>
                  <h3>Grow</h3>

                  <p>
                    Continue building your skills with a learning
                    path that develops with you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          WHO IT'S FOR
          ===================================================== */}

      <section className="course-detail-audience">
        <Container>
          <div className="course-detail-section-heading">
            <span className="section-eyebrow">
              Who Is This Course For?
            </span>

            <h2>
              Designed for different learners,
              <br />
              <span>different goals.</span>
            </h2>
          </div>

          <div className="course-detail-audience-grid">
            {course.audience.map((item, index) => (
              <div
                key={item}
                className="course-detail-audience-card"
              >
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p>{item}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================
          FINAL CTA
          ===================================================== */}

      <section className="course-detail-cta">
        <Container>
          <div className="course-detail-cta-inner">
            <span className="section-eyebrow">
              Ready to Start?
            </span>

            <h2>
              Take the first step toward your{" "}
              <span>learning goals.</span>
            </h2>

            <p>
              Try a personalized lesson and discover how EZ Arabic
              Academy can support your learning journey.
            </p>

            <div className="course-detail-cta-actions">
              <Link
                to="/free-trial"
                className="course-detail-primary-button"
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

              <Link
                to="/courses"
                className="course-detail-cta-back"
              >
                Explore Other Courses
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}