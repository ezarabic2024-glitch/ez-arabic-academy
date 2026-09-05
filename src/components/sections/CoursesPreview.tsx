import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { Container } from "../common/Container";
import { courses } from "../../data/courses";

const featuredCourseSlugs = [
  "arabic-reading",
  "quran-reading",
  "tajweed",
  "islamic-studies",
];

const courseImages: Record<string, string> = {
  "arabic-reading": "/images/courses/arabic.jpg",
  "quran-reading": "/images/courses/quran.jpg",
  tajweed: "/images/courses/tajweed.jpg",
  "islamic-studies": "/images/courses/islamic-studies.jpg",
};

const courseIcons: Record<string, ReactNode> = {
  "arabic-reading": (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19.5V6.8A1.8 1.8 0 0 1 5.8 5H10a2 2 0 0 1 2 2v12.5a2 2 0 0 0-2-2H5.8A1.8 1.8 0 0 1 4 19.3Z" />
      <path d="M20 19.5V6.8A1.8 1.8 0 0 0 18.2 5H14a2 2 0 0 0-2 2v12.5a2 2 0 0 1 2-2h4.2a1.8 1.8 0 0 1 1.8 1.8Z" />
    </svg>
  ),

  "quran-reading": (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 5.5 12 9v10L5 15.5z" />
      <path d="m19 5.5-7 3.5v10l7-3.5z" />
      <path d="M12 9v10" />
    </svg>
  ),

  tajweed: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 5.5h8a3 3 0 0 1 3 3V19H8a3 3 0 0 0-3 3Z" />
      <path d="M19 5.5h-3" />
      <path d="M8 9h5" />
      <path d="M8 12h5" />
      <path d="M8 15h4" />
    </svg>
  ),

  "islamic-studies": (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 20h16" />
      <path d="M6 20v-8h12v8" />
      <path d="M4 12 12 5l8 7" />
      <path d="M9 20v-4h6v4" />
      <path d="M12 5V3" />
    </svg>
  ),
};

export function CoursesPreview() {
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
      { threshold: 0.12 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const featuredCourses = featuredCourseSlugs
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter((course) => course !== undefined);

  return (
    <section
      ref={sectionRef}
      className={`courses-preview-section ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <Container>
        <div className="courses-preview-header">
          <span className="section-eyebrow">Our Courses</span>

          <h2 className="courses-preview-title">
            Learn what matters to you.
          </h2>

          <div
            className="courses-title-decoration"
            aria-hidden="true"
          >
            <span />
            <span className="courses-decoration-symbol">✦</span>
            <span />
          </div>

          <p className="courses-preview-intro">
            Explore personalized one-to-one learning in Arabic, Quran,
            Tajweed, and Islamic Studies — with a clear path designed
            around your goals.
          </p>
        </div>

        <div className="courses-preview-grid">
          {featuredCourses.map((course, index) => (
            <article
              key={course.slug}
              className={`course-preview-card ${
                index % 2 === 0 ? "from-left" : "from-right"
              }`}
              style={
                {
                  "--course-delay": `${index * 100}ms`,
                } as CSSProperties
              }
            >
              <div className="course-preview-image-wrapper">
                <img
                  src={courseImages[course.slug]}
                  alt={`${course.name} course`}
                  className="course-preview-image"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>

              <div className="course-preview-content">
                <div className="course-preview-icon">
                  {courseIcons[course.slug]}
                </div>

                <h3>{course.name}</h3>

                <div
                  className="course-preview-line"
                  aria-hidden="true"
                />

                <p>{course.shortDescription}</p>

                <Link
                  to={`/courses/${course.slug}`}
                  className="course-preview-link"
                  aria-label={`Explore ${course.name} course`}
                >
                  <span>Explore Course</span>

                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h13" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="courses-preview-footer">
          <Link to="/courses" className="courses-view-all">
            <span>View All Courses</span>

            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h13" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </Link>
        </div>
      </Container>
    </section>
  );
}