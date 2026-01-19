import "./Contact.css";

import location from "../assets/location.png";
import phone from "../assets/phone.png";
import email from "../assets/email.png";
import call from "../assets/telephone.png";
import whatsapp from "../assets/whatsapp.png";

const Contact = () => {
  return (
    <section className="contact">
      <div className="contact-card">

        <h2>Contact Us</h2>

        <div className="contact-info">
          <div className="contact-item">
            <img src={location} alt="Location" />
            <p>Sec 12B, Vrindavan Yojna, Lucknow, Uttar Pradesh</p>
          </div>

          <div className="contact-item">
            <img src={phone} alt="Phone" />
            <p>8353927400 • 7376977473</p>
          </div>

          <div className="contact-item">
            <img src={email} alt="Timing" />
            <p>svayambhudevelopers@gmail.com</p>
          </div>
        </div>

                  <div className="contact-buttons">
            
            <a href="tel:8353927400" className="btn-primary">
              <img src={call} alt="Call" />
              Call Now
            </a>

           
            <a
              href="https://wa.me/918353927400"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <img src={whatsapp} alt="WhatsApp" />
              WhatsApp
            </a>
          </div>


      </div>
    </section>
  );
};

export default Contact;
