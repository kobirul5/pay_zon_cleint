import FooterColumns from "./components/FooterColumns";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap">
        <FooterColumns />

        <div className="footer-bottom">
          <p>© 2026 DERMÉA. All rights reserved.</p>
          <p>Made for everyday life <span className="footer-heart">♥</span></p>
        </div>
      </div>
    </footer>
  );
}
