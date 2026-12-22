import { PhoneIcon, MailIcon } from "./icons";
import { siteConfig } from "@/config/site";

function TopBar() {
  const { contact } = siteConfig;

  return (
    <div className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <span className="topbar-label">For Sales &amp; Support:</span>
          <a href={`tel:${contact.phone}`} className="topbar-link">
            <PhoneIcon className="topbar-icon" />
            {contact.phoneDisplay}
          </a>
        </div>

        <div className="topbar-right">
          <span className="topbar-label topbar-email-label">Have Query E-Mail Us:</span>
          <a href={`mailto:${contact.email}`} className="topbar-link topbar-email">
            <MailIcon className="topbar-icon" />
            {contact.email}
          </a>
        </div>
      </div>
    </div>
  );
}

export default TopBar;