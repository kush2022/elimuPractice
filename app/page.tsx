import PwaInstallBanner from "@/components/PwaInstallBanner";
import FloatingInstallButton from "@/components/FloatingInstallButton";
import {
  Navbar,
  Hero,
  StatsBanner,
  HowItWorks,
  Curriculum,
  Features,
  Testimonials,
  CTASection,
  Footer,
} from "@/components/landing_page";

export default function Home() {
  return (
    <main>
      <PwaInstallBanner />
      <Navbar />
      <Hero />
      <StatsBanner />
      <HowItWorks />
      <Curriculum />
      <Features />
      <Testimonials />
      <CTASection />
      <Footer />
      <FloatingInstallButton />
    </main>
  );
}
