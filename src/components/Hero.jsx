import "./Hero.css";
import call from "../assets/telephone.png";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>GHAR BANAO<br />SHAAN SE</h1>
          <p>
    Lets build your dream home!
            
          </p>

                <div className="hero-buttons">
          {/* Call Us */}
          <a href="tel:8353927400" className="hero-btn hero-primary">
            <img src={call} alt="Call" />
            Call Us
          </a>

          {/* View Projects */}
          <Link to="/projects" className="hero-btn hero-outline">
            View Projects
          </Link>
        </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
