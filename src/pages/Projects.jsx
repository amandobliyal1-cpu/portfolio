import { Link } from "react-router-dom";
import carStoreThumb from "../assets/car-store-thumb.jpg";
import productManagerThumb from "../assets/product-manager-thumb.jpg";

export default function Projects() {
  return (
    <section className="projects-section">
      <h2>All Projects</h2>
      <div className="project-grid">
        <div className="project-card">
          <img src={carStoreThumb} alt="Car Store" className="project-image" />
          <div className="project-content">
            <h3 className="project-title">Car Store</h3>
            <p className="project-desc">
              A clean, responsive website for a car dealership. Built with
              HTML, CSS, and a touch of JavaScript for interactivity.
            </p>
            <div className="project-tech">
              <span>HTML</span>
              <span>CSS</span>
            </div>
            <div className="project-links">
              <Link to="/projects/car-store">
                <i className="fas fa-external-link-alt"></i> Live Demo
              </Link>
            </div>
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
              A simple inventory management app. Add, edit, and delete
              products with local storage.
            </p>
            <div className="project-tech">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>MongoDB</span>
            </div>
            <div className="project-links">
              <a
                href="https://product-management-tpzv.onrender.com/"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fas fa-external-link-alt"></i> Live Demo
              </a>
            </div>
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
            <div className="project-tech">
              <span>HTML</span>
              <span>CSS</span>
              <span>Bootstrap</span>
            </div>
            <div className="project-links">
              <a
                href="https://amandobliyal1-cpu.github.io/Bootstrap_Project/"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fas fa-external-link-alt"></i> Live Demo
              </a>
              <a
                href="https://github.com/amandobliyal1-cpu/Bootstrap_Project"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-github"></i> Code
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
