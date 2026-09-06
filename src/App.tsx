import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { Hero } from "./components/sections/Hero";
import { WhyChooseUs } from "./components/sections/WhyChooseUs";
import { CoursesPreview } from "./components/sections/CoursesPreview";
import { HowItWorks } from "./components/sections/HowItWorks";
import { ArticlesPreview } from "./components/sections/ArticlesPreview";
import { Testimonials } from "./components/sections/Testimonials";
import { CoursesPage } from "./pages/CoursesPage";
import { CourseDetailPage } from "./pages/CourseDetailPage";
import { PricingPage } from "./pages/PricingPage";
import AboutPage from "./pages/AboutPage";
import FreeTrialPage from "./pages/FreeTrialPage";
import ContactPage from "./pages/ContactPage";

function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <CoursesPreview />
      <HowItWorks />
      <ArticlesPreview />
      <Testimonials />
    </>
  );
}

function NotFound() {
  return (
    <div className="container" style={{ paddingBlock: "120px" }}>
      <h1>404</h1>
      <p>Page not found.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/courses" element={<CoursesPage />} />

          <Route path="/pricing" element={<PricingPage />} />

          <Route path="/about" element={<AboutPage />} />

          <Route path="/free-trial" element={<FreeTrialPage />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route
            path="/courses/:slug"
            element={<CourseDetailPage />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;