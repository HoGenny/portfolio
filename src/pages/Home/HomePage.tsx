import HeroSection from "./sections/HeroSection";
import CoreStrengthsSection from "./sections/CoreStrengthsSection";
import TechStackSection from "./sections/TechStackSection";
import ProjectsGridSection from "./sections/ProjectsGridSection";
import BlogSection from "./sections/BlogSection";
import EducationSection from "./sections/EducationSection";
import ContactSection from "./sections/ContactSection";
import MacDockNav from "../../shared/layout/MacDockNav";

export default function HomePage() {
  return (
    <div>
      <div className="pt-28">
        <HeroSection />
      </div>
      
      <div className="sticky top-3 z-50 flex justify-center">
        <MacDockNav />
      </div>

      <section id="strengths" className="pf-section">
        <CoreStrengthsSection />
      </section>

      <section id="tech" className="pf-section">
        <TechStackSection />
      </section>

      <section id="projects" className="pf-section">
        <ProjectsGridSection />
      </section>

      <section id="blog" className="pf-section">
        <BlogSection />
      </section>

      {/* ✅ 독바에는 안 넣고, 블로그 아래로만 추가 */}
      <section className="pf-section">
        <EducationSection />
      </section>

      <section className="pf-section">
        <ContactSection />
      </section>
    </div>
  );
}
