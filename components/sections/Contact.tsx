"use client";

import { type FormEvent, useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from "lucide-react";
import { profileData } from "@/content/profile";
import { socialLinks } from "@/content/socials";

const purposes = ["Job opportunity", "Freelance project", "AI automation", "Collaboration", "Other"] as const;
const field = "contact-field w-full min-w-0 rounded-md border bg-page px-3 py-2 text-base";
type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const [copyNotice, setCopyNotice] = useState("");
  const [purpose, setPurpose] = useState("");
  const [topic, setTopic] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setNotice("");
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result: { ok?: boolean; error?: string } = await response.json();
      if (!response.ok || result.ok !== true) throw new Error(result.error || "The server could not confirm delivery.");
      setStatus("success");
      setNotice("Message delivered. I’ll reply by email.");
      setPurpose("");
      setTopic("");
      form.reset();
    } catch (error) {
      setStatus("error");
      setNotice(error instanceof Error ? error.message : "Message delivery failed.");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopyNotice("Email copied.");
    } catch {
      setCopyNotice("Copy unavailable. You can open the email link instead.");
    }
  }

  return (
    <section id="contact" className="section-pad bg-page" aria-labelledby="contact-heading">
      <div className="page-container grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] xl:gap-20">
        <div>
          <p className="eyebrow text-muted">05 / Start a conversation</p>
          <div data-motion-divider aria-hidden="true" className="mt-4 h-px origin-left bg-copy" />
          <h2 id="contact-heading" className="section-title mt-7 text-balance">Let’s build something <span className="accent-text font-serif font-normal italic">useful.</span></h2>
          <p data-contact-availability className="mt-6 inline-flex items-center gap-2 rounded-full border hairline px-3 py-1.5 text-sm">
            <span aria-hidden="true" className="brand-fill h-2 w-2 rounded-full" /> Open to opportunities
          </p>
          <p className="mt-4 max-w-md leading-relaxed text-muted">I work across AI engineering, full-stack development and automation. I’m open to roles, freelance projects and collaborations.</p>
          <div className="mt-7 border-t hairline">
            <div data-contact-item className="flex min-h-14 items-center gap-2 border-b hairline">
              <a className="flex min-h-11 min-w-0 flex-1 items-center gap-2 text-sm" href={socialLinks.email.url}><Mail size={17} aria-hidden="true" className="accent-text shrink-0" /><span className="break-all">{profileData.email}</span></a>
              <button type="button" onClick={copyEmail} aria-label="Copy email address" className="grid h-11 w-11 shrink-0 place-items-center rounded-md hover:bg-surface">{copyNotice === "Email copied." ? <Check size={17} /> : <Copy size={17} />}</button>
            </div>
            {([[socialLinks.linkedin.url, "LinkedIn", Linkedin], [socialLinks.github.url, "GitHub", Github]] as const).map(([url, label, Icon]) => {
              return <a key={label} href={url} target="_blank" rel="noreferrer" data-contact-item className="flex min-h-14 items-center gap-2 border-b hairline text-sm"><Icon size={17} aria-hidden="true" className="accent-text" />{label}<ArrowUpRight size={16} aria-hidden="true" className="ml-auto" /></a>;
            })}
            <p role="status" className="mt-2 text-xs text-muted">{copyNotice}</p>
          </div>
        </div>

        <div data-contact-panel className="min-w-0 rounded-xl border hairline bg-surface p-4 sm:p-7">
          <h3 className="text-2xl font-semibold tracking-tight">Tell me about your opportunity</h3>
          <form onSubmit={submit} onInvalid={() => setNotice("Please review the highlighted fields before sending.")} aria-busy={status === "sending"} className="mt-5 grid gap-4">
            <fieldset data-contact-field>
              <legend className="mb-2 text-sm font-medium">Contact purpose</legend>
              <div className="flex flex-wrap gap-2">
                {purposes.map((item) => (
                  <button type="button" key={item} aria-pressed={purpose === item} onClick={() => { setPurpose(item); setTopic(item); }}
                    className={"min-h-11 rounded-full border hairline px-3 text-sm " + (purpose === item ? "brand-button" : "bg-page hover:bg-surface")}>{item}</button>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-4 sm:grid-cols-2">
              <label data-contact-field className="grid min-w-0 gap-1.5 text-sm font-medium">Name <input name="name" required minLength={2} autoComplete="name" className={field} /></label>
              <label data-contact-field className="grid min-w-0 gap-1.5 text-sm font-medium">Email <input name="email" type="email" required autoComplete="email" className={field} /></label>
            </div>
            <label data-contact-field className="grid gap-1.5 text-sm font-medium">Topic or role <input name="topic" value={topic} onChange={(event) => setTopic(event.target.value)} className={field} /></label>
            <label data-contact-field className="grid gap-1.5 text-sm font-medium">Message <textarea name="message" required minLength={10} aria-describedby="contact-message-hint" rows={4} className={field + " resize-y"} /><span id="contact-message-hint" className="text-xs font-normal text-muted">At least 10 characters.</span></label>
            <div data-contact-field className="flex flex-wrap items-center gap-3">
              <button type="submit" disabled={status === "sending"} className="interactive brand-button inline-flex min-h-12 items-center gap-2 rounded-md px-4 text-sm font-semibold disabled:opacity-60"><Send size={16} aria-hidden="true" />{status === "sending" ? "Sending…" : "Send Message"}</button>
              {status === "error" && <a href={socialLinks.email.url} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">Use direct email instead</a>}
            </div>
            <p aria-live="polite" className="flex items-center gap-2 text-sm text-muted">{status === "success" && <Check size={18} aria-hidden="true" className="contact-success workflow-complete" />}{notice}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
