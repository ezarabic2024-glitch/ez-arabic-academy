import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Container } from "../components/common/Container";
import {
  courseCategories,
  getCoursesByCategory,
} from "../data/courses";

const courseImages: Record<string, string> = {
  "arabic-reading": "/images/courses/arabic-reading.jpg",
  "arabic-conversation": "/images/courses/arabic-conversation.jpg",
  "understanding-the-quran":
    "/images/courses/understanding-quran.jpg",

  "quran-reading": "/images/courses/quran-reading.jpg",
  "quran-memorization":
    "/images/courses/quran-memorization.jpg",
  ijazah: "/images/courses/ijazah.jpg",

  tajweed: "/images/courses/tajweed-course.jpg",

  "what-every-muslim-child-should-know":
    "/images/courses/muslim-child.jpg",

  "islamic-studies":
    "/images/courses/islamic-studies-course.jpg",
};

const categoryLabels: Record<string, string> = {
  arabic: "Arabic",
  quran: "Quran",
  tajweed: "Tajweed",
  "islamic-studies": "Islamic Studies",
};

export function CoursesPage() {
  return (
    <div className="courses-page">
      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="courses-page-hero">
        <Container>
          <div className="courses-page-hero-content">
            <span className="section-eyebrow courses-main-eyebrow">
              Our Courses
            </span>

            <h1 className="courses-page-title">
              Learn with a clear purpose.
              <br />
              <span>Grow with confidence.</span>
            </h1>

            <p className="courses-page-intro">
              Explore personalized one-to-one learning across Arabic,
              Quran, Tajweed, and Islamic Studies — with courses
              designed around your goals, level, and pace.
            </p>
          </div>
        </Container>
      </section>

      {/* =====================================================
          COURSE LIST
          ===================================================== */}

      <section className="courses-page-list">
        <Container>
          {/* Intro */}

          <div className="courses-page-intro-block">
            <span className="section-eyebrow courses-list-eyebrow">
              Explore Our Learning Paths
            </span>

            <h2 className="courses-page-heading">
              Find the course that fits your goals.
            </h2>

            <p className="courses-page-description">
              Choose from focused learning programs for Arabic
              language, Quran, Tajweed, and Islamic Studies. Each
              course is taught through personalized one-to-one
              lessons.
            </p>
          </div>

          {/* Categories */}

          <div className="courses-page-categories">
            {courseCategories.map((category) => {
              const categoryCourses = getCoursesByCategory(
                category.slug,
              );

              return (
                <section
                  key={category.slug}
                  className="courses-page-category"
                >
                  {/* Category heading */}

                  <div className="courses-category-header">
                    <div className="courses-category-title-wrap">
                      <span className="courses-category-title">
                        <span
                          className="courses-category-title-symbol"
                          aria-hidden="true"
                        >
                          ✦
                        </span>

                        {categoryLabels[category.slug]}

                        <span
                          className="courses-category-title-symbol"
                          aria-hidden="true"
                        >
                          ✦
                        </span>
                      </span>
                    </div>

                    <p>{category.description}</p>
                  </div>

                  {/* Courses */}

                  <div className="courses-page-grid">
                    {categoryCourses.map((course, index) => (
                      <article
                        key={course.slug}
                        className="courses-page-card"
                        style={
                          {
                            "--course-card-delay": `${index * 100}ms`,
                          } as CSSProperties
                        }
                      >
                        <Link
                          to={`/courses/${course.slug}`}
                          className="courses-page-image-link"
                          aria-label={`Explore ${course.name}`}
                        >
                          <div className="courses-page-image-wrapper">
                            <img
                              src={courseImages[course.slug]}
                              alt={`${course.name} course`}
                              className="courses-page-image"
                              loading="lazy"
                            />

                            <span className="courses-page-category-badge">
                              {categoryLabels[category.slug]}
                            </span>
                          </div>
                        </Link>

                        <div className="courses-page-card-content">
                          <span className="courses-page-card-label">
                            One-to-One Learning
                          </span>

                          <h3>{course.name}</h3>

                          <p className="courses-page-card-description">
                            {course.description}
                          </p>

                          <div className="courses-page-card-footer">
                            <Link
                              to={`/courses/${course.slug}`}
                              className="courses-page-link"
                            >
                              <span>Explore Course</span>

                              <svg
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                              >
                                <path d="M5 12h13" />
                                <path d="m13 6 6 6-6 6" />
                              </svg>
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Bottom CTA */}

          <div className="courses-page-bottom-cta">
            <div>
              <span className="section-eyebrow">
                Not Sure Where to Start?
              </span>

              <h2>
                Start with a free trial and let us help you choose
                the right course.
              </h2>

              <p>
                Tell us about your goals and learning needs, and
                we’ll help you find the most suitable starting
                point.
              </p>
            </div>

            <Link
              to="/free-trial"
              className="courses-page-cta-button"
            >
              <span>Book a Free Trial</span>

              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h13" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}