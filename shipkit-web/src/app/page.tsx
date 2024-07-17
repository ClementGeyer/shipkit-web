import NavBar from "./components/navbar";

export default function Home() {
  return (
    <main>
      <NavBar />
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <button className="btn">Test</button>
      </div>
    </main>
  );
}
