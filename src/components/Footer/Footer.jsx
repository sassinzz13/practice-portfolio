import React from "react";
import "./Footer.css";
import SplitText from "../reactbits/SplitText/SplitText";
const Footer = () => {
  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };

  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>John Khristoferson Ortañez</h2>
          <p>Full-Stack Developer | React & Django</p>
        </div>

        <div className="footer-links">
          <SplitText
            text="End of the Page"
            delay={100}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
            onLetterAnimationComplete={handleAnimationComplete}
          />
        </div>

        <div className="footer-socials">
          <a href="https://www.facebook.com/Duckerpuss727/">Facebook</a>
          <a href="https://github.com/sassinzz13">GitHub</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 John Khristoferson Ortañez. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
