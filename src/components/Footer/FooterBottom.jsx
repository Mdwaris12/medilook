import { siteConfig } from "@/config/site";

function FooterBottom() {
  return (
    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} {siteConfig.name}. All Rights Reserved.</p>

      <div className="fb-links">
        <a href="#">Terms & Conditions</a>
        <a href="#">Privacy Policy</a>
        <a href="https://anwarali.netlify.app" target="_blank" rel="noopener">
          Developed by <span>Anwar Ali</span>
        </a>
      </div>
    </div>
  );
}

export default FooterBottom;
