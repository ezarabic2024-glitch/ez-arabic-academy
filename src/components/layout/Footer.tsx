import { Link } from "react-router-dom";
import { Logo } from "../common/Logo";
import { Container } from "../common/Container";
import { footerNavigation } from "../../config/navigation";
import { siteConfig } from "../../config/site";

export function Footer() {
  const hasEmail = Boolean(siteConfig.contact.email);
  const hasSocialLinks =
    Boolean(siteConfig.social.facebook) ||
    Boolean(siteConfig.social.instagram) ||
    Boolean(siteConfig.social.youtube) ||
    Boolean(siteConfig.social.twitter);

  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo-wrapper">
              <Logo imageClassName="footer-logo" />
            </div>

            <p className="footer-description">
              Learn Arabic. Understand the Quran. Grow with Confidence.
            </p>

            <p className="footer-description footer-description-secondary">
              Personalized one-to-one lessons for children and adults.
            </p>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Quick Links</h3>

            <nav aria-label="Footer quick links">
              <ul className="footer-links">
                {footerNavigation.quickLinks.map((item) => (
                  <li key={item.href}>
                    <Link to={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Our Courses</h3>

            <nav aria-label="Footer course links">
              <ul className="footer-links">
                {footerNavigation.courseLinks.map((item) => (
                  <li key={item.href}>
                    <Link to={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Policies</h3>

            <nav aria-label="Footer policy links">
              <ul className="footer-links">
                {footerNavigation.policyLinks.map((item) => (
                  <li key={item.href}>
                    <Link to={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{siteConfig.copyright}</p>

          <div className="footer-contact">
            {hasEmail && (
              <a href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </a>
            )}

            {hasSocialLinks && (
              <div className="footer-socials">
                {siteConfig.social.facebook && (
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                  >
                    Facebook
                  </a>
                )}

                {siteConfig.social.instagram && (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                  >
                    Instagram
                  </a>
                )}

                {siteConfig.social.youtube && (
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                  >
                    YouTube
                  </a>
                )}

                {siteConfig.social.twitter && (
                  <a
                    href={siteConfig.social.twitter}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X / Twitter"
                  >
                    X
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}