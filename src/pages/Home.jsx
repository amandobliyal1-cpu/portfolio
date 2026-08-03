import { Link } from "react-router-dom";
import carStoreThumb from "../assets/car-store-thumb.jpg";
import productManagerThumb from "../assets/product-manager-thumb.jpg";

export default function Home() {
  return (
    <>
      <section className="intro">
        <h2>Hi, I'm Aman Dobliyal</h2>
        <p>FullStack Developer </p>
        <Link to="/projects" className="btn" style={{ marginTop: "1.5rem" }}>
          View My Work
        </Link>
      </section>

      <section className="featured-projects">
        <div className="section-header">
          <h2>Featured Projects</h2>
          <p>Some of my recent work</p>
        </div>
        <div className="project-grid">
          <div className="project-card">
            <img src={carStoreThumb} alt="Car Store" className="project-image" />
            <div className="project-content">
              <h3 className="project-title">Car Store</h3>
              <p className="project-desc">
                A responsive car sales site built with HTML and CSS.
              </p>
              <Link to="/projects/car-store" className="project-btn">
                View Project
              </Link>
            </div>
          </div>

          <div className="project-card">
            <img
              src={productManagerThumb}
              alt="Product Manager"
              className="project-image"
            />
            <div className="project-content">
              <h3 className="project-title">Product Manager</h3>
              <p className="project-desc">
                Manage inventory with this JavaScript web app.
              </p>
              <a
                href="https://product-management-tpzv.onrender.com/"
                target="_blank"
                rel="noreferrer"
                className="project-btn"
              >
                View Project
              </a>
            </div>
          </div>

          <div className="project-card">
            <iframe
              title="Flipkart Clone"
              src="https://amandobliyal1-cpu.github.io/Bootstrap_Project/"
              frameBorder="0"
              className="project-image"
              style={{ height: 200 }}
            />
            <div className="project-content">
              <h3 className="project-title">Flipkart Clone</h3>
              <p className="project-desc">E-commerce Website Using Bootstrap</p>
              <a
                href="https://amandobliyal1-cpu.github.io/Bootstrap_Project/"
                target="_blank"
                rel="noreferrer"
                className="project-btn"
              >
                View Project
              </a>
            </div>
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <Link to="/projects" className="btn btn-outline">
            See All Projects
          </Link>
        </div>
      </section>

      <section className="services-section">
        <div className="section-header">
          <h2>What I Do</h2>
          <p>Services I offer to bring your ideas to life</p>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <i className="fas fa-code"></i>
            <h3>Web Development</h3>
            <p>Modern, responsive websites built with HTML, CSS, and JavaScript.</p>
          </div>
          <div className="service-card">
            <i className="fas fa-paint-brush"></i>
            <h3>UI/UX Design</h3>
            <p>User‑centered designs that are both beautiful and functional.</p>
          </div>
          <div className="service-card">
            <i className="fas fa-mobile-alt"></i>
            <h3>Responsive Design</h3>
            <p>Optimized for all devices – from mobile to desktop.</p>
          </div>
          <div className="service-card">
            <i className="fas fa-rocket"></i>
            <h3>Performance</h3>
            <p>Fast loading and smooth interactions for the best user experience.</p>
          </div>
        </div>
      </section>

      <section className="card" style={{ textAlign: "center" }}>
        <h2>Let's Work Together</h2>
        <p style={{ marginBottom: "1.5rem" }}>
          Have a project in mind? I'd love to hear about it.
        </p>
        <Link to="/contact" className="btn">
          Get in Touch
        </Link>
      </section>
    </>
  );
}
