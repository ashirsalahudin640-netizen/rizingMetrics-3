import Link from "next/link";
import { business } from "@/lib/content";
import ContactForm from "./ContactForm";
import FooterName from "./FooterName";
import Headline from "./Headline";
import LineIcon from "./LineIcon";

const LINES = [
  { href: business.phoneHref, label: business.phone, note: "Call", icon: "phone" },
  { href: business.whatsappHref, label: "WhatsApp", note: "Message", icon: "conversation" },
  { href: `mailto:${business.email}`, label: business.email, note: "Email", icon: "mail" },
] as const;

/** How every page ends: back in the dark of the hero, with the form and then the name. */
export default function Close({ service }: { service?: string }) {
  return (
    <div className="finale">
      <section id="contact" className="contact wrap">
        <div className="contact-copy">
          <Headline text="Book a free 15-minute call" className="title-lg" />
          <p className="lead">We come with a few quick wins. No obligation.</p>
          <ul className="contact-lines">
            {LINES.map((line) => (
              <li key={line.note}>
                <a href={line.href} data-drawn="true">
                  <LineIcon name={line.icon} />
                  <span>
                    <small>{line.note}</small>
                    {line.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm service={service} />
      </section>

      <footer className="foot">
        <FooterName />
        <div className="wrap foot-row">
          <p><strong>Rizing Metrics</strong><br />{business.place}<br />{business.hours}</p>
          <nav aria-label="Footer">
            <Link href="/services">SEO services</Link>
            <Link href="/it-services">IT services</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/maryland">Maryland</Link>
            <Link href="/usa">USA</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/cookies">Cookies</Link>
            {business.social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
