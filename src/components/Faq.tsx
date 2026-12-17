import Headline from "./Headline";
import Rich from "./Rich";

/** Questions on the right, one open at a time. The open one turns dark, like the end of the page. */
export default function Faq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section id="questions" className="faq surface">
      <div className="wrap">
        <div className="faq-side">
          <Headline text={title} className="title-lg" />
          <p>Not covered here? Ask us on a free 15-minute call.</p>
          <a className="link" href="#contact">Ask your question</a>
        </div>
        <div className="faq-list">
          {items.map((f) => (
            <details key={f.q} name="faq">
              <summary><span className="faq-question">{f.q}</span><i aria-hidden="true" /></summary>
              <p className="faq-answer"><Rich text={f.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
