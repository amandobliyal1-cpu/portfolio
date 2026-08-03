import { Link } from "react-router-dom";
import lambo from "../assets/cars/lambo.jpg";
import astonValour from "../assets/cars/aston-martin-valour.avif";
import ferrariF80 from "../assets/cars/ferrari-f80.webp";
import mclarenP1 from "../assets/cars/mclaren-p1-gtr.webp";

const CARS = [
  { name: "Lambo", img: lambo, tagline: "Fast, reliable" },
  { name: "Aston Martin Valour", img: astonValour, tagline: "Fast, reliable" },
  { name: "Ferrari F80", img: ferrariF80, tagline: "Fast, reliable" },
  { name: "McLaren P1 GTR", img: mclarenP1, tagline: "Fast, reliable" },
];

export default function CarStoreProject() {
  return (
    <div className="car-store">
      <header className="car-store-header">
        <h1>CAR STORE</h1>
        <nav>
          <Link to="/projects/car-store">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <main className="car-store-content">
        <h1>Welcome to Online Car Store</h1>
        <p style={{ fontWeight: "bold" }}>Browse Your Dream Car.</p>
      </main>

      <div className="car-store-marquee">
        <span>Trusted BY 1000s of Customers Globally</span>
      </div>

      <section className="car-card-container">
        {CARS.map((car) => (
          <div className="car-card" key={car.name}>
            <img src={car.img} alt={car.name} />
            <h3>{car.name}</h3>
            <p>{car.tagline}</p>
            <button>Buy</button>
          </div>
        ))}
      </section>

      <footer className="car-store-footer">
        <p>&copy; Copyright Car store 2025-2026</p>
      </footer>

      <div style={{ textAlign: "center", margin: "1.5rem 0" }}>
        <Link to="/projects" className="btn btn-outline">
          ← Back to Projects
        </Link>
      </div>
    </div>
  );
}
