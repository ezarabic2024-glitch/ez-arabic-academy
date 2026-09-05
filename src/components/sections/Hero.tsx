import { Button } from "../ui/Button";
import { Container } from "../common/Container";

export function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-background" aria-hidden="true" />

      <div className="hero-overlay" aria-hidden="true" />

      <Container>
        <div className="hero-content">
          <p className="hero-kicker">
            Welcome to EZ Arabic Academy
          </p>

          <h1 className="hero-title">
            Arabic & Islamic learning,
            <br />
            <span>made personal.</span>
          </h1>

          <p className="hero-description">
            One-to-one lessons in Arabic, Quran, Tajweed, and Islamic
            Studies — designed around your goals and your pace.
          </p>

          <div className="hero-actions">
            <Button to="/free-trial" variant="primary">
              Book a Free Trial
            </Button>

            <Button to="/courses" variant="secondary">
              Explore Our Courses
            </Button>
          </div>

          <p className="hero-supporting-text">
            Learn at your pace <span>•</span> Build your skills{" "}
            <span>•</span> Grow with confidence
          </p>
        </div>
      </Container>
    </section>
  );
}