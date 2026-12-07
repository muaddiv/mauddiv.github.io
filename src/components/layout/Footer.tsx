export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)' }}>
      <div className="footer-inner">
        <div style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
          <a href="https://linkedin.com/in/khitabanand" target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
          <a href="https://github.com/mauddiv" target="_blank" rel="noopener noreferrer" className="social-link">GitHub</a>
          <a href="mailto:kjanand09@gmail.com" className="social-link">Email</a>
          <a
            href="https://drive.google.com/file/d/1AENobz5uhY6YvcO6Na_HpOLDhoqkKKnV/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            Resume
          </a>
        </div>

        <span className="footer-copy">© 2026 Khitab Anand</span>
      </div>
    </footer>
  );
}
