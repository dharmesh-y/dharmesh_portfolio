import { useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Globe, Send, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Section, SectionHeading } from './Section';
import Reveal from './Reveal';
import type { Profile } from '../lib/types';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact({ profile }: { profile: Profile }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [mailto, setMailto] = useState<string | null>(null);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10)
      next.message = 'Please write a message of at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  // Static site: there is no server, so the form opens the visitor's email app
  // with the message pre-filled.
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const name = form.name.trim();
    const email = form.email.trim();
    const body = `${form.message.trim()}\n\n— ${name} (${email})`;
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Portfolio message from ${name}`
    )}&body=${encodeURIComponent(body)}`;
    setMailto(href);
    setErrors({});
    window.location.href = href;
  };

  const telHref = `tel:${profile.phone.replace(/[^\d+]/g, '')}`;

  const infoCards = [
    {
      icon: Mail,
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      external: false,
    },
    { icon: Phone, label: 'Phone', value: profile.phone, href: telHref, external: false },
    { icon: MapPin, label: 'Location', value: profile.location, href: null, external: false },
    {
      icon: Globe,
      label: 'Portfolio',
      value: profile.portfolio,
      href: `https://${profile.portfolio}`,
      external: true,
    },
  ];

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="07 · Contact"
        title="Get In"
        accent="Touch"
        lead="Have a role, a project or a question? Send a message — or reach out directly."
      />

      <div className="grid gap-6 lg:grid-cols-5 items-start">
        <Reveal className="lg:col-span-3">
          <form className="glass glass-pad-lg" onSubmit={submit} noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  className="glass-input"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                />
                {errors.name ? (
                  <p id="contact-name-error" className="form-error">
                    <AlertTriangle size={13} aria-hidden="true" /> {errors.name}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  className="glass-input"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="you@example.com"
                />
                {errors.email ? (
                  <p id="contact-email-error" className="form-error">
                    <AlertTriangle size={13} aria-hidden="true" /> {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={6}
                className="glass-input"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Tell Dharmesh about the role or project…"
              />
              {errors.message ? (
                <p id="contact-message-error" className="form-error">
                  <AlertTriangle size={13} aria-hidden="true" /> {errors.message}
                </p>
              ) : null}
            </div>

            <button type="submit" className="glass btn btn-primary btn-block mt-5">
              <Send size={16} aria-hidden="true" /> Send message
            </button>
            <p className="dim text-sm mt-3">
              Submitting opens your email app with the message pre-filled.
            </p>

            {mailto ? (
              <p role="status" className="form-success mt-4">
                <CheckCircle2 size={16} aria-hidden="true" /> Your message is ready — your email app
                should open now. If it doesn’t,{' '}
                <a href={mailto} className="underline">
                  send it from here
                </a>
                .
              </p>
            ) : null}
          </form>
        </Reveal>

        <div className="lg:col-span-2 grid gap-4">
          {infoCards.map((card, i) => {
            const Icon = card.icon;
            const inner = (
              <>
                <span className="icon-box" aria-hidden="true">
                  <Icon size={19} />
                </span>
                <span>
                  <span className="info-label">{card.label}</span>
                  <span className="info-value">{card.value}</span>
                </span>
              </>
            );
            return (
              <Reveal key={card.label} delay={i * 90}>
                {card.href ? (
                  <a
                    className="glass glass-hover glass-pad info-card"
                    href={card.href}
                    target={card.external ? '_blank' : undefined}
                    rel={card.external ? 'noopener noreferrer' : undefined}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="glass glass-pad info-card">{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
