import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Camera, Music2, Pin } from 'lucide-react';
import { brand } from '../../config/brand';
import { FOOTER_LINKS } from '../../config/site';
import { NewsletterForm } from '../ui/NewsletterForm';
import { Logo } from '../navigation/Logo';

const socialIcons = { Instagram: Camera, TikTok: Music2, Pinterest: Pin };

export const Footer = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: brand.timezone,
        }).format(new Date()),
      );
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="site-footer">
      <div className="site-footer__top container">
        <div className="site-footer__brand">
          <Logo tone="light" />
          <p className="site-footer__tagline">{brand.tagline}</p>
          <div className="site-footer__meta">
            <span>Islamabad, Pakistan</span>
            <span>{time} PKT</span>
            <span>33.6844° N · 73.0479° E</span>
          </div>
          <div className="site-footer__social">
            {brand.socialLinks.map((social) => {
              const Icon = socialIcons[social.label as keyof typeof socialIcons] ?? Camera;
              return (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={`${social.label} — demo link, not connected`} title={`${social.handle} — demonstration link`}>
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="site-footer__newsletter">
          <p className="eyebrow">The studio letter</p>
          <h2>A slower note on skin, <em>once a month.</em></h2>
          <NewsletterForm tone="dark" />
        </div>
      </div>

      <div className="site-footer__links container">
        <div>
          <p className="site-footer__heading">Shop</p>
          {FOOTER_LINKS.shop.map((link) => <Link key={link.label} to={link.to}>{link.label}</Link>)}
        </div>
        <div>
          <p className="site-footer__heading">Catalogue</p>
          {FOOTER_LINKS.categories.map((link) => <Link key={link.label} to={link.to}>{link.label}</Link>)}
        </div>
        <div>
          <p className="site-footer__heading">Care</p>
          {FOOTER_LINKS.care.map((link) => <Link key={link.label} to={link.to}>{link.label}</Link>)}
        </div>
        <div>
          <p className="site-footer__heading">Account</p>
          {FOOTER_LINKS.account.map((link) => <Link key={link.label} to={link.to}>{link.label}</Link>)}
        </div>
        <div className="site-footer__contact">
          <p className="site-footer__heading">Contact</p>
          <a href={`mailto:${brand.businessEmail}`}>{brand.businessEmail}</a>
          <a href={`tel:${brand.businessPhone.replace(/\s/g, '')}`}>{brand.businessPhone}</a>
                <a href="https://docs.jawadiftikhar.com/docs/glowvia.html">Documentation</a>
          <p>{brand.supportHours}</p>
          <p className="site-footer__address">{brand.address}</p>
        </div>
      </div>

      <div className="site-footer__bottom container">
        <p>© {new Date().getFullYear()} Glowvia Skin. Demonstration storefront. Not a live shop.</p>
        <div className="site-footer__legal">
          <Link to="/privacy-policy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/shipping-policy">Shipping</Link>
          <Link to="/return-policy">Returns</Link>
          <Link to="/free-ecommerce-website-template">Free template</Link>
          <Link to="/sitemap">Sitemap</Link>
        </div>
        <button type="button" className="site-footer__top-link" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top <ArrowUp size={14} />
        </button>
      </div>
      <div className="site-footer__notice container">
        <p>{brand.demoNotice} Product specifications and ingredient lists are proposed catalogue content requiring approval before publication. Actual payment processing, fulfilment, carrier tracking and email delivery require backend integrations.</p>
        <Link to="/admin">Admin demo <ArrowRight size={12} /></Link>
      </div>
    </footer>
  );
};
