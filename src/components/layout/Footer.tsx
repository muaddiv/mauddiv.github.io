import { SOCIAL_LINKS, linkProps } from './socialLinks';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)' }}>
      <div className="footer-inner">
        <div style={{ display: 'flex', gap: '1.75rem', alignItems: 'center' }}>
          {SOCIAL_LINKS.map(({ href, label }) => (
            <a key={label} href={href} className="social-link" {...linkProps(href)}>{label}</a>
          ))}
        </div>

        <span className="footer-copy">© 2026 Khitab Anand</span>
      </div>
    </footer>
  );
}
