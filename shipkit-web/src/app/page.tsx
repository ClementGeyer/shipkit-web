import NavBar from "./components/navbar";
import LandingScreen from "./components/landingscreen";
import Features from "./components/features";
import FAQ from "./components/faq";
import Footer from "./components/footer";

export default function Home() {
  return (
    <main className="bg-grey">
      <NavBar />
      <LandingScreen />
      <Features />
      <FAQ />
      <Footer />
    </main>
  );
}
