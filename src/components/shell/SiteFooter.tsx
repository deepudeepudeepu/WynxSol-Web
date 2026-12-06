import { WYNXSOL_CONFIG } from "../../config/wynxsol";
import { SERVICES } from "../../data/services";
import { useNavigation } from "../../context/NavigationContext";
import { SmartLink } from "./SmartLink";

export function SiteFooter() {
  const { scrollToTop } = useNavigation();

  return (
    <footer className="footer-monolith">
      <div className="container">
        <div className="footer-brand-lockup" aria-hidden="true">
          <img src={WYNXSOL_CONFIG.logoAssetPath} alt="" className="footer-logo-mark" />
          <div className="footer-wordmark">WYNXSOL</div>
        </div>

        <div className="footer-meta-bar">
          <div className="footer-nav-links">
            <SmartLink to="/">Home</SmartLink>
            <SmartLink to="/services">Services</SmartLink>
            <SmartLink to="/about">About</SmartLink>
            <SmartLink to="/restaurant-ai">Restaurant Intelligence &rarr;</SmartLink>
            <SmartLink to="/blog">Blog</SmartLink>
            <SmartLink to="/#contact">Contact</SmartLink>
          </div>

          <div className="footer-meta-right">
            <a
              href={`mailto:${WYNXSOL_CONFIG.contactEmail}`}
              className="footer-email-link"
            >
              {WYNXSOL_CONFIG.contactEmail}
            </a>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={scrollToTop}
            >
              &uarr; Back to Top
            </button>
          </div>
        </div>

        <div className="footer-services-row" aria-label="Service Pages">
          <span className="footer-services-row__label">Services:</span>
          {SERVICES.map((svc) => (
            <SmartLink key={svc.slug} to={svc.path}>
              {svc.shortTitle}
            </SmartLink>
          ))}
        </div>

        <div className="footer-legal">
          <span>
            &copy; 2026 {WYNXSOL_CONFIG.companyName}. {WYNXSOL_CONFIG.slogan}
          </span>
          <span>{WYNXSOL_CONFIG.location} &middot; Serving Pakistan, US, UK &amp; UAE</span>
        </div>
      </div>
    </footer>
  );
}
