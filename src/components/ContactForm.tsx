"use client";
import { useEffect, useState, type FormEvent } from "react";
import { business } from "@/lib/content";
import { PLAN_EVENT } from "@/lib/plan-choice";

type Fields = { name: string; email: string; phone: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{7,25}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Enter an email address like name@business.com.";
  if (f.phone.trim() && !PHONE_RE.test(f.phone.trim())) e.phone = "Use digits, spaces or dashes.";
  if (f.message.trim().length < 10) e.message = "Add a sentence or two, at least 10 characters.";
  return e;
}

const INPUTS = [
  { key: "name", label: "Name", type: "text", auto: "name" },
  { key: "email", label: "Email", type: "email", auto: "email" },
  { key: "phone", label: "Phone (optional)", type: "tel", auto: "tel" },
] as const;

export default function ContactForm({ service = "Free 15-minute consultation" }: { service?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [failure, setFailure] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const [plan, setPlan] = useState("");

  useEffect(() => {
    const onPlan = (e: Event) => setPlan((e as CustomEvent<string>).detail);
    window.addEventListener(PLAN_EVENT, onPlan);
    return () => window.removeEventListener(PLAN_EVENT, onPlan);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Fields & { hp: string };
    setFailure("");
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name=${first}]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, service: plan || service }),
      });
      if (res.ok) {
        setStatus("sent");
        return;
      }
      const body = await res.json().catch(() => ({}));
      if (body?.fieldErrors) setErrors(body.fieldErrors);
      setFailure(`The request did not go through. Try again, or email ${business.email}.`);
    } catch {
      setFailure("Could not reach the server. Check your connection and send again.");
    }
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <div className="form" role="status">
        <p className="title-md">Request sent.</p>
        <p>We will reply within one business day to set a time for your call.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <input className="sr-only" type="text" name="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {plan && (
        <p className="form-plan" aria-live="polite">
          <span>{plan}</span>
          <button type="button" onClick={() => setPlan("")}>Remove</button>
        </p>
      )}
      {INPUTS.map((f) => (
        <div key={f.key} className="form-row">
          <label htmlFor={`f-${f.key}`}>{f.label}</label>
          <input id={`f-${f.key}`} name={f.key} type={f.type} autoComplete={f.auto} aria-invalid={!!errors[f.key]} aria-describedby={errors[f.key] ? `e-${f.key}` : undefined} />
          {errors[f.key] && <p id={`e-${f.key}`} className="form-error">{errors[f.key]}</p>}
        </div>
      ))}
      <div className="form-row">
        <label htmlFor="f-message">What would you like help with?</label>
        <textarea id="f-message" name="message" rows={3} aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined} />
        {errors.message && <p id="e-message" className="form-error">{errors.message}</p>}
      </div>
      {failure && <p className="form-error" role="alert">{failure}</p>}
      <button className="btn" type="submit" disabled={status === "sending"}>
        <span>{status === "sending" ? "Sending request" : "Book my call"}</span>
      </button>
      <p className="small">We reply within one business day.</p>
    </form>
  );
}
