import { Link, Outlet } from "react-router-dom";

function Services() {
  return (
    <div>

      <h1>Our Services</h1>

      <p>We provide modern development solutions for businesses.</p>

      <div className="services-grid">

        <div className="service-card">
          <h3>🌐 Web Development</h3>
          <p>
            Build modern and scalable websites using React,
            Node.js and cloud technologies.
          </p>

          <Link to="web">Learn More</Link>
        </div>

        <div className="service-card">
          <h3>📱 App Development</h3>
          <p>
            High-performance mobile applications for
            Android and iOS platforms.
          </p>

          <Link to="app">Learn More</Link>
        </div>

        <div className="service-card">
          <h3>🎨 UI/UX Design</h3>
          <p>
            Beautiful and user-friendly interfaces
            that improve user experience.
          </p>

          <Link to="uiux">Learn More</Link>
        </div>

      </div>

      <Outlet />

    </div>
  );
}

export default Services;