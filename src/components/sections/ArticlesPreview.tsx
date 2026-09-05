import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Container } from "../common/Container";
import { articles } from "../../data/articles";

export function ArticlesPreview() {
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
      { threshold: 0.05 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`articles-preview-section ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <Container>
        <div className="articles-preview-header">
          <span className="section-eyebrow">
            Articles &amp; Resources
          </span>

          <h2 className="articles-preview-title">
            Learn. Explore. Grow.
          </h2>

          <p className="articles-preview-intro">
            Helpful articles and practical resources to support your
            Arabic, Quran, Tajweed, and Islamic learning journey.
          </p>
        </div>

        <div className="articles-preview-grid">
          {articles.map((article, index) => (
            <article
              key={article.slug}
              className="article-preview-card"
              style={
                {
                  "--article-delay": `${index * 130}ms`,
                } as CSSProperties
              }
            >
              <Link
                to={`/articles/${article.slug}`}
                className="article-preview-image-link"
                aria-label={`Read ${article.title}`}
              >
                <div className="article-preview-image-wrapper">
                  <img
                    src={article.image}
                    alt=""
                    className="article-preview-image"
                    loading="lazy"
                  />

                  <span className="article-preview-category">
                    {article.category}
                  </span>
                </div>
              </Link>

              <div className="article-preview-content">
                <div className="article-preview-meta">
                  <span>{article.readTime}</span>
                </div>

                <h3>
                  <Link to={`/articles/${article.slug}`}>
                    {article.title}
                  </Link>
                </h3>

                <p>{article.excerpt}</p>

                <Link
                  to={`/articles/${article.slug}`}
                  className="article-preview-link"
                >
                  <span>Read Article</span>

                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M5 12h13" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="articles-preview-footer">
          <Link
            to="/articles"
            className="articles-view-all"
          >
            <span>Explore All Articles</span>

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