import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <p className="footer-text">
          © {new Date().getFullYear()} Svayambhu Developers. All rights reserved.
        </p>

        <p className="footer-text">
          Ghar Banao Shaan Se
        </p>

      </div>
    </footer>
  );
};

export default Footer;
