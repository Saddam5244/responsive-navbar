import Navbar from './components/Navbar.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="hero">
        <div className="hero-content">
          <h1>Everything you need,<br /><span>all in one place.</span></h1>
          <p>A clean, responsive experience that works beautifully on every screen.</p>
          <a className="hero-button" href="#get-started">Get started </a>
        </div>
        <div className="hero-decoration" aria-hidden="true">
          <div className="decoration-card card-one"><strong>Simple</strong><small>Thoughtful design</small></div>
          <div className="decoration-card card-two"><strong>Responsive</strong><small>Every screen, covered</small></div>
        </div>
      </main>
    </>
  );
}
