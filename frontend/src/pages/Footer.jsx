import React from "react";
import "../style/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-about">
          <h4>PSC Questions and Answer</h4>
          <p>
            An educational platform designed to help candidates prepare for
            Public Service Commission (PSC) examinations with curated questions
            and clear answers.
          </p>
        </div>

        <div className="footer-social">
          <span>Follow us</span>
          <div className="social-icons">
            <i className="bi bi-instagram"></i>
            <i className="bi bi-facebook"></i>
            <i className="bi bi-twitter-x"></i>
            <i className="bi bi-whatsapp"></i>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} PSC Questions and Answer. All rights
        reserved.
      </div>
    </footer>
  );
};

export default Footer;
