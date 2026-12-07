export const SOCIAL_LINKS = [
  { href: 'https://linkedin.com/in/khitabanand', label: 'LinkedIn' },
  { href: 'https://github.com/mauddiv', label: 'GitHub' },
  { href: 'mailto:kjanand09@gmail.com', label: 'Email' },
  { href: 'https://drive.google.com/file/d/1AENobz5uhY6YvcO6Na_HpOLDhoqkKKnV/view?usp=sharing', label: 'Resume' },
];

// mailto: links open the mail app, so only web links get a new tab
export const linkProps = (href: string) =>
  href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' };
