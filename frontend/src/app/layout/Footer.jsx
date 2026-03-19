// frontend/src/components/Footer.jsx
import { NavLink } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer glass-footer gold-accent-border">
      <div className="app-footer__inner">
        <div className="footer-brand">
          <h3 className="footer-title serif-title">Grant ICO Mini-Grants</h3>
          <p className="footer-subtitle">
            Gây quỹ và phân bổ tài trợ minh bạch trên Blockchain
          </p>
        </div>

        <div className="footer-info">
          <div className="footer-tech">
            <span className="footer-tech__label">Powered by</span>
            <span className="tech-badge">Ethereum</span>
            <span className="tech-badge">Hardhat</span>
            <span className="tech-badge">React</span>
          </div>

          <div className="footer-meta">
            <span>Localhost Demo</span>
            <span className="footer-dot">•</span>
            <span>{currentYear}</span>
          </div>

          <p className="footer-copyright">
            © {currentYear} Grant ICO. All rights reserved.
          </p>
        </div>

        <div className="footer-links">
          <NavLink to="/" className="footer-link">
            Trang chủ
          </NavLink>

          <a
            href="https://ethereum.org"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Ethereum
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}