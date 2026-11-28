import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Check, Copy, Loader2 } from "lucide-react";
import { profile } from "../../data/profile";
import Reveal from "../ui/Reveal";

// EmailJS IDs (public by design; the key only allows sending through this template).
const EMAILJS_SERVICE_ID = "service_l8ivevj";
const EMAILJS_TEMPLATE_ID = "template_a059yie";
const EMAILJS_PUBLIC_KEY = "S8S22Wm0VXylpDtBQ";

type Status = "idle" | "sending" | "sent" | "error";

const emptyForm = { from_name: "", from_email: "", subject: "", message: "" };
const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const fieldClass =
  "mt-2 w-full rounded-lg border bg-bg px-3.5 py-2.5 text-ink placeholder:text-faint transition-colors focus:border-ink/50 focus:outline-none";

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({ from_email: false, message: false });
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (name in errors) setErrors((er) => ({ ...er, [name]: false }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = {
      from_email: !isValidEmail(form.from_email.trim()),
      message: form.message.trim() === "",
    };
    setErrors(next);
    if (next.from_email || next.message) return;

    setStatus("sending");
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current!, EMAILJS_PUBLIC_KEY);
      setStatus("sent");
      setForm(emptyForm);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-line py-section">
      <div className="page-x grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <h2 className="text-display-l">Got work worth automating?</h2>
          <p className="mt-6 max-w-[44ch] text-lead text-muted">
            I'm happy to talk about AI engineering roles, or about one repetitive task your team would
            love to hand to an agent.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="font-display text-[clamp(1.25rem,1rem+1.2vw,1.9rem)] font-medium text-ink underline decoration-signal decoration-2 underline-offset-[6px] hover:text-signal"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[0.85rem] text-muted transition-colors hover:text-ink"
              aria-live="polite"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-signal" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
            <li>
              <a className="link-underline text-ink" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="link-underline text-ink" href={profile.links.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a className="link-underline text-ink" href={profile.resume} target="_blank" rel="noopener noreferrer">
                Résumé (PDF)
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6">
          <form
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-[0.9rem] text-muted">
                Name
                <input
                  name="from_name"
                  value={form.from_name}
                  onChange={onChange}
                  autoComplete="name"
                  className={`${fieldClass} border-line`}
                />
              </label>
              <label className="block text-[0.9rem] text-muted">
                Email <span className="text-signal">*</span>
                <input
                  name="from_email"
                  type="email"
                  value={form.from_email}
                  onChange={onChange}
                  autoComplete="email"
                  aria-invalid={errors.from_email}
                  aria-describedby={errors.from_email ? "err-email" : undefined}
                  className={`${fieldClass} ${errors.from_email ? "border-signal" : "border-line"}`}
                />
                {errors.from_email && (
                  <span id="err-email" className="mt-1.5 block text-[0.82rem] text-signal">
                    Add an email I can reply to.
                  </span>
                )}
              </label>
            </div>
            <label className="mt-5 block text-[0.9rem] text-muted">
              Subject
              <input
                name="subject"
                value={form.subject}
                onChange={onChange}
                className={`${fieldClass} border-line`}
              />
            </label>
            <label className="mt-5 block text-[0.9rem] text-muted">
              Message <span className="text-signal">*</span>
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={onChange}
                aria-invalid={errors.message}
                aria-describedby={errors.message ? "err-message" : undefined}
                className={`${fieldClass} resize-y ${errors.message ? "border-signal" : "border-line"}`}
              />
              {errors.message && (
                <span id="err-message" className="mt-1.5 block text-[0.82rem] text-signal">
                  Write a few words so I know what it's about.
                </span>
              )}
            </label>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="submit" disabled={status === "sending"} className="btn-signal disabled:opacity-60">
                {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                {status === "sending" ? "Sending" : "Send message"}
              </button>
              <p role="status" className="text-[0.9rem]">
                {status === "sent" && <span className="text-ink">Thanks, it's in my inbox. I'll reply soon.</span>}
                {status === "error" && (
                  <span className="text-signal">
                    It didn't send. Email me directly at {profile.email}.
                  </span>
                )}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
