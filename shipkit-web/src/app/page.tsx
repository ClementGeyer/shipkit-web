import NavBar from "./components/navbar";
import LandingScreen from "./components/landingscreen";

export default function Home() {
  return (
    <main className="bg-grey">
      <NavBar />
      <LandingScreen />
    </main>
  );
}
