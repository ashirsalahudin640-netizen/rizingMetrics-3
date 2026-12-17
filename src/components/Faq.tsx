import Headline from "./Headline";
import Rich from "./Rich";

export default function Faq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section id="questions" className="faq surface">
      <div className="wrap">
        <Headline text={title} className="title-lg" />
        <div className="faq-list">
          {items.map((f) => (
            <details key={f.q} name="faq">
              <summary><span className="title-sm">{f.q}</span><i aria-hidden="true" /></summary>
              <p className="faq-answer"><Rich text={f.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
