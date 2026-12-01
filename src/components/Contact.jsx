import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { emailjsConfig, profile } from '../data/content';
import Section from './Section';

const field =
  'w-full border-0 border-b border-rule bg-transparent px-0 py-2.5 text-[15px] text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none focus:ring-0 transition-colors';

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="text-sm text-ink-3 hover:text-ink transition-colors"
      aria-live="polite"
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

function MessageForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          to_name: profile.name,
          to_email: profile.email,
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          subject: `Portfolio note from ${form.name}`,
          message: form.message,
          name: form.name,
          email: form.email,
          user_name: form.name,
          user_email: form.email,
        },
        { publicKey: emailjsConfig.publicKey }
      );
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="rounded-lg bg-paper-2 p-6">
        <p className="font-serif text-2xl text-ink">Thanks, got it.</p>
        <p className="mt-2 text-[15px] text-ink-2">I'll reply to the address you left.</p>
        <button type="button" onClick={() => setStatus('idle')} className="link mt-4 text-sm">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs text-ink-3">Name</span>
          <input name="name" required value={form.name} onChange={update} className={field} autoComplete="name" />
        </label>
        <label className="block">
          <span className="text-xs text-ink-3">Email</span>
          <input name="email" type="email" required value={form.email} onChange={update} className={field} autoComplete="email" />
        </label>
      </div>
      <label className="block">
        <span className="text-xs text-ink-3">Message</span>
        <textarea
          name="message"
          required
          rows={4}
          value={form.message}
          onChange={update}
          className={`${field} resize-y`}
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium text-paper hover:bg-accent active:scale-[0.98] disabled:cursor-wait disabled:opacity-60 transition"
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {status === 'error' && (
          <p role="alert" className="text-sm text-accent">
            That didn't go through. Please email me directly instead.
          </p>
        )}
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <Section id="contact" label="Contact">
      <p className="max-w-[24ch] font-serif text-4xl leading-tight text-ink sm:text-5xl">
        If you're hiring, or building something with LLMs, <em className="text-accent">say hello</em>.
      </p>

      <div className="mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <a href={`mailto:${profile.email}`} className="link text-xl sm:text-2xl">
          {profile.email}
        </a>
        <CopyEmail />
      </div>
      <p className="mt-3 text-sm text-ink-3">
        or call <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="link text-ink-2">{profile.phone}</a>
        {profile.links.map((l) => (
          <span key={l.href}>
            {' · '}
            <a href={l.href} target="_blank" rel="noreferrer" className="link text-ink-2">{l.label}</a>
          </span>
        ))}
      </p>

      <div className="mt-14 max-w-xl">
        <p className="mb-6 text-sm text-ink-2">Or leave a note here:</p>
        <MessageForm />
      </div>
    </Section>
  );
}
