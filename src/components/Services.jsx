import "./Services.css";

import s1 from "../assets/s1.png";
import s2 from "../assets/s2.png";
import s3 from "../assets/s3.png";
import s4 from "../assets/s4.png";
import s5 from "../assets/s5.png";
import s6 from "../assets/s6.png";

const Services = () => {
  return (
    <section className="services">
      <div className="services-container">

        {/* Header */}
        <div className="services-header">
          <h2>What We Offer</h2>
          <p>Building quality spaces from foundation to finish.</p>
        </div>

        {/* Grid */}
        <div className="services-grid">

          <div className="service-card">
            <img src={s1} alt="Residential Projects" />
            <h3>Residential Projects</h3>
            <p>Homes, villas, and duplex constructions</p>
          </div>

          <div className="service-card">
            <img src={s2} alt="Commercial Projects" />
            <h3>Commercial Projects</h3>
            <p>Shops, offices, and workspaces</p>
          </div>

          <div className="service-card">
            <img src={s3} alt="Renovation Works" />
            <h3>Renovation Works</h3>
            <p>Remodeling, extensions, and upgrades</p>
          </div>

          <div className="service-card">
            <img src={s4} alt="RCC Structures" />
            <h3>RCC Structures</h3>
            <p>Strong foundations and structural work</p>
          </div>

          <div className="service-card">
            <img src={s5} alt="Interior Finishing" />
            <h3>Interior Finishing</h3>
            <p>Complete interior execution</p>
          </div>

          <div className="service-card">
            <img src={s6} alt="Waterproofing" />
            <h3>Waterproofing</h3>
            <p>Reliable protection and repair solutions</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Services;
