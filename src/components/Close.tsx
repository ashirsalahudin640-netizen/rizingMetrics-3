import Link from "next/link";
import { SITE, business } from "@/lib/content";
import ContactForm from "./ContactForm";
import FooterName from "./FooterName";
import Headline from "./Headline";

/** How every page ends: the form, then the name in full width. */
export default function Close({ service }: { service?: string }) {
  return (
    <>
      <section id="contact" className="contact wrap">
        <div className="contact-copy">
          <Headline text="Book a free 15-minute call" className="title-lg" />
          <p className="lead">We come with a few quick wins. No obligation.</p>
          <ul className="contact-lines">
            <li><a className="link" href={business.phoneHref}>{business.phone}</a></li>
            <li><a className="link" href={business.whatsappHref}>WhatsApp</a></li>
            <li><a className="link" href={`mailto:${business.email}`}>{business.email}</a></li>
          </ul>
        </div>
        <ContactForm service={service} />
      </section>

      <footer className="foot">
        <FooterName />
        <div className="wrap foot-row">
          <p>{business.place}<br />{business.hours}</p>
          <nav aria-label="Footer">
            <Link href="/services">Services</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About</Link>
            <a href={`${SITE}/blog`}>Blog</a>
            <a href={`${SITE}/privacy`}>Privacy</a>
            <a href={`${SITE}/terms`}>Terms</a>
            {business.social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
