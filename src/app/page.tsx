import Navbar2 from "@/components/landingpage/Navbar2";
import Hero2 from "@/components/landingpage/Hero2";
import LogosSection from "@/components/landingpage/LogosSection";
import Features from "@/components/landingpage/Features";
import FounderTestimonial from "@/components/landingpage/FounderTestimonial";
import Pricing from "@/components/landingpage/Pricing";
import FAQ from "@/components/landingpage/FAQ";
import CTA from "@/components/landingpage/CTA";
import Footer from "@/components/landingpage/Footer";

export default function Page() {
  return (
    <div>
      <Navbar2 />
      <Hero2 />
      <LogosSection />
      <Features title="Start with the basics" description="Add your name, description, and logo — your site instantly takes shape around your brand." />
      <Features invert title="Customize your design effortlessly." description="Pick your theme, fonts, and spacing — and instantly preview your site’s look. ShipKit adapts your style without touching a single line of code." />
      <Features title="Compose your website" description="Pick pre-built sections, chose the order, and watch your landing page come to life instantly." />
      <Features invert title="From idea to live site — instantly." description="Generate, preview, and deploy your project to Vercel without leaving the app." />
      <FounderTestimonial />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
