export const SOCIAL_LINKS = [
  { href: 'https://linkedin.com/in/khitabanand', label: 'LinkedIn' },
  { href: 'https://github.com/mauddiv', label: 'GitHub' },
  { href: 'mailto:kjanand09@gmail.com', label: 'Email' },
  { href: 'https://drive.google.com/file/d/1cT1mZlp8lY-A72D0DmyJzpquNj83zjY1/view?usp=sharing', label: 'Resume' },
];

// mailto: links open the mail app, so only web links get a new tab
export const linkProps = (href: string) =>
  href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' };
