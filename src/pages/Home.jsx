import "../styles/home.css";
import Logo from "../components/ui/Logo";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <>
      <main className="container">
        <Logo />

        <div className="content">
          <h1>Closed Beta</h1>
          <p className="subtitle">
            Q1 <span className="accent">2027</span>
          </p>
          <p className="launch-teaser">Launch Q2 2027</p>
        </div>
      </main>

      <Footer />
    </>
  );
}
